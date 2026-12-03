"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import { img } from "@/lib/images";

const LINE1 = ["Pulmonary", "&", "Sleep", "Associates"];
const LINE2 = ["of", "Mercer", "Bucks"];

/** Time the page's own entrance animations are held back (ms). They resume as the intro opens up. */
const RELEASE_AT = 2450;
/** Total intro length (ms). Matches the CSS timeline in app/styles/intro.css. */
const TOTAL = 3100;

/**
 * Opening name reveal: logo, then "Pulmonary & Sleep Associates of Mercer Bucks", about 3 seconds.
 * Plays on every full page load (opening or refreshing the site); moving between pages inside the site does not replay it,
 * because the root layout stays mounted. Skipped for prefers-reduced-motion, and skippable by click or any key.
 * Tests and the layout audit opt out by setting sessionStorage "ps-intro" to "1" before load.
 * The decision is made by the inline script in app/layout.tsx before first paint (html[data-intro=active|skip], an attribute
 * React leaves alone on hydration, unlike class), so there is no flash. Without JavaScript the CSS timeline still removes it at 3s.
 */
export function IntroReveal() {
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "active") {
      setGone(true);
      return;
    }
    const release = () => root.setAttribute("data-intro", "done");
    // the CSS timeline started at first paint, so measure from navigation start, not from hydration
    const now = performance.now();
    const t1 = window.setTimeout(release, Math.max(0, RELEASE_AT - now));
    const t2 = window.setTimeout(() => setGone(true), Math.max(0, TOTAL - now));

    const skip = () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      release();
      setLeaving(true);
      window.setTimeout(() => setGone(true), 450);
    };
    skipRef.current = skip;
    window.addEventListener("keydown", skip, { once: true });
    // cleanup only clears timers: in dev, Strict Mode re-runs this effect and the intro must survive it
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (gone) return null;

  let i = 0;
  const word = (w: string, idx: number, all: string[]) => (
    <Fragment key={w}>
      <span className="intro-word">
        <span style={{ "--i": i++ }} className={w === "&" ? "intro-amp" : undefined}>
          {w}
        </span>
      </span>
      {idx < all.length - 1 ? " " : null}
    </Fragment>
  );

  return (
    <div
      className={leaving ? "intro intro-leaving" : "intro"}
      aria-hidden="true"
      onClick={() => skipRef.current()}
    >
      <div className="intro-orb intro-orb-a" />
      <div className="intro-orb intro-orb-b" />
      <svg className="intro-hex" width="180" height="170" viewBox="0 0 180 170">
        <g fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2">
          <polygon points="60,20 100,-2 140,20 140,66 100,88 60,66" />
          <polygon points="0,56 40,34 80,56 80,102 40,124 0,102" />
          <polygon points="60,92 100,70 140,92 140,138 100,160 60,138" strokeOpacity=".3" />
        </g>
      </svg>

      <div className="intro-center">
        <div className="intro-logo">
          <span className="intro-ring" />
          <span className="intro-ring intro-ring-2" />
          <Image src={img.logo} alt="" width={112} height={112} priority className="intro-logo-img" />
        </div>
        <p className="intro-name">
          <span className="intro-line">{LINE1.map(word)}</span>
          <span className="intro-line intro-line-2">{LINE2.map(word)}</span>
          <span className="intro-sheen" />
        </p>
        <span className="intro-rule" />
      </div>
    </div>
  );
}
