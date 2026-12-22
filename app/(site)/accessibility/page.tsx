import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PRACTICE } from "@/lib/site";

const description = "Our commitment to making pulmsleep.org usable for everyone, and how to get help if something does not work for you.";

export const metadata: Metadata = {
  title: "Accessibility",
  description,
  alternates: { canonical: "/accessibility" },
  openGraph: { title: "Accessibility", description, url: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      eyebrow="Accessibility"
      title="A website everyone can use."
      intro="We want every patient to be able to find information and reach us easily, whatever device or assistive technology they use."
      current="/accessibility"
    >
      <section>
        <h2>Our goal</h2>
        <p>
          We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, level AA. We review the site as we update it and fix problems as we find
          them.
        </p>
      </section>

      <section>
        <h2>What we have done</h2>
        <ul>
          <li>a &ldquo;Skip to content&rdquo; link and a logical heading structure for screen readers</li>
          <li>every page, menu, form and pop-up can be used with a keyboard</li>
          <li>text descriptions for meaningful images</li>
          <li>animations turn off automatically when your device&rsquo;s &ldquo;reduce motion&rdquo; setting is on</li>
          <li>layouts that adapt to phones, tablets and larger screens, and to browser zoom</li>
          <li>clear form labels with error messages that explain what to fix</li>
          <li>phone numbers you can tap to call</li>
        </ul>
      </section>

      <section>
        <h2>Known limitations</h2>
        <p>
          Some linked services, such as online booking, reviews and social media, are run by other companies, and we cannot control their
          accessibility. If one of them does not work for you, call us and we will help directly.
        </p>
      </section>

      <section>
        <h2>Need help or found a problem?</h2>
        <div className="legal-note">
          <p>
            If any part of this website is hard to use, please tell us. We will help you get the information or appointment you need another way.
          </p>
        </div>
        <ul>
          <li>
            Phone: <a href={PRACTICE.phoneHref}>{PRACTICE.phone}</a> ({PRACTICE.hours})
          </li>
          <li>
            Email: <a href={`mailto:${PRACTICE.email}`}>{PRACTICE.email}</a>
          </li>
        </ul>
        <p>Please mention the page and what went wrong, and we will aim to respond within two business days.</p>
      </section>
    </LegalPage>
  );
}
