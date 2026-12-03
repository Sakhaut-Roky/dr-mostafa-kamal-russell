"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookMarked,
  FileText,
  FlaskConical,
  Headphones,
  ShieldCheck,
  Sparkles,
  Scale,
  Compass,
  Feather,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";

const POLYMATH_LENSES = [
  {
    id: "energy",
    icon: FlaskConical,
    label: "Energy Science",
    labelBn: "জ্বালানি বিজ্ঞান",
    quote:
      "Architecting a post-fossil-fuel human civilization through green hydrogen, hydrogen plasma cells, and zero-carbon civic infrastructure.",
    quoteBn:
      "গ্রিন হাইড্রোজেন, হাইড্রোজেন প্লাজমা সেল এবং জিরো-কার্বন নাগরিক অবকাঠামোর মাধ্যমে জীবাশ্ম জ্বালানি-পরবর্তী মানবসভ্যতার রূপরেখা নির্মাণ।",
    linkHref: "/research#the-proton-paradigm",
    linkLabel: "Explore The Proton Paradigm",
    linkLabelBn: "দ্য প্রোটন প্যারাডাইম দেখুন",
  },
  {
    id: "law",
    icon: Scale,
    label: "International Law",
    labelBn: "আন্তর্জাতিক আইন",
    quote:
      "Rewriting sovereign energy contracts, mineral governance treaties, and post-carbon trade jurisprudence for equitable global transition.",
    quoteBn:
      "ন্যায়সঙ্গত বৈশ্বিক রূপান্তরের জন্য সার্বভৌম জ্বালানি চুক্তি, খনিজ সম্পদ আইন এবং আন্তর্জাতিক বাণিজ্য আইনের আধুনিক পুনর্গঠন।",
    linkHref: "/research#wp-2026-03",
    linkLabel: "Read Energy Law Whitepaper",
    linkLabelBn: "জ্বালানি আইন নীতিপত্র পড়ুন",
  },
  {
    id: "philosophy",
    icon: Compass,
    label: "Philosophy & Sufism",
    labelBn: "দর্শন ও সুফিবাদ",
    quote:
      "Reconciling analytical reason (Aql) with contemplative conscience (Qalb)—bridging Ibn Sina, Rumi, and modern depth psychology.",
    quoteBn:
      "বিশ্লেষণী যুক্তি (আকল) ও বিবেকি অন্তর্দৃষ্টির (কলব) সমন্বয়—ইবনে সিনা, রুমি ও আধুনিক মনস্তত্ত্বের কালজয়ী সংলাপ।",
    linkHref: "/essays/reason-and-the-mystic-lamp-sufism-modern-psychology",
    linkLabel: "Read Philosophy Essays",
    linkLabelBn: "দর্শন ও সুফিবাদ প্রবন্ধ পড়ুন",
  },
  {
    id: "literature",
    icon: Feather,
    label: "Literature & Satire",
    labelBn: "সাহিত্য ও রম্যরচনা",
    quote:
      "Defending human proportion through bilingual literary criticism, deltaic cultural memory, and razor-sharp sociological satire.",
    quoteBn:
      "দ্বিভাষিক সাহিত্য সমালোচনা, বদ্বীপীয় সাংস্কৃতিক স্মৃতি এবং শালীন সমাজতাত্ত্বিক রম্যরচনার মাধ্যমে মানবিক প্রজ্ঞার অনুশীলন।",
    linkHref: "/essays/the-committee-to-postpone-tomorrow-sociological-satire",
    linkLabel: "Read Literary Archive",
    linkLabelBn: "সাহিত্য আর্কাইভ পড়ুন",
  },
];

const PRESTIGE_STRIP = [
  "Principia Energetica",
  "The Proton Paradigm",
  "Beijing Energy Congress",
  "Geneva Energy Law Symposium",
  "Carbon Economy of Bangladesh",
  "Bilingual Archive (EN · বাংলা)",
];

