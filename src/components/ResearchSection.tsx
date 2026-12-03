"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import {
  researchFrameworks,
  policyWhitepapers,
  type ResearchFramework,
} from "@/data/research";
import { triggerWhitepaperDownload } from "@/lib/pdfGenerator";

function FrameworkSchematic({ type }: { type: ResearchFramework["diagramType"] }) {
  if (type === "principia") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full" aria-hidden="true">
        <line x1="20" y1="95" x2="240" y2="95" stroke="#D4AF61" strokeOpacity="0.4" />
        <line x1="35" y1="20" x2="35" y2="105" stroke="#D4AF61" strokeOpacity="0.4" />
        <path
          d="M 35 88 Q 95 82 140 52 T 235 24"
          fill="none"
          stroke="#D4AF61"
          strokeWidth="2"
        />
        <path
          d="M 35 40 Q 105 55 155 72 T 235 90"
          fill="none"
          stroke="#FAF8F3"
          strokeOpacity="0.35"
          strokeDasharray="4 3"
          strokeWidth="1.4"
        />
        <circle cx="140" cy="52" r="4" fill="#D4AF61" />
        <text x="148" y="48" fill="#FAF8F3" fontSize="8" letterSpacing="0.8">
          EROI PARITY NODE
        </text>
        <text x="235" y="18" textAnchor="end" fill="#D4AF61" fontSize="7.5">
          ZERO-CARBON SURPLUS
        </text>
        <text x="235" y="108" textAnchor="end" fill="#FAF8F3" fillOpacity="0.55" fontSize="7">
          TIME HORIZON (2026–2050)
        </text>
      </svg>
    );
  }
  if (type === "proton") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full" aria-hidden="true">
        <rect x="24" y="28" width="54" height="64" rx="2" fill="none" stroke="#D4AF61" strokeOpacity="0.6" />
        <text x="51" y="56" textAnchor="middle" fill="#FAF8F3" fontSize="8">H₂O + e⁻</text>
        <text x="51" y="70" textAnchor="middle" fill="#D4AF61" fontSize="7">ANODE</text>
        <rect x="104" y="22" width="52" height="76" rx="2" fill="#D4AF61" fillOpacity="0.14" stroke="#D4AF61" />
        <text x="130" y="55" textAnchor="middle" fill="#D4AF61" fontSize="8.5" fontWeight="600">PLASMA</text>
        <text x="130" y="68" textAnchor="middle" fill="#FAF8F3" fontSize="7">H⁺ MEMBRANE</text>
        <rect x="182" y="28" width="54" height="64" rx="2" fill="none" stroke="#D4AF61" strokeOpacity="0.6" />
        <text x="209" y="56" textAnchor="middle" fill="#FAF8F3" fontSize="8">PURE H₂</text>
        <text x="209" y="70" textAnchor="middle" fill="#D4AF61" fontSize="7">78% COGEN</text>
        <line x1="78" y1="60" x2="104" y2="60" stroke="#D4AF61" strokeWidth="1.5" />
        <line x1="156" y1="60" x2="182" y2="60" stroke="#D4AF61" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === "infrastructure") {
    return (
      <svg viewBox="0 0 260 120" className="h-28 w-full" aria-hidden="true">
        <polygon points="130,18 215,52 130,86 45,52" fill="#D4AF61" fillOpacity="0.12" stroke="#D4AF61" />
        <polygon points="130,36 190,60 130,84 70,60" fill="none" stroke="#FAF8F3" strokeOpacity="0.4" />
        <circle cx="130" cy="52" r="5" fill="#D4AF61" />
        <text x="130" y="106" textAnchor="middle" fill="#FAF8F3" fillOpacity="0.75" fontSize="7.5" letterSpacing="1.2">
          BI-DIRECTIONAL MICROGRID × LOW-CARBON CIVIC FABRIC
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 120" className="h-28 w-full" aria-hidden="true">
      <circle cx="80" cy="60" r="34" fill="none" stroke="#D4AF61" strokeOpacity="0.65" />
      <circle cx="180" cy="60" r="34" fill="none" stroke="#FAF8F3" strokeOpacity="0.4" />
      <path d="M 114 48 L 146 48 M 146 72 L 114 72" stroke="#D4AF61" strokeWidth="1.4" />
      <text x="80" y="58" textAnchor="middle" fill="#FAF8F3" fontSize="7.5">CLEAN</text>
      <text x="80" y="69" textAnchor="middle" fill="#D4AF61" fontSize="7">HYDRO-MET</text>
      <text x="180" y="58" textAnchor="middle" fill="#FAF8F3" fontSize="7.5">CIRCULAR</text>
      <text x="180" y="69" textAnchor="middle" fill="#D4AF61" fontSize="7">RECOVERY</text>
    </svg>
  );
}

