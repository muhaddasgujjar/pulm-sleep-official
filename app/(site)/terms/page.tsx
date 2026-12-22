// TODO(practice): have the practice's counsel review these terms (in particular liability and governing law) before relying on them.
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PRACTICE } from "@/lib/site";

const description = "The terms for using pulmsleep.org, the website of Pulmonary & Sleep Associates of Mercer Bucks.";

export const metadata: Metadata = {
  title: "Terms of use",
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms of use", description, url: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms of use"
      title="Terms of using our website."
      intro="By using pulmsleep.org you agree to these terms. Please read them, especially the section on medical information."
      current="/terms"
    >
      <section>
        <h2>Medical information and emergencies</h2>
        <div className="legal-note">
          <p>
            <strong>If you have a medical emergency, call 911</strong> or go to the nearest emergency room. Do not use this website or email for urgent
            medical needs.
          </p>
        </div>
        <p>
          The content on this site is general information about our practice and the conditions we treat. It is not medical advice, diagnosis or
          treatment, and it is not a substitute for a visit with a qualified clinician. Using the site, or contacting us through it, does not create a
          doctor-patient relationship.
        </p>
      </section>

      <section>
        <h2>Appointment requests</h2>
        <p>
          Submitting the appointment request form does not book or confirm an appointment. Our office will contact you to schedule. If you do not hear
          from us, please call <a href={PRACTICE.phoneHref}>{PRACTICE.phone}</a>. Online booking through third-party services (Kareo, Tebra, Zocdoc)
          is subject to those services&rsquo; terms.
        </p>
      </section>

      <section>
        <h2>Using the site</h2>
        <p>You agree not to:</p>
        <ul>
          <li>submit false information or requests on behalf of someone else without their permission</li>
          <li>attempt to disrupt, overload or gain unauthorized access to the site or its systems</li>
          <li>use automated tools to submit forms or copy content in bulk</li>
        </ul>
      </section>

      <section>
        <h2>Accuracy</h2>
        <p>
          We work to keep information such as hours, locations, providers and services current, but it can change without notice. Please call the
          office to confirm details before your visit.
        </p>
      </section>

      <section>
        <h2>Links to other websites</h2>
        <p>
          Links to other websites (for example booking services, reviews, maps and social media) are provided for convenience. We do not control and
          are not responsible for their content, availability or practices.
        </p>
      </section>

      <section>
        <h2>Content ownership</h2>
        <p>
          The text, images, logo and design of this site belong to {PRACTICE.name} or are used with permission. You may view and print pages for
          personal use. Other use requires our written permission.
        </p>
      </section>

      <section>
        <h2>No warranty and limitation of liability</h2>
        <p>
          The site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent permitted by law, we are not liable for any damages
          arising from your use of, or inability to use, the website or its content. Nothing in these terms limits any rights you have that cannot be
          limited by law.
        </p>
      </section>

      <section>
        <h2>Changes and contact</h2>
        <p>We may update these terms. The date at the top shows the latest version, and continued use of the site means you accept it.</p>
        <p>
          Questions: call <a href={PRACTICE.phoneHref}>{PRACTICE.phone}</a> or email <a href={`mailto:${PRACTICE.email}`}>{PRACTICE.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
