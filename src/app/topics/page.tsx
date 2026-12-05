"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowUpRight, Hash } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useEssays } from "@/context/EssaysContext";
import { useCms } from "@/context/CmsContext";
import type { Essay } from "@/data/essays";
import type { ResearchFramework, PolicyWhitepaper } from "@/data/research";
import type { BookItem } from "@/data/books";
import type { KeynoteEvent } from "@/data/engagement";

interface IndexItem {
  topic: string;
  image: string;
  entries: { title: string; kind: string; href: string }[];
}

function getTopicThumbnail(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes("pink") || t.includes("nuclear") || t.includes("smr") || t.includes("htse") || t.includes("baseload")) {
    return "/images/russell/pink-hydrogen.jpg";
  }
  if (t.includes("green hydrogen") || t.includes("plasma") || t.includes("electrochem") || t.includes("proton")) {
    return "/images/russell/green-hydrogen.jpg";
  }
  if (t.includes("urban") || t.includes("smart") || t.includes("decarbonized") || t.includes("infrastructure")) {
    return "/images/russell/urban-hydrogen-cities.jpg";
  }
  if (t.includes("mineral") || t.includes("metallurg") || t.includes("nanomaterial") || t.includes("catalyst") || t.includes("heavy industry")) {
    return "/images/russell/nanomaterials-metallurgy.jpg";
  }
  if (t.includes("law") || t.includes("isds") || t.includes("ppa") || t.includes("arbitration") || t.includes("contract") || t.includes("governance")) {
    return "/images/russell/executive-law.jpg";
  }
  if (t.includes("carbon") || t.includes("bangladesh") || t.includes("trade") || t.includes("macroeconom")) {
    return "/images/russell/bangladesh-sovereign.jpg";
  }
  if (t.includes("conference") || t.includes("summit") || t.includes("geopolit")) {
    return "/images/russell/global-hydrogen-summit.jpg";
  }
  if (t.includes("sufi") || t.includes("rumi") || t.includes("ibn sina") || t.includes("existential")) {
    return "/images/russell/essay-sufism-silence.jpg";
  }
  if (t.includes("solitude") || t.includes("attention") || t.includes("psycholog") || t.includes("philosoph") || t.includes("polymath")) {
    return "/images/russell/essay-solitude.jpg";
  }
  if (t.includes("bengali") || t.includes("tagore") || t.includes("jibanananda") || t.includes("literat") || t.includes("criticism")) {
    return "/images/russell/essay-bengali-culture.jpg";
  }
  if (t.includes("satire") || t.includes("sociolog") || t.includes("bureaucra") || t.includes("culture")) {
    return "/images/russell/editorial-city-rain.jpg";
  }
  if (t.includes("principia") || t.includes("thermodynamic") || t.includes("post-fossil") || t.includes("civilization") || t.includes("energy")) {
    return "/images/russell/hydrogen-fusion.jpg";
  }
  return "/images/russell/scholar-portrait.jpg";
}

function buildTopicIndex(
  liveEssays: Essay[],
  frameworks: ResearchFramework[],
  whitepapers: PolicyWhitepaper[],
  books: BookItem[],
  keynotes: KeynoteEvent[]
): IndexItem[] {
  const map = new Map<string, { title: string; kind: string; href: string }[]>();

  const add = (topic: string, entry: { title: string; kind: string; href: string }) => {
    const clean = topic.trim();
    const list = map.get(clean) ?? [];
    if (!list.some((x) => x.href === entry.href && x.title === entry.title)) {
      list.push(entry);
      map.set(clean, list);
    }
  };

  liveEssays.forEach((e) => {
    e.tags.forEach((tag) =>
      add(tag, { title: e.title, kind: `Essay · ${e.readTimeLabel}`, href: `/essays/${e.slug}` })
    );
    add(e.category, { title: e.title, kind: `Essay · ${e.readTimeLabel}`, href: `/essays/${e.slug}` });
  });

  frameworks.forEach((f) => {
    add(f.domain, { title: f.title, kind: "Research Framework", href: `/research#${f.id}` });
    add(f.title, { title: f.subtitle, kind: "Research Framework", href: `/research#${f.id}` });
  });

  whitepapers.forEach((w) => {
    add(w.category, {
      title: `${w.refCode}: ${w.title}`,
      kind: "Policy Whitepaper PDF",
      href: `/research#${w.id}`,
    });
  });

  books.forEach((b) => {
    add(b.category, { title: b.title, kind: `Monograph (${b.year})`, href: `/books#${b.id}` });
  });

  keynotes.forEach((k) => {
    add("International Conferences", {
      title: `${k.event} — ${k.title}`,
      kind: `Keynote (${k.location})`,
      href: `/engagement#${k.id}`,
    });
  });

  return Array.from(map.entries())
    .map(([topic, entries]) => ({
      topic,
      image: getTopicThumbnail(topic),
      entries,
    }))
    .sort((a, b) => a.topic.localeCompare(b.topic));
}

const QUICK_FILTERS = [
  "All",
  "Green Hydrogen",
  "Pink Hydrogen",
  "Law",
  "Philosophy",
  "Literature",
  "Carbon",
];

