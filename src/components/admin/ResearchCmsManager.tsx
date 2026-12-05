"use client";

import React, { useState } from "react";
import { Plus, Trash2, Save, Leaf, Atom, FileText, FlaskConical } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { useSite } from "@/context/SiteContext";
import type {
  HydrogenDivision,
  ResearchFramework,
  PolicyWhitepaper,
} from "@/data/research";
import { CmsImagePicker } from "@/components/admin/CmsImagePicker";

export function ResearchCmsManager() {
  const {
    hydrogenDivisions,
    researchFrameworks,
    policyWhitepapers,
    updateSection,
  } = useCms();
  const { showToast } = useSite();

  const [subTab, setSubTab] = useState<"hydrogen" | "frameworks" | "whitepapers">("hydrogen");
  const [hydroDraft, setHydroDraft] = useState<HydrogenDivision[]>(hydrogenDivisions);
  const [fwDraft, setFwDraft] = useState<ResearchFramework[]>(researchFrameworks);
  const [wpDraft, setWpDraft] = useState<PolicyWhitepaper[]>(policyWhitepapers);
  const [saving, setSaving] = useState(false);

  const saveHydrogen = async () => {
    setSaving(true);
    try {
      await updateSection("hydrogenDivisions", hydroDraft);
      showToast("Green & Pink Hydrogen divisions updated live!");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const saveFrameworks = async () => {
    setSaving(true);
    try {
      await updateSection("researchFrameworks", fwDraft);
      showToast("Research Frameworks saved live!");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const saveWhitepapers = async () => {
    setSaving(true);
    try {
      await updateSection("policyWhitepapers", wpDraft);
      showToast("Downloadable PDF Policy Whitepapers updated live!");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const addFramework = () => {
    const id = `framework-${Date.now()}`;
    setFwDraft((prev) => [
      ...prev,
      {
        id,
        code: `FRAMEWORK ${prev.length + 1}`,
        title: "New Research Framework",
        titleBn: "নতুন গবেষণা মডেল",
        subtitle: "Technical & policy blueprint",
        subtitleBn: "কারিগরি ও নীতিগত রূপরেখা",
        domain: "Energy Science",
        domainBn: "জ্বালানি বিজ্ঞান",
        image: "/images/russell/green-hydrogen.jpg",
        summary: "Concise executive summary of this theoretical framework.",
        summaryBn: "এই তাত্ত্বিক মডেলের সংক্ষিপ্ত সারসংক্ষেপ।",
        coreThesis: "Core thesis statement.",
        coreThesisBn: "মূল তাত্ত্বিক প্রস্তাবনা।",
        keyPillars: [
          {
            label: "Pillar I",
            detail: "Architectural detail",
            detailBn: "কারিগরি বিবরণ",
          },
        ],
        metrics: [
          { value: "100%", label: "Clean Output" },
          { value: "2026", label: "Edition" },
          { value: "Tier-1", label: "Policy Ready" },
        ],
        diagramType: "proton",
        citationsCount: "Power Energy International Research Centre",
        status: "Active Research Model",
      },
    ]);
  };

  const addWhitepaper = () => {
    const num = wpDraft.length + 1;
    const refCode = `WP-2026-0${num}`;
    setWpDraft((prev) => [
      {
        id: refCode.toLowerCase(),
        refCode,
        title: "New Policy Brief Title",
        titleBn: "নতুন নীতিপত্রের শিরোনাম",
        category: "Energy Policy & Law",
        categoryBn: "জ্বালানি নীতি ও আইন",
        publishedDate: "December 2026",
        pages: 24,
        readTime: "15 min brief",
        abstract: "Executive abstract of the policy whitepaper.",
        abstractBn: "নীতিপত্রের সংক্ষিপ্তসার।",
        keyRecommendations: ["Key policy recommendation 1", "Key policy recommendation 2"],
        sections: [
          {
            heading: "1. Executive Summary",
            body: "Full executive policy analysis ready for automatic PDF generation.",
          },
        ],
        citationApa: `Russell, M. M. K. (2026). New Policy Brief Title (${refCode}). Power Energy International Research Centre.`,
        citationBibtex: `@techreport{russell2026wp${num},\n  author = {Russell, Mohammad Mostafa Kamal},\n  title = {New Policy Brief Title},\n  number = {${refCode}},\n  year = {2026}\n}`,
        audience: ["Energy Ministries", "Researchers"],
      },
      ...prev,
    ]);
  };

  return (
    <div className="mt-7 space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border-strong bg-ivory p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab("hydrogen")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold ${
              subTab === "hydrogen"
                ? "bg-navy-deep text-gold-bright"
                : "border border-border-hairline bg-cream text-navy-slate"
            }`}
          >
            <Leaf className="h-3.5 w-3.5 text-emerald-400" />
            <span>Green &amp; Pink Hydrogen ({hydroDraft.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("frameworks")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold ${
              subTab === "frameworks"
                ? "bg-navy-deep text-gold-bright"
                : "border border-border-hairline bg-cream text-navy-slate"
            }`}
          >
            <FlaskConical className="h-3.5 w-3.5" />
            <span>Research Frameworks ({fwDraft.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("whitepapers")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold ${
              subTab === "whitepapers"
                ? "bg-navy-deep text-gold-bright"
                : "border border-border-hairline bg-cream text-navy-slate"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>PDF Whitepapers ({wpDraft.length})</span>
          </button>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={
            subTab === "hydrogen"
              ? saveHydrogen
              : subTab === "frameworks"
              ? saveFrameworks
              : saveWhitepapers
          }
          className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright hover:bg-navy-royal disabled:opacity-50"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{saving ? "Saving..." : "Save Changes Live"}</span>
        </button>
      </div>

      {/* Sub-tab 1: Green & Pink Hydrogen Divisions */}
      {subTab === "hydrogen" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {hydroDraft.map((div, idx) => {
            const isGreen = div.id === "green-hydrogen";
            return (
              <div
                key={div.id}
                className="space-y-4 rounded-sm border border-border-strong bg-ivory p-6 shadow-xs"
              >
                <div className="flex items-center gap-2 border-b border-border-hairline pb-3">
                  {isGreen ? (
                    <Leaf className="h-4 w-4 text-emerald-700" />
                  ) : (
                    <Atom className="h-4 w-4 text-pink-700" />
                  )}
                  <h3 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                    {div.title}
                  </h3>
                </div>

                <CmsImagePicker
                  label="Division Banner Photo"
                  value={div.image}
                  onChange={(url) =>
                    setHydroDraft((prev) =>
                      prev.map((d, i) => (i === idx ? { ...d, image: url } : d))
                    )
                  }
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep">Title (EN)</label>
                    <input
                      type="text"
                      value={div.title}
                      onChange={(e) =>
                        setHydroDraft((prev) =>
                          prev.map((d, i) => (i === idx ? { ...d, title: e.target.value } : d))
                        )
                      }
                      className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                    />
                  </div>
                  <div>
                    <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                      শিরোনাম (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={div.titleBn}
                      onChange={(e) =>
                        setHydroDraft((prev) =>
                          prev.map((d, i) => (i === idx ? { ...d, titleBn: e.target.value } : d))
                        )
                      }
                      className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-deep">Tagline (EN)</label>
                  <input
                    type="text"
                    value={div.tagline}
                    onChange={(e) =>
                      setHydroDraft((prev) =>
                        prev.map((d, i) => (i === idx ? { ...d, tagline: e.target.value } : d))
                      )
                    }
                    className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep">Energy Source</label>
                    <input
                      type="text"
                      value={div.energySource}
                      onChange={(e) =>
                        setHydroDraft((prev) =>
                          prev.map((d, i) =>
                            i === idx ? { ...d, energySource: e.target.value } : d
                          )
                        )
                      }
                      className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep">Capacity Factor</label>
                    <input
                      type="text"
                      value={div.capacityFactor}
                      onChange={(e) =>
                        setHydroDraft((prev) =>
                          prev.map((d, i) =>
                            i === idx ? { ...d, capacityFactor: e.target.value } : d
                          )
                        )
                      }
                      className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-deep">Summary (EN)</label>
                  <textarea
                    rows={3}
                    value={div.summary}
                    onChange={(e) =>
                      setHydroDraft((prev) =>
                        prev.map((d, i) => (i === idx ? { ...d, summary: e.target.value } : d))
                      )
                    }
                    className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                  />
                </div>

                <div>
                  <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                    সংক্ষিপ্তসার (বাংলা)
                  </label>
                  <textarea
                    rows={3}
                    value={div.summaryBn}
                    onChange={(e) =>
                      setHydroDraft((prev) =>
                        prev.map((d, i) => (i === idx ? { ...d, summaryBn: e.target.value } : d))
                      )
                    }
                    className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sub-tab 2: Flagship Research Frameworks */}
      {subTab === "frameworks" && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addFramework}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-gold-sovereign px-4 py-2 text-xs font-semibold text-navy-deep hover:brightness-105"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add New Research Framework</span>
            </button>
          </div>

          {fwDraft.map((fw, idx) => (
            <div
              key={fw.id}
              className="grid gap-6 rounded-sm border border-border-hairline bg-ivory p-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <CmsImagePicker
                  label="Framework Visual Plate"
                  value={fw.image}
                  onChange={(url) =>
                    setFwDraft((prev) =>
                      prev.map((f, i) => (i === idx ? { ...f, image: url } : f))
                    )
                  }
                />
              </div>

              <div className="space-y-3 lg:col-span-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold-sovereign">
                    {fw.code}
                  </span>
                  {fwDraft.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setFwDraft((prev) => prev.filter((_, i) => i !== idx))}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={fw.title}
                    onChange={(e) =>
                      setFwDraft((prev) =>
                        prev.map((f, i) => (i === idx ? { ...f, title: e.target.value } : f))
                      )
                    }
                    placeholder="Title (EN)"
                    className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm font-semibold text-navy-deep"
                  />
                  <input
                    type="text"
                    value={fw.titleBn}
                    onChange={(e) =>
                      setFwDraft((prev) =>
                        prev.map((f, i) => (i === idx ? { ...f, titleBn: e.target.value } : f))
                      )
                    }
                    placeholder="শিরোনাম (বাংলা)"
                    className="rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-sm font-semibold text-navy-deep"
                  />
                </div>

                <input
                  type="text"
                  value={fw.subtitle}
                  onChange={(e) =>
                    setFwDraft((prev) =>
                      prev.map((f, i) => (i === idx ? { ...f, subtitle: e.target.value } : f))
                    )
                  }
                  placeholder="Subtitle"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-slate"
                />

                <textarea
                  rows={2}
                  value={fw.summary}
                  onChange={(e) =>
                    setFwDraft((prev) =>
                      prev.map((f, i) => (i === idx ? { ...f, summary: e.target.value } : f))
                    )
                  }
                  placeholder="Framework summary (EN)"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                />

                <textarea
                  rows={2}
                  value={fw.coreThesis}
                  onChange={(e) =>
                    setFwDraft((prev) =>
                      prev.map((f, i) => (i === idx ? { ...f, coreThesis: e.target.value } : f))
                    )
                  }
                  placeholder="Core Thesis Quote (EN)"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs italic text-navy-deep"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sub-tab 3: Downloadable PDF Policy Whitepapers */}
      {subTab === "whitepapers" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-navy-muted">
              Every whitepaper added or edited here automatically generates a downloadable PDF Policy Brief!
            </p>
            <button
              type="button"
              onClick={addWhitepaper}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-gold-sovereign px-4 py-2 text-xs font-semibold text-navy-deep hover:brightness-105"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add PDF Whitepaper</span>
            </button>
          </div>

          {wpDraft.map((wp, idx) => (
            <div
              key={wp.id}
              className="space-y-3 rounded-sm border border-border-hairline bg-ivory p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={wp.refCode}
                    onChange={(e) =>
                      setWpDraft((prev) =>
                        prev.map((w, i) => (i === idx ? { ...w, refCode: e.target.value } : w))
                      )
                    }
                    className="w-28 rounded-sm bg-navy-deep px-2.5 py-1 font-mono text-xs font-semibold text-gold-bright"
                  />
                  <input
                    type="text"
                    value={wp.category}
                    onChange={(e) =>
                      setWpDraft((prev) =>
                        prev.map((w, i) => (i === idx ? { ...w, category: e.target.value } : w))
                      )
                    }
                    className="rounded-sm border border-border-hairline bg-cream px-2.5 py-1 text-xs text-navy-deep"
                  />
                </div>
                {wpDraft.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setWpDraft((prev) => prev.filter((_, i) => i !== idx))}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={wp.title}
                  onChange={(e) =>
                    setWpDraft((prev) =>
                      prev.map((w, i) => (i === idx ? { ...w, title: e.target.value } : w))
                    )
                  }
                  placeholder="Whitepaper Title (EN)"
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm font-semibold text-navy-deep"
                />
                <input
                  type="text"
                  value={wp.titleBn}
                  onChange={(e) =>
                    setWpDraft((prev) =>
                      prev.map((w, i) => (i === idx ? { ...w, titleBn: e.target.value } : w))
                    )
                  }
                  placeholder="নীতিপত্রের শিরোনাম (বাংলা)"
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-sm font-semibold text-navy-deep"
                />
              </div>

              <textarea
                rows={2}
                value={wp.abstract}
                onChange={(e) =>
                  setWpDraft((prev) =>
                    prev.map((w, i) => (i === idx ? { ...w, abstract: e.target.value } : w))
                  )
                }
                placeholder="Executive Abstract (included in generated PDF)"
                className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
              />

              <div>
                <label className="block text-[11px] font-semibold text-navy-muted">
                  Key Policy Recommendations (one per line)
                </label>
                <textarea
                  rows={3}
                  value={wp.keyRecommendations.join("\n")}
                  onChange={(e) =>
                    setWpDraft((prev) =>
                      prev.map((w, i) =>
                        i === idx
                          ? {
                              ...w,
                              keyRecommendations: e.target.value
                                .split("\n")
                                .map((l) => l.trim())
                                .filter(Boolean),
                            }
                          : w
                      )
                    )
                  }
                  className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
