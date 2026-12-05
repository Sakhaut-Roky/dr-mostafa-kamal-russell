"use client";

import React, { useState } from "react";
import { Plus, Trash2, Save, Bookmark } from "lucide-react";
import { useCms } from "@/context/CmsContext";
import { useSite } from "@/context/SiteContext";
import type { CuratedBook, ReadingDiscipline } from "@/data/readingList";

const DISCIPLINES: { en: ReadingDiscipline; bn: string }[] = [
  { en: "Science & Energy", bn: "বিজ্ঞান ও জ্বালানি" },
  { en: "Law & Statecraft", bn: "আইন ও রাষ্ট্রচিন্তা" },
  { en: "Philosophy & Sufism", bn: "দর্শন ও সুফিবাদ" },
  { en: "World Literature", bn: "বিশ্বসাহিত্য" },
];

export function ReadingListCmsManager() {
  const { curatedReadingList, updateSection } = useCms();
  const { showToast } = useSite();
  const [draft, setDraft] = useState<CuratedBook[]>(curatedReadingList);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSection("curatedReadingList", draft);
      showToast("Polymath Reading List updated live!");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const addBook = () => {
    setDraft((prev) => [
      {
        id: `read-${Date.now()}`,
        title: "New Recommended Book",
        author: "Author Name",
        year: "2026",
        discipline: "Science & Energy",
        disciplineBn: "বিজ্ঞান ও জ্বালানি",
        spineColor: "#143054",
        russellReview: "Dr. Russell's thoughtful commentary on why this book matters.",
        russellReviewBn: "বইটি সম্পর্কে ড. রাসেলের সংক্ষিপ্ত পাঠ-অভিজ্ঞতা ও মূল্যায়ন।",
        keyQuote: "Memorable quote from the work.",
        whyRead: "Core intellectual takeaway.",
      },
      ...prev,
    ]);
  };

  return (
    <div className="mt-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border-strong bg-ivory p-4">
        <div className="flex items-center gap-2">
          <Bookmark className="h-4 w-4 text-gold-sovereign" />
          <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
            The Polymath Reading List ({draft.length} Books)
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addBook}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-gold-sovereign px-3.5 py-2 text-xs font-semibold text-navy-deep"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Book Review</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright hover:bg-navy-royal disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Reading List Live"}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {draft.map((book, idx) => (
          <div
            key={book.id}
            className="relative space-y-3 overflow-hidden rounded-sm border border-border-hairline bg-ivory p-5 pl-7"
          >
            <div
              className="absolute inset-y-0 left-0 w-2.5"
              style={{ backgroundColor: book.spineColor }}
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <select
                  value={book.discipline}
                  onChange={(e) => {
                    const chosen =
                      DISCIPLINES.find((d) => d.en === e.target.value) ?? DISCIPLINES[0];
                    setDraft((prev) =>
                      prev.map((b, i) =>
                        i === idx
                          ? { ...b, discipline: chosen.en, disciplineBn: chosen.bn }
                          : b
                      )
                    );
                  }}
                  className="rounded-sm border border-border-hairline bg-cream px-2 py-1 text-[11px] font-semibold text-gold-sovereign"
                >
                  {DISCIPLINES.map((d) => (
                    <option key={d.en} value={d.en}>
                      {d.en}
                    </option>
                  ))}
                </select>
                <input
                  type="color"
                  title="Book Spine Color"
                  value={book.spineColor}
                  onChange={(e) =>
                    setDraft((prev) =>
                      prev.map((b, i) => (i === idx ? { ...b, spineColor: e.target.value } : b))
                    )
                  }
                  className="h-6 w-8 cursor-pointer rounded border border-border-hairline bg-transparent"
                />
              </div>

              {draft.length > 1 && (
                <button
                  type="button"
                  onClick={() => setDraft((prev) => prev.filter((_, i) => i !== idx))}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              )}
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <input
                type="text"
                value={book.title}
                onChange={(e) =>
                  setDraft((prev) =>
                    prev.map((b, i) => (i === idx ? { ...b, title: e.target.value } : b))
                  )
                }
                placeholder="Book Title"
                className="rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-sm font-semibold text-navy-deep sm:col-span-2"
              />
              <input
                type="text"
                value={book.year}
                onChange={(e) =>
                  setDraft((prev) =>
                    prev.map((b, i) => (i === idx ? { ...b, year: e.target.value } : b))
                  )
                }
                placeholder="Year"
                className="rounded-sm border border-border-hairline bg-cream px-3 py-1.5 font-mono text-xs text-navy-muted"
              />
            </div>

            <input
              type="text"
              value={book.author}
              onChange={(e) =>
                setDraft((prev) =>
                  prev.map((b, i) => (i === idx ? { ...b, author: e.target.value } : b))
                )
              }
              placeholder="Author"
              className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-xs text-navy-slate"
            />

            <textarea
              rows={2}
              value={book.russellReview}
              onChange={(e) =>
                setDraft((prev) =>
                  prev.map((b, i) => (i === idx ? { ...b, russellReview: e.target.value } : b))
                )
              }
              placeholder="Dr. Russell's Review (EN)"
              className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />

            <textarea
              rows={2}
              value={book.russellReviewBn}
              onChange={(e) =>
                setDraft((prev) =>
                  prev.map((b, i) => (i === idx ? { ...b, russellReviewBn: e.target.value } : b))
                )
              }
              placeholder="সংক্ষিপ্ত রিভিউ (বাংলা)"
              className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
            />

            <input
              type="text"
              value={book.keyQuote}
              onChange={(e) =>
                setDraft((prev) =>
                  prev.map((b, i) => (i === idx ? { ...b, keyQuote: e.target.value } : b))
                )
              }
              placeholder="Key Book Quote"
              className="w-full rounded-sm border border-border-hairline bg-cream px-3 py-1.5 text-xs italic text-navy-slate"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
