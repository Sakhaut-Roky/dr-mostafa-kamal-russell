import type { Metadata } from "next";
import { EssaysSection } from "@/components/EssaysSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Long-Form Bilingual Essays (English & বাংলা)",
  description:
    "Evergreen essays by Dr. Mohammad Mostafa Kamal Russell on Green & Pink Hydrogen, International Energy Law, Philosophy, Sufism, Psychology, and Bengali Literature with audio narration.",
  alternates: { canonical: "/essays" },
  openGraph: {
    title: "Long-Form Bilingual Essays | Dr. Mohammad Mostafa Kamal Russell",
    description:
      "Read and listen to evergreen English and Bengali essays on Energy Science, Law, Philosophy, Sufism, and Culture.",
    url: "/essays",
    images: [{ url: "/images/russell/pink-hydrogen.jpg", alt: "Bilingual Essays Archive" }],
  },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Essays", path: "/essays" },
]);

export default function EssaysPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      <EssaysSection />
      <NewsletterSection />
    </>
  );
}
