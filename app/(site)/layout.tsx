import { Footer } from "@/components/Footer";
import { AnnouncementBanner, MobileActionBar, Nav } from "@/components/Nav";
import { SiteDecor } from "@/components/SiteDecor";

/**
 * Shell for every inner page. On desktop the 1440px canvas is zoomed to the viewport exactly like the
 * design (zoom = min(1, vw / 1440)); below 1200px responsive.css switches to fluid layouts.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="top"
      className="inner page-root"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "clip",
        background: "radial-gradient(60% 30% at 50% 10%,#d4edf8 0%,#aad6ee 60%,#8ec6e6 100%)",
      }}
    >
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteDecor />
      <AnnouncementBanner />
      <Nav />
      <main id="main" className="wrap" style={{ position: "relative", width: "1318px", margin: "0 auto" }}>
        {children}
      </main>
      <div style={{ flex: 1 }} />
      <Footer />
      <MobileActionBar />
    </div>
  );
}
