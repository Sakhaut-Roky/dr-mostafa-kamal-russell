"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { essays as defaultEssays, type Essay } from "@/data/essays";

export interface ManagedEssay extends Essay {
  status?: "published" | "draft";
  isCustom?: boolean;
  updatedAt?: string;
}

const STORAGE_KEY = "russell-editorial-essays-v1";
const HIDDEN_DEFAULTS_KEY = "russell-hidden-default-slugs-v1";

interface EssaysContextValue {
  allEssays: ManagedEssay[];
  publishedEssays: ManagedEssay[];
  getBySlug: (slug: string) => ManagedEssay | undefined;
  saveEssay: (essay: ManagedEssay) => void;
  deleteEssay: (slug: string) => void;
  toggleFeatured: (slug: string) => void;
  toggleStatus: (slug: string) => void;
  resetToDefaults: () => void;
  exportJson: () => string;
  importJson: (raw: string) => { ok: boolean; count: number; error?: string };
}

const EssaysContext = createContext<EssaysContextValue | undefined>(undefined);

function mergeEssays(
  customList: ManagedEssay[],
  hiddenSlugs: string[]
): ManagedEssay[] {
  const customMap = new Map<string, ManagedEssay>();
  customList.forEach((item) => customMap.set(item.slug, item));

  const hiddenSet = new Set(hiddenSlugs);
  const result: ManagedEssay[] = [];

  // Custom brand-new posts (not overriding default slugs) go first so newly published posts appear at the top!
  const defaultSlugSet = new Set(defaultEssays.map((e) => e.slug));
  for (const item of customList) {
    if (!defaultSlugSet.has(item.slug)) {
      result.push({ ...item, status: item.status ?? "published", isCustom: true });
    }
  }

  // Then default essays (with any custom edits applied, excluding deleted ones)
  for (const def of defaultEssays) {
    if (hiddenSet.has(def.slug)) continue;
    const override = customMap.get(def.slug);
    if (override) {
      result.push({ ...override, status: override.status ?? "published" });
    } else {
      result.push({ ...def, status: "published" });
    }
  }

  return result;
}

export function EssaysProvider({ children }: { children: React.ReactNode }) {
  const [customEssays, setCustomEssays] = useState<ManagedEssay[]>([]);
  const [hiddenDefaults, setHiddenDefaults] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setCustomEssays(parsed);
        }
        const rawHidden = window.localStorage.getItem(HIDDEN_DEFAULTS_KEY);
        if (rawHidden) {
          const parsedHidden = JSON.parse(rawHidden);
          if (Array.isArray(parsedHidden)) setHiddenDefaults(parsedHidden);
        }
      } catch {
        // ignore corrupted storage
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const persist = useCallback((nextCustom: ManagedEssay[], nextHidden: string[]) => {
    setCustomEssays(nextCustom);
    setHiddenDefaults(nextHidden);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
        window.localStorage.setItem(HIDDEN_DEFAULTS_KEY, JSON.stringify(nextHidden));
      } catch {
        // storage quota fallback
      }
    }
  }, []);

  const allEssays = useMemo(
    () => mergeEssays(customEssays, hiddenDefaults),
    [customEssays, hiddenDefaults]
  );

  const publishedEssays = useMemo(
    () => allEssays.filter((e) => (e.status ?? "published") === "published"),
    [allEssays]
  );

  const getBySlug = useCallback(
    (slug: string) => allEssays.find((e) => e.slug === slug),
    [allEssays]
  );

  const saveEssay = useCallback(
    (essay: ManagedEssay) => {
      const normalized: ManagedEssay = {
        ...essay,
        status: essay.status ?? "published",
        updatedAt: new Date().toISOString(),
      };
      const existsIdx = customEssays.findIndex((e) => e.slug === normalized.slug);
      let nextCustom: ManagedEssay[];
      if (existsIdx >= 0) {
        nextCustom = [...customEssays];
        nextCustom[existsIdx] = normalized;
      } else {
        nextCustom = [normalized, ...customEssays];
      }

      // If marked featured, clear featured flag on other custom overrides
      if (normalized.featured) {
        nextCustom = nextCustom.map((e) =>
          e.slug === normalized.slug ? e : { ...e, featured: false }
        );
      }

      const nextHidden = hiddenDefaults.filter((s) => s !== normalized.slug);
      persist(nextCustom, nextHidden);
    },
    [customEssays, hiddenDefaults, persist]
  );

  const deleteEssay = useCallback(
    (slug: string) => {
      const nextCustom = customEssays.filter((e) => e.slug !== slug);
      const isDefault = defaultEssays.some((e) => e.slug === slug);
      const nextHidden = isDefault
        ? Array.from(new Set([...hiddenDefaults, slug]))
        : hiddenDefaults;
      persist(nextCustom, nextHidden);
    },
    [customEssays, hiddenDefaults, persist]
  );

  const toggleFeatured = useCallback(
    (slug: string) => {
      const target = allEssays.find((e) => e.slug === slug);
      if (!target) return;
      saveEssay({ ...target, featured: !target.featured });
    },
    [allEssays, saveEssay]
  );

  const toggleStatus = useCallback(
    (slug: string) => {
      const target = allEssays.find((e) => e.slug === slug);
      if (!target) return;
      saveEssay({
        ...target,
        status: (target.status ?? "published") === "published" ? "draft" : "published",
      });
    },
    [allEssays, saveEssay]
  );

  const resetToDefaults = useCallback(() => {
    persist([], []);
  }, [persist]);

  const exportJson = useCallback(() => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        customEssays,
        hiddenDefaults,
      },
      null,
      2
    );
  }, [customEssays, hiddenDefaults]);

  const importJson = useCallback(
    (raw: string): { ok: boolean; count: number; error?: string } => {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          persist(parsed, hiddenDefaults);
          return { ok: true, count: parsed.length };
        }
        if (parsed && Array.isArray(parsed.customEssays)) {
          persist(
            parsed.customEssays,
            Array.isArray(parsed.hiddenDefaults) ? parsed.hiddenDefaults : []
          );
          return { ok: true, count: parsed.customEssays.length };
        }
        return { ok: false, count: 0, error: "Invalid backup JSON structure." };
      } catch {
        return { ok: false, count: 0, error: "Could not parse JSON file." };
      }
    },
    [hiddenDefaults, persist]
  );

  return (
    <EssaysContext.Provider
      value={{
        allEssays,
        publishedEssays,
        getBySlug,
        saveEssay,
        deleteEssay,
        toggleFeatured,
        toggleStatus,
        resetToDefaults,
        exportJson,
        importJson,
      }}
    >
      {children}
    </EssaysContext.Provider>
  );
}

export function useEssays() {
  const ctx = useContext(EssaysContext);
  if (!ctx) {
    throw new Error("useEssays must be used inside EssaysProvider");
  }
  return ctx;
}
