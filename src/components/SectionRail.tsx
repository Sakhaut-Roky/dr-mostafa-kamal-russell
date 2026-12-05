"use client";

import React, { useEffect, useState } from "react";
import { useSite } from "@/context/SiteContext";

const CHAPTERS = [
  { id: "hero", num: "01", label: "Identity", labelBn: "পরিচয়" },
  { id: "research", num: "02", label: "Research", labelBn: "গবেষণা" },
  { id: "essays", num: "03", label: "Essays", labelBn: "প্রবন্ধ" },
  { id: "books", num: "04", label: "Books", labelBn: "গ্রন্থ" },
  { id: "engagement", num: "05", label: "Global", labelBn: "সম্মেলন" },
  { id: "reading-list", num: "06", label: "Library", labelBn: "পাঠতালিকা" },
  { id: "newsletter", num: "07", label: "Dispatch", labelBn: "নিউজলেটার" },
];

export function SectionRail() {
  const { lang } = useSite();
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      const scrollY = window.scrollY + 260;
      let current = "hero";
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= scrollY) {
          current = ch.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };
    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <aside
      aria-label="Chapter quick navigation"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 2xl:flex flex-col items-end gap-2"
    >
      <div className="rounded-sm border border-border-hairline/90 bg-ivory/90 px-2.5 py-3 shadow-lg backdrop-blur-md">
        <div className="flex flex-col gap-1.5">
          {CHAPTERS.map((ch) => {
            const active = activeId === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className={`group flex items-center justify-end gap-2 rounded-sm px-2 py-1 text-[10px] font-medium transition ${
                  active
                    ? "bg-navy-deep text-gold-bright"
                    : "text-navy-muted hover:bg-parchment hover:text-navy-deep"
                }`}
              >
                <span className={lang === "bn" ? "font-editorial-bn text-[11px]" : "tracking-wider uppercase"}>
                  {lang === "bn" ? ch.labelBn : ch.label}
                </span>
                <span className="font-mono text-[9px] opacity-75">{ch.num}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full transition ${
                    active ? "bg-gold-bright scale-125" : "bg-border-strong group-hover:bg-gold-sovereign"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
