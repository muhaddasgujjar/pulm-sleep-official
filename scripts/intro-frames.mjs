// Captures frames of the opening name reveal, for visual review.
import { chromium } from "@playwright/test";
const [,, url, out, w = "1440", h = "900"] = process.argv;
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: +w, height: +h } })).newPage();
const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
const t0 = Date.now();
await p.goto(url, { waitUntil: "commit" });
for (const t of [300, 900, 1600, 2300, 2700, 3400]) {
  const wait = t - (Date.now() - t0);
  if (wait > 0) await p.waitForTimeout(wait);
  await p.screenshot({ path: `${out}/intro-${w}-${t}.png` });
}
console.log("errors:", errs.length ? errs : "none");
await b.close();
