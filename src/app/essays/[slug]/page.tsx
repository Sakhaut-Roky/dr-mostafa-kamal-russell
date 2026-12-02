import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { essays, getEssayBySlug } from "@/data/essays";
import { EssayReader } from "@/components/EssayReader";

export function generateStaticParams() {
  return essays.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) {
    return { title: "Essay Not Found" };
  }
  return {
    title: `${essay.title} — Dr. Mohammad Mostafa Kamal Russell`,
    description: essay.excerpt,
  };
}

async function EssayContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) {
    notFound();
  }
  return <EssayReader essay={essay} />;
}

export default function EssayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-5 py-20 text-center font-editorial-display text-2xl text-navy-muted">
          Loading essay...
        </div>
      }
    >
      <EssayContent params={params} />
    </Suspense>
  );
}
