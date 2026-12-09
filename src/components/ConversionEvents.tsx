"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import options from "@/lib/enquiry-options.json";

function routeContext(path: string) {
  const slug = path.replace(/^\/|\/$/g, "");
  const service = options.services.find((s) => s.slug === slug)?.slug;
  const project = options.projects.find(
    (p) => "projects/" + p.slug === slug,
  )?.slug;
  if (service) return { page: "service", service };
  if (project) return { page: "case", project };
  const fixed: Record<string, string> = {
    "": "home",
    services: "services",
    projects: "portfolio",
    contact: "contact",
    about: "about",
  };
  const section = slug.split("/")[0];
  const groups: Record<string, string> = {
    industries: "industry",
    resources: "resource",
    labs: "labs",
  };
  return { page: fixed[slug] || groups[section] || "other" };
}
function referral() {
  const campaign = new URLSearchParams(location.search).has("utm_source");
  if (campaign) return "campaign";
  if (!document.referrer) return "direct";
  try {
    const from = new URL(document.referrer);
    if (from.origin === location.origin) return "internal";
    const domain = from.hostname.toLowerCase();
    const within = (suffix: string) =>
      domain === suffix || domain.endsWith("." + suffix);
    if (
      [
        "google.com",
        "google.co.ke",
        "bing.com",
        "duckduckgo.com",
        "search.yahoo.com",
      ].some(within)
    )
      return "search";
    if (
      [
        "linkedin.com",
        "facebook.com",
        "instagram.com",
        "t.co",
        "x.com",
        "whatsapp.com",
        "youtube.com",
      ].some(within)
    )
      return "social";
    return "referral";
  } catch {
    return "unknown";
  }
}
function sourceGroup() {
  const source = referral();
  try {
    if (source !== "internal") {
      sessionStorage.setItem("aptpro-source-group", source);
      return source;
    }
    const previous = sessionStorage.getItem("aptpro-source-group");
    return previous && options.sourceGroups.includes(previous)
      ? previous
      : "unknown";
  } catch {
    return source === "internal" ? "unknown" : source;
  }
}
function targetContext(search: string) {
  const params = new URLSearchParams(search);
  const service = options.services.find(
    (s) => s.slug === params.get("service"),
  )?.slug;
  const project = options.projects.find(
    (p) => p.slug === params.get("project"),
  )?.slug;
  return { service, project };
}
type Context = { service?: string; project?: string };
export function track(event: string, service?: string, context: Context = {}) {
  if (navigator.doNotTrack === "1") return;
  const page = routeContext(location.pathname);
  const preset: Context =
    page.page === "contact" ? targetContext(location.search) : {};
  const body = JSON.stringify({
    event,
    page: page.page,
    source: sourceGroup(),
    service: service || context.service || preset.service || page.service,
    project: context.project || preset.project || page.project,
  });
  void fetch("/api/events", {
    method: "POST",
    body,
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    referrerPolicy: "no-referrer",
  }).catch(() => {});
}
export function ConversionEvents() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      const navigation = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      if (
        previousPath.current === null &&
        referral() !== "internal" &&
        navigation?.type !== "reload" &&
        navigation?.type !== "back_forward"
      )
        track("site_entry");
      track("page_view");
      previousPath.current = pathname;
    }
    const isCase = routeContext(pathname).page === "case";
    let engaged = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function engage() {
      if (isCase && !engaged) {
        engaged = true;
        track("case_engaged");
      }
    }
    function watch() {
      clearTimeout(timer);
      if (isCase && !engaged && !document.hidden)
        timer = setTimeout(engage, 10000);
    }
    watch();
    document.addEventListener("visibilitychange", watch);
    function click(e: MouseEvent) {
      const el = e.target instanceof Element ? e.target : null;
      for (const d of document.querySelectorAll<HTMLDetailsElement>(
        "header details[open]",
      ))
        if (!d.contains(el)) d.open = false;
      const a = el?.closest("a");
      if (!a) return;
      if (a.hasAttribute("data-quote")) {
        engage();
        track("quote_click", undefined, targetContext(a.search));
      }
      if (a.href.startsWith("https://wa.me/")) track("whatsapp_click");
      if (a.href.startsWith("mailto:")) track("email_click");
    }
    function key(e: KeyboardEvent) {
      const d =
        document.activeElement?.closest<HTMLDetailsElement>("details[open]");
      if (e.key === "Escape" && d) {
        d.open = false;
        d.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", watch);
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, [pathname]);
  return null;
}
