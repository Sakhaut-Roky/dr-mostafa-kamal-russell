"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Star,
  Upload,
  Image as ImageIcon,
  FileText,
  CheckCircle2,
  Download,
  RotateCcw,
  Sparkles,
  Search,
  ExternalLink,
  Languages,
  Clock,
  BookOpen,
  X,
  Mail,
  Users,
  ShieldCheck,
  KeyRound,
  UserPlus,
  Server,
  FlaskConical,
  Globe2,
  Bookmark,
  LayoutDashboard,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useEssays, type ManagedEssay } from "@/context/EssaysContext";
import { ESSAY_CATEGORIES, type EssayCategory, type EssaySection } from "@/data/essays";
const CmsTabLoader = () => (
  <div className="mt-7 rounded-sm border border-border-hairline bg-ivory p-8 text-center text-xs uppercase tracking-[0.2em] text-navy-muted">
    Loading CMS Module...
  </div>
);

const HeroProfileManager = dynamic(
  () => import("@/components/admin/HeroProfileManager").then((m) => m.HeroProfileManager),
  { ssr: false, loading: CmsTabLoader }
);
const ResearchCmsManager = dynamic(
  () => import("@/components/admin/ResearchCmsManager").then((m) => m.ResearchCmsManager),
  { ssr: false, loading: CmsTabLoader }
);
const BooksCmsManager = dynamic(
  () => import("@/components/admin/BooksCmsManager").then((m) => m.BooksCmsManager),
  { ssr: false, loading: CmsTabLoader }
);
const EngagementCmsManager = dynamic(
  () => import("@/components/admin/EngagementCmsManager").then((m) => m.EngagementCmsManager),
  { ssr: false, loading: CmsTabLoader }
);
const ReadingListCmsManager = dynamic(
  () => import("@/components/admin/ReadingListCmsManager").then((m) => m.ReadingListCmsManager),
  { ssr: false, loading: CmsTabLoader }
);
import {
  HAS_PYTHON_BACKEND,
  API_BASE,
  backendFetch,
  getAdminToken,
  setAdminToken,
  uploadImageToBackend,
  downloadSubscribersCsvFromBackend,
  type AdminProfile,
  type NewsletterSubscriber,
} from "@/lib/backendApi";

const MEDIA_LIBRARY = [
  { label: "Official Executive Portrait", path: "/images/russell/hero-portrait.jpg" },
  { label: "Green Hydrogen Division", path: "/images/russell/green-hydrogen.jpg" },
  { label: "Pink Hydrogen & Nuclear Synergy", path: "/images/russell/pink-hydrogen.jpg" },
  { label: "200 MW Green H₂ Plant (Rupsha)", path: "/images/russell/green-hydrogen-plant-200mw.jpg" },
  { label: "Global H₂ Hydrogen Summit", path: "/images/russell/global-hydrogen-summit.jpg" },
  { label: "Hydrogen & Fusion Horizon", path: "/images/russell/hydrogen-fusion.jpg" },
  { label: "Urban Hydrogen Smart Cities", path: "/images/russell/urban-hydrogen-cities.jpg" },
  { label: "Nanomaterials & Catalysts", path: "/images/russell/nanomaterials-metallurgy.jpg" },
  { label: "International Energy Law", path: "/images/russell/executive-law.jpg" },
  { label: "Bangladesh Sovereign Policy", path: "/images/russell/bangladesh-sovereign.jpg" },
  { label: "Sufism & Sacred Silence", path: "/images/russell/essay-sufism-silence.jpg" },
  { label: "Loneliness vs. Solitude", path: "/images/russell/essay-solitude.jpg" },
  { label: "Philosophy of Love", path: "/images/russell/essay-philosophy-love.jpg" },
  { label: "Bengali Literary Heritage", path: "/images/russell/essay-bengali-culture.jpg" },
  { label: "Cosmopolitan Reflection", path: "/images/russell/editorial-city-rain.jpg" },
  { label: "Keynote Library Address", path: "/images/russell/speaking-library.jpg" },
];

const QUICK_TAGS = [
  "Green Hydrogen",
  "Pink Hydrogen",
  "Principia Energetica",
  "International Energy Law",
  "Carbon Economy",
  "Sufism",
  "Philosophy",
  "Satire",
  "Metallurgy",
  "Literature",
];

interface DraftSectionForm {
  id: string;
  heading: string;
  headingBn: string;
  body: string;
  bodyBn: string;
  pullQuote: string;
  pullQuoteBn: string;
}

interface EditorFormState {
  isEditingExisting: boolean;
  originalSlug: string;
  slug: string;
  number: string;
  category: EssayCategory;
  status: "published" | "draft";
  featured: boolean;
  publishedDate: string;
  publishedDateBn: string;
  coverImage: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  excerpt: string;
  excerptBn: string;
  epigraphText: string;
  epigraphAuthor: string;
  tagsInput: string;
  sections: DraftSectionForm[];
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 72);
}

function createEmptyForm(nextNum: number, initialImage?: string): EditorFormState {
  const numStr = String(nextNum).padStart(2, "0");
  return {
    isEditingExisting: false,
    originalSlug: "",
    slug: "",
    number: `ESSAY ${numStr}`,
    category: "Energy, Science & Civilization",
    status: "published",
    featured: false,
    publishedDate: "December 2026",
    publishedDateBn: "ডিসেম্বর ২০২৬",
    coverImage: initialImage || "/images/russell/green-hydrogen.jpg",
    title: "",
    titleBn: "",
    subtitle: "",
    subtitleBn: "",
    excerpt: "",
    excerptBn: "",
    epigraphText: "",
    epigraphAuthor: "",
    tagsInput: "Green Hydrogen, Energy Civilization",
    sections: [
      {
        id: "section-1",
        heading: "I. Introduction & Core Premise",
        headingBn: "১. ভূমিকা ও মূল প্রস্তাবনা",
        body: "",
        bodyBn: "",
        pullQuote: "",
        pullQuoteBn: "",
      },
    ],
  };
}

function essayToForm(essay: ManagedEssay): EditorFormState {
  return {
    isEditingExisting: true,
    originalSlug: essay.slug,
    slug: essay.slug,
    number: essay.number,
    category: essay.category,
    status: essay.status ?? "published",
    featured: Boolean(essay.featured),
    publishedDate: essay.publishedDate,
    publishedDateBn: essay.publishedDateBn,
    coverImage: essay.coverImage,
    title: essay.title,
    titleBn: essay.titleBn,
    subtitle: essay.subtitle,
    subtitleBn: essay.subtitleBn,
    excerpt: essay.excerpt,
    excerptBn: essay.excerptBn,
    epigraphText: essay.epigraph?.text ?? "",
    epigraphAuthor: essay.epigraph?.author ?? "",
    tagsInput: essay.tags.join(", "),
    sections: essay.sections.map((s) => ({
      id: s.id,
      heading: s.heading,
      headingBn: s.headingBn,
      body: s.paragraphs.join("\n\n"),
      bodyBn: s.paragraphsBn.join("\n\n"),
      pullQuote: s.pullQuote ?? "",
      pullQuoteBn: s.pullQuoteBn ?? "",
    })),
  };
}

function estimateReadingMinutes(form: EditorFormState): number {
  const words = [
    form.title,
    form.subtitle,
    form.excerpt,
    ...form.sections.map((s) => `${s.heading} ${s.body}`),
  ]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 180));
}

