import Link from "next/link";
import { seoPages, getPageBySlug } from "@/lib/seoPages";

const RELATED_COUNT = 6;

interface SEOPageLinksProps {
  readonly currentSlug?: string;
}

export function SEOPageLinks({ currentSlug }: SEOPageLinksProps) {
  const others = seoPages.filter((p) => p.slug !== currentSlug);

  const pages = (() => {
    if (!currentSlug) return seoPages;
    const current = getPageBySlug(currentSlug);
    if (!current) return others;

    const sameCategory = others.filter((p) => p.category === current.category);
    if (sameCategory.length >= RELATED_COUNT) {
      return sameCategory.slice(0, RELATED_COUNT);
    }
    const needed = RELATED_COUNT - sameCategory.length;
    const rest = others.filter((p) => p.category !== current.category);
    return [...sameCategory, ...rest.slice(0, needed)];
  })();

  return (
    <section
      className="mt-16 border-t border-neutral-800 pt-16"
      aria-labelledby="related-tools-heading"
    >
      <h2 id="related-tools-heading" className="text-xl font-semibold">
        Related tools
      </h2>
      <nav className="mt-6">
        <ul className="flex flex-wrap gap-4 text-sm">
          {pages.map(({ slug, heading }) => (
            <li key={slug}>
              <Link
                href={`/${slug}`}
                className="text-neutral-500 underline hover:text-neutral-300"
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
