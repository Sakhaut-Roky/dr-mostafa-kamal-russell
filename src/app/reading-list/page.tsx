import type { Metadata } from "next";
import { ReadingListSection } from "@/components/ReadingListSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "The Polymath Reading List & Curated Reviews",
  description:
    "Curated multidisciplinary library of essential works across Energy Science, International Law, Philosophy, Sufism, and World Literature reviewed by Dr. Mohammad Mostafa Kamal Russell.",
  alternates: { canonical: "/reading-list" },
  openGraph: {
    title: "The Polymath Reading List | Dr. Mohammad Mostafa Kamal Russell",
    description:
      "Curated books across Science, Law, Philosophy, Sufism, and Literature with bilingual critical reviews.",
    url: "/reading-list",
    images: [{ url: "/images/russell/curator-portrait.jpg", alt: "The Polymath Reading List" }],
  },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Polymath Reading List", path: "/reading-list" },
]);

export default function ReadingListPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      <ReadingListSection />
      <NewsletterSection />
    </>
  );
}
