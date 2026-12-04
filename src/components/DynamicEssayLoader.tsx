"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Essay } from "@/data/essays";
import { useEssays } from "@/context/EssaysContext";
import { EssayReader } from "@/components/EssayReader";

export function DynamicEssayLoader({
  slug,
  initialEssay,
}: {
  slug: string;
  initialEssay?: Essay;
}) {
  const { getBySlug } = useEssays();
  const resolved = getBySlug(slug) ?? initialEssay;

  if (!resolved) {
    return (
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-xl px-5 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-gold-sovereign">
            ARCHIVE ENTRY NOT FOUND
          </p>
          <h1 className="mt-3 font-editorial-display text-4xl font-semibold text-navy-deep">
            This essay could not be located
          </h1>
          <p className="mt-3 font-editorial-body text-base text-navy-slate">
            It may have been unpublished, moved, or saved as a local draft on another device.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/essays"
              className="inline-flex items-center gap-2 rounded-sm bg-navy-deep px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream hover:bg-navy-royal"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-gold-bright" />
              <span>Browse All Essays</span>
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-deep hover:border-gold-sovereign"
            >
              <span>Open Admin Studio</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <EssayReader essay={resolved} />;
}
