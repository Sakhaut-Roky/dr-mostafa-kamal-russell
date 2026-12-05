import { SignatureHero } from "@/components/SignatureHero";
import { ResearchSection } from "@/components/ResearchSection";
import { EssaysSection } from "@/components/EssaysSection";
import { BooksSection } from "@/components/BooksSection";
import { EngagementSection } from "@/components/EngagementSection";
import { ReadingListSection } from "@/components/ReadingListSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { SectionRail } from "@/components/SectionRail";

export default function HomePage() {
  return (
    <>
      <SectionRail />
      <SignatureHero />
      <ResearchSection compact />
      <div className="cv-auto">
        <EssaysSection compact />
      </div>
      <div className="cv-auto">
        <BooksSection compact />
      </div>
      <div className="cv-auto">
        <EngagementSection compact />
      </div>
      <div className="cv-auto">
        <ReadingListSection compact />
      </div>
      <div className="cv-auto">
        <NewsletterSection />
      </div>
    </>
  );
}
