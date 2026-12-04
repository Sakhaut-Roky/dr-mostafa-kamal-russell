"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Clock,
  Languages,
  Share2,
  BookOpen,
  Maximize2,
  Minimize2,
  ArrowRight,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useEssays } from "@/context/EssaysContext";
import type { Essay } from "@/data/essays";
import { AudioNarrationPlayer } from "@/components/AudioNarrationPlayer";

export function EssayReader({ essay }: { essay: Essay }) {
  const { lang, setLang, showToast } = useSite();
  const { publishedEssays } = useEssays();
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [focusMode, setFocusMode] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop || document.body.scrollTop;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(100, Math.round((scrollTop / max) * 100)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const allParagraphs = useMemo(
    () =>
      essay.sections.flatMap((sec) =>
        lang === "bn"
          ? [sec.headingBn, ...sec.paragraphsBn]
          : [sec.heading, ...sec.paragraphs]
      ),
    [essay, lang]
  );

  const related = publishedEssays
    .filter((e) => e.slug !== essay.slug)
    .sort((a, b) => (a.category === essay.category ? -1 : b.category === essay.category ? 1 : 0))
    .slice(0, 2);

  const textSizeClass =
    fontSize === "sm"
      ? "text-base leading-[1.85]"
      : fontSize === "lg"
      ? "text-xl leading-[1.95]"
      : "text-[18px] leading-[1.9]";

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      await navigator.clipboard.writeText(url);
      showToast(lang === "bn" ? "প্রবন্ধের লিংক কপি করা হয়েছে" : "Essay link copied to clipboard");
    } catch {
      showToast("Link ready to share");
    }
  };

  return (
    <div className="relative bg-cream">
      {/* Top Gold Reading Progress Indicator */}
      <div className="fixed left-0 top-0 z-50 h-[3px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-navy-deep via-gold-sovereign to-gold-bright transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        {/* Top Breadcrumb & Reading Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-6">
          <Link
            href="/essays"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-slate transition hover:text-navy-deep"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold-sovereign" />
            <span>{lang === "bn" ? "সকল প্রবন্ধে ফিরে যান" : "Back to Essays Archive"}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {/* Parallel Language Switch inside Article */}
            <div className="inline-flex items-center rounded-sm border border-border-strong bg-ivory p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`inline-flex items-center gap-1 rounded-[2px] px-3 py-1 font-medium transition ${
                  lang === "en" ? "bg-navy-deep text-gold-bright" : "text-navy-slate"
                }`}
              >
                <Languages className="h-3 w-3" />
                <span>English</span>
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`rounded-[2px] px-3 py-1 font-editorial-bn font-medium transition ${
                  lang === "bn" ? "bg-navy-deep text-gold-bright" : "text-navy-slate"
                }`}
              >
                বাংলা সংস্করণ
              </button>
            </div>

            {/* Font Size Control */}
            <div className="inline-flex items-center rounded-sm border border-border-hairline bg-ivory p-0.5 text-xs">
              {(["sm", "md", "lg"] as const).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`rounded-[2px] px-2.5 py-1 font-serif transition ${
                    fontSize === sz
                      ? "bg-navy-deep text-cream"
                      : "text-navy-slate hover:text-navy-deep"
                  }`}
                >
                  {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
                </button>
              ))}
            </div>

            {/* Focus Mode Toggle */}
            <button
              type="button"
              onClick={() => setFocusMode((v) => !v)}
              className="hidden items-center gap-1.5 rounded-sm border border-border-hairline bg-ivory px-3 py-1.5 text-xs font-medium text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep lg:inline-flex"
            >
              {focusMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span>{focusMode ? "Exit Focus" : "Focus Mode"}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-sm border border-border-hairline bg-ivory px-3 py-1.5 text-xs font-medium text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
            >
              <Share2 className="h-3.5 w-3.5 text-gold-sovereign" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div
          className={`mt-10 grid gap-12 ${
            focusMode ? "mx-auto max-w-3xl grid-cols-1" : "lg:grid-cols-12"
          }`}
        >
          {/* Sticky Desktop Table of Contents */}
          {!focusMode && (
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-sm border border-border-hairline bg-ivory p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                    {lang === "bn" ? "প্রবন্ধের অনুচ্ছেদ" : "ESSAY OUTLINE"}
                  </p>
                  <nav className="mt-3 space-y-2">
                    {essay.sections.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className={`block text-xs leading-snug text-navy-slate transition hover:text-gold-sovereign ${
                          lang === "bn" ? "font-editorial-bn" : ""
                        }`}
                      >
                        {lang === "bn" ? sec.headingBn : sec.heading}
                      </a>
                    ))}
                  </nav>

                  <div className="mt-5 border-t border-border-hairline pt-3 text-[11px] text-navy-muted">
                    <div className="flex items-center justify-between">
                      <span>Reading Progress</span>
                      <span className="font-mono font-semibold text-navy-deep">{progress}%</span>
                    </div>
                    <div className="mt-1.5 h-1 w-full rounded-full bg-parchment">
                      <div
                        className="h-full rounded-full bg-gold-sovereign"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-sm border border-border-hairline bg-parchment/60 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-muted">
                    TOPICS INDEXED
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {essay.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-sm border border-border-hairline bg-ivory px-2 py-0.5 text-[11px] text-navy-slate"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Essay Body Sanctuary */}
          <div className={focusMode ? "" : "lg:col-span-9 lg:max-w-3xl"}>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono font-semibold text-gold-sovereign">{essay.number}</span>
              <span className="text-border-strong">·</span>
              <span className="font-semibold uppercase tracking-[0.16em] text-navy-royal">
                {lang === "bn" ? essay.categoryBn : essay.category}
              </span>
              <span className="text-border-strong">·</span>
              <span className="inline-flex items-center gap-1 text-navy-muted">
                <Clock className="h-3.5 w-3.5 text-gold-sovereign" />
                {lang === "bn" ? essay.readTimeLabelBn : essay.readTimeLabel}
              </span>
            </div>

            <h1
              className={`mt-4 text-3xl font-semibold leading-tight text-navy-deep sm:text-5xl ${
                lang === "bn" ? "font-editorial-bn leading-snug text-2xl sm:text-4xl" : "font-editorial-display"
              }`}
            >
              {lang === "bn" ? essay.titleBn : essay.title}
            </h1>

            <p
              className={`mt-4 text-lg leading-relaxed text-navy-slate sm:text-xl ${
                lang === "bn" ? "font-editorial-bn text-base sm:text-lg" : "font-editorial-body italic"
              }`}
            >
              {lang === "bn" ? essay.subtitleBn : essay.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-y border-border-hairline py-3.5 text-xs text-navy-muted">
              <div className="flex items-center gap-2.5">
                <div className="relative h-8 w-8 overflow-hidden rounded-full border border-gold-sovereign/50">
                  <Image
                    src="/images/russell/author-portrait.jpg"
                    alt="Dr. Mohammad Mostafa Kamal Russell"
                    fill
                    sizes="32px"
                    className="object-cover object-top"
                  />
                </div>
                <span className={`font-medium text-navy-deep ${lang === "bn" ? "font-editorial-bn" : ""}`}>
                  {lang === "bn"
                    ? "লেখক: ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল"
                    : "By Dr. Engineer Advocate Mohammad Mostafa Kamal Russell"}
                </span>
              </div>
              <span>
                {lang === "bn" ? essay.publishedDateBn : essay.publishedDate} ·{" "}
                {lang === "bn" ? "প্রমিত বাংলা সংস্করণ" : "English Edition"}
              </span>
            </div>

            {/* Essay Featured Chapter Photograph */}
            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-sm border border-border-strong bg-navy-deep shadow-md">
              <Image
                src={essay.coverImage}
                alt={essay.coverAlt}
                fill
                priority
                unoptimized={
                  essay.coverImage.startsWith("data:") || essay.coverImage.startsWith("http")
                }
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover object-top"
              />
            </div>

            {/* Audio Narration Player */}
            <AudioNarrationPlayer
              key={`${essay.slug}-${lang}`}
              title={lang === "bn" ? essay.titleBn : essay.title}
              paragraphs={allParagraphs}
              durationLabel={essay.audioDuration}
              lang={lang}
            />

            {/* Optional Epigraph */}
            {essay.epigraph && (
              <blockquote className="my-8 border-y border-gold-sovereign/30 bg-ivory px-6 py-5 text-center">
                <p className="font-editorial-display text-xl italic text-navy-deep sm:text-2xl">
                  &ldquo;{essay.epigraph.text}&rdquo;
                </p>
                <footer className="mt-2 text-xs uppercase tracking-[0.18em] text-gold-sovereign">
                  — {essay.epigraph.author}
                </footer>
              </blockquote>
            )}

            {/* Essay Sections */}
            <div className="mt-8 space-y-12">
              {essay.sections.map((section, sIdx) => {
                const paragraphs = lang === "bn" ? section.paragraphsBn : section.paragraphs;
                const quote = lang === "bn" ? section.pullQuoteBn : section.pullQuote;
                return (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2
                      className={`text-2xl font-semibold text-navy-deep sm:text-3xl ${
                        lang === "bn" ? "font-editorial-bn text-xl sm:text-2xl" : "font-editorial-display"
                      }`}
                    >
                      {lang === "bn" ? section.headingBn : section.heading}
                    </h2>

                    <div className="mt-5 space-y-5">
                      {paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className={`text-navy-deep/90 ${textSizeClass} ${
                            lang === "bn"
                              ? "font-editorial-bn"
                              : `font-editorial-body ${sIdx === 0 && pIdx === 0 ? "essay-dropcap" : ""}`
                          }`}
                        >
                          {para}
                        </p>
                      ))}
                    </div>

                    {quote && (
                      <blockquote className="my-8 border-l-2 border-gold-sovereign bg-ivory px-6 py-5">
                        <p
                          className={`text-lg leading-relaxed text-navy-deep sm:text-xl ${
                            lang === "bn"
                              ? "font-editorial-bn"
                              : "font-editorial-display text-2xl italic"
                          }`}
                        >
                          &ldquo;{quote}&rdquo;
                        </p>
                      </blockquote>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Author End-Note & Dispatch CTA */}
            <div className="mt-14 rounded-sm border border-border-strong bg-ivory p-6 sm:p-8">
              <div className="flex flex-col items-start gap-5 sm:flex-row">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/60 shadow-sm">
                  <Image
                    src="/images/russell/author-portrait.jpg"
                    alt="Dr. Engineer Advocate Mohammad Mostafa Kamal Russell"
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                    {lang === "bn" ? "লেখক পরিচিতি" : "ABOUT THE AUTHOR"}
                  </p>
                  <p
                    className={`mt-1 text-xl font-semibold text-navy-deep ${
                      lang === "bn" ? "font-editorial-bn text-lg" : "font-editorial-display"
                    }`}
                  >
                    {lang === "bn"
                      ? "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল"
                      : "Dr. Engineer Advocate Mohammad Mostafa Kamal Russell"}
                  </p>
                  <p
                    className={`mt-2 text-sm leading-relaxed text-navy-slate ${
                      lang === "bn" ? "font-editorial-bn" : "font-editorial-body"
                    }`}
                  >
                    {lang === "bn"
                      ? "জ্বালানি বিজ্ঞানী, আন্তর্জাতিক জ্বালানি আইন বিশেষজ্ঞ, নীতিনির্ধারক ও লেখক—জীবাশ্ম-পরবর্তী সভ্যতা, গ্রিন হাইড্রোজেন, আন্তর্জাতিক জ্বালানি আইন, দর্শন ও সাহিত্য নিয়ে কাজ করছেন।"
                      : "Energy Scientist, International Energy Law Specialist, Policymaker, and Author writing on post-fossil civilization, green hydrogen, international energy jurisprudence, philosophy, and literature."}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs">
                    <Link
                      href="/#newsletter"
                      className="inline-flex items-center gap-1.5 rounded-sm bg-navy-deep px-4 py-2 font-medium text-cream hover:bg-navy-royal"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-gold-bright" />
                      <span>Subscribe to Civilization Dispatch</span>
                    </Link>
                    <Link
                      href="/research"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-cream px-4 py-2 font-medium text-navy-deep hover:border-gold-sovereign"
                    >
                      <span>Explore Related Whitepapers</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Essays */}
            <div className="mt-14 border-t border-border-hairline pt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                {lang === "bn" ? "পরবর্তী পাঠ" : "CONTINUE READING"}
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/essays/${item.slug}`}
                    className="group rounded-sm border border-border-hairline bg-ivory p-5 transition hover:border-gold-sovereign"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-sovereign">
                      {lang === "bn" ? item.categoryBn : item.category}
                    </span>
                    <h3
                      className={`mt-2 text-lg font-semibold text-navy-deep group-hover:text-navy-royal ${
                        lang === "bn" ? "font-editorial-bn" : "font-editorial-display text-xl"
                      }`}
                    >
                      {lang === "bn" ? item.titleBn : item.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-navy-muted group-hover:text-gold-sovereign">
                      <span>{lang === "bn" ? item.readTimeLabelBn : item.readTimeLabel}</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
