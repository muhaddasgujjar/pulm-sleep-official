import Link from "next/link";

export const LEGAL_UPDATED = "December 22, 2026";

export const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/cookie-policy", label: "Cookie policy" },
  { href: "/terms", label: "Terms of use" },
  { href: "/accessibility", label: "Accessibility" },
] as const;

/**
 * Shared shell for the policy pages (privacy, cookies, terms, accessibility): page hero, a readable
 * glass card for the text, and links to the other policies at the end.
 */
export function LegalPage({
  eyebrow,
  title,
  intro,
  current,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  current: (typeof LEGAL_LINKS)[number]["href"];
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="fr in page-hero legal-hero" style={{ position: "relative", marginTop: "40px", borderRadius: "48px", padding: "58px 64px", boxSizing: "border-box" }}>
        <p className="eb tp" style={{ "--d": ".3s" }}>{eyebrow}</p>
        <h1 className="h1" style={{ marginTop: "14px", maxWidth: "880px" }}>{title}</h1>
        <p className="bd tp" style={{ "--d": ".6s", marginTop: "18px", maxWidth: "720px", fontSize: "20px" }}>{intro}</p>
        <p className="legal-updated tp" style={{ "--d": ".8s" }}>Last updated: {LEGAL_UPDATED}</p>
      </section>

      <article className="fr in legal" style={{ animationDelay: ".3s" }}>
        {children}

        <nav className="legal-more" aria-label="Other policies">
          <p className="eb">Other policies</p>
          <ul>
            {LEGAL_LINKS.filter((l) => l.href !== current).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="lk">
                  {l.label} <span className="ar">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </>
  );
}