export function ResearchSection({ compact = false }: { compact?: boolean }) {
  const { lang, showToast } = useSite();
  const [selectedId, setSelectedId] = useState<string>(researchFrameworks[0].id);
  const [expandedWp, setExpandedWp] = useState<string | null>(policyWhitepapers[0].id);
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
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-border-hairline pb-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-sovereign">
              {lang === "bn"
                ? "০২ · ফ্ল্যাগশিপ রিসার্চ ও নীতিপত্র"
                : "02 · FLAGSHIP RESEARCH & WHITEPAPERS"}
            </p>
            <h2
              className={`mt-2.5 text-3xl font-semibold tracking-tight text-navy-deep sm:text-4xl lg:text-[2.7rem] ${
                lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
              }`}
            >
              {lang === "bn"
                ? "মৌলিক তাত্ত্বিক মডেল ও ডাউনলোডযোগ্য নীতিপত্র"
                : "Original Theoretical Models & Citable Policy Briefs"}
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed text-navy-slate ${
                lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
              }`}
            >
              {lang === "bn"
                ? "গ্রিন হাইড্রোজেন, হাইড্রোজেন প্লাজমা সেল, জিরো-কার্বন অবকাঠামো এবং আন্তর্জাতিক জ্বালানি আইন নিয়ে মৌলিক গবেষণা কাঠামো ও পিডিএফ পলিসি ব্রিফ।"
                : "Foundational scientific frameworks and peer-citable policy whitepapers spanning green hydrogen, hydrogen plasma cells, zero-carbon infrastructure, metallurgy, and international energy jurisprudence."}
            </p>
          </div>
          {compact && (
            <Link
              href="/research"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-navy-deep underline decoration-gold-sovereign underline-offset-4 hover:text-gold-sovereign"
            >
              <span>{lang === "bn" ? "সম্পূর্ণ গবেষণা আর্কাইভ" : "Full Research Archive"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Part A: Interactive Flagship Research Frameworks */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Selector Rail */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {researchFrameworks.map((fw) => {
              const isActive = fw.id === activeFramework.id;
              return (
                <button
                  key={fw.id}
                  id={fw.id}
                  type="button"
                  onClick={() => setSelectedId(fw.id)}
                  className={`group rounded-sm border p-5 text-left transition-all ${
                    isActive
                      ? "border-navy-deep bg-navy-deep text-cream shadow-lg"
                      : "border-border-hairline bg-ivory text-navy-deep hover:border-gold-sovereign/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                        isActive ? "text-gold-bright" : "text-gold-sovereign"
                      }`}
                    >
                      {fw.code}
                    </span>
                    <span
                      className={`text-[11px] ${
                        isActive ? "text-cream/70" : "text-navy-muted"
                      }`}
                    >
                      {lang === "bn" ? fw.domainBn : fw.domain}
                    </span>
                  </div>
                  <h3
                    className={`mt-2 text-xl font-semibold ${
                      lang === "bn" ? "font-editorial-bn text-lg" : "font-editorial-display text-2xl"
                    }`}
                  >
                    {lang === "bn" ? fw.titleBn : fw.title}
                  </h3>
                  <p
                    className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                      isActive ? "text-cream/75" : "text-navy-slate"
                    } ${lang === "bn" ? "font-editorial-bn" : ""}`}
                  >
                    {lang === "bn" ? fw.subtitleBn : fw.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Framework Deep Dossier */}
          <div className="lg:col-span-7">
            <div className="editorial-frame flex h-full flex-col justify-between rounded-sm border border-border-strong bg-ivory shadow-md">
              {/* Top Navy Blueprint Header */}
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

                <div className="mt-5 rounded-sm border border-gold-bright/20 bg-navy-deep/60 p-3">
                  <FrameworkSchematic type={activeFramework.diagramType} />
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
              return (
                <article
                  key={wp.id}
                  id={wp.id}
                  className="editorial-frame flex flex-col justify-between rounded-sm border border-border-hairline bg-ivory p-6 transition hover:-translate-y-0.5 hover:border-gold-sovereign/70 hover:shadow-lg"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-sm bg-navy-deep px-2.5 py-1 font-mono text-[11px] font-semibold text-gold-bright">
                        <FileText className="h-3 w-3" />
                        {wp.refCode}
                      </span>
                      <span className="text-navy-muted">
                        {wp.publishedDate} · {wp.pages} pp. · {wp.readTime}
                      </span>
                    </div>

                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-sovereign">
                      {lang === "bn" ? wp.categoryBn : wp.category}
                    </p>
                    <h4
                      className={`mt-1.5 text-xl font-semibold leading-snug text-navy-deep ${
                        lang === "bn" ? "font-editorial-bn text-lg" : "font-editorial-display text-2xl"
                      }`}
                    >
                      {lang === "bn" ? wp.titleBn : wp.title}
                    </h4>

                    <p
                      className={`mt-3 text-sm leading-relaxed text-navy-slate ${
                        lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15px]"
                      }`}
                    >
                      {lang === "bn" ? wp.abstractBn : wp.abstract}
                    </p>

                    {/* Audience tags */}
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

                    {/* Expandable Policy Recommendations */}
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

                  {/* Action Footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border-hairline pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          triggerWhitepaperDownload(wp);
                          showToast(
                            lang === "bn"
                              ? `${wp.refCode} পিডিএফ ডাউনলোড শুরু হয়েছে`
                              : `Downloading ${wp.refCode} Policy Brief PDF`
                          );
                        }}
                        className="inline-flex items-center gap-2 rounded-sm bg-navy-deep px-4 py-2 text-xs font-medium text-cream transition hover:bg-navy-royal"
                      >
                        <Download className="h-3.5 w-3.5 text-gold-bright" />
                        <span>{lang === "bn" ? "PDF ডাউনলোড করুন" : "Download PDF"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(wp.id, wp.citationApa, "APA")}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs font-medium text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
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
                        className="inline-flex items-center gap-1.5 rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs font-medium text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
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
                      className="inline-flex items-center gap-1 text-xs font-medium text-navy-royal hover:text-gold-sovereign"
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
