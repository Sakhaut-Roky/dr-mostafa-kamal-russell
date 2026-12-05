"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Upload, Image as ImageIcon } from "lucide-react";
import { HAS_PYTHON_BACKEND, uploadImageToBackend } from "@/lib/backendApi";
import { useSite } from "@/context/SiteContext";

export const CURATED_MEDIA_GALLERY = [
  { label: "Official Executive Portrait", path: "/images/russell/hero-portrait.jpg" },
  { label: "Portrait Logo Headshot", path: "/images/russell/logo-portrait.jpg" },
  { label: "Author Warm Portrait", path: "/images/russell/author-portrait.jpg" },
  { label: "Green Hydrogen Division", path: "/images/russell/green-hydrogen.jpg" },
  { label: "Pink Hydrogen & Nuclear Synergy", path: "/images/russell/pink-hydrogen.jpg" },
  { label: "200 MW Green H₂ Plant (Rupsha)", path: "/images/russell/green-hydrogen-plant-200mw.jpg" },
  { label: "Global H₂ Hydrogen Summit", path: "/images/russell/global-hydrogen-summit.jpg" },
  { label: "Hydrogen & Fusion Horizon", path: "/images/russell/hydrogen-fusion.jpg" },
  { label: "Urban Hydrogen Smart Cities", path: "/images/russell/urban-hydrogen-cities.jpg" },
  { label: "Nanomaterials & Catalysts", path: "/images/russell/nanomaterials-metallurgy.jpg" },
  { label: "Industrial CAD Blueprint", path: "/images/russell/hydrogen-plant-blueprint.jpg" },
  { label: "International Energy Law", path: "/images/russell/executive-law.jpg" },
  { label: "Bangladesh Sovereign Policy", path: "/images/russell/bangladesh-sovereign.jpg" },
  { label: "Sufism & Sacred Silence", path: "/images/russell/essay-sufism-silence.jpg" },
  { label: "Loneliness vs. Solitude", path: "/images/russell/essay-solitude.jpg" },
  { label: "Keynote Library Address", path: "/images/russell/speaking-library.jpg" },
];

export function CmsImagePicker({
  label,
  value,
  onChange,
  aspectClass = "aspect-[16/10]",
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  aspectClass?: string;
}) {
  const { showToast } = useSite();
  const [openGallery, setOpenGallery] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (HAS_PYTHON_BACKEND) {
      setUploading(true);
      try {
        const url = await uploadImageToBackend(file);
        onChange(url);
        showToast("Image uploaded to VPS storage");
      } catch (err) {
        showToast(err instanceof Error ? err.message : "Upload failed");
      } finally {
        setUploading(false);
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxW = 1200;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          onChange(canvas.toDataURL("image/jpeg", 0.84));
          showToast("Image updated");
        }
      };
      if (typeof reader.result === "string") img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="block text-xs font-semibold text-navy-deep">{label}</label>
      <div className={`relative mt-1.5 w-full overflow-hidden rounded-sm border border-gold-sovereign/40 bg-navy-deep ${aspectClass}`}>
        <Image
          src={value || "/images/russell/hero-portrait.jpg"}
          alt={label}
          fill
          unoptimized={value.startsWith("data:") || value.startsWith("http")}
          className="object-cover object-top"
        />
      </div>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-navy-deep px-3 py-1.5 text-[11px] font-medium text-cream hover:bg-navy-royal disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5 text-gold-bright" />
          <span>{uploading ? "Uploading..." : "Upload"}</span>
        </button>
        <button
          type="button"
          onClick={() => setOpenGallery((v) => !v)}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-border-strong bg-cream px-3 py-1.5 text-[11px] font-medium text-navy-deep hover:border-gold-sovereign"
        >
          <ImageIcon className="h-3.5 w-3.5 text-gold-sovereign" />
          <span>Gallery</span>
        </button>
      </div>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />

      {openGallery && (
        <div className="mt-2 grid max-h-48 grid-cols-4 gap-1.5 overflow-y-auto rounded-sm border border-border-hairline bg-cream p-2">
          {CURATED_MEDIA_GALLERY.map((m) => (
            <button
              key={m.path}
              type="button"
              title={m.label}
              onClick={() => {
                onChange(m.path);
                setOpenGallery(false);
              }}
              className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-sm border ${
                value === m.path ? "border-2 border-gold-sovereign" : "border-border-hairline"
              }`}
            >
              <Image src={m.path} alt={m.label} width={80} height={60} className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
