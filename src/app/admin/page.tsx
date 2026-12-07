import type { Metadata } from "next";
import { AdminStudio } from "@/components/AdminStudio";

export const metadata: Metadata = {
  title: "Editorial Publishing Studio — Admin",
  description: "Private full-site CMS and editorial publishing studio.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminPage() {
  return <AdminStudio />;
}
