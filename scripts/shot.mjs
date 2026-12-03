import { chromium } from "@playwright/test";
const [,, base, outDir, w = "1440", h = "1112", ...pages] = process.argv;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, reducedMotion: "reduce" });
for (const p of pages) {
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto(base + p, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const name = (p === "/" ? "home" : p.slice(1)) + `-${w}`;
  await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
  console.log(name, errs.length ? "ERRORS: " + errs.join(" | ").slice(0, 600) : "ok");
  await page.close();
}
await browser.close();
