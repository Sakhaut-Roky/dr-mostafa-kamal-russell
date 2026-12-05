"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, Menu, X, Globe, BookOpen } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useCms } from "@/context/CmsContext";

const navLinks = [
  { href: "/essays", label: "Essays", labelBn: "প্রবন্ধ" },
  { href: "/research", label: "Research", labelBn: "গবেষণা" },
  { href: "/books", label: "Books", labelBn: "বইসমূহ" },
  { href: "/engagement", label: "Engagement", labelBn: "বৈশ্বিক মঞ্চ" },
  { href: "/reading-list", label: "Reading List", labelBn: "পাঠতালিকা" },
  { href: "/topics", label: "Index", labelBn: "বিষয়সূচি" },
];

export function SiteHeader() {
  const { lang, setLang, setSearchOpen } = useSite();
  const { siteProfile } = useCms();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-hairline bg-cream/92 backdrop-blur-md">
      {/* Subtle top sovereign gold accent rule */}
      <div className="h-[2px] w-full bg-gradient-to-r from-navy-deep via-gold-sovereign to-navy-deep" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:gap-4 sm:px-8 sm:py-3.5">
        {/* Identity / Custom Portrait Logo */}
        <Link href="/" className="group flex min-w-0 shrink items-center gap-2.5 focus:outline-none sm:shrink-0 sm:gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-sm border border-gold-sovereign/75 bg-navy-deep shadow-sm ring-1 ring-gold-bright/30 transition-transform duration-300 group-hover:scale-[1.05] sm:h-10 sm:w-10">
            <Image
              src={siteProfile.logoImage}
              alt={siteProfile.brandShortEn}
              width={44}
              height={44}
              priority
              unoptimized={
                siteProfile.logoImage.startsWith("data:") ||
                siteProfile.logoImage.startsWith("http")
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <p
              className={`truncate font-editorial-display text-base font-semibold tracking-tight text-navy-deep sm:text-xl ${
                lang === "bn" ? "font-editorial-bn text-sm sm:text-lg" : ""
              }`}
            >
              {lang === "bn" ? siteProfile.brandShortBn : siteProfile.brandShortEn}
            </p>
            <p className="hidden truncate text-[10px] font-medium uppercase tracking-[0.18em] text-navy-muted sm:block">
              {lang === "bn" ? siteProfile.brandSubtitleBn : siteProfile.brandSubtitleEn}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap px-3 py-2 text-[13px] font-medium transition-colors ${
                  lang === "bn" ? "font-editorial-bn text-sm" : "tracking-wide"
                } ${
                  active
                    ? "text-navy-deep"
                    : "text-navy-slate hover:text-navy-deep"
                }`}
              >
                {lang === "bn" ? item.labelBn : item.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[15px] h-[2px] bg-gold-sovereign" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Utilities: Search, Language Toggle, Dispatch CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open search and index"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-border-hairline bg-ivory px-2.5 py-1.5 text-xs font-medium text-navy-slate transition hover:border-gold-sovereign/60 hover:text-navy-deep sm:px-3"
          >
            <Search className="h-3.5 w-3.5 text-gold-sovereign" />
            <span className="hidden sm:inline">{lang === "bn" ? "অনুসন্ধান" : "Search"}</span>
            <kbd className="hidden rounded border border-border-hairline bg-cream px-1.5 py-0.5 text-[10px] font-mono text-navy-muted md:inline">
              ⌘K
            </kbd>
          </button>

          {/* Bilingual EN / বাংলা Switch */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative z-10 flex shrink-0 items-center rounded-sm border border-border-hairline bg-parchment/70 p-0.5 text-[11px] sm:text-xs"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer whitespace-nowrap rounded-[2px] px-2 py-1 font-medium transition sm:px-2.5 ${
                lang === "en"
                  ? "bg-navy-deep text-cream shadow-xs"
                  : "text-navy-slate hover:text-navy-deep"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`cursor-pointer whitespace-nowrap rounded-[2px] px-2 py-1 font-editorial-bn font-medium transition sm:px-2.5 ${
                lang === "bn"
                  ? "bg-navy-deep text-cream shadow-xs"
                  : "text-navy-slate hover:text-navy-deep"
              }`}
            >
              বাংলা
            </button>
          </div>

          {/* Newsletter anchor button */}
          <Link
            href="/#newsletter"
            className="hidden items-center gap-1.5 rounded-sm bg-navy-deep px-3.5 py-2 text-xs font-medium tracking-wide text-cream transition hover:bg-navy-royal xl:inline-flex"
          >
            <BookOpen className="h-3.5 w-3.5 text-gold-bright" />
            <span className={lang === "bn" ? "font-editorial-bn" : ""}>
              {lang === "bn" ? "নিউজলেটার" : "Dispatch"}
            </span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-hairline bg-ivory text-navy-deep lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-border-hairline bg-ivory px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-navy-deep text-cream"
                      : "text-navy-slate hover:bg-parchment hover:text-navy-deep"
                  } ${lang === "bn" ? "font-editorial-bn" : ""}`}
                >
                  <span>{lang === "bn" ? item.labelBn : item.label}</span>
                  <span className="text-[11px] opacity-60">→</span>
                </Link>
              );
            })}
            <Link
              href="/#newsletter"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-sm border border-gold-sovereign/40 bg-navy-deep px-4 py-2.5 text-sm font-medium text-gold-bright"
            >
              <Globe className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? "দ্য রাসেল সিভিলাইজেশন নিউজলেটার"
                  : "Subscribe to Civilization Dispatch"}
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
