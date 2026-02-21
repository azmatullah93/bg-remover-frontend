import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About Rmbg. AI-powered background removal for everyone.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold">About</h1>

      <div className="mt-8 space-y-8 text-neutral-400">
        <section>
          <h2 className="text-lg font-medium text-neutral-200">Purpose</h2>
          <p className="mt-2">
            Rmbg is a free, privacy-focused background removal tool. Our mission
            is to make professional-quality image editing accessible to everyone
            without signup, subscriptions, or compromising privacy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">
            Privacy-first processing
          </h2>
          <p className="mt-2">
            We process images in memory only. Nothing is written to disk or
            retained. As soon as the background-removed image is sent to you, the
            original and result are discarded. We believe you should not have to
            trust us with your data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">Technology</h2>
          <p className="mt-2">
            Rmbg uses AI models for background removal. The technology identifies
            foreground subjects and produces a transparent PNG. No signup or
            account is required.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-medium text-neutral-200">Mission</h2>
          <p className="mt-2">
            We aim to provide a simple, fast, and trustworthy tool for removing
            image backgrounds—free of charge and with respect for your privacy.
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
