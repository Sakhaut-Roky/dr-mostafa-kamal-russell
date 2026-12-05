"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import {
  hydrogenDivisions as defaultHydrogenDivisions,
  researchFrameworks as defaultFrameworks,
  policyWhitepapers as defaultWhitepapers,
  type HydrogenDivision,
  type ResearchFramework,
  type PolicyWhitepaper,
} from "@/data/research";
import {
  publishedBooks as defaultBooks,
  forthcomingWorks as defaultForthcoming,
  type BookItem,
  type ForthcomingWork,
} from "@/data/books";
import {
  keynoteEvents as defaultKeynotes,
  advisoryProjects as defaultAdvisory,
  type KeynoteEvent,
  type AdvisoryProject,
} from "@/data/engagement";
import {
  curatedReadingList as defaultReadingList,
  type CuratedBook,
} from "@/data/readingList";
import { HAS_PYTHON_BACKEND, backendFetch } from "@/lib/backendApi";

export interface SiteProfile {
  brandShortEn: string;
  brandShortBn: string;
  brandSubtitleEn: string;
  brandSubtitleBn: string;
  fullNamePrefixEn: string;
  fullNameMainEn: string;
  fullNamePrefixBn: string;
  fullNameMainBn: string;
  credentialEn: string;
  credentialBn: string;
  mastheadLocations: string;
  logoImage: string;
  heroPortraitImage: string;
  authorPortraitImage: string;
  prestigeItems: string[];
  newsletterHeadingEn: string;
  newsletterHeadingBn: string;
  newsletterPitchEn: string;
  newsletterPitchBn: string;
  footerBioEn: string;
  footerBioBn: string;
  copyrightText: string;
}

export const DEFAULT_SITE_PROFILE: SiteProfile = {
  brandShortEn: "Dr. M. K. Russell",
  brandShortBn: "ড. মোস্তফা কামাল রাসেল",
  brandSubtitleEn: "Energy Science · Law · Civilization",
  brandSubtitleBn: "জ্বালানি বিজ্ঞান · আইন · সাহিত্য",
  fullNamePrefixEn: "Dr. Engineer Advocate",
  fullNameMainEn: "Mohammad Mostafa Kamal Russell",
  fullNamePrefixBn: "ড. প্রকৌশলী অ্যাডভোকেট",
  fullNameMainBn: "মোহাম্মদ মোস্তফা কামাল রাসেল",
  credentialEn: "Energy Scientist · International Energy Lawyer · Policymaker · Author",
  credentialBn: "জ্বালানি বিজ্ঞানী · আন্তর্জাতিক জ্বালানি আইন বিশেষজ্ঞ · নীতিনির্ধারক · লেখক",
  mastheadLocations: "BUET · PH.D. (ENERGY & GEORESOURCES) · THE GLOBAL POLYMATH",
  logoImage: "/images/russell/logo-portrait.jpg",
  heroPortraitImage: "/images/russell/hero-portrait.jpg",
  authorPortraitImage: "/images/russell/author-portrait.jpg",
  prestigeItems: [
    "Green Hydrogen Division",
    "Pink Hydrogen Division",
    "Principia Energetica",
    "Global H₂ Hydrogen Summit",
    "Power Energy International Research Centre",
    "The Global Polymath",
  ],
  newsletterHeadingEn: "Direct Global Dispatch: One Deep Letter Every Fortnight",
  newsletterHeadingBn: "সরাসরি আপনার ইনবক্সে—কোনো অ্যালগরিদম ছাড়াই গভীর বিশ্লেষণধর্মী চিঠি",
  newsletterPitchEn:
    "No algorithms, no clickbait, no sponsors. Twice a month, receive a single unhurried analytical letter covering post-fossil civilization, energy jurisprudence, philosophy, and curated books.",
  newsletterPitchBn:
    "সোশ্যাল মিডিয়ার অ্যালগরিদম বা কোলাহলের ওপর নির্ভর না করে প্রতি দুই সপ্তাহ বা মাসে একটি করে দীর্ঘ, গবেষণালব্ধ প্রবন্ধ—জ্বালানি বিজ্ঞান, আন্তর্জাতিক আইন, দর্শন ও সাহিত্য নিয়ে।",
  footerBioEn:
    "An independent, ad-free intellectual sanctuary dedicated to post-fossil-fuel human civilization, zero-carbon infrastructure, international energy jurisprudence, and timeless literary inquiry.",
  footerBioBn:
    "জীবাশ্ম জ্বালানি-পরবর্তী মানবসভ্যতা, জিরো-কার্বন অবকাঠামো, আন্তর্জাতিক জ্বালানি আইন এবং জ্ঞান ও যুক্তির সমন্বয়ে একটি বিজ্ঞাপনমুক্ত ও স্বাধীন বুদ্ধিবৃত্তিক প্ল্যাটফর্ম।",
  copyrightText:
    "© 2026 Dr. Engineer Advocate Mohammad Mostafa Kamal Russell. All intellectual rights reserved.",
};

