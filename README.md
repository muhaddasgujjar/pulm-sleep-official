# PulmSleep website

Production site for **Pulmonary & Sleep Associates of Mercer Bucks** (pulmsleep.org), built in Next.js
(App Router, TypeScript strict) from the approved design in `design-reference/`.

## Commands

```bash
npm install                 # install
npm run dev                 # dev server on http://localhost:3000
npm run build               # production build (all pages are static)
npm run start               # serve the production build
npm run lint                # type-check
npm run test:install        # one-time: download Chromium for Playwright
npm test                    # Playwright smoke tests (builds must exist: run npm run build first)
```

## Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and JSON-LD. Default `https://pulmsleep.org`. |
| `APPOINTMENT_API_URL` | Base URL of the FastAPI service that stores requests and emails the office. **Until it is set, the form tells patients to call instead of claiming the request was received.** |
| `APPOINTMENT_API_KEY` | Optional shared secret, sent as `X-Internal-Key` from the Next.js server to the API. |

## How the design was ported

- The CSS from the reference was copied verbatim into `app/styles/inner.css` (shared by all inner pages)
  and `app/styles/home.css` (Main.html), scoped under `.inner` / `.home` because the two define classes
  with the same names but different values. Home keyframes are prefixed `h_`.
- Markup, SVG paths and animation classes were converted to JSX by `scripts/convert.mjs` (it writes to
  `scripts/out/` only, never over the app), then integrated into the pages by hand.
- Tailwind is loaded **without preflight**, because the design relies on browser defaults.
- Desktop (1200px and up) is exactly the design: the 1440px canvas zooms to the viewport like the
  reference. A tiny inline script in `app/layout.tsx` exposes the viewport size as `--vw` / `--vh`, so the
  zoom works in every browser and is applied before first paint.
- `app/styles/responsive.css` adds real tablet (768 to 1199px) and mobile (below 768px) layouts:
  hamburger glass sheet, sticky Call / Book bar, stacked Home hero, simplified Therapy story.
- `prefers-reduced-motion` turns all animation off and shows the final state.

## Where things live

| Path | What |
|---|---|
| `app/page.tsx` | Home (Main.html) |
| `app/(site)/layout.tsx` | Shared shell: background, banner, nav, footer, mobile bar |
| `app/(site)/{services,doctors,approach,locations,book,therapy}/page.tsx` | Inner pages |
| `components/` | `Nav` (banner, nav, mobile sheet, mobile bar), `Footer`, `CtaBand`, `BookForm`, `SiteDecor` |
| `lib/site.ts` | Practice data (phone, offices, hours, nav links) |
| `lib/images.ts` | Images, including the doctor photos: `doctorPortrait` (Our doctors page), `doctorThumb` (homepage), `doctorCard` (Therapy page) |
| `lib/appointment.ts` | Form option lists and validation (shared by the form and the API route) |
| `app/api/appointment-requests/route.ts` | Validates, then forwards to the FastAPI service |

## Booking form

It sends a **request**, never a booking. The only success message is "Request received. Our office will
contact you to schedule." Validation: required name, email, phone and type; email and phone formats;
message limited to 1000 characters; a hidden honeypot field.

## Therapy copy

`TODO(practice): confirm therapy copy`. All FDA-approved therapy wording is the generic text from the
design. Do not add drug names, dosing, efficacy numbers or claims.

## Deploy

Frontend: Vercel (zero config). Set the environment variables above in the Vercel project.
Security headers (HSTS, nosniff, Referrer-Policy, frame denial, Permissions-Policy) are set in
`next.config.ts`. No analytics or trackers are included.

Backend (FastAPI + PostgreSQL in `/api`): not built yet, see the next step in the project plan.
