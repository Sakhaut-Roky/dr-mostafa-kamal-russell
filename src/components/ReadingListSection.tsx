"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Bookmark, Quote, ArrowUpRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useCms } from "@/context/CmsContext";
import type { ReadingDiscipline } from "@/data/readingList";

const DISCIPLINES: ("All" | ReadingDiscipline)[] = [
  "All",
  "Science & Energy",
  "Law & Statecraft",
  "Philosophy & Sufism",
  "World Literature",
];

export function ReadingListSection({ compact = false }: { compact?: boolean }) {
  const { lang } = useSite();
  const { curatedReadingList } = useCms();
  const [discipline, setDiscipline] = useState<"All" | ReadingDiscipline>("All");

  const filtered = curatedReadingList.filter(
    (b) => discipline === "All" || b.discipline === discipline
  );

  const visibleBooks = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section
      id="reading-list"
      className="border-b border-border-hairline bg-parchment/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header with Chapter 06 Curator Portrait */}
        <div className="grid items-center gap-8 border-b border-border-hairline pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-sovereign">
              {lang === "bn"
                ? "০৬ · দ্য পলিমাথ রিডিং লিস্ট"
                : "06 · THE POLYMATH READING LIST"}
            </p>
            <h2
              className={`mt-2.5 text-3xl font-semibold tracking-tight text-navy-deep sm:text-4xl lg:text-[2.7rem] ${
                lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
              }`}
            >
              {lang === "bn"
                ? "যে বইগুলো আমার চিন্তাকে গড়ে তুলেছে"
                : "Curated Reading & Intellectual Influences"}
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed text-navy-slate ${
                lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
              }`}
            >
              {lang === "bn"
                ? "বিজ্ঞান, দর্শন, আইন এবং বিশ্বসাহিত্যের নির্বাচিত কালজয়ী গ্রন্থসমূহ—সংক্ষিপ্ত রিভিউ ও ব্যক্তিগত পাঠ-অভিজ্ঞতাসহ।"
                : "An annotated library of enduring books across science, jurisprudence, mysticism, and world literature that have shaped my worldview."}
            </p>
            {compact && (
              <Link
                href="/reading-list"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-navy-deep underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
              >
                <span>{lang === "bn" ? "সম্পূর্ণ পাঠতালিকা" : "Full Curated Library"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <div className="lg:col-span-4">
            <div className="editorial-frame flex items-center gap-4 rounded-sm border border-border-strong bg-ivory p-3.5 shadow-sm">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/45">
                <Image
                  src="/images/russell/curator-portrait.jpg"
                  alt="Dr. Mohammad Mostafa Kamal Russell — Curator of The Polymath Reading List"
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                  CURATOR&apos;S NOTE
                </p>
                <p className="mt-1 font-editorial-body text-xs italic leading-relaxed text-navy-slate">
                  &ldquo;Reading across physics, law, Sufism, and literature prevents any single discipline from becoming a cage.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Discipline Filter Chips */}
        <div className="mt-8 flex flex-wrap gap-2">
          {DISCIPLINES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setDiscipline(item)}
              className={`rounded-sm px-3.5 py-2 text-xs font-medium transition ${
                discipline === item
                  ? "bg-navy-deep text-gold-bright"
                  : "border border-border-hairline bg-ivory text-navy-slate hover:border-gold-sovereign"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleBooks.map((book) => (
            <article
              key={book.id}
              id={book.id}
              className="editorial-frame group relative flex flex-col justify-between overflow-hidden rounded-sm border border-border-hairline bg-ivory p-6 pl-9 transition hover:-translate-y-0.5 hover:border-gold-sovereign/75 hover:shadow-lg"
            >
              {/* Colored Tactile Hardcover Spine Strip with Gold Emboss Line */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-3 border-r border-gold-bright/35 transition-all group-hover:w-3.5"
                style={{ backgroundColor: book.spineColor }}
              />

              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-sovereign">
                    <Bookmark className="h-3 w-3" />
                    {lang === "bn" ? book.disciplineBn : book.discipline}
                  </span>
                  <span className="font-mono text-[11px] text-navy-muted">{book.year}</span>
                </div>

                <h3 className="mt-3 font-editorial-display text-2xl font-semibold leading-snug text-navy-deep">
                  {book.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-navy-muted">by {book.author}</p>

                <p
                  className={`mt-4 text-sm leading-relaxed text-navy-slate ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                  }`}
                >
                  {lang === "bn" ? book.russellReviewBn : book.russellReview}
                </p>
              </div>

              <div className="mt-5 border-t border-border-hairline pt-4">
                <div className="flex items-start gap-2">
                  <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-sovereign" />
                  <p className="font-editorial-body text-xs italic leading-relaxed text-navy-deep">
                    &ldquo;{book.keyQuote}&rdquo;
                  </p>
                </div>
                <p className="mt-3 text-[11px] text-navy-muted">
                  <span className="font-semibold text-navy-royal">Why read: </span>
                  {book.whyRead}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
