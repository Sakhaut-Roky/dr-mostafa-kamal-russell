"use client";

import React, { useState } from "react";
import { Save, RotateCcw, Sparkles } from "lucide-react";
import { DEFAULT_SITE_PROFILE, useCms, type SiteProfile } from "@/context/CmsContext";
import { useSite } from "@/context/SiteContext";
import { CmsImagePicker } from "@/components/admin/CmsImagePicker";

export function HeroProfileManager() {
  const { siteProfile, updateSection, resetSection } = useCms();
  const { showToast } = useSite();
  const [draft, setDraft] = useState<SiteProfile>(siteProfile);
  const [prestigeText, setPrestigeText] = useState(siteProfile.prestigeItems.join(", "));
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const next: SiteProfile = {
        ...draft,
        prestigeItems: prestigeText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await updateSection("siteProfile", next);
      showToast("Hero, Header, Newsletter & Footer identity saved live!");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    await resetSection("siteProfile");
    setDraft(DEFAULT_SITE_PROFILE);
    setPrestigeText(DEFAULT_SITE_PROFILE.prestigeItems.join(", "));
    showToast("Restored default Site Profile & Hero identity");
  };

  return (
    <form onSubmit={handleSave} className="mt-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border-strong bg-ivory p-5">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
            GLOBAL BRANDING · HERO · HEADER · NEWSLETTER · FOOTER
          </p>
          <h2 className="mt-1 font-editorial-display text-2xl font-semibold text-navy-deep">
            Site Identity, Hero Portrait &amp; Footer Copy
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-border-hairline bg-cream px-3.5 py-2 text-xs font-medium text-navy-muted hover:border-amber-600 hover:text-amber-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-navy-deep px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright hover:bg-navy-royal disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Site Identity"}</span>
          </button>
        </div>
      </div>

      {/* Portraits & Logo Row */}
      <div className="grid gap-6 rounded-sm border border-border-hairline bg-ivory p-6 md:grid-cols-3">
        <CmsImagePicker
          label="Header & Footer Logo Portrait"
          value={draft.logoImage}
          onChange={(url) => setDraft((p) => ({ ...p, logoImage: url }))}
          aspectClass="aspect-square max-w-[180px]"
        />
        <CmsImagePicker
          label="Signature Hero Official Portrait"
          value={draft.heroPortraitImage}
          onChange={(url) => setDraft((p) => ({ ...p, heroPortraitImage: url }))}
          aspectClass="aspect-[3/4] max-w-[180px]"
        />
        <CmsImagePicker
          label="Newsletter & Author Bio Portrait"
          value={draft.authorPortraitImage}
          onChange={(url) => setDraft((p) => ({ ...p, authorPortraitImage: url }))}
          aspectClass="aspect-square max-w-[180px]"
        />
      </div>

      {/* Hero & Header Text Fields */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-sm border border-border-hairline bg-ivory p-6">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
            <Sparkles className="h-3.5 w-3.5" />
            English Identity &amp; Hero Copy
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-navy-deep">Header Brand Name</label>
              <input
                type="text"
                value={draft.brandShortEn}
                onChange={(e) => setDraft((p) => ({ ...p, brandShortEn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-deep">Header Tagline</label>
              <input
                type="text"
                value={draft.brandSubtitleEn}
                onChange={(e) => setDraft((p) => ({ ...p, brandSubtitleEn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-deep">Hero Title Prefix</label>
              <input
                type="text"
                value={draft.fullNamePrefixEn}
                onChange={(e) => setDraft((p) => ({ ...p, fullNamePrefixEn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-deep">Hero Full Name</label>
              <input
                type="text"
                value={draft.fullNameMainEn}
                onChange={(e) => setDraft((p) => ({ ...p, fullNameMainEn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-deep">Credential Ribbon (EN)</label>
            <input
              type="text"
              value={draft.credentialEn}
              onChange={(e) => setDraft((p) => ({ ...p, credentialEn: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-deep">Top Masthead Credentials</label>
            <input
              type="text"
              value={draft.mastheadLocations}
              onChange={(e) => setDraft((p) => ({ ...p, mastheadLocations: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-deep">
              Hero Bottom Prestige Ribbon (comma-separated)
            </label>
            <input
              type="text"
              value={prestigeText}
              onChange={(e) => setPrestigeText(e.target.value)}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />
          </div>
        </div>

        {/* Bengali Identity */}
        <div className="space-y-4 rounded-sm border border-border-hairline bg-ivory p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
            প্রমিত বাংলা পরিচয় ও শিরোনাম
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                হেডার ব্র্যান্ড নাম (বাংলা)
              </label>
              <input
                type="text"
                value={draft.brandShortBn}
                onChange={(e) => setDraft((p) => ({ ...p, brandShortBn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
              />
            </div>
            <div>
              <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                হেডার ট্যাগলাইন (বাংলা)
              </label>
              <input
                type="text"
                value={draft.brandSubtitleBn}
                onChange={(e) => setDraft((p) => ({ ...p, brandSubtitleBn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
              />
            </div>
            <div>
              <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                উপাধি অংশ (বাংলা)
              </label>
              <input
                type="text"
                value={draft.fullNamePrefixBn}
                onChange={(e) => setDraft((p) => ({ ...p, fullNamePrefixBn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
              />
            </div>
            <div>
              <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
                পূর্ণ নাম (বাংলা)
              </label>
              <input
                type="text"
                value={draft.fullNameMainBn}
                onChange={(e) => setDraft((p) => ({ ...p, fullNameMainBn: e.target.value }))}
                className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
              />
            </div>
          </div>
          <div>
            <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
              পরিচয় ব্যাজ (বাংলা)
            </label>
            <input
              type="text"
              value={draft.credentialBn}
              onChange={(e) => setDraft((p) => ({ ...p, credentialBn: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-deep">Footer Copyright Line</label>
            <input
              type="text"
              value={draft.copyrightText}
              onChange={(e) => setDraft((p) => ({ ...p, copyrightText: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />
          </div>
        </div>
      </div>

      {/* Newsletter & Footer Copy */}
      <div className="grid gap-6 rounded-sm border border-border-hairline bg-ivory p-6 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
            NEWSLETTER DISPATCH COPY
          </p>
          <div>
            <label className="block text-xs font-semibold text-navy-deep">Headline (EN)</label>
            <input
              type="text"
              value={draft.newsletterHeadingEn}
              onChange={(e) => setDraft((p) => ({ ...p, newsletterHeadingEn: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-deep">Pitch (EN)</label>
            <textarea
              rows={3}
              value={draft.newsletterPitchEn}
              onChange={(e) => setDraft((p) => ({ ...p, newsletterPitchEn: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />
          </div>
          <div>
            <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
              নিউজলেটার শিরোনাম (বাংলা)
            </label>
            <input
              type="text"
              value={draft.newsletterHeadingBn}
              onChange={(e) => setDraft((p) => ({ ...p, newsletterHeadingBn: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
            />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-sovereign">
            FOOTER DESCRIPTION COPY
          </p>
          <div>
            <label className="block text-xs font-semibold text-navy-deep">Footer Bio (EN)</label>
            <textarea
              rows={3}
              value={draft.footerBioEn}
              onChange={(e) => setDraft((p) => ({ ...p, footerBioEn: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 text-xs text-navy-deep"
            />
          </div>
          <div>
            <label className="block font-editorial-bn text-xs font-semibold text-navy-deep">
              ফুটার পরিচিতি (বাংলা)
            </label>
            <textarea
              rows={3}
              value={draft.footerBioBn}
              onChange={(e) => setDraft((p) => ({ ...p, footerBioBn: e.target.value }))}
              className="mt-1 w-full rounded-sm border border-border-hairline bg-cream px-3 py-2 font-editorial-bn text-xs text-navy-deep"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
