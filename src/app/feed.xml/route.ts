import { NextResponse } from "next/server";
import { essays } from "@/data/essays";
import { SITE_URL } from "@/lib/seoSchema";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const itemsXml = essays
    .map((essay) => {
      const link = `${SITE_URL}/essays/${essay.slug}`;
      const imageUrl = essay.coverImage.startsWith("http")
        ? essay.coverImage
        : `${SITE_URL}${essay.coverImage}`;
      const pubDate = new Date(essay.publishedDate || "2026-01-15").toUTCString();
      return `    <item>
      <title>${escapeXml(essay.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>Dr. Engineer Advocate Mohammad Mostafa Kamal Russell</author>
      <category>${escapeXml(essay.category)}</category>
      <description>${escapeXml(essay.excerpt)}</description>
      <enclosure url="${escapeXml(imageUrl)}" type="image/jpeg" />
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Essays &amp; Research</title>
    <link>${SITE_URL}</link>
    <description>Official intellectual platform, Green &amp; Pink Hydrogen research, International Energy Law, Philosophy, and bilingual essays of Dr. Engineer Advocate Mohammad Mostafa Kamal Russell.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date("2026-12-07T00:00:00Z").toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
