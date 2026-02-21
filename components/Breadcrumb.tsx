import Link from "next/link";
import { getPageBySlug } from "@/lib/seoPages";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

interface BreadcrumbProps {
  readonly slug: string;
  readonly heading?: string;
}

export function Breadcrumb({ slug, heading }: BreadcrumbProps) {
  const page = getPageBySlug(slug);
  const name = page?.heading ?? heading;
  if (!name) return null;

  const items = [
    { name: "Home", url: appUrl },
    { name, url: `${appUrl}/${slug}` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replaceAll("<", String.raw`\u003c`),
        }}
      />
      <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-500">
        <li>
          <Link href="/" className="hover:text-neutral-300">
            Home
          </Link>
        </li>
        <li className="text-neutral-600" aria-hidden="true">
          /
        </li>
        <li className="text-neutral-400" aria-current="page">
          {name}
        </li>
      </ol>
    </nav>
  );
}
