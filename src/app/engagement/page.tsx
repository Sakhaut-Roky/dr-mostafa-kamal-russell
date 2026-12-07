import type { Metadata } from "next";
import { EngagementSection } from "@/components/EngagementSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Global Engagement, Keynotes & Zero-Carbon Advisory",
  description:
    "International keynote addresses including GFCLIMATE2027 Zurich, Global H₂ Hydrogen Summit, slide archives, and utility-scale green hydrogen & sovereign energy advisory projects by Dr. Mohammad Mostafa Kamal Russell.",
  alternates: { canonical: "/engagement" },
  openGraph: {
    title: "Global Engagement & Keynotes | Dr. Mohammad Mostafa Kamal Russell",
    description:
      "International keynote speeches, summit decks, and mega-scale zero-carbon infrastructure advisory.",
    url: "/engagement",
    images: [{ url: "/images/russell/global-hydrogen-summit.jpg", alt: "Global Keynotes & Advisory" }],
  },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Global Engagement & Keynotes", path: "/engagement" },
]);

export default function EngagementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      <EngagementSection />
      <NewsletterSection />
    </>
  );
}
