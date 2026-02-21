import dynamic from "next/dynamic";
import { hasExamples } from "@/lib/exampleSlugs";

const ExampleResult = dynamic(
  () => import("./ExampleResult").then((m) => m.ExampleResult),
  {
    loading: () => (
      <div className="mt-16 grid animate-pulse gap-6 sm:grid-cols-2">
        <div className="aspect-[3/2] rounded-lg bg-neutral-800/60" />
        <div className="aspect-[3/2] rounded-lg bg-neutral-800/60" />
      </div>
    ),
  }
);

interface ExampleResultSectionProps {
  readonly slug: string;
  readonly heading: string;
}

export function ExampleResultSection({ slug, heading }: ExampleResultSectionProps) {
  if (!hasExamples(slug)) return null;

  return <ExampleResult slug={slug} heading={heading} />;
}
