"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useEssays } from "@/context/EssaysContext";
import { useCms } from "@/context/CmsContext";

type ResultKind = "Essay" | "Framework" | "Whitepaper" | "Book" | "Keynote" | "Reading List";

interface SearchEntry {
  id: string;
  kind: ResultKind;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  searchBlob: string;
  meta: string;
}

const SUGGESTED_TOPICS = [
  "Green Hydrogen",
  "Pink Hydrogen",
  "Principia Energetica",
  "Carbon Economy",
  "International Law",
  "Sufism",
  "Satire",
  "Metallurgy",
  "বাংলা",
];

export function SearchModal() {
  const { searchOpen, setSearchOpen, lang } = useSite();
  const { publishedEssays } = useEssays();
  const {
    researchFrameworks,
    policyWhitepapers,
    publishedBooks,
    keynoteEvents,
    curatedReadingList,
  } = useCms();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ResultKind | "All">("All");
  const inputRef = useRef<HTMLInputElement>(null);

  const allEntries = useMemo<SearchEntry[]>(
    () => [
      ...publishedEssays.map((e) => ({
        id: `essay-${e.slug}`,
        kind: "Essay" as const,
        title: e.title,
        subtitle: `${e.category} · ${e.titleBn}`,
        href: `/essays/${e.slug}`,
        image: e.coverImage,
        meta: e.readTimeLabel,
        searchBlob: `${e.title} ${e.titleBn} ${e.subtitle} ${e.subtitleBn} ${e.excerpt} ${e.excerptBn} ${e.category} ${e.categoryBn} ${e.tags.join(" ")}`.toLowerCase(),
      })),
      ...researchFrameworks.map((f) => ({
        id: `fw-${f.id}`,
        kind: "Framework" as const,
        title: f.title,
        subtitle: `${f.domain} · ${f.titleBn}`,
        href: `/research#${f.id}`,
        image: f.image,
        meta: f.status,
        searchBlob: `${f.title} ${f.titleBn} ${f.subtitle} ${f.summary} ${f.domain} ${f.coreThesis}`.toLowerCase(),
      })),
      ...policyWhitepapers.map((w) => ({
        id: `wp-${w.id}`,
        kind: "Whitepaper" as const,
        title: w.title,
        subtitle: `${w.refCode} · ${w.category}`,
        href: `/research#${w.id}`,
        image:
          w.id === "wp-2026-05"
            ? "/images/russell/pink-hydrogen.jpg"
            : w.id === "wp-2026-01"
            ? "/images/russell/green-hydrogen-plant-200mw.jpg"
            : w.id === "wp-2026-02"
            ? "/images/russell/bangladesh-sovereign.jpg"
            : "/images/russell/executive-law.jpg",
        meta: `${w.pages} pp. PDF`,
        searchBlob: `${w.title} ${w.titleBn} ${w.refCode} ${w.category} ${w.abstract} ${w.abstractBn}`.toLowerCase(),
      })),
      ...publishedBooks.map((b) => ({
        id: `book-${b.id}`,
        kind: "Book" as const,
        title: b.title,
        subtitle: `${b.category} · ${b.titleBn}`,
        href: `/books#${b.id}`,
        image: "/images/russell/polymath-portrait.jpg",
        meta: `${b.year} · ${b.pages} pp.`,
        searchBlob: `${b.title} ${b.titleBn} ${b.subtitle} ${b.synopsis} ${b.category} ${b.isbn}`.toLowerCase(),
      })),
      ...keynoteEvents.map((k) => ({
        id: `keynote-${k.id}`,
        kind: "Keynote" as const,
        title: k.title,
        subtitle: `${k.event} · ${k.location}`,
        href: `/engagement#${k.id}`,
        image: k.image,
        meta: k.date,
        searchBlob: `${k.title} ${k.titleBn} ${k.event} ${k.location} ${k.summary}`.toLowerCase(),
      })),
      ...curatedReadingList.map((r) => ({
        id: `read-${r.id}`,
        kind: "Reading List" as const,
        title: `${r.title} — ${r.author}`,
        subtitle: `${r.discipline} · Curated Review`,
        href: `/reading-list#${r.id}`,
        image: "/images/russell/curator-portrait.jpg",
        meta: r.year,
        searchBlob: `${r.title} ${r.author} ${r.discipline} ${r.russellReview} ${r.russellReviewBn}`.toLowerCase(),
      })),
    ],
    [publishedEssays, researchFrameworks, policyWhitepapers, publishedBooks, keynoteEvents, curatedReadingList]
  );

  const handleClose = () => {
    setQuery("");
    setFilter("All");
    setSearchOpen(false);
  };

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries
      .filter((entry) => {
        if (filter !== "All" && entry.kind !== filter) return false;
        if (!q) return true;
        return entry.searchBlob.includes(q);
      })
      .slice(0, 14);
  }, [allEntries, query, filter]);

  if (!searchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global archive search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-navy-deep/65 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-sm border border-gold-sovereign/40 bg-ivory shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center gap-3 border-b border-border-hairline px-5 py-4">
          <Search className="h-5 w-5 text-gold-sovereign" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "bn"
                ? "প্রবন্ধ, গবেষণা, নীতিপত্র, বই বা বিষয় খুঁজুন (ইংরেজি বা বাংলায়)..."
                : "Search essays, whitepapers, books, green/pink hydrogen, energy law, Sufism..."
            }
            className="w-full bg-transparent text-base text-navy-deep placeholder:text-navy-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs text-navy-muted hover:text-navy-deep"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search"
            className="rounded-sm border border-border-hairline p-1 text-navy-muted hover:text-navy-deep"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-border-hairline bg-cream/70 px-5 py-2.5">
          {(["All", "Essay", "Framework", "Whitepaper", "Book", "Keynote", "Reading List"] as const).map(
            (kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setFilter(kind)}
                className={`cursor-pointer rounded-sm px-2.5 py-1 text-[11px] font-medium transition ${
                  filter === kind
                    ? "bg-navy-deep text-cream"
                    : "bg-ivory text-navy-slate hover:bg-parchment"
                }`}
              >
                {kind}
              </button>
            )
          )}
        </div>

        {/* Suggested Keywords when empty */}
        {!query && (
          <div className="border-b border-border-hairline bg-ivory px-5 py-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-muted">
              {lang === "bn" ? "দ্রুত বিষয়ভিত্তিক অনুসন্ধান" : "Quick Index Topics"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setQuery(topic)}
                  className="cursor-pointer rounded-sm border border-border-hairline bg-cream px-2.5 py-1 text-xs text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results with Visual Thumbnails */}
        <div className="max-h-[55vh] divide-y divide-border-hairline/70 overflow-y-auto">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-editorial-display text-xl text-navy-deep">
                No matching works found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-navy-muted">
                Try keywords like Green Hydrogen, Pink Hydrogen, ISDS, Rumi, Satire, or explore the full{" "}
                <Link
                  href="/index"
                  onClick={handleClose}
                  className="text-navy-deep underline decoration-gold-sovereign"
                >
                  Topic Index
                </Link>
                .
              </p>
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={handleClose}
                className="group flex items-start justify-between gap-4 px-5 py-3.5 transition hover:bg-cream"
              >
                <div className="flex items-start gap-3">
                  <div className="relative mt-0.5 h-10 w-12 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/35 bg-navy-deep">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={48}
                      height={40}
                      unoptimized={
                        item.image.startsWith("data:") || item.image.startsWith("http")
                      }
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-sovereign">
                        {item.kind}
                      </span>
                      <span className="text-[11px] text-navy-muted">· {item.meta}</span>
                    </div>
                    <p className="mt-0.5 font-editorial-body text-[15px] font-medium text-navy-deep group-hover:text-navy-royal">
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-navy-muted">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-navy-muted opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-sovereign group-hover:opacity-100" />
              </Link>
            ))
          )}
        </div>

        {/* Footer Bar */}
        <div className="flex items-center justify-between border-t border-border-hairline bg-parchment/60 px-5 py-2.5 text-[11px] text-navy-muted">
          <span>
            {results.length} {results.length === 1 ? "entry" : "entries"} indexed across archive
          </span>
          <Link
            href="/index"
            onClick={handleClose}
            className="font-medium text-navy-deep underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
          >
            Browse Complete Topic Index →
          </Link>
        </div>
      </div>
    </div>
  );
}
