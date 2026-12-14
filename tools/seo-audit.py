"""Validate exported pages, or compare the live sitemap and responses with the export."""
import argparse
import json
import re
import xml.etree.ElementTree as ET
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import unquote, urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'out'
ORIGIN = 'https://aptpro.co.ke'
SITEMAP = ORIGIN + '/sitemap.xml'
NS = '{http://www.sitemaps.org/schemas/sitemap/0.9}'


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = self.description = ''
        self.in_head = False
        self.canonicals, self.og_urls, self.robots, self.outside_head = [], [], [], []
        self.headings = {'h1': [], 'h2': []}
        self.links, self.ids, self.schemas, self.text = [], set(), [], []
        self.active, self.buffer, self.skip = None, [], 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'head':
            self.in_head = True
        if a.get('id'):
            self.ids.add(a['id'])
        name = a.get('name', '').lower()
        if tag == 'meta' and name == 'description':
            self.description = a.get('content', '')
        if tag == 'meta' and name in ('robots', 'googlebot', 'googlebot-news', 'bingbot'):
            self.robots.append(a.get('content', ''))
        if tag == 'link' and 'canonical' in a.get('rel', '').lower().split():
            self.canonicals.append(a.get('href', ''))
            if not self.in_head:
                self.outside_head.append('canonical')
        if tag == 'meta' and a.get('property', '').lower() == 'og:url':
            self.og_urls.append(a.get('content', ''))
            if not self.in_head:
                self.outside_head.append('og:url')
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if tag in ('title', 'h1', 'h2') or (tag == 'script' and a.get('type') == 'application/ld+json'):
            self.active, self.buffer = tag, []
        if tag in ('script', 'style'):
            self.skip += 1

    def handle_data(self, data):
        if self.active:
            self.buffer.append(data)
        if not self.skip:
            self.text.append(data)

    def handle_endtag(self, tag):
        if tag == 'head':
            self.in_head = False
        if tag == self.active:
            value = ''.join(self.buffer).strip()
            if tag == 'title':
                self.title = value
            elif tag == 'script':
                self.schemas.append(json.loads(value))
            else:
                self.headings[tag].append(value)
            self.active = None
        if tag in ('script', 'style'):
            self.skip = max(0, self.skip - 1)

    def report(self):
        return dict(title=self.title, description=self.description, canonical=next(iter(self.canonicals), ''),
                    canonicals=self.canonicals, openGraphUrls=self.og_urls, robots=self.robots,
                    headings=self.headings, structuredData=self.schemas,
                    internalLinks=sorted({h for h in self.links if h.startswith(('/', '#', ORIGIN))}),
                    visibleWords=len(' '.join(self.text).split()))


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def fetch(url):
    request = Request(url, headers={'User-Agent': 'AptPro-SEO-Audit/2', 'Cache-Control': 'no-cache'})
    with build_opener(NoRedirect()).open(request, timeout=30) as response:
        if response.status != 200:
            raise ValueError(f'{url}: HTTP {response.status}')
        return response.read().decode('utf-8'), response.headers


def blocked(directives):
    return any(re.search(r'\b(noindex|none)\b', value, re.I) for value in directives)


def identity_errors(page, url, headers):
    errors = []
    for name, values in [('canonical', page.canonicals), ('og:url', page.og_urls)]:
        if values != [url]:
            errors.append(f'expected exactly one {name} equal to {url}, found {values}')
    if page.outside_head:
        errors.append(f'metadata outside head: {page.outside_head}')
    if blocked(page.robots + headers.get_all('X-Robots-Tag', [])):
        errors.append('unexpected noindex')
    for field in headers.get_all('Link', []):
        for target, params in re.findall(r'<([^>]*)>((?:[^,"<]|"[^"]*")*)', field):
            rel = re.search(r';\s*rel\s*=\s*(?:"([^"]*)"|([^;\s]+))', params, re.I)
            if rel and 'canonical' in (rel[1] or rel[2]).lower().split() and urljoin(url, target) != url:
                errors.append(f'conflicting HTTP canonical: {target}')
    return errors


def sitemap_urls(xml):
    root = ET.fromstring(xml)
    if root.tag != NS + 'urlset':
        raise ValueError('Expected sitemap urlset')
    return [entry.findtext(NS + 'loc', '') for entry in root.findall(NS + 'url')]


