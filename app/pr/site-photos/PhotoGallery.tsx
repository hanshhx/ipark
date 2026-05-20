"use client";

import Image from "next/image";
import { useState } from "react";
import PhotoLightbox from "@/components/PhotoLightbox";

const photos = [
  { src: "/images/site-photos/site-1.jpg", alt: "현장 사진 1" },
  { src: "/images/site-photos/site-2.jpg", alt: "현장 사진 2" },
  { src: "/images/site-photos/site-3.jpg", alt: "현장 사진 3" },
  { src: "/images/site-photos/site-4.jpg", alt: "현장 사진 4" },
  { src: "/images/site-photos/site-5.jpg", alt: "현장 사진 5" },
  { src: "/images/site-photos/site-6.jpg", alt: "현장 사진 6" },
  { src: "/images/site-photos/site-7.jpg", alt: "현장 사진 7" },
  { src: "/images/site-photos/site-8.jpg", alt: "현장 사진 8" },
  { src: "/images/site-photos/site-9.jpg", alt: "현장 사진 9" },
];

export default function PhotoGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
        {photos.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setOpenIndex(i)}
            className="card-hover group relative aspect-square overflow-hidden rounded-2xl border border-cream-200 shadow-soft hover:shadow-card bg-cream-50"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute bottom-3 right-3 bg-cream-50/95 text-navy-800 text-[11px] font-bold px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition flex items-center gap-1">
              <ZoomIcon /> 확대
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <PhotoLightbox
          images={photos}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}

function ZoomIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M21 21l-4.5-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
