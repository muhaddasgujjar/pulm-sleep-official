import Link from "next/link";
import SiteLayout from "./(site)/layout";

export default function NotFound() {
  return (
    <SiteLayout>
      <section className="fr in page-hero" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", boxSizing: "border-box" }}>
        <p className="eb">Page not found</p>
        <h1 className="h1" style={{ marginTop: "14px" }}>We could not find that page.</h1>
        <div className="btn-row" style={{ marginTop: "28px", display: "flex", gap: "14px" }}>
          <Link href="/" className="btn bp">
            {"Go home "}
            <span className="ar">→</span>
          </Link>
          <Link href="/book" className="btn bs">Request an appointment</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
