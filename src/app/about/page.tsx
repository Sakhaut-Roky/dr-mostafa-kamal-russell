import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "About — Official Biography & Academic Credentials",
  description:
    "Official biography, academic degrees (BUET, NUS, Stanford University, UCL), international energy advisory leadership (BP, Shell, Aramco, ADNOC), and research centre profile of Dr. Engineer Advocate Mohammad Mostafa Kamal Russell.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Dr. Engineer Advocate Mohammad Mostafa Kamal Russell",
    description:
      "Energy Scientist, International Energy Law Specialist, Policymaker, Author & Founder of Power–Energy International Research Centre.",
    url: "/about",
    images: [{ url: "/images/russell/hero-portrait.jpg", alt: "Dr. Mohammad Mostafa Kamal Russell" }],
  },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "About & Biography", path: "/about" },
]);

export default function AboutPage() {
  return (
    <article className="editorial-paper py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
          OFFICIAL BIOGRAPHY · VERIFIED ENTITY RECORD
        </p>
        <h1 className="mt-2 font-editorial-display text-4xl font-semibold text-navy-deep sm:text-5xl">
          Dr. Engineer Advocate Mohammad Mostafa Kamal Russell
        </h1>
        <p className="mt-2 font-editorial-bn text-base text-gold-sovereign">
          ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-sm border border-gold-sovereign/55 bg-navy-deep shadow-lg">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/russell/hero-portrait.jpg"
                  alt="Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Official Executive Portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover object-top"
                />
              </div>
              <div className="border-t border-gold-bright/25 p-4 text-cream">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-bright">
                  PRINCIPAL INVESTIGATOR &amp; ADVOCATE
                </p>
                <p className="mt-1 text-xs text-cream/80">
                  Power–Energy International Research Centre (Singapore &amp; UAE / Bangladesh)
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 font-editorial-body text-[17px] leading-relaxed text-navy-slate lg:col-span-8">
            <section>
              <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                Executive Profile &amp; Research Leadership
              </h2>
              <p className="mt-2">
                Dr. Engineer Advocate Mohammad Mostafa Kamal Russell is a Zero-Carbon and Hydrogen
                Power Energy Specialist, International Energy Law Advocate, Policymaker, and Author.
                He serves as the Founder, Managing Director, and Principal Investigator of the{" "}
                <strong className="text-navy-deep">
                  Power–Energy International Research Centre (Singapore &amp; UAE / Bangladesh)
                </strong>
                . Under his scientific direction, the Centre pioneers dual hydrogen architectures—
                renewable <strong className="text-navy-deep">Green Hydrogen</strong> and
                nuclear-coupled baseload <strong className="text-navy-deep">Pink Hydrogen</strong>
                —alongside Hydrogen Plasma Cell power generation, the Griffiths Rotating
                Electromagnetic Nozzle (REMN), H₂EM propulsion concepts, and Sovereign Ammonia
                (NH₃) energy systems for post-fossil civilization transitions.
              </p>
            </section>

            <section>
              <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                Academic &amp; Legal Qualifications
              </h2>
              <ul className="mt-3 space-y-2.5 text-[15.5px]">
                <li className="rounded-sm border border-border-hairline bg-ivory px-4 py-3">
                  <strong className="text-navy-deep">BUET (Bangladesh University of Engineering and Technology):</strong>{" "}
                  B.Sc. and M.Sc. in Petroleum and Mining Engineering.
                </li>
                <li className="rounded-sm border border-border-hairline bg-ivory px-4 py-3">
                  <strong className="text-navy-deep">National University of Singapore (NUS):</strong>{" "}
                  Ph.D. in Energy and Georesource Systems and Postdoctoral Research Fellowship in Energy and Georesources.
                </li>
                <li className="rounded-sm border border-border-hairline bg-ivory px-4 py-3">
                  <strong className="text-navy-deep">Stanford University:</strong> Ph.D. and D.Sc. in
                  Petroleum, Mining and Mineral Resources Engineering.
                </li>
                <li className="rounded-sm border border-border-hairline bg-ivory px-4 py-3">
                  <strong className="text-navy-deep">University College London (UCL):</strong> LL.B.
                  and LL.M. in International Energy Law.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                International Energy Law, Advisory &amp; Publishing
              </h2>
              <p className="mt-2">
                A practising Advocate specializing in international energy law, petroleum contracts,
                mining jurisprudence, and sovereign regulatory policy, Dr. Russell has held
                consultancy leadership roles with <strong className="text-navy-deep">British Petroleum (London)</strong>,{" "}
                <strong className="text-navy-deep">Shell</strong>,{" "}
                <strong className="text-navy-deep">Aramco (Saudi Arabia)</strong>, and{" "}
                <strong className="text-navy-deep">ADNOC (Dubai)</strong>. He serves as Chief
                Executive Editor of <em>The Global Polymath</em> and publisher under{" "}
                <em>The Russell Civilizations Review</em>, and is featured as an Official Keynote
                Speaker at <strong className="text-navy-deep">GFCLIMATE2027</strong> in Zurich,
                Switzerland (June 24–25, 2027).
              </p>
            </section>

            <div className="flex flex-wrap gap-3 pt-2 font-sans">
              <Link
                href="/research"
                className="rounded-sm bg-navy-deep px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright transition hover:bg-navy-royal"
              >
                Explore Research &amp; Whitepapers
              </Link>
              <Link
                href="/contact"
                className="rounded-sm border border-border-strong bg-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-deep transition hover:border-gold-sovereign"
              >
                Contact &amp; Speaking Inquiries
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
