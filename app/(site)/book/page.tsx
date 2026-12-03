// TODO(practice): confirm therapy copy. Generic wording from the approved design: no drug names, dosing, efficacy numbers or claims.
import Link from "next/link";
import type { Metadata } from "next";
import { BookForm } from "@/components/BookForm";

export const metadata: Metadata = {
  title: "Request an appointment",
  description: "Send an appointment request and our office will contact you to schedule. Requests are not confirmed appointments.",
  alternates: { canonical: "/book" },
  openGraph: { title: "Request an appointment", description: "Send an appointment request and our office will contact you to schedule. Requests are not confirmed appointments.", url: "/book" },
};

export default function BookPage() {
  return (
    <>
      {" "}
      <section className="fr in page-hero auto-h" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", height: "310px", boxSizing: "border-box", overflow: "hidden" }}>
        <p className="eb tp" style={{ "--d": ".3s" }}>
          Book appointment
        </p>
        <h1 className="h1" style={{ marginTop: "14px", maxWidth: "880px" }}>
          <span className="w" style={{ "--i": "0" }}>
            Request
          </span>
          {" "}
          <span className="w" style={{ "--i": "1" }}>
            an
          </span>
          {" "}
          <span className="w" style={{ "--i": "2" }}>
            appointment.
          </span>
        </h1>
        <p className="bd tp" style={{ "--d": "0.69s", marginTop: "18px", maxWidth: "620px", fontSize: "20px" }}>
          Tell us what you need and our office will contact you to schedule. Requests are not confirmed appointments.
        </p>
      </section>
      {" "}
      <div className="rg rg-12" style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "repeat(12,minmax(0,1fr))", gap: "28px", alignItems: "start" }}>
        <BookForm />
        <aside style={{ gridColumn: "span 4", display: "flex", flexDirection: "column", gap: "20px" }} aria-label="Other ways to book">
          {" "}
          <Link href="/therapy" className="hov in" style={{ display: "block", textDecoration: "none", borderRadius: "36px", padding: "28px 30px", animationDelay: ".55s", background: "linear-gradient(135deg,#1d5aa3,#6a53a8)", color: "#fff", boxShadow: "0 24px 50px -24px rgba(42,111,192,.9)" }}>
            <span className="chip" style={{ height: "28px", fontSize: "12px", fontWeight: "700", letterSpacing: ".1em", background: "#fff", color: "#1b5fa6" }}>
              NEW
            </span>
            <h2 className="h3" style={{ color: "#fff", marginTop: "12px" }}>
              FDA-approved therapy for weight loss in sleep apnea patients
            </h2>
            <p style={{ marginTop: "8px", fontSize: "16px", lineHeight: "1.5", color: "#e6f1fb" }}>
              {"Choose “Weight-loss therapy for sleep apnea (ask)” as the appointment type. "}
              <b style={{ textDecoration: "underline" }}>
                Learn more →
              </b>
            </p>
          </Link>
          {" "}
          <section className="fr hov in" style={{ borderRadius: "36px", padding: "30px", animationDelay: ".6s" }}>
            <h2 className="h3">
              Prefer to call?
            </h2>
            <a href="tel:+16097105526" className="btn bp" style={{ marginTop: "16px", display: "flex", gap: "10px" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
              609-710-5526
            </a>
            <p className="bd" style={{ marginTop: "12px", fontSize: "16px" }}>
              Monday – Friday, 9:00 AM – 4:00 PM
            </p>
          </section>
          <section className="fr hov in" style={{ borderRadius: "36px", padding: "30px", animationDelay: ".7s" }}>
            <h2 className="h3">
              Book online
            </h2>
            <p className="bd" style={{ marginTop: "8px", fontSize: "16px" }}>
              The practice also lists these external booking pages.
            </p>
            <div style={{ marginTop: "14px", fontSize: "16px", lineHeight: "2.1", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <a className="lk" href="http://provider.kareo.com/dr-fareeha-hafeez-1#?view=booking" target="_blank" rel="noopener noreferrer">
                {"Dr. Fareeha Hafeez: Kareo "}
                <span className="ar">
                  →
                </span>
              </a>
              <a className="lk" href="https://www.tebra.com/care/provider/nasir-malik-md-1770831984?lid=169920408" target="_blank" rel="noopener noreferrer">
                {"Dr. Nasir Malik: Tebra "}
                <span className="ar">
                  →
                </span>
              </a>
              <a className="lk" href="https://www.zocdoc.com/practice/pulmonary-and-sleep-associates-of-mercer-bucks-128015?lock=true&isNewPatient=false&referrerType=widget" target="_blank" rel="noopener noreferrer">
                {"Book on Zocdoc "}
                <span className="ar">
                  →
                </span>
              </a>
            </div>
          </section>
          <section className="fr hov in" style={{ borderRadius: "36px", padding: "30px", animationDelay: ".8s" }}>
            <h2 className="h3">
              What happens next
            </h2>
            <ol style={{ margin: "14px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
              <li style={{ display: "flex", gap: "14px", alignItems: "center" }} className="bd">
                <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                  1
                </span>
                <span style={{ fontSize: "17px" }}>
                  You send your request.
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px", alignItems: "center" }} className="bd">
                <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                  2
                </span>
                <span style={{ fontSize: "17px" }}>
                  Our office contacts you to schedule.
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px", alignItems: "center" }} className="bd">
                <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontWeight: "600", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                  3
                </span>
                <span style={{ fontSize: "17px" }}>
                  You visit at a time we confirm with you.
                </span>
              </li>
            </ol>
          </section>
        </aside>
      </div>
      {" "}
    </>
  );
}
