import Image from "next/image";
import type { Metadata } from "next";
import { img } from "@/lib/images";
import { CtaBand } from "@/components/CtaBand";
import { Reviews } from "@/components/Reviews";

export const metadata: Metadata = {
  title: "Our approach",
  description: "Integrated care built around you: comprehensive evaluation and treatment for both pulmonary and sleep conditions.",
  alternates: { canonical: "/approach" },
  openGraph: { title: "Our approach", description: "Integrated care built around you: comprehensive evaluation and treatment for both pulmonary and sleep conditions.", url: "/approach" },
};

export default function ApproachPage() {
  return (
    <>
      {" "}
      <section className="fr in page-hero auto-h" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", height: "360px", boxSizing: "border-box", overflow: "hidden" }}>
        <p className="eb tp" style={{ "--d": ".3s" }}>
          Our approach
        </p>
        <h1 className="h1" style={{ marginTop: "14px", maxWidth: "880px" }}>
          <span className="w" style={{ "--i": "0" }}>
            Integrated
          </span>
          {" "}
          <span className="w" style={{ "--i": "1" }}>
            care,
          </span>
          {" "}
          <span className="w" style={{ "--i": "2" }}>
            built
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            around
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            you.
          </span>
        </h1>
        <p className="bd tp" style={{ "--d": "0.85s", marginTop: "18px", maxWidth: "620px", fontSize: "20px" }}>
          Comprehensive evaluation and treatment for both pulmonary and sleep conditions.
        </p>
        <Image className="br pp hero-art" src={img.lungs} alt="Clear glass lungs" width={380} height={366} style={{ position: "absolute", right: "50px", top: "36px", width: "380px", height: "366px", "--d": ".6s" }} />
      </section>
      {" "}
      <div className="steps" style={{ position: "relative", marginTop: "50px" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "40px", right: "40px", top: "44px", height: "2px", background: "linear-gradient(90deg,rgba(255,255,255,0),#fff 10%,#fff 90%,rgba(255,255,255,0))" }} />
        <div className="rg rg-4" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "20px" }}>
          <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px", height: "310px", boxSizing: "border-box", animationDelay: "0.35s" }}>
            <div className="stn" style={{ width: "62px", height: "62px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontSize: "22px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 8px rgba(255,255,255,.6)" }}>
              01
            </div>
            <h2 className="h3" style={{ marginTop: "26px", fontSize: "28px" }}>
              Evaluate
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              A comprehensive evaluation for both pulmonary and sleep conditions, in one practice.
            </p>
          </article>
          <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px", height: "310px", boxSizing: "border-box", animationDelay: "0.47s" }}>
            <div className="stn" style={{ width: "62px", height: "62px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontSize: "22px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 8px rgba(255,255,255,.6)" }}>
              02
            </div>
            <h2 className="h3" style={{ marginTop: "26px", fontSize: "28px" }}>
              Diagnose
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Advanced diagnostics: pulmonary function tests, sleep studies, and monitoring.
            </p>
          </article>
          <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px", height: "310px", boxSizing: "border-box", animationDelay: "0.59s" }}>
            <div className="stn" style={{ width: "62px", height: "62px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontSize: "22px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 8px rgba(255,255,255,.6)" }}>
              03
            </div>
            <h2 className="h3" style={{ marginTop: "26px", fontSize: "28px" }}>
              Personalize
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Customized treatment plans, tailored to asthma, COPD, sleep apnea, or insomnia.
            </p>
          </article>
          <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px", height: "310px", boxSizing: "border-box", animationDelay: "0.71s" }}>
            <div className="stn" style={{ width: "62px", height: "62px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontSize: "22px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 8px rgba(255,255,255,.6)" }}>
              04
            </div>
            <h2 className="h3" style={{ marginTop: "26px", fontSize: "28px" }}>
              Follow up
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Ongoing management and follow-up, including medication plans and lifestyle adjustments, in person or by telemedicine.
            </p>
          </article>
        </div>
      </div>
      {" "}
      <div style={{ marginTop: "70px" }}>
        <p className="eb tp" style={{ "--d": ".5s" }}>
          Why patients choose us
        </p>
        <h2 className="h2" style={{ marginTop: "12px" }}>
          <span className="w" style={{ "--i": "2" }}>
            What
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            sets
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            our
          </span>
          {" "}
          <span className="w" style={{ "--i": "5" }}>
            care
          </span>
          {" "}
          <span className="w" style={{ "--i": "6" }}>
            apart.
          </span>
        </h2>
      </div>
      {" "}
      <div className="rg rg-2" style={{ marginTop: "30px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "20px" }}>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "30px 34px", height: "170px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "flex-start", animationDelay: "0.50s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <div>
            <h3 className="h3" style={{ fontSize: "26px" }}>
              Integrated Care
            </h3>
            <p className="bd" style={{ marginTop: "8px", fontSize: "17px" }}>
              Comprehensive evaluation and treatment for both pulmonary and sleep conditions.
            </p>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "30px 34px", height: "170px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "flex-start", animationDelay: "0.60s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <div>
            <h3 className="h3" style={{ fontSize: "26px" }}>
              Advanced Diagnostics
            </h3>
            <p className="bd" style={{ marginTop: "8px", fontSize: "17px" }}>
              Pulmonary function tests, sleep studies, and monitoring.
            </p>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "30px 34px", height: "170px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "flex-start", animationDelay: "0.70s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <div>
            <h3 className="h3" style={{ fontSize: "26px" }}>
              Customized Treatment
            </h3>
            <p className="bd" style={{ marginTop: "8px", fontSize: "17px" }}>
              Tailored plans for asthma, COPD, sleep apnea, and insomnia.
            </p>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "30px 34px", height: "170px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "flex-start", animationDelay: "0.80s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <div>
            <h3 className="h3" style={{ fontSize: "26px" }}>
              Compassionate Support
            </h3>
            <p className="bd" style={{ marginTop: "8px", fontSize: "17px" }}>
              A team that guides patients through treatment.
            </p>
          </div>
        </article>
      </div>
      {" "}
      <Reviews />
      <CtaBand />
      {" "}
    </>
  );
}
