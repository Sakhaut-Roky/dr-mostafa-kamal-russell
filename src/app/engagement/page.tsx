import type { Metadata } from "next";
import { EngagementSection } from "@/components/EngagementSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Global Engagement, Keynotes & Advisory — Dr. Mohammad Mostafa Kamal Russell",
  description:
    "International conferences, keynote speeches, slide archives, and mega-scale zero-carbon advisory projects.",
};

export default function EngagementPage() {
  return (
    <>
      <EngagementSection />
      <NewsletterSection />
    </>
  );
}
