// TODO(practice): confirm therapy copy. Generic wording from the approved design: no drug names, dosing, efficacy numbers or claims.
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { img } from "@/lib/images";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Pulmonary and sleep services",
  description: "Pulmonary function testing, sleep studies, home sleep apnea testing, personalized treatment, follow-up and telemedicine in Hamilton, NJ and Yardley, PA.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Pulmonary and sleep services", description: "Pulmonary function testing, sleep studies, home sleep apnea testing, personalized treatment, follow-up and telemedicine in Hamilton, NJ and Yardley, PA.", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      {" "}
      <section className="fr in page-hero auto-h" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", height: "420px", boxSizing: "border-box", overflow: "hidden" }}>
        <p className="eb tp" style={{ "--d": ".3s" }}>
          Services
        </p>
        <h1 className="h1" style={{ marginTop: "14px", maxWidth: "880px" }}>
          <span className="w" style={{ "--i": "0" }}>
            Pulmonary
          </span>
          {" "}
          <span className="w" style={{ "--i": "1" }}>
            and
          </span>
          {" "}
          <span className="w" style={{ "--i": "2" }}>
            sleep
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            services.
          </span>
        </h1>
        <p className="bd tp" style={{ "--d": "0.77s", marginTop: "18px", maxWidth: "620px", fontSize: "20px" }}>
          Advanced diagnostics, customized treatment, and ongoing support for lung and sleep health.
        </p>
        <Image className="br pp hero-art" src={img.lungs} alt="Clear glass lungs" width={380} height={366} style={{ position: "absolute", right: "50px", top: "40px", width: "380px", height: "366px", "--d": ".6s" }} />
      </section>
      {" "}
      <section id="fda" className="fr hov in auto-h fda-band" style={{ position: "relative", marginTop: "40px", borderRadius: "44px", padding: "40px 48px", height: "370px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "40px", overflow: "hidden", background: "linear-gradient(135deg,rgba(255,255,255,.9),rgba(214,232,252,.75))", animationDelay: ".35s" }}>
        <div className="ill" style={{ flex: "none" }}>
          <svg viewBox="0 0 300 220" width="300" height="220" aria-hidden="true" style={{ display: "block" }}>
            <defs>
              <linearGradient id="fg1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#9bd0f5" />
                <stop offset="1" stopColor="#6a8fe0" />
              </linearGradient>
            </defs>
            <circle cx="150" cy="110" r="100" fill="url(#fg1)" opacity=".35" />
            <circle className="pg" cx="150" cy="110" r="90" fill="none" stroke="#2a6fc0" strokeWidth="2" />
            <circle className="pg" style={{ animationDelay: "-1.2s" }} cx="150" cy="110" r="90" fill="none" stroke="#2a6fc0" strokeWidth="2" />
            <g className="bob">
              <rect x="70" y="60" width="160" height="120" rx="28" fill="#fff" stroke="#bcdcf3" strokeWidth="3" />
              <path d="M96 98a54 54 0 0 1 108 0z" fill="#e3f1fc" />
              <g stroke="#9fc4e2" strokeWidth="3" strokeLinecap="round">
                <path d="M110 92l5 6M150 76v8M190 92l-5 6" />
              </g>
              <g className="nd">
                <path d="M150 100L150 80" stroke="#2a6fc0" strokeWidth="5" strokeLinecap="round" />
              </g>
              <circle cx="150" cy="100" r="7" fill="#2a6fc0" />
              <rect x="104" y="124" width="92" height="28" rx="14" fill="#e3f1fc" />
              <path d="M118 138h64" stroke="#9fc4e2" strokeWidth="4" strokeLinecap="round" />
            </g>
            <g transform="translate(222 50)">
              <circle r="30" fill="#2a6fc0" />
              <g className="rsn">
                <circle r="36" fill="none" stroke="#2a6fc0" strokeWidth="3" strokeDasharray="4 8" />
              </g>
              <path d="M-13 1l9 9 17-19" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <g fill="#6a53a8">
              <circle cx="62" cy="52" r="20" />
              <circle cx="72" cy="46" r="18" fill="#cfe5f6" />
            </g>
            <g fill="#fff">
              <circle className="tw" cx="40" cy="120" r="3" />
              <circle className="tw" cx="262" cy="150" r="3" style={{ animationDelay: "-1s" }} />
            </g>
          </svg>
        </div>
        <div style={{ flex: "1" }}>
          <span className="chip" style={{ background: "#2a6fc0", color: "#fff", height: "32px", fontSize: "13px", fontWeight: "700", letterSpacing: ".1em" }}>
            NEW THERAPY OPTION
          </span>
          <h2 className="h2" style={{ marginTop: "14px", fontSize: "42px" }}>
            FDA-approved therapy for weight loss in sleep apnea patients.
          </h2>
          <p className="bd" style={{ marginTop: "12px", maxWidth: "640px", fontSize: "18px" }}>
            Ask our team whether this FDA-approved weight-loss therapy could be part of your sleep apnea care. Your physician decides whether it is right for you.
          </p>
          <div className="btn-row" style={{ marginTop: "20px", display: "flex", gap: "14px" }}>
            <Link href="/therapy" className="btn bp">
              {"Learn about this therapy "}
              <span className="ar">
                →
              </span>
            </Link>
            <Link href="/book" className="btn bs">
              Book an appointment
            </Link>
          </div>
        </div>
      </section>
      {" "}
      <div className="rg rg-3" style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "22px" }}>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "440px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.35s" }}>
          <div style={{ borderRadius: "24px", overflow: "hidden", height: "190px", position: "relative" }}>
            <svg className="ill" viewBox="0 0 386 190" width="100%" height="190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block" }}>
              <defs>
                <linearGradient id="gbA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#a8d4fa" />
                  <stop offset="1" stopColor="#c9bcf8" />
                </linearGradient>
                <linearGradient id="gbB" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#a5afff" />
                  <stop offset="1" stopColor="#d2b8f8" />
                </linearGradient>
                <linearGradient id="gbC" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#9fe3ee" />
                  <stop offset="1" stopColor="#b3cdfb" />
                </linearGradient>
                <linearGradient id="gbD" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#acc8fb" />
                  <stop offset="1" stopColor="#d9b9f7" />
                </linearGradient>
                <linearGradient id="gbE" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#a4d2fb" />
                  <stop offset="1" stopColor="#c6b8f8" />
                </linearGradient>
                <linearGradient id="gbF" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#a6dbfa" />
                  <stop offset="1" stopColor="#cdb8f8" />
                </linearGradient>
                <linearGradient id="gB" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity=".92" />
                  <stop offset=".45" stopColor="#8ec8ff" stopOpacity=".75" />
                  <stop offset="1" stopColor="#2f84e6" stopOpacity=".8" />
                </linearGradient>
                <linearGradient id="gP" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity=".92" />
                  <stop offset=".45" stopColor="#bba9ff" stopOpacity=".78" />
                  <stop offset="1" stopColor="#6a4fe0" stopOpacity=".82" />
                </linearGradient>
                <linearGradient id="gC" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity=".95" />
                  <stop offset=".55" stopColor="#6fd6ff" stopOpacity=".78" />
                  <stop offset="1" stopColor="#1f94ea" stopOpacity=".82" />
                </linearGradient>
                <linearGradient id="gS" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <filter id="gblur" x="-30%" y="-100%" width="160%" height="300%">
                  <feGaussianBlur stdDeviation="6" />
                </filter>
                <filter id="gblur2" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="22" />
                </filter>
              </defs>
              <rect width="386" height="190" fill="url(#gbA)" />
              <g filter="url(#gblur2)" opacity=".85">
                <circle cx="90" cy="150" r="70" fill="#7fd0ff" />
                <circle cx="300" cy="50" r="64" fill="#b99cff" />
                <circle cx="200" cy="100" r="50" fill="#ffffff" />
              </g>
              <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6">
                <polygon points="24,40 44,29 64,40 64,62 44,73 24,62" />
                <polygon points="342,126 362,115 382,126 382,148 362,159 342,148" strokeOpacity=".5" />
              </g>
              <ellipse cx="193" cy="182" rx="70" ry="9" fill="#1b4f9a" opacity=".16" filter="url(#gblur)" />
              <g className="lb">
                <image href="/assets/lungs.png" x="96" y="4" width="194" height="187" preserveAspectRatio="xMidYMid meet" />
              </g>
              <g className="bob" style={{ animationDelay: "0s", animationDuration: "7.2s" }}>
                <circle cx="52" cy="120" r="13" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M44.2 118.7a8.450000000000001 8.450000000000001 0 0 1 6.5 -6.5" fill="none" stroke="#fff" strokeWidth="2.1666666666666665" strokeLinecap="round" opacity=".95" />
              </g>
              <g className="bob" style={{ animationDelay: "-2s", animationDuration: "6.7s" }}>
                <circle cx="338" cy="70" r="10" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M332 69a6.5 6.5 0 0 1 5 -5" fill="none" stroke="#fff" strokeWidth="1.6666666666666667" strokeLinecap="round" opacity=".95" />
              </g>
              <g className="bob" style={{ animationDelay: "-1s", animationDuration: "6.2s" }}>
                <circle cx="332" cy="150" r="7" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M327.8 149.3a4.55 4.55 0 0 1 3.5 -3.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity=".95" />
              </g>
              <path className="tw" style={{ animationDelay: "0s" }} d="M60 33Q60 40 67 40Q60 40 60 47Q60 40 53 40Q60 40 60 33z" fill="#fff" />
              <path className="tw" style={{ animationDelay: "-1s" }} d="M330 18Q330 24 336 24Q330 24 330 30Q330 24 324 24Q330 24 330 18z" fill="#fff" />
            </svg>
            <div className="ic" style={{ position: "absolute", right: "12px", bottom: "12px", width: "46px", height: "46px", borderRadius: "15px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v7M12 10c-2 1-4 3-5 5M12 10c2 1 4 3 5 5" />
                <path d="M9 9C6 9 3.5 14 3.5 18c0 2 2 2.5 4 1.8 1.2-.5 1.5-1.5 1.5-3.3V9zM15 9c3 0 5.5 5 5.5 9 0 2-2 2.5-4 1.8-1.2-.5-1.5-1.5-1.5-3.3V9z" />
              </svg>
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px" }}>
              Pulmonary Function Testing
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Diagnostics and treatment plans for lung health.
            </p>
            <Link href="/book" className="lk" style={{ marginTop: "auto", fontSize: "15px", width: "max-content" }}>
              {"Request appointment "}
              <span className="ar">
                →
              </span>
            </Link>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "440px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.45s" }}>
          <div style={{ borderRadius: "24px", overflow: "hidden", height: "190px", position: "relative" }}>
            <svg className="ill" viewBox="0 0 386 190" width="100%" height="190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block" }}>
              <rect width="386" height="190" fill="url(#gbB)" />
              <g filter="url(#gblur2)" opacity=".85">
                <circle cx="90" cy="150" r="70" fill="#8f7dff" />
                <circle cx="300" cy="50" r="64" fill="#6fb6ff" />
                <circle cx="200" cy="100" r="50" fill="#ffd1f0" />
              </g>
              <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6">
                <polygon points="24,40 44,29 64,40 64,62 44,73 24,62" />
                <polygon points="342,126 362,115 382,126 382,148 362,159 342,148" strokeOpacity=".5" />
              </g>
              <ellipse cx="175" cy="180" rx="70" ry="8" fill="#1b4f9a" opacity=".16" filter="url(#gblur)" />
              <defs>
                <path id="mn" d="M205 28A68 68 0 1 0 205 164A132 132 0 0 1 205 28Z" />
                <clipPath id="mnc">
                  <use href="#mn" />
                </clipPath>
              </defs>
              <use href="#mn" fill="url(#gP)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
              <g clipPath="url(#mnc)">
                <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
              </g>
              <g fill="none" stroke="#fff" strokeLinecap="round">
                <path d="M120 60a40 40 0 0 1 22-18" strokeWidth="3.5" opacity=".9" />
              </g>
              <path className="tw" style={{ animationDelay: "0s" }} d="M272 38Q272 52 286 52Q272 52 272 66Q272 52 258 52Q272 52 272 38z" fill="#fff" />
              <path className="tw" style={{ animationDelay: "-0.8s" }} d="M318 89Q318 98 327 98Q318 98 318 107Q318 98 309 98Q318 98 318 89z" fill="#fff" />
              <path className="tw" style={{ animationDelay: "-1.4s" }} d="M250 113Q250 120 257 120Q250 120 250 127Q250 120 243 120Q250 120 250 113z" fill="#fff" />
              <path className="tw" style={{ animationDelay: "-0.4s" }} d="M60 29Q60 36 67 36Q60 36 60 43Q60 36 53 36Q60 36 60 29z" fill="#fff" />
              <g className="bob" style={{ animationDelay: "0s", animationDuration: "7.0s" }}>
                <circle cx="300" cy="148" r="12" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M292.8 146.8a7.800000000000001 7.800000000000001 0 0 1 6 -6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".95" />
              </g>
              <g style={{ fontWeight: "700" }} fill="#fff">
                <text className="fz" x="268" y="96" fontSize="20">
                  z
                </text>
                <text className="fz" x="286" y="84" fontSize="26" style={{ animationDelay: "-1s" }}>
                  Z
                </text>
                <text className="fz" x="308" y="70" fontSize="32" style={{ animationDelay: "-2s" }}>
                  Z
                </text>
              </g>
            </svg>
            <div className="ic" style={{ position: "absolute", right: "12px", bottom: "12px", width: "46px", height: "46px", borderRadius: "15px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
              </svg>
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px" }}>
              Comprehensive Sleep Studies (Polysomnography)
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Sleep studies to evaluate sleep conditions.
            </p>
            <Link href="/book" className="lk" style={{ marginTop: "auto", fontSize: "15px", width: "max-content" }}>
              {"Request appointment "}
              <span className="ar">
                →
              </span>
            </Link>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "440px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.55s" }}>
          <div style={{ borderRadius: "24px", overflow: "hidden", height: "190px", position: "relative" }}>
            <svg className="ill" viewBox="0 0 386 190" width="100%" height="190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block" }}>
              <rect width="386" height="190" fill="url(#gbC)" />
              <g filter="url(#gblur2)" opacity=".85">
                <circle cx="90" cy="150" r="70" fill="#6fe0e8" />
                <circle cx="300" cy="50" r="64" fill="#7fa8ff" />
                <circle cx="200" cy="100" r="50" fill="#ffffff" />
              </g>
              <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6">
                <polygon points="24,40 44,29 64,40 64,62 44,73 24,62" />
                <polygon points="342,126 362,115 382,126 382,148 362,159 342,148" strokeOpacity=".5" />
              </g>
              <ellipse cx="193" cy="178" rx="86" ry="9" fill="#1b4f9a" opacity=".16" filter="url(#gblur)" />
              <defs>
                <path id="hs" d="M193 22L304 104H280V160H106V104H82Z" />
                <clipPath id="hsc">
                  <use href="#hs" />
                </clipPath>
              </defs>
              <use href="#hs" fill="url(#gB)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
              <g clipPath="url(#hsc)">
                <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
              </g>
              <defs>
                <path id="dr" d="M168 160V118a25 25 0 0 1 50 0V160Z" />
                <clipPath id="drc">
                  <use href="#dr" />
                </clipPath>
              </defs>
              <use href="#dr" fill="url(#gP)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
              <g clipPath="url(#drc)">
                <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
              </g>
              <circle cx="193" cy="70" r="13" fill="url(#gC)" stroke="#fff" strokeWidth="2.5" />
              <circle className="pg" cx="193" cy="70" r="13" fill="none" stroke="#fff" strokeWidth="2" />
              <g className="bob" style={{ animationDelay: "0s", animationDuration: "7.0s" }}>
                <circle cx="44" cy="130" r="12" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M36.8 128.8a7.800000000000001 7.800000000000001 0 0 1 6 -6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".95" />
              </g>
              <g className="bob" style={{ animationDelay: "-2s", animationDuration: "6.7s" }}>
                <circle cx="340" cy="60" r="10" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M334 59a6.5 6.5 0 0 1 5 -5" fill="none" stroke="#fff" strokeWidth="1.6666666666666667" strokeLinecap="round" opacity=".95" />
              </g>
              <path className="tw" style={{ animationDelay: "0s" }} d="M330 133Q330 140 337 140Q330 140 330 147Q330 140 323 140Q330 140 330 133z" fill="#fff" />
              <path className="tw" style={{ animationDelay: "-1s" }} d="M52 44Q52 50 58 50Q52 50 52 56Q52 50 46 50Q52 50 52 44z" fill="#fff" />
            </svg>
            <div className="ic" style={{ position: "absolute", right: "12px", bottom: "12px", width: "46px", height: "46px", borderRadius: "15px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 11l9-7 9 7" />
                <path d="M5 10v9h14v-9" />
                <path d="M9 19v-5h6v5" />
              </svg>
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px" }}>
              Home Sleep Apnea Testing
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Sleep apnea testing, completed from home.
            </p>
            <Link href="/book" className="lk" style={{ marginTop: "auto", fontSize: "15px", width: "max-content" }}>
              {"Request appointment "}
              <span className="ar">
                →
              </span>
            </Link>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "440px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.65s" }}>
          <div style={{ borderRadius: "24px", overflow: "hidden", height: "190px", position: "relative" }}>
            <svg className="ill" viewBox="0 0 386 190" width="100%" height="190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block" }}>
              <rect width="386" height="190" fill="url(#gbD)" />
              <g filter="url(#gblur2)" opacity=".85">
                <circle cx="90" cy="150" r="70" fill="#8fb8ff" />
                <circle cx="300" cy="50" r="64" fill="#d3a8ff" />
                <circle cx="200" cy="100" r="50" fill="#ffffff" />
              </g>
              <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6">
                <polygon points="24,40 44,29 64,40 64,62 44,73 24,62" />
                <polygon points="342,126 362,115 382,126 382,148 362,159 342,148" strokeOpacity=".5" />
              </g>
              <ellipse cx="193" cy="182" rx="66" ry="8" fill="#1b4f9a" opacity=".16" filter="url(#gblur)" />
              <g className="bob">
                <defs>
                  <path id="cb" d="M122 38H264a20 20 0 0 1 20 20V160a20 20 0 0 1-20 20H122a20 20 0 0 1-20-20V58a20 20 0 0 1 20-20Z" />
                  <clipPath id="cbc">
                    <use href="#cb" />
                  </clipPath>
                </defs>
                <use href="#cb" fill="url(#gB)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
                <g clipPath="url(#cbc)">
                  <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
                </g>
                <defs>
                  <path id="cp" d="M160 24H226a12 12 0 0 1 12 12V46a8 8 0 0 1-8 8H156a8 8 0 0 1-8-8V36a12 12 0 0 1 12-12Z" />
                  <clipPath id="cpc">
                    <use href="#cp" />
                  </clipPath>
                </defs>
                <use href="#cp" fill="url(#gP)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
                <g clipPath="url(#cpc)">
                  <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
                </g>
                <g fill="none" stroke="#1f7de0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                  <path className="ck" pathLength="100" d="M126 84l8 8 16-18" />
                  <path className="ck" pathLength="100" d="M126 118l8 8 16-18" style={{ animationDelay: ".4s" }} />
                  <path className="ck" pathLength="100" d="M126 152l8 8 16-18" style={{ animationDelay: ".8s" }} />
                </g>
                <g stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".95">
                  <path d="M168 84h82M168 118h82M168 152h56" />
                </g>
              </g>
              <g className="bob" style={{ animationDelay: "0s", animationDuration: "7.2s" }}>
                <circle cx="52" cy="70" r="13" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M44.2 68.7a8.450000000000001 8.450000000000001 0 0 1 6.5 -6.5" fill="none" stroke="#fff" strokeWidth="2.1666666666666665" strokeLinecap="round" opacity=".95" />
              </g>
              <g className="bob" style={{ animationDelay: "-2s", animationDuration: "6.8s" }}>
                <circle cx="338" cy="120" r="11" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M331.4 118.9a7.15 7.15 0 0 1 5.5 -5.5" fill="none" stroke="#fff" strokeWidth="1.8333333333333333" strokeLinecap="round" opacity=".95" />
              </g>
              <path className="tw" style={{ animationDelay: "0s" }} d="M330 33Q330 40 337 40Q330 40 330 47Q330 40 323 40Q330 40 330 33z" fill="#fff" />
            </svg>
            <div className="ic" style={{ position: "absolute", right: "12px", bottom: "12px", width: "46px", height: "46px", borderRadius: "15px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="4" width="14" height="17" rx="2" />
                <path d="M9 4h6v2H9zM9 11h6M9 15h4" />
              </svg>
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px" }}>
              Personalized Treatment Plans
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Sleep apnea assessments with tailored plans.
            </p>
            <Link href="/book" className="lk" style={{ marginTop: "auto", fontSize: "15px", width: "max-content" }}>
              {"Request appointment "}
              <span className="ar">
                →
              </span>
            </Link>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "440px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.75s" }}>
          <div style={{ borderRadius: "24px", overflow: "hidden", height: "190px", position: "relative" }}>
            <svg className="ill" viewBox="0 0 386 190" width="100%" height="190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block" }}>
              <rect width="386" height="190" fill="url(#gbE)" />
              <g filter="url(#gblur2)" opacity=".85">
                <circle cx="90" cy="150" r="70" fill="#7fc8ff" />
                <circle cx="300" cy="50" r="64" fill="#a99bff" />
                <circle cx="200" cy="100" r="50" fill="#ffffff" />
              </g>
              <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6">
                <polygon points="24,40 44,29 64,40 64,62 44,73 24,62" />
                <polygon points="342,126 362,115 382,126 382,148 362,159 342,148" strokeOpacity=".5" />
              </g>
              <ellipse cx="150" cy="182" rx="70" ry="8" fill="#1b4f9a" opacity=".16" filter="url(#gblur)" />
              <g className="bob">
                <defs>
                  <path id="cl" d="M70 52H214a18 18 0 0 1 18 18V150a18 18 0 0 1-18 18H70a18 18 0 0 1-18-18V70a18 18 0 0 1 18-18Z" />
                  <clipPath id="clc">
                    <use href="#cl" />
                  </clipPath>
                </defs>
                <use href="#cl" fill="url(#gB)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
                <g clipPath="url(#clc)">
                  <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
                </g>
                <defs>
                  <path id="ch" d="M70 40H214a18 18 0 0 1 18 18V76H52V58a18 18 0 0 1 18-18Z" />
                  <clipPath id="chc">
                    <use href="#ch" />
                  </clipPath>
                </defs>
                <use href="#ch" fill="url(#gP)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
                <g clipPath="url(#chc)">
                  <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
                </g>
                <g fill="#fff" opacity=".9">
                  <circle cx="82" cy="98" r="7" />
                  <circle cx="112" cy="98" r="7" />
                  <circle cx="142" cy="98" r="7" />
                  <circle cx="172" cy="98" r="7" />
                  <circle cx="202" cy="98" r="7" />
                  <circle cx="82" cy="128" r="7" />
                  <circle cx="112" cy="128" r="7" />
                  <circle cx="172" cy="128" r="7" />
                  <circle cx="202" cy="128" r="7" />
                </g>
                <circle cx="142" cy="128" r="10" fill="#1f7de0">
                  <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
              <g className="sp" style={{ transformOrigin: "306px 98px" }}>
                <path d="M306 56a42 42 0 0 1 40 28M346 84l2-16M346 84l-16 2M306 140a42 42 0 0 1-40-28M266 112l-2 16M266 112l16-2" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <circle cx="306" cy="98" r="11" fill="url(#gP)" stroke="#fff" strokeWidth="2.5" />
              <g className="bob" style={{ animationDelay: "0s", animationDuration: "6.7s" }}>
                <circle cx="40" cy="150" r="10" fill="url(#gB)" stroke="#fff" strokeWidth="2" strokeOpacity=".9" />
                <path d="M34 149a6.5 6.5 0 0 1 5 -5" fill="none" stroke="#fff" strokeWidth="1.6666666666666667" strokeLinecap="round" opacity=".95" />
              </g>
              <path className="tw" style={{ animationDelay: "-1s" }} d="M340 30Q340 36 346 36Q340 36 340 42Q340 36 334 36Q340 36 340 30z" fill="#fff" />
            </svg>
            <div className="ic" style={{ position: "absolute", right: "12px", bottom: "12px", width: "46px", height: "46px", borderRadius: "15px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" />
              </svg>
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px" }}>
              Ongoing Management and Follow-Up
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Asthma medication plans and lifestyle adjustments.
            </p>
            <Link href="/book" className="lk" style={{ marginTop: "auto", fontSize: "15px", width: "max-content" }}>
              {"Request appointment "}
              <span className="ar">
                →
              </span>
            </Link>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "440px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.85s" }}>
          <div style={{ borderRadius: "24px", overflow: "hidden", height: "190px", position: "relative" }}>
            <svg className="ill" viewBox="0 0 386 190" width="100%" height="190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: "block" }}>
              <rect width="386" height="190" fill="url(#gbF)" />
              <g filter="url(#gblur2)" opacity=".85">
                <circle cx="90" cy="150" r="70" fill="#7fd0ff" />
                <circle cx="300" cy="50" r="64" fill="#b08cff" />
                <circle cx="200" cy="100" r="50" fill="#ffffff" />
              </g>
              <g fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6">
                <polygon points="24,40 44,29 64,40 64,62 44,73 24,62" />
                <polygon points="342,126 362,115 382,126 382,148 362,159 342,148" strokeOpacity=".5" />
              </g>
              <ellipse cx="193" cy="184" rx="86" ry="8" fill="#1b4f9a" opacity=".16" filter="url(#gblur)" />
              <g className="bob">
                <defs>
                  <path id="mon" d="M104 30H282a16 16 0 0 1 16 16V138a16 16 0 0 1-16 16H104a16 16 0 0 1-16-16V46a16 16 0 0 1 16-16Z" />
                  <clipPath id="monc">
                    <use href="#mon" />
                  </clipPath>
                </defs>
                <use href="#mon" fill="url(#gB)" stroke="#fff" strokeWidth="2.5" strokeOpacity=".95" />
                <g clipPath="url(#monc)">
                  <polygon className="gsh" points="0,-30 44,-30 14,240 -30,240" fill="url(#gS)" />
                </g>
                <circle cx="160" cy="76" r="18" fill="url(#gP)" stroke="#fff" strokeWidth="2.5" />
                <path d="M130 130c3-20 14-28 30-28s27 8 30 28z" fill="url(#gP)" stroke="#fff" strokeWidth="2.5" />
                <circle cx="228" cy="76" r="18" fill="url(#gC)" stroke="#fff" strokeWidth="2.5" />
                <path d="M198 130c3-20 14-28 30-28s27 8 30 28z" fill="url(#gC)" stroke="#fff" strokeWidth="2.5" />
                <path className="dr" pathLength="100" d="M104 48h30l6-9 8 18 6-9h30" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <path d="M170 162h48" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
              <rect x="28" y="56" width="52" height="26" rx="13" fill="url(#gB)" stroke="#fff" strokeWidth="2">
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.8;1" dur="4s" repeatCount="indefinite" />
              </rect>
              <rect x="318" y="100" width="46" height="24" rx="12" fill="url(#gP)" stroke="#fff" strokeWidth="2">
                <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.3;.5;.85;1" dur="4s" repeatCount="indefinite" />
              </rect>
              <circle className="pg" cx="338" cy="44" r="16" fill="none" stroke="#fff" strokeWidth="2.5" />
              <circle cx="338" cy="44" r="5" fill="#fff" />
              <path className="tw" style={{ animationDelay: "0s" }} d="M40 143Q40 150 47 150Q40 150 40 157Q40 150 33 150Q40 150 40 143z" fill="#fff" />
            </svg>
            <div className="ic" style={{ position: "absolute", right: "12px", bottom: "12px", width: "46px", height: "46px", borderRadius: "15px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="M16 10l5-3v10l-5-3z" />
              </svg>
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px" }}>
              Telemedicine
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Remote consultations, monitoring, and treatment for asthma, COPD, sleep apnea, and insomnia.
            </p>
            <Link href="/book" className="lk" style={{ marginTop: "auto", fontSize: "15px", width: "max-content" }}>
              {"Request appointment "}
              <span className="ar">
                →
              </span>
            </Link>
          </div>
        </article>
      </div>
      {" "}
      <div className="rg rg-2" style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "20px" }}>
        <section className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "32px", height: "230px", boxSizing: "border-box" }}>
          <h2 className="h3">
            Pulmonary conditions
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "20px" }}>
            <span className="chip">
              Asthma
            </span>
            <span className="chip">
              COPD
            </span>
            <span className="chip">
              Chronic bronchitis
            </span>
            <span className="chip">
              Pulmonary fibrosis
            </span>
            <span className="chip" style={{ background: "none", borderColor: "transparent", color: "#3a6082" }}>
              and more
            </span>
          </div>
        </section>
        <section className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "32px", height: "230px", boxSizing: "border-box" }}>
          <h2 className="h3">
            Sleep conditions
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "20px" }}>
            <span className="chip">
              Sleep apnea
            </span>
            <span className="chip">
              Insomnia
            </span>
            <span className="chip">
              Narcolepsy
            </span>
            <span className="chip">
              Restless legs syndrome
            </span>
            <span className="chip" style={{ background: "none", borderColor: "transparent", color: "#3a6082" }}>
              and more
            </span>
          </div>
        </section>
      </div>
      {" "}
      <section className="fr hov in auto-h tele-band" style={{ marginTop: "40px", borderRadius: "36px", padding: "34px 40px", height: "170px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: "28px" }}>
        <div className="ic" style={{ width: "72px", height: "72px", borderRadius: "24px" }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="6" width="13" height="12" rx="2" />
            <path d="M16 10l5-3v10l-5-3z" />
          </svg>
        </div>
        <div style={{ flex: "1" }}>
          <p className="eb">
            Telemedicine
          </p>
          <h2 className="h3" style={{ marginTop: "6px", fontSize: "30px" }}>
            Remote care is available.
          </h2>
          <p className="bd" style={{ marginTop: "6px" }}>
            Remote consultations, monitoring, and treatment for asthma, COPD, sleep apnea, and insomnia.
          </p>
        </div>
        <Link href="/book" className="btn bp">
          {"Request a telemedicine visit "}
          <span className="ar">
            →
          </span>
        </Link>
      </section>
      {" "}
      <CtaBand />
      {" "}
    </>
  );
}
