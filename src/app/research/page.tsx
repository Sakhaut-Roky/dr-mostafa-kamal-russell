import type { Metadata } from "next";
import { ResearchSection } from "@/components/ResearchSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Flagship Research, Green & Pink Hydrogen & Policy Whitepapers",
  description:
    "Explore Dr. Mohammad Mostafa Kamal Russell's Green Hydrogen & Pink Hydrogen divisions, Principia Energetica, The Proton Paradigm, REMN–H₂EM architectures, and downloadable PDF policy whitepapers.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Flagship Research & Policy Whitepapers | Dr. Mohammad Mostafa Kamal Russell",
    description:
      "Dual Green & Pink Hydrogen divisions, theoretical frameworks, and APA/BibTeX-ready policy whitepapers.",
    url: "/research",
    images: [{ url: "/images/russell/green-hydrogen.jpg", alt: "Green & Pink Hydrogen Research" }],
  },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Research & Policy Whitepapers", path: "/research" },
]);

export default function ResearchPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      <ResearchSection />
      <NewsletterSection />
    </>
  );
}
