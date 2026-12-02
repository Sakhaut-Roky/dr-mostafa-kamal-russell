import type { Metadata } from "next";
import { ResearchSection } from "@/components/ResearchSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Flagship Research & Policy Whitepapers — Dr. Mohammad Mostafa Kamal Russell",
  description:
    "Principia Energetica, The Proton Paradigm, Zero-Carbon Infrastructure, Advanced Mineral Processing, and downloadable PDF policy briefs.",
};

export default function ResearchPage() {
  return (
    <>
      <ResearchSection />
      <NewsletterSection />
    </>
  );
}
