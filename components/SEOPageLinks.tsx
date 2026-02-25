import Link from "next/link";
import {
  seoPages,
  getPageBySlug,
  getEffectiveToolId,
  type SEOPageConfig,
} from "@/lib/seoPages";

const RELATED_COUNT = 6;

const MAIN_TOOL_LINKS: { href: string; label: string }[] = [
  { href: "/remove-background", label: "Remove Background" },
  { href: "/change-background-color", label: "Change Background Color" },
];

interface SEOPageLinksProps {
  readonly currentSlug?: string;
  /** Show links to main tool routes (e.g. Remove Background, Change Background Color) */
  readonly includeMainTools?: boolean;
}

export function SEOPageLinks({
  currentSlug,
  includeMainTools = false,
}: SEOPageLinksProps) {
  const others = seoPages.filter((p) => p.slug !== currentSlug);

  const pages = (() => {
    if (!currentSlug) return seoPages;
    const current = getPageBySlug(currentSlug);
    if (!current) return others;

    const currentToolId = getEffectiveToolId(current);
    const sameTool = others.filter(
      (p) => getEffectiveToolId(p) === currentToolId
    );
    const sameCategoryDiffTool = others.filter(
      (p) =>
        p.category === current.category &&
        getEffectiveToolId(p) !== currentToolId
    );
    const differentCategory = others.filter(
      (p) => p.category !== current.category
    );

    const result: SEOPageConfig[] = [];
    result.push(...sameTool.slice(0, RELATED_COUNT));
    let needed = RELATED_COUNT - result.length;
    if (needed > 0) {
      result.push(...sameCategoryDiffTool.slice(0, needed));
      needed = RELATED_COUNT - result.length;
    }
    if (needed > 0) {
      result.push(...differentCategory.slice(0, needed));
    }
    return result;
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
          {includeMainTools &&
            MAIN_TOOL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-neutral-500 underline hover:text-neutral-300"
                >
                  {label}
                </Link>
              </li>
            ))}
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