export function SignatureHero() {
  const { lang } = useSite();
  const [activeLensIdx, setActiveLensIdx] = useState(0);
  const activeLens = POLYMATH_LENSES[activeLensIdx];

  return (
    <section
      id="hero"
      className="editorial-paper relative overflow-hidden border-b border-border-hairline"
    >
      {/* Top Publication Masthead Strip */}
      <div className="border-b border-border-hairline/80 bg-ivory/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-navy-muted sm:px-8">
          <span className="inline-flex items-center gap-2 text-navy-royal">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-sovereign animate-pulse-pin" />
            {lang === "bn"
              ? "স্বাধীন বৌদ্ধিক ও গবেষণামূলক প্ল্যাটফর্ম · ২০২৬ সংস্করণ"
              : "INDEPENDENT INTELLECTUAL & RESEARCH ARCHIVE · VOL. I (2026)"}
          </span>
          <span className="hidden text-navy-muted sm:inline">
            DHAKA · LONDON · GENEVA · BEIJING
          </span>
          <span className="text-gold-sovereign">
            {lang === "bn" ? "বিজ্ঞাপনমুক্ত · অ্যালগরিদমমুক্ত" : "AD-FREE · ALGORITHM-FREE"}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity, Vision & Interactive 4-Pillar Manifesto */}
          <div className="lg:col-span-7">
            {/* Credential Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-sm border border-gold-sovereign/40 bg-ivory px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-royal shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-gold-sovereign" />
              <span className={lang === "bn" ? "font-editorial-bn tracking-normal text-xs" : ""}>
                {lang === "bn"
                  ? "জ্বালানি বিজ্ঞানী · আন্তর্জাতিক জ্বালানি আইন বিশেষজ্ঞ · নীতিনির্ধারক · লেখক"
                  : "Energy Scientist · International Energy Lawyer · Policymaker · Author"}
              </span>
            </div>

            {/* Monumental Name */}
            <h1
              className={`mt-6 text-4xl font-semibold leading-[1.04] tracking-tight text-navy-deep sm:text-5xl lg:text-[3.75rem] ${
                lang === "bn"
                  ? "font-editorial-bn leading-[1.22] text-3xl sm:text-5xl"
                  : "font-editorial-display"
              }`}
            >
              {lang === "bn" ? (
                <>
                  ড. প্রকৌশলী অ্যাডভোকেট{" "}
                  <span className="block text-navy-royal">মোহাম্মদ মোস্তফা কামাল রাসেল</span>
                </>
              ) : (
                <>
                  Dr. Engineer Advocate{" "}
                  <span className="block bg-gradient-to-r from-navy-deep via-navy-royal to-gold-sovereign bg-clip-text text-transparent">
                    Mohammad Mostafa Kamal Russell
                  </span>
                </>
              )}
            </h1>

            {/* Bilingual Signature Subtitle */}
            <div className="mt-3 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold-sovereign" />
              <p
                className={`text-sm tracking-wide text-gold-sovereign ${
                  lang === "bn" ? "font-editorial-display text-base italic" : "font-editorial-bn text-sm"
                }`}
              >
                {lang === "bn"
                  ? "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell"
                  : "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল"}
              </p>
            </div>

            {/* Interactive Four-Pillar Polymath Lens Box */}
            <div className="editorial-frame mt-8 rounded-sm border border-border-strong bg-ivory/95 p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center gap-1.5 border-b border-border-hairline pb-3.5">
                {POLYMATH_LENSES.map((lens, idx) => {
                  const Icon = lens.icon;
                  const active = idx === activeLensIdx;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => setActiveLensIdx(idx)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "bg-navy-deep text-gold-bright shadow-xs"
                          : "bg-cream text-navy-slate hover:bg-parchment hover:text-navy-deep"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                        {lang === "bn" ? lens.labelBn : lens.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p
                className={`mt-4 text-base leading-relaxed text-navy-deep sm:text-[1.18rem] ${
                  lang === "bn" ? "font-editorial-bn text-base sm:text-lg" : "font-editorial-body"
                }`}
              >
                {lang === "bn" ? activeLens.quoteBn : activeLens.quote}
              </p>

              <div className="mt-3.5 flex items-center justify-between text-xs">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-navy-muted">
                  CORE PHILOSOPHY · 0{activeLensIdx + 1} / 04
                </span>
                <Link
                  href={activeLens.linkHref}
                  className="inline-flex items-center gap-1 font-semibold text-gold-sovereign transition hover:text-navy-deep"
                >
                  <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                    {lang === "bn" ? activeLens.linkLabelBn : activeLens.linkLabel}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Three Sculpted Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/essays"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-navy-deep px-6 py-3.5 text-sm font-medium text-cream shadow-lg shadow-navy-deep/15 transition hover:-translate-y-0.5 hover:bg-navy-royal"
              >
                <FileText className="h-4 w-4 text-gold-bright" />
                <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                  {lang === "bn" ? "সর্বশেষ প্রবন্ধ পড়ুন" : "Read Latest Essays"}
                </span>
                <ArrowRight className="h-4 w-4 text-gold-bright transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/research"
                className="inline-flex items-center gap-2.5 rounded-sm border border-navy-deep/30 bg-ivory px-5 py-3.5 text-sm font-medium text-navy-deep transition hover:-translate-y-0.5 hover:border-gold-sovereign hover:bg-parchment/70"
              >
                <FlaskConical className="h-4 w-4 text-gold-sovereign" />
                <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                  {lang === "bn" ? "গবেষণা ও নীতিপত্র" : "Explore Research & Frameworks"}
                </span>
              </Link>

              <Link
                href="/books"
                className="inline-flex items-center gap-2.5 rounded-sm border border-gold-sovereign/55 bg-gold-sovereign/12 px-5 py-3.5 text-sm font-medium text-navy-deep transition hover:-translate-y-0.5 hover:bg-gold-sovereign/22"
              >
                <BookMarked className="h-4 w-4 text-gold-sovereign" />
                <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                  {lang === "bn" ? "বই ও প্রকাশনা" : "Books & Publications"}
                </span>
              </Link>
            </div>

            {/* Quiet Reading Experience Promises */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-navy-muted">
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="h-3.5 w-3.5 text-gold-sovereign" />
                {lang === "bn" ? "প্রতিটি প্রবন্ধে অডিও শোনার সুবিধা" : "Voice Audio Narration on Every Essay"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-sovereign" />
                {lang === "bn" ? "সম্পূর্ণ বিজ্ঞাপন ও পপ-আপ মুক্ত" : "Zero Ads · Zero Pop-ups · Pure Thought"}
              </span>
            </div>
          </div>

          {/* Right Bespoke Architectural Frontispiece Plate */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[460px]">
              {/* Subtle gold decorative backdrop frame offset */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 inset-0 rounded-sm border border-gold-sovereign/40"
              />

              <div className="relative overflow-hidden rounded-sm border border-gold-sovereign/60 bg-navy-deep shadow-2xl">
                {/* Museum Editorial Illustration */}
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/hero-civilization.jpg"
                    alt="Post-fossil zero-carbon civilization architectural plate depicting neoclassical colonnades, brass armillary sphere, and green hydrogen glass domes"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
                  />

                  {/* Subtle top-to-bottom luxury gradient vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-navy-deep/15" />

                  {/* Top Plate Caption Badge */}
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="rounded-sm border border-gold-bright/45 bg-navy-deep/80 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-gold-bright backdrop-blur-sm">
                      PLATE I · PRINCIPIA ENERGETICA
                    </span>
                    {/* Subtle animated orbital emblem */}
                    <svg
                      viewBox="0 0 44 44"
                      className="h-10 w-10 rounded-full bg-navy-deep/75 p-1 backdrop-blur-sm"
                      aria-hidden="true"
                    >
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        fill="none"
                        stroke="#DDB866"
                        strokeOpacity="0.45"
                        strokeDasharray="3 3"
                        className="animate-orbit-slow"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r="12"
                        fill="none"
                        stroke="#FAF7F0"
                        strokeOpacity="0.35"
                        className="animate-orbit-reverse"
                      />
                      <text
                        x="22"
                        y="25"
                        textAnchor="middle"
                        fill="#DDB866"
                        fontSize="8.5"
                        fontFamily="Georgia, serif"
                        fontWeight="600"
                      >
                        H₂
                      </text>
                    </svg>
                  </div>

                  {/* Frosted Bottom Intellectual Dossier Plaque */}
                  <div className="absolute inset-x-4 bottom-4 rounded-sm border border-gold-bright/35 bg-navy-deep/88 p-4 text-cream backdrop-blur-md">
                    <div className="grid grid-cols-3 divide-x divide-gold-bright/20 text-center">
                      <div className="px-2">
                        <p className="font-editorial-display text-2xl font-semibold text-gold-bright">
                          4
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-cream/70">
                          {lang === "bn" ? "মৌলিক তত্ত্ব" : "Frameworks"}
                        </p>
                      </div>
                      <div className="px-2">
                        <p className="font-editorial-display text-2xl font-semibold text-gold-bright">
                          4+3
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-cream/70">
                          {lang === "bn" ? "প্রকাশিত বই" : "Monographs"}
                        </p>
                      </div>
                      <div className="px-2">
                        <p className="font-editorial-display text-2xl font-semibold text-gold-bright">
                          EN·বাং
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-cream/70">
                          {lang === "bn" ? "দ্বিভাষিক" : "Bilingual"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-gold-bright/20 pt-2.5 text-[11px]">
                      <span className="text-cream/75">
                        {lang === "bn" ? "চলমান ফ্ল্যাগশিপ গবেষণা" : "Flagship Treatise"}
                      </span>
                      <Link
                        href="/research#principia-energetica"
                        className="font-semibold text-gold-bright underline decoration-gold-bright/40 underline-offset-4 hover:text-cream"
                      >
                        Principia Energetica →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Institutional & Works Prestige Ribbon */}
      <div className="border-t border-border-hairline bg-navy-deep py-3.5 text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-2 px-5 text-[11px] font-medium tracking-[0.16em] uppercase text-cream/80 sm:justify-between sm:px-8">
          {PRESTIGE_STRIP.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-2.5">
              {idx > 0 && <span className="hidden h-1 w-1 rotate-45 bg-gold-bright sm:inline-block" />}
              <span className="hover:text-gold-bright transition-colors">{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
