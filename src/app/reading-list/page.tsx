import type { Metadata } from "next";
import { ReadingListSection } from "@/components/ReadingListSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "The Polymath Reading List — Dr. Mohammad Mostafa Kamal Russell",
  description:
    "Curated library of influential works across Science, Law, Philosophy, Sufism, and World Literature with reviews.",
};

export default function ReadingListPage() {
  return (
    <>
      <ReadingListSection />
      <NewsletterSection />
    </>
  );
}
