import type { Metadata } from "next";
import { BooksSection } from "@/components/BooksSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { buildBooksPageSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Published Books & Academic Monographs",
  description:
    "Published books by Dr. Mohammad Mostafa Kamal Russell: Carbon Economy of Bangladesh, Natural Resources and Human Civilization, Advanced Mineral Processing and Metallurgy, and forthcoming manuscripts.",
  alternates: { canonical: "/books" },
  openGraph: {
    title: "Published Books & Academic Monographs | Dr. Mohammad Mostafa Kamal Russell",
    description:
      "Hardcover monographs on Carbon Economics, Energy Civilization, Mineral Processing & Metallurgy, and International Energy Law.",
    url: "/books",
    images: [{ url: "/images/monograph-study.jpg", alt: "Published Books by Dr. Russell" }],
  },
};

const BOOKS_SCHEMA = buildBooksPageSchema();

export default function BooksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BOOKS_SCHEMA) }}
      />
      <BooksSection />
      <NewsletterSection />
    </>
  );
}
