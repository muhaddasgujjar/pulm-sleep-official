# Claude Code prompt: build the PulmSleep website from the approved design

Paste everything below the line into Claude Code, started in an empty project folder.
Put the `design-reference/` folder from this package in that folder first.

---

You are building the production website for **Pulmonary & Sleep Associates of Mercer Bucks** (pulmsleep.org), a two-office pulmonary and sleep medicine practice (Hamilton, NJ and Yardley, PA).

The design is already approved. It is in `./design-reference/`. Your job is to reproduce it faithfully as a real Next.js app, then add the backend. Do not redesign anything.

## 0. Read the design first

Before writing code:

1. Open every file in `design-reference/*.html` (Main, Services, Doctors, Approach, Locations, Book, Therapy). Each is a standalone static HTML file. They contain the exact CSS, SVG, copy, keyframes and structure to port. Open them in a browser to see the animations.
2. Look at `design-reference/screenshots/*.jpg` for the target look of each page.
3. Images are in `design-reference/assets/`: `lungs.png` (hero glass lungs), `logo.png`, `doc_hafeez.jpg`, `doc_malik.jpg`, `office_hamilton.jpg`, `office_yardley.jpg`, `xray_lungs.jpg`, `xray_skeleton.jpg`.
4. Treat the HTML as the source of truth for pixel values, gradients, SVG paths and animation timing. Port them into components and CSS modules. Do not retype them from memory.

## 1. Stack

- Next.js (App Router) + TypeScript, strict mode
- Tailwind CSS for layout, plus CSS modules or a global stylesheet for the glass effects and keyframes, which are easier to port as plain CSS
- Framer Motion only where CSS cannot do it (page transitions, form states). Prefer CSS keyframes and CSS scroll-driven animation, as the design does
- Three.js is optional. The design's lungs are an image with SVG and CSS particles on top. Do not replace them with a 3D model unless I ask
- Backend: FastAPI + PostgreSQL in `/api` (see section 6)
- `next/image` for all photos, `next/font` for the font (Inter Tight, weights 300 to 600)
- Deploy target: Vercel for the frontend, any container host for the API

## 2. Design system (extract from the reference, do not invent)

- **Look:** light-blue liquid glassmorphism. Sky gradient backgrounds, translucent white glass panels with `backdrop-filter: blur`, thin white borders, soft blue shadows, a diagonal light sheen that sweeps across glass on hover.
- **Colors** (used throughout the reference): `#7FC3F0`, `#5CC8FF`, `#9FDCFF`, `#E6F6FF`, `#DCECF9`, `#2F80D0`, `#2A6FC0`, `#2468B8`, `#1B5FA6`, `#1B4F9A`, `#1747B8`, `#2A5D8F`, `#0D3558` (dark text), `#FFFFFF`. Put them in CSS variables and the Tailwind theme. Check the reference for any I missed.
- **Font:** Inter Tight, 300 to 600.
- **Motion rules:**
  - Headlines split into words that pop in with a staggered delay (`.w` with `--i`).
  - Cards and panels fade and rise on entrance. Use `animation-fill-mode: backwards` so hover transforms still work afterwards.
  - Every card has a hover lift and a glass sheen sweep.
  - Glass illustrations in SVG: draw-on strokes, twinkling stars, floating bubbles, particles moving along paths.
  - Respect `prefers-reduced-motion`: disable all of the above and show the final state.
- Reuse the same primitives across pages. Build `GlassCard`, `GlassButton`, `PopHeading`, `Reveal`, `SheenOnHover`, `Nav`, `Footer`, `FdaBanner`, `CtaBand` once.

## 3. Pages and routes

| Route | Reference file | Notes |
|---|---|---|
| `/` | `Main.html` | Full-viewport hero. Glass lungs image with animated blue and white cells. The whole 1440x1112 stage scales to fit the viewport (min of width and height ratios, capped at 1.5), centred, with the sky background full-bleed. The doctor slider uses the real doctor photos. Do not add a dark "PulmSleep" tab at bottom-left. |
| `/services` | `Services.html` | Six service cards, each with its own glass illustration (lungs, moon, etc.). Conditions lists, telemedicine band, CTA band. |
| `/doctors` | `Doctors.html` | Two doctor cards with photos, credentials, review and booking links. |
| `/approach` | `Approach.html` | 4 numbered steps and 4 "why us" cards. |
| `/locations` | `Locations.html` | Isometric 3D-style SVG map (river, bridge, roads, cars, two office pins), office photos, hours, contact. |
| `/book` | `Book.html` | Appointment **request** form (see section 5). |
| `/therapy` | `Therapy.html` | FDA-approved therapy page with the scroll-driven X-ray story (see section 4). |

Shared on every page: the top announcement banner ("FDA-approved therapy for weight loss in sleep apnea patients", links to `/therapy`), the nav, the CTA band, and the animated footer. Keep the footer copy exactly as in the reference.

## 4. The Therapy page scroll story (the hardest part)

Reproduce `Therapy.html` exactly:

- A tall `section.story` with a CSS `view-timeline`, and a sticky stage inside it.
- Scroll-driven keyframes (`animation-timeline`, `animation-range: contain 0% contain 100%`) drive: air flowing into the lungs, the lungs image zooming in and rotating slightly, side text cards appearing and leaving, a progress bar, and the final "Book an appointment" card.
- **The mouse wheel must scroll the page, never an inner scroll box.** Use page scroll plus sticky, not `overflow: auto` on the stage.
- Do not use `overflow: hidden` on any ancestor of the sticky element. Use `overflow: clip`.
- Wrap the lungs image in an isolated wrapper with `mix-blend-mode: screen`, and put the dark gradient on the sticky stage itself, so no black rectangle shows.
- Include a fallback for browsers without scroll-driven animations: a time-based loop (about 20s) under `@supports not (animation-timeline: scroll())`.
- Only the lungs image is used in the story. The skeleton X-ray was removed on purpose. Do not put it back.
- End of the story: "Book an appointment" goes to `/book`, and there is a tap-to-call link.

