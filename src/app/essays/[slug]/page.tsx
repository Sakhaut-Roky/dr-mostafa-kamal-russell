import React, { Suspense } from "react";
import type { Metadata } from "next";
import { essays, getEssayBySlug } from "@/data/essays";
import { DynamicEssayLoader } from "@/components/DynamicEssayLoader";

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
    return {
      title: "Essay — Dr. Mohammad Mostafa Kamal Russell",
      description:
        "Long-form bilingual essay from the intellectual archive of Dr. Engineer Advocate Mohammad Mostafa Kamal Russell.",
    };
  }
  return {
    title: essay.title,
    description: essay.excerpt,
    alternates: {
      canonical: `/essays/${essay.slug}`,
    },
    openGraph: {
      type: "article",
      title: essay.title,
      description: essay.excerpt,
      url: `/essays/${essay.slug}`,
      images: [
        {
          url: essay.coverImage,
          alt: essay.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: essay.title,
      description: essay.excerpt,
      images: [essay.coverImage],
    },
  };
}

async function EssayContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const staticEssay = getEssayBySlug(slug);
  return <DynamicEssayLoader slug={slug} initialEssay={staticEssay} />;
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
