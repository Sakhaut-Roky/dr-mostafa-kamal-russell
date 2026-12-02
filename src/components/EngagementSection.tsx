"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Globe2,
  MapPin,
  Presentation,
  PlayCircle,
  Building2,
  CheckCircle2,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { keynoteEvents, advisoryProjects } from "@/data/engagement";

export function EngagementSection({ compact = false }: { compact?: boolean }) {
  const { lang } = useSite();
  const [activeTab, setActiveTab] = useState<"keynotes" | "advisory">("keynotes");
  const [openSlidesId, setOpenSlidesId] = useState<string | null>(keynoteEvents[0].id);

  return (
    <section id="engagement" className="border-b border-border-hairline bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-border-hairline pb-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-sovereign">
              {lang === "bn"
                ? "০৫ · ইন্টারন্যাশনাল মিডিয়া, স্পিকিং ও অ্যাডভাইজরি"
                : "05 · INTERNATIONAL MEDIA, SPEAKING & ADVISORY"}
            </p>
            <h2
              className={`mt-2.5 text-3xl font-semibold tracking-tight text-navy-deep sm:text-4xl lg:text-[2.7rem] ${
                lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
              }`}
            >
              {lang === "bn"
                ? "বৈশ্বিক সম্মেলন, মূল বক্তৃতা ও জিরো-কার্বন প্রকল্প পোর্টফোলিও"
                : "Global Engagement, Keynotes & Zero-Carbon Advisory Portfolio"}
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed text-navy-slate ${
                lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
              }`}
            >
              {lang === "bn"
                ? "বেইজিং, জেনেভা, অক্সফোর্ড ও ঢাকার আন্তর্জাতিক ফোরামে মূল বক্তৃতা, প্রেজেন্টেশন আর্কাইভ এবং মেগা-স্কেল গ্রিন হাইড্রোজেন ও কার্বন-মুক্ত প্রকল্পের কনসেপচুয়াল ওভারভিউ।"
                : "Keynote addresses at international energy congresses, presentation outlines, and conceptual overviews of mega-scale zero-carbon infrastructure and energy-law advisory."}
            </p>
          </div>
          {compact && (
            <Link
              href="/engagement"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-navy-deep underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
            >
              <span>{lang === "bn" ? "সম্পূর্ণ গ্লোবাল আর্কাইভ" : "Full Global Dossier"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Clean Dual-Mode Switcher */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("keynotes")}
            className={`inline-flex items-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${
              activeTab === "keynotes"
                ? "bg-navy-deep text-gold-bright shadow-sm"
                : "border border-border-hairline bg-ivory text-navy-slate hover:border-gold-sovereign"
            }`}
          >
            <Globe2 className="h-4 w-4" />
            <span className={lang === "bn" ? "font-editorial-bn tracking-normal text-sm" : ""}>
              {lang === "bn"
                ? "আন্তর্জাতিক সম্মেলন ও বক্তৃতা (৪)"
                : "International Conferences & Keynotes (4)"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("advisory")}
            className={`inline-flex items-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${
              activeTab === "advisory"
                ? "bg-navy-deep text-gold-bright shadow-sm"
                : "border border-border-hairline bg-ivory text-navy-slate hover:border-gold-sovereign"
            }`}
          >
            <Building2 className="h-4 w-4" />
            <span className={lang === "bn" ? "font-editorial-bn tracking-normal text-sm" : ""}>
              {lang === "bn"
                ? "বৈশ্বিক পরামর্শ ও মেগা-প্রকল্প পোর্টফোলিও (৪)"
                : "Global Advisory & Zero-Carbon Projects (4)"}
            </span>
          </button>
        </div>

        {/* Tab 1: International Keynotes */}
        {activeTab === "keynotes" && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {keynoteEvents.map((ev) => {
              const slidesOpen = openSlidesId === ev.id;
              return (
                <article
                  key={ev.id}
                  id={ev.id}
                  className="flex flex-col justify-between rounded-sm border border-border-hairline bg-ivory p-6 transition hover:border-gold-sovereign/60 hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-gold-sovereign">
                        <MapPin className="h-3.5 w-3.5" />
                        {ev.location}
                      </span>
                      <span className="text-navy-muted">
                        {ev.date} · {ev.duration}
                      </span>
                    </div>

                    <p className="mt-3 text-xs font-medium text-navy-royal">
                      {lang === "bn" ? ev.eventBn : ev.event} —{" "}
                      <span className="text-navy-muted">{lang === "bn" ? ev.roleBn : ev.role}</span>
                    </p>

                    <h3
                      className={`mt-2 text-xl font-semibold leading-snug text-navy-deep ${
                        lang === "bn" ? "font-editorial-bn text-lg" : "font-editorial-display text-2xl"
                      }`}
                    >
                      {lang === "bn" ? ev.titleBn : ev.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed text-navy-slate ${
                        lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                      }`}
                    >
                      {lang === "bn" ? ev.summaryBn : ev.summary}
                    </p>

                    <blockquote className="mt-4 border-l-2 border-gold-sovereign/70 pl-4 font-editorial-body text-sm italic text-navy-deep">
                      &ldquo;{ev.keyQuote}&rdquo;
                    </blockquote>

                    {slidesOpen && (
                      <div className="mt-5 rounded-sm border border-border-hairline bg-cream p-4">
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-royal">
                          <Presentation className="h-3.5 w-3.5 text-gold-sovereign" />
                          Keynote Presentation Deck Outline
                        </p>
                        <ul className="mt-2.5 space-y-1.5 font-mono text-[11px] text-navy-slate">
                          {ev.slideOutline.map((slide) => (
                            <li key={slide}>{slide}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border-hairline pt-4">
                    <button
                      type="button"
                      onClick={() => setOpenSlidesId(slidesOpen ? null : ev.id)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-cream px-3.5 py-2 text-xs font-medium text-navy-deep transition hover:border-gold-sovereign"
                    >
                      <Presentation className="h-3.5 w-3.5 text-gold-sovereign" />
                      <span>{slidesOpen ? "Hide Slide Outline" : "View Slide Deck Outline"}</span>
                      {slidesOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <span className="inline-flex items-center gap-1.5 text-xs text-navy-muted">
                      <PlayCircle className="h-3.5 w-3.5 text-gold-sovereign" />
                      Archive Transcript Available
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 2: Global Advisory & Mega-Scale Zero-Carbon Projects */}
        {activeTab === "advisory" && (
          <div id="advisory" className="mt-8 grid gap-6 md:grid-cols-2">
            {advisoryProjects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-sm border border-border-hairline bg-ivory p-6 transition hover:border-gold-sovereign/60 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                      {proj.code}
                    </span>
                    <span className="rounded-sm bg-navy-deep px-2.5 py-0.5 text-[11px] font-medium text-gold-bright">
                      {proj.scale}
                    </span>
                  </div>

                  <h3
                    className={`mt-3 text-xl font-semibold text-navy-deep ${
                      lang === "bn" ? "font-editorial-bn text-lg" : "font-editorial-display text-2xl"
                    }`}
                  >
                    {lang === "bn" ? proj.titleBn : proj.title}
                  </h3>
                  <p className="mt-1 text-xs text-navy-muted">
                    {proj.scope} · {proj.region}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-relaxed text-navy-slate ${
                      lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                    }`}
                  >
                    {lang === "bn" ? proj.summaryBn : proj.summary}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-border-hairline pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-muted">
                      Key Conceptual &amp; Legal Deliverables
                    </p>
                    {proj.deliverables.map((d) => (
                      <div key={d} className="flex items-start gap-2 text-xs text-navy-slate">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-sovereign" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-sm border border-gold-sovereign/30 bg-cream px-4 py-2.5 text-xs font-medium text-navy-deep">
                  <span className="text-gold-sovereign">Projected Impact: </span>
                  {proj.impactMetric}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
