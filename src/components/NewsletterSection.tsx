"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, CheckCircle2, Eye, X, Shield } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { API_BASE, HAS_PYTHON_BACKEND } from "@/lib/backendApi";

export function NewsletterSection() {
  const { lang, showToast } = useSite();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [edition, setEdition] = useState<"en" | "bn" | "both">("both");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sampleOpen, setSampleOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes("@")) {
      setError(
        lang === "bn"
          ? "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।"
          : "Please enter a valid email address."
      );
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = HAS_PYTHON_BACKEND ? `${API_BASE}/api/newsletter` : "/api/newsletter";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), edition }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || data.error || "Unable to complete subscription.");
      } else {
        setSubscribed(true);
        showToast(
          lang === "bn"
            ? "দ্য রাসেল সিভিলাইজেশন নিউজলেটারে স্বাগতম!"
            : "Subscribed to The Russell Civilization Dispatch."
        );
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="navy-blueprint relative overflow-hidden py-20 text-cream sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative rounded-sm border border-gold-bright/45 bg-navy-deep/90 p-8 shadow-2xl sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute inset-3 border border-gold-bright/20" />
          <div className="pointer-events-none absolute inset-4 border border-gold-bright/10" />

          {/* Top Centered Portrait Seal */}
          <div className="relative z-10 -mt-14 mb-6 flex justify-center sm:-mt-16">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-gold-bright bg-navy-deep shadow-xl ring-4 ring-navy-deep">
              <Image
                src="/images/russell/author-portrait.jpg"
                alt="Dr. Engineer Advocate Mohammad Mostafa Kamal Russell"
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            {/* Editorial Pitch */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-bright">
                {lang === "bn"
                  ? "০৭ · দ্য রাসেল সিভিলাইজেশন নিউজলেটার"
                  : "07 · THE RUSSELL CIVILIZATION NEWSLETTER"}
              </p>
              <h2
                className={`mt-3 text-3xl font-semibold leading-tight text-cream sm:text-4xl lg:text-[2.6rem] ${
                  lang === "bn" ? "font-editorial-bn text-2xl sm:text-4xl" : "font-editorial-display"
                }`}
              >
                {lang === "bn"
                  ? "সরাসরি আপনার ইনবক্সে—কোনো অ্যালগরিদম ছাড়াই গভীর বিশ্লেষণধর্মী চিঠি"
                  : "Direct Global Dispatch: One Deep Letter Every Fortnight"}
              </h2>
              <p
                className={`mt-4 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base ${
                  lang === "bn" ? "font-editorial-bn" : "font-editorial-body text-lg"
                }`}
              >
                {lang === "bn"
                  ? "সোশ্যাল মিডিয়ার অ্যালগরিদম বা কোলাহলের ওপর নির্ভর না করে প্রতি দুই সপ্তাহ বা মাসে একটি করে দীর্ঘ, গবেষণালব্ধ প্রবন্ধ—জ্বালানি বিজ্ঞান, আন্তর্জাতিক আইন, দর্শন ও সাহিত্য নিয়ে।"
                  : "No algorithms, no clickbait, no sponsors. Twice a month, receive a single unhurried analytical letter covering post-fossil civilization, energy jurisprudence, philosophy, and curated books."}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-cream/70">
                <button
                  type="button"
                  onClick={() => setSampleOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-gold-bright/45 bg-gold-bright/12 px-4 py-2 font-medium text-gold-bright transition hover:bg-gold-bright/22"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>
                    {lang === "bn" ? "নমুনা চিঠি পড়ুন (Issue #42)" : "Read Sample Issue (#42)"}
                  </span>
                </button>
                <span className="inline-flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-gold-bright" />
                  {lang === "bn" ? "যেকোনো সময় আনসাবস্ক্রাইবযোগ্য" : "Private list · Unsubscribe anytime"}
                </span>
              </div>
            </div>

            {/* Subscription Form */}
            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="rounded-sm border border-gold-bright/40 bg-navy-royal/75 p-7 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-gold-bright" />
                  <h3 className="mt-3 font-editorial-display text-2xl font-semibold text-cream">
                    {lang === "bn" ? "স্বাগতম, সুধী পাঠক" : "Welcome to the Dispatch"}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-cream/75">
                    {lang === "bn"
                      ? `${email} ঠিকানায় আপনার সাবস্ক্রিপশন নিশ্চিত হয়েছে। পরবর্তী চিঠি সরাসরি আপনার ইনবক্সে পৌঁছাবে।`
                      : `Your email (${email}) is registered for the ${
                          edition === "both"
                            ? "Bilingual (EN + বাংলা)"
                            : edition === "bn"
                            ? "Standard Bengali"
                            : "English"
                        } edition.`}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-sm border border-gold-bright/25 bg-navy-royal/65 p-6 shadow-inner"
                >
                  <div>
                    <label
                      htmlFor="dispatch-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/75"
                    >
                      {lang === "bn" ? "আপনার নাম (ঐচ্ছিক)" : "Full Name (Optional)"}
                    </label>
                    <input
                      id="dispatch-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === "bn" ? "যেমন: ড. তানভীর আহমেদ" : "e.g., Prof. Elena Rostova"}
                      className="mt-1.5 w-full rounded-sm border border-cream/20 bg-navy-deep px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/35 focus:border-gold-bright focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dispatch-email"
                      className="block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/75"
                    >
                      {lang === "bn" ? "ইমেইল ঠিকানা *" : "Email Address *"}
                    </label>
                    <input
                      id="dispatch-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="reader@institution.edu"
                      className="mt-1.5 w-full rounded-sm border border-cream/20 bg-navy-deep px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/35 focus:border-gold-bright focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/75">
                      {lang === "bn" ? "ভাষা সংস্করণ নির্বাচন" : "Preferred Edition"}
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: "en", label: "English" },
                          { id: "bn", label: "বাংলা" },
                          { id: "both", label: "Bilingual" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setEdition(opt.id)}
                          className={`cursor-pointer rounded-sm border py-2 text-xs font-medium transition ${
                            edition === opt.id
                              ? "border-gold-bright bg-gold-bright text-navy-deep"
                              : "border-cream/20 bg-navy-deep/70 text-cream/75 hover:border-gold-bright/50"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && <p className="text-xs text-amber-300">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#D5AF5C] via-[#E5C478] to-[#CFA54F] px-5 py-3 text-sm font-semibold text-navy-deep shadow-md transition hover:brightness-105 disabled:opacity-60"
                  >
                    <Mail className="h-4 w-4" />
                    <span className={lang === "bn" ? "font-editorial-bn" : ""}>
                      {submitting
                        ? "Joining..."
                        : lang === "bn"
                        ? "নিউজলেটারে যুক্ত হোন"
                        : "Join the Global Dispatch"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sample Issue Modal */}
      {sampleOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-xs"
          onClick={() => setSampleOpen(false)}
        >
          <div
            className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-gold-sovereign/50 bg-[#FFFBF2] p-7 text-navy-deep shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-hairline pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-sovereign">
                  THE RUSSELL CIVILIZATION DISPATCH · ISSUE #42
                </p>
                <h3 className="mt-1 font-editorial-display text-2xl font-semibold text-navy-deep sm:text-3xl">
                  Why the Next Half-Century Belongs to Clean Energy Lawmakers
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSampleOpen(false)}
                aria-label="Close sample letter"
                className="rounded-sm border border-border-hairline p-1.5 text-navy-muted hover:text-navy-deep"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 space-y-4 font-editorial-body text-base leading-relaxed text-navy-slate">
              <p className="italic text-navy-muted">Dear Reader,</p>
              <p>
                Every fortnight I write to you from the intersection of three worlds that rarely
                speak the same language: the thermodynamic laboratory, the international treaty
                chamber, and the quiet library of philosophy and literature.
              </p>
              <p>
                Last month in Beijing and Geneva, I noticed the same quiet realization surfacing
                among engineers and jurists alike: we already possess enough solar, electrochemical,
                and metallurgical science to build a dignified zero-carbon civilization. What we
                lack is equitable jurisprudence and institutional courage.
              </p>
              <p>
                In this issue, I unpack three model clauses that can save emerging economies
                billions in fossil lock-in, followed by a reflection on Ibn Khaldun&apos;s warning on
                fiscal justice and two books I revisited this winter.
              </p>
              <p className="pt-2 font-medium text-navy-deep">
                With warmth and clarity,
                <br />
                Dr. Engineer Advocate Mohammad Mostafa Kamal Russell
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
