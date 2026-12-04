"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Search,
  X,
  FileText,
  BookOpen,
  FlaskConical,
  Globe2,
  Bookmark,
  ArrowUpRight,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { essays } from "@/data/essays";
import { researchFrameworks, policyWhitepapers } from "@/data/research";
import { publishedBooks } from "@/data/books";
import { keynoteEvents } from "@/data/engagement";
import { curatedReadingList } from "@/data/readingList";

type ResultKind = "Essay" | "Framework" | "Whitepaper" | "Book" | "Keynote" | "Reading List";

interface SearchEntry {
  id: string;
  kind: ResultKind;
  title: string;
  subtitle: string;
  href: string;
  searchBlob: string;
  meta: string;
}

const ALL_ENTRIES: SearchEntry[] = [
  ...essays.map((e) => ({
    id: `essay-${e.slug}`,
    kind: "Essay" as const,
    title: e.title,
    subtitle: `${e.category} · ${e.titleBn}`,
    href: `/essays/${e.slug}`,
    meta: e.readTimeLabel,
    searchBlob: `${e.title} ${e.titleBn} ${e.subtitle} ${e.subtitleBn} ${e.excerpt} ${e.excerptBn} ${e.category} ${e.categoryBn} ${e.tags.join(" ")}`.toLowerCase(),
  })),
  ...researchFrameworks.map((f) => ({
    id: `fw-${f.id}`,
    kind: "Framework" as const,
    title: f.title,
    subtitle: `${f.domain} · ${f.titleBn}`,
    href: `/research#${f.id}`,
    meta: f.status,
    searchBlob: `${f.title} ${f.titleBn} ${f.subtitle} ${f.summary} ${f.domain} ${f.coreThesis}`.toLowerCase(),
  })),
  ...policyWhitepapers.map((w) => ({
    id: `wp-${w.id}`,
    kind: "Whitepaper" as const,
    title: w.title,
    subtitle: `${w.refCode} · ${w.category}`,
    href: `/research#${w.id}`,
    meta: `${w.pages} pp. PDF`,
    searchBlob: `${w.title} ${w.titleBn} ${w.refCode} ${w.category} ${w.abstract} ${w.abstractBn}`.toLowerCase(),
  })),
  ...publishedBooks.map((b) => ({
    id: `book-${b.id}`,
    kind: "Book" as const,
    title: b.title,
    subtitle: `${b.category} · ${b.titleBn}`,
    href: `/books#${b.id}`,
    meta: `${b.year} · ${b.pages} pp.`,
    searchBlob: `${b.title} ${b.titleBn} ${b.subtitle} ${b.synopsis} ${b.category} ${b.isbn}`.toLowerCase(),
  })),
  ...keynoteEvents.map((k) => ({
    id: `keynote-${k.id}`,
    kind: "Keynote" as const,
    title: k.title,
    subtitle: `${k.event} · ${k.location}`,
    href: `/engagement#${k.id}`,
    meta: k.date,
    searchBlob: `${k.title} ${k.titleBn} ${k.event} ${k.location} ${k.summary}`.toLowerCase(),
  })),
  ...curatedReadingList.map((r) => ({
    id: `read-${r.id}`,
    kind: "Reading List" as const,
    title: `${r.title} — ${r.author}`,
    subtitle: `${r.discipline} · Curated Review`,
    href: `/reading-list#${r.id}`,
    meta: r.year,
    searchBlob: `${r.title} ${r.author} ${r.discipline} ${r.russellReview} ${r.russellReviewBn}`.toLowerCase(),
  })),
];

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
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ResultKind | "All">("All");
  const inputRef = useRef<HTMLInputElement>(null);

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
    return ALL_ENTRIES.filter((entry) => {
      if (filter !== "All" && entry.kind !== filter) return false;
      if (!q) return true;
      return entry.searchBlob.includes(q);
    }).slice(0, 14);
  }, [query, filter]);

  if (!searchOpen) return null;

  const iconFor = (kind: ResultKind) => {
    switch (kind) {
      case "Essay":
        return <FileText className="h-4 w-4 text-gold-sovereign" />;
      case "Framework":
        return <FlaskConical className="h-4 w-4 text-gold-sovereign" />;
      case "Whitepaper":
        return <FileText className="h-4 w-4 text-navy-royal" />;
      case "Book":
        return <BookOpen className="h-4 w-4 text-gold-sovereign" />;
      case "Keynote":
        return <Globe2 className="h-4 w-4 text-navy-royal" />;
      case "Reading List":
        return <Bookmark className="h-4 w-4 text-gold-sovereign" />;
    }
  };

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
                : "Search essays, whitepapers, books, hydrogen, energy law, Sufism..."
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
                className={`rounded-sm px-2.5 py-1 text-[11px] font-medium transition ${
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
                  className="rounded-sm border border-border-hairline bg-cream px-2.5 py-1 text-xs text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-border-hairline/70">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-editorial-display text-xl text-navy-deep">
                No matching works found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-navy-muted">
                Try keywords like Hydrogen, Carbon, ISDS, Rumi, Satire, or explore the full{" "}
                <Link
                  href="/index"
                  onClick={() => setSearchOpen(false)}
                  className="underline decoration-gold-sovereign text-navy-deep"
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
                onClick={() => setSearchOpen(false)}
                className="group flex items-start justify-between gap-4 px-5 py-3.5 transition hover:bg-cream"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-sm border border-border-hairline bg-cream p-1.5">
                    {iconFor(item.kind)}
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
            onClick={() => setSearchOpen(false)}
            className="font-medium text-navy-deep underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
          >
            Browse Complete Topic Index →
          </Link>
        </div>
      </div>
    </div>
  );
}
