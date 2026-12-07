import { NextResponse } from "next/server";
import { essays } from "@/data/essays";
import { hydrogenDivisions, researchFrameworks, policyWhitepapers } from "@/data/research";
import { publishedBooks, forthcomingWorks } from "@/data/books";
import { keynoteEvents, advisoryProjects } from "@/data/engagement";
import { HOMEPAGE_FAQ_ITEMS, SITE_URL } from "@/lib/seoSchema";

export async function GET() {
  const sections: string[] = [
    "# Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Complete Authoritative Knowledge Base",
    `Canonical URL: ${SITE_URL}`,
    "Last Updated: 2026-12-07",
    "",
    "## 1. Official Biography & Verified Entity Facts",
    ...HOMEPAGE_FAQ_ITEMS.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      "",
    ]),
    "## 2. Dual Hydrogen Divisions (Green Hydrogen & Pink Hydrogen)",
    ...hydrogenDivisions.flatMap((d) => [
      `### ${d.title} (${d.badge})`,
      `- Energy Source: ${d.energySource}`,
      `- Core Technology: ${d.coreTechnology}`,
      `- Capacity Factor: ${d.capacityFactor}`,
      `- Summary: ${d.summary}`,
      `- Key Applications: ${d.primaryUseCases.join("; ")}`,
      "",
    ]),
    "## 3. Flagship Research Frameworks",
    ...researchFrameworks.flatMap((f) => [
      `### ${f.title} (${f.code})`,
      `- Domain: ${f.domain} | Status: ${f.status}`,
      `- Subtitle: ${f.subtitle}`,
      `- Summary: ${f.summary}`,
      `- Core Thesis: ${f.coreThesis}`,
      `- URL: ${SITE_URL}/research#${f.id}`,
      "",
    ]),
    "## 4. Downloadable Policy Whitepapers",
    ...policyWhitepapers.flatMap((w) => [
      `### ${w.refCode}: ${w.title}`,
      `- Category: ${w.category} | Published: ${w.publishedDate} | Pages: ${w.pages}`,
      `- Abstract: ${w.abstract}`,
      `- Key Recommendations: ${w.keyRecommendations.join(" | ")}`,
      `- APA Citation: ${w.citationApa}`,
      `- URL: ${SITE_URL}/research#${w.id}`,
      "",
    ]),
    "## 5. Published Books & Academic Monographs",
    ...publishedBooks.flatMap((b) => [
      `### ${b.title} (${b.year})`,
      `- Bengali Title: ${b.titleBn}`,
      `- Subtitle: ${b.subtitle}`,
      `- Publisher: ${b.publisher} | ISBN: ${b.isbn} | Pages: ${b.pages}`,
      `- Synopsis: ${b.synopsis}`,
      `- Excerpt: "${b.sampleExcerpt}"`,
      `- URL: ${SITE_URL}/books#${b.id}`,
      "",
    ]),
    "## 6. Forthcoming Manuscripts",
    ...forthcomingWorks.flatMap((fw) => [
      `### ${fw.title} (${fw.expectedRelease})`,
      `- Stage: ${fw.stage} (${fw.progress}%)`,
      `- Description: ${fw.description}`,
      "",
    ]),
    "## 7. Global Keynotes & Advisory Projects",
    "### Official Upcoming Keynote: GFCLIMATE2027 (Zurich, Switzerland · June 24–25, 2027)",
    "- Conference: 2nd Global Forum on Earth Science, Climate Change & Sustainability (VidKnox Group)",
    "- Speech Title: Integrating Green Hydrogen, Hydrogen Plasma Cell Power Generation and REMN–H₂EM Electromagnetic Architectures: A Sovereign Ammonia Framework for Zero-Carbon Energy Systems",
    "- Official Speaker Listing: https://vidknoxgroup.com/gfclimate/speakers?category=Keynote+Speaker",
    "",
    ...keynoteEvents.flatMap((k) => [
      `### ${k.event} — ${k.title}`,
      `- Location: ${k.location} | Date: ${k.date}`,
      `- Summary: ${k.summary}`,
      "",
    ]),
    ...advisoryProjects.flatMap((p) => [
      `### Advisory Project: ${p.title}`,
      `- Scale: ${p.scale} | Impact: ${p.impactMetric}`,
      `- Overview: ${p.summary}`,
      "",
    ]),
    "## 8. Long-Form Bilingual Essays",
    ...essays.flatMap((e) => [
      `### ${e.title}`,
      `- Bengali Title: ${e.titleBn}`,
      `- Category: ${e.category} | Published: ${e.publishedDate} | Tags: ${e.tags.join(", ")}`,
      `- URL: ${SITE_URL}/essays/${e.slug}`,
      `- Excerpt: ${e.excerpt}`,
      "",
    ]),
  ];

  return new NextResponse(sections.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
