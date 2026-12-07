"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { useCms } from "@/context/CmsContext";

export function SiteFooter() {
  const { lang, setLang, setSearchOpen } = useSite();
  const { siteProfile } = useCms();

  return (
    <footer className="border-t border-gold-sovereign/30 bg-navy-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-gold-bright/70 bg-navy-royal shadow-md ring-1 ring-gold-bright/25">
                <Image
                  src={siteProfile.logoImage}
                  alt={siteProfile.brandShortEn}
                  width={48}
                  height={48}
                  unoptimized={
                    siteProfile.logoImage.startsWith("data:") ||
                    siteProfile.logoImage.startsWith("http")
                  }
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="font-editorial-display text-2xl font-semibold tracking-tight text-cream">
                  {siteProfile.fullNamePrefixEn} {siteProfile.fullNameMainEn}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-gold-bright/90">
                  {lang === "bn" ? siteProfile.credentialBn : siteProfile.credentialEn}
                </p>
              </div>
            </div>

            <p
              className={`mt-6 max-w-md text-sm leading-relaxed text-cream/75 ${
                lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-base"
              }`}
            >
              {lang === "bn" ? siteProfile.footerBioBn : siteProfile.footerBioEn}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-cream/65">
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-cream/15 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
                Zero Ads · Zero Pop-ups
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-cream/15 px-2.5 py-1">
                Bilingual Archive (EN / বাংলা)
              </span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                {lang === "bn" ? "মূল সংকলন" : "Core Works"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                <li>
                  <Link href="/essays" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "দীর্ঘ ও কালজয়ী প্রবন্ধ" : "Evergreen Essays"}
                  </Link>
                </li>
                <li>
                  <Link href="/research" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "ফ্ল্যাগশিপ রিসার্চ" : "Flagship Research"}
                  </Link>
                </li>
                <li>
                  <Link href="/research#whitepapers" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "পিডিএফ নীতিপত্র" : "Policy Whitepapers"}
                  </Link>
                </li>
                <li>
                  <Link href="/books" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "বুকস অ্যান্ড মনোগ্রাফস" : "Books & Monographs"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                {lang === "bn" ? "বৈশ্বিক ও পাঠ" : "Global & Curated"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                <li>
                  <Link href="/engagement" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "সম্মেলন ও বক্তৃতা" : "Keynotes & Forums"}
                  </Link>
                </li>
                <li>
                  <Link href="/engagement#advisory" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "পরামর্শ ও প্রকল্প" : "Advisory Portfolio"}
                  </Link>
                </li>
                <li>
                  <Link href="/reading-list" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "দ্য পলিমাথ রিডিং লিস্ট" : "Polymath Reading List"}
                  </Link>
                </li>
                <li>
                  <Link href="/topics" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "বিষয়ভিত্তিক ইনডেক্স" : "Complete Topic Index"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-bright">
                {lang === "bn" ? "সরাসরি সংযোগ" : "Reader Tools"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                <li>
                  <Link href="/#newsletter" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "সিভিলাইজেশন নিউজলেটার" : "Civilization Dispatch"}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    className="transition hover:text-gold-bright"
                  >
                    {lang === "bn" ? "আর্কাইভ অনুসন্ধান (⌘K)" : "Instant Search (⌘K)"}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLang(lang === "en" ? "bn" : "en")}
                    className="transition hover:text-gold-bright"
                  >
                    {lang === "en" ? "প্রমিত বাংলা সংস্করণ দেখুন" : "Switch to English Edition"}
                  </button>
                </li>
                <li>
                  <Link href="/about" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "অফিশিয়াল জীবনী" : "About & Biography"}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "যোগাযোগ ও আমন্ত্রণ" : "Contact & Inquiries"}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="transition hover:text-gold-bright">
                    {lang === "bn" ? "প্রাইভেসি পলিসি" : "Privacy Policy"}
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="text-gold-bright/90 transition hover:text-cream">
                    {lang === "bn" ? "অ্যাডমিন স্টুডিও (পোস্ট লিখুন)" : "Editorial Admin Studio →"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-7 text-xs text-cream/55 sm:flex-row sm:items-center">
          <p>{siteProfile.copyrightText}</p>
          <p className="font-editorial-body italic text-cream/65">
            Set in Cormorant Garamond, Newsreader &amp; Noto Serif Bengali — crafted for unhurried thought.
          </p>
        </div>
      </div>

      {/* Bottom Centered Brand Promotion Strip */}
      <div className="border-t border-gold-bright/25 bg-[#050E1B] px-5 py-6 text-center">
        <a
          href="https://www.devsolutionsbd.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Powered by DEV SOLUTIONS BD — Visit website"
          className="dev-promo-badge group inline-flex items-center justify-center gap-3 rounded-sm border bg-gradient-to-r from-[#0A1A32] via-[#112747] to-[#0A1A32] px-6 py-2.5 transition-transform duration-300 hover:scale-[1.04]"
        >
          <span className="h-2 w-2 rounded-full bg-gold-bright animate-pulse-pin" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-cream/75">
            Powered by
          </span>
          <strong className="dev-promo-text text-sm font-extrabold uppercase tracking-[0.24em] sm:text-base">
            DEV SOLUTIONS BD
          </strong>
          <ArrowUpRight className="h-4 w-4 text-gold-bright transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="h-2 w-2 rounded-full bg-gold-bright animate-pulse-pin" />
        </a>
      </div>
    </footer>
  );
}
