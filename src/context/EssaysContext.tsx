"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { essays as defaultEssays, type Essay } from "@/data/essays";
import { HAS_PYTHON_BACKEND, backendFetch, getAdminToken } from "@/lib/backendApi";

export interface ManagedEssay extends Essay {
  id?: number;
  status?: "published" | "draft";
  isCustom?: boolean;
  updatedAt?: string;
}

const STORAGE_KEY = "russell-editorial-essays-v1";
const HIDDEN_DEFAULTS_KEY = "russell-hidden-default-slugs-v1";

interface EssaysContextValue {
  allEssays: ManagedEssay[];
  publishedEssays: ManagedEssay[];
  isRemoteBackend: boolean;
  loadingRemote: boolean;
  refreshEssays: (includeDrafts?: boolean) => Promise<void>;
  getBySlug: (slug: string) => ManagedEssay | undefined;
  saveEssay: (essay: ManagedEssay, originalSlug?: string) => Promise<ManagedEssay>;
  deleteEssay: (slug: string) => Promise<void>;
  toggleFeatured: (slug: string) => Promise<void>;
  toggleStatus: (slug: string) => Promise<void>;
  resetToDefaults: () => void;
  exportJson: () => string;
  importJson: (raw: string) => { ok: boolean; count: number; error?: string };
}

const EssaysContext = createContext<EssaysContextValue | undefined>(undefined);

function mergeLocalEssays(
  customList: ManagedEssay[],
  hiddenSlugs: string[]
): ManagedEssay[] {
  const customMap = new Map<string, ManagedEssay>();
  customList.forEach((item) => customMap.set(item.slug, item));

  const hiddenSet = new Set(hiddenSlugs);
  const result: ManagedEssay[] = [];
  const defaultSlugSet = new Set(defaultEssays.map((e) => e.slug));

  for (const item of customList) {
    if (!defaultSlugSet.has(item.slug)) {
      result.push({ ...item, status: item.status ?? "published", isCustom: true });
    }
  }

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
  const [remoteEssays, setRemoteEssays] = useState<ManagedEssay[] | null>(null);
  const [loadingRemote, setLoadingRemote] = useState<boolean>(false);

  const refreshEssays = useCallback(async (includeDrafts = false) => {
    if (!HAS_PYTHON_BACKEND) return;
    setLoadingRemote(true);
    try {
      const hasToken = Boolean(getAdminToken());
      const query = includeDrafts && hasToken ? "?include_drafts=true" : "";
      const data = await backendFetch<ManagedEssay[]>(`/api/essays${query}`, {}, hasToken);
      if (Array.isArray(data)) {
        setRemoteEssays(data);
      }
    } catch {
      // Keep fallback static/cached essays if backend is temporarily unreachable
    } finally {
      setLoadingRemote(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (HAS_PYTHON_BACKEND) {
      const frame = window.requestAnimationFrame(() => {
        void refreshEssays(Boolean(getAdminToken()));
      });
      return () => window.cancelAnimationFrame(frame);
    }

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
        // ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [refreshEssays]);

  const persistLocal = useCallback((nextCustom: ManagedEssay[], nextHidden: string[]) => {
    setCustomEssays(nextCustom);
    setHiddenDefaults(nextHidden);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
        window.localStorage.setItem(HIDDEN_DEFAULTS_KEY, JSON.stringify(nextHidden));
      } catch {
        // ignore quota limits
      }
    }
  }, []);

  const allEssays = useMemo(() => {
    if (HAS_PYTHON_BACKEND && remoteEssays !== null) {
      return remoteEssays;
    }
    return mergeLocalEssays(customEssays, hiddenDefaults);
  }, [remoteEssays, customEssays, hiddenDefaults]);

  const publishedEssays = useMemo(
    () => allEssays.filter((e) => (e.status ?? "published") === "published"),
    [allEssays]
  );

  const getBySlug = useCallback(
    (slug: string) => allEssays.find((e) => e.slug === slug),
    [allEssays]
  );

  const saveEssay = useCallback(
    async (essay: ManagedEssay, originalSlug?: string): Promise<ManagedEssay> => {
      if (HAS_PYTHON_BACKEND) {
        const targetSlug = originalSlug || essay.slug;
        const existsRemote = allEssays.some((e) => e.slug === targetSlug);
        const saved = existsRemote
          ? await backendFetch<ManagedEssay>(
              `/api/essays/${encodeURIComponent(targetSlug)}`,
              { method: "PUT", body: JSON.stringify(essay) },
              true
            )
          : await backendFetch<ManagedEssay>(
              "/api/essays",
              { method: "POST", body: JSON.stringify(essay) },
              true
            );
        await refreshEssays(true);
        return saved;
      }

      const normalized: ManagedEssay = {
        ...essay,
        status: essay.status ?? "published",
        updatedAt: new Date().toISOString(),
      };
      let nextCustom = customEssays.filter(
        (e) => e.slug !== normalized.slug && (!originalSlug || e.slug !== originalSlug)
      );
      nextCustom = [normalized, ...nextCustom];

      if (normalized.featured) {
        nextCustom = nextCustom.map((e) =>
          e.slug === normalized.slug ? e : { ...e, featured: false }
        );
      }

      const nextHidden = hiddenDefaults.filter((s) => s !== normalized.slug);
      persistLocal(nextCustom, nextHidden);
      return normalized;
    },
    [allEssays, customEssays, hiddenDefaults, persistLocal, refreshEssays]
  );

  const deleteEssay = useCallback(
    async (slug: string) => {
      if (HAS_PYTHON_BACKEND) {
        await backendFetch(`/api/essays/${encodeURIComponent(slug)}`, { method: "DELETE" }, true);
        await refreshEssays(true);
        return;
      }

      const nextCustom = customEssays.filter((e) => e.slug !== slug);
      const isDefault = defaultEssays.some((e) => e.slug === slug);
      const nextHidden = isDefault
        ? Array.from(new Set([...hiddenDefaults, slug]))
        : hiddenDefaults;
      persistLocal(nextCustom, nextHidden);
    },
    [customEssays, hiddenDefaults, persistLocal, refreshEssays]
  );

  const toggleFeatured = useCallback(
    async (slug: string) => {
      const target = allEssays.find((e) => e.slug === slug);
      if (!target) return;
      await saveEssay({ ...target, featured: !target.featured }, slug);
    },
    [allEssays, saveEssay]
  );

  const toggleStatus = useCallback(
    async (slug: string) => {
      const target = allEssays.find((e) => e.slug === slug);
      if (!target) return;
      await saveEssay(
        {
          ...target,
          status: (target.status ?? "published") === "published" ? "draft" : "published",
        },
        slug
      );
    },
    [allEssays, saveEssay]
  );

  const resetToDefaults = useCallback(() => {
    persistLocal([], []);
  }, [persistLocal]);

  const exportJson = useCallback(() => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        essays: allEssays,
      },
      null,
      2
    );
  }, [allEssays]);

  const importJson = useCallback(
    (raw: string): { ok: boolean; count: number; error?: string } => {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          persistLocal(parsed, hiddenDefaults);
          return { ok: true, count: parsed.length };
        }
        if (parsed && Array.isArray(parsed.essays)) {
          persistLocal(parsed.essays, []);
          return { ok: true, count: parsed.essays.length };
        }
        if (parsed && Array.isArray(parsed.customEssays)) {
          persistLocal(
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
    [hiddenDefaults, persistLocal]
  );

  return (
    <EssaysContext.Provider
      value={{
        allEssays,
        publishedEssays,
        isRemoteBackend: HAS_PYTHON_BACKEND,
        loadingRemote,
        refreshEssays,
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
