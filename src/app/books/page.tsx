import type { Metadata } from "next";
import { BooksSection } from "@/components/BooksSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Books & Academic Monographs — Dr. Mohammad Mostafa Kamal Russell",
  description:
    "Carbon Economy of Bangladesh, Natural Resources and Human Civilization, Advanced Mineral Processing and Metallurgy, and forthcoming manuscripts.",
};

export default function BooksPage() {
  return (
    <>
      <BooksSection />
      <NewsletterSection />
    </>
  );
}
