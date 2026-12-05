"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ExternalLink,
  ListOrdered,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Eye,
  X,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useCms } from "@/context/CmsContext";
import type { BookItem } from "@/data/books";
import { EditorialReveal } from "@/components/EditorialReveal";

function CoverEmblem({ type, color }: { type: BookItem["coverTheme"]["emblem"]; color: string }) {
  if (type === "carbon") {
    return (
      <svg viewBox="0 0 80 80" className="h-12 w-12" aria-hidden="true">
        <polygon points="40,10 66,25 66,55 40,70 14,55 14,25" fill="none" stroke={color} strokeWidth="1.5" />
        <circle cx="40" cy="40" r="12" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="2 2" />
        <circle cx="40" cy="40" r="3" fill={color} />
      </svg>
    );
  }
  if (type === "civilization") {
    return (
      <svg viewBox="0 0 80 80" className="h-12 w-12" aria-hidden="true">
        <circle cx="40" cy="40" r="26" fill="none" stroke={color} strokeWidth="1.3" />
        <ellipse cx="40" cy="40" rx="26" ry="11" fill="none" stroke={color} strokeWidth="1" />
        <line x1="40" y1="14" x2="40" y2="66" stroke={color} strokeWidth="1" />
      </svg>
    );
  }
  if (type === "metallurgy") {
    return (
      <svg viewBox="0 0 80 80" className="h-12 w-12" aria-hidden="true">
        <rect x="18" y="18" width="44" height="44" fill="none" stroke={color} strokeWidth="1.3" transform="rotate(45 40 40)" />
        <rect x="25" y="25" width="30" height="30" fill="none" stroke={color} strokeWidth="1" />
        <circle cx="40" cy="40" r="4" fill={color} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-12 w-12" aria-hidden="true">
      <line x1="40" y1="14" x2="40" y2="66" stroke={color} strokeWidth="1.5" />
      <line x1="18" y1="28" x2="62" y2="28" stroke={color} strokeWidth="1.5" />
      <path d="M 18 28 L 12 48 L 24 48 Z M 62 28 L 56 48 L 68 48 Z" fill="none" stroke={color} strokeWidth="1.1" />
      <line x1="28" y1="66" x2="52" y2="66" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function BookCover3D({
  book,
  active,
  onSelect,
}: {
  book: BookItem;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`book-stage group flex cursor-pointer flex-col items-center text-left focus:outline-none ${
        active ? "is-active" : ""
      }`}
    >
      <div className="relative mb-5 pt-3 pb-4">
        <div
          className="book-3d h-[256px] w-[180px] rounded-r-[4px] sm:h-[276px] sm:w-[194px]"
          style={{ background: book.coverTheme.bg }}
        >
          {/* Embossed Hardcover Spine */}
          <div
            className="book-spine flex flex-col items-center justify-between border-r border-white/10 py-4"
            style={{ backgroundColor: book.coverTheme.spine }}
          >
            <span className="h-[1px] w-4 opacity-50" style={{ backgroundColor: book.coverTheme.accent }} />
            <span
              className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.22em] opacity-85"
              style={{
                color: book.coverTheme.accent,
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              DR. M. K. RUSSELL
            </span>
            <span className="h-[1px] w-4 opacity-50" style={{ backgroundColor: book.coverTheme.accent }} />
          </div>

          {/* Paper Block Edge */}
          <div className="book-pages" />

          {/* Front Cover Face */}
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[4px] border border-white/12 p-4">
            {/* Foil light-sweep reflection */}
            <div className="book-sheen" />
            {/* Gold foil double-frame */}
            <div
              className="pointer-events-none absolute inset-2.5 border opacity-50"
              style={{ borderColor: book.coverTheme.accent }}
            />
            <div
              className="pointer-events-none absolute inset-3.5 border opacity-20"
              style={{ borderColor: book.coverTheme.accent }}
            />
            {/* Cloth hinge groove */}
            <div className="pointer-events-none absolute inset-y-0 left-2.5 w-[2px] bg-black/40" />

            <div className="relative z-10 pl-1.5">
              <p
                className="text-[8px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: book.coverTheme.accent }}
              >
                {book.year} · MONOGRAPH
              </p>
              <h4
                className="mt-2 font-editorial-display text-[17.5px] font-semibold leading-tight"
                style={{ color: book.coverTheme.text }}
              >
                {book.title}
              </h4>
            </div>

            <div className="relative z-10 flex items-center justify-center py-1">
              <CoverEmblem type={book.coverTheme.emblem} color={book.coverTheme.accent} />
            </div>

            <div className="relative z-10 border-t border-white/15 pl-1.5 pt-2">
              <p className="text-[8.5px] font-medium uppercase tracking-[0.16em] text-cream/90">
                Dr. M. K. Russell
              </p>
              <p className="mt-0.5 text-[7.5px] text-cream/60">{book.category}</p>
            </div>
          </div>
        </div>
        {/* Ground shadow */}
        <div className="book-shadow mx-auto mt-3.5 h-3 w-40 rounded-full" />
      </div>

      {/* Active indicator pill below cover */}
      <span
        className={`rounded-sm px-3 py-1 text-[11px] font-medium transition ${
          active
            ? "bg-navy-deep text-gold-bright shadow-sm"
            : "border border-transparent text-navy-muted group-hover:border-gold-sovereign/40 group-hover:text-navy-deep"
        }`}
      >
        {active ? "Inspecting Edition" : "Inspect Volume"}
      </span>
    </button>
  );
}

export function BooksSection({ compact = false }: { compact?: boolean }) {
  const { lang, showToast } = useSite();
  const { publishedBooks, forthcomingWorks } = useCms();
  const [selectedBookId, setSelectedBookId] = useState<string>(publishedBooks[0]?.id ?? "");
  const [notifiedIds, setNotifiedIds] = useState<string[]>([]);
  const [excerptModalOpen, setExcerptModalOpen] = useState(false);

  const activeBook =
    publishedBooks.find((b) => b.id === selectedBookId) ?? publishedBooks[0];

  const handleNotify = (id: string, title: string) => {
    if (!notifiedIds.includes(id)) {
      setNotifiedIds((prev) => [...prev, id]);
    }
    showToast(
      lang === "bn"
        ? `"${title}" প্রকাশনার আপডেটের জন্য তালিকাভুক্ত করা হয়েছে`
        : `You will be notified upon release of "${title}"`
    );
  };

  return (
    <section id="books" className="border-b border-border-hairline bg-parchment/55 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Luxury Study Banner Header */}
        <EditorialReveal>
          <div className="relative mb-14 overflow-hidden rounded-sm border border-gold-sovereign/40 bg-navy-deep text-cream shadow-xl">
            <div className="absolute inset-0">
              <Image
                src="/images/monograph-study.jpg"
                alt="Scholar's desk with royal navy linen hardcover monographs, brass compass, and geometric sketches"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/88 to-navy-deep/45" />
            </div>

            <div className="relative z-10 flex flex-col justify-between gap-6 p-7 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-bright">
                  {lang === "bn"
                    ? "০৪ · বুকস অ্যান্ড মনোগ্রাফস"
                    : "04 · BOOKS & ACADEMIC MONOGRAPHS"}
                </p>
                <h2
                  className={`mt-2.5 text-3xl font-semibold tracking-tight text-cream sm:text-4xl lg:text-[2.85rem] ${
                    lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
                  }`}
                >
                  {lang === "bn"
                    ? "প্রকাশিত গ্রন্থ, একাডেমিক টেক্সট ও আসন্ন পাণ্ডুলিপি"
                    : "Digital Library, Hardcover Monographs & Forthcoming Works"}
                </h2>
                <p
                  className={`mt-3 max-w-2xl text-sm leading-relaxed text-cream/80 sm:text-base ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
                  }`}
                >
                  {lang === "bn"
                    ? "প্রতিটি বইয়ের ত্রিমাত্রিক (3D) কভার, মূল সারসংক্ষেপ, পূর্ণাঙ্গ সূচিপত্র এবং আন্তর্জাতিক প্ল্যাটফর্ম থেকে পাঠ ও সংগ্রহের লিংক।"
                    : "Explore each hardcover treatise in interactive 3D—complete with chapter-by-chapter table of contents, collector excerpts, and international library editions."}
                </p>
                {compact && (
                  <Link
                    href="/books"
                    className="mt-5 inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-gold-bright/50 bg-navy-deep/75 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-bright backdrop-blur-xs transition hover:bg-gold-bright hover:text-navy-deep"
                  >
                    <span>{lang === "bn" ? "পূর্ণাঙ্গ লাইব্রেরি" : "Full Digital Library"}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>

              {/* Chapter 04 Author Portrait (P.O.L.Y.M.A.T.H.) */}
              <div className="hidden shrink-0 items-center gap-4 rounded-sm border border-gold-bright/35 bg-navy-deep/80 p-3 backdrop-blur-md sm:flex">
                <div className="relative h-28 w-22 overflow-hidden rounded-sm border border-gold-bright/50">
                  <Image
                    src="/images/russell/polymath-portrait.jpg"
                    alt="Dr. Mohammad Mostafa Kamal Russell — Author & Polymath Portrait"
                    fill
                    sizes="90px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="max-w-[170px] pr-1">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-gold-bright">
                    AUTHOR &amp; EDITOR
                  </p>
                  <p className="mt-1 font-editorial-display text-lg font-semibold leading-tight text-cream">
                    The Global Polymath
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-cream/70">
                    4 Published Volumes · 3 Forthcoming Works
                  </p>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* 3D Book Showcase Shelf */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {publishedBooks.map((book) => (
            <div key={book.id} id={book.id} className="flex justify-center">
              <BookCover3D
                book={book}
                active={book.id === activeBook.id}
                onSelect={() => setSelectedBookId(book.id)}
              />
            </div>
          ))}
        </div>

        {/* Active Monograph Inspector Panel */}
        <EditorialReveal delayMs={80}>
          <div className="editorial-frame mt-10 rounded-sm border border-border-strong bg-ivory p-6 shadow-md sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Left Synopsis & Metadata */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-sm bg-navy-deep px-2.5 py-1 font-semibold uppercase tracking-[0.16em] text-gold-bright">
                    {lang === "bn" ? activeBook.categoryBn : activeBook.category}
                  </span>
                  <span className="text-navy-muted">
                    {activeBook.edition} · {activeBook.year}
                  </span>
                </div>

                <h3
                  className={`mt-4 text-3xl font-semibold text-navy-deep sm:text-4xl ${
                    lang === "bn" ? "font-editorial-bn text-2xl sm:text-3xl" : "font-editorial-display"
                  }`}
                >
                  {lang === "bn" ? activeBook.titleBn : activeBook.title}
                </h3>
                <p
                  className={`mt-1.5 text-base text-gold-sovereign ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-body italic text-lg"
                  }`}
                >
                  {lang === "bn" ? activeBook.subtitleBn : activeBook.subtitle}
                </p>

                <p
                  className={`mt-5 text-sm leading-relaxed text-navy-slate sm:text-base ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[17px]"
                  }`}
                >
                  {lang === "bn" ? activeBook.synopsisBn : activeBook.synopsis}
                </p>

                {/* Sample Excerpt */}
                <blockquote className="mt-6 border-l-2 border-gold-sovereign bg-cream px-5 py-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                      {lang === "bn" ? "গ্রন্থ থেকে নির্বাচিত অংশ" : "EXCERPT FROM THE VOLUME"}
                    </p>
                    <button
                      type="button"
                      onClick={() => setExcerptModalOpen(true)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-navy-royal underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
                    >
                      <Eye className="h-3 w-3" />
                      <span>{lang === "bn" ? "পৃষ্ঠা প্রিভিউ" : "Open Page Preview"}</span>
                    </button>
                  </div>
                  <p className="mt-2 font-editorial-body text-[15px] italic leading-relaxed text-navy-deep">
                    &ldquo;{activeBook.sampleExcerpt}&rdquo;
                  </p>
                </blockquote>

                {/* Bibliographic Metadata */}
                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-border-hairline py-4 text-xs sm:grid-cols-3">
                  <div>
                    <p className="uppercase tracking-wider text-navy-muted">ISBN</p>
                    <p className="mt-0.5 font-mono font-medium text-navy-deep">{activeBook.isbn}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wider text-navy-muted">Publisher</p>
                    <p className="mt-0.5 font-medium text-navy-deep">{activeBook.publisher}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wider text-navy-muted">Extent</p>
                    <p className="mt-0.5 font-medium text-navy-deep">{activeBook.pages} Pages (Hardcover)</p>
                  </div>
                </div>

                {/* Acquisition Links */}
                <div className="mt-6 flex flex-wrap gap-3">
                  {activeBook.platforms.map((p, idx) => (
                    <a
                      key={p.name}
                      href={p.url}
                      target={p.url.startsWith("http") ? "_blank" : undefined}
                      rel={p.url.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-medium transition ${
                        idx === 0
                          ? "bg-navy-deep text-cream shadow-sm hover:bg-navy-royal"
                          : "border border-border-strong bg-cream text-navy-deep hover:border-gold-sovereign"
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5 text-gold-sovereign" />
                      <span>{p.name}</span>
                      {p.url.startsWith("http") && <ExternalLink className="h-3 w-3 opacity-70" />}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Table of Contents */}
              <div className="rounded-sm border border-border-hairline bg-cream/75 p-6 lg:col-span-5">
                <div className="flex items-center gap-2 border-b border-border-hairline pb-3.5">
                  <ListOrdered className="h-4 w-4 text-gold-sovereign" />
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-deep">
                    {lang === "bn" ? "সূচিপত্র (Table of Contents)" : "Table of Contents"}
                  </h4>
                </div>
                <ol className="mt-4 divide-y divide-border-hairline/70">
                  {activeBook.tableOfContents.map((ch) => (
                    <li key={ch.chapter} className="flex items-start gap-3 py-3">
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-gold-sovereign">
                        {ch.chapter}
                      </span>
                      <span
                        className={`text-sm leading-snug text-navy-deep ${
                          lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                        }`}
                      >
                        {lang === "bn" ? ch.titleBn : ch.title}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* Forthcoming Works Shelf */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                {lang === "bn" ? "আসন্ন পাণ্ডুলিপি" : "FORTHCOMING MANUSCRIPTS"}
              </p>
              <h3
                className={`mt-1 text-2xl font-semibold text-navy-deep sm:text-3xl ${
                  lang === "bn" ? "font-editorial-bn" : "font-editorial-display"
                }`}
              >
                {lang === "bn"
                  ? "প্রকাশের অপেক্ষায় থাকা নতুন গ্রন্থসমূহ"
                  : "Works Currently in Manuscript & Editorial Review"}
              </h3>
            </div>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {forthcomingWorks.map((work) => {
              const notified = notifiedIds.includes(work.id);
              return (
                <div
                  key={work.id}
                  className="editorial-frame flex flex-col justify-between rounded-sm border border-border-hairline bg-ivory p-6 transition hover:border-gold-sovereign/70 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[11px] font-semibold text-gold-sovereign">
                        {work.expectedRelease}
                      </span>
                      <span className="rounded-sm bg-parchment px-2 py-0.5 text-[11px] text-navy-slate">
                        {lang === "bn" ? work.stageBn : work.stage}
                      </span>
                    </div>
                    <h4
                      className={`mt-3 text-xl font-semibold text-navy-deep ${
                        lang === "bn" ? "font-editorial-bn text-lg" : "font-editorial-display text-2xl"
                      }`}
                    >
                      {lang === "bn" ? work.titleBn : work.title}
                    </h4>
                    <p
                      className={`mt-1 text-xs text-gold-sovereign ${
                        lang === "bn" ? "font-editorial-bn" : "italic"
                      }`}
                    >
                      {lang === "bn" ? work.subtitleBn : work.subtitle}
                    </p>
                    <p
                      className={`mt-3 text-xs leading-relaxed text-navy-slate ${
                        lang === "bn" ? "font-editorial-bn text-sm" : ""
                      }`}
                    >
                      {lang === "bn" ? work.descriptionBn : work.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between text-[11px] text-navy-muted">
                      <span>Manuscript Completion</span>
                      <span className="font-mono font-semibold text-navy-deep">{work.progress}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-parchment">
                      <div
                        className="h-full bg-gradient-to-r from-navy-deep to-gold-sovereign"
                        style={{ width: `${work.progress}%` }}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleNotify(work.id, work.title)}
                      className={`mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border px-3 py-2 text-xs font-medium transition ${
                        notified
                          ? "border-emerald-700/30 bg-emerald-50 text-emerald-900"
                          : "border-border-strong bg-cream text-navy-deep hover:border-gold-sovereign"
                      }`}
                    >
                      {notified ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{lang === "bn" ? "আপডেট সক্রিয়" : "Release Alert Active"}</span>
                        </>
                      ) : (
                        <>
                          <Bell className="h-3.5 w-3.5 text-gold-sovereign" />
                          <span>{lang === "bn" ? "প্রকাশের খবর জানুন" : "Notify on Publication"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hardcover Page Preview Modal */}
      {excerptModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-xs"
          onClick={() => setExcerptModalOpen(false)}
        >
          <div
            className="max-h-[84vh] w-full max-w-xl overflow-y-auto rounded-sm border border-gold-sovereign/50 bg-[#FFFBF2] p-8 text-navy-deep shadow-2xl sm:p-11"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-border-hairline pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-sovereign">
                  CHAPTER I · PAGE PREVIEW · {activeBook.isbn}
                </p>
                <h3 className="mt-1 font-editorial-display text-2xl font-semibold text-navy-deep">
                  {activeBook.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setExcerptModalOpen(false)}
                aria-label="Close page preview"
                className="rounded-sm border border-border-hairline p-1.5 text-navy-muted hover:text-navy-deep"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 font-editorial-body text-[17px] leading-[1.9] text-navy-deep/90">
              <p className="essay-dropcap">{activeBook.sampleExcerpt}</p>
              <p>{activeBook.synopsis}</p>
              <div className="ornament-rule py-2 text-xs text-gold-sovereign">✦</div>
              <p className="text-center text-xs uppercase tracking-[0.2em] text-navy-muted">
                {activeBook.publisher} · {activeBook.year} · {activeBook.pages} Pages
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
