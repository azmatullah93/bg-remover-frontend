import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FAQSection } from "@/components/FAQSection";
import { faqContent } from "@/lib/standaloneContent";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: faqContent.title,
  description: faqContent.description,
  alternates: { canonical: `${appUrl}/faq` },
  openGraph: {
    type: "website",
    url: `${appUrl}/faq`,
    title: faqContent.title,
    description: faqContent.description,
  },
  twitter: {
    card: "summary_large_image",
    title: faqContent.title,
    description: faqContent.description,
  },
};

export default function FAQPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <Breadcrumb slug="faq" heading={faqContent.heading} />
      <header className="mb-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {faqContent.heading}
        </h1>
        <p className="mt-4 text-lg text-neutral-500">{faqContent.intro}</p>
      </header>

      <FAQSection items={[...faqContent.items]} id="faq" />

      <div className="mt-16 border-t border-neutral-800 pt-16">
        <Link
          href="/"
          className="inline-block text-sm text-neutral-500 hover:text-neutral-300"
        >
          ← Back to home
        </Link>
      </div>
    </article>
  );
}
