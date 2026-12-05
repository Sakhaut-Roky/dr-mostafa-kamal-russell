"use client";

import React, { useState } from "react";
import { Plus, Trash2, Save, BookOpen, Clock } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { useSite } from "@/context/SiteContext";
import type { BookItem, ForthcomingWork } from "@/data/books";

const COVER_PRESETS = [
  {
    name: "Royal Navy & Gold",
    bg: "linear-gradient(155deg, #0A192F 0%, #132C4E 65%, #081222 100%)",
    spine: "#071222",
    accent: "#D4AF61",
  },
  {
    name: "Forest Emerald & Gold",
    bg: "linear-gradient(155deg, #1B2A22 0%, #10201A 65%, #091310 100%)",
    spine: "#0A1410",
    accent: "#D8B467",
  },
  {
    name: "Burgundy & Brass",
    bg: "linear-gradient(155deg, #2D1E1B 0%, #1C1414 65%, #110C0C 100%)",
    spine: "#140E0D",
    accent: "#CFA55B",
  },
  {
    name: "Imperial Indigo & Gold",
    bg: "linear-gradient(155deg, #1E182B 0%, #110F21 65%, #090814 100%)",
    spine: "#0A0814",
    accent: "#D4AF61",
  },
];

export function BooksCmsManager() {
  const { publishedBooks, forthcomingWorks, updateSection } = useCms();
  const { showToast } = useSite();

  const [subTab, setSubTab] = useState<"published" | "forthcoming">("published");
  const [booksDraft, setBooksDraft] = useState<BookItem[]>(publishedBooks);
  const [forthDraft, setForthDraft] = useState<ForthcomingWork[]>(forthcomingWorks);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (subTab === "published") {
        await updateSection("publishedBooks", booksDraft);
        showToast("Published 3D Books Library updated live!");
      } else {
        await updateSection("forthcomingWorks", forthDraft);
        showToast("Forthcoming Manuscripts shelf updated live!");
      }
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const addBook = () => {
    setBooksDraft((prev) => [
      ...prev,
      {
        id: `book-${Date.now()}`,
        title: "New Monograph Volume",
        titleBn: "নতুন প্রকাশিত গ্রন্থ",
        subtitle: "Academic Treatise & Global Policy Monograph",
        subtitleBn: "একাডেমিক ও নীতিগত গ্রন্থ",
        year: "2026",
        edition: "First Hardcover Edition",
        publisher: "Sovereign Policy & Energy Press",
        isbn: "978-984-9912-99-9",
        pages: 340,
        category: "Energy & Law",
        categoryBn: "জ্বালানি ও আইন",
        coverTheme: {
          ...COVER_PRESETS[0],
          text: "#FAF8F3",
          emblem: "carbon",
        },
        synopsis: "Synopsis of the published volume.",
        synopsisBn: "গ্রন্থের মূল সারসংক্ষেপ।",
        tableOfContents: [
          { chapter: "Ch. 01", title: "Foundational Introduction", titleBn: "প্রাথমিক অধ্যায়" },
        ],
        sampleExcerpt: "Opening excerpt from the volume.",
        platforms: [{ name: "Amazon International", url: "https://www.amazon.com" }],
      },
    ]);
  };

  const addForthcoming = () => {
    setForthDraft((prev) => [
      ...prev,
      {
        id: `forth-${Date.now()}`,
        title: "New Forthcoming Manuscript",
        titleBn: "আসন্ন নতুন পাণ্ডুলিপি",
        subtitle: "Work in Progress",
        subtitleBn: "প্রকাশের অপেক্ষায়",
        expectedRelease: "2028",
        progress: 40,
        stage: "Drafting Manuscript",
        stageBn: "পাণ্ডুলিপি রচনা পর্যায়",
        description: "Short preview of the upcoming work.",
        descriptionBn: "আসন্ন গ্রন্থটির সংক্ষিপ্ত পরিচিতি।",
      },
    ]);
  };

  return (
    <div className="mt-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border-strong bg-ivory p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab("published")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold ${
              subTab === "published"
                ? "bg-navy-deep text-gold-bright"
                : "border border-border-hairline bg-cream text-navy-slate"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Published 3D Books ({booksDraft.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("forthcoming")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-semibold ${
              subTab === "forthcoming"
                ? "bg-navy-deep text-gold-bright"
                : "border border-border-hairline bg-cream text-navy-slate"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Forthcoming Manuscripts ({forthDraft.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={subTab === "published" ? addBook : addForthcoming}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-gold-sovereign px-3.5 py-2 text-xs font-semibold text-navy-deep"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{subTab === "published" ? "Add 3D Book" : "Add Manuscript"}</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright hover:bg-navy-royal disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Library Live"}</span>
          </button>
        </div>
      </div>

      {subTab === "published" && (
        <div className="space-y-5">
          {booksDraft.map((book, idx) => (
            <div key={book.id} className="space-y-4 rounded-sm border border-border-hairline bg-ivory p-6">
              <div className="flex items-center justify-between border-b border-border-hairline pb-3">
                <span className="font-mono text-xs font-semibold text-gold-sovereign">
                  3D VOLUME 0{idx + 1} · {book.isbn}
                </span>
                {booksDraft.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setBooksDraft((prev) => prev.filter((_, i) => i !== idx))}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove Book
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={book.title}
                  onChange={(e) =>
                    setBooksDraft((prev) =>
                      prev.map((b, i) => (i === idx ? { ...b, title: e.target.value } : b))
                    )
                  }
                  placeholder="Book Title (EN)"
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm font-semibold text-navy-deep"
                />
                <input
                  type="text"
                  value={book.titleBn}
                  onChange={(e) =>
                    setBooksDraft((prev) =>
                      prev.map((b, i) => (i === idx ? { ...b, titleBn: e.target.value } : b))
                    )
                  }
                  placeholder="বইয়ের নাম (বাংলা)"
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-sm font-semibold text-navy-deep"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  value={book.year}
                  onChange={(e) =>
                    setBooksDraft((prev) =>
                      prev.map((b, i) => (i === idx ? { ...b, year: e.target.value } : b))
                    )
                  }
                  placeholder="Year"
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-xs text-navy-deep"
                />
                <input
                  type="text"
                  value={book.isbn}
                  onChange={(e) =>
                    setBooksDraft((prev) =>
                      prev.map((b, i) => (i === idx ? { ...b, isbn: e.target.value } : b))
                    )
                  }
                  placeholder="ISBN"
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-1.5 font-mono text-xs text-navy-deep"
                />
                <input
                  type="number"
                  value={book.pages}
                  onChange={(e) =>
                    setBooksDraft((prev) =>
                      prev.map((b, i) => (i === idx ? { ...b, pages: Number(e.target.value) || 0 } : b))
                    )
                  }
                  placeholder="Pages"
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-xs text-navy-deep"
                />
                <select
                  value={book.coverTheme.emblem}
                  onChange={(e) =>
                    setBooksDraft((prev) =>
                      prev.map((b, i) =>
                        i === idx
                          ? {
                              ...b,
                              coverTheme: {
                                ...b.coverTheme,
                                emblem: e.target.value as BookItem["coverTheme"]["emblem"],
                              },
                            }
                          : b
                      )
                    )
                  }
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-xs text-navy-deep"
                >
                  <option value="carbon">Emblem: Carbon Hexagon</option>
                  <option value="civilization">Emblem: Civilization Globe</option>
                  <option value="metallurgy">Emblem: Crystal Diamond</option>
                  <option value="law">Emblem: Scales of Law</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-navy-muted">3D Cover Palette:</span>
                {COVER_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() =>
                      setBooksDraft((prev) =>
                        prev.map((b, i) =>
                          i === idx
                            ? {
                                ...b,
                                coverTheme: {
                                  ...b.coverTheme,
                                  bg: preset.bg,
                                  spine: preset.spine,
                                  accent: preset.accent,
                                },
                              }
                            : b
                        )
                      )
                    }
                    className="cursor-pointer rounded-sm border border-border-hairline px-2.5 py-1 text-[11px] text-navy-deep hover:border-gold-sovereign"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>

              <textarea
                rows={2}
                value={book.synopsis}
                onChange={(e) =>
                  setBooksDraft((prev) =>
                    prev.map((b, i) => (i === idx ? { ...b, synopsis: e.target.value } : b))
                  )
                }
                placeholder="Book Synopsis (EN)"
                className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
              />

              <textarea
                rows={2}
                value={book.sampleExcerpt}
                onChange={(e) =>
                  setBooksDraft((prev) =>
                    prev.map((b, i) => (i === idx ? { ...b, sampleExcerpt: e.target.value } : b))
                  )
                }
                placeholder="Featured Page Excerpt Quote"
                className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs italic text-navy-deep"
              />

              <div>
                <label className="block text-[11px] font-semibold text-navy-muted">
                  Chapters / Table of Contents (one per line)
                </label>
                <textarea
                  rows={3}
                  value={book.tableOfContents.map((c) => c.title).join("\n")}
                  onChange={(e) =>
                    setBooksDraft((prev) =>
                      prev.map((b, i) =>
                        i === idx
                          ? {
                              ...b,
                              tableOfContents: e.target.value
                                .split("\n")
                                .map((line) => line.trim())
                                .filter(Boolean)
                                .map((title, cIdx) => ({
                                  chapter: `Ch. 0${cIdx + 1}`,
                                  title,
                                  titleBn: b.tableOfContents[cIdx]?.titleBn || title,
                                })),
                            }
                          : b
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

      {subTab === "forthcoming" && (
        <div className="grid gap-5 md:grid-cols-2">
          {forthDraft.map((work, idx) => (
            <div key={work.id} className="space-y-3 rounded-sm border border-border-hairline bg-ivory p-5">
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={work.expectedRelease}
                  onChange={(e) =>
                    setForthDraft((prev) =>
                      prev.map((w, i) => (i === idx ? { ...w, expectedRelease: e.target.value } : w))
                    )
                  }
                  className="w-32 rounded-sm border border-border-hairline bg-cream px-2.5 py-1 font-mono text-xs text-gold-sovereign"
                />
                {forthDraft.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setForthDraft((prev) => prev.filter((_, i) => i !== idx))}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                )}
              </div>
              <input
                type="text"
                value={work.title}
                onChange={(e) =>
                  setForthDraft((prev) =>
                    prev.map((w, i) => (i === idx ? { ...w, title: e.target.value } : w))
                  )
                }
                placeholder="Manuscript Title (EN)"
                className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm font-semibold text-navy-deep"
              />
              <input
                type="text"
                value={work.titleBn}
                onChange={(e) =>
                  setForthDraft((prev) =>
                    prev.map((w, i) => (i === idx ? { ...w, titleBn: e.target.value } : w))
                  )
                }
                placeholder="শিরোনাম (বাংলা)"
                className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
              />
              <textarea
                rows={2}
                value={work.description}
                onChange={(e) =>
                  setForthDraft((prev) =>
                    prev.map((w, i) => (i === idx ? { ...w, description: e.target.value } : w))
                  )
                }
                className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
              />
              <div>
                <div className="flex justify-between text-[11px] text-navy-muted">
                  <span>Completion Progress</span>
                  <span className="font-mono font-semibold text-navy-deep">{work.progress}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={work.progress}
                  onChange={(e) =>
                    setForthDraft((prev) =>
                      prev.map((w, i) =>
                        i === idx ? { ...w, progress: Number(e.target.value) } : w
                      )
                    )
                  }
                  className="mt-1 w-full accent-navy-deep"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
