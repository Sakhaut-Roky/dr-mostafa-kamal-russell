"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
import { useCms } from "@/context/CmsContext";
import { EditorialReveal } from "@/components/EditorialReveal";

const FORUM_PINS = [
  { id: "oxford-mineral-governance", city: "Oxford", x: 145, y: 74, labelPos: "top" as const },
  { id: "geneva-energy-law-symposium", city: "Geneva", x: 185, y: 92, labelPos: "bottom" as const },
  { id: "dhaka-global-energy-forum", city: "Dhaka", x: 408, y: 138, labelPos: "bottom" as const },
  { id: "beijing-energy-congress", city: "Beijing", x: 486, y: 86, labelPos: "top" as const },
];

export function EngagementSection({ compact = false }: { compact?: boolean }) {
  const { lang } = useSite();
  const { keynoteEvents, advisoryProjects } = useCms();
  const [activeTab, setActiveTab] = useState<"keynotes" | "advisory">("keynotes");
  const [openSlidesId, setOpenSlidesId] = useState<string | null>(keynoteEvents[0]?.id ?? null);
  const [highlightedEventId, setHighlightedEventId] = useState<string>(keynoteEvents[0]?.id ?? "");

  const handlePinSelect = (eventId: string) => {
    setActiveTab("keynotes");
    setHighlightedEventId(eventId);
    setOpenSlidesId(eventId);
  };

  return (
    <section id="engagement" className="border-b border-border-hairline bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header with Global H2 Summit Photo */}
        <div className="grid items-center gap-8 border-b border-border-hairline pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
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
                ? "গ্লোবাল হাইড্রোজেন সামিট, বেইজিং, জেনেভা, অক্সফোর্ড ও ঢাকার আন্তর্জাতিক ফোরামে মূল বক্তৃতা এবং ২০০ মেগাওয়াট গ্রিন হাইড্রোজেন ও পিংক হাইড্রোজেন প্রকল্পের প্রকৌশল ও আইনি পোর্টফোলিও।"
                : "Keynote addresses at the Global H2 Hydrogen Summit, Beijing, Geneva, Oxford, and Dhaka—paired with conceptual engineering blueprints for 200 MW Green Hydrogen and nuclear Pink Hydrogen corridors."}
            </p>
            {compact && (
              <Link
                href="/engagement"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-navy-deep underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
              >
                <span>{lang === "bn" ? "সম্পূর্ণ গ্লোবাল আর্কাইভ" : "Full Global Dossier"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="editorial-frame overflow-hidden rounded-sm border border-gold-sovereign/45 bg-navy-deep shadow-lg">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/russell/global-hydrogen-summit.jpg"
                  alt="Dr. Mohammad Mostafa Kamal Russell speaking at the Global H2 Hydrogen Summit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-2 text-[10px] font-mono uppercase tracking-[0.18em] text-gold-bright">
                <span>GLOBAL H₂ HYDROGEN SUMMIT</span>
                <span className="text-cream/70">KEYNOTE DIPLOMACY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Eurasian-Global Meridian Corridor Map */}
        <EditorialReveal>
          <div className="navy-blueprint mt-9 overflow-hidden rounded-sm border border-gold-sovereign/40 p-5 text-cream shadow-lg sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-bright/20 pb-3">
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                <Globe2 className="h-3.5 w-3.5" />
                {lang === "bn"
                  ? "আন্তর্জাতিক বক্তৃতা ও পরামর্শ মানচিত্র (শহর নির্বাচন করুন)"
                  : "GLOBAL DIALOGUE CORRIDOR · SELECT A FORUM NODE"}
              </span>
              <span className="font-mono text-[10px] text-cream/65">
                OXFORD · GENEVA · DHAKA · BEIJING
              </span>
            </div>

            <div className="mt-4 grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <svg
                  viewBox="0 0 620 200"
                  className="h-44 w-full sm:h-48"
                  role="img"
                  aria-label="Global speaking corridor linking Oxford, Geneva, Dhaka, and Beijing"
                >
                  {/* Meridian & Parallel Latitude Lines */}
                  {[40, 80, 120, 160].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="600"
                      y2={y}
                      stroke="#DDB866"
                      strokeOpacity="0.12"
                      strokeDasharray="3 5"
                    />
                  ))}
                  {[100, 200, 300, 400, 500].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="15"
                      x2={x}
                      y2="185"
                      stroke="#DDB866"
                      strokeOpacity="0.1"
                    />
                  ))}

                  {/* Subtle Stylized Continental Contour Silhouettes (Eurasia & UK) */}
                  <path
                    d="M 110 85 Q 150 52 215 62 T 340 58 T 490 66 Q 535 84 525 118 Q 470 128 430 152 Q 395 162 372 135 Q 315 112 245 116 Q 175 112 122 104 Z"
                    fill="#DDB866"
                    fillOpacity="0.07"
                    stroke="#DDB866"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />

                  {/* Connecting Clean-Energy & Jurisprudence Arcs */}
                  <path
                    d="M 145 74 Q 165 62 185 92"
                    fill="none"
                    stroke="#DDB866"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />
                  <path
                    d="M 185 92 Q 295 45 408 138"
                    fill="none"
                    stroke="#DDB866"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 408 138 Q 455 100 486 86"
                    fill="none"
                    stroke="#DDB866"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 185 92 Q 335 28 486 86"
                    fill="none"
                    stroke="#FAF7F0"
                    strokeOpacity="0.28"
                    strokeDasharray="3 4"
                  />

                  {/* Interactive City Forum Pins */}
                  {FORUM_PINS.map((pin) => {
                    const isSelected = highlightedEventId === pin.id;
                    return (
                      <g
                        key={pin.id}
                        onClick={() => handlePinSelect(pin.id)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r={isSelected ? 14 : 9}
                          fill="#DDB866"
                          fillOpacity={isSelected ? 0.28 : 0.14}
                          className={isSelected ? "animate-pulse-pin" : ""}
                        />
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r={isSelected ? 5.5 : 4}
                          fill={isSelected ? "#FAF7F0" : "#DDB866"}
                          stroke="#071324"
                          strokeWidth="1.5"
                        />
                        <text
                          x={pin.x}
                          y={pin.labelPos === "top" ? pin.y - 16 : pin.y + 22}
                          textAnchor="middle"
                          fill={isSelected ? "#DDB866" : "#FAF7F0"}
                          fontSize="10.5"
                          fontWeight={isSelected ? "700" : "500"}
                          letterSpacing="1.4"
                        >
                          {pin.city.toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active Pin Keynote Spotlight */}
              <div className="rounded-sm border border-gold-bright/25 bg-navy-royal/70 p-4 lg:col-span-4">
                {(() => {
                  const ev =
                    keynoteEvents.find((k) => k.id === highlightedEventId) ?? keynoteEvents[0];
                  return (
                    <>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-bright">
                        {ev.location} · {ev.date}
                      </p>
                      <p className="mt-1.5 font-editorial-display text-xl font-semibold leading-snug text-cream">
                        {lang === "bn" ? ev.eventBn : ev.event}
                      </p>
                      <p className="mt-2 font-editorial-body text-xs italic leading-relaxed text-cream/80">
                        &ldquo;{ev.keyQuote}&rdquo;
                      </p>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* Clean Dual-Mode Switcher */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("keynotes")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${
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
            className={`inline-flex cursor-pointer items-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${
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
              const isHighlighted = highlightedEventId === ev.id;
              return (
                <article
                  key={ev.id}
                  id={ev.id}
                  onMouseEnter={() => setHighlightedEventId(ev.id)}
                  className={`editorial-frame flex flex-col justify-between overflow-hidden rounded-sm border bg-ivory transition hover:shadow-md ${
                    isHighlighted
                      ? "border-gold-sovereign shadow-sm"
                      : "border-border-hairline hover:border-gold-sovereign/60"
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-hairline bg-navy-deep">
                      <Image
                        src={ev.image}
                        alt={ev.event}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-6">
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
                  </div>

                  <div className="mx-6 mb-6 flex flex-wrap items-center justify-between gap-2 border-t border-border-hairline pt-4">
                    <button
                      type="button"
                      onClick={() => setOpenSlidesId(slidesOpen ? null : ev.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border-strong bg-cream px-3.5 py-2 text-xs font-medium text-navy-deep transition hover:border-gold-sovereign"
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
                className="editorial-frame flex flex-col justify-between overflow-hidden rounded-sm border border-border-hairline bg-ivory transition hover:border-gold-sovereign/60 hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-hairline bg-navy-deep">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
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
                </div>

                <div className="mx-6 mb-6 rounded-sm border border-gold-sovereign/30 bg-cream px-4 py-2.5 text-xs font-medium text-navy-deep">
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
