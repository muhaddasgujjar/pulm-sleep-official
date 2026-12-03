// TODO(practice): confirm therapy copy. Generic wording from the approved design: no drug names, dosing, efficacy numbers or claims.
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { doctorPhoto, img } from "@/lib/images";
import { MobileActionBar, Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: { absolute: "PulmSleep | Pulmonary & Sleep Associates of Mercer Bucks" },
  description:
    "Integrated pulmonary and sleep care in Hamilton, NJ and Yardley, PA. Dr. Fareeha Hafeez and Dr. Nasir Malik provide expert pulmonary and sleep care for better health.",
  alternates: { canonical: "/" },
};

/**
 * Home hero, ported from design-reference/Main.html. The whole 1440x1112 stage scales to fit the
 * viewport (min of width and height ratios, capped at 1.5). Below 768px responsive.css re-flows it.
 */
export default function HomePage() {
  return (
    <div className="home">
      <div className="inner home-mobile-nav">
        <Nav />
      </div>
      <main
        id="main"
        className="home-bleed"
        style={{ width: "100%", minHeight: "100dvh", height: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", background: "radial-gradient(40% 35% at 12% 18%,rgba(255,255,255,.5),transparent 70%),radial-gradient(35% 30% at 88% 70%,rgba(255,255,255,.45),transparent 70%),linear-gradient(180deg,rgba(255,255,255,0) 62%,rgba(244,249,253,.95) 100%),radial-gradient(60% 55% at 50% 45%,#d4edf8 0%,#aad6ee 55%,#8ec6e6 100%)" }}
      >
        <div
          className="home-stage"
          style={{ zoom: "min(calc(var(--vw) / 1440), calc(var(--vh) / 1112), 1.5)", flex: "none", position: "relative", width: "1440px", height: "1112px", overflow: "visible" }}
        >
    <svg className="hm-bgsvg" aria-hidden="true" width="1440" height="1112" viewBox="0 0 1440 1112" style={{ position: "absolute", inset: "0", overflow: "visible" }}>
      <defs>
        <radialGradient id="orb">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id="bb">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>
      <path d="M470 118C700 60 980 90 1210 190" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <g fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2">
        <polygon points="52,190 92,168 132,190 132,236 92,258 52,236" />
        <polygon points="-8,226 32,204 72,226 72,272 32,294 -8,272" />
        <polygon points="52,262 92,240 132,262 132,308 92,330 52,308" strokeOpacity=".3" />
      </g>
      <g filter="url(#bb)" opacity=".55">
        <ellipse cx="1130" cy="200" rx="260" ry="140" fill="#fff" />
        <ellipse cx="180" cy="900" rx="300" ry="120" fill="#cfe9f6" />
        <ellipse cx="760" cy="1010" rx="420" ry="110" fill="#fff" />
      </g>
    </svg>
    <div aria-hidden="true" className="drift hm-orb" style={{ position: "absolute", left: "92px", top: "100px", width: "120px", height: "120px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,255,255,.95),rgba(255,255,255,0) 70%)" }} />
    <div aria-hidden="true" className="drift hm-orb" style={{ position: "absolute", left: "150px", top: "150px", width: "90px", height: "90px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,255,255,.9),rgba(255,255,255,0) 70%)", animationDelay: "-4s" }} />
    <div aria-hidden="true" className="drift hm-orb" style={{ position: "absolute", left: "450px", top: "118px", width: "90px", height: "90px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,255,255,.95),rgba(255,255,255,0) 70%)", animationDelay: "-7s" }} />
    <div aria-hidden="true" className="drift hm-orb" style={{ position: "absolute", left: "1180px", top: "560px", width: "150px", height: "150px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,255,255,.6),rgba(255,255,255,0) 70%)", animationDelay: "-2s" }} />
    <Link href="/" aria-label="PulmSleep home" className="in hm-logo" style={{ position: "absolute", left: "16px", top: "38px", display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "#14405f", animationDelay: ".1s" }}>
      <Image className="lgo" priority src={img.logo} alt="Pulmonary and Sleep Associates of Mercer Bucks logo" width={62} height={62} style={{ display: "block" }} />
    </Link>
    <nav aria-label="Primary" className="in hm-nav" style={{ position: "absolute", left: "520px", top: "36px", display: "flex", gap: "2px", animationDelay: ".2s" }}>
      <Link href="/" className="nv" style={{ background: "rgba(255,255,255,.75)" }}>
        Home
      </Link>
      <Link href="/services" className="nv">
        Services
      </Link>
      <Link href="/doctors" className="nv">
        Our Doctors
      </Link>
      <Link href="/approach" className="nv">
        Our Approach
      </Link>
      <Link href="/locations" className="nv">
        Locations
      </Link>
    </nav>
    <div className="in bob hm-hours" style={{ position: "absolute", left: "223px", top: "78px", width: "244px", height: "93px", boxSizing: "border-box", borderRadius: "999px", background: "linear-gradient(135deg,#fff,#eef7fd)", boxShadow: "0 18px 40px -18px rgba(40,100,170,.5)", padding: "0 30px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#1d3f63", animationDelay: ".3s,0s" }}>
      <div style={{ lineHeight: "1.15" }}>
        <div style={{ fontSize: "14px", color: "#5d7894" }}>
          Open hours
        </div>
        <div style={{ fontSize: "30px", fontWeight: "400", letterSpacing: "-.02em" }}>
          Mon–Fri
        </div>
      </div>
      <div aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "46px" }}>
        <i className="eq" style={{ height: "22px" }} />
        <i className="eq" style={{ height: "30px", animationDelay: "-.3s" }} />
        <i className="eq" style={{ height: "38px", animationDelay: "-.6s" }} />
        <i className="eq" style={{ height: "44px", animationDelay: "-.9s" }} />
        <i className="eq" style={{ height: "34px", animationDelay: "-1.2s" }} />
      </div>
    </div>
    <h1 className="ts hm-title" style={{ position: "absolute", left: "98px", top: "248px", margin: "0", fontSize: "72px", fontWeight: "300", letterSpacing: "-.035em", lineHeight: "1.02", color: "#0d3558" }}>
      <span className="w" style={{ "--i": "0" }}>
        Lung
      </span>
      {" "}
      <span className="w" style={{ "--i": "1" }}>
        health
      </span>
      <br />
      <span className="w" style={{ "--i": "2" }}>
        overview
      </span>
    </h1>
    <p className="in ts hm-lead" style={{ position: "absolute", left: "128px", top: "466px", width: "190px", fontSize: "27px", lineHeight: "1.18", fontWeight: "400", letterSpacing: "-.01em", animationDelay: ".5s" }}>
      Integrated pulmonary and sleep care
    </p>
    <div aria-hidden="true" className="in bob2 hm-icon" style={{ position: "absolute", left: "323px", top: "460px", width: "112px", height: "112px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%,#e8f6ff,#8cc4f0 55%,#8a7be0)", boxShadow: "0 14px 30px -14px rgba(40,100,170,.6)", display: "flex", alignItems: "center", justifyContent: "center", animationDelay: ".55s,0s" }}>
      <svg width="64" height="64" viewBox="0 0 36 36">
        <path d="M17 4v10M17 14c-3 1-6 4-7 8M17 14c3 1 6 4 7 8" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M14 13c-5 0-9 8-9 14 0 3 3 4 6 3 2-1 3-2 3-5z" fill="rgba(255,255,255,.5)" stroke="#fff" />
        <path d="M20 13c5 0 9 8 9 14 0 3-3 4-6 3-2-1-3-2-3-5z" fill="rgba(255,255,255,.5)" stroke="#fff" />
      </svg>
    </div>
    <div className="in hm-chips" style={{ position: "absolute", left: "129px", top: "587px", display: "flex", gap: "10px", animationDelay: ".6s" }}>
      <span className="chip">
        Pulmonary
      </span>
      <span className="chip chipw">
        Sleep
      </span>
    </div>
    <div className="in ts hm-why" style={{ position: "absolute", left: "129px", top: "700px", width: "310px", animationDelay: ".7s" }}>
      <p style={{ fontSize: "17px", fontWeight: "600" }}>
        Why choose us
      </p>
      <p style={{ marginTop: "6px", fontSize: "18px", lineHeight: "1.4", color: "#1a456a" }}>
        Dr. Fareeha Hafeez and Dr. Nasir Malik provide expert pulmonary and sleep care for better health.
      </p>
    </div>
    <Link href="/book" className="in fr hov hm-book" style={{ position: "absolute", left: "160px", top: "826px", height: "52px", padding: "0 8px 0 26px", borderRadius: "999px", display: "flex", alignItems: "center", gap: "16px", textDecoration: "none", color: "#0d3558", fontSize: "18px", fontWeight: "500", animationDelay: ".8s,0s" }}>
      <span className="ts">
        Book Appointment
      </span>
      <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,.5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", color: "#2a5d8f" }}>
        +
      </span>
    </Link>
    <Link href="/therapy" aria-label="New: FDA-approved therapy for weight loss in sleep apnea patients" className="in fr hov hm-fda" style={{ position: "absolute", left: "98px", top: "915px", width: "560px", height: "64px", boxSizing: "border-box", borderRadius: "999px", padding: "0 12px 0 12px", display: "flex", alignItems: "center", gap: "14px", textDecoration: "none", color: "#0d3558", animationDelay: ".9s,0s" }}>
      <span style={{ flex: "none", width: "40px", height: "40px", borderRadius: "50%", background: "#2a6fc0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <span style={{ flex: "1", lineHeight: "1.2" }}>
        <b style={{ display: "block", fontSize: "12px", letterSpacing: ".14em", color: "#1b5fa6" }}>
          NEW THERAPY OPTION
        </b>
        <span style={{ fontSize: "16px", fontWeight: "500" }}>
          FDA-approved therapy for weight loss in sleep apnea patients
        </span>
      </span>
      <span style={{ flex: "none", fontSize: "20px", color: "#2a5d8f" }}>
        →
      </span>
    </Link>
    <section aria-label="Our doctors" className="in fr hm-doctors" style={{ position: "absolute", left: "1025px", top: "98px", width: "354px", height: "253px", boxSizing: "border-box", borderRadius: "40px", padding: "26px 0 0", overflow: "hidden", animationDelay: ".45s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 28px 0 28px" }}>
        <p className="ts" style={{ fontSize: "19px", fontWeight: "500" }}>
          Our doctors
        </p>
        <span className="chip" style={{ height: "26px", fontSize: "12px", padding: "0 12px" }}>
          All 2
        </span>
      </div>
      <div style={{ marginTop: "22px", overflow: "hidden", width: "354px", height: "108px" }}>
        <div className="track" style={{ display: "flex", gap: "12px", width: "max-content", marginLeft: "-0px", paddingLeft: "28px" }}>
          {" "}
          {" "}
          <div style={{ flex: "none", width: "293px", height: "106px", boxSizing: "border-box", borderRadius: "14px", background: "linear-gradient(135deg,#2f80d0,#2468b8)", padding: "16px 14px 14px 20px", display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "19px", fontWeight: "500" }}>
                Dr. Nasir Malik
              </div>
              <div style={{ fontSize: "12px", color: "#fff" }}>
                Pulmonary Diseases
              </div>
              <div style={{ marginTop: "12px", fontSize: "22px", display: "flex", gap: "10px", alignItems: "center" }}>
                9:00 AM
                <span className="chip" style={{ height: "20px", fontSize: "11px", padding: "0 9px", background: "rgba(255,255,255,.22)", color: "#fff", borderColor: "rgba(255,255,255,.7)" }}>
                  Mon–Fri
                </span>
              </div>
            </div>
            <div className="dsl" style={{ width: "84px", height: "80px", borderRadius: "10px", overflow: "hidden", flex: "none" }}>
              <Image src={doctorPhoto.malik} alt="Dr. Nasir Malik" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%", display: "block" }} />
            </div>
          </div>
          <div style={{ flex: "none", width: "293px", height: "106px", boxSizing: "border-box", borderRadius: "14px", background: "linear-gradient(135deg,#2f80d0,#2468b8)", padding: "16px 14px 14px 20px", display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "19px", fontWeight: "500" }}>
                Dr. Fareeha Hafeez
              </div>
              <div style={{ fontSize: "12px", color: "#fff" }}>
                Pulmonary · Sleep
              </div>
              <div style={{ marginTop: "12px", fontSize: "22px", display: "flex", gap: "10px", alignItems: "center" }}>
                9:00 AM
                <span className="chip" style={{ height: "20px", fontSize: "11px", padding: "0 9px", background: "rgba(255,255,255,.22)", color: "#fff", borderColor: "rgba(255,255,255,.7)" }}>
                  Mon–Fri
                </span>
              </div>
            </div>
            <div className="dsl" style={{ width: "84px", height: "80px", borderRadius: "10px", overflow: "hidden", flex: "none" }}>
              <Image src={doctorPhoto.hafeez} alt="Dr. Fareeha Hafeez" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", display: "block" }} />
            </div>
          </div>
          <div style={{ flex: "none", width: "293px", height: "106px", boxSizing: "border-box", borderRadius: "14px", background: "linear-gradient(135deg,#2f80d0,#2468b8)", padding: "16px 14px 14px 20px", display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "19px", fontWeight: "500" }}>
                Dr. Nasir Malik
              </div>
              <div style={{ fontSize: "12px", color: "#fff" }}>
                Pulmonary Diseases
              </div>
              <div style={{ marginTop: "12px", fontSize: "22px", display: "flex", gap: "10px", alignItems: "center" }}>
                9:00 AM
                <span className="chip" style={{ height: "20px", fontSize: "11px", padding: "0 9px", background: "rgba(255,255,255,.22)", color: "#fff", borderColor: "rgba(255,255,255,.7)" }}>
                  Mon–Fri
                </span>
              </div>
            </div>
            <div className="dsl" style={{ width: "84px", height: "80px", borderRadius: "10px", overflow: "hidden", flex: "none" }}>
              <Image src={doctorPhoto.malik} alt="Dr. Nasir Malik" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%", display: "block" }} />
            </div>
          </div>
          <div style={{ flex: "none", width: "293px", height: "106px", boxSizing: "border-box", borderRadius: "14px", background: "linear-gradient(135deg,#2f80d0,#2468b8)", padding: "16px 14px 14px 20px", display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "19px", fontWeight: "500" }}>
                Dr. Fareeha Hafeez
              </div>
              <div style={{ fontSize: "12px", color: "#fff" }}>
                Pulmonary · Sleep
              </div>
              <div style={{ marginTop: "12px", fontSize: "22px", display: "flex", gap: "10px", alignItems: "center" }}>
                9:00 AM
                <span className="chip" style={{ height: "20px", fontSize: "11px", padding: "0 9px", background: "rgba(255,255,255,.22)", color: "#fff", borderColor: "rgba(255,255,255,.7)" }}>
                  Mon–Fri
                </span>
              </div>
            </div>
            <div className="dsl" style={{ width: "84px", height: "80px", borderRadius: "10px", overflow: "hidden", flex: "none" }}>
              <Image src={doctorPhoto.hafeez} alt="Dr. Fareeha Hafeez" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", display: "block" }} />
            </div>
          </div>
          <div style={{ flex: "none", width: "293px", height: "106px", boxSizing: "border-box", borderRadius: "14px", background: "linear-gradient(135deg,#2f80d0,#2468b8)", padding: "16px 14px 14px 20px", display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "19px", fontWeight: "500" }}>
                Dr. Nasir Malik
              </div>
              <div style={{ fontSize: "12px", color: "#fff" }}>
                Pulmonary Diseases
              </div>
            </div>
            <div aria-hidden="true" style={{ width: "84px", height: "80px", borderRadius: "10px", background: "linear-gradient(135deg,#eaf4ff,#9fd0ff)" }} />
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: "7px", margin: "14px 0 0 28px" }}>
        <span className="chip chipw" style={{ height: "24px", fontSize: "11px", padding: "0 11px" }}>
          All
        </span>
        <span className="chip" style={{ height: "24px", fontSize: "11px", padding: "0 11px" }}>
          Hafeez
        </span>
        <span className="chip" style={{ height: "24px", fontSize: "11px", padding: "0 11px" }}>
          Malik
        </span>
        <span className="chip" style={{ height: "24px", fontSize: "11px", padding: "0 11px" }}>
          Hamilton
        </span>
        <span className="chip" style={{ height: "24px", fontSize: "11px", padding: "0 11px" }}>
          Yardley
        </span>
      </div>
    </section>
    <svg aria-hidden="true" className="in hm-wave" width="400" height="200" viewBox="0 0 400 200" style={{ position: "absolute", left: "1040px", top: "470px", overflow: "visible", animationDelay: ".9s" }}>
      <defs>
        <linearGradient id="wf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="#fff" strokeOpacity=".6">
        <path d="M0 60H400M0 130H400" />
      </g>
      <path d="M0 78C28 78 38 38 66 36S100 96 116 104 150 62 196 20 270 30 300 28 360 36 400 40V190H0Z" fill="url(#wf)" />
      <path className="wave" d="M0 78C28 78 38 38 66 36S100 96 116 104 150 62 196 20 270 30 300 28 360 36 400 40" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <line x1="116" y1="-4" x2="116" y2="90" stroke="#fff" strokeOpacity=".7" strokeDasharray="3 5" />
      <circle className="rip" cx="116" cy="104" r="12" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="116" cy="104" r="17" fill="#3aa4f2" stroke="#fff" strokeWidth="3" />
      <circle cx="116" cy="104" r="4.5" fill="#fff" />
    </svg>
    <div className="in bob hm-breathe" style={{ position: "absolute", left: "1088px", top: "466px", height: "42px", padding: "0 20px", borderRadius: "999px", background: "#fff", boxShadow: "0 12px 26px -14px rgba(40,100,170,.6)", display: "flex", alignItems: "center", gap: "8px", fontSize: "20px", animationDelay: "1s,0s" }}>
      <span style={{ color: "#8499ae" }}>
        Breathe
      </span>
      <b style={{ color: "#2a5d8f", fontWeight: "600" }}>
        easy
      </b>
    </div>
    <div className="in bob2 hm-callout" style={{ position: "absolute", left: "830px", top: "842px", width: "397px", height: "138px", boxSizing: "border-box", borderRadius: "30px", background: "linear-gradient(135deg,#7a63b9,#6a53a8)", boxShadow: "0 26px 50px -26px rgba(90,70,150,.7)", padding: "22px 30px", animationDelay: "1.05s,0s" }}>
      {" "}
      <span aria-hidden="true" style={{ position: "absolute", left: "-8px", top: "-8px", width: "22px", height: "22px", borderRadius: "50%", background: "#fff", boxShadow: "0 0 0 4px rgba(255,255,255,.45)" }} />
      {" "}
      <p style={{ fontSize: "30px", lineHeight: "1.1", letterSpacing: "-.02em", fontWeight: "300", color: "#fff" }}>
        Breathe easy.
        <br />
        Sleep well.
      </p>
      {" "}
      <Link href="/approach" className="seem" style={{ display: "inline-block", marginTop: "12px", fontSize: "17px", color: "#fff", textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,.6)", transition: "letter-spacing .3s" }}>
        See more →
      </Link>
      {" "}
    </div>
    <a href="tel:+16097105526" className="in hov hm-call" style={{ position: "absolute", left: "386px", top: "1008px", width: "330px", height: "66px", boxSizing: "border-box", borderRadius: "999px", background: "#fff", boxShadow: "0 20px 40px -20px rgba(40,100,170,.55)", color: "#1d3f63", textDecoration: "none", display: "flex", alignItems: "center", gap: "14px", padding: "0 14px 0 8px", animationDelay: "1.1s,0s" }}>
      {" "}
      <span style={{ width: "48px", height: "48px", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%,#bfe6ff,#3a7fe0 60%,#6a3fe0)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
      </span>
      {" "}
      <span style={{ flex: "1", lineHeight: "1.2" }}>
        <b style={{ display: "block", fontSize: "16px", fontWeight: "600" }}>
          Call us
        </b>
        <span style={{ fontSize: "14px", color: "#7d93aa" }}>
          609-710-5526
        </span>
      </span>
      {" "}
      <span style={{ padding: "0 14px", height: "34px", borderRadius: "999px", background: "#eef3f7", display: "flex", alignItems: "center", fontSize: "14px", color: "#44627f" }}>
        Mon–Fri
      </span>
      {" "}
      <svg className="spin" width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
        <circle cx="19" cy="19" r="16" fill="none" stroke="#e1ecf4" strokeWidth="3" />
        <path d="M19 3a16 16 0 0 1 16 16" fill="none" stroke="#2a5d8f" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </a>
    <div className="in hm-peek" style={{ position: "absolute", left: "1402px", top: "840px", width: "38px", height: "130px", borderRadius: "44px", background: "#fff", animationDelay: "1.2s" }} />
    <div className="in hm-peek" style={{ position: "absolute", left: "1402px", top: "1013px", width: "38px", height: "130px", borderRadius: "44px", background: "#fff", animationDelay: "1.3s" }} />
    <div className="pp lw hm-lungs" style={{ position: "absolute", left: "427px", top: "232px", width: "683px", height: "659px", animationDelay: ".3s" }}>
      {" "}
      <Image src={img.lungs} alt="Clear glass lungs with glowing airways" width={683} height={659} priority sizes="(max-width: 767px) 92vw, 683px" style={{ display: "block", width: "683px", height: "659px" }} />
      {" "}
      <div className="shn" aria-hidden="true" style={{ position: "absolute", inset: "0", WebkitMaskImage: "url(/assets/lungs.png)", maskImage: "url(/assets/lungs.png)", WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }} />
      <svg aria-hidden="true" viewBox="350 190 560 540" width="683" height="659" style={{ position: "absolute", left: "0", top: "0", overflow: "visible" }}>
        <defs>
          <radialGradient id="cb">
            <stop offset="0" stopColor="#dff2ff" />
            <stop offset=".55" stopColor="#3a96ff" />
            <stop offset="1" stopColor="#1c63d6" />
          </radialGradient>
          <radialGradient id="cw">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".7" stopColor="#f0faff" />
            <stop offset="1" stopColor="#c2e8ff" />
          </radialGradient>
          <filter id="g2">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <filter id="g9">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <path id="tl" d="M626 212 L626 362 C612 388 582 410 550 428 C535 440 520 452 500 466" fill="none" />
          <path id="tr" d="M626 212 L626 362 C640 388 680 412 735 430 C760 440 790 446 820 452" fill="none" />
          <path id="l1" d="M548 420 C552 390 540 360 548 330 C552 310 546 292 540 275" fill="none" />
          <path id="l2" d="M545 422 C520 400 495 392 470 380 C450 372 430 368 415 372" fill="none" />
          <path id="l3" d="M545 440 C510 448 470 452 440 470 C420 482 405 492 395 505" fill="none" />
          <path id="l4" d="M555 440 C530 465 505 482 470 492 C445 498 425 500 410 508" fill="none" />
          <path id="l5" d="M555 450 C548 490 530 530 515 575 C508 600 505 625 500 650" fill="none" />
          <path id="l6" d="M548 468 C520 505 495 540 475 575 C460 600 448 625 440 650" fill="none" />
          <path id="l7" d="M525 500 C490 515 455 530 430 550 C418 560 410 570 405 580" fill="none" />
          <path id="l8" d="M560 440 C575 480 580 520 572 570 C566 600 556 625 545 645" fill="none" />
          <path id="l9" d="M562 420 C575 395 578 360 572 330 C568 310 562 295 560 280" fill="none" />
          <path id="r1" d="M735 430 C722 400 705 375 700 340 C697 315 703 295 712 280" fill="none" />
          <path id="r2" d="M745 420 C748 390 760 360 775 330 C788 305 795 285 800 270" fill="none" />
          <path id="r3" d="M770 430 C800 420 835 418 860 428 C875 434 885 445 893 458" fill="none" />
          <path id="r4" d="M775 448 C805 460 840 470 868 484 C880 490 888 496 892 504" fill="none" />
          <path id="r5" d="M740 455 C760 500 785 540 815 580 C835 608 855 630 878 652" fill="none" />
          <path id="r6" d="M742 470 C744 520 752 565 770 610 C778 630 786 645 795 660" fill="none" />
          <path id="r7" d="M738 480 C720 515 710 550 712 590 C713 610 716 630 722 645" fill="none" />
          <path id="r8" d="M790 515 C820 530 845 542 868 556 C880 563 888 572 892 582" fill="none" />
          <path id="r9" d="M738 428 C718 412 695 400 672 398" fill="none" />
        </defs>
        <g filter="url(#g9)" className="hub">
          <ellipse cx="552" cy="436" rx="34" ry="26" fill="#9ff0ff" opacity=".55" />
          <ellipse cx="748" cy="446" rx="38" ry="28" fill="#9ff0ff" opacity=".55" />
          <ellipse cx="626" cy="372" rx="18" ry="14" fill="#fff" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="3.4s" begin="-0.1s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tl" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="3.4s" begin="-0.1s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="5.1s" begin="-2.1s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tl" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5.1s" begin="-2.1s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.5s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tl" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.5s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="4.3s" begin="-1.4s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tl" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="4.3s" begin="-1.4s" repeatCount="indefinite" />
          <circle r="7.48" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.4" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.02" cy="-0.34" r="1.09" fill="#7fc3f0" />
          <circle cx="1.02" cy="0.68" r="0.95" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="3.4s" begin="-1.4s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tr" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="3.4s" begin="-1.4s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="5.1s" begin="-2.8s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tr" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5.1s" begin="-2.8s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.5s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tr" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.5s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="4.3s" begin="-1.4s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#tr" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="4.3s" begin="-1.4s" repeatCount="indefinite" />
          <circle r="7.48" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.4" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.02" cy="-0.34" r="1.09" fill="#7fc3f0" />
          <circle cx="1.02" cy="0.68" r="0.95" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.8s" begin="-2.7s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l1" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.8s" begin="-2.7s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="8.5s" begin="-3.5s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l1" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="8.5s" begin="-3.5s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="7.7s" begin="-4.0s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#l2" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="7.7s" begin="-4.0s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="9.4s" begin="-4.2s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#l2" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9.4s" begin="-4.2s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="8.6s" begin="-5.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l3" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="8.6s" begin="-5.3s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="10.3s" begin="-4.9s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l3" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="10.3s" begin="-4.9s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="11.7s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l3" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="11.7s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="9.5s" begin="-0.6s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l4" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9.5s" begin="-0.6s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="11.2s" begin="-5.6s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#l4" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="11.2s" begin="-5.6s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="5s" begin="-1.9s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#l5" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5s" begin="-1.9s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.7s" begin="-0.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l5" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.7s" begin="-0.3s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="5.9s" begin="-3.2s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l6" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5.9s" begin="-3.2s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="7.6s" begin="-1.0s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#l6" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="7.6s" begin="-1.0s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="9s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l6" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.8s" begin="-4.5s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l7" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.8s" begin="-4.5s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="8.5s" begin="-1.7s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l7" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="8.5s" begin="-1.7s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="7.7s" begin="-5.8s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#l8" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="7.7s" begin="-5.8s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="9.4s" begin="-2.4s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#l8" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9.4s" begin="-2.4s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="8.6s" begin="-1.1s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l9" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="8.6s" begin="-1.1s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="10.3s" begin="-3.1s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l9" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="10.3s" begin="-3.1s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="11.7s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#l9" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="11.7s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="9.5s" begin="-2.4s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r1" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9.5s" begin="-2.4s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="11.2s" begin="-3.8s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r1" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="11.2s" begin="-3.8s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="5s" begin="-3.7s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r2" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5s" begin="-3.7s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.7s" begin="-4.5s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r2" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.7s" begin="-4.5s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="5.9s" begin="-5.0s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r3" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5.9s" begin="-5.0s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="7.6s" begin="-5.2s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r3" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="7.6s" begin="-5.2s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="9s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r3" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.8s" begin="-0.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r4" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.8s" begin="-0.3s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="8.5s" begin="-5.9s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r4" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="8.5s" begin="-5.9s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="7.7s" begin="-1.6s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r5" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="7.7s" begin="-1.6s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="9.4s" begin="-0.6s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r5" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9.4s" begin="-0.6s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="8.6s" begin="-2.9s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r6" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="8.6s" begin="-2.9s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="10.3s" begin="-1.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r6" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="10.3s" begin="-1.3s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="11.7s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r6" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="11.7s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="9.5s" begin="-4.2s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r7" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9.5s" begin="-4.2s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="11.2s" begin="-2.0s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r7" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="11.2s" begin="-2.0s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="5s" begin="-5.5s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r8" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5s" begin="-5.5s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="6.7s" begin="-2.7s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r8" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="6.7s" begin="-2.7s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="5.9s" begin="-0.8s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r9" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5.9s" begin="-0.8s" repeatCount="indefinite" />
          <circle r="9.66" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="4.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="2.07" ry="1.38" fill="#1747b8" opacity=".6" />
        </g>
        <g opacity="0">
          <animateMotion dur="7.6s" begin="-3.4s" repeatCount="indefinite" calcMode="linear" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#r9" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="7.6s" begin="-3.4s" repeatCount="indefinite" />
          <circle r="8.36" fill="#fff" opacity=".75" filter="url(#g2)" />
          <circle r="3.8" fill="url(#cw)" stroke="#9fdcff" strokeWidth=".9" />
          <circle cx="-1.14" cy="-0.38" r="1.22" fill="#7fc3f0" />
          <circle cx="1.14" cy="0.76" r="1.06" fill="#7fc3f0" />
        </g>
        <g opacity="0">
          <animateMotion dur="9s" begin="-3.3s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1">
            <mpath href="#r9" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="9s" begin="-3.3s" repeatCount="indefinite" />
          <circle r="7.5600000000000005" fill="#5cc8ff" opacity=".5" filter="url(#g2)" />
          <circle r="3.6" fill="url(#cb)" stroke="#e6f6ff" strokeWidth=".9" />
          <ellipse rx="1.62" ry="1.08" fill="#1747b8" opacity=".6" />
        </g>
      </svg>
    </div>
        </div>
      </main>
      <div className="inner">
        <MobileActionBar />
      </div>
    </div>
  );
}
