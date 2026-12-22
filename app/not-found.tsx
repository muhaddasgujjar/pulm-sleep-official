import Link from "next/link";
import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";
import { PRACTICE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const POPULAR = [
  { href: "/services", label: "Services" },
  { href: "/doctors", label: "Our doctors" },
  { href: "/locations", label: "Locations" },
  { href: "/therapy", label: "Weight-loss therapy for sleep apnea" },
];

/** Served for every unknown URL (including /404) with a real 404 status. */
export default function NotFound() {
  return (
    <SiteLayout>
      <section className="fr in page-hero" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", boxSizing: "border-box" }}>
        <p className="eb">Error 404 · Page not found</p>
        <h1 className="h1" style={{ marginTop: "14px" }}>We could not find that page.</h1>
        <p className="bd" style={{ marginTop: "18px", maxWidth: "640px", fontSize: "20px" }}>
          The link may be old or mistyped. Try one of the pages below, or call us at{" "}
          <a href={PRACTICE.phoneHref} className="lk">
            {PRACTICE.phone}
          </a>
          .
        </p>
        <div className="btn-row" style={{ marginTop: "28px", display: "flex", gap: "14px" }}>
          <Link href="/" className="btn bp">
            {"Go home "}
            <span className="ar">→</span>
          </Link>
          <Link href="/book" className="btn bs">Request an appointment</Link>
        </div>
        <nav aria-label="Popular pages" style={{ marginTop: "30px" }}>
          <p className="eb" style={{ color: "#3a6082" }}>Popular pages</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 28px", marginTop: "12px" }}>
            {POPULAR.map((p) => (
              <Link key={p.href} href={p.href} className="lk">
                {p.label} <span className="ar">→</span>
              </Link>
            ))}
          </div>
        </nav>
      </section>
    </SiteLayout>
  );
}
