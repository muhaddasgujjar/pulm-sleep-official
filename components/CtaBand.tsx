import Link from "next/link";

/** "Ready when you are" band shown near the end of most inner pages (ported verbatim). */
export function CtaBand() {
  return (
    <section
      className="fr in cta-band"
      style={{ position: "relative", marginTop: "60px", borderRadius: "48px", padding: "64px 56px", textAlign: "center", height: "390px", boxSizing: "border-box", overflow: "hidden" }}
    >
      <p className="eb">Ready when you are</p>
      <h2 className="h2" style={{ maxWidth: "760px", margin: "14px auto 0" }}>
        Take the first step toward better breathing and sleep.
      </h2>
      <p className="bd" style={{ margin: "14px auto 0", maxWidth: "520px" }}>
        Send an appointment request and our office will contact you to schedule.
      </p>
      <div className="btn-row" style={{ marginTop: "26px", display: "flex", gap: "14px", justifyContent: "center" }}>
        <Link href="/book" className="btn bp">
          {"Book Appointment "}
          <span className="ar">→</span>
        </Link>
        <Link href="/locations" className="btn bs">
          Find a location
        </Link>
      </div>
    </section>
  );
}
