"""Negative controls for the release audit. Run with python tools/test-seo-audit.py."""
import runpy
import unittest
from email.message import Message
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

seo = runpy.run_path(str(Path(__file__).with_name('seo-audit.py')))
HOME = 'https://aptpro.co.ke/'
CANONICAL = f'<link rel="canonical" href="{HOME}"/>'
OG = f'<meta property="og:url" content="{HOME}"/>'


class RouteIdentityTest(unittest.TestCase):
    def errors(self, head, headers=None, body=''):
        page = seo['parsed'](f'<html><head>{head}</head><body>{body}</body></html>')
        return seo['identity_errors'](page, HOME, headers or Message())

    def test_distinct_head_declarations(self):
        self.assertEqual(self.errors(CANONICAL + OG), [])
        for invalid in ['', CANONICAL, OG, CANONICAL * 2 + OG, CANONICAL + OG * 2,
                        CANONICAL.replace(HOME, HOME + 'services') + OG,
                        CANONICAL + OG.replace(HOME, HOME + 'services'),
                        CANONICAL.replace(HOME, HOME + '?utm_source=test') + OG]:
            with self.subTest(head=invalid):
                self.assertTrue(self.errors(invalid))
        self.assertTrue(self.errors(OG, body=CANONICAL))

    def test_robots_and_headers(self):
        head = CANONICAL + OG
        for name in ['robots', 'googlebot']:
            with self.subTest(name=name):
                self.assertTrue(self.errors(head + f'<meta name="{name}" content="noindex,follow">'
                                            + '<meta name="robots" content="index,follow">'))
        headers = Message()
        headers['Link'] = '</style.css>; rel=preload, </services>; rel="canonical"'
        self.assertTrue(self.errors(head, headers))
        headers.replace_header('Link', '</>; rel="canonical"')
        self.assertEqual(self.errors(head, headers), [])
        headers['X-Robots-Tag'] = 'Googlebot: NONE'
        self.assertTrue(self.errors(head, headers))

    def test_sitemap_must_match_public_html(self):
        with TemporaryDirectory() as folder:
            out = Path(folder)
            (out / 'index.html').write_text(f'<head>{CANONICAL}{OG}</head>')
            (out / '404.html').write_text('<meta name="robots" content="noindex">')
            (out / 'robots.txt').write_text('Allow: /\nSitemap: ' + HOME + 'sitemap.xml')
            (out / 'sitemap.xml').write_text(
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
                f'<url><loc>{HOME}services</loc></url></urlset>')
            with patch.dict(seo['audit'].__globals__, OUT=out):
                errors = seo['audit']()['errors']
            self.assertTrue(any('Sitemap differs from exported HTML' in msg for msg in errors))


if __name__ == '__main__':
    unittest.main()
