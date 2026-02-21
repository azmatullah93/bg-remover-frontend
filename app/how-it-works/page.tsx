import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HowItWorks } from "@/components/HowItWorks";
import { howItWorksContent } from "@/lib/standaloneContent";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: howItWorksContent.title,
  description: howItWorksContent.description,
  alternates: { canonical: `${appUrl}/how-it-works` },
  openGraph: {
    type: "website",
    url: `${appUrl}/how-it-works`,
    title: howItWorksContent.title,
    description: howItWorksContent.description,
  },
  twitter: {
    card: "summary_large_image",
    title: howItWorksContent.title,
    description: howItWorksContent.description,
  },
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: howItWorksContent.heading,
  description: howItWorksContent.description,
  step: howItWorksContent.steps.map((text, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    text,
  })),
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: howItWorksContent.heading,
  description: howItWorksContent.description,
  url: `${appUrl}/how-it-works`,
};

function escapeJsonLd(obj: object) {
  return JSON.stringify(obj).replaceAll("<", String.raw`\u003c`);
}

export default function HowItWorksPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <Breadcrumb slug="how-it-works" heading={howItWorksContent.heading} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(articleJsonLd) }}
      />

      <header className="mb-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {howItWorksContent.heading}
        </h1>
        <p className="mt-4 text-lg text-neutral-500">{howItWorksContent.intro}</p>
      </header>

      <div className="space-y-16">
        {howItWorksContent.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-neutral-200">
              {section.heading}
            </h2>
            <p className="mt-4 text-neutral-500">{section.body}</p>
          </section>
        ))}

        <HowItWorks steps={[...howItWorksContent.steps]} />
      </div>

      <div className="mt-16 border-t border-neutral-800 pt-16">
        <Link
          href="/"
          className="inline-block text-sm text-neutral-500 hover:text-neutral-300"
        >
          ← Try the tool
        </Link>
      </div>
    </article>
  );
}
