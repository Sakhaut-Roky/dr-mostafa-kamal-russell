import type { Metadata } from "next";
import { EssaysSection } from "@/components/EssaysSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Long-Form Essays — Dr. Mohammad Mostafa Kamal Russell",
  description:
    "Evergreen essays on Energy, Science & Civilization, International Law & Governance, Philosophy, Psychology & Sufism, and Literature, Culture & Satire in English and Bengali.",
};

export default function EssaysPage() {
  return (
    <>
      <EssaysSection />
      <NewsletterSection />
    </>
  );
}
