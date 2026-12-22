// TODO(practice): update this page if analytics, chat, embedded maps or any other third-party script is added to the site.
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PRACTICE } from "@/lib/site";

const description = "pulmsleep.org does not use cookies or tracking. Here is exactly what the site stores and what it does not.";

export const metadata: Metadata = {
  title: "Cookie policy",
  description,
  alternates: { canonical: "/cookie-policy" },
  openGraph: { title: "Cookie policy", description, url: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Cookie policy"
      title="No cookies. No tracking."
      intro="Our website works without cookies, so there is nothing to accept or turn off."
      current="/cookie-policy"
    >
      <section>
        <h2>What cookies are</h2>
        <p>
          Cookies are small files a website saves in your browser, often used to remember you or to follow you across sites for advertising.
          Similar technologies include local storage and tracking pixels.
        </p>
      </section>

      <section>
        <h2>What pulmsleep.org uses</h2>
        <div className="legal-note">
          <p>
            <strong>pulmsleep.org does not set any cookies</strong> and does not use analytics, advertising or social-media tracking scripts.
          </p>
        </div>
        <table className="legal-table">
          <thead>
            <tr>
              <th scope="col">Technology</th>
              <th scope="col">Used?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cookies (first- or third-party)</td>
              <td>No</td>
            </tr>
            <tr>
              <td>Analytics (e.g. Google Analytics)</td>
              <td>No</td>
            </tr>
            <tr>
              <td>Advertising or social-media pixels</td>
              <td>No</td>
            </tr>
            <tr>
              <td>Fonts from third-party servers</td>
              <td>No. Fonts are served from our own site.</td>
            </tr>
            <tr>
              <td>Browser storage</td>
              <td>No data is saved. The page only reads your device&rsquo;s &ldquo;reduce motion&rdquo; setting to decide whether to play animations.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Other websites</h2>
        <p>
          Some links take you to other services, such as online booking (Kareo, Tebra, Zocdoc), reviews, maps, Facebook and Instagram. Those sites may
          set their own cookies once you are there, under their own policies.
        </p>
      </section>

      <section>
        <h2>Managing cookies</h2>
        <p>
          You can block or delete cookies in your browser settings at any time. Because our site does not rely on cookies, it will work the same either
          way.
        </p>
      </section>

      <section>
        <h2>Questions</h2>
        <p>
          Call <a href={PRACTICE.phoneHref}>{PRACTICE.phone}</a> or email <a href={`mailto:${PRACTICE.email}`}>{PRACTICE.email}</a>. If we ever add
          cookies, we will update this page first.
        </p>
      </section>
    </LegalPage>
  );
}
