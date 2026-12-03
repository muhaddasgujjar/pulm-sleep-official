"use client";

import { useEffect, useRef, useState } from "react";
import { SOCIAL } from "@/lib/site";

export function FacebookIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z" />
    </svg>
  );
}

export function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const LINKS = [
  { key: "fb", href: SOCIAL.facebook, name: "Facebook", sub: "Like our page", label: "Follow PulmSleep on Facebook", Icon: FacebookIcon },
  { key: "ig", href: SOCIAL.instagram, name: "Instagram", sub: "@pulmsleep", label: "Follow PulmSleep on Instagram (@pulmsleep)", Icon: InstagramIcon },
] as const;

/**
 * "Follow us" strip in the footer. Its reveal (icons pop and spin in, rings ripple, text slides) starts when the strip
 * scrolls into view, not on page load, so visitors actually see it. Without JavaScript it simply shows, unanimated.
 */
export function SocialStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "wait" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return;
    setState("wait");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("in");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="soc" data-reveal={state}>
      <div className="soc-copy">
        <b className="fh">Follow us</b>
        <p>Stay connected with our practice.</p>
      </div>
      <div className="soc-links">
        {LINKS.map(({ key, href, name, sub, label, Icon }, i) => (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`soc-card soc-${key}`} style={{ "--i": i }}>
            <span className="soc-ic">
              <span className="soc-ring" />
              <Icon />
            </span>
            <span className="soc-txt">
              <b>{name}</b>
              <span>{sub}</span>
            </span>
            <span className="soc-go" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
