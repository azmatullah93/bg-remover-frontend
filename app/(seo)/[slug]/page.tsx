import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageBySlug, getAllSlugs } from "@/lib/seoPages";
import { UploadTool } from "@/components/UploadTool";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQSection } from "@/components/FAQSection";
import { SEOPageLinks } from "@/components/SEOPageLinks";
import { ExampleResultSection } from "@/components/ExampleResultSection";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) return { title: "Not Found" };

  const url = `${appUrl}/${page.slug}`;

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title: page.title,
      description: page.description,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export default async function SEOPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) notFound();

  return (
    <ErrorBoundary>
      <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Breadcrumb slug={page.slug} />
        <header className="mb-16 text-center">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {page.heading}
          </h1>
          <p className="mt-4 text-lg text-neutral-500">{page.intro}</p>
        </header>

        <UploadTool />

        <ExampleResultSection slug={page.slug} heading={page.heading} />

        <HowItWorks steps={page.howItWorks} />
        <FAQSection items={page.faq} id={`${slug}-faq`} />
        <SEOPageLinks currentSlug={page.slug} />
      </article>
    </ErrorBoundary>
  );
}
