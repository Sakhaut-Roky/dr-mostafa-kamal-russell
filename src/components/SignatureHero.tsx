"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookMarked, FileText, FlaskConical, Headphones, ShieldCheck } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export function SignatureHero() {
  const { lang } = useSite();

  return (
    <section className="editorial-paper relative overflow-hidden border-b border-border-hairline">
      {/* Decorative architectural hairline grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 25%, rgba(181,142,67,0.14) 0%, transparent 55%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-22 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity & Vision Column */}
          <div className="lg:col-span-7">
            {/* Fourfold Polymath Credential Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-sm border border-gold-sovereign/35 bg-ivory/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-royal shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-sovereign" />
              <span className={lang === "bn" ? "font-editorial-bn tracking-normal text-xs" : ""}>
                {lang === "bn"
                  ? "জ্বালানি বিজ্ঞানী · আন্তর্জাতিক জ্বালানি আইন বিশেষজ্ঞ · নীতিনির্ধারক · লেখক"
                  : "Energy Scientist · International Energy Lawyer · Policymaker · Author"}
              </span>
            </div>

            {/* Monumental Name */}
            <h1
              className={`mt-6 text-4xl font-semibold leading-[1.06] tracking-tight text-navy-deep sm:text-5xl lg:text-[3.55rem] ${
                lang === "bn" ? "font-editorial-bn leading-[1.22] text-3xl sm:text-5xl" : "font-editorial-display"
              }`}
            >
              {lang === "bn" ? (
                <>
                  ড. প্রকৌশলী অ্যাডভোকেট{" "}
                  <span className="text-navy-royal">মোহাম্মদ মোস্তফা কামাল রাসেল</span>
                </>
              ) : (
                <>
                  Dr. Engineer Advocate{" "}
                  <span className="block text-navy-royal">
                    Mohammad Mostafa Kamal Russell
                  </span>
                </>
              )}
            </h1>

            {/* Subtle parallel subtitle */}
            <p
              className={`mt-3 text-sm tracking-wide text-gold-sovereign ${
                lang === "bn" ? "font-editorial-display text-base italic" : "font-editorial-bn text-sm"
              }`}
            >
              {lang === "bn"
                ? "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell"
                : "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল"}
            </p>

            {/* Vision Statement */}
            <div className="mt-7 border-l-2 border-gold-sovereign pl-5">
              <p
                className={`max-w-2xl text-lg leading-relaxed text-navy-slate sm:text-[1.24rem] ${
                  lang === "bn" ? "font-editorial-bn text-base sm:text-lg" : "font-editorial-body"
                }`}
              >
                {lang === "bn"
                  ? "জীবাশ্ম জ্বালানি-পরবর্তী মানবসভ্যতা, জিরো-কার্বন অবকাঠামো এবং ন্যায়ভিত্তিক আন্তর্জাতিক জ্বালানি আইনের রূপরেখা নির্মাণে নিবেদিত। বিজ্ঞান, আইন, দর্শন ও সাহিত্যের সমন্বয়ে আগামীর শতাব্দীর জন্য জ্ঞান ও যুক্তির এক স্বাধীন মঞ্চ।"
                  : "Architecting the scientific, legal, and philosophical foundations of a post-fossil-fuel human civilization—uniting green hydrogen engineering, zero-carbon infrastructure, and international energy law with timeless reason and literary inquiry."}
              </p>
            </div>

            {/* Three Explicit Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/essays"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-navy-deep px-5 py-3.5 text-sm font-medium text-cream shadow-md transition hover:bg-navy-royal"
              >
                <FileText className="h-4 w-4 text-gold-bright" />
                <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                  {lang === "bn" ? "সর্বশেষ প্রবন্ধ পড়ুন" : "Read Latest Essays"}
                </span>
                <ArrowRight className="h-4 w-4 text-gold-bright transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/research"
                className="inline-flex items-center gap-2.5 rounded-sm border border-navy-deep/25 bg-ivory px-5 py-3.5 text-sm font-medium text-navy-deep transition hover:border-gold-sovereign hover:bg-parchment/60"
              >
                <FlaskConical className="h-4 w-4 text-gold-sovereign" />
                <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                  {lang === "bn" ? "গবেষণা ও তত্ত্ব দেখুন" : "Explore Research & Frameworks"}
                </span>
              </Link>

              <Link
                href="/books"
                className="inline-flex items-center gap-2.5 rounded-sm border border-gold-sovereign/50 bg-gold-sovereign/10 px-5 py-3.5 text-sm font-medium text-navy-deep transition hover:bg-gold-sovereign/20"
              >
                <BookMarked className="h-4 w-4 text-gold-sovereign" />
                <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                  {lang === "bn" ? "বই ও প্রকাশনা" : "Books & Publications"}
                </span>
              </Link>
            </div>

            {/* Quiet Reading Standards Strip */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-navy-muted">
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="h-3.5 w-3.5 text-gold-sovereign" />
                {lang === "bn" ? "প্রতিটি প্রবন্ধে অডিও শোনার সুবিধা" : "Built-in Audio Narration on Every Essay"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-sovereign" />
                {lang === "bn" ? "সম্পূর্ণ বিজ্ঞাপন ও পপ-আপ মুক্ত" : "Ad-Free & Algorithm-Free Sanctuary"}
              </span>
            </div>
          </div>

          {/* Right Signature Dossier & Thermodynamic Blueprint Visual */}
          <div className="lg:col-span-5">
            <div className="navy-blueprint relative overflow-hidden rounded-sm border border-gold-sovereign/40 p-6 text-cream shadow-2xl sm:p-8">
              {/* Inner gold frame corner lines */}
              <div className="pointer-events-none absolute inset-3 border border-gold-bright/15" />

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-gold-bright/20 pb-3.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-bright">
                    {lang === "bn" ? "পলিমাথ ইন্টেলেকচুয়াল ডসিয়ের" : "POLYMATH INTELLECTUAL DOSSIER"}
                  </span>
                  <span className="font-mono text-[10px] text-cream/60">EST. ARCHIVE · 2026</span>
                </div>

                {/* Bespoke Geometric Civilization & Proton Synthesis Diagram */}
                <div className="my-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 320 200"
                    className="h-44 w-full max-w-[320px]"
                    role="img"
                    aria-label="Thermodynamic and Jurisprudential Synthesis Diagram"
                  >
                    <defs>
                      <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#D4AF61" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#D4AF61" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <circle cx="160" cy="100" r="82" fill="url(#goldGlow)" />
                    {/* Outer orbital rings */}
                    <circle
                      cx="160"
                      cy="100"
                      r="74"
                      fill="none"
                      stroke="#D4AF61"
                      strokeOpacity="0.32"
                      strokeDasharray="3 4"
                    />
                    <ellipse
                      cx="160"
                      cy="100"
                      rx="116"
                      ry="44"
                      fill="none"
                      stroke="#D4AF61"
                      strokeOpacity="0.45"
                      transform="rotate(-18 160 100)"
                    />
                    <ellipse
                      cx="160"
                      cy="100"
                      rx="116"
                      ry="44"
                      fill="none"
                      stroke="#FAF8F3"
                      strokeOpacity="0.22"
                      transform="rotate(18 160 100)"
                    />
                    {/* Four cardinal pillars connecting lines */}
                    <line x1="160" y1="22" x2="160" y2="178" stroke="#D4AF61" strokeOpacity="0.22" />
                    <line x1="40" y1="100" x2="280" y2="100" stroke="#D4AF61" strokeOpacity="0.22" />

                    {/* Center Core Seal */}
                    <circle cx="160" cy="100" r="26" fill="#0A192F" stroke="#D4AF61" strokeWidth="1.4" />
                    <circle cx="160" cy="100" r="20" fill="none" stroke="#D4AF61" strokeOpacity="0.4" />
                    <text
                      x="160"
                      y="97"
                      textAnchor="middle"
                      fill="#D4AF61"
                      fontSize="11"
                      fontFamily="Georgia, serif"
                      fontWeight="600"
                    >
                      H₂ · LEX
                    </text>
                    <text
                      x="160"
                      y="109"
                      textAnchor="middle"
                      fill="#FAF8F3"
                      fillOpacity="0.7"
                      fontSize="6.5"
                      letterSpacing="1.6"
                    >
                      SYNTHESIS
                    </text>

                    {/* Pillar Nodes */}
                    <g>
                      <circle cx="160" cy="26" r="4" fill="#D4AF61" />
                      <text x="160" y="14" textAnchor="middle" fill="#FAF8F3" fontSize="8.5" letterSpacing="1.4">
                        ENERGY SCIENCE
                      </text>
                    </g>
                    <g>
                      <circle cx="276" cy="100" r="4" fill="#D4AF61" />
                      <text x="276" y="88" textAnchor="end" fill="#FAF8F3" fontSize="8" letterSpacing="1.1">
                        ENERGY LAW
                      </text>
                    </g>
                    <g>
                      <circle cx="160" cy="174" r="4" fill="#D4AF61" />
                      <text x="160" y="191" textAnchor="middle" fill="#FAF8F3" fontSize="8.5" letterSpacing="1.4">
                        PHILOSOPHY &amp; SUFISM
                      </text>
                    </g>
                    <g>
                      <circle cx="44" cy="100" r="4" fill="#D4AF61" />
                      <text x="44" y="88" textAnchor="start" fill="#FAF8F3" fontSize="8" letterSpacing="1.1">
                        LITERATURE
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Four Core Intellectual Metrics */}
                <div className="grid grid-cols-2 gap-3 border-t border-gold-bright/20 pt-5">
                  <div className="rounded-sm bg-cream/5 px-3.5 py-2.5">
                    <p className="font-editorial-display text-2xl font-semibold text-gold-bright">
                      4 Pillars
                    </p>
                    <p className="text-[11px] text-cream/70">
                      {lang === "bn" ? "মৌলিক তাত্ত্বিক ও নীতি কাঠামো" : "Flagship Research Models"}
                    </p>
                  </div>
                  <div className="rounded-sm bg-cream/5 px-3.5 py-2.5">
                    <p className="font-editorial-display text-2xl font-semibold text-gold-bright">
                      4 + 3
                    </p>
                    <p className="text-[11px] text-cream/70">
                      {lang === "bn" ? "প্রকাশিত ও আসন্ন মনোগ্রাফ" : "Published & Forthcoming Books"}
                    </p>
                  </div>
                  <div className="rounded-sm bg-cream/5 px-3.5 py-2.5">
                    <p className="font-editorial-display text-2xl font-semibold text-gold-bright">
                      EN · বাংলা
                    </p>
                    <p className="text-[11px] text-cream/70">
                      {lang === "bn" ? "সমান্তরাল দ্বিভাষিক প্রবন্ধ" : "Parallel Bilingual Essays"}
                    </p>
                  </div>
                  <div className="rounded-sm bg-cream/5 px-3.5 py-2.5">
                    <p className="font-editorial-display text-2xl font-semibold text-gold-bright">
                      PDF Briefs
                    </p>
                    <p className="text-[11px] text-cream/70">
                      {lang === "bn" ? "রেফারেন্সযোগ্য পলিসি ব্রিফ" : "Citable Global Whitepapers"}
                    </p>
                  </div>
                </div>

                {/* Latest Featured Monograph Teaser */}
                <div className="mt-5 flex items-center justify-between border-t border-gold-bright/20 pt-4 text-xs">
                  <span className="text-cream/70">
                    {lang === "bn" ? "চলমান ফ্ল্যাগশিপ কাজ:" : "Current Flagship Treatise:"}
                  </span>
                  <Link
                    href="/research#principia-energetica"
                    className="font-medium text-gold-bright underline decoration-gold-bright/40 underline-offset-4 hover:text-cream"
                  >
                    Principia Energetica →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
