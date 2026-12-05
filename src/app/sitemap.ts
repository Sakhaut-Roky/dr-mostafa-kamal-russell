import type { MetadataRoute } from "next";
import { essays } from "@/data/essays";

const SITE_URL = "https://www.mostafakamalrussell.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/research", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/essays", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/books", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/engagement", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/reading-list", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/topics", priority: 0.75, changeFrequency: "monthly" as const },
  ].map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: new Date("2026-12-06"),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const essayRoutes = essays.map((essay) => ({
    url: `${SITE_URL}/essays/${essay.slug}`,
    lastModified: new Date("2026-12-06"),
    changeFrequency: "monthly" as const,
    priority: essay.featured ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...essayRoutes];
}
