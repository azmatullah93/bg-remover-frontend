import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Rmbg terms of service. Usage terms for the background removal service.",
};

export default function TermsOfServicePage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold">Terms of Service</h1>
      <p className="mt-4 text-sm text-neutral-500">
        Last updated: {new Date().toLocaleDateString("en-US")}
      </p>

      <div className="mt-8 space-y-6 text-neutral-400">
        <section>
          <h2 className="text-lg font-medium text-neutral-200">Use of service</h2>
          <p className="mt-2">
            By using Rmbg, you agree to use the service only for lawful
            purposes. We reserve the right to limit or terminate access for
            abuse.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Acceptable use policy
          </h2>
          <p className="mt-2">
            You must not upload content that is illegal, infringes copyright or
            other intellectual property rights, contains harmful or abusive
            material, or that you do not have permission to use. We may refuse
            to process or remove any content that violates these terms or
            applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Data and processing
          </h2>
          <p className="mt-2">
            Images are processed temporarily and are not stored. See our Privacy
            Policy for details. We do not claim ownership of your uploaded
            content.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">Contact</h2>
          <p className="mt-2">
            For questions, contact us at{" "}
            <a
              href={`mailto:${LEGAL_EMAIL}`}
              className="text-neutral-300 underline hover:text-white"
            >
              {LEGAL_EMAIL}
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
