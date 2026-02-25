import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPageBySlug, getAllSlugs, getEffectiveToolId } from "@/lib/seoPages";
import { getToolByRoute, enabledTools } from "@/lib/tools";
import { UploadTool } from "@/components/UploadTool";
import { BackgroundColorChangerTool } from "@/components/BackgroundColorChangerTool";
import { BackgroundBlurTool } from "@/components/BackgroundBlurTool";
import { ImageCompressorTool } from "@/components/ImageCompressorTool";
import { AddShadowTool } from "@/components/AddShadowTool";
import { BackgroundReplacementTool } from "@/components/BackgroundReplacementTool";
import { ImageUpscalerTool } from "@/components/ImageUpscalerTool";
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
  const seoSlugs = getAllSlugs().map((slug) => ({ slug }));
  const toolSlugs = enabledTools.map((tool) => ({ slug: tool.route }));
  return [...seoSlugs, ...toolSlugs];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const tool = getToolByRoute(slug);
  if (tool) {
    const title = `${tool.name} | Free Online Tool`;
    const url = `${appUrl}/${tool.route}`;
    return {
      title,
      description: tool.description,
      alternates: { canonical: url },
      openGraph: { type: "website", url, title, description: tool.description },
      twitter: { card: "summary_large_image", title, description: tool.description },
    };
  }

  const page = getPageBySlug(slug);
  if (!page) return { title: "Not Found" };

  const url = `${appUrl}/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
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

export default async function DynamicSlugPage({ params }: PageProps) {
  const { slug } = await params;

  const tool = getToolByRoute(slug);
  if (tool) {
    return (
      <ErrorBoundary>
        <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <Breadcrumb slug={tool.route} heading={tool.name} />
          <header className="mb-16 text-center">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-4 text-lg text-neutral-500">{tool.description}</p>
          </header>

          {tool.enabled ? (
            tool.processingType === "change-background-color" ? (
              <BackgroundColorChangerTool />
            ) : tool.processingType === "blur" ? (
              <BackgroundBlurTool />
            ) : tool.processingType === "compress" ? (
              <ImageCompressorTool />
            ) : tool.processingType === "shadow" ? (
              <AddShadowTool />
            ) : tool.processingType === "replace-background" ? (
              <BackgroundReplacementTool />
            ) : tool.processingType === "upscale" ? (
              <ImageUpscalerTool />
            ) : (
              <UploadTool
                processingType={tool.processingType}
                resetLabel={
                  tool.processingType === "remove-background"
                    ? "Remove another image"
                    : "Process another image"
                }
              />
            )
          ) : (
            <section className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-8 text-center">
              <p className="text-neutral-400">{tool.name} is coming soon.</p>
              <Link
                href="/remove-background"
                className="mt-4 inline-block text-sm text-neutral-300 underline hover:text-white"
              >
                Try the background remover
              </Link>
            </section>
          )}
        </article>
      </ErrorBoundary>
    );
  }

  const page = getPageBySlug(slug);
  if (!page) notFound();

  const toolId = getEffectiveToolId(page);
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

        {toolId === "change-background-color" ? (
          <BackgroundColorChangerTool />
        ) : toolId === "blur" ? (
          <BackgroundBlurTool />
        ) : toolId === "compress" ? (
          <ImageCompressorTool />
        ) : (
          <UploadTool processingType="remove-background" />
        )}

        <ExampleResultSection slug={page.slug} heading={page.heading} />

        <HowItWorks steps={page.howItWorks} />
        <FAQSection items={page.faq} id={`${slug}-faq`} />
        <SEOPageLinks
          currentSlug={page.slug}
          includeMainTools={toolId === "blur"}
        />
      </article>
    </ErrorBoundary>
  );
}
