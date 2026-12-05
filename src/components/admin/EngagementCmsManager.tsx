"use client";

import React, { useState } from "react";
import { Plus, Trash2, Save, Globe2, Building2 } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { useSite } from "@/context/SiteContext";
import type { KeynoteEvent, AdvisoryProject } from "@/data/engagement";
import { CmsImagePicker } from "@/components/admin/CmsImagePicker";

export function EngagementCmsManager() {
  const { keynoteEvents, advisoryProjects, updateSection } = useCms();
  const { showToast } = useSite();

  const [subTab, setSubTab] = useState<"keynotes" | "advisory">("keynotes");
  const [keynotesDraft, setKeynotesDraft] = useState<KeynoteEvent[]>(keynoteEvents);
  const [advisoryDraft, setAdvisoryDraft] = useState<AdvisoryProject[]>(advisoryProjects);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (subTab === "keynotes") {
        await updateSection("keynoteEvents", keynotesDraft);
        showToast("International Keynotes & Conferences updated live!");
      } else {
        await updateSection("advisoryProjects", advisoryDraft);
        showToast("Global Advisory & Mega-Projects updated live!");
      }
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const addKeynote = () => {
    setKeynotesDraft((prev) => [
      {
        id: `keynote-${Date.now()}`,
        event: "International Energy Summit",
        eventBn: "আন্তর্জাতিক জ্বালানি সম্মেলন",
        location: "London, United Kingdom",
        date: "December 2026",
        role: "Keynote Speaker",
        roleBn: "মূল বক্তা",
        image: "/images/russell/global-hydrogen-summit.jpg",
        title: "New Keynote Address Title",
        titleBn: "নতুন মূল বক্তৃতার শিরোনাম",
        summary: "Summary of the international conference address.",
        summaryBn: "আন্তর্জাতিক সম্মেলনের মূল বক্তব্যের সারসংক্ষেপ।",
        duration: "40 min Keynote",
        slideOutline: ["01 · Introduction", "02 · Core Energy Architecture"],
        keyQuote: "Quote from the keynote speech.",
      },
      ...prev,
    ]);
  };

  const addProject = () => {
    setAdvisoryDraft((prev) => [
      {
        id: `proj-${Date.now()}`,
        code: `PORTFOLIO 0${prev.length + 1} · HYDROGEN & ZERO-CARBON`,
        title: "New Zero-Carbon Infrastructure Project",
        titleBn: "নতুন জিরো-কার্বন প্রকল্প",
        scope: "Master Engineering & Legal Advisory",
        region: "South Asia & Indo-Pacific",
        scale: "Utility-Scale Masterplan",
        image: "/images/russell/green-hydrogen-plant-200mw.jpg",
        summary: "Conceptual engineering and legal overview of this project.",
        summaryBn: "প্রকল্পটির কারিগরি ও আইনি ওভারভিউ।",
        deliverables: ["Engineering masterplan", "Regulatory & safety protocol"],
        impactMetric: "Zero-carbon industrial transformation",
      },
      ...prev,
    ]);
  };

  return (
    <div className="mt-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border-strong bg-ivory p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab("keynotes")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold ${
              subTab === "keynotes"
                ? "bg-navy-deep text-gold-bright"
                : "border border-border-hairline bg-cream text-navy-slate"
            }`}
          >
            <Globe2 className="h-3.5 w-3.5" />
            <span>Keynotes &amp; Summits ({keynotesDraft.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("advisory")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold ${
              subTab === "advisory"
                ? "bg-navy-deep text-gold-bright"
                : "border border-border-hairline bg-cream text-navy-slate"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>Advisory Projects ({advisoryDraft.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={subTab === "keynotes" ? addKeynote : addProject}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-gold-sovereign px-3.5 py-2 text-xs font-semibold text-navy-deep"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{subTab === "keynotes" ? "Add Keynote" : "Add Project"}</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright hover:bg-navy-royal disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Engagement Live"}</span>
          </button>
        </div>
      </div>

      {subTab === "keynotes" && (
        <div className="space-y-5">
          {keynotesDraft.map((ev, idx) => (
            <div key={ev.id} className="grid gap-6 rounded-sm border border-border-hairline bg-ivory p-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <CmsImagePicker
                  label="Conference / Keynote Photo"
                  value={ev.image}
                  onChange={(url) =>
                    setKeynotesDraft((prev) =>
                      prev.map((k, i) => (i === idx ? { ...k, image: url } : k))
                    )
                  }
                />
              </div>
              <div className="space-y-3 lg:col-span-8">
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={ev.location}
                      onChange={(e) =>
                        setKeynotesDraft((prev) =>
                          prev.map((k, i) => (i === idx ? { ...k, location: e.target.value } : k))
                        )
                      }
                      placeholder="City, Country"
                      className="rounded-sm border border-border-hairline bg-cream px-2.5 py-1 text-xs font-semibold text-gold-sovereign"
                    />
                    <input
                      type="text"
                      value={ev.date}
                      onChange={(e) =>
                        setKeynotesDraft((prev) =>
                          prev.map((k, i) => (i === idx ? { ...k, date: e.target.value } : k))
                        )
                      }
                      placeholder="Date"
                      className="rounded-sm border border-border-hairline bg-cream px-2.5 py-1 text-xs text-navy-muted"
                    />
                  </div>
                  {keynotesDraft.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setKeynotesDraft((prev) => prev.filter((_, i) => i !== idx))}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={ev.event}
                  onChange={(e) =>
                    setKeynotesDraft((prev) =>
                      prev.map((k, i) => (i === idx ? { ...k, event: e.target.value } : k))
                    )
                  }
                  placeholder="Conference Name (EN)"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-xs font-semibold text-navy-royal"
                />
                <input
                  type="text"
                  value={ev.title}
                  onChange={(e) =>
                    setKeynotesDraft((prev) =>
                      prev.map((k, i) => (i === idx ? { ...k, title: e.target.value } : k))
                    )
                  }
                  placeholder="Keynote Speech Title (EN)"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm font-semibold text-navy-deep"
                />
                <textarea
                  rows={2}
                  value={ev.summary}
                  onChange={(e) =>
                    setKeynotesDraft((prev) =>
                      prev.map((k, i) => (i === idx ? { ...k, summary: e.target.value } : k))
                    )
                  }
                  placeholder="Keynote Summary"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                />
                <textarea
                  rows={2}
                  value={ev.slideOutline.join("\n")}
                  onChange={(e) =>
                    setKeynotesDraft((prev) =>
                      prev.map((k, i) =>
                        i === idx
                          ? {
                              ...k,
                              slideOutline: e.target.value
                                .split("\n")
                                .map((l) => l.trim())
                                .filter(Boolean),
                            }
                          : k
                      )
                    )
                  }
                  placeholder="Slide Deck Outline (one slide per line)"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-mono text-[11px] text-navy-slate"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === "advisory" && (
        <div className="space-y-5">
          {advisoryDraft.map((proj, idx) => (
            <div key={proj.id} className="grid gap-6 rounded-sm border border-border-hairline bg-ivory p-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <CmsImagePicker
                  label="Project Engineering Visual"
                  value={proj.image}
                  onChange={(url) =>
                    setAdvisoryDraft((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, image: url } : p))
                    )
                  }
                />
              </div>
              <div className="space-y-3 lg:col-span-8">
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={proj.scale}
                    onChange={(e) =>
                      setAdvisoryDraft((prev) =>
                        prev.map((p, i) => (i === idx ? { ...p, scale: e.target.value } : p))
                      )
                    }
                    className="min-w-0 flex-1 rounded-sm bg-navy-deep px-3 py-1.5 text-xs font-medium text-gold-bright"
                  />
                  {advisoryDraft.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setAdvisoryDraft((prev) => prev.filter((_, i) => i !== idx))}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) =>
                    setAdvisoryDraft((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p))
                    )
                  }
                  placeholder="Project Title (EN)"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm font-semibold text-navy-deep"
                />
                <textarea
                  rows={2}
                  value={proj.summary}
                  onChange={(e) =>
                    setAdvisoryDraft((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, summary: e.target.value } : p))
                    )
                  }
                  placeholder="Project Overview"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                />
                <input
                  type="text"
                  value={proj.impactMetric}
                  onChange={(e) =>
                    setAdvisoryDraft((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, impactMetric: e.target.value } : p))
                    )
                  }
                  placeholder="Projected Impact Metric"
                  className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-xs font-medium text-navy-deep"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
