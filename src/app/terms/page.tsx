import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/config";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "The terms that govern your use of Tracky, including subscriptions, billing through Apple, acceptable use, and your responsibilities.",
  path: "/terms",
});

const LAST_UPDATED = "June 20, 2026";

const sections: LegalSection[] = [
  {
    heading: "Acceptance of These Terms",
    body: (
      <p>
        By downloading, accessing, or using the Tracky application
        (&ldquo;Tracky,&rdquo; the &ldquo;App&rdquo;), you agree to be bound by
        these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree to these
        Terms, please do not use the App. These Terms form a binding agreement
        between you and {SITE.name}.
      </p>
    ),
  },
  {
    heading: "License to Use the App",
    body: (
      <p>
        Subject to these Terms, we grant you a personal, limited, non-exclusive,
        non-transferable, revocable license to download and use Tracky on Apple
        devices that you own or control, for your own personal, non-commercial
        use, in accordance with the Apple Media Services and App Store Terms of
        Service.
      </p>
    ),
  },
  {
    heading: "Subscriptions & Billing",
    body: (
      <>
        <p>
          Tracky is free to download and use with core features. Tracky Pro is an
          optional subscription that unlocks additional features such as advanced
          analytics and Future You forecasting.
        </p>
        <ul>
          <li>
            <strong>Auto-renewing subscriptions.</strong> Tracky Pro is offered as
            an auto-renewing subscription. Unless cancelled, your subscription
            automatically renews at the end of each billing period at the
            then-current price.
          </li>
          <li>
            <strong>Billing through Apple.</strong> All payments are processed by
            Apple through your App Store account. We do not collect or store your
            payment information.
          </li>
          <li>
            <strong>Free trials.</strong> If a free trial is offered, your
            subscription begins billing automatically when the trial ends unless
            you cancel at least 24 hours before the trial period concludes. Any
            unused portion of a free trial is forfeited if you purchase a
            subscription.
          </li>
          <li>
            <strong>Lifetime / one-time purchases.</strong> Where offered, a
            lifetime purchase grants access for the lifetime of the App under a
            single, non-recurring payment.
          </li>
          <li>
            <strong>Managing &amp; cancelling.</strong> You can manage or cancel
            your subscription anytime in iOS Settings → your name → Subscriptions.
            Cancellation takes effect at the end of the current billing period;
            access continues until then.
          </li>
          <li>
            <strong>Refunds.</strong> Purchases are handled by Apple, and refunds
            are subject to Apple&apos;s policies. We are generally unable to issue
            refunds directly; please contact Apple Support for billing inquiries.
          </li>
        </ul>
        <p>
          Prices and available plans may change. Any price change will apply only
          to future billing periods and, where required, with notice and your
          consent.
        </p>
      </>
    ),
  },
  {
    heading: "Acceptable Use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>
            Use the App for any unlawful purpose or in violation of these Terms.
          </li>
          <li>
            Reverse engineer, decompile, or attempt to extract the source code of
            the App, except where permitted by law.
          </li>
          <li>
            Interfere with, disrupt, or attempt to gain unauthorized access to the
            App or its related systems.
          </li>
          <li>
            Resell, redistribute, or sublicense the App or any subscription
            access.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: "Health & Wellness Disclaimer",
    body: (
      <p>
        Tracky is a habit-building and self-improvement tool. It is not a medical
        device and does not provide medical, psychological, or professional
        advice. Any health or fitness information, including data from Apple
        Health, is for informational purposes only. Always consult a qualified
        professional before making decisions about your health.
      </p>
    ),
  },
  {
    heading: "Intellectual Property",
    body: (
      <p>
        The App, including its design, text, graphics, the Tracky companion and
        its growth stages, and all related content, is owned by {SITE.name} and is
        protected by intellectual property laws. These Terms do not grant you any
        right to use our trademarks, logos, or branding without our prior written
        permission. Content you create within the App remains yours.
      </p>
    ),
  },
  {
    heading: "Disclaimer of Warranties",
    body: (
      <p>
        The App is provided on an &ldquo;as is&rdquo; and &ldquo;as
        available&rdquo; basis, without warranties of any kind, whether express or
        implied, including but not limited to warranties of merchantability,
        fitness for a particular purpose, and non-infringement. We do not warrant
        that the App will be uninterrupted, error-free, or that any results or
        projections it provides will be achieved.
      </p>
    ),
  },
  {
    heading: "Limitation of Liability",
    body: (
      <p>
        To the maximum extent permitted by law, {SITE.name} shall not be liable
        for any indirect, incidental, special, consequential, or punitive damages,
        or any loss of data, profits, or goodwill, arising out of or related to
        your use of (or inability to use) the App. Our total liability for any
        claim relating to the App shall not exceed the amount you paid for the App
        in the twelve months preceding the claim.
      </p>
    ),
  },
  {
    heading: "Termination",
    body: (
      <p>
        We may suspend or terminate your access to the App if you violate these
        Terms. You may stop using the App at any time by deleting it from your
        device. Provisions that by their nature should survive termination
        (including ownership, disclaimers, and limitations of liability) will
        survive.
      </p>
    ),
  },
  {
    heading: "Apple-Specific Terms",
    body: (
      <p>
        These Terms are between you and {SITE.name} only, not with Apple. Apple is
        not responsible for the App or its content. In the event of any failure of
        the App to conform to any applicable warranty, you may notify Apple, and
        Apple may refund the purchase price (if any); to the maximum extent
        permitted by law, Apple has no other warranty obligation with respect to
        the App. Apple and its subsidiaries are third-party beneficiaries of these
        Terms and may enforce them against you.
      </p>
    ),
  },
  {
    heading: "Governing Law",
    body: (
      <p>
        These Terms are governed by and construed in accordance with applicable
        law, without regard to conflict-of-laws principles. Any disputes will be
        resolved in the courts of competent jurisdiction, except where mandatory
        consumer-protection laws provide otherwise.
      </p>
    ),
  },
  {
    heading: "Changes to These Terms",
    body: (
      <p>
        We may update these Terms from time to time. When we do, we will revise the
        &ldquo;Last updated&rdquo; date above. Your continued use of the App after
        changes take effect constitutes your acceptance of the revised Terms.
      </p>
    ),
  },
  {
    heading: "Contact Us",
    body: (
      <p>
        Questions about these Terms? Contact us at{" "}
        <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      lastUpdated={LAST_UPDATED}
      intro={
        <p>
          Welcome to Tracky. These Terms of Service govern your use of the Tracky
          application for iOS. Please read them carefully — by using Tracky, you
          agree to these Terms.
        </p>
      }
      sections={sections}
    />
  );
}
