"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Download,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  ArrowUpRight,
  Sparkles,
  Leaf,
  Atom,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useCms } from "@/context/CmsContext";
import { EditorialReveal } from "@/components/EditorialReveal";

export function ResearchSection({ compact = false }: { compact?: boolean }) {
  const { lang, showToast } = useSite();
  const { hydrogenDivisions, researchFrameworks, policyWhitepapers } = useCms();
  const [selectedId, setSelectedId] = useState<string>(researchFrameworks[0]?.id ?? "");
  const [expandedWp, setExpandedWp] = useState<string | null>(policyWhitepapers[0]?.id ?? null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFramework =
    researchFrameworks.find((f) => f.id === selectedId) ?? researchFrameworks[0];

  const handleCopyCitation = async (id: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(`${id}-${label}`);
      showToast(
        lang === "bn"
          ? `${label} সাইটেশন ক্লিপবোর্ডে কপি হয়েছে`
          : `${label} citation copied to clipboard`
      );
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast("Citation ready for copy");
    }
  };

  return (
    <section id="research" className="border-b border-border-hairline bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading with Chapter Portrait of Dr. Russell (S.C.H.O.L.A.R.) */}
        <div className="grid items-center gap-8 border-b border-border-hairline pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-sovereign">
              {lang === "bn"
                ? "০২ · ফ্ল্যাগশিপ রিসার্চ, হাইড্রোজেন বিভাগ ও নীতিপত্র"
                : "02 · FLAGSHIP RESEARCH, HYDROGEN DEPARTMENT & WHITEPAPERS"}
            </p>
            <h2
              className={`mt-2.5 text-3xl font-semibold tracking-tight text-navy-deep sm:text-4xl lg:text-[2.7rem] ${
                lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
              }`}
            >
              {lang === "bn"
                ? "গ্রিন ও পিংক হাইড্রোজেন বিভাগ, মৌলিক তত্ত্ব ও নীতিপত্র"
                : "Green & Pink Hydrogen Divisions, Theoretical Models & Policy Briefs"}
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed text-navy-slate ${
                lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
              }`}
            >
              {lang === "bn"
                ? "হাইড্রোজেন বিভাগকে দুটি স্বতন্ত্র ধারায় বিভক্ত করা হয়েছে—নবায়নযোগ্য গ্রিন হাইড্রোজেন এবং পারমাণবিক-সমন্বিত পিংক হাইড্রোজেন—এর পাশাপাশি জিরো-কার্বন অবকাঠামো, ন্যানোম্যাটেরিয়াল ও আন্তর্জাতিক জ্বালানি আইনের পিডিএফ নীতিপত্র।"
                : "Structured around two dedicated Hydrogen Energy Divisions—Renewable Green Hydrogen and Nuclear-Coupled Pink Hydrogen—alongside Principia Energetica, zero-carbon urban grids, nanomaterials, and downloadable PDF policy briefs."}
            </p>
            {compact && (
              <Link
                href="/research"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-navy-deep underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
              >
                <span>{lang === "bn" ? "সম্পূর্ণ গবেষণা আর্কাইভ" : "Full Research Archive"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {/* Chapter 02 Portrait Card */}
          <div className="lg:col-span-4">
            <div className="editorial-frame flex items-center gap-4 rounded-sm border border-border-strong bg-ivory p-3.5 shadow-sm">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/40">
                <Image
                  src="/images/russell/scholar-portrait.jpg"
                  alt="Dr. Mohammad Mostafa Kamal Russell — S.C.H.O.L.A.R. Research Chapter Portrait"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                  PRINCIPAL INVESTIGATOR
                </p>
                <p className="mt-0.5 font-editorial-display text-lg font-semibold leading-snug text-navy-deep">
                  Dr. M. K. Russell
                </p>
                <p className="mt-1 text-[11px] leading-snug text-navy-muted">
                  Power Energy International Research Centre · Ph.D. Energy &amp; Georesources
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Dual Hydrogen Department Split: Green Hydrogen vs Pink Hydrogen */}
        <EditorialReveal>
          <div id="hydrogen-department" className="mt-12 scroll-mt-24">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                  {lang === "bn"
                    ? "হাইড্রোজেন বিভাগ — দুটি স্বতন্ত্র ধারা"
                    : "HYDROGEN ENERGY DEPARTMENT · DUAL DIVISIONS"}
                </p>
                <h3
                  className={`mt-1 text-2xl font-semibold text-navy-deep sm:text-3xl ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-display"
                  }`}
                >
                  {lang === "bn"
                    ? "১. গ্রিন হাইড্রোজেন (Green Hydrogen)  এবং  ২. পিংক হাইড্রোজেন (Pink Hydrogen)"
                    : "Division I: Green Hydrogen  &  Division II: Pink Hydrogen"}
                </h3>
              </div>
              <span className="text-xs text-navy-muted">
                {lang === "bn"
                  ? "নবায়নযোগ্য ও পারমাণবিক ক্লিন হাইড্রোজেনের সমন্বিত রোডম্যাপ"
                  : "Renewable Electrolysis × Nuclear-Hydrogen Baseload Synergy"}
              </span>
            </div>

            <div className="grid gap-7 lg:grid-cols-2">
              {hydrogenDivisions.map((div) => {
                const isGreen = div.id === "green-hydrogen";
                return (
                  <article
                    key={div.id}
                    className={`group overflow-hidden rounded-sm border bg-navy-deep text-cream shadow-xl transition hover:-translate-y-0.5 ${
                      isGreen ? "border-emerald-500/45" : "border-pink-400/45"
                    }`}
                  >
                    {/* Clean Division Header Bar Above Image */}
                    <div
                      className={`flex items-center justify-between border-b px-5 py-2.5 ${
                        isGreen
                          ? "border-emerald-500/30 bg-emerald-950/60"
                          : "border-pink-400/30 bg-pink-950/60"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          isGreen ? "text-emerald-300" : "text-pink-200"
                        }`}
                      >
                        {isGreen ? <Leaf className="h-3.5 w-3.5" /> : <Atom className="h-3.5 w-3.5" />}
                        <span>{lang === "bn" ? div.badgeBn : div.badge}</span>
                      </span>
                      <span className="font-mono text-[10px] text-cream/70">
                        {isGreen ? "RENEWABLE H₂" : "NUCLEAR H₂"}
                      </span>
                    </div>

                    {/* Visual Banner with Dr. Russell's Exact Division Photo */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
                      <Image
                        src={div.image}
                        alt={div.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Division Body */}
                    <div className="p-6 sm:p-7">
                      <h3
                        className={`text-2xl font-semibold sm:text-3xl ${
                          isGreen ? "text-emerald-300" : "text-pink-300"
                        } ${lang === "bn" ? "font-editorial-bn text-xl sm:text-2xl" : "font-editorial-display"}`}
                      >
                        {lang === "bn" ? div.titleBn : div.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs text-gold-bright/90 ${
                          lang === "bn" ? "font-editorial-bn text-sm" : "italic"
                        }`}
                      >
                        {lang === "bn" ? div.taglineBn : div.tagline}
                      </p>

                      <p
                        className={`mt-4 text-sm leading-relaxed text-cream/80 ${
                          lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                        }`}
                      >
                        {lang === "bn" ? div.summaryBn : div.summary}
                      </p>

                      {/* Technical Specs Strip */}
                      <div className="mt-5 grid gap-3 rounded-sm border border-white/10 bg-navy-royal/60 p-4 text-xs sm:grid-cols-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gold-bright">
                            {lang === "bn" ? "শক্তির উৎস" : "Primary Energy Source"}
                          </p>
                          <p className={`mt-0.5 text-cream/90 ${lang === "bn" ? "font-editorial-bn" : ""}`}>
                            {lang === "bn" ? div.energySourceBn : div.energySource}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gold-bright">
                            {lang === "bn" ? "মূল প্রযুক্তি" : "Core Technology"}
                          </p>
                          <p className={`mt-0.5 text-cream/90 ${lang === "bn" ? "font-editorial-bn" : ""}`}>
                            {lang === "bn" ? div.coreTechnologyBn : div.coreTechnology}
                          </p>
                        </div>
                        <div className="sm:col-span-2 border-t border-white/10 pt-2.5">
                          <span className="text-[10px] uppercase tracking-wider text-gold-bright">
                            Capacity Factor:{" "}
                          </span>
                          <span className="font-mono font-semibold text-cream">{div.capacityFactor}</span>
                        </div>
                      </div>

                      {/* Use Cases */}
                      <ul className="mt-4 space-y-1.5 text-xs text-cream/80">
                        {(lang === "bn" ? div.primaryUseCasesBn : div.primaryUseCases).map((u) => (
                          <li key={u} className="flex items-start gap-2">
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isGreen ? "text-emerald-400" : "text-pink-300"
                              }`}
                            />
                            <span className={lang === "bn" ? "font-editorial-bn" : ""}>{u}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Action Buttons */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/15 pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedId(
                              isGreen ? "green-hydrogen-division" : "pink-hydrogen-division"
                            )
                          }
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-semibold transition ${
                            isGreen
                              ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/50 hover:bg-emerald-500/30"
                              : "bg-pink-500/20 text-pink-200 border border-pink-400/50 hover:bg-pink-500/30"
                          }`}
                        >
                          <span>
                            {lang === "bn" ? "পূর্ণাঙ্গ মডেল দেখুন" : "Inspect Technical Model"}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>

                        <Link
                          href={div.essayLink}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-gold-bright underline decoration-gold-bright/40 underline-offset-4 hover:text-cream"
                        >
                          <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                            {lang === "bn" ? "গবেষণা প্রবন্ধ পড়ুন" : "Read Full Essay →"}
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        {/* Part A: Interactive Flagship Research Frameworks (All 5 with Authentic Photos) */}
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          {/* Selector Rail */}
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
            {researchFrameworks.map((fw) => {
              const isActive = fw.id === activeFramework.id;
              return (
                <button
                  key={fw.id}
                  id={fw.id}
                  type="button"
                  onClick={() => setSelectedId(fw.id)}
                  className={`group flex w-full min-w-0 cursor-pointer items-center gap-3 overflow-hidden rounded-sm border p-3.5 text-left transition-all sm:gap-3.5 sm:p-4 ${
                    isActive
                      ? "border-navy-deep bg-navy-deep text-cream shadow-lg"
                      : "border-border-hairline bg-ivory text-navy-deep hover:border-gold-sovereign/70"
                  }`}
                >
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/30 bg-navy-deep sm:h-16 sm:w-20">
                    <Image
                      src={fw.image}
                      alt={fw.title}
                      width={80}
                      height={64}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`block truncate text-[9.5px] font-semibold uppercase tracking-[0.14em] ${
                          fw.hydrogenTrack === "Pink Hydrogen"
                            ? isActive
                              ? "text-pink-300"
                              : "text-pink-700"
                            : fw.hydrogenTrack === "Green Hydrogen"
                            ? isActive
                              ? "text-emerald-300"
                              : "text-emerald-700"
                            : isActive
                            ? "text-gold-bright"
                            : "text-gold-sovereign"
                        }`}
                      >
                        {fw.code}
                      </span>
                    </div>
                    <h3
                      className={`mt-1 break-words text-base font-semibold leading-snug sm:text-lg ${
                        lang === "bn" ? "font-editorial-bn text-sm sm:text-base" : "font-editorial-display sm:text-xl"
                      }`}
                    >
                      {lang === "bn" ? fw.titleBn : fw.title}
                    </h3>
                    <p
                      className={`mt-0.5 truncate text-xs ${
                        isActive ? "text-cream/70" : "text-navy-muted"
                      }`}
                    >
                      {lang === "bn" ? fw.domainBn : fw.domain}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Framework Deep Dossier with High-Res Chapter Visual */}
          <div className="min-w-0 lg:col-span-7">
            <div className="editorial-frame flex h-full flex-col justify-between rounded-sm border border-border-strong bg-ivory shadow-md">
              {/* Top Navy Blueprint Header + Authentic Research Visual */}
              <div className="navy-blueprint rounded-t-sm border-b border-gold-sovereign/30 p-6 text-cream sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                    <Sparkles className="h-3 w-3" />
                    {activeFramework.status}
                  </span>
                  <span className="text-[11px] text-cream/65">
                    {activeFramework.citationsCount}
                  </span>
                </div>

                <h3
                  className={`mt-3 text-3xl font-semibold text-cream sm:text-4xl ${
                    lang === "bn" ? "font-editorial-bn text-2xl sm:text-3xl" : "font-editorial-display"
                  }`}
                >
                  {lang === "bn" ? activeFramework.titleBn : activeFramework.title}
                </h3>
                <p
                  className={`mt-2 text-sm text-cream/80 ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-base italic"
                  }`}
                >
                  {lang === "bn" ? activeFramework.subtitleBn : activeFramework.subtitle}
                </p>

                {/* Client's Authentic Research Visual Plate */}
                <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-sm border border-gold-bright/30 bg-navy-deep">
                  <Image
                    src={activeFramework.image}
                    alt={activeFramework.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-gold-bright/20 pt-4">
                  {activeFramework.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-editorial-display text-xl font-semibold text-gold-bright sm:text-2xl">
                        {m.value}
                      </p>
                      <p className="text-[11px] text-cream/70">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Body Thesis & Pillars */}
              <div className="p-6 sm:p-8">
                <p
                  className={`text-sm leading-relaxed text-navy-slate ${
                    lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-base"
                  }`}
                >
                  {lang === "bn" ? activeFramework.summaryBn : activeFramework.summary}
                </p>

                <blockquote className="my-6 border-l-2 border-gold-sovereign bg-cream/80 px-5 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                    {lang === "bn" ? "মূল তাত্ত্বিক প্রস্তাবনা" : "CORE THESIS"}
                  </p>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed text-navy-deep ${
                      lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px] italic"
                    }`}
                  >
                    &ldquo;
                    {lang === "bn" ? activeFramework.coreThesisBn : activeFramework.coreThesis}
                    &rdquo;
                  </p>
                </blockquote>

                <div className="space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-muted">
                    {lang === "bn" ? "প্রধান কারিগরি ও আইনি স্তম্ভ" : "ARCHITECTURAL PILLARS"}
                  </p>
                  {activeFramework.keyPillars.map((pillar, i) => (
                    <div
                      key={pillar.label}
                      className="flex items-start gap-3 rounded-sm border border-border-hairline bg-cream/55 px-4 py-3"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-gold-sovereign">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-navy-deep">{pillar.label}</p>
                        <p
                          className={`mt-0.5 text-xs leading-relaxed text-navy-slate ${
                            lang === "bn" ? "font-editorial-bn" : ""
                          }`}
                        >
                          {lang === "bn" ? pillar.detailBn : pillar.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Downloadable Policy Briefs (Whitepapers) */}
        <div id="whitepapers" className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                {lang === "bn" ? "ডাউনলোডযোগ্য পলিসি ব্রিফ" : "DOWNLOADABLE POLICY BRIEFS (PDF)"}
              </p>
              <h3
                className={`mt-1.5 text-2xl font-semibold text-navy-deep sm:text-3xl ${
                  lang === "bn" ? "font-editorial-bn" : "font-editorial-display"
                }`}
              >
                {lang === "bn"
                  ? "গবেষক, নীতিনির্ধারক ও সাংবাদিকদের জন্য রেফারেন্স নীতিপত্র"
                  : "Whitepapers for Researchers, Ministries & Policy Journalists"}
              </h3>
            </div>
            <p className="text-xs text-navy-muted">
              {lang === "bn"
                ? "সরাসরি প্রিন্ট-যোগ্য পিডিএফ এবং APA / BibTeX রেফারেন্সসহ"
                : "Instant formatted PDF download · APA & BibTeX citation ready"}
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {policyWhitepapers.map((wp) => {
              const isOpen = expandedWp === wp.id;
              const wpThumb =
                wp.id === "wp-2026-05"
                  ? "/images/russell/pink-hydrogen.jpg"
                  : wp.id === "wp-2026-01"
                  ? "/images/russell/green-hydrogen-plant-200mw.jpg"
                  : wp.id === "wp-2026-02"
                  ? "/images/russell/bangladesh-sovereign.jpg"
                  : "/images/russell/executive-law.jpg";
              return (
                <article
                  key={wp.id}
                  id={wp.id}
                  className="editorial-frame flex flex-col justify-between rounded-sm border border-border-hairline bg-ivory p-6 transition hover:-translate-y-0.5 hover:border-gold-sovereign/70 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/40 bg-navy-deep">
                        <Image
                          src={wpThumb}
                          alt={wp.title}
                          width={80}
                          height={56}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 rounded-sm bg-navy-deep px-2.5 py-1 font-mono text-[11px] font-semibold text-gold-bright">
                            <FileText className="h-3 w-3" />
                            {wp.refCode}
                          </span>
                          <span className="text-navy-muted">
                            {wp.publishedDate} · {wp.pages} pp.
                          </span>
                        </div>
                        <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-sovereign">
                          {lang === "bn" ? wp.categoryBn : wp.category}
                        </p>
                      </div>
                    </div>

                    <h3
                      className={`mt-3 text-xl font-semibold leading-snug text-navy-deep ${
                        lang === "bn" ? "font-editorial-bn text-lg" : "font-editorial-display text-2xl"
                      }`}
                    >
                      {lang === "bn" ? wp.titleBn : wp.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed text-navy-slate ${
                        lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                      }`}
                    >
                      {lang === "bn" ? wp.abstractBn : wp.abstract}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {wp.audience.map((aud) => (
                        <span
                          key={aud}
                          className="rounded-sm border border-border-hairline bg-cream px-2 py-0.5 text-[11px] text-navy-muted"
                        >
                          {aud}
                        </span>
                      ))}
                    </div>

                    {isOpen && (
                      <div className="mt-5 rounded-sm border border-border-hairline bg-cream/75 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-royal">
                          {lang === "bn" ? "প্রধান নীতিগত সুপারিশমালা" : "KEY POLICY RECOMMENDATIONS"}
                        </p>
                        <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-navy-slate">
                          {wp.keyRecommendations.map((rec, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-sovereign" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 border-t border-border-hairline pt-3 text-[11px] text-navy-muted">
                          <span className="font-semibold text-navy-deep">APA: </span>
                          {wp.citationApa}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border-hairline pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          const { triggerWhitepaperDownload } = await import("@/lib/pdfGenerator");
                          triggerWhitepaperDownload(wp);
                          showToast(
                            lang === "bn"
                              ? `${wp.refCode} পিডিএফ ডাউনলোড শুরু হয়েছে`
                              : `Downloading ${wp.refCode} Policy Brief PDF`
                          );
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-4 py-2 text-xs font-medium text-cream transition hover:bg-navy-royal"
                      >
                        <Download className="h-3.5 w-3.5 text-gold-bright" />
                        <span>{lang === "bn" ? "PDF ডাউনলোড করুন" : "Download PDF"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(wp.id, wp.citationApa, "APA")}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs font-medium text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
                      >
                        {copiedId === `${wp.id}-APA` ? (
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-gold-sovereign" />
                        )}
                        <span>Cite APA</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(wp.id, wp.citationBibtex, "BibTeX")}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs font-medium text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
                      >
                        {copiedId === `${wp.id}-BibTeX` ? (
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-gold-sovereign" />
                        )}
                        <span>BibTeX</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedWp(isOpen ? null : wp.id)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-navy-royal hover:text-gold-sovereign"
                    >
                      <span>{isOpen ? "Hide Brief" : "Preview Brief"}</span>
                      {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
