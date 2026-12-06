"use client";

/**
 * TEMPORARY FRONTEND-ONLY KEYNOTE ANNOUNCEMENT POPUP
 * --------------------------------------------------
 * Easy removal: set `ENABLE_KEYNOTE_POPUP = false`, OR delete this file and
 * remove `<KeynoteAnnouncementPopup />` from `src/app/layout.tsx`.
 * Zero backend changes required.
 */

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  X,
  Calendar,
  MapPin,
  ExternalLink,
  Award,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Mic,
} from "lucide-react";
import { useSite } from "@/context/SiteContext";

export const ENABLE_KEYNOTE_POPUP = true;

const OFFICIAL_SPEAKER_URL =
  "https://vidknoxgroup.com/gfclimate/speakers?category=Keynote+Speaker";
const DISMISS_STORAGE_KEY = "gfclimate2027-keynote-popup-dismissed-v1";
const PILL_HIDE_KEY = "gfclimate2027-keynote-pill-hidden-v1";

const KEYNOTE_HIGHLIGHTS = [
  "Green Hydrogen",
  "Hydrogen Plasma Cell",
  "REMN–H₂EM Architecture",
  "Sovereign Ammonia (NH₃)",
];

export function KeynoteAnnouncementPopup() {
  const { lang } = useSite();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pillVisible, setPillVisible] = useState(false);
  const [bioExpanded, setBioExpanded] = useState(false);

  const isHiddenRoute = pathname?.startsWith("/admin");

  useEffect(() => {
    if (!ENABLE_KEYNOTE_POPUP || isHiddenRoute) return;

    let dismissed = false;
    let pillHidden = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_STORAGE_KEY) === "1";
      pillHidden = sessionStorage.getItem(PILL_HIDE_KEY) === "1";
    } catch {
      // sessionStorage unavailable
    }

    if (dismissed) {
      const raf = window.requestAnimationFrame(() => {
        setPillVisible(!pillHidden);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [isHiddenRoute]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        try {
          sessionStorage.setItem(DISMISS_STORAGE_KEY, "1");
          if (sessionStorage.getItem(PILL_HIDE_KEY) !== "1") {
            setPillVisible(true);
          }
        } catch {
          setPillVisible(true);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!ENABLE_KEYNOTE_POPUP || isHiddenRoute) return null;

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, "1");
      if (sessionStorage.getItem(PILL_HIDE_KEY) !== "1") {
        setPillVisible(true);
      }
    } catch {
      setPillVisible(true);
    }
  };

  const handleHidePill = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPillVisible(false);
    try {
      sessionStorage.setItem(PILL_HIDE_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* Subtle Re-Open Pill (Bottom-Left) after user closes modal */}
      {!open && pillVisible && (
        <div className="fixed bottom-6 left-4 z-40 flex items-center gap-1 rounded-full border border-gold-bright/50 bg-navy-deep/95 py-1.5 pl-3.5 pr-2 text-cream shadow-xl shadow-navy-deep/35 backdrop-blur-md transition hover:border-gold-bright sm:bottom-8 sm:left-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 text-left"
          >
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
              {lang === "bn" ? "জুরিখ ২০২৭ কিনোট স্পিকার" : "Zurich 2027 · Keynote"}
            </span>
          </button>
          <button
            type="button"
            onClick={handleHidePill}
            aria-label="Hide keynote badge"
            className="ml-1 cursor-pointer rounded-full p-1 text-cream/60 transition hover:bg-white/10 hover:text-cream"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Main Prestige Keynote Spotlight Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="keynote-popup-title"
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-3 backdrop-blur-sm sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-sm border border-gold-bright/55 bg-ivory shadow-2xl shadow-black/50"
          >
            {/* Top Sovereign Gold Shimmer Bar */}
            <div className="h-1 w-full bg-gradient-to-r from-navy-deep via-gold-bright to-navy-deep" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label={lang === "bn" ? "পপ-আপ বন্ধ করুন" : "Close keynote announcement"}
              className="absolute right-3 top-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold-sovereign/40 bg-ivory/95 text-navy-deep shadow-md transition hover:border-gold-sovereign hover:bg-navy-deep hover:text-gold-bright"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid md:grid-cols-12">
              {/* Left Royal Navy Prestige Speaker Showcase */}
              <div className="navy-blueprint relative flex flex-col justify-between p-5 text-cream md:col-span-5 md:p-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{lang === "bn" ? "অফিশিয়াল কিনোট স্পিকার" : "OFFICIAL KEYNOTE SPEAKER"}</span>
                  </div>

                  {/* Official Conference Speaker Portrait */}
                  <div className="mt-4 overflow-hidden rounded-sm border border-gold-bright/50 bg-cream shadow-lg">
                    <div className="relative mx-auto aspect-[3/4] max-h-[250px] w-full sm:max-h-[270px]">
                      <Image
                        src="/images/russell/gfclimate-keynote-speaker.jpg"
                        alt="Dr. Mohammad Mostafa Kamal Russell — Official Keynote Speaker at GFCLIMATE2027 Zurich"
                        fill
                        priority
                        sizes="(max-width: 768px) 85vw, 290px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="border-t border-gold-sovereign/30 bg-navy-deep px-3 py-2 text-center">
                      <p className="font-editorial-display text-base font-semibold leading-snug text-gold-bright">
                        Dr. Mohammad Mostafa Kamal Russell
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-cream/75">
                        Power Energy International Research Centre · Bangladesh
                      </p>
                    </div>
                  </div>
                </div>

                {/* Conference Date & Zurich Venue Meta */}
                <div className="mt-4 space-y-2 rounded-sm border border-gold-bright/25 bg-navy-deep/75 p-3 text-xs">
                  <div className="flex items-center gap-2 text-cream/90">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-bright" />
                    <span className="font-medium">
                      {lang === "bn" ? "২৪–২৫ জুন, ২০২৭" : "June 24–25, 2027"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-cream/90">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-bright" />
                    <span>
                      {lang === "bn" ? "জুরিখ, সুইজারল্যান্ড" : "Zurich, Switzerland"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-cream/70">
                    <Award className="h-3.5 w-3.5 shrink-0 text-gold-bright" />
                    <span>Organized by VidKnox Group</span>
                  </div>
                </div>
              </div>

              {/* Right Editorial Conference & Keynote Speech Details */}
              <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 pr-8">
                    <span className="inline-flex items-center gap-1 rounded-sm bg-navy-deep px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                      <Sparkles className="h-3 w-3" />
                      GFCLIMATE2027
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-sovereign">
                      {lang === "bn" ? "বৈশ্বিক সম্মেলন ঘোষণা" : "GLOBAL SUMMIT SPOTLIGHT"}
                    </span>
                  </div>

                  <h2
                    id="keynote-popup-title"
                    className={`mt-3 text-xl font-semibold leading-snug text-navy-deep sm:text-2xl ${
                      lang === "bn" ? "font-editorial-bn" : "font-editorial-display"
                    }`}
                  >
                    {lang === "bn"
                      ? "২য় গ্লোবাল ফোরাম অন আর্থ সায়েন্স, ক্লাইমেট চেঞ্জ অ্যান্ড সাসটেইনেবিলিটি (জুরিখ ২০২৭)"
                      : "2nd Global Forum on Earth Science, Climate Change & Sustainability"}
                  </h2>

                  <p className="mt-1.5 text-xs italic text-navy-muted">
                    {lang === "bn"
                      ? "প্রতিপাদ্য: “নেক্সট-জেনারেশন আর্থ সায়েন্স, ক্লাইমেট ইন্টেলিজেন্স ও টেকসই পৃথিবীর উদ্ভাবন”"
                      : "Theme: “Next-Generation Earth Science, Climate Intelligence and Innovation for a Resilient Planet”"}
                  </p>

                  {/* Official Keynote Speech Title Card */}
                  <div className="mt-4 rounded-sm border-l-2 border-gold-sovereign bg-cream p-3.5 shadow-2xs">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-sovereign">
                      <Mic className="h-3.5 w-3.5" />
                      <span>
                        {lang === "bn" ? "অফিশিয়াল কিনোট বক্তব্যের শিরোনাম" : "OFFICIAL KEYNOTE ADDRESS"}
                      </span>
                    </div>
                    <p className="mt-1.5 font-editorial-body text-[13.5px] font-medium leading-relaxed text-navy-deep sm:text-sm">
                      &ldquo;Integrating Green Hydrogen, Hydrogen Plasma Cell Power Generation and
                      REMN–H₂EM Electromagnetic Architectures: A Sovereign Ammonia Framework for
                      Zero-Carbon Energy Systems&rdquo;
                    </p>
                  </div>

                  {/* Research Pillars Chips */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {KEYNOTE_HIGHLIGHTS.map((item) => (
                      <span
                        key={item}
                        className="rounded-sm border border-border-hairline bg-parchment/70 px-2.5 py-1 text-[10.5px] font-medium text-navy-royal"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Official Speaker Biography */}
                  <div className="mt-3.5 border-t border-border-hairline pt-3">
                    <button
                      type="button"
                      onClick={() => setBioExpanded((v) => !v)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-navy-royal transition hover:text-gold-sovereign"
                    >
                      <span>
                        {lang === "bn"
                          ? bioExpanded
                            ? "অফিশিয়াল স্পিকার জীবনী লুকান"
                            : "অফিশিয়াল স্পিকার জীবনী পড়ুন"
                          : bioExpanded
                          ? "Hide Official Keynote Biography"
                          : "Read Official Keynote Biography"}
                      </span>
                      {bioExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {bioExpanded && (
                      <div className="mt-2 max-h-36 space-y-2 overflow-y-auto rounded-sm border border-border-hairline bg-cream/80 p-3 text-xs leading-relaxed text-navy-slate">
                        <p>
                          Dr. Engineer Advocate Mohammad Mostafa Kamal Russell is a Zero-Carbon and
                          Hydrogen Power Energy Specialist and Founder, Managing Director &amp;
                          Principal Investigator of the Power–Energy International Research Centre
                          (Singapore &amp; UAE / Bangladesh), advancing green hydrogen, hydrogen
                          plasma cell power generation, Griffiths Rotating Electromagnetic Nozzle
                          (REMN), H₂EM propulsion concepts, and sovereign ammonia (NH₃) energy
                          systems.
                        </p>
                        <p>
                          Academic &amp; Legal Credentials: B.Sc. &amp; M.Sc. (BUET), Ph.D. &amp;
                          Postdoctoral Fellowship (NUS), Ph.D. &amp; D.Sc. (Stanford University),
                          LL.B. &amp; LL.M. in International Energy Law (UCL); former advisory
                          leadership with BP (London), Shell, Aramco, and ADNOC.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border-hairline pt-4">
                  <a
                    href={OFFICIAL_SPEAKER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-navy-deep px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright shadow-md transition hover:bg-navy-royal hover:shadow-lg sm:flex-none"
                  >
                    <span>
                      {lang === "bn"
                        ? "অফিশিয়াল স্পিকার পেজ দেখুন"
                        : "View Official Keynote Profile"}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-border-strong bg-cream px-4 py-2.5 text-xs font-medium text-navy-slate transition hover:border-navy-deep hover:text-navy-deep"
                  >
                    {lang === "bn" ? "ওয়েবসাইটে প্রবেশ করুন" : "Continue to Website"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
