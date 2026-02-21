import type { Metadata } from "next";
import Link from "next/link";
import { PRIVACY_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Rmbg privacy policy. We do not store your images. Temporary processing only.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold">Privacy Policy</h1>
      <p className="mt-4 text-sm text-neutral-500">
        Last updated: {new Date().toLocaleDateString("en-US")}
      </p>

      <div className="mt-8 space-y-6 text-neutral-400">
        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Image handling and data retention
          </h2>
          <p className="mt-2">
            We do <strong>not</strong> store uploaded images. Images exist only
            in memory during processing and are deleted immediately after the
            background removal result is sent. No permanent storage of your
            photos occurs. We retain no copies of your images.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Cookies and local storage
          </h2>
          <p className="mt-2">
            We use cookies and local storage to remember your preferences (e.g.
            cookie consent) and to support advertising and analytics. You can
            manage or delete cookies via your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Third-party advertising (Google AdSense)
          </h2>
          <p className="mt-2">
            We use Google AdSense to display advertisements. Google and its
            partners may use cookies and similar technologies to show
            personalized ads based on your browsing activity. These services
            have their own privacy policies. To opt out of personalized ads, you
            may visit{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 underline hover:text-white"
            >
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Analytics and ads
          </h2>
          <p className="mt-2">
            We may use analytics and advertising services (e.g. Google Analytics,
            Google AdSense) that collect anonymized usage data and show ads.
            You can opt out via browser extensions or your ad settings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Age eligibility
          </h2>
          <p className="mt-2">
            Our service is intended for users aged 13 and older. If you are
            under 13, please do not use this service without parental consent.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">Contact</h2>
          <p className="mt-2">
            For privacy-related questions, contact us at{" "}
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="text-neutral-300 underline hover:text-white"
            >
              {PRIVACY_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>

      <Link
        href="/"
        className="mt-12 inline-block text-sm text-neutral-500 hover:text-neutral-300"
      >
        ← Back to home
      </Link>
    </article>
  );
}
