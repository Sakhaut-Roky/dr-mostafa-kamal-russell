"use client";

import dynamic from "next/dynamic";
import { useSite } from "@/context/SiteContext";

const SearchModalDialog = dynamic(() => import("@/components/SearchModalDialog"), {
  ssr: false,
});

export function SearchModal() {
  const { searchOpen } = useSite();
  if (!searchOpen) return null;
  return <SearchModalDialog />;
}
