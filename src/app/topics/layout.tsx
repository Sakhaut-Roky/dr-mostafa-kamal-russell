import type { Metadata } from "next";
import { buildBreadcrumbSchema } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Alphabetical Topic Index — 60+ Subjects",
  description:
    "Browse 60+ indexed subjects across Green Hydrogen, Pink Hydrogen, International Energy Law, Metallurgy, Carbon Economics, Philosophy, Sufism, and Literature by Dr. Mohammad Mostafa Kamal Russell.",
  alternates: { canonical: "/topics" },
  openGraph: {
    title: "Alphabetical Topic Index | Dr. Mohammad Mostafa Kamal Russell",
    description:
      "Visual subject index linking essays, research frameworks, policy whitepapers, books, and keynotes.",
    url: "/topics",
    images: [{ url: "/images/russell/banner-identity.jpg", alt: "Alphabetical Topic Index" }],
  },
};

const BREADCRUMBS = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Topic Index", path: "/topics" },
]);

export default function TopicsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS) }}
      />
      {children}
    </>
  );
}
