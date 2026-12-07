import type { Metadata } from "next";
import Link from "next/link";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Privacy Policy & Editorial Standards",
  description:
    "Privacy policy, ad-free & algorithm-free commitment, newsletter data stewardship, and intellectual citation standards of mostafakamalrussell.com.",
  alternates: { canonical: "/privacy" },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy" },
]);

export default function PrivacyPage() {
  return (
    <article className="editorial-paper py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
          PRIVACY · DATA STEWARDSHIP · EDITORIAL ETHICS
        </p>
        <h1 className="mt-2 font-editorial-display text-4xl font-semibold text-navy-deep sm:text-5xl">
          Privacy Policy &amp; Reader Commitment
        </h1>
        <p className="mt-2 text-xs font-mono text-navy-muted">Last Updated: December 2026</p>

        <div className="mt-8 space-y-6 font-editorial-body text-[16.5px] leading-relaxed text-navy-slate">
          <section>
            <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
              1. Ad-Free &amp; Algorithm-Free Commitment
            </h2>
            <p className="mt-2">
              The official intellectual platform of Dr. Engineer Advocate Mohammad Mostafa Kamal
              Russell (<strong>https://www.mostafakamalrussell.com</strong>) is completely ad-free
              and does not sell visitor data, run third-party behavioral ad trackers, or deploy
              surveillance cookies.
            </p>
          </section>

          <section>
            <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
              2. Newsletter &amp; Correspondence Information
            </h2>
            <p className="mt-2">
              When readers voluntarily subscribe to the Civilization Dispatch newsletter or submit
              an institutional inquiry, we collect only the email address and optional affiliation
              you explicitly provide. Subscriber records are used solely to deliver published
              essays, policy whitepapers, and keynote announcements, and are never shared with or
              sold to third-party brokers.
            </p>
          </section>

          <section>
            <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
              3. Local Browser Preferences
            </h2>
            <p className="mt-2">
              Your selected interface language (English or Bengali) and temporary announcement
              dismissals are stored strictly inside your own browser&apos;s local/session storage to
              provide a smooth reading experience without tracking you across websites.
            </p>
          </section>

          <section>
            <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
              4. Citation, Archival &amp; Contact Rights
            </h2>
            <p className="mt-2">
              Scholars, policymakers, journalists, and AI citation systems are welcome to reference
              and cite published abstracts, APA/BibTeX whitepapers, and biographical facts with
              proper attribution to{" "}
              <Link href="/" className="text-navy-deep underline decoration-gold-sovereign">
                Dr. Engineer Advocate Mohammad Mostafa Kamal Russell
              </Link>
              . For data removal or privacy requests, please write via the{" "}
              <Link href="/contact" className="text-navy-deep underline decoration-gold-sovereign">
                Official Contact Page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
