import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PRACTICE, SITE_URL, SOCIAL } from "@/lib/site";
import { IntroReveal } from "@/components/IntroReveal";
import "./globals.css";

// Inter Tight (variable, weights 300 to 600 used), self-hosted: no request to Google at runtime.
const interTight = localFont({
  src: [{ path: "./fonts/InterTight-latin.woff2", weight: "100 900", style: "normal" }],
  display: "swap",
  variable: "--font-inter-tight",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PulmSleep | Pulmonary & Sleep Associates of Mercer Bucks",
    template: "%s | PulmSleep",
  },
  description:
    "Expert pulmonary and sleep care from Dr. Fareeha Hafeez and Dr. Nasir Malik in Hamilton, NJ and Yardley, PA.",
  openGraph: {
    type: "website",
    siteName: "PulmSleep",
    locale: "en_US",
    images: [{ url: "/assets/lungs.png", width: 683, height: 659, alt: "Clear glass lungs" }],
  },
  icons: { icon: "/assets/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#aad6ee",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint: exposes the viewport size as unitless numbers (--vw, --vh) so CSS can
 * reproduce the design's "scale the 1440px canvas to fit" zoom in every browser, without a layout jump.
 * It also decides, before paint, whether the opening name reveal plays (once per session, never with
 * reduced motion).
 */
const viewportScript = `(function(){var d=document.documentElement;function s(){d.style.setProperty('--vw',String(window.innerWidth));d.style.setProperty('--vh',String(window.innerHeight))}s();window.addEventListener('resize',s,{passive:true});var skip=true;try{skip=window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('ps-intro')==='1'}catch(e){skip=false}d.setAttribute('data-intro',skip?'skip':'active')})();`;

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...PRACTICE.offices.map((o) => ({
      "@type": ["MedicalClinic", "LocalBusiness"],
      "@id": `${SITE_URL}/#${o.id}`,
      name: `${PRACTICE.name} (${o.name})`,
      url: SITE_URL,
      telephone: "+1-609-710-5526",
      faxNumber: "+1-609-503-4194",
      email: PRACTICE.email,
      sameAs: [SOCIAL.facebook, SOCIAL.instagram],
      image: `${SITE_URL}/assets/logo.png`,
      medicalSpecialty: ["Pulmonary", "SleepMedicine"],
      address: {
        "@type": "PostalAddress",
        streetAddress: o.street,
        addressLocality: o.city,
        addressRegion: o.region,
        postalCode: o.postal,
        addressCountry: "US",
      },
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: "09:00", closes: "16:00" }],
    })),
    {
      "@type": "Physician",
      name: "Dr. Fareeha Hafeez",
      medicalSpecialty: ["InternalMedicine", "Pulmonary", "SleepMedicine"],
      worksFor: { "@id": `${SITE_URL}/#hamilton` },
      url: `${SITE_URL}/doctors`,
    },
    {
      "@type": "Physician",
      name: "Dr. Nasir Malik",
      medicalSpecialty: ["Pulmonary", "InternalMedicine"],
      worksFor: { "@id": `${SITE_URL}/#hamilton` },
      url: `${SITE_URL}/doctors`,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: viewportScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <IntroReveal />
        {children}
      </body>
    </html>
  );
}
