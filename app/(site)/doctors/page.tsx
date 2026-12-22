import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { doctorPortrait } from "@/lib/images";
import { CtaBand } from "@/components/CtaBand";
import { Reviews } from "@/components/Reviews";

export const metadata: Metadata = {
  title: "Our doctors",
  description: "Dr. Fareeha Hafeez and Dr. Nasir Malik, board-certified pulmonary and sleep specialists caring for patients in Mercer and Bucks County.",
  alternates: { canonical: "/doctors" },
  openGraph: { title: "Our doctors", description: "Dr. Fareeha Hafeez and Dr. Nasir Malik, board-certified pulmonary and sleep specialists caring for patients in Mercer and Bucks County.", url: "/doctors" },
};

export default function DoctorsPage() {
  return (
    <>
      {" "}
      <section className="fr in page-hero auto-h" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", height: "330px", boxSizing: "border-box", overflow: "hidden" }}>
        <p className="eb tp" style={{ "--d": ".3s" }}>
          Our doctors
        </p>
        <h1 className="h1" style={{ marginTop: "14px", maxWidth: "880px" }}>
          <span className="w" style={{ "--i": "0" }}>
            Board-certified
          </span>
          {" "}
          <span className="w" style={{ "--i": "1" }}>
            pulmonary
          </span>
          {" "}
          <span className="w" style={{ "--i": "2" }}>
            and
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            sleep
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            specialists.
          </span>
        </h1>
        <p className="bd tp" style={{ "--d": "0.85s", marginTop: "18px", maxWidth: "620px", fontSize: "20px" }}>
          Dr. Fareeha Hafeez and Dr. Nasir Malik care for patients in Mercer and Bucks County.
        </p>
      </section>
      {" "}
      <div className="rg rg-2" style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "24px", alignItems: "stretch" }}>
        <article className="fr hov in" style={{ borderRadius: "44px", padding: "22px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.4s" }}>
          <div className="ph doc-photo" style={{ position: "relative", aspectRatio: "1 / 1", borderRadius: "30px", overflow: "hidden", background: "#dbeaf6" }}>
            <Image src={doctorPortrait.hafeez} alt="Dr. Fareeha Hafeez outside the Pulmonary & Sleep Associates office" placeholder="blur" sizes="(max-width: 767px) 100vw, 50vw" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 30%", display: "block" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(13,53,88,0) 60%,rgba(13,53,88,.45))" }} />
            <span className="chip" style={{ position: "absolute", left: "18px", bottom: "18px", background: "rgba(255,255,255,.85)", backdropFilter: "blur(10px)" }}>
              Board-certified
            </span>
          </div>
          <div style={{ padding: "26px 14px 10px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 style={{ fontSize: "38px", fontWeight: "400", letterSpacing: "-.025em" }}>
              Dr. Fareeha Hafeez
            </h2>
            <p style={{ marginTop: "6px", fontSize: "17px", fontWeight: "600", color: "#1b5fa6" }}>
              Internal Medicine · Pulmonary Medicine · Sleep Medicine
            </p>
            <p className="bd" style={{ marginTop: "14px" }}>
              Board-certified in Internal Medicine, Pulmonary Medicine, and Sleep Medicine, with over a decade of experience.
            </p>
            <p className="eb" style={{ marginTop: "24px", color: "#3a6082" }}>
              {"Education & training"}
            </p>
            <ul style={{ margin: "10px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "9px" }}>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                MD, Punjab Medical College (Pakistan)
              </li>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                Post-doctoral research, Columbia University
              </li>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                Internal Medicine Residency, Columbia University-Harlem Hospital
              </li>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                Pulmonary Fellowship training, Columbia University-Harlem Hospital
              </li>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                Sleep medicine fellowship, University of Michigan
              </li>
            </ul>
            <div style={{ flex: "1" }} />
            <div className="btn-row" style={{ display: "flex", gap: "12px", marginTop: "28px" }}>
              <Link href="/book" className="btn bp" style={{ flex: "1" }}>
                Request appointment
              </Link>
              <a href="https://www.tebra.com/care/provider/fareeha-hafeez-md-1285981340#reviews" target="_blank" rel="noopener noreferrer" className="btn bs" style={{ flex: "1" }}>
                Patient reviews
              </a>
            </div>
            {" "}
            <a href="http://provider.kareo.com/dr-fareeha-hafeez-1#?view=booking" target="_blank" rel="noopener noreferrer" className="lk" style={{ marginTop: "16px", fontSize: "16px", width: "max-content" }}>
              {"Book online (Kareo) "}
              <span className="ar">
                →
              </span>
            </a>
          </div>
        </article>
        <article className="fr hov in" style={{ borderRadius: "44px", padding: "22px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.55s" }}>
          <div className="ph doc-photo" style={{ position: "relative", aspectRatio: "1 / 1", borderRadius: "30px", overflow: "hidden", background: "#dbeaf6" }}>
            <Image src={doctorPortrait.malik} alt="Dr. Nasir Malik outside the Pulmonary & Sleep Associates office" placeholder="blur" sizes="(max-width: 767px) 100vw, 50vw" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 55%", display: "block" }} />
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(13,53,88,0) 60%,rgba(13,53,88,.45))" }} />
            <span className="chip" style={{ position: "absolute", left: "18px", bottom: "18px", background: "rgba(255,255,255,.85)", backdropFilter: "blur(10px)" }}>
              Board-certified
            </span>
          </div>
          <div style={{ padding: "26px 14px 10px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 style={{ fontSize: "38px", fontWeight: "400", letterSpacing: "-.025em" }}>
              Dr. Nasir Malik
            </h2>
            <p style={{ marginTop: "6px", fontSize: "17px", fontWeight: "600", color: "#1b5fa6" }}>
              Pulmonary Diseases · Internal Medicine
            </p>
            <p className="bd" style={{ marginTop: "14px" }}>
              Board-certified in Pulmonary Diseases and Internal Medicine.
            </p>
            <p className="eb" style={{ marginTop: "24px", color: "#3a6082" }}>
              {"Education & training"}
            </p>
            <ul style={{ margin: "10px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "9px" }}>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                MD, Punjab Medical College
              </li>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                Post-doctoral training, Columbia University
              </li>
              <li className="bd" style={{ display: "flex", gap: "12px", fontSize: "17px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2a6fc0", marginTop: "10px", flex: "none" }} />
                Internal medicine residency and fellowship, Columbia University-Harlem Hospital
              </li>
            </ul>
            <p className="eb" style={{ marginTop: "24px", color: "#3a6082" }}>
              Clinical interests
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginTop: "12px" }}>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                Asthma
              </span>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                COPD
              </span>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                Lung nodules
              </span>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                Lung cancer
              </span>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                Interstitial lung disease
              </span>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                Chronic cough
              </span>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                Sarcoidosis
              </span>
              <span className="chip" style={{ height: "34px", fontSize: "14px" }}>
                Pulmonary hypertension
              </span>
            </div>
            <div style={{ flex: "1" }} />
            <div className="btn-row" style={{ display: "flex", gap: "12px", marginTop: "28px" }}>
              <Link href="/book" className="btn bp" style={{ flex: "1" }}>
                Request appointment
              </Link>
              <a href="https://www.tebra.com/care/provider/nasir-malik-md-1770831984#reviews" target="_blank" rel="noopener noreferrer" className="btn bs" style={{ flex: "1" }}>
                Patient reviews
              </a>
            </div>
            {" "}
            <a href="https://www.tebra.com/care/provider/nasir-malik-md-1770831984?lid=169920408" target="_blank" rel="noopener noreferrer" className="lk" style={{ marginTop: "16px", fontSize: "16px", width: "max-content" }}>
              {"Book online (Tebra) "}
              <span className="ar">
                →
              </span>
            </a>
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
