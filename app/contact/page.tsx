import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rmbg. Get in touch for support or inquiries.",
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold">Contact</h1>

      <div className="mt-8 space-y-6 text-neutral-400">
        <p>
          For support, feedback, or inquiries, reach us at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-neutral-300 underline hover:text-white"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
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