function toBengaliDigits(num: number): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num)
    .split("")
    .map((ch) => (ch >= "0" && ch <= "9" ? digits[Number(ch)] : ch))
    .join("");
}

export function AdminStudio() {
  const { showToast } = useSite();
  const {
    allEssays,
    publishedEssays,
    refreshEssays,
    saveEssay,
    deleteEssay,
    toggleFeatured,
    toggleStatus,
    resetToDefaults,
    exportJson,
    importJson,
  } = useEssays();

  // Auth State
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<AdminProfile | null>(null);
  const [loginEmail, setLoginEmail] = useState("admin@drrussell.com");
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Navigation & Filters
  const [activeTab, setActiveTab] = useState<
    | "posts"
    | "editor"
    | "hero"
    | "research"
    | "books"
    | "engagement"
    | "reading"
    | "media"
    | "subscribers"
    | "security"
  >("posts");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"All" | EssayCategory>("All");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);

  // Composer State
  const [form, setForm] = useState<EditorFormState>(() => createEmptyForm(10));
  const [editorLangMode, setEditorLangMode] = useState<"en" | "bn" | "split">("en");
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [lastPublishedSlug, setLastPublishedSlug] = useState<string | null>(null);

  // Subscribers & Security State (Python Backend)
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [adminsList, setAdminsList] = useState<AdminProfile[]>([]);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdBusy, setPwdBusy] = useState(false);

  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<"editor" | "super_admin">("editor");
  const [adminCreateBusy, setAdminCreateBusy] = useState(false);

  const importInputRef = useRef<HTMLInputElement>(null);
  const photoUploadRef = useRef<HTMLInputElement>(null);

  const loadBackendAdminData = useCallback(async (role?: string) => {
    if (!HAS_PYTHON_BACKEND) return;
    try {
      const subs = await backendFetch<NewsletterSubscriber[]>("/api/newsletter/subscribers", {}, true);
      setSubscribers(subs);
    } catch {
      // ignore if empty
    }
    if (role === "super_admin") {
      try {
        const list = await backendFetch<AdminProfile[]>("/api/auth/admins", {}, true);
        setAdminsList(list);
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    const verifySession = async () => {
      if (HAS_PYTHON_BACKEND) {
        const token = getAdminToken();
        if (!token) {
          if (active) setCheckingAuth(false);
          return;
        }
        try {
          const me = await backendFetch<AdminProfile>("/api/auth/me", {}, true);
          if (!active) return;
          setCurrentAdmin(me);
          setAuthenticated(true);
          await refreshEssays(true);
          await loadBackendAdminData(me.role);
        } catch {
          setAdminToken(null);
        } finally {
          if (active) setCheckingAuth(false);
        }
        return;
      }

      try {
        const r = await fetch("/api/admin/auth");
        const data = await r.json();
        if (!active) return;
        setAuthenticated(Boolean(data?.authenticated));
      } catch {
        // ignore
      } finally {
        if (active) setCheckingAuth(false);
      }
    };

    void verifySession();
    return () => {
      active = false;
    };
  }, [refreshEssays, loadBackendAdminData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);
    try {
      if (HAS_PYTHON_BACKEND) {
        const data = await backendFetch<{ token: string; admin: AdminProfile }>(
          "/api/auth/login",
          {
            method: "POST",
            body: JSON.stringify({ email: loginEmail.trim(), password: passcode }),
          }
        );
        setAdminToken(data.token);
        setCurrentAdmin(data.admin);
        setAuthenticated(true);
        setPasscode("");
        await refreshEssays(true);
        await loadBackendAdminData(data.admin.role);
        showToast(`Welcome back, ${data.admin.name}`);
      } else {
        const res = await fetch("/api/admin/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ passcode }),
        });
        const data = await res.json();
        if (!res.ok) {
          setAuthError(data.error || "Invalid passcode.");
        } else {
          setAuthenticated(true);
          setPasscode("");
          showToast("Welcome to the Editorial Publishing Studio");
        }
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    if (HAS_PYTHON_BACKEND) {
      setAdminToken(null);
      setCurrentAdmin(null);
    } else {
      await fetch("/api/admin/auth", { method: "DELETE" });
    }
    setAuthenticated(false);
    showToast("Signed out of Editorial Studio");
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allEssays.filter((e) => {
      if (categoryFilter !== "All" && e.category !== categoryFilter) return false;
      const st = e.status ?? "published";
      if (statusFilter !== "all" && st !== statusFilter) return false;
      if (!q) return true;
      return `${e.title} ${e.titleBn} ${e.category} ${e.tags.join(" ")}`.toLowerCase().includes(q);
    });
  }, [allEssays, searchQuery, categoryFilter, statusFilter]);

  const draftCount = useMemo(
    () => allEssays.filter((e) => (e.status ?? "published") === "draft").length,
    [allEssays]
  );

  const handleStartNew = (initialImage?: string) => {
    setForm(createEmptyForm(allEssays.length + 1, initialImage));
    setShowLivePreview(false);
    setLastPublishedSlug(null);
    setActiveTab("editor");
  };

  const handleStartEdit = (essay: ManagedEssay) => {
    setForm(essayToForm(essay));
    setShowLivePreview(false);
    setLastPublishedSlug(null);
    setActiveTab("editor");
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (HAS_PYTHON_BACKEND) {
      setUploadingPhoto(true);
      try {
        const uploadedUrl = await uploadImageToBackend(file);
        setForm((prev) => ({ ...prev, coverImage: uploadedUrl }));
        showToast("Photo uploaded to VPS storage");
      } catch (err) {
        showToast(err instanceof Error ? err.message : "Image upload failed");
      } finally {
        setUploadingPhoto(false);
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxW = 1200;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
          setForm((prev) => ({ ...prev, coverImage: dataUrl }));
          showToast("Cover photo uploaded and optimized");
        }
      };
      if (typeof reader.result === "string") {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (targetStatus: "published" | "draft") => {
    const cleanTitle = form.title.trim();
    if (!cleanTitle) {
      showToast("Please enter an essay title before saving.");
      return;
    }

    const finalSlug = form.slug.trim() || slugify(cleanTitle) || `essay-${Date.now()}`;
    const catMeta =
      ESSAY_CATEGORIES.find((c) => c.id === form.category) ?? ESSAY_CATEGORIES[0];
    const readMin = estimateReadingMinutes(form);

    const parsedSections: EssaySection[] = form.sections
      .filter((s) => s.heading.trim() || s.body.trim() || s.headingBn.trim() || s.bodyBn.trim())
      .map((s, idx) => {
        const parasEn = s.body
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        const parasBn = s.bodyBn
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        return {
          id: s.id || `section-${idx + 1}`,
          heading: s.heading.trim() || `Section ${idx + 1}`,
          headingBn:
            s.headingBn.trim() || s.heading.trim() || `অনুচ্ছেদ ${toBengaliDigits(idx + 1)}`,
          paragraphs: parasEn.length > 0 ? parasEn : [form.excerpt.trim() || cleanTitle],
          paragraphsBn:
            parasBn.length > 0
              ? parasBn
              : parasEn.length > 0
              ? parasEn
              : [form.excerptBn.trim() || form.titleBn.trim() || cleanTitle],
          ...(s.pullQuote.trim() ? { pullQuote: s.pullQuote.trim() } : {}),
          ...(s.pullQuoteBn.trim() ? { pullQuoteBn: s.pullQuoteBn.trim() } : {}),
        };
      });

    const newEssay: ManagedEssay = {
      slug: finalSlug,
      number: form.number.trim() || `ESSAY ${String(allEssays.length + 1).padStart(2, "0")}`,
      category: form.category,
      categoryBn: catMeta.labelBn,
      featured: form.featured,
      status: targetStatus,
      isCustom: true,
      publishedDate: form.publishedDate.trim() || "December 2026",
      publishedDateBn: form.publishedDateBn.trim() || "ডিসেম্বর ২০২৬",
      readTimeMinutes: readMin,
      readTimeLabel: `${readMin} min read`,
      readTimeLabelBn: `${toBengaliDigits(readMin)} মিনিট পাঠ`,
      audioDuration: `${String(readMin).padStart(2, "0")}:00`,
      coverImage: form.coverImage || "/images/russell/hero-portrait.jpg",
      coverAlt: `${cleanTitle} — Dr. Mohammad Mostafa Kamal Russell`,
      title: cleanTitle,
      titleBn: form.titleBn.trim() || cleanTitle,
      subtitle: form.subtitle.trim() || "Long-form analytical essay from the Russell Archive.",
      subtitleBn: form.subtitleBn.trim() || form.subtitle.trim() || cleanTitle,
      excerpt:
        form.excerpt.trim() ||
        parsedSections[0]?.paragraphs[0]?.slice(0, 200) ||
        cleanTitle,
      excerptBn:
        form.excerptBn.trim() ||
        parsedSections[0]?.paragraphsBn[0]?.slice(0, 200) ||
        form.excerpt.trim() ||
        cleanTitle,
      tags: form.tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      sections:
        parsedSections.length > 0
          ? parsedSections
          : [
              {
                id: "section-1",
                heading: "I. Essay",
                headingBn: "১. মূল প্রবন্ধ",
                paragraphs: [form.excerpt.trim() || cleanTitle],
                paragraphsBn: [form.excerptBn.trim() || form.titleBn.trim() || cleanTitle],
              },
            ],
      ...(form.epigraphText.trim()
        ? {
            epigraph: {
              text: form.epigraphText.trim(),
              author: form.epigraphAuthor.trim() || "Dr. Mohammad Mostafa Kamal Russell",
            },
          }
        : {}),
    };

    setSavingPost(true);
    try {
      const saved = await saveEssay(
        newEssay,
        form.isEditingExisting ? form.originalSlug : undefined
      );
      setForm(essayToForm(saved));
      setLastPublishedSlug(targetStatus === "published" ? saved.slug : null);
      showToast(
        targetStatus === "published"
          ? `Published "${cleanTitle}" live!`
          : `Saved "${cleanTitle}" as Draft.`
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save essay.");
    } finally {
      setSavingPost(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPwd.length < 8) {
      showToast("New password must be at least 8 characters.");
      return;
    }
    if (newPwd !== confirmPwd) {
      showToast("New passwords do not match.");
      return;
    }
    setPwdBusy(true);
    try {
      await backendFetch(
        "/api/auth/change-password",
        {
          method: "POST",
          body: JSON.stringify({ current_password: currentPwd, new_password: newPwd }),
        },
        true
      );
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
      showToast("Password changed successfully!");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to change password.");
    } finally {
      setPwdBusy(false);
    }
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newAdminPassword.length < 8) {
      showToast("Admin password must be at least 8 characters.");
      return;
    }
    setAdminCreateBusy(true);
    try {
      const created = await backendFetch<AdminProfile>(
        "/api/auth/admins",
        {
          method: "POST",
          body: JSON.stringify({
            name: newAdminName.trim(),
            email: newAdminEmail.trim(),
            password: newAdminPassword,
            role: newAdminRole,
          }),
        },
        true
      );
      setAdminsList((prev) => [...prev, created]);
      setNewAdminName("");
      setNewAdminEmail("");
      setNewAdminPassword("");
      showToast(`Created ${created.role} account for ${created.email}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to create admin.");
    } finally {
      setAdminCreateBusy(false);
    }
  };

  const handleDeleteAdmin = async (id: number) => {
    try {
      await backendFetch(`/api/auth/admins/${id}`, { method: "DELETE" }, true);
      setAdminsList((prev) => prev.filter((a) => a.id !== id));
      showToast("Admin account removed.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not remove admin.");
    }
  };

  const handleDeleteSubscriber = async (id: number) => {
    try {
      await backendFetch(`/api/newsletter/subscribers/${id}`, { method: "DELETE" }, true);
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
      showToast("Subscriber removed.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not remove subscriber.");
    }
  };

  const handleExportBackup = () => {
    const content = exportJson();
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dr-russell-essays-backup.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Downloaded editorial backup JSON");
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const res = importJson(reader.result);
        showToast(res.ok ? `Imported ${res.count} essays from backup` : res.error || "Import failed");
      }
    };
    reader.readAsText(file);
  };

  const addSection = () => {
    const nextIdx = form.sections.length + 1;
    setForm((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          id: `section-${nextIdx}`,
          heading: `Section ${nextIdx}`,
          headingBn: `অনুচ্ছেদ ${toBengaliDigits(nextIdx)}`,
          body: "",
          bodyBn: "",
          pullQuote: "",
          pullQuoteBn: "",
        },
      ],
    }));
  };

  const updateSection = (idx: number, patch: Partial<DraftSectionForm>) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const removeSection = (idx: number) => {
    if (form.sections.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== idx),
    }));
  };

  const appendTag = (tag: string) => {
    const current = form.tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (!current.includes(tag)) {
      setForm((prev) => ({ ...prev, tagsInput: [...current, tag].join(", ") }));
    }
  };

  if (checkingAuth) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-cream px-5">
        <p className="font-editorial-display text-2xl text-navy-muted">
          Opening Editorial Studio...
        </p>
      </section>
    );
  }

  /* ======================== SIGN-IN GATE ======================== */
  if (!authenticated) {
    return (
      <section className="editorial-paper flex min-h-[78vh] items-center justify-center px-5 py-16">
        <div className="navy-blueprint relative w-full max-w-md overflow-hidden rounded-sm border border-gold-bright/45 p-8 text-cream shadow-2xl sm:p-10">
          <div className="pointer-events-none absolute inset-3 border border-gold-bright/15" />

          <div className="relative z-10 text-center">
            <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border-2 border-gold-bright shadow-lg">
              <Image
                src="/images/russell/logo-portrait.jpg"
                alt="Dr. Mohammad Mostafa Kamal Russell"
                width={80}
                height={80}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-bright">
              EDITORIAL PUBLISHING STUDIO
            </p>
            <h1 className="mt-2 font-editorial-display text-3xl font-semibold text-cream">
              Admin Sign In
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-cream/75">
              {HAS_PYTHON_BACKEND
                ? "Sign in with your Editorial Admin email and password."
                : "Sign in to publish bilingual essays, manage cover photography, and curate the archive."}
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4 text-left">
              {HAS_PYTHON_BACKEND && (
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-bright"
                  >
                    Admin Email
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-bright/75" />
                    <input
                      id="admin-email"
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@drrussell.com"
                      className="w-full rounded-sm border border-cream/25 bg-navy-deep py-3 pl-10 pr-4 text-sm text-cream placeholder:text-cream/40 focus:border-gold-bright focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-bright"
                >
                  {HAS_PYTHON_BACKEND ? "Password" : "Editorial Passcode"}
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-bright/75" />
                  <input
                    id="admin-passcode"
                    type="password"
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={HAS_PYTHON_BACKEND ? "Enter password" : "Enter studio passcode"}
                    className="w-full rounded-sm border border-cream/25 bg-navy-deep py-3 pl-10 pr-4 text-sm text-cream placeholder:text-cream/40 focus:border-gold-bright focus:outline-none"
                  />
                </div>
              </div>

              {authError && (
                <p className="rounded-sm border border-amber-400/40 bg-amber-950/50 px-3 py-2 text-xs text-amber-200">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={signingIn}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#D5AF5C] via-[#E5C478] to-[#CFA54F] py-3 text-sm font-semibold text-navy-deep shadow-md transition hover:brightness-105 disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                <span>{signingIn ? "Verifying..." : "Enter Editorial Studio"}</span>
              </button>
            </form>

            <div className="mt-6 rounded-sm border border-gold-bright/20 bg-navy-royal/60 px-4 py-2.5 text-[11px] text-cream/70">
              {HAS_PYTHON_BACKEND ? (
                <>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                    <Server className="h-3.5 w-3.5" />
                    Connected to Python VPS API
                  </span>
                  <span className="mt-1 block truncate font-mono text-[10px] text-cream/55">
                    {API_BASE}
                  </span>
                </>
              ) : (
                <>
                  Default Passcode:{" "}
                  <code className="rounded bg-navy-deep px-1.5 py-0.5 font-mono font-semibold text-gold-bright">
                    russell2026
                  </code>
                  <span className="mt-1 block text-[10px] text-cream/55">
                    Set <code className="font-mono">NEXT_PUBLIC_API_URL</code> on Vercel to connect your VPS Python Backend
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ======================== AUTHENTICATED STUDIO ======================== */
  const estMinutes = estimateReadingMinutes(form);

  return (
    <section className="min-h-screen bg-cream py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Studio Top Banner */}
        <div className="navy-blueprint rounded-sm border border-gold-sovereign/45 p-6 text-cream shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-gold-bright/70 shadow-md">
                <Image
                  src="/images/russell/logo-portrait.jpg"
                  alt="Dr. Mohammad Mostafa Kamal Russell"
                  width={56}
                  height={56}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                    THE RUSSELL EDITORIAL STUDIO · ADMIN PANEL
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase ${
                      HAS_PYTHON_BACKEND
                        ? "border border-emerald-400/40 bg-emerald-950/70 text-emerald-300"
                        : "border border-gold-bright/40 bg-navy-royal text-gold-bright"
                    }`}
                  >
                    <Server className="h-2.5 w-2.5" />
                    {HAS_PYTHON_BACKEND ? "Python VPS Connected" : "Local Preview Mode"}
                  </span>
                </div>
                <h1 className="mt-1 font-editorial-display text-2xl font-semibold text-cream sm:text-3xl">
                  Full-Site CMS &amp; Editorial Publishing Desk
                </h1>
                {currentAdmin && (
                  <p className="mt-0.5 text-xs text-cream/70">
                    Signed in as <span className="text-gold-bright">{currentAdmin.name}</span> (
                    {currentAdmin.email} · {currentAdmin.role})
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleStartNew()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-gradient-to-r from-[#D5AF5C] via-[#E5C478] to-[#CFA54F] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-deep shadow-sm transition hover:brightness-105"
              >
                <Plus className="h-4 w-4" />
                <span>Write New Essay</span>
              </button>

              <Link
                href="/essays"
                className="inline-flex items-center gap-1.5 rounded-sm border border-gold-bright/40 bg-navy-royal/70 px-3.5 py-2.5 text-xs font-medium text-cream transition hover:border-gold-bright"
              >
                <ExternalLink className="h-3.5 w-3.5 text-gold-bright" />
                <span>View Live Blog</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-cream/20 px-3.5 py-2.5 text-xs font-medium text-cream/80 transition hover:border-amber-300 hover:text-amber-200"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* 4 Studio Metric Cards */}
          <div className="mt-7 grid grid-cols-2 gap-3 border-t border-gold-bright/20 pt-6 sm:grid-cols-4">
            <div className="rounded-sm border border-cream/10 bg-navy-royal/60 px-4 py-3">
              <p className="font-editorial-display text-3xl font-semibold text-gold-bright">
                {publishedEssays.length}
              </p>
              <p className="text-[11px] uppercase tracking-wider text-cream/70">Published Essays</p>
            </div>
            <div className="rounded-sm border border-cream/10 bg-navy-royal/60 px-4 py-3">
              <p className="font-editorial-display text-3xl font-semibold text-cream">
                {draftCount}
              </p>
              <p className="text-[11px] uppercase tracking-wider text-cream/70">Saved Drafts</p>
            </div>
            <div className="rounded-sm border border-cream/10 bg-navy-royal/60 px-4 py-3">
              <p className="font-editorial-display text-3xl font-semibold text-emerald-300">
                {HAS_PYTHON_BACKEND ? subscribers.length : "EN · বাং"}
              </p>
              <p className="text-[11px] uppercase tracking-wider text-cream/70">
                {HAS_PYTHON_BACKEND ? "Subscribers" : "Bilingual Ready"}
              </p>
            </div>
            <div className="rounded-sm border border-cream/10 bg-navy-royal/60 px-4 py-3">
              <p className="font-editorial-display text-3xl font-semibold text-gold-bright">
                {MEDIA_LIBRARY.length}
              </p>
              <p className="text-[11px] uppercase tracking-wider text-cream/70">Curated Photos</p>
            </div>
          </div>
        </div>

        {/* Studio Navigation Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "posts", label: `Essays (${allEssays.length})`, icon: FileText },
                {
                  id: "editor",
                  label: form.isEditingExisting ? "Edit Essay" : "Write Essay",
                  icon: Pencil,
                },
                { id: "hero", label: "Hero & Identity", icon: LayoutDashboard },
                { id: "research", label: "Research & H₂", icon: FlaskConical },
                { id: "books", label: "3D Books", icon: BookOpen },
                { id: "engagement", label: "Engagement", icon: Globe2 },
                { id: "reading", label: "Reading List", icon: Bookmark },
                { id: "media", label: "Media", icon: ImageIcon },
                { id: "subscribers", label: `Subscribers (${subscribers.length})`, icon: Mail },
                { id: "security", label: "Security & Admins", icon: ShieldCheck },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    active
                      ? "bg-navy-deep text-gold-bright shadow-sm"
                      : "border border-border-hairline bg-ivory text-navy-slate hover:border-gold-sovereign"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Backup Tools */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border-hairline bg-ivory px-3 py-2 text-xs font-medium text-navy-slate hover:border-gold-sovereign hover:text-navy-deep"
            >
              <Download className="h-3.5 w-3.5 text-gold-sovereign" />
              <span>Export JSON</span>
            </button>
            {!HAS_PYTHON_BACKEND && (
              <>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border-hairline bg-ivory px-3 py-2 text-xs font-medium text-navy-slate hover:border-gold-sovereign hover:text-navy-deep"
                >
                  <Upload className="h-3.5 w-3.5 text-gold-sovereign" />
                  <span>Import JSON</span>
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportBackup}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => {
                    resetToDefaults();
                    showToast("Restored original curated archive");
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border-hairline bg-ivory px-3 py-2 text-xs font-medium text-navy-muted hover:border-amber-600 hover:text-amber-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* ==================== TAB 1: MANAGE ALL ESSAYS ==================== */}
        {activeTab === "posts" && (
          <div className="mt-7 space-y-5">
            <div className="flex flex-col gap-3 rounded-sm border border-border-hairline bg-ivory p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative max-w-md flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-sovereign" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search essays by English or Bengali title..."
                  className="w-full rounded-sm border border-border-hairline bg-cream py-2 pl-10 pr-4 text-xs text-navy-deep placeholder:text-navy-muted focus:border-gold-sovereign focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as "All" | EssayCategory)}
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep focus:border-gold-sovereign focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {ESSAY_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortLabel}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as "all" | "published" | "draft")}
                  className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep focus:border-gold-sovereign focus:outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published Only</option>
                  <option value="draft">Drafts Only</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-border-hairline rounded-sm border border-border-hairline bg-ivory shadow-xs">
              {filteredPosts.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="font-editorial-display text-2xl text-navy-deep">
                    No essays match your filter
                  </p>
                  <button
                    type="button"
                    onClick={() => handleStartNew()}
                    className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-4 py-2 text-xs font-semibold text-gold-bright"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Write First Matching Essay</span>
                  </button>
                </div>
              ) : (
                filteredPosts.map((essay) => {
                  const isPublished = (essay.status ?? "published") === "published";
                  return (
                    <div
                      key={essay.slug}
                      className="flex flex-col justify-between gap-4 p-4 transition hover:bg-cream/60 sm:flex-row sm:items-center sm:p-5"
                    >
                      <div className="flex min-w-0 items-start gap-4">
                        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/35 bg-navy-deep">
                          <Image
                            src={essay.coverImage}
                            alt={essay.title}
                            width={96}
                            height={64}
                            unoptimized={
                              essay.coverImage.startsWith("data:") ||
                              essay.coverImage.startsWith("http")
                            }
                            className="h-full w-full object-cover object-top"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[10px]">
                            <span className="font-mono font-semibold text-gold-sovereign">
                              {essay.number}
                            </span>
                            <button
                              type="button"
                              onClick={async () => {
                                await toggleStatus(essay.slug);
                                showToast(
                                  isPublished ? "Moved essay to Drafts" : "Published essay live"
                                );
                              }}
                              className={`cursor-pointer rounded-sm px-2 py-0.5 font-semibold uppercase tracking-wider ${
                                isPublished
                                  ? "bg-emerald-100 text-emerald-900"
                                  : "bg-amber-100 text-amber-900"
                              }`}
                            >
                              {isPublished ? "Published" : "Draft"}
                            </button>
                            {essay.featured && (
                              <span className="inline-flex items-center gap-1 rounded-sm bg-navy-deep px-2 py-0.5 font-semibold uppercase tracking-wider text-gold-bright">
                                <Star className="h-2.5 w-2.5 fill-current" />
                                Featured
                              </span>
                            )}
                            <span className="text-navy-muted">{essay.category}</span>
                          </div>

                          <h2 className="mt-1 font-editorial-display text-xl font-semibold leading-snug text-navy-deep">
                            {essay.title}
                          </h2>
                          <p className="mt-0.5 truncate font-editorial-bn text-xs text-navy-muted">
                            {essay.titleBn}
                          </p>
                          <p className="mt-1 text-[11px] text-navy-muted">
                            {essay.publishedDate} · {essay.readTimeLabel} · /essays/{essay.slug}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await toggleFeatured(essay.slug);
                            showToast("Updated featured lead essay");
                          }}
                          title="Toggle Featured Lead Essay"
                          className={`cursor-pointer rounded-sm border p-2 transition ${
                            essay.featured
                              ? "border-gold-sovereign bg-gold-sovereign/15 text-gold-sovereign"
                              : "border-border-hairline bg-cream text-navy-muted hover:text-gold-sovereign"
                          }`}
                        >
                          <Star className={`h-3.5 w-3.5 ${essay.featured ? "fill-current" : ""}`} />
                        </button>

                        <Link
                          href={`/essays/${essay.slug}`}
                          className="inline-flex items-center gap-1 rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs font-medium text-navy-slate hover:border-gold-sovereign hover:text-navy-deep"
                        >
                          <Eye className="h-3.5 w-3.5 text-gold-sovereign" />
                          <span>View</span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleStartEdit(essay)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-sm bg-navy-deep px-3 py-2 text-xs font-medium text-cream hover:bg-navy-royal"
                        >
                          <Pencil className="h-3.5 w-3.5 text-gold-bright" />
                          <span>Edit</span>
                        </button>

                        {confirmDeleteSlug === essay.slug ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteEssay(essay.slug);
                                setConfirmDeleteSlug(null);
                                showToast("Essay removed from archive");
                              }}
                              className="cursor-pointer rounded-sm bg-red-700 px-2.5 py-2 text-xs font-semibold text-white hover:bg-red-800"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteSlug(null)}
                              className="cursor-pointer rounded-sm border border-border-hairline px-2 py-2 text-xs text-navy-muted"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteSlug(essay.slug)}
                            aria-label={`Delete ${essay.title}`}
                            className="cursor-pointer rounded-sm border border-border-hairline bg-cream p-2 text-navy-muted transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: WRITE / EDIT ESSAY COMPOSER ==================== */}
        {activeTab === "editor" && (
          <div className="mt-7">
            {lastPublishedSlug && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-emerald-600/40 bg-emerald-50 px-5 py-4 text-emerald-950">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                  <div>
                    <p className="text-sm font-semibold">Essay Published Live!</p>
                    <p className="text-xs text-emerald-800">
                      Now live on Homepage, Essays Archive, Topic Index &amp; Search (`⌘K`).
                    </p>
                  </div>
                </div>
                <Link
                  href={`/essays/${lastPublishedSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-navy-deep px-4 py-2 text-xs font-semibold text-gold-bright hover:bg-navy-royal"
                >
                  <span>Open Published Essay</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border-strong bg-ivory p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-deep">
                  <Languages className="h-4 w-4 text-gold-sovereign" />
                  Editor Language:
                </span>
                {(
                  [
                    { id: "en", label: "English" },
                    { id: "bn", label: "বাংলা" },
                    { id: "split", label: "Side-by-Side (EN + বাং)" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setEditorLangMode(mode.id)}
                    className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium transition ${
                      editorLangMode === mode.id
                        ? "bg-navy-deep text-gold-bright"
                        : "border border-border-hairline bg-cream text-navy-slate hover:border-gold-sovereign"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-navy-muted">
                  <Clock className="h-3.5 w-3.5 text-gold-sovereign" />
                  Est. {estMinutes} min read
                </span>

                <button
                  type="button"
                  onClick={() => setShowLivePreview((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-3.5 py-1.5 text-xs font-semibold transition ${
                    showLivePreview
                      ? "border-gold-sovereign bg-gold-sovereign/15 text-navy-deep"
                      : "border-border-strong bg-cream text-navy-slate hover:text-navy-deep"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5 text-gold-sovereign" />
                  <span>{showLivePreview ? "Back to Editor" : "Live Preview"}</span>
                </button>
              </div>
            </div>

            {showLivePreview ? (
              <div className="mx-auto max-w-3xl rounded-sm border border-border-strong bg-ivory p-8 shadow-md sm:p-12">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
                  {form.number} · {form.category} · {estMinutes} MIN READ
                </p>
                <h2 className="mt-3 font-editorial-display text-4xl font-semibold text-navy-deep">
                  {form.title || "Untitled Essay"}
                </h2>
                {form.titleBn && (
                  <p className="mt-1 font-editorial-bn text-xl text-navy-royal">{form.titleBn}</p>
                )}
                <p className="mt-3 font-editorial-body text-lg italic text-navy-slate">
                  {form.subtitle}
                </p>
                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-sm border border-border-strong bg-navy-deep">
                  <Image
                    src={form.coverImage}
                    alt={form.title || "Essay Cover"}
                    fill
                    unoptimized={
                      form.coverImage.startsWith("data:") || form.coverImage.startsWith("http")
                    }
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-8 space-y-8">
                  {form.sections.map((sec) => (
                    <div key={sec.id}>
                      <h3 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                        {sec.heading}
                      </h3>
                      <div className="mt-3 space-y-4 font-editorial-body text-base leading-relaxed text-navy-deep/90">
                        {sec.body
                          .split(/\n\s*\n/)
                          .filter(Boolean)
                          .map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                      </div>
                      {sec.pullQuote && (
                        <blockquote className="my-5 border-l-2 border-gold-sovereign bg-cream px-5 py-4 font-editorial-display text-xl italic text-navy-deep">
                          &ldquo;{sec.pullQuote}&rdquo;
                        </blockquote>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid gap-7 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-8">
                  <div className="rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                      1. HEADLINE &amp; SUMMARY
                    </p>

                    <div
                      className={`mt-4 grid gap-5 ${
                        editorLangMode === "split" ? "md:grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {(editorLangMode === "en" || editorLangMode === "split") && (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-semibold text-navy-deep">
                              Essay Title (English) *
                            </label>
                            <input
                              type="text"
                              value={form.title}
                              onChange={(e) => {
                                const val = e.target.value;
                                setForm((prev) => ({
                                  ...prev,
                                  title: val,
                                  slug: prev.isEditingExisting ? prev.slug : slugify(val),
                                }));
                              }}
                              placeholder="e.g., Green & Pink Hydrogen Corridors for South Asia"
                              className="mt-1.5 w-full rounded-sm border border-border-strong bg-cream px-3.5 py-2.5 font-editorial-display text-xl font-semibold text-navy-deep focus:border-gold-sovereign focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-navy-deep">
                              Subtitle (English)
                            </label>
                            <input
                              type="text"
                              value={form.subtitle}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, subtitle: e.target.value }))
                              }
                              placeholder="A concise deck sentence summarizing the essay's central question"
                              className="mt-1.5 w-full rounded-sm border border-border-hairline bg-cream px-3.5 py-2 text-sm text-navy-deep focus:border-gold-sovereign focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-navy-deep">
                              Excerpt / Card Summary (English)
                            </label>
                            <textarea
                              rows={3}
                              value={form.excerpt}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                              }
                              placeholder="2–3 compelling sentences shown on the blog card and search previews..."
                              className="mt-1.5 w-full rounded-sm border border-border-hairline bg-cream px-3.5 py-2 text-sm text-navy-deep focus:border-gold-sovereign focus:outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {(editorLangMode === "bn" || editorLangMode === "split") && (
                        <div className="space-y-4">
                          <div>
                            <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                              প্রবন্ধের শিরোনাম (প্রমিত বাংলা)
                            </label>
                            <input
                              type="text"
                              value={form.titleBn}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, titleBn: e.target.value }))
                              }
                              placeholder="যেমন: দক্ষিণ এশিয়ার জন্য গ্রিন ও পিংক হাইড্রোজেন করিডোর"
                              className="mt-1.5 w-full rounded-sm border border-border-strong bg-cream px-3.5 py-2.5 font-editorial-bn text-lg font-semibold text-navy-deep focus:border-gold-sovereign focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                              উপশিরোনাম (বাংলা)
                            </label>
                            <input
                              type="text"
                              value={form.subtitleBn}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, subtitleBn: e.target.value }))
                              }
                              placeholder="প্রবন্ধের মূল বিষয়বস্তুর সংক্ষিপ্ত পরিচিতি"
                              className="mt-1.5 w-full rounded-sm border border-border-hairline bg-cream px-3.5 py-2 font-editorial-bn text-sm text-navy-deep focus:border-gold-sovereign focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                              সারসংক্ষেপ (বাংলা)
                            </label>
                            <textarea
                              rows={3}
                              value={form.excerptBn}
                              onChange={(e) =>
                                setForm((prev) => ({ ...prev, excerptBn: e.target.value }))
                              }
                              placeholder="ব্লগ কার্ডে দেখানোর জন্য ২–৩ বাক্যের সারসংক্ষেপ..."
                              className="mt-1.5 w-full rounded-sm border border-border-hairline bg-cream px-3.5 py-2 font-editorial-bn text-sm text-navy-deep focus:border-gold-sovereign focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Structured Essay Sections Builder */}
                  <div className="rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                          2. ESSAY BODY &amp; CHAPTERS
                        </p>
                        <p className="mt-0.5 text-xs text-navy-muted">
                          Separate paragraphs with an empty line. Add as many sections as needed.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={addSection}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-navy-deep px-3.5 py-2 text-xs font-medium text-gold-bright hover:bg-navy-royal"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Section</span>
                      </button>
                    </div>

                    <div className="mt-5 space-y-6">
                      {form.sections.map((sec, idx) => (
                        <div
                          key={sec.id}
                          className="rounded-sm border border-border-strong bg-cream/65 p-5"
                        >
                          <div className="mb-3 flex items-center justify-between">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-sovereign">
                              SECTION 0{idx + 1}
                            </span>
                            {form.sections.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeSection(idx)}
                                className="inline-flex cursor-pointer items-center gap-1 text-xs text-red-700 hover:underline"
                              >
                                <X className="h-3.5 w-3.5" />
                                Remove
                              </button>
                            )}
                          </div>

                          <div
                            className={`grid gap-4 ${
                              editorLangMode === "split" ? "md:grid-cols-2" : "grid-cols-1"
                            }`}
                          >
                            {(editorLangMode === "en" || editorLangMode === "split") && (
                              <div className="space-y-3">
                                <input
                                  type="text"
                                  value={sec.heading}
                                  onChange={(e) =>
                                    updateSection(idx, { heading: e.target.value })
                                  }
                                  placeholder="Section Heading (English)"
                                  className="w-full rounded-sm border border-border-hairline bg-ivory px-3 py-2 font-editorial-display text-lg font-semibold text-navy-deep focus:border-gold-sovereign focus:outline-none"
                                />
                                <textarea
                                  rows={6}
                                  value={sec.body}
                                  onChange={(e) => updateSection(idx, { body: e.target.value })}
                                  placeholder="Write your essay paragraphs here (leave a blank line between paragraphs)..."
                                  className="w-full rounded-sm border border-border-hairline bg-ivory px-3 py-2.5 font-editorial-body text-sm leading-relaxed text-navy-deep focus:border-gold-sovereign focus:outline-none"
                                />
                                <input
                                  type="text"
                                  value={sec.pullQuote}
                                  onChange={(e) =>
                                    updateSection(idx, { pullQuote: e.target.value })
                                  }
                                  placeholder="Optional Highlight Pull Quote (English)"
                                  className="w-full rounded-sm border border-border-hairline bg-ivory px-3 py-2 text-xs italic text-navy-slate focus:border-gold-sovereign focus:outline-none"
                                />
                              </div>
                            )}

                            {(editorLangMode === "bn" || editorLangMode === "split") && (
                              <div className="space-y-3">
                                <input
                                  type="text"
                                  value={sec.headingBn}
                                  onChange={(e) =>
                                    updateSection(idx, { headingBn: e.target.value })
                                  }
                                  placeholder="অনুচ্ছেদের শিরোনাম (বাংলা)"
                                  className="w-full rounded-sm border border-border-hairline bg-ivory px-3 py-2 font-editorial-bn text-base font-semibold text-navy-deep focus:border-gold-sovereign focus:outline-none"
                                />
                                <textarea
                                  rows={6}
                                  value={sec.bodyBn}
                                  onChange={(e) => updateSection(idx, { bodyBn: e.target.value })}
                                  placeholder="এখানে প্রমিত বাংলায় মূল প্রবন্ধ লিখুন..."
                                  className="w-full rounded-sm border border-border-hairline bg-ivory px-3 py-2.5 font-editorial-bn text-sm leading-relaxed text-navy-deep focus:border-gold-sovereign focus:outline-none"
                                />
                                <input
                                  type="text"
                                  value={sec.pullQuoteBn}
                                  onChange={(e) =>
                                    updateSection(idx, { pullQuoteBn: e.target.value })
                                  }
                                  placeholder="ঐচ্ছিক বিশেষ উদ্ধৃতি (বাংলা)"
                                  className="w-full rounded-sm border border-border-hairline bg-ivory px-3 py-2 font-editorial-bn text-xs text-navy-slate focus:border-gold-sovereign focus:outline-none"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6 lg:col-span-4">
                  <div className="rounded-sm border border-border-hairline bg-ivory p-5 shadow-xs">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                      3. CHAPTER COVER PHOTO
                    </p>
                    <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold-sovereign/40 bg-navy-deep">
                      <Image
                        src={form.coverImage}
                        alt="Selected essay cover"
                        fill
                        unoptimized={
                          form.coverImage.startsWith("data:") || form.coverImage.startsWith("http")
                        }
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={uploadingPhoto}
                        onClick={() => photoUploadRef.current?.click()}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-navy-deep px-3 py-2 text-xs font-medium text-cream hover:bg-navy-royal disabled:opacity-50"
                      >
                        <Upload className="h-3.5 w-3.5 text-gold-bright" />
                        <span>{uploadingPhoto ? "Uploading..." : "Upload Photo"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowMediaPicker((v) => !v)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-border-strong bg-cream px-3 py-2 text-xs font-medium text-navy-deep hover:border-gold-sovereign"
                      >
                        <ImageIcon className="h-3.5 w-3.5 text-gold-sovereign" />
                        <span>Gallery</span>
                      </button>
                    </div>
                    <input
                      ref={photoUploadRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />

                    {showMediaPicker && (
                      <div className="mt-3 grid max-h-56 grid-cols-3 gap-2 overflow-y-auto rounded-sm border border-border-hairline bg-cream p-2">
                        {MEDIA_LIBRARY.map((m) => (
                          <button
                            key={m.path}
                            type="button"
                            onClick={() => {
                              setForm((prev) => ({ ...prev, coverImage: m.path }));
                              setShowMediaPicker(false);
                            }}
                            title={m.label}
                            className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-sm border transition ${
                              form.coverImage === m.path
                                ? "border-2 border-gold-sovereign ring-2 ring-gold-sovereign/40"
                                : "border-border-hairline hover:border-gold-sovereign"
                            }`}
                          >
                            <Image
                              src={m.path}
                              alt={m.label}
                              width={100}
                              height={75}
                              className="h-full w-full object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 rounded-sm border border-border-hairline bg-ivory p-5 shadow-xs">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                      4. PUBLISHING SETTINGS
                    </p>

                    <div>
                      <label className="block text-xs font-semibold text-navy-deep">
                        Pillar / Category
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            category: e.target.value as EssayCategory,
                          }))
                        }
                        className="mt-1 w-full rounded-sm border border-border-strong bg-cream px-3 py-2 text-xs text-navy-deep focus:border-gold-sovereign focus:outline-none"
                      >
                        {ESSAY_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.id}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-navy-deep">
                          Essay Number
                        </label>
                        <input
                          type="text"
                          value={form.number}
                          onChange={(e) => setForm((prev) => ({ ...prev, number: e.target.value }))}
                          className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-mono text-xs text-navy-deep"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-navy-deep">
                          Date Label
                        </label>
                        <input
                          type="text"
                          value={form.publishedDate}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, publishedDate: e.target.value }))
                          }
                          className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-navy-deep">
                        URL Slug (/essays/...)
                      </label>
                      <input
                        type="text"
                        value={form.slug}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                        }
                        placeholder="auto-generated-from-title"
                        className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-mono text-xs text-navy-slate"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-navy-deep">
                        Topic Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={form.tagsInput}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, tagsInput: e.target.value }))
                        }
                        className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                      />
                      <div className="mt-2 flex flex-wrap gap-1">
                        {QUICK_TAGS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => appendTag(t)}
                            className="cursor-pointer rounded-sm border border-border-hairline bg-cream px-2 py-0.5 text-[10px] text-navy-slate hover:border-gold-sovereign"
                          >
                            + {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-center gap-2.5 rounded-sm border border-border-hairline bg-cream px-3 py-2.5 text-xs font-medium text-navy-deep">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, featured: e.target.checked }))
                        }
                        className="h-4 w-4 accent-navy-deep"
                      />
                      <span>Feature as Lead Essay on Homepage</span>
                    </label>

                    <div className="space-y-2.5 border-t border-border-hairline pt-4">
                      <button
                        type="button"
                        disabled={savingPost}
                        onClick={() => handleSave("published")}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-navy-deep py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-bright shadow-md transition hover:bg-navy-royal disabled:opacity-60"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>
                          {savingPost
                            ? "Publishing..."
                            : form.isEditingExisting
                            ? "Update & Publish Live"
                            : "Publish Essay Live"}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={savingPost}
                        onClick={() => handleSave("draft")}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-border-strong bg-cream py-2.5 text-xs font-semibold text-navy-deep transition hover:border-gold-sovereign disabled:opacity-60"
                      >
                        <span>Save as Private Draft</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== FULL-SITE CMS MODULES ==================== */}
        {activeTab === "hero" && <HeroProfileManager />}
        {activeTab === "research" && <ResearchCmsManager />}
        {activeTab === "books" && <BooksCmsManager />}
        {activeTab === "engagement" && <EngagementCmsManager />}
        {activeTab === "reading" && <ReadingListCmsManager />}

        {/* ==================== TAB 3: MEDIA LIBRARY ==================== */}
        {activeTab === "media" && (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {MEDIA_LIBRARY.map((item) => (
              <div
                key={item.path}
                className="editorial-frame overflow-hidden rounded-sm border border-border-hairline bg-ivory shadow-xs transition hover:border-gold-sovereign"
              >
                <div className="relative aspect-[4/3] w-full bg-navy-deep">
                  <Image
                    src={item.path}
                    alt={item.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-3.5">
                  <p className="truncate text-xs font-semibold text-navy-deep">{item.label}</p>
                  <button
                    type="button"
                    onClick={() => handleStartNew(item.path)}
                    className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-navy-deep px-3 py-1.5 text-[11px] font-medium text-gold-bright hover:bg-navy-royal"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Use in New Essay</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ==================== TAB 4: NEWSLETTER SUBSCRIBERS ==================== */}
        {activeTab === "subscribers" && (
          <div className="mt-7">
            {!HAS_PYTHON_BACKEND ? (
              <div className="rounded-sm border border-border-strong bg-ivory p-8 text-center">
                <Mail className="mx-auto h-9 w-9 text-gold-sovereign" />
                <h2 className="mt-3 font-editorial-display text-2xl font-semibold text-navy-deep">
                  Connect Your Python VPS Backend to View Live Subscribers
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-navy-slate">
                  Once you deploy the standalone Python FastAPI backend on your VPS and set{" "}
                  <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-navy-deep">
                    NEXT_PUBLIC_API_URL
                  </code>{" "}
                  in Vercel, every Civilization Newsletter subscriber will appear here with 1-click
                  CSV export.
                </p>
              </div>
            ) : (
              <div className="rounded-sm border border-border-hairline bg-ivory">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline p-5">
                  <div>
                    <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                      Newsletter Subscribers ({subscribers.length})
                    </h2>
                    <p className="text-xs text-navy-muted">
                      Direct subscribers to The Russell Civilization Dispatch stored in your VPS database.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await downloadSubscribersCsvFromBackend();
                        showToast("Downloaded subscribers CSV");
                      } catch {
                        showToast("Unable to export CSV");
                      }
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-4 py-2 text-xs font-semibold text-gold-bright hover:bg-navy-royal"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Subscribers CSV</span>
                  </button>
                </div>

                {subscribers.length === 0 ? (
                  <p className="p-10 text-center text-sm text-navy-muted">
                    No subscribers recorded yet.
                  </p>
                ) : (
                  <div className="divide-y divide-border-hairline">
                    {subscribers.map((sub) => (
                      <div
                        key={sub.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
                      >
                        <div>
                          <p className="font-medium text-navy-deep">
                            {sub.email}{" "}
                            {sub.name && <span className="text-navy-muted">· {sub.name}</span>}
                          </p>
                          <p className="text-[11px] text-navy-muted">
                            Edition: <strong className="uppercase">{sub.edition}</strong> · Joined{" "}
                            {sub.subscribed_at.slice(0, 10)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSubscriber(sub.id)}
                          aria-label={`Remove ${sub.email}`}
                          className="cursor-pointer rounded-sm border border-border-hairline p-2 text-navy-muted hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 5: SECURITY, PASSWORD CHANGE & ADMINS ==================== */}
        {activeTab === "security" && (
          <div className="mt-7">
            {!HAS_PYTHON_BACKEND ? (
              <div className="rounded-sm border border-border-strong bg-ivory p-8 text-center">
                <ShieldCheck className="mx-auto h-9 w-9 text-gold-sovereign" />
                <h2 className="mt-3 font-editorial-display text-2xl font-semibold text-navy-deep">
                  Multi-Admin Accounts &amp; In-Panel Password Management
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-navy-slate">
                  In Local Preview Mode, passcode is controlled via Vercel&apos;s{" "}
                  <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-navy-deep">
                    ADMIN_PASSWORD
                  </code>{" "}
                  variable. Connect your standalone Python VPS backend via{" "}
                  <code className="rounded bg-cream px-1.5 py-0.5 font-mono text-navy-deep">
                    NEXT_PUBLIC_API_URL
                  </code>{" "}
                  to enable live password changes and Super Admin / Editor account creation directly
                  from this screen.
                </p>
              </div>
            ) : (
              <div className="grid gap-7 lg:grid-cols-12">
                {/* Change My Password */}
                <form
                  onSubmit={handleChangePassword}
                  className="space-y-4 rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs lg:col-span-5"
                >
                  <div className="flex items-center gap-2 border-b border-border-hairline pb-3">
                    <KeyRound className="h-4 w-4 text-gold-sovereign" />
                    <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                      Change My Password
                    </h2>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-deep">
                      Current Password
                    </label>
                    <input
                      type="password"
                      required
                      value={currentPwd}
                      onChange={(e) => setCurrentPwd(e.target.value)}
                      className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm text-navy-deep focus:border-gold-sovereign focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep">
                      New Password (min. 8 characters)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={newPwd}
                      onChange={(e) => setNewPwd(e.target.value)}
                      className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm text-navy-deep focus:border-gold-sovereign focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={confirmPwd}
                      onChange={(e) => setConfirmPwd(e.target.value)}
                      className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-sm text-navy-deep focus:border-gold-sovereign focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={pwdBusy}
                    className="w-full cursor-pointer rounded-sm bg-navy-deep py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright hover:bg-navy-royal disabled:opacity-50"
                  >
                    {pwdBusy ? "Updating..." : "Update Password"}
                  </button>
                </form>

                {/* Manage Admin Accounts (Super Admin) */}
                <div className="space-y-6 rounded-sm border border-border-hairline bg-ivory p-6 shadow-xs lg:col-span-7">
                  <div className="flex items-center gap-2 border-b border-border-hairline pb-3">
                    <Users className="h-4 w-4 text-gold-sovereign" />
                    <h2 className="font-editorial-display text-2xl font-semibold text-navy-deep">
                      Editorial Admin &amp; Editor Accounts
                    </h2>
                  </div>

                  {currentAdmin?.role !== "super_admin" ? (
                    <p className="text-xs text-navy-muted">
                      Only Super Admins can add or remove editorial accounts.
                    </p>
                  ) : (
                    <>
                      {/* Existing Admins List */}
                      <div className="divide-y divide-border-hairline rounded-sm border border-border-hairline bg-cream/60">
                        {adminsList.map((adm) => (
                          <div
                            key={adm.id}
                            className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                          >
                            <div>
                              <p className="font-semibold text-navy-deep">
                                {adm.name}{" "}
                                <span className="ml-1 rounded-sm bg-navy-deep px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-gold-bright">
                                  {adm.role}
                                </span>
                              </p>
                              <p className="text-navy-muted">{adm.email}</p>
                            </div>
                            {adm.id !== currentAdmin.id && (
                              <button
                                type="button"
                                onClick={() => handleDeleteAdmin(adm.id)}
                                className="cursor-pointer rounded-sm border border-border-hairline bg-ivory p-1.5 text-navy-muted hover:border-red-300 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Add New Admin Form */}
                      <form onSubmit={handleCreateAdmin} className="space-y-3 border-t border-border-hairline pt-4">
                        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-sovereign">
                          <UserPlus className="h-3.5 w-3.5" />
                          Create New Admin / Editor
                        </p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            type="text"
                            required
                            value={newAdminName}
                            onChange={(e) => setNewAdminName(e.target.value)}
                            placeholder="Full Name"
                            className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                          />
                          <input
                            type="email"
                            required
                            value={newAdminEmail}
                            onChange={(e) => setNewAdminEmail(e.target.value)}
                            placeholder="Email Address"
                            className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                          />
                          <input
                            type="password"
                            required
                            minLength={8}
                            value={newAdminPassword}
                            onChange={(e) => setNewAdminPassword(e.target.value)}
                            placeholder="Initial Password (8+ chars)"
                            className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                          />
                          <select
                            value={newAdminRole}
                            onChange={(e) =>
                              setNewAdminRole(e.target.value as "editor" | "super_admin")
                            }
                            className="rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
                          >
                            <option value="editor">Editor (Write &amp; Publish)</option>
                            <option value="super_admin">Super Admin (Full Control)</option>
                          </select>
                        </div>
                        <button
                          type="submit"
                          disabled={adminCreateBusy}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-4 py-2 text-xs font-semibold text-gold-bright hover:bg-navy-royal disabled:opacity-50"
                        >
                          <UserPlus className="h-3.5 w-3.5" />
                          <span>{adminCreateBusy ? "Creating..." : "Add Editorial Account"}</span>
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