export interface CmsDataMap {
  siteProfile: SiteProfile;
  hydrogenDivisions: HydrogenDivision[];
  researchFrameworks: ResearchFramework[];
  policyWhitepapers: PolicyWhitepaper[];
  publishedBooks: BookItem[];
  forthcomingWorks: ForthcomingWork[];
  keynoteEvents: KeynoteEvent[];
  advisoryProjects: AdvisoryProject[];
  curatedReadingList: CuratedBook[];
}

export type CmsSectionKey = keyof CmsDataMap;

const DEFAULTS: CmsDataMap = {
  siteProfile: DEFAULT_SITE_PROFILE,
  hydrogenDivisions: defaultHydrogenDivisions,
  researchFrameworks: defaultFrameworks,
  policyWhitepapers: defaultWhitepapers,
  publishedBooks: defaultBooks,
  forthcomingWorks: defaultForthcoming,
  keynoteEvents: defaultKeynotes,
  advisoryProjects: defaultAdvisory,
  curatedReadingList: defaultReadingList,
};

const CMS_STORAGE_KEY = "russell-fullsite-cms-v1";

interface CmsContextValue extends CmsDataMap {
  updateSection: <K extends CmsSectionKey>(key: K, value: CmsDataMap[K]) => Promise<void>;
  resetSection: <K extends CmsSectionKey>(key: K) => Promise<void>;
  refreshCms: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | undefined>(undefined);

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [overrides, setOverrides] = useState<Partial<CmsDataMap>>({});

  const refreshCms = useCallback(async () => {
    if (!HAS_PYTHON_BACKEND) return;
    try {
      const remote = await backendFetch<Partial<CmsDataMap>>("/api/cms");
      if (remote && typeof remote === "object") {
        setOverrides(remote);
      }
    } catch {
      // keep defaults if backend temporarily offline
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (HAS_PYTHON_BACKEND) {
      const frame = window.requestAnimationFrame(() => {
        void refreshCms();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            setOverrides(parsed);
          }
        }
      } catch {
        // ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [refreshCms]);

  const updateSection = useCallback(
    async <K extends CmsSectionKey>(key: K, value: CmsDataMap[K]) => {
      if (HAS_PYTHON_BACKEND) {
        await backendFetch(
          `/api/cms/${key}`,
          { method: "PUT", body: JSON.stringify({ data: value }) },
          true
        );
        setOverrides((prev) => ({ ...prev, [key]: value }));
        return;
      }

      setOverrides((prev) => {
        const next = { ...prev, [key]: value };
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore quota
          }
        }
        return next;
      });
    },
    []
  );

  const resetSection = useCallback(async <K extends CmsSectionKey>(key: K) => {
    if (HAS_PYTHON_BACKEND) {
      await backendFetch(`/api/cms/${key}`, { method: "DELETE" }, true);
    }
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[key];
      if (!HAS_PYTHON_BACKEND && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  }, []);

  const merged = useMemo<CmsDataMap>(
    () => ({
      siteProfile: {
        ...DEFAULTS.siteProfile,
        ...(overrides.siteProfile ?? {}),
      },
      hydrogenDivisions: overrides.hydrogenDivisions ?? DEFAULTS.hydrogenDivisions,
      researchFrameworks: overrides.researchFrameworks ?? DEFAULTS.researchFrameworks,
      policyWhitepapers: overrides.policyWhitepapers ?? DEFAULTS.policyWhitepapers,
      publishedBooks: overrides.publishedBooks ?? DEFAULTS.publishedBooks,
      forthcomingWorks: overrides.forthcomingWorks ?? DEFAULTS.forthcomingWorks,
      keynoteEvents: overrides.keynoteEvents ?? DEFAULTS.keynoteEvents,
      advisoryProjects: overrides.advisoryProjects ?? DEFAULTS.advisoryProjects,
      curatedReadingList: overrides.curatedReadingList ?? DEFAULTS.curatedReadingList,
    }),
    [overrides]
  );

  return (
    <CmsContext.Provider
      value={{
        ...merged,
        updateSection,
        resetSection,
        refreshCms,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used inside CmsProvider");
  }
  return ctx;
}