def schema_errors(page, url):
    errors = []
    nodes = [node for schema in page.schemas for node in schema.get('@graph', [schema])]
    provider = ORIGIN + '/#organization'
    if sum(n.get('@id') == provider for n in nodes) != 1:
        errors.append('expected one stable provider entity')
    for node in nodes:
        if node.get('@type') == 'Service':
            if node.get('provider', {}).get('@id') != provider or node.get('url') != url:
                errors.append('Service provider or URL incorrect')
            if not node.get('name') or not node.get('description'):
                errors.append('incomplete Service entity')
        if node.get('@type') == 'BreadcrumbList':
            items = node.get('itemListElement', [])
            if [i.get('position') for i in items] != list(range(1, len(items) + 1)):
                errors.append('breadcrumb positions invalid')
            if not items or items[-1].get('item') != url:
                errors.append('breadcrumb destination incorrect')
    if url != ORIGIN + '/' and not any(n.get('@type') == 'BreadcrumbList' for n in nodes):
        errors.append('missing semantic breadcrumb')
    return errors


def parsed(html):
    page = Page()
    page.feed(html)
    page.close()
    return page


def audit(production=False):
    from email.message import Message
    files = {}
    for file in OUT.rglob('*.html'):
        name = file.relative_to(OUT).as_posix()
        if name in ('404.html', '_not-found.html', '_not-found/index.html'):
            continue
        route = '/' if name == 'index.html' else '/' + name.removesuffix('.html')
        files[ORIGIN + route] = file
    if ORIGIN + '/' not in files:
        raise ValueError('Missing exported homepage')

    xml = (OUT / 'sitemap.xml').read_text(encoding='utf-8')
    urls = sitemap_urls(fetch(SITEMAP)[0] if production else xml)
    errors, pages, reports = [], {}, {}
    for label, inventory in [('exported HTML', list(files)), ('exported sitemap', sitemap_urls(xml))]:
        if Counter(urls) != Counter(inventory):
            errors.append(f'Sitemap differs from {label}: missing {list((Counter(inventory)-Counter(urls)).elements())}, '
                          f'extra {list((Counter(urls)-Counter(inventory)).elements())}')
    for url in sorted(set(files) | set(urls)):
        route = urlsplit(url).path
        if url not in files or url != ORIGIN + route or route != '/' and route.endswith('/'):
            errors.append(f'Unexpected public URL: {url}')
            continue
        try:
            html = files[url].read_text(encoding='utf-8')
            headers = Message()
            expected = parsed(html)
            if production:
                html, headers = fetch(url)
            page = parsed(html) if production else expected
            issues = identity_errors(page, url, headers) + schema_errors(page, url)
            if production and (page.text != expected.text or page.schemas != expected.schemas
                               or page.description != expected.description or page.headings != expected.headings):
                issues.append('deployed content differs from export')
            if not page.title or not page.description or len(page.headings['h1']) != 1:
                issues.append('expected title, description and one H1')
            if 'devops@aptpro.co.ke' in html or '.workers.dev' in html:
                issues.append('internal operational identifier exposed')
            errors.extend(f'{route}: {issue}' for issue in issues)
            pages[route] = page
            reports[route] = dict(httpStatus=200 if production else None, **page.report(),
                                  linkHeaders=headers.get_all('Link', []), robotsHeaders=headers.get_all('X-Robots-Tag', []))
        except (ValueError, HTTPError, URLError, TimeoutError) as exc:
            errors.append(f'{route}: {exc}')

    for field in ('title', 'description'):
        for value, count in Counter(getattr(p, field) for p in pages.values()).items():
            if count > 1:
                errors.append(f'Duplicate {field}: {value}')
    for route, page in pages.items():
        for link in page.links:
            target = urlsplit(urljoin(ORIGIN + route, link))
            if target.hostname != 'aptpro.co.ke':
                continue
            path = unquote(target.path)
            if path in pages:
                if target.fragment and unquote(target.fragment) not in pages[path].ids:
                    errors.append(f'{route}: broken fragment {link}')
            elif not (OUT / path.lstrip('/')).is_file():
                errors.append(f'{route}: broken internal link {link}')
    robots = fetch(ORIGIN + '/robots.txt')[0] if production else (OUT / 'robots.txt').read_text()
    if 'Allow: /' not in robots or f'Sitemap: {SITEMAP}' not in robots:
        errors.append('Robots policy or sitemap incorrect')
    if not blocked(parsed((OUT / '404.html').read_text(encoding='utf-8')).robots):
        errors.append('404 must be noindex')
    return dict(origin=ORIGIN, pages=reports, errors=sorted(set(errors)), routeCount=len(pages))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--production', action='store_true')
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    result = audit(args.production)
    if args.output:
        args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({key: result[key] for key in ('routeCount', 'errors')}, indent=2))
    raise SystemExit(bool(result['errors']))
