// Layout audit: text spilling out of its box, overlapping text, content pushed off-screen.
// Usage: node scripts/audit-layout.mjs http://localhost:3100
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3100";
const widths = [390, 768, 1024, 1280, 1440, 1920];
const pages = ["/", "/services", "/doctors", "/approach", "/locations", "/book", "/therapy"];

const audit = () => {
  const vw = document.documentElement.clientWidth;
  const out = { offscreen: [], spill: [], overlap: [] };
  const hiddenByAncestor = (el) => {
    for (let n = el; n; n = n.parentElement) {
      if (n.getAttribute?.("aria-hidden") === "true") return true;
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return true;
    }
    return false;
  };
  const label = (el) => `${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 3).join(".") : ""} "${(el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40)}"`;
  // leaf-ish text elements
  const texts = [...document.querySelectorAll("h1,h2,h3,p,a,button,label,li,span,b,address")].filter((el) => {
    if (el.closest(".intro") || el.closest("svg") || el.closest(".mobile-sheet:not(.open)")) return false;
    const t = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
    if (!t) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && !hiddenByAncestor(el);
  });
  for (const el of texts) {
    const r = el.getBoundingClientRect();
    if (r.left < -1 || r.right > vw + 1) out.offscreen.push(`${label(el)} [${Math.round(r.left)}..${Math.round(r.right)} of ${vw}]`);
    const cs = getComputedStyle(el);
    if (cs.overflow === "visible" && el.scrollWidth > el.clientWidth + 2 && cs.display !== "inline" && el.clientWidth > 0)
      out.spill.push(`${label(el)} [scroll ${el.scrollWidth} > box ${el.clientWidth}]`);
  }
  // overlaps between unrelated text elements (only block-ish, skip nested)
  const blocks = texts.filter((el) => /^(H1|H2|H3|P|A|BUTTON|LABEL|LI|ADDRESS)$/.test(el.tagName));
  for (let i = 0; i < blocks.length; i++) {
    for (let j = i + 1; j < blocks.length; j++) {
      const a = blocks[i], b = blocks[j];
      if (a.contains(b) || b.contains(a)) continue;
      if (getComputedStyle(a).position === "fixed" || getComputedStyle(b).position === "fixed") continue;
      if (a.closest(".mobile-bar") || b.closest(".mobile-bar")) continue;
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const ix = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const iy = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (ix > 4 && iy > 4) out.overlap.push(`${label(a)}  X  ${label(b)} [${Math.round(ix)}x${Math.round(iy)}]`);
    }
  }
  return out;
};

const browser = await chromium.launch();
let total = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : w < 1200 ? 1024 : 900 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => sessionStorage.setItem("ps-intro", "1"));
  for (const p of pages) {
    const page = await ctx.newPage();
    await page.goto(base + p, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const r = await page.evaluate(audit);
    const n = r.offscreen.length + r.spill.length + r.overlap.length;
    total += n;
    if (n) {
      console.log(`\n== ${w}px ${p}`);
      for (const k of ["offscreen", "spill", "overlap"]) for (const m of r[k]) console.log(`  ${k}: ${m}`);
    }
    await page.close();
  }
  await ctx.close();
}
console.log(`\nissues: ${total}`);
await browser.close();
