import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};
export default function NotFound() {
  return (
    <div className="wrap intro">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>
        The address may have changed.{" "}
        <a href="/services">Browse our services</a> or{" "}
        <Link prefetch={false} href="/">
          return home
        </Link>
        .
      </p>
    </div>
  );
}
