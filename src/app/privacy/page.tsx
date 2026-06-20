import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/config";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Tracky collects, uses, and protects your information. Your habits, focus sessions, and progress are stored on your device — and we never sell your data.",
  path: "/privacy",
});

const LAST_UPDATED = "June 20, 2026";

const sections: LegalSection[] = [
  {
    heading: "Information We Collect",
    body: (
      <>
        <p>
          Tracky is designed to collect as little personal information as
          possible. The information involved falls into the following categories:
        </p>
        <ul>
          <li>
            <strong>Profile information.</strong> A display name and optional
            preferences you enter to personalize the app. This is stored on your
            device.
          </li>
          <li>
            <strong>Activity data.</strong> The promises, journeys, goals, focus
            sessions, reflections, and progress you create while using Tracky.
            This data is stored locally on your device using Apple&apos;s on-device
            data framework.
          </li>
          <li>
            <strong>Health &amp; fitness data (optional).</strong> If you choose
            to connect Apple Health, Tracky may read data such as steps, workouts,
            active energy, exercise minutes, and body measurements. This access is
            granted only with your explicit permission and can be revoked at any
            time in the iOS Settings or Health app. Tracky does not write to your
            Health data without your action.
          </li>
          <li>
            <strong>Subscription status.</strong> If you purchase Tracky Pro, your
            subscription and entitlement status are managed by Apple through
            StoreKit. We receive confirmation of an active entitlement but do not
            receive your payment card details.
          </li>
          <li>
            <strong>Diagnostic information.</strong> Apple may provide aggregated,
            anonymized crash and performance data through App Store Connect if you
            have enabled sharing in your device settings. This data is not tied to
            your identity.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: "How We Use Information",
    body: (
      <>
        <p>We use the information described above only to:</p>
        <ul>
          <li>Provide, operate, and maintain the Tracky app and its features.</li>
          <li>
            Calculate your momentum, identity, growth stages, and Future You
            projections from the commitments you keep.
          </li>
          <li>
            Surface optional Apple Health insights when you have connected Health.
          </li>
          <li>Process and restore subscriptions through Apple.</li>
          <li>Respond to your support requests and improve the app.</li>
        </ul>
        <p>
          We do <strong>not</strong> use your activity or health data for
          advertising, and we never sell it.
        </p>
      </>
    ),
  },
  {
    heading: "Where Your Data Is Stored",
    body: (
      <p>
        Your Tracky activity data is stored locally on your device. If you have
        enabled iCloud device backup, your data may be included in your encrypted
        Apple backup, which is governed by Apple&apos;s privacy practices. Because
        your data lives on your device, deleting the app removes that data from
        your iPhone.
      </p>
    ),
  },
  {
    heading: "Third-Party Services",
    body: (
      <>
        <p>
          Tracky relies on services provided by Apple as part of operating an iOS
          application:
        </p>
        <ul>
          <li>
            <strong>App Store &amp; StoreKit</strong> — for app distribution and
            subscription management.
          </li>
          <li>
            <strong>Apple Health (HealthKit)</strong> — only if you choose to
            connect it.
          </li>
          <li>
            <strong>iCloud</strong> — only if you use device backup.
          </li>
        </ul>
        <p>
          Your use of these services is also governed by Apple&apos;s privacy
          policy. Tracky does not integrate third-party advertising or analytics
          SDKs that track you across apps.
        </p>
      </>
    ),
  },
  {
    heading: "Data Sharing & Disclosure",
    body: (
      <p>
        We do not sell, rent, or trade your personal information. We may disclose
        information only if required to do so by law, or to protect the rights,
        property, or safety of Tracky, our users, or others. Any sharing
        required to operate the app (such as Apple processing your
        subscription) is limited to what is necessary for that purpose.
      </p>
    ),
  },
  {
    heading: "Your Rights & Choices",
    body: (
      <>
        <p>
          Depending on where you live, you may have rights under privacy laws such
          as the GDPR (European Union/EEA/UK) or the CCPA (California), including
          the right to access, correct, delete, or port your information, and to
          object to certain processing.
        </p>
        <p>
          Because most Tracky data is stored on your device, you can exercise many
          of these rights directly:
        </p>
        <ul>
          <li>
            <strong>Access &amp; edit</strong> your data within the app at any
            time.
          </li>
          <li>
            <strong>Revoke Apple Health access</strong> in the iOS Settings or
            Health app.
          </li>
          <li>
            <strong>Delete</strong> your data by deleting the app from your device.
          </li>
        </ul>
        <p>
          For any request or question about your rights, email us at{" "}
          <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> and we
          will respond within a reasonable timeframe.
        </p>
      </>
    ),
  },
  {
    heading: "Children's Privacy",
    body: (
      <p>
        Tracky is not directed to children under the age of 13 (or the minimum age
        required in your country), and we do not knowingly collect personal
        information from children. If you believe a child has provided us with
        information, please contact us so we can take appropriate action.
      </p>
    ),
  },
  {
    heading: "Data Retention",
    body: (
      <p>
        Your activity data is retained on your device for as long as you keep the
        app installed. Subscription records are retained by Apple according to
        their policies. When you delete the app, the associated on-device data is
        removed from your iPhone.
      </p>
    ),
  },
  {
    heading: "Security",
    body: (
      <p>
        We take reasonable measures to protect your information, including relying
        on Apple&apos;s on-device storage and platform security. However, no method
        of electronic storage is completely secure, and we cannot guarantee
        absolute security.
      </p>
    ),
  },
  {
    heading: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. When we do, we will
        revise the &ldquo;Last updated&rdquo; date at the top of this page.
        Significant changes may also be communicated within the app. Your continued
        use of Tracky after an update constitutes acceptance of the revised policy.
      </p>
    ),
  },
  {
    heading: "Contact Us",
    body: (
      <p>
        If you have any questions or concerns about this Privacy Policy or your
        data, please contact us at{" "}
        <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated={LAST_UPDATED}
      intro={
        <p>
          This Privacy Policy explains how {SITE.name} (&ldquo;Tracky,&rdquo;
          &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) handles
          information in connection with the Tracky mobile application for iOS. We
          built Tracky to keep your information private by default — your habits,
          focus sessions, and progress live on your device, and we never sell your
          data.
        </p>
      }
      sections={sections}
    />
  );
}
