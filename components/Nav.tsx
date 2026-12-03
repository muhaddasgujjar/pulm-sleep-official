"use client";
// TODO(practice): confirm therapy copy. Generic wording from the approved design: no drug names, dosing, efficacy numbers or claims.

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { img } from "@/lib/images";
import { NAV_LINKS, PRACTICE } from "@/lib/site";

const activeStyle: React.CSSProperties = {
  background: "#fff",
  color: "#1b5fa6",
  boxShadow: "0 4px 14px -6px rgba(40,100,170,.5)",
};

/** Announcement banner shown on every inner page. */
export function AnnouncementBanner() {
  return (
    <Link
      href="/therapy"
      className="ann in"
      aria-label="New: FDA-approved weight-loss therapy for sleep apnea patients. Learn more"
    >
      <span className="nw">NEW</span>
      <span className="ann-text">FDA-approved therapy for weight loss in sleep apnea patients</span>
      <span className="ar">→</span>
    </Link>
  );
}

/** Glass pill navigation. Below 1024px the links collapse into a glass sheet behind a menu button. */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav
      aria-label="Primary"
      className="fr in site-nav"
      style={{
        position: "relative",
        zIndex: 5,
        width: "1318px",
        boxSizing: "border-box",
        margin: "12px auto 0",
        borderRadius: "999px",
        padding: "8px 10px 8px 14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Link href="/" aria-label="PulmSleep home" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
        <Image className="lg" src={img.logo} alt="Pulmonary and Sleep Associates of Mercer Bucks logo" width={50} height={50} priority />
        <span style={{ fontSize: "20px", fontWeight: 600, letterSpacing: "-.01em" }}>PulmSleep</span>
      </Link>
      <div className="nav-links" style={{ display: "flex", gap: "2px" }}>
        {NAV_LINKS.map((l) => {
          const active = l.href === pathname;
          return (
            <Link key={l.href} href={l.href} className="nv" aria-current={active ? "page" : undefined} style={active ? activeStyle : undefined}>
              {l.label}
            </Link>
          );
        })}
      </div>
      <Link href="/book" className="btn bp nav-book" style={{ minHeight: "46px" }}>
        {"Book Appointment "}
        <span className="ar">→</span>
      </Link>

      <button
        ref={buttonRef}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={open ? "burger burger-x" : "burger"} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      <div id="mobile-menu" className={open ? "mobile-sheet fr open" : "mobile-sheet fr"} hidden={!open}>
        <ul>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="sheet-link" aria-current={l.href === pathname ? "page" : undefined}>
                {l.label}
                <span className="ar" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/therapy" className="sheet-link" aria-current={pathname === "/therapy" ? "page" : undefined}>
              FDA-approved therapy
              <span className="ar" aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
        <div className="sheet-actions">
          <Link href="/book" className="btn bp">
            {"Book Appointment "}
            <span className="ar">→</span>
          </Link>
          <a href={PRACTICE.phoneHref} className="btn bs">
            Call {PRACTICE.phone}
          </a>
        </div>
      </div>
    </nav>
  );
}

/** Sticky Call / Book bar for phones. */
export function MobileActionBar() {
  return (
    <div className="mobile-bar" role="region" aria-label="Quick actions">
      <a href={PRACTICE.phoneHref} className="btn bs">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
        Call
      </a>
      <Link href="/book" className="btn bp">
        {"Book "}
        <span className="ar">→</span>
      </Link>
    </div>
  );
}
