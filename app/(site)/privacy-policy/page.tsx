// TODO(practice): have the practice (or its counsel / privacy officer) review this text before relying on it.
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PRACTICE } from "@/lib/site";

const description = "How Pulmonary & Sleep Associates of Mercer Bucks handles information you share through pulmsleep.org.";

export const metadata: Metadata = {
  title: "Privacy policy",
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title: "Privacy policy", description, url: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Privacy policy"
      title="Your privacy on our website."
      intro="This policy explains what information pulmsleep.org collects, how we use it, and the choices you have."
      current="/privacy-policy"
    >
      <section>
        <h2>Who we are</h2>
        <p>
          This website is operated by {PRACTICE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), with offices in Hamilton, NJ and Yardley, PA. This policy
          covers pulmsleep.org only.
        </p>
        <div className="legal-note">
          <p>
            <strong>Your medical records are covered separately.</strong> Health information created when you are our patient is protected under
            HIPAA and described in our Notice of Privacy Practices, which you can request from our office at{" "}
            <a href={PRACTICE.phoneHref}>{PRACTICE.phone}</a>.
          </p>
        </div>
      </section>

      <section>
        <h2>Information you give us</h2>
        <p>When you use the appointment request form, we ask for:</p>
        <ul>
          <li>your name, email address and phone number</li>
          <li>the doctor, visit type and office you prefer, and a preferred time</li>
          <li>an optional short message</li>
        </ul>
        <p>
          Please do not include detailed medical information in the form. We use only what is needed to contact you and schedule your visit. If you
          call or email us, we use what you share to respond to you.
        </p>
      </section>

      <section>
        <h2>Information collected automatically</h2>
        <p>
          Our website host keeps standard server logs, such as your IP address, browser type, the pages requested and the time of the request. These
          logs are used to keep the site secure and working, and are not used to build a profile of you.
        </p>
        <p>
          We do not use advertising or analytics trackers, and we do not set cookies. See our <a href="/cookie-policy">cookie policy</a> for details.
        </p>
      </section>

      <section>
        <h2>How we use information</h2>
        <ul>
          <li>to respond to your appointment request and contact you about it</li>
          <li>to answer questions you send us</li>
          <li>to keep the website secure and prevent misuse (for example, spam submissions)</li>
          <li>to meet our legal obligations</li>
        </ul>
        <p>
          <strong>We do not sell your information</strong>, and we do not share it for advertising.
        </p>
      </section>

      <section>
        <h2>Who we share it with</h2>
        <p>
          We share information only with service providers that help us run the website and handle appointment requests (such as our website host and
          the system that delivers requests to our office), and only for those purposes. We may also disclose information when the law requires it.
        </p>
      </section>

      <section>
        <h2>Other websites</h2>
        <p>
          Our site links to services we do not control, including online booking (Kareo, Tebra, Zocdoc), patient reviews, maps, Facebook and
          Instagram. When you follow those links, that service&rsquo;s own privacy policy applies.
        </p>
      </section>

      <section>
        <h2>How long we keep it and how we protect it</h2>
        <p>
          We keep appointment requests only as long as needed to handle them and to meet record-keeping requirements. The site is served over an
          encrypted (HTTPS) connection, and access to submitted requests is limited to staff who need it. No method of transmission over the internet
          is completely secure, so please call us for anything sensitive.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can ask us what information you submitted through this website, ask us to correct it, or ask us to delete it where we are not required
          to keep it. Contact us using the details below.
        </p>
        <p>This website is not directed to children under 13, and we do not knowingly collect their information through it.</p>
      </section>

      <section>
        <h2>Changes and contact</h2>
        <p>If we change this policy, we will update the date at the top of this page.</p>
        <p>
          Questions: call <a href={PRACTICE.phoneHref}>{PRACTICE.phone}</a> or email <a href={`mailto:${PRACTICE.email}`}>{PRACTICE.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
