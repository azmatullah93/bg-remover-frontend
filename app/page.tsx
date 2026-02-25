import { UploadTool } from "@/components/UploadTool";
import { FAQ } from "@/components/FAQ";
import { PopularTools } from "@/components/PopularTools";
import { ToolsDirectory } from "@/components/ToolsDirectory";
import { ErrorBoundary } from "@/components/ErrorBoundary";

function HomePageContent({
  children,
}: Readonly<{ children?: React.ReactNode }>) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <section className="mb-16 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          AI Background Removal
        </h1>
        <p className="mt-4 text-lg text-neutral-500">
          Upload an image and get a transparent PNG in seconds.
        </p>
      </section>

      <UploadTool />

      <FAQ />

      <ToolsDirectory />

      {children}
    </article>
  );
}

export default function HomePage() {
  return (
    <ErrorBoundary>
      <HomePageContent>
        <PopularTools />
      </HomePageContent>
    </ErrorBoundary>
  );
}
