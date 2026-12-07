import { NextRequest, NextResponse } from "next/server";
import { SITE_URL } from "@/lib/seoSchema";

export async function GET(req: NextRequest) {
  const missingPath = req.nextUrl.searchParams.get("from") || req.nextUrl.pathname;
  const body = `# 404 — Page Not Found

The requested resource \`${missingPath}\` does not exist on **Dr. Engineer Advocate Mohammad Mostafa Kamal Russell**'s official platform (${SITE_URL}).

## Helpful Canonical Resources
- **Home & Executive Profile:** ${SITE_URL}/
- **AI & Citation Profile (llms.txt):** ${SITE_URL}/llms.txt
- **Full Knowledge Corpus (Markdown):** ${SITE_URL}/llms-full.txt
- **XML Sitemap:** ${SITE_URL}/sitemap.xml
- **Flagship Research (Green & Pink Hydrogen):** ${SITE_URL}/research
- **Long-Form Bilingual Essays:** ${SITE_URL}/essays
- **Published Books & Monographs:** ${SITE_URL}/books
- **About & Contact:** ${SITE_URL}/about | ${SITE_URL}/contact
`;

  return new NextResponse(body, {
    status: 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "no-store",
    },
  });
}
