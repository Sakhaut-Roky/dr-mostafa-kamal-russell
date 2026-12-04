"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Headphones, ArrowRight, ArrowUpRight, Languages } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useEssays } from "@/context/EssaysContext";
import { ESSAY_CATEGORIES, type EssayCategory } from "@/data/essays";

export function EssaysSection({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useSite();
  const { publishedEssays: essays } = useEssays();
  const [selectedCategory, setSelectedCategory] = useState<"All" | EssayCategory>("All");

  const filtered = essays.filter(
    (e) => selectedCategory === "All" || e.category === selectedCategory
  );

  const featuredEssay =
    selectedCategory === "All"
      ? filtered.find((e) => e.featured) ?? filtered[0]
      : filtered[0];

  const remainingEssays = filtered.filter((e) => e.slug !== featuredEssay?.slug);
  const displayedRemaining = compact ? remainingEssays.slice(0, 6) : remainingEssays;

  return (
    <section id="essays" className="border-b border-border-hairline bg-ivory py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header + Parallel Bilingual Archive Switch */}
        <div className="flex flex-col justify-between gap-6 border-b border-border-hairline pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-sovereign">
              {lang === "bn"
                ? "০৩ · দীর্ঘ ও কালজয়ী প্রবন্ধ সংকলন"
                : "03 · LONG-FORM EVERGREEN ESSAYS — THE CORE BLOG"}
            </p>
            <h2
              className={`mt-2.5 text-3xl font-semibold tracking-tight text-navy-deep sm:text-4xl lg:text-[2.7rem] ${
                lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
              }`}
            >
              {lang === "bn"
                ? "গভীর ও চিরায়ত মননশীল প্রবন্ধ (প্রমিত বাংলা ও ইংরেজি)"
                : "Evergreen Essays Across Science, Law, Philosophy & Letters"}
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed text-navy-slate ${
                lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
              }`}
            >
              {lang === "bn"
                ? "প্রতিটি অধ্যায় ও প্রবন্ধের সাথে লেখকের প্রাসঙ্গিক আলোকচিত্র, ইংরেজি ও প্রমিত বাংলা সংস্করণ এবং অডিও শোনার সুবিধা।"
                : "Unhurried evergreen inquiries organized across four intellectual pillars—featuring author chapter photography, parallel English & Standard Bengali editions, and built-in audio narration."}
            </p>
          </div>

          {/* Dedicated Parallel Edition Switcher */}
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="inline-flex items-center gap-1 rounded-sm border border-border-strong bg-cream p-1">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-semibold transition ${
                  lang === "en"
                    ? "bg-navy-deep text-gold-bright shadow-xs"
                    : "text-navy-slate hover:text-navy-deep"
                }`}
              >
                <Languages className="h-3.5 w-3.5" />
                <span>English Main Archive</span>
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] px-3.5 py-2 font-editorial-bn text-xs font-semibold transition ${
                  lang === "bn"
                    ? "bg-navy-deep text-gold-bright shadow-xs"
                    : "text-navy-slate hover:text-navy-deep"
                }`}
              >
                <span>প্রমিত বাংলা আর্কাইভ</span>
              </button>
            </div>
            {compact && (
              <Link
                href="/essays"
                className="inline-flex items-center gap-1 text-xs font-medium text-navy-royal underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
              >
                <span>{lang === "bn" ? "সকল প্রবন্ধ দেখুন" : "View All Essays"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Four Pillars Category Selector */}
        <div className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`cursor-pointer rounded-sm border px-4 py-3 text-left transition ${
              selectedCategory === "All"
                ? "border-navy-deep bg-navy-deep text-cream shadow-sm"
                : "border-border-hairline bg-cream/70 text-navy-deep hover:border-gold-sovereign"
            }`}
          >
            <p
              className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                selectedCategory === "All" ? "text-gold-bright" : "text-gold-sovereign"
              }`}
            >
              {lang === "bn" ? "সব বিভাগ" : "ALL PILLARS"}
            </p>
            <p className={`mt-1 text-sm font-semibold ${lang === "bn" ? "font-editorial-bn" : ""}`}>
              {lang === "bn" ? `সকল প্রবন্ধ (${essays.length})` : `All Essays (${essays.length})`}
            </p>
          </button>

          {ESSAY_CATEGORIES.map((cat, idx) => {
            const active = selectedCategory === cat.id;
            const count = essays.filter((e) => e.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`cursor-pointer rounded-sm border px-4 py-3 text-left transition ${
                  active
                    ? "border-navy-deep bg-navy-deep text-cream shadow-sm"
                    : "border-border-hairline bg-cream/70 text-navy-deep hover:border-gold-sovereign"
                }`}
              >
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    active ? "text-gold-bright" : "text-gold-sovereign"
                  }`}
                >
                  0{idx + 1} · {count} Essays
                </p>
                <p
                  className={`mt-1 text-sm font-semibold leading-snug ${
                    lang === "bn" ? "font-editorial-bn" : ""
                  }`}
                >
                  {lang === "bn" ? cat.labelBn : cat.shortLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Featured Lead Essay with Dr. Russell's Chapter Photo */}
        {featuredEssay && (
          <article className="editorial-frame mt-10 overflow-hidden rounded-sm border border-border-strong bg-cream shadow-md transition hover:border-gold-sovereign">
            <div className="grid lg:grid-cols-12">
              <div className="p-7 sm:p-10 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-sm bg-navy-deep px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
                    {lang === "bn" ? "নির্বাচিত মূল প্রবন্ধ" : "FEATURED EVERGREEN ESSAY"}
                  </span>
                  <span className="font-semibold uppercase tracking-[0.16em] text-gold-sovereign">
                    {lang === "bn" ? featuredEssay.categoryBn : featuredEssay.category}
                  </span>
                </div>

                <Link href={`/essays/${featuredEssay.slug}`} className="group block">
                  <h3
                    className={`mt-4 text-2xl font-semibold leading-tight text-navy-deep transition group-hover:text-navy-royal sm:text-4xl ${
                      lang === "bn"
                        ? "font-editorial-bn leading-snug text-2xl sm:text-3xl"
                        : "font-editorial-display"
                    }`}
                  >
                    {lang === "bn" ? featuredEssay.titleBn : featuredEssay.title}
                  </h3>
                </Link>

                <p
                  className={`mt-3 text-base leading-relaxed text-navy-slate ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
                  }`}
                >
                  {lang === "bn" ? featuredEssay.excerptBn : featuredEssay.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-navy-muted">
                  <span>
                    {lang === "bn" ? featuredEssay.publishedDateBn : featuredEssay.publishedDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-navy-deep">
                    <Clock className="h-3.5 w-3.5 text-gold-sovereign" />
                    {lang === "bn" ? featuredEssay.readTimeLabelBn : featuredEssay.readTimeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-navy-deep">
                    <Headphones className="h-3.5 w-3.5 text-gold-sovereign" />
                    {lang === "bn"
                      ? `অডিও সংস্করণ (${featuredEssay.audioDuration})`
                      : `Audio Version (${featuredEssay.audioDuration})`}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/essays/${featuredEssay.slug}`}
                    className="group inline-flex items-center gap-2 rounded-sm bg-navy-deep px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream transition hover:bg-navy-royal"
                  >
                    <span className={lang === "bn" ? "font-editorial-bn tracking-normal text-sm" : ""}>
                      {lang === "bn" ? "সম্পূর্ণ প্রবন্ধ পড়ুন" : "Read Full Essay"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-gold-bright transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={`/essays/${featuredEssay.slug}#audio-player`}
                    className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-ivory px-4 py-2.5 text-xs font-medium text-navy-deep transition hover:border-gold-sovereign"
                  >
                    <Headphones className="h-3.5 w-3.5 text-gold-sovereign" />
                    <span>{lang === "bn" ? "অডিও শুনুন" : "Listen Now"}</span>
                  </Link>
                </div>
              </div>

              {/* Right Featured Photo + Epigraph Panel */}
              <div className="navy-blueprint flex flex-col justify-between border-t border-gold-sovereign/30 text-cream lg:col-span-5 lg:border-l lg:border-t-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-gold-bright/25">
                  <Image
                    src={featuredEssay.coverImage}
                    alt={featuredEssay.coverAlt}
                    fill
                    unoptimized={
                      featuredEssay.coverImage.startsWith("data:") ||
                      featuredEssay.coverImage.startsWith("http")
                    }
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-bright">
                    {featuredEssay.number} · BILINGUAL EDITION
                  </p>
                  <p className="mt-2.5 font-editorial-display text-lg italic leading-relaxed text-cream/90">
                    &ldquo;
                    {featuredEssay.epigraph?.text ??
                      "True scholarship builds bridges between physical reality, moral law, and the human spirit."}
                    &rdquo;
                  </p>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Remaining Evergreen Essays Grid — Every Essay Paired with Dr. Russell's Curated Photo */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedRemaining.map((essay) => (
            <article
              key={essay.slug}
              className="editorial-frame group flex flex-col justify-between overflow-hidden rounded-sm border border-border-hairline bg-cream/75 transition hover:-translate-y-0.5 hover:border-gold-sovereign/75 hover:bg-cream hover:shadow-lg"
            >
              <div>
                {/* Essay Chapter Image */}
                <Link
                  href={`/essays/${essay.slug}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-border-hairline bg-navy-deep"
                >
                  <Image
                    src={essay.coverImage}
                    alt={essay.coverAlt}
                    fill
                    unoptimized={
                      essay.coverImage.startsWith("data:") || essay.coverImage.startsWith("http")
                    }
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-sm border border-gold-bright/40 bg-navy-deep/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-gold-bright backdrop-blur-xs">
                    {essay.number}
                  </span>
                </Link>

                <div className="p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-sovereign">
                    {lang === "bn" ? essay.categoryBn : essay.category}
                  </span>

                  <Link href={`/essays/${essay.slug}`} className="block">
                    <h3
                      className={`mt-2 text-xl font-semibold leading-snug text-navy-deep transition group-hover:text-navy-royal ${
                        lang === "bn"
                          ? "font-editorial-bn text-lg"
                          : "font-editorial-display text-2xl"
                      }`}
                    >
                      {lang === "bn" ? essay.titleBn : essay.title}
                    </h3>
                  </Link>

                  <p
                    className={`mt-2.5 line-clamp-3 text-sm leading-relaxed text-navy-slate ${
                      lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                    }`}
                  >
                    {lang === "bn" ? essay.excerptBn : essay.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline px-5 py-3.5 text-xs">
                <div className="flex items-center gap-3.5 text-navy-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-gold-sovereign" />
                    {lang === "bn" ? essay.readTimeLabelBn : essay.readTimeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Headphones className="h-3.5 w-3.5 text-gold-sovereign" />
                    {essay.audioDuration}
                  </span>
                </div>

                <Link
                  href={`/essays/${essay.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-navy-deep transition group-hover:text-gold-sovereign"
                >
                  <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                    {lang === "bn" ? "পড়ুন" : "Read Essay"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
