import { ConversionEvents } from "./ConversionEvents";
import Link from "next/link";

import { ArrowUpRight, Menu, ChevronDown, MessageCircle } from "lucide-react";
import { serviceOptions } from "@/lib/enquiry-options";
import { LogoMark } from "./BrandMotif";

function NavLinks() {
  return (
    <>
      <details className="services-menu">
        <summary>
          Services <ChevronDown size={15} />
        </summary>
        <div className="dropdown">
          <a href="/services">All services</a>
          {serviceOptions.map((s) => (
            <a key={s.slug} href={"/" + s.slug}>
              {s.name}
            </a>
          ))}
        </div>
      </details>
      {[
        ["Industries", "/industries"],
        ["Our Work", "/projects"],
        ["About", "/about"],
        ["Contact", "/contact"],
      ].map(([name, href]) => (
        <a key={href} href={href}>
          {name}
        </a>
      ))}
    </>
  );
}
export function SiteHeader() {
  return (
    <header>
      <ConversionEvents />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="bar wrap">
        <Link prefetch={false} href="/" className="brand">
          <span aria-hidden="true">
            <LogoMark />
          </span>
          <span>
            AptPro<small>Business &amp; IT Solutions</small>
          </span>
        </Link>
        <nav aria-label="Primary" className="desktop">
          <NavLinks />
        </nav>
        <a className="button" href="/contact" data-quote>
          Get a Quote <ArrowUpRight size={17} />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Navigation menu">
            <Menu />
          </summary>
          <nav aria-label="Mobile">
            <NavLinks />
          </nav>
        </details>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <strong>AptPro Business &amp; IT Solutions</strong>
          <p>Nairobi, Kenya</p>
        </div>
        <nav aria-label="Further information">
          {[
            ["Local services", "/nairobi"],
            ["Resources", "/resources"],
            ["Solutions", "/solutions"],
            ["Labs", "/labs"],
            ["Email", "mailto:info@aptpro.co.ke"],
          ].map(([name, url]) => (
            <a key={url} href={url}>
              {name}
            </a>
          ))}
        </nav>
      </div>
      <a
        className="float"
        href="https://wa.me/254721494510"
        aria-label="Message AptPro on WhatsApp"
      >
        <MessageCircle size={23} />
      </a>
    </footer>
  );
}
