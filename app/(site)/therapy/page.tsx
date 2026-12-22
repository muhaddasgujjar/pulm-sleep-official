// TODO(practice): confirm therapy copy. Generic wording from the approved design: no drug names, dosing, efficacy numbers or claims.
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { img, doctorCard } from "@/lib/images";

export const metadata: Metadata = {
  title: "FDA-approved therapy for weight loss in sleep apnea patients",
  description: "Ask our team whether this FDA-approved weight-loss therapy could be part of your sleep apnea care. Your physician decides whether it is right for you.",
  alternates: { canonical: "/therapy" },
  openGraph: { title: "FDA-approved therapy for weight loss in sleep apnea patients", description: "Ask our team whether this FDA-approved weight-loss therapy could be part of your sleep apnea care. Your physician decides whether it is right for you.", url: "/therapy" },
};

export default function TherapyPage() {
  return (
    <>
      {" "}
      <section className="fr in page-hero auto-h" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", height: "540px", boxSizing: "border-box", overflow: "hidden" }}>
        {" "}
        <span className="chip tp" style={{ "--d": ".2s", background: "#2a6fc0", color: "#fff", height: "34px", fontSize: "13px", fontWeight: "700", letterSpacing: ".12em" }}>
          NEW THERAPY OPTION
        </span>
        {" "}
        <h1 className="h1" style={{ marginTop: "18px", maxWidth: "760px", fontSize: "58px" }}>
          <span className="w" style={{ "--i": "0" }}>
            FDA-approved
          </span>
          {" "}
          <span className="w" style={{ "--i": "1" }}>
            therapy
          </span>
          {" "}
          <span className="w" style={{ "--i": "2" }}>
            for
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            weight
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            loss
          </span>
          {" "}
          <span className="w" style={{ "--i": "5" }}>
            in
          </span>
          {" "}
          <span className="w" style={{ "--i": "6" }}>
            sleep
          </span>
          {" "}
          <span className="w" style={{ "--i": "7" }}>
            apnea
          </span>
          {" "}
          <span className="w" style={{ "--i": "8" }}>
            patients.
          </span>
        </h1>
        <p className="bd tp" style={{ "--d": "1.2s", marginTop: "18px", maxWidth: "600px", fontSize: "20px" }}>
          Ask our team whether this FDA-approved weight-loss therapy could be part of your sleep apnea care. Your physician decides whether it is right for you.
        </p>
        <div className="tp btn-row" style={{ "--d": "1.4s", marginTop: "28px", display: "flex", gap: "14px" }}>
          <Link href="/book" className="btn bp">
            {"Book an appointment "}
            <span className="ar">
              →
            </span>
          </Link>
          <a href="tel:+16097105526" className="btn bs">
            Call 609-710-5526
          </a>
        </div>
        <div className="pp bob hero-art" style={{ "--d": ".6s", position: "absolute", right: "90px", top: "64px", transformOrigin: "center", width: "360px" }}>
          <div style={{ transform: "scale(1.5)", transformOrigin: "top left", width: "300px", height: "220px", marginLeft: "20px" }}>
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
        </div>
      </section>
      {" "}
      <div style={{ marginTop: "70px" }}>
        <p className="eb tp" style={{ "--d": ".5s" }}>
          See how it connects
        </p>
        <h2 className="h2" style={{ marginTop: "12px" }}>
          <span className="w" style={{ "--i": "2" }}>
            From
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            breathing
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            to
          </span>
          {" "}
          <span className="w" style={{ "--i": "5" }}>
            the
          </span>
          {" "}
          <span className="w" style={{ "--i": "6" }}>
            whole
          </span>
          {" "}
          <span className="w" style={{ "--i": "7" }}>
            body.
          </span>
        </h2>
      </div>
      {" "}
      <section aria-label="Scroll story: from breathing to the whole body" className="story" style={{ position: "relative", marginTop: "28px", height: "3200px", borderRadius: "48px", background: "linear-gradient(180deg,#0b3a78,#06214a 30%,#020b1c)", boxShadow: "0 40px 90px -40px rgba(10,40,100,.9)" }}>
        <div className="story-stage" style={{ position: "sticky", top: "10px", height: "800px", borderRadius: "48px", overflow: "hidden", perspective: "1500px", border: "1px solid rgba(255,255,255,.35)", boxSizing: "border-box", background: "radial-gradient(60% 60% at 50% 45%,#0b3a78 0%,#06214a 55%,#020b1c 100%)" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(40% 40% at 20% 80%,rgba(70,140,255,.25),transparent 70%),radial-gradient(35% 35% at 85% 20%,rgba(150,90,255,.22),transparent 70%)" }} />
          <div className="sa s2 story-lungs" style={{ position: "absolute", left: "359px", top: "100px", width: "600px", height: "600px", transformOrigin: "50% 70%", mixBlendMode: "screen" }}>
            <Image src={img.xrayLungs} alt="Translucent X-ray of a person breathing out, showing the airways and lungs" width={600} height={600} sizes="(max-width: 767px) 80vw, 600px" style={{ display: "block", width: "600px", height: "600px" }} />
            <svg viewBox="0 0 564 564" width="600" height="600" aria-hidden="true" style={{ position: "absolute", inset: "0" }}>
              <defs>
                <filter id="aGl">
                  <feGaussianBlur stdDeviation="3" />
                </filter>
                <radialGradient id="lgl">
                  <stop offset="0" stopColor="#7fe8ff" stopOpacity=".55" />
                  <stop offset="1" stopColor="#7fe8ff" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g fill="none" stroke="#bff3ff" strokeOpacity=".45" strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round">
                <path d="M205 150C226 172 238 204 246 238L251 300" />
                <path d="M251 300C240 332 214 362 190 402C180 424 175 452 172 482" />
                <path d="M251 300C272 332 300 362 315 402C325 428 330 456 335 490" />
                <path d="M252 312C236 344 206 368 168 392" />
                <path d="M256 312C288 336 330 350 352 380" />
              </g>
              <g opacity="0">
                <animateMotion dur="2.5s" begin="0s" repeatCount="indefinite" path="M205 150C226 172 238 204 246 238L251 300" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.5s" begin="0s" repeatCount="indefinite" />
                <circle r="10.2" fill="#bff3ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.4" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="2.5s" begin="-0.5s" repeatCount="indefinite" path="M205 150C226 172 238 204 246 238L251 300" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.5s" begin="-0.5s" repeatCount="indefinite" />
                <circle r="13.200000000000001" fill="#bff3ff" opacity=".35" filter="url(#aGl)" />
                <circle r="4.4" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="2.5s" begin="-1s" repeatCount="indefinite" path="M205 150C226 172 238 204 246 238L251 300" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.5s" begin="-1s" repeatCount="indefinite" />
                <circle r="10.2" fill="#bff3ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.4" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="2.5s" begin="-1.5s" repeatCount="indefinite" path="M205 150C226 172 238 204 246 238L251 300" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.5s" begin="-1.5s" repeatCount="indefinite" />
                <circle r="13.200000000000001" fill="#bff3ff" opacity=".35" filter="url(#aGl)" />
                <circle r="4.4" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="2.5s" begin="-2s" repeatCount="indefinite" path="M205 150C226 172 238 204 246 238L251 300" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.5s" begin="-2s" repeatCount="indefinite" />
                <circle r="10.2" fill="#bff3ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.4" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3s" begin="-0.8s" repeatCount="indefinite" path="M251 300C240 332 214 362 190 402C180 424 175 452 172 482" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3s" begin="-0.8s" repeatCount="indefinite" />
                <circle r="9.600000000000001" fill="#9fe0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.2" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3s" begin="-1.1s" repeatCount="indefinite" path="M251 300C272 332 300 362 315 402C325 428 330 456 335 490" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3s" begin="-1.1s" repeatCount="indefinite" />
                <circle r="9.600000000000001" fill="#9fe0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.2" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3s" begin="-1.5s" repeatCount="indefinite" path="M251 300C240 332 214 362 190 402C180 424 175 452 172 482" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3s" begin="-1.5s" repeatCount="indefinite" />
                <circle r="9.600000000000001" fill="#9fe0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.2" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3s" begin="-1.8s" repeatCount="indefinite" path="M251 300C272 332 300 362 315 402C325 428 330 456 335 490" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3s" begin="-1.8s" repeatCount="indefinite" />
                <circle r="9.600000000000001" fill="#9fe0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.2" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3s" begin="-2.2s" repeatCount="indefinite" path="M251 300C240 332 214 362 190 402C180 424 175 452 172 482" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3s" begin="-2.2s" repeatCount="indefinite" />
                <circle r="9.600000000000001" fill="#9fe0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.2" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3s" begin="-2.5s" repeatCount="indefinite" path="M251 300C272 332 300 362 315 402C325 428 330 456 335 490" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3s" begin="-2.5s" repeatCount="indefinite" />
                <circle r="9.600000000000001" fill="#9fe0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="3.2" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3.4s" begin="-0.4s" repeatCount="indefinite" path="M252 312C236 344 206 368 168 392" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3.4s" begin="-0.4s" repeatCount="indefinite" />
                <circle r="8.399999999999999" fill="#7fd0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="2.8" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3.4s" begin="-2.1s" repeatCount="indefinite" path="M252 312C236 344 206 368 168 392" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3.4s" begin="-2.1s" repeatCount="indefinite" />
                <circle r="7.199999999999999" fill="#fff" opacity=".35" filter="url(#aGl)" />
                <circle r="2.4" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3.4s" begin="-1s" repeatCount="indefinite" path="M256 312C288 336 330 350 352 380" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3.4s" begin="-1s" repeatCount="indefinite" />
                <circle r="8.399999999999999" fill="#7fd0ff" opacity=".35" filter="url(#aGl)" />
                <circle r="2.8" fill="#fff" />
              </g>
              <g opacity="0">
                <animateMotion dur="3.4s" begin="-2.6s" repeatCount="indefinite" path="M256 312C288 336 330 350 352 380" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="3.4s" begin="-2.6s" repeatCount="indefinite" />
                <circle r="7.199999999999999" fill="#fff" opacity=".35" filter="url(#aGl)" />
                <circle r="2.4" fill="#fff" />
              </g>
              <ellipse cx="190" cy="410" rx="95" ry="120" fill="url(#lgl)" style={{ animation: "ptc 3.2s ease-in-out infinite" }} />
              <ellipse cx="320" cy="420" rx="100" ry="125" fill="url(#lgl)" style={{ animation: "ptc 3.2s ease-in-out -1.6s infinite" }} />
            </svg>
          </div>
          <div className="kd sa k1" style={{ left: "48px", top: "150px", width: "310px" }}>
            <p className="eb" style={{ color: "#9fd2fb", fontSize: "12px" }}>
              Breathing
            </p>
            <h3 style={{ marginTop: "8px", fontSize: "26px", lineHeight: "1.15", fontWeight: "400", letterSpacing: "-.015em", color: "#fff" }}>
              Sleep apnea affects how you breathe at night.
            </h3>
            <p style={{ marginTop: "10px", fontSize: "16px", lineHeight: "1.5", color: "#d6e8f8" }}>
              Our physicians evaluate sleep and lung health together, in one practice.
            </p>
          </div>
          <div className="kd sa k2" style={{ right: "48px", top: "420px", width: "310px" }}>
            <p className="eb" style={{ color: "#9fd2fb", fontSize: "12px" }}>
              The bigger picture
            </p>
            <h3 style={{ marginTop: "8px", fontSize: "26px", lineHeight: "1.15", fontWeight: "400", letterSpacing: "-.015em", color: "#fff" }}>
              For some patients, weight is part of the picture.
            </h3>
            <p style={{ marginTop: "10px", fontSize: "16px", lineHeight: "1.5", color: "#d6e8f8" }}>
              A conversation with your physician is the first step.
            </p>
          </div>
          <div className="kd sa k3" style={{ left: "48px", top: "150px", width: "330px" }}>
            <p className="eb" style={{ color: "#9fd2fb", fontSize: "12px" }}>
              New therapy option
            </p>
            <h3 style={{ marginTop: "8px", fontSize: "26px", lineHeight: "1.15", fontWeight: "400", letterSpacing: "-.015em", color: "#fff" }}>
              FDA-approved therapy for weight loss in sleep apnea patients.
            </h3>
            <p style={{ marginTop: "10px", fontSize: "16px", lineHeight: "1.5", color: "#d6e8f8" }}>
              Ask our team whether it could be part of your care.
            </p>
          </div>
          <div className="kd sa k4" style={{ right: "48px", top: "420px", width: "330px" }}>
            <p className="eb" style={{ color: "#9fd2fb", fontSize: "12px" }}>
              Your physician decides
            </p>
            <h3 style={{ marginTop: "8px", fontSize: "26px", lineHeight: "1.15", fontWeight: "400", letterSpacing: "-.015em", color: "#fff" }}>
              Right for you? We decide together.
            </h3>
            <p style={{ marginTop: "10px", fontSize: "16px", lineHeight: "1.5", color: "#d6e8f8" }}>
              Eligibility and treatment decisions are made with your physician, with ongoing follow-up.
            </p>
          </div>
          <div className="kd sa k5" style={{ left: "279px", bottom: "36px", width: "760px", textAlign: "center", pointerEvents: "auto", padding: "28px 32px" }}>
            <h3 style={{ fontSize: "32px", fontWeight: "400", letterSpacing: "-.02em", color: "#fff" }}>
              Ready to talk with our team?
            </h3>
            <p style={{ marginTop: "8px", fontSize: "17px", color: "#d6e8f8" }}>
              Send an appointment request and our office will contact you to schedule.
            </p>
            <div className="btn-row" style={{ marginTop: "20px", display: "flex", gap: "14px", justifyContent: "center" }}>
              <Link href="/book" className="btn" style={{ background: "#fff", color: "#1b5fa6" }}>
                {"Book an appointment "}
                <span className="ar">
                  →
                </span>
              </Link>
              <a href="tel:+16097105526" className="btn" style={{ background: "rgba(255,255,255,.16)", color: "#fff", border: "1px solid rgba(255,255,255,.6)" }}>
                Call 609-710-5526
              </a>
            </div>
          </div>
          <div className="sa sh story-hint" style={{ position: "absolute", left: "0", right: "0", top: "34px", textAlign: "center", color: "#bfe3ff", fontSize: "14px", fontWeight: "600", letterSpacing: ".2em", textTransform: "uppercase" }}>
            {"Scroll to explore "}
            <span className="sdn" style={{ display: "inline-block", marginLeft: "8px" }}>
              ↓
            </span>
          </div>
          <div aria-hidden="true" className="story-progress" style={{ position: "absolute", left: "48px", right: "48px", bottom: "14px", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.15)", overflow: "hidden" }}>
            <div className="sa sp2" style={{ height: "100%", background: "linear-gradient(90deg,#7fd0ff,#b08cff)" }} />
          </div>
        </div>
      </section>
      {" "}
      <div style={{ marginTop: "70px" }}>
        <p className="eb tp" style={{ "--d": ".5s" }}>
          How to get started
        </p>
        <h2 className="h2" style={{ marginTop: "12px" }}>
          <span className="w" style={{ "--i": "2" }}>
            Three
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            simple
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            steps.
          </span>
        </h2>
      </div>
      {" "}
      <div className="rg rg-3" style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "22px" }}>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "400px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.40s" }}>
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
            <div style={{ position: "absolute", left: "14px", top: "14px", width: "46px", height: "46px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontWeight: "600", fontSize: "17px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 6px rgba(255,255,255,.55)" }}>
              01
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px", fontSize: "26px" }}>
              Request an appointment
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Send a request or call 609-710-5526. Our office will contact you to schedule.
            </p>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "400px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.52s" }}>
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
            <div style={{ position: "absolute", left: "14px", top: "14px", width: "46px", height: "46px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontWeight: "600", fontSize: "17px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 6px rgba(255,255,255,.55)" }}>
              02
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px", fontSize: "26px" }}>
              Talk with your physician
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              Your physician evaluates your sleep apnea and reviews your treatment options with you.
            </p>
          </div>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "16px 16px 28px", height: "400px", boxSizing: "border-box", display: "flex", flexDirection: "column", animationDelay: "0.64s" }}>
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
            <div style={{ position: "absolute", left: "14px", top: "14px", width: "46px", height: "46px", borderRadius: "50%", background: "#2a6fc0", color: "#fff", fontWeight: "600", fontSize: "17px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 6px rgba(255,255,255,.55)" }}>
              03
            </div>
          </div>
          <div style={{ padding: "0 14px", display: "flex", flexDirection: "column", flex: "1" }}>
            <h2 className="h3" style={{ marginTop: "22px", fontSize: "26px" }}>
              Plan and follow-up
            </h2>
            <p className="bd" style={{ marginTop: "10px", fontSize: "17px" }}>
              If your physician recommends this therapy, it becomes part of your treatment plan, with ongoing follow-up.
            </p>
          </div>
        </article>
      </div>
      {" "}
      <div style={{ marginTop: "70px" }}>
        <p className="eb tp" style={{ "--d": ".5s" }}>
          Before your visit
        </p>
        <h2 className="h2" style={{ marginTop: "12px" }}>
          <span className="w" style={{ "--i": "2" }}>
            Questions
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            to
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            ask
          </span>
          {" "}
          <span className="w" style={{ "--i": "5" }}>
            your
          </span>
          {" "}
          <span className="w" style={{ "--i": "6" }}>
            physician.
          </span>
        </h2>
      </div>
      {" "}
      <div className="rg rg-2" style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "20px" }}>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px 32px", height: "120px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "center", animationDelay: "0.40s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <p className="h3" style={{ fontSize: "22px", fontWeight: "400" }}>
            Is this FDA-approved therapy appropriate for me?
          </p>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px 32px", height: "120px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "center", animationDelay: "0.50s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <p className="h3" style={{ fontSize: "22px", fontWeight: "400" }}>
            How does it fit with my sleep apnea treatment?
          </p>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px 32px", height: "120px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "center", animationDelay: "0.60s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <p className="h3" style={{ fontSize: "22px", fontWeight: "400" }}>
            What follow-up will I need?
          </p>
        </article>
        <article className="fr hov in auto-h" style={{ borderRadius: "36px", padding: "28px 32px", height: "120px", boxSizing: "border-box", display: "flex", gap: "20px", alignItems: "center", animationDelay: "0.70s" }}>
          <div className="ic" style={{ flex: "none", borderRadius: "50%" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <p className="h3" style={{ fontSize: "22px", fontWeight: "400" }}>
            What other options should I consider?
          </p>
        </article>
      </div>
      {" "}
      <div style={{ marginTop: "70px" }}>
        <p className="eb tp" style={{ "--d": ".5s" }}>
          Sleep apnea care at PulmSleep
        </p>
        <h2 className="h2" style={{ marginTop: "12px" }}>
          <span className="w" style={{ "--i": "2" }}>
            Related
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            services.
          </span>
        </h2>
      </div>
      {" "}
      <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
        <Link href="/services" className="chip" style={{ height: "46px", padding: "0 22px", fontSize: "16px", textDecoration: "none" }}>
          Home Sleep Apnea Testing →
        </Link>
        <Link href="/services" className="chip" style={{ height: "46px", padding: "0 22px", fontSize: "16px", textDecoration: "none" }}>
          Comprehensive Sleep Studies →
        </Link>
        <Link href="/services" className="chip" style={{ height: "46px", padding: "0 22px", fontSize: "16px", textDecoration: "none" }}>
          Personalized Treatment Plans →
        </Link>
        <Link href="/services" className="chip" style={{ height: "46px", padding: "0 22px", fontSize: "16px", textDecoration: "none" }}>
          Ongoing Management and Follow-Up →
        </Link>
        <Link href="/services" className="chip" style={{ height: "46px", padding: "0 22px", fontSize: "16px", textDecoration: "none" }}>
          Telemedicine →
        </Link>
      </div>
      {" "}
      <div style={{ marginTop: "70px" }}>
        <p className="eb tp" style={{ "--d": ".5s" }}>
          Our doctors
        </p>
        <h2 className="h2" style={{ marginTop: "12px" }}>
          <span className="w" style={{ "--i": "2" }}>
            Book
          </span>
          {" "}
          <span className="w" style={{ "--i": "3" }}>
            with
          </span>
          {" "}
          <span className="w" style={{ "--i": "4" }}>
            our
          </span>
          {" "}
          <span className="w" style={{ "--i": "5" }}>
            team.
          </span>
        </h2>
      </div>
      {" "}
      <div className="rg rg-2" style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "20px" }}>
        <article className="fr hov in doc-mini" style={{ borderRadius: "36px", padding: "22px", display: "flex", gap: "22px", alignItems: "center", animationDelay: ".3s" }}>
          <div className="ph" style={{ flex: "none", width: "130px", height: "150px", borderRadius: "24px", overflow: "hidden" }}>
            <Image src={doctorCard.hafeez} alt="Dr. Fareeha Hafeez" placeholder="blur" sizes="(max-width: 767px) 100vw, 130px" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%", display: "block" }} />
          </div>
          <div style={{ flex: "1" }}>
            <h3 className="h3" style={{ fontSize: "26px" }}>
              Dr. Fareeha Hafeez
            </h3>
            <p className="sm" style={{ marginTop: "4px", fontWeight: "600", color: "#1b5fa6" }}>
              Internal Medicine · Pulmonary · Sleep
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
              <Link href="/book" className="btn bp" style={{ minHeight: "44px", padding: "0 20px", fontSize: "15px" }}>
                Request appointment
              </Link>
              <a href="http://provider.kareo.com/dr-fareeha-hafeez-1#?view=booking" target="_blank" rel="noopener noreferrer" className="btn bs" style={{ minHeight: "44px", padding: "0 20px", fontSize: "15px" }}>
                Book online (Kareo)
              </a>
            </div>
          </div>
        </article>
        <article className="fr hov in doc-mini" style={{ borderRadius: "36px", padding: "22px", display: "flex", gap: "22px", alignItems: "center", animationDelay: ".3s" }}>
          <div className="ph" style={{ flex: "none", width: "130px", height: "150px", borderRadius: "24px", overflow: "hidden" }}>
            <Image src={doctorCard.malik} alt="Dr. Nasir Malik" placeholder="blur" sizes="(max-width: 767px) 100vw, 130px" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% 20%", display: "block" }} />
          </div>
          <div style={{ flex: "1" }}>
            <h3 className="h3" style={{ fontSize: "26px" }}>
              Dr. Nasir Malik
            </h3>
            <p className="sm" style={{ marginTop: "4px", fontWeight: "600", color: "#1b5fa6" }}>
              Pulmonary Diseases · Internal Medicine
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
              <Link href="/book" className="btn bp" style={{ minHeight: "44px", padding: "0 20px", fontSize: "15px" }}>
                Request appointment
              </Link>
              <a href="https://www.tebra.com/care/provider/nasir-malik-md-1770831984?lid=169920408" target="_blank" rel="noopener noreferrer" className="btn bs" style={{ minHeight: "44px", padding: "0 20px", fontSize: "15px" }}>
                Book online (Tebra)
              </a>
            </div>
          </div>
        </article>
      </div>
      {" "}
      <section className="fr in" style={{ marginTop: "28px", borderRadius: "30px", padding: "22px 30px", display: "flex", gap: "16px", alignItems: "center" }}>
        <div className="ic" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "14px", fontWeight: "700", fontSize: "20px" }}>
          i
        </div>
        <p className="sm" style={{ fontSize: "15px" }}>
          Eligibility and treatment decisions are made by your physician. This page is general information, not medical advice. For urgent medical issues call 911.
        </p>
      </section>
      {" "}
      <section className="fr in auto-h" style={{ position: "relative", marginTop: "50px", borderRadius: "48px", padding: "64px 56px", textAlign: "center", height: "380px", boxSizing: "border-box", overflow: "hidden", background: "linear-gradient(135deg,rgba(29,90,163,.95),rgba(106,83,168,.92))", color: "#fff" }}>
        <p className="eb" style={{ color: "#bfe3ff" }}>
          Ready to talk?
        </p>
        <h2 className="h2" style={{ maxWidth: "760px", margin: "14px auto 0", color: "#fff" }}>
          Ask about FDA-approved weight-loss therapy for sleep apnea.
        </h2>
        <p className="bd" style={{ margin: "14px auto 0", maxWidth: "560px", color: "#e6f1fb" }}>
          Send an appointment request and our office will contact you to schedule.
        </p>
        <div className="btn-row" style={{ marginTop: "28px", display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/book" className="btn" style={{ background: "#fff", color: "#1b5fa6" }}>
            {"Book an appointment "}
            <span className="ar">
              →
            </span>
          </Link>
          <a href="tel:+16097105526" className="btn" style={{ background: "rgba(255,255,255,.18)", color: "#fff", border: "1px solid rgba(255,255,255,.6)" }}>
            Call 609-710-5526
          </a>
          <a href="https://www.zocdoc.com/practice/pulmonary-and-sleep-associates-of-mercer-bucks-128015?lock=true&isNewPatient=false&referrerType=widget" target="_blank" rel="noopener noreferrer" className="btn" style={{ background: "rgba(255,255,255,.18)", color: "#fff", border: "1px solid rgba(255,255,255,.6)" }}>
            Book on Zocdoc
          </a>
        </div>
      </section>
      {" "}
    </>
  );
}
