import type { MetadataRoute } from "next";
import { essays } from "@/data/essays";
import { SITE_URL } from "@/lib/seoSchema";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastMod = new Date("2026-12-07");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: lastMod,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/images/russell/hero-portrait.jpg`,
        `${SITE_URL}/images/russell/gfclimate-keynote-speaker.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/research`,
      lastModified: lastMod,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        `${SITE_URL}/images/russell/green-hydrogen.jpg`,
        `${SITE_URL}/images/russell/pink-hydrogen.jpg`,
        `${SITE_URL}/images/russell/green-hydrogen-plant-200mw.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/essays`,
      lastModified: lastMod,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/books`,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/images/monograph-study.jpg`],
    },
    {
      url: `${SITE_URL}/engagement`,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${SITE_URL}/images/russell/global-hydrogen-summit.jpg`],
    },
    {
      url: `${SITE_URL}/reading-list`,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/topics`,
      lastModified: lastMod,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${SITE_URL}/images/russell/banner-identity.jpg`],
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/images/russell/hero-portrait.jpg`],
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: lastMod,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified: lastMod,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const essayRoutes: MetadataRoute.Sitemap = essays.map((essay) => ({
    url: `${SITE_URL}/essays/${essay.slug}`,
    lastModified: lastMod,
    changeFrequency: "monthly",
    priority: essay.featured ? 0.9 : 0.8,
    images: [
      essay.coverImage.startsWith("http")
        ? essay.coverImage
        : `${SITE_URL}${essay.coverImage}`,
    ],
  }));

  return [...staticRoutes, ...essayRoutes];
}
