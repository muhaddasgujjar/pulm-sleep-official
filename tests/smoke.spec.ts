import { expect, test, type Page } from "@playwright/test";

const pages: { path: string; h1: RegExp; cta: { name: RegExp; href: string } }[] = [
  { path: "/", h1: /Lung\s*health\s*overview/, cta: { name: /Book Appointment/, href: "/book" } },
  { path: "/services", h1: /Pulmonary and sleep services/, cta: { name: /Learn about this therapy/, href: "/therapy" } },
  { path: "/doctors", h1: /Board-certified/, cta: { name: /Request appointment/, href: "/book" } },
  { path: "/approach", h1: /Integrated care/, cta: { name: /Find a location/, href: "/locations" } },
  { path: "/locations", h1: /Two offices, one team/, cta: { name: /Request visit/, href: "/book" } },
  { path: "/book", h1: /Request an appointment/, cta: { name: /Learn more/, href: "/therapy" } },
  { path: "/therapy", h1: /FDA-approved therapy/, cta: { name: /Book an appointment/, href: "/book" } },
];

// The opening name reveal plays once per session; most tests start after it, as a returning visitor would.
test.beforeEach(async ({ page }, info) => {
  if (!info.title.startsWith("intro")) await page.addInitScript(() => sessionStorage.setItem("ps-intro", "1"));
});

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

for (const p of pages) {
  test(`${p.path} loads, has one h1, no console errors, key CTA works`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(p.path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(p.h1);
    const cta = page.locator("main").getByRole("link", { name: p.cta.name }).first();
    await cta.scrollIntoViewIfNeeded();
    await cta.click();
    await expect(page).toHaveURL(new RegExp(`${p.cta.href}$`));
    expect(errors).toEqual([]);
  });
}

test("booking form validates and never claims a confirmed booking", async ({ page }) => {
  await page.goto("/book");
  await page.getByRole("button", { name: /Send appointment request/ }).click();
  await expect(page.getByText("Please enter your full name.")).toBeVisible();

  await page.getByLabel("Full name *").fill("Test Patient");
  await page.getByLabel("Email *").fill("patient@example.com");
  await page.getByLabel("Phone *").fill("609-555-0100");
  await page.getByLabel("Appointment type *").selectOption("Sleep consultation");
  await page.route("**/api/appointment-requests", (r) => r.fulfill({ status: 201, json: { ok: true } }));
  await page.getByRole("button", { name: /Send appointment request/ }).click();
  await expect(page.getByText("Request received. Our office will contact you to schedule.")).toBeVisible();
  // the success message itself must never claim a booking
  await expect(page.getByRole("status")).not.toContainText(/confirmed|booked/i);
});

test("mobile menu opens a glass sheet with all links", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/services");
  await page.getByRole("button", { name: "Open menu" }).click();
  const sheet = page.locator("#mobile-menu");
  await expect(sheet).toBeVisible();
  await sheet.getByRole("link", { name: "Our Doctors" }).click();
  await expect(page).toHaveURL(/\/doctors$/);
});

test("intro reveals the practice name on every load, but not when moving between pages", async ({ page }) => {
  await page.goto("/");
  const intro = page.locator(".intro");
  await expect(intro).toBeVisible();
  await expect(intro).toContainText("Pulmonary & Sleep Associates");
  await expect(intro).toContainText("of Mercer Bucks");
  await expect(intro).toHaveCount(0, { timeout: 5000 });
  await page.getByRole("link", { name: /Book Appointment/ }).first().click();
  await expect(page).toHaveURL(/\/book$/);
  await expect(page.locator(".intro")).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".intro")).toBeVisible();
});

test("reviews show the five Google reviews once to screen readers, with links to Google and social profiles", async ({ page }) => {
  for (const path of ["/doctors", "/approach"]) {
    await page.goto(path);
    const reviews = page.locator("#reviews");
    await expect(reviews.locator('.rv-card:not([aria-hidden="true"])')).toHaveCount(5);
    await expect(reviews).toContainText("I put complete trust in Dr. Hafeez");
    await expect(reviews.getByRole("link", { name: /Read all reviews on Google/ })).toHaveAttribute("href", /placeid=/);
  }
  await expect(page.getByRole("link", { name: "Follow PulmSleep on Facebook" })).toHaveAttribute("href", /facebook\.com/);
  await expect(page.getByRole("link", { name: "Follow PulmSleep on Instagram (@pulmsleep)" })).toHaveAttribute("href", /instagram\.com\/pulmsleep/);
});
