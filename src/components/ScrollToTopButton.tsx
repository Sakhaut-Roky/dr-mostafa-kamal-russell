"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSite } from "@/context/SiteContext";

export function ScrollToTopButton() {
  const { lang } = useSite();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;

      setVisible(scrollTop > 360);
      setProgress(pct);
    };
    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={lang === "bn" ? "উপরে ফিরে যান" : "Scroll back to top"}
      title={lang === "bn" ? "উপরে ফিরে যান" : "Back to top"}
      className={`group fixed bottom-6 right-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-navy-deep text-gold-bright shadow-xl shadow-navy-deep/30 ring-1 ring-gold-bright/35 transition-all duration-300 hover:-translate-y-1 hover:bg-navy-royal hover:ring-gold-bright sm:bottom-8 sm:right-8 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Live Circular Gold Scroll-Progress Ring */}
      <svg
        viewBox="0 0 48 48"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="rgba(221, 184, 102, 0.18)"
          strokeWidth="2"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#DDB866"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-150"
        />
      </svg>

      <ArrowUp className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
