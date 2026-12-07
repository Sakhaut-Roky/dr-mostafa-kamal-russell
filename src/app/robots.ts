import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seoSchema";

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchCrawlers = [
    "Googlebot",
    "Google-Extended",
    "Bingbot",
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "anthropic-ai",
    "Applebot-Extended",
    "*",
  ];

  return {
    rules: aiAndSearchCrawlers.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/admin", "/api/"],
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
