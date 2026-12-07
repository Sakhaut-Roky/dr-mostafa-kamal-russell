import { SignatureHero } from "@/components/SignatureHero";
import { ResearchSection } from "@/components/ResearchSection";
import { EssaysSection } from "@/components/EssaysSection";
import { BooksSection } from "@/components/BooksSection";
import { EngagementSection } from "@/components/EngagementSection";
import { ReadingListSection } from "@/components/ReadingListSection";
import { BiographicalFaqSection } from "@/components/BiographicalFaqSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { SectionRail } from "@/components/SectionRail";

export default function HomePage() {
  return (
    <>
      <SectionRail />
      <SignatureHero />
      <ResearchSection compact />
      <EssaysSection compact />
      <BooksSection compact />
      <EngagementSection compact />
      <ReadingListSection compact />
      <BiographicalFaqSection />
      <NewsletterSection />
    </>
  );
}
