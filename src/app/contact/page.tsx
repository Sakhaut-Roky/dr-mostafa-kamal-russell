import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Globe2, MapPin, Mic, BookOpen } from "lucide-react";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Contact, Keynote Invitations & Research Inquiries",
  description:
    "Official contact and correspondence channels for Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — keynote invitations, international energy law advisory, institutional research collaboration, and media inquiries.",
  alternates: { canonical: "/contact" },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <section className="editorial-paper py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
          OFFICIAL CORRESPONDENCE &amp; INSTITUTIONAL DESK
        </p>
        <h1 className="mt-2 font-editorial-display text-4xl font-semibold text-navy-deep sm:text-5xl">
          Contact &amp; Global Engagements
        </h1>
        <p className="mt-3 font-editorial-body text-lg text-navy-slate">
          For international keynote invitations, sovereign energy and hydrogen research
          collaborations, international energy law advisory, academic monograph requests, or press
          interviews with Dr. Engineer Advocate Mohammad Mostafa Kamal Russell.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs">
            <div className="flex items-center gap-2 text-gold-sovereign">
              <Mail className="h-4 w-4" />
              <h2 className="font-editorial-display text-xl font-semibold text-navy-deep">
                Official Editorial &amp; Research Office
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy-slate">
              Direct correspondence for Power–Energy International Research Centre, policy
              whitepaper citations, and institutional briefings:
            </p>
            <p className="mt-3 font-mono text-xs font-semibold text-navy-royal">
              office@mostafakamalrussell.com
            </p>
          </div>

          <div className="rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs">
            <div className="flex items-center gap-2 text-gold-sovereign">
              <Mic className="h-4 w-4" />
              <h2 className="font-editorial-display text-xl font-semibold text-navy-deep">
                Keynote &amp; Summit Invitations
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy-slate">
              For international forums, university lectures, and climate &amp; energy policy summits
              (including GFCLIMATE2027 Zurich speaking coordination):
            </p>
            <Link
              href="/engagement"
              className="mt-3 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-navy-deep underline decoration-gold-sovereign underline-offset-4"
            >
              View Global Engagement Archive →
            </Link>
          </div>

          <div className="rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs">
            <div className="flex items-center gap-2 text-gold-sovereign">
              <MapPin className="h-4 w-4" />
              <h2 className="font-editorial-display text-xl font-semibold text-navy-deep">
                Regional Research Presence
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy-slate">
              Power–Energy International Research Centre operates across Dhaka (Bangladesh),
              Singapore, and the United Arab Emirates, advising regional and global zero-carbon
              transitions.
            </p>
          </div>

          <div className="rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs">
            <div className="flex items-center gap-2 text-gold-sovereign">
              <Globe2 className="h-4 w-4" />
              <h2 className="font-editorial-display text-xl font-semibold text-navy-deep">
                Verified Official Links
              </h2>
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-navy-slate">
              <li>
                Canonical Platform:{" "}
                <Link href="/" className="font-medium text-navy-deep underline decoration-gold-sovereign">
                  mostafakamalrussell.com
                </Link>
              </li>
              <li>
                GFCLIMATE2027 Keynote Profile:{" "}
                <a
                  href="https://vidknoxgroup.com/gfclimate/speakers?category=Keynote+Speaker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-navy-deep underline decoration-gold-sovereign"
                >
                  VidKnox Group (Zurich)
                </a>
              </li>
              <li className="inline-flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5 text-gold-sovereign" />
                <a href="/llms.txt" className="font-medium text-navy-deep underline decoration-gold-sovereign">
                  Machine-Readable Citation Profile (llms.txt)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
