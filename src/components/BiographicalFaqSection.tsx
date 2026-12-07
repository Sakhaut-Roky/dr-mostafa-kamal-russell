"use client";

import React, { useState } from "react";
import { ChevronDown, BookOpenCheck, ShieldCheck } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { HOMEPAGE_FAQ_ITEMS } from "@/lib/seoSchema";

export function BiographicalFaqSection() {
  const { lang } = useSite();
  const [openId, setOpenId] = useState<string | null>(HOMEPAGE_FAQ_ITEMS[0].id);

  return (
    <section
      id="biographical-dossier"
      aria-labelledby="faq-dossier-heading"
      className="border-b border-border-hairline bg-ivory py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-hairline pb-6">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "অফিশিয়াল জীবনী ও তথ্যকোষ"
                  : "VERIFIED BIOGRAPHICAL DOSSIER · REFERENCE FAQ"}
              </span>
            </p>
            <h2
              id="faq-dossier-heading"
              className={`mt-2 text-2xl font-semibold text-navy-deep sm:text-4xl ${
                lang === "bn" ? "font-editorial-bn" : "font-editorial-display"
              }`}
            >
              {lang === "bn"
                ? "ড. প্রকৌশলী অ্যাডভোকেট মোহাম্মদ মোস্তফা কামাল রাসেল সম্পর্কে সংক্ষিপ্ত পরিচিতি"
                : "About Dr. Engineer Advocate Mohammad Mostafa Kamal Russell"}
            </h2>
          </div>

          <a
            href="/llms.txt"
            className="inline-flex items-center gap-1.5 rounded-sm border border-border-strong bg-cream px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-navy-slate transition hover:border-gold-sovereign hover:text-navy-deep"
          >
            <BookOpenCheck className="h-3.5 w-3.5 text-gold-sovereign" />
            <span>Citation &amp; AI Profile (llms.txt)</span>
          </a>
        </div>

        <div className="mt-8 divide-y divide-border-hairline rounded-sm border border-border-hairline bg-cream/65">
          {HOMEPAGE_FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <h3
                    className={`text-base font-semibold text-navy-deep sm:text-lg ${
                      lang === "bn" ? "font-editorial-bn" : "font-editorial-display"
                    }`}
                  >
                    {lang === "bn" ? item.questionBn : item.question}
                  </h3>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold-sovereign transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p
                    className={`text-sm leading-relaxed text-navy-slate ${
                      lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-[15.5px]"
                    }`}
                  >
                    {lang === "bn" ? item.answerBn : item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
