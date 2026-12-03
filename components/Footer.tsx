// TODO(practice): confirm therapy copy. Generic wording from the approved design: no drug names, dosing, efficacy numbers or claims.
import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/images";
import { SOCIAL } from "@/lib/site";

/** Animated site footer, ported verbatim from the design (identical on every inner page). */
export function Footer() {
  return (
    <footer id="foot" className="site-footer" style={{ position: "relative", width: "1318px", boxSizing: "border-box", margin: "60px auto 40px", borderRadius: "44px", padding: "52px 56px 32px", background: "linear-gradient(135deg,rgba(13,53,88,.96),rgba(27,95,166,.9))", border: "1px solid rgba(255,255,255,.35)", boxShadow: "0 30px 70px -30px rgba(13,53,88,.7)", color: "#fff", display: "grid", gridTemplateColumns: "1.3fr 1fr 1.2fr 1.2fr", gap: "40px", fontSize: "16px", lineHeight: "1.9", overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none" }}>
        <i className="bu" style={{ left: "8%", width: "26px", height: "26px" }} />
        <i className="bu" style={{ left: "22%", width: "14px", height: "14px", animationDelay: "-3s" }} />
        <i className="bu" style={{ left: "41%", width: "34px", height: "34px", animationDelay: "-6s" }} />
        <i className="bu" style={{ left: "58%", width: "18px", height: "18px", animationDelay: "-1.5s" }} />
        <i className="bu" style={{ left: "76%", width: "28px", height: "28px", animationDelay: "-4.5s" }} />
        <i className="bu" style={{ left: "90%", width: "12px", height: "12px", animationDelay: "-7.5s" }} />
      </div>
      <div className="fc" style={{ "--i": "0", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <Image className="lg" src={img.logo} alt="" width={58} height={58} />
          <span className="shim" style={{ fontSize: "30px", fontWeight: "500", letterSpacing: "-.01em" }}>
            PulmSleep
          </span>
        </div>
        <p style={{ marginTop: "14px", color: "#dcecf9", lineHeight: "1.6" }}>
          {"Pulmonary & Sleep Associates of Mercer Bucks. Expert pulmonary and sleep care for better health."}
        </p>
        <p className="shim" style={{ marginTop: "14px", fontSize: "22px", fontWeight: "300", letterSpacing: "-.01em" }}>
          Breathe easy. Sleep well.
        </p>
        <Link href="/therapy" className="fl" style={{ marginTop: "12px", fontSize: "15px", color: "#bfe3ff" }}>
          New: FDA-approved therapy for weight loss in sleep apnea patients →
        </Link>
        <div className="foot-social">
          <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="PulmSleep on Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
            </svg>
          </a>
          <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="PulmSleep on Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>
      <div className="fc" style={{ "--i": "1", position: "relative" }}>
        <b className="fh">
          Explore
        </b>
        <div style={{ marginTop: "10px" }}>
          <Link className="fl fi" style={{ "--i": "0" }} href="/">
            Home
          </Link>
          <Link className="fl fi" style={{ "--i": "1" }} href="/services">
            Services
          </Link>
          <Link className="fl fi" style={{ "--i": "2" }} href="/doctors">
            Our Doctors
          </Link>
          <Link className="fl fi" style={{ "--i": "3" }} href="/approach">
            Our Approach
          </Link>
          <Link className="fl fi" style={{ "--i": "4" }} href="/locations">
            Locations
          </Link>
          <Link className="fl fi" style={{ "--i": "5" }} href="/book">
            Book Appointment
          </Link>
        </div>
      </div>
      <div className="fc" style={{ "--i": "2", position: "relative" }}>
        <b className="fh">
          Locations
        </b>
        <div style={{ marginTop: "10px" }}>
          <a className="fl fi" style={{ "--i": "0" }} href="https://www.google.com/maps/search/?api=1&query=2113%20Klockner%20Rd%2C%20Hamilton%2C%20NJ%2008690" target="_blank" rel="noopener noreferrer">
            2113 Klockner Rd
          </a>
          <span className="fi" style={{ "--i": "1", display: "block" }}>
            Hamilton, NJ 08690
          </span>
          <a className="fl fi" style={{ "--i": "2", marginTop: "10px" }} href="https://www.google.com/maps/search/?api=1&query=301%20Oxford%20Valley%20Rd%2C%20Suite%20104B%2C%20Yardley%2C%20PA%2019067" target="_blank" rel="noopener noreferrer">
            301 Oxford Valley Rd, Suite 104B
          </a>
          <span className="fi" style={{ "--i": "3", display: "block" }}>
            Yardley, PA 19067
          </span>
        </div>
      </div>
      <div className="fc" style={{ "--i": "3", position: "relative" }}>
        <b className="fh">
          Contact
        </b>
        <div style={{ marginTop: "10px" }}>
          <a className="fl fi" style={{ "--i": "0" }} href="tel:+16097105526">
            Phone: 609-710-5526
          </a>
          <span className="fi" style={{ "--i": "1", display: "block" }}>
            Fax: 609-503-4194
          </span>
          <a className="fl fi" style={{ "--i": "2" }} href="mailto:info@pulmsleep.org">
            info@pulmsleep.org
          </a>
          <a className="fl fi" style={{ "--i": "3" }} href="tel:+18447053309">
            Billing: 844-705-3309
          </a>
          <a className="fl fi" style={{ "--i": "4" }} href="https://pay.balancecollect.com/m/pandsa" target="_blank" rel="noopener noreferrer">
            Pay a bill →
          </a>
          <span className="fi" style={{ "--i": "5", display: "block", color: "#dcecf9", fontSize: "15px" }}>
            <i className="live" />
            Mon–Fri, 9:00 AM – 4:00 PM
          </span>
        </div>
      </div>
      <p className="fi foot-legal" style={{ "--i": "6", gridColumn: "span 4", borderTop: "1px solid rgba(255,255,255,.3)", paddingTop: "20px", fontSize: "14px", color: "#dcecf9", position: "relative", marginRight: "70px" }}>
        {"© 2026 Pulmonary & Sleep Associates of Mercer Bucks · For medical emergencies call 911."}
      </p>
      <a href="#top" className="up" aria-label="Back to top">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </a>
    </footer>  );
}