## 5. Booking form: honest, never fake confirmation

This is a medical practice website. The form sends a **request**, not a booking.

- Fields: full name*, email*, phone*, doctor, appointment type*, location, preferred date and time (a preference only), message (max 1000 chars, with a warning not to include sensitive medical details). Copy and option lists are in `Book.html`.
- On submit, POST to the API. On success show: "Request received. Our office will contact you to schedule." Never say "confirmed" or "booked", and never show availability.
- Keep the visible note that it is not a confirmed appointment, and that urgent issues should call 911.
- Keep the external booking links exactly as in the reference (Kareo for Dr. Hafeez, Tebra for Dr. Malik, Zocdoc, patient reviews, billing portal `pay.balancecollect.com/m/pandsa`).
- Do not store or log medical details beyond the message field. Do not add any marketing trackers.

## 6. Backend (FastAPI + PostgreSQL)

- `POST /api/appointment-requests`: validate with Pydantic. Rules: required fields, email format, phone format, message max 1000 characters, honeypot field, per-IP rate limit (for example 5 per hour).
- Store the request in Postgres (`appointment_requests`: id, created_at, name, email, phone, doctor, type, location, preferred_time, message, status default `new`, ip_hash). Hash the IP. Do not store the raw IP.
- Email the office on each new request through Resend, to `info@pulmsleep.org`. Send a short acknowledgement to the patient that says the request was received and is **not** a confirmed appointment. Keep sensitive details out of the email.
- `GET /api/health`.
- Security: strict CORS to the site origin only, security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy), parameterised queries only, secrets in env vars, `.env.example` committed, no secrets in the repo.
- Add a minimal password-protected admin route to list and mark requests. Keep it simple and off by default behind an env flag.

## 7. Real data (use exactly, never invent)

- Practice: Pulmonary & Sleep Associates of Mercer Bucks
- Hamilton office: 2113 Klockner Rd, Hamilton, NJ 08690
- Yardley office: 301 Oxford Valley Rd, Suite 104B, Yardley, PA 19067
- Phone 609-710-5526 (`tel:+16097105526`), Fax 609-503-4194, email info@pulmsleep.org
- Billing 844-705-3309 (`tel:+18447053309`), pay a bill: pay.balancecollect.com/m/pandsa
- Hours: Monday to Friday, 9:00 AM to 4:00 PM
- Doctors: Dr. Fareeha Hafeez (Internal Medicine, Pulmonary Medicine, Sleep Medicine) and Dr. Nasir Malik (Pulmonary Diseases, Internal Medicine). Credentials are in `Doctors.html`.
- Directions links use Google Maps search URLs per office, as in `Locations.html`.
- I assumed the doctor photo assignment (the woman is Dr. Hafeez, the man is Dr. Malik). Make the photo mapping a single config value so it is easy to swap.
- All copy about the FDA-approved therapy is generic wording. Keep it as in the reference. Do not add drug names, dosing, efficacy numbers or claims. Put a `TODO(practice): confirm therapy copy` comment where it is used.

## 8. SEO, accessibility, performance

- Per-page `metadata` (title, description, Open Graph). `LocalBusiness` / `MedicalClinic` JSON-LD with both locations, hours and phone. Physician JSON-LD for both doctors. `sitemap.xml` and `robots.txt`.
- Semantic HTML, one `h1` per page, visible focus states, labels on every input, contrast checked on glass backgrounds, full keyboard navigation, `aria-hidden` on decorative SVG.
- Images through `next/image` with sizes and alt text. Lazy-load below the fold. Keep `backdrop-filter` layers few on mobile.
- Target Lighthouse 90+ on performance, accessibility, best practices and SEO.

## 9. Responsiveness

- The reference pages are designed at 1440px wide. In the preview, inner pages just scale down. In production, do **better**: build real responsive layouts.
  - Desktop (1200px+): as designed.
  - Tablet (768 to 1199px): two columns collapse, keep the glass look.
  - Mobile (below 768px): stacked sections, a hamburger menu that opens a glass sheet, a sticky "Call" and "Book" bar, the Therapy story simplified (cards stack under a smaller lungs image, scroll animation reduced).
- The Home hero must fit the viewport at any size without scrolling on desktop and tablet landscape.

## 10. How to work

1. Start with a plan: file tree, component list, and which reference file maps to which route. Show it to me before writing code.
2. Build in this order: tokens and shared components, Nav/Footer/Banner, Home, Services, Doctors, Approach, Locations, Book plus the API, Therapy, then SEO and a11y.
3. After each page, run it and compare it with `design-reference/screenshots/<Page>.jpg` at 1440px. Fix differences before moving on.
4. Add the commands I need to `README.md` (install, dev, build, env vars, database migration, deploy).
5. Add tests for the API validation and rate limit, and one Playwright smoke test per page (loads, no console errors, key CTA works).
6. Commit in small steps with clear messages.

## 11. Do not

- Do not invent doctors, reviews, testimonials, prices, insurance lists, statistics or availability.
- Do not claim an appointment is booked or confirmed anywhere.
- Do not add tracking or analytics without asking.
- Do not change the visual design, colors, copy or animation feel. Ask first if something cannot be ported as designed.
- Do not put the skeleton X-ray back on the Therapy page, and do not add the dark "PulmSleep" tab on Home.

When the plan is ready, show it and wait for my approval before starting.
