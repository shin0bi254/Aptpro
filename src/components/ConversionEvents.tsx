"use client";
import { useEffect } from "react";
export function track(event: string, service?: string) {
  const body = JSON.stringify(service ? { event, service } : { event });
  void fetch("/api/events", {
    method: "POST",
    body,
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    referrerPolicy: "no-referrer",
  }).catch(() => {});
}
export function ConversionEvents() {
  useEffect(() => {
    function click(e: MouseEvent) {
      const el = e.target instanceof Element ? e.target : null;
      for (const d of document.querySelectorAll<HTMLDetailsElement>(
        "header details[open]",
      ))
        if (!d.contains(el)) d.open = false;
      const a = el?.closest("a");
      if (a?.hasAttribute("data-quote")) track("quote_click");
      if (a?.href.startsWith("https://wa.me/")) track("whatsapp_click");
      if (a?.href.startsWith("mailto:")) track("email_click");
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
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, []);
  return null;
}
