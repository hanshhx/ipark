"use client";

import Image from "next/image";
import { useState } from "react";
import PhotoLightbox from "./PhotoLightbox";

type Props = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  caption?: string;
  /** 첫 화면에 보이는 이미지면 true (LCP 최적화) */
  priority?: boolean;
  /** 반응형 사이즈 hint (next/image 최적화용) */
  sizes?: string;
};

export default function ZoomableImage({
  src,
  alt,
  width = 1600,
  height = 1100,
  className = "",
  caption,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`group relative block w-full overflow-hidden rounded-2xl border border-cream-200 shadow-soft hover:shadow-card transition-shadow bg-cream-50 ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="w-full h-auto"
          placeholder="empty"
        />
        <span className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/15 transition-colors" />
        <span className="absolute top-3 right-3 bg-cream-50/95 text-navy-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-soft opacity-0 group-hover:opacity-100 transition flex items-center gap-1.5">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M11 8v6M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M21 21l-4.5-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          클릭해서 확대
        </span>
      </button>
      {caption && (
        <p className="mt-2 text-xs text-navy-500 text-center">{caption}</p>
      )}
      {open && (
        <PhotoLightbox
          images={[{ src, alt }]}
          startIndex={0}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
