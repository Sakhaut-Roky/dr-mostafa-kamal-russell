import type { Metadata } from "next";
import { AdminStudio } from "@/components/AdminStudio";

export const metadata: Metadata = {
  title: "Editorial Publishing Studio — Admin Panel | Dr. Mohammad Mostafa Kamal Russell",
  description:
    "User-friendly bilingual publishing studio to create, edit, and manage essays, cover photos, and drafts.",
};

export default function AdminPage() {
  return <AdminStudio />;
}
