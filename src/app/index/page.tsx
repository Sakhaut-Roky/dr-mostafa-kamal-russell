"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Hash } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { essays } from "@/data/essays";
import { researchFrameworks, policyWhitepapers } from "@/data/research";
import { publishedBooks } from "@/data/books";
import { keynoteEvents } from "@/data/engagement";

interface IndexItem {
  topic: string;
  entries: { title: string; kind: string; href: string }[];
}

function buildTopicIndex(): IndexItem[] {
  const map = new Map<string, { title: string; kind: string; href: string }[]>();

  const add = (topic: string, entry: { title: string; kind: string; href: string }) => {
    const clean = topic.trim();
    const list = map.get(clean) ?? [];
    if (!list.some((x) => x.href === entry.href && x.title === entry.title)) {
      list.push(entry);
      map.set(clean, list);
    }
  };

  essays.forEach((e) => {
    e.tags.forEach((tag) =>
      add(tag, { title: e.title, kind: `Essay · ${e.readTimeLabel}`, href: `/essays/${e.slug}` })
    );
    add(e.category, { title: e.title, kind: `Essay · ${e.readTimeLabel}`, href: `/essays/${e.slug}` });
  });

  researchFrameworks.forEach((f) => {
    add(f.domain, { title: f.title, kind: "Research Framework", href: `/research#${f.id}` });
    add(f.title, { title: f.subtitle, kind: "Research Framework", href: `/research#${f.id}` });
  });

  policyWhitepapers.forEach((w) => {
    add(w.category, { title: `${w.refCode}: ${w.title}`, kind: "Policy Whitepaper PDF", href: `/research#${w.id}` });
  });

  publishedBooks.forEach((b) => {
    add(b.category, { title: b.title, kind: `Monograph (${b.year})`, href: `/books#${b.id}` });
  });

  keynoteEvents.forEach((k) => {
    add("International Conferences", {
      title: `${k.event} — ${k.title}`,
      kind: `Keynote (${k.location})`,
      href: `/engagement#${k.id}`,
    });
  });

  return Array.from(map.entries())
    .map(([topic, entries]) => ({ topic, entries }))
    .sort((a, b) => a.topic.localeCompare(b.topic));
}

const ALL_TOPICS = buildTopicIndex();

export default function TopicIndexPage() {
  const { lang } = useSite();
  const [filter, setFilter] = useState("");

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return ALL_TOPICS;
    return ALL_TOPICS.filter(
      (group) =>
        group.topic.toLowerCase().includes(q) ||
        group.entries.some((e) => e.title.toLowerCase().includes(q))
    );
  }, [filter]);

  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-b border-border-hairline pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-sovereign">
            {lang === "bn" ? "সার্চ ও টপিক ইনডেক্স" : "COMPLETE TOPIC & CONCEPT INDEX"}
          </p>
          <h1
            className={`mt-2.5 text-3xl font-semibold text-navy-deep sm:text-5xl ${
              lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
            }`}
          >
            {lang === "bn"
              ? "বিষয়ভিত্তিক পূর্ণাঙ্গ সূচিপত্র"
              : "Alphabetical Index of Ideas, Research & Essays"}
          </h1>
          <p className="mt-3 max-w-2xl font-editorial-body text-lg text-navy-slate">
            {lang === "bn"
              ? "কি-ওয়ার্ড দিয়ে মুহূর্তেই প্রবন্ধ, গবেষণা মডেল, পিডিএফ নীতিপত্র, বই ও বক্তৃতা খুঁজে বের করুন।"
              : "Cross-reference every essay, theoretical framework, policy whitepaper, monograph, and keynote by subject."}
          </p>

          <div className="relative mt-6 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-sovereign" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "টপিক বা কি-ওয়ার্ড লিখুন (যেমন: Hydrogen, Law, Sufism, Carbon)..."
                  : "Filter topics by keyword (e.g., Hydrogen, Carbon, ISDS, Sufism, Metallurgy)..."
              }
              className="w-full rounded-sm border border-border-strong bg-ivory py-3 pl-11 pr-4 text-sm text-navy-deep placeholder:text-navy-muted focus:border-gold-sovereign focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((group) => (
            <div
              key={group.topic}
              className="rounded-sm border border-border-hairline bg-ivory p-6"
            >
              <h2 className="flex items-center gap-2 font-editorial-display text-2xl font-semibold text-navy-deep">
                <Hash className="h-4 w-4 text-gold-sovereign" />
                <span>{group.topic}</span>
              </h2>
              <ul className="mt-4 divide-y divide-border-hairline/70">
                {group.entries.map((entry) => (
                  <li key={`${group.topic}-${entry.href}-${entry.title}`} className="py-2.5">
                    <Link
                      href={entry.href}
                      className="group flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-sovereign">
                          {entry.kind}
                        </p>
                        <p className="mt-0.5 font-editorial-body text-[15px] text-navy-deep group-hover:text-navy-royal group-hover:underline">
                          {entry.title}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-navy-muted transition group-hover:text-gold-sovereign" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
