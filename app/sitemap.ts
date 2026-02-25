import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/seoPages";
import { enabledTools } from "@/lib/tools";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

const staticRoutes = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/terms-of-service", priority: 0.6, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const seoRoutes = getAllSlugs().map((slug) => ({
    url: `${appUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const toolRoutes = enabledTools.map((tool) => ({
    url: `${appUrl}/${tool.route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const staticEntries = staticRoutes.map(({ path, priority, changeFrequency }) => ({
    url: `${appUrl}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  return [...staticEntries, ...toolRoutes, ...seoRoutes];
}
