import Link from "next/link";
import { seoPages } from "@/lib/seoPages";

const POPULAR_COUNT = 12;

export function PopularTools() {
  const tools = seoPages.slice(0, POPULAR_COUNT);

  return (
    <section
      className="border-t border-neutral-800 py-16"
      aria-labelledby="popular-tools-heading"
    >
      <h2 id="popular-tools-heading" className="text-xl font-semibold">
        Popular background removal tools
      </h2>
      <nav className="mt-8">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ slug, heading }) => (
            <li key={slug}>
              <Link
                href={`/${slug}`}
                className="block rounded-md py-2 text-sm text-neutral-500 transition-colors hover:text-neutral-300"
              >
                {heading}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