export default function TopicIndexPage() {
  const { lang } = useSite();
  const { publishedEssays } = useEssays();
  const { researchFrameworks, policyWhitepapers, publishedBooks, keynoteEvents } = useCms();
  const [filter, setFilter] = useState("");

  const allTopics = useMemo(
    () =>
      buildTopicIndex(
        publishedEssays,
        researchFrameworks,
        policyWhitepapers,
        publishedBooks,
        keynoteEvents
      ),
    [publishedEssays, researchFrameworks, policyWhitepapers, publishedBooks, keynoteEvents]
  );

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return allTopics;
    return allTopics.filter(
      (group) =>
        group.topic.toLowerCase().includes(q) ||
        group.entries.some((e) => e.title.toLowerCase().includes(q))
    );
  }, [allTopics, filter]);

  return (
    <section className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Luxury Visual Header Banner with Dr. Russell's Identity Plate */}
        <div className="navy-blueprint relative overflow-hidden rounded-sm border border-gold-sovereign/45 p-7 text-cream shadow-xl sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-bright">
                {lang === "bn" ? "সার্চ ও টপিক ইনডেক্স" : "COMPLETE TOPIC & CONCEPT INDEX"}
              </p>
              <h1
                className={`mt-2.5 text-3xl font-semibold text-cream sm:text-5xl ${
                  lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
                }`}
              >
                {lang === "bn"
                  ? "বিষয়ভিত্তিক পূর্ণাঙ্গ সূচিপত্র"
                  : "Alphabetical Index of Ideas, Research & Essays"}
              </h1>
              <p
                className={`mt-3 max-w-2xl text-base text-cream/80 ${
                  lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
                }`}
              >
                {lang === "bn"
                  ? "কি-ওয়ার্ড দিয়ে মুহূর্তেই গ্রিন ও পিংক হাইড্রোজেন, আন্তর্জাতিক আইন, দর্শন, সাহিত্য, নীতিপত্র, বই ও বক্তৃতা খুঁজে বের করুন।"
                  : "Cross-reference every essay, Green & Pink Hydrogen division, policy whitepaper, monograph, and keynote by visual subject."}
              </p>

              {/* Search Input */}
              <div className="relative mt-6 max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-bright" />
                <input
                  type="text"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "টপিক বা কি-ওয়ার্ড লিখুন (যেমন: Green Hydrogen, Pink Hydrogen, Law, Sufism)..."
                      : "Filter topics by keyword (e.g., Green Hydrogen, Pink Hydrogen, ISDS, Sufism)..."
                  }
                  className="w-full rounded-sm border border-gold-bright/35 bg-navy-deep/90 py-3 pl-11 pr-4 text-sm text-cream placeholder:text-cream/45 focus:border-gold-bright focus:outline-none"
                />
              </div>

              {/* Quick Topic Filter Pills */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {QUICK_FILTERS.map((qf) => {
                  const active = (qf === "All" && !filter) || filter.toLowerCase() === qf.toLowerCase();
                  return (
                    <button
                      key={qf}
                      type="button"
                      onClick={() => setFilter(qf === "All" ? "" : qf)}
                      className={`cursor-pointer rounded-sm px-2.5 py-1 text-[11px] font-medium transition ${
                        active
                          ? "bg-gold-bright text-navy-deep"
                          : "border border-cream/20 bg-navy-royal/70 text-cream/80 hover:border-gold-bright/60"
                      }`}
                    >
                      {qf}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Framed Visual Banner Portrait */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-gold-bright/45 bg-navy-deep shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/russell/banner-identity.jpg"
                    alt="Dr. Engineer Advocate Mohammad Mostafa Kamal Russell — Energy Systems, International Energy Law & Zero-Carbon Innovation"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-gold-bright/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gold-bright">
                  <span>{allTopics.length} INDEXED SUBJECTS</span>
                  <span className="text-cream/70">VISUAL ARCHIVE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Topic Cards Grid — Every Topic Paired with its Related Thumbnail Photo */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((group) => (
            <div
              key={group.topic}
              className="editorial-frame group min-w-0 overflow-hidden rounded-sm border border-border-hairline bg-ivory p-5 transition hover:border-gold-sovereign/75 hover:shadow-md sm:p-6"
            >
              {/* Topic Heading + Topic-Related Visual Thumbnail */}
              <div className="flex min-w-0 items-center gap-4 border-b border-border-hairline/80 pb-4">
                <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/45 bg-navy-deep shadow-2xs">
                  <Image
                    src={group.image}
                    alt={group.topic}
                    width={64}
                    height={48}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="flex min-w-0 items-center gap-1.5 font-editorial-display text-2xl font-semibold leading-tight text-navy-deep">
                    <Hash className="h-4 w-4 shrink-0 text-gold-sovereign" />
                    <span className="truncate">{group.topic}</span>
                  </h2>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-navy-muted">
                    {group.entries.length} {group.entries.length === 1 ? "Indexed Entry" : "Indexed Entries"}
                  </p>
                </div>
              </div>

              <ul className="mt-3 divide-y divide-border-hairline/70">
                {group.entries.map((entry) => (
                  <li key={`${group.topic}-${entry.href}-${entry.title}`} className="py-2.5">
                    <Link
                      href={entry.href}
                      className="group/link flex min-w-0 items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-sovereign">
                          {entry.kind}
                        </p>
                        <p className="mt-0.5 break-words font-editorial-body text-[15px] text-navy-deep group-hover/link:text-navy-royal group-hover/link:underline">
                          {entry.title}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-navy-muted transition group-hover/link:text-gold-sovereign" />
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
