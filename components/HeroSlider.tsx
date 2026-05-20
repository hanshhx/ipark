"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    src: "/images/main/hero-2.jpg",
    alt: "성남 아이파크 디어반 외관",
    objectPosition: "center 30%",
  },
  {
    src: "/images/main/hero-1.jpg",
    alt: "성남 아이파크 디어반 단지 모형",
    objectPosition: "center center",
  },
  {
    src: "/images/main/interior-large.jpg",
    alt: "넓은 호실 내부 (전면 통창)",
    objectPosition: "center center",
  },
  {
    src: "/images/main/interior.jpg",
    alt: "사무실 내부 — 산이 보이는 통창 뷰",
    objectPosition: "center center",
  },
];

export default function HeroSlider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    setIndex(((i % slides.length) + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: s.objectPosition }}
          />
        </div>
      ))}

      {/* 콘텐츠 */}
      <div className="relative z-10 w-full pt-32 pb-32">{children}</div>

      {/* 좌우 컨트롤 (PC) */}
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="이전 사진"
        className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-cream-50/15 hover:bg-cream-50/30 backdrop-blur text-cream-50 border border-cream-50/20 items-center justify-center transition"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M15 6l-6 6 6 6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="다음 사진"
        className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-cream-50/15 hover:bg-cream-50/30 backdrop-blur text-cream-50 border border-cream-50/20 items-center justify-center transition"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* 인디케이터 */}
      <div className="absolute bottom-12 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`슬라이드 ${i + 1}로 이동`}
            className={`h-1.5 rounded-full transition-all ${
              i === index
                ? "w-12 bg-cream-50"
                : "w-6 bg-cream-50/40 hover:bg-cream-50/70"
            }`}
          />
        ))}
        <span className="ml-3 text-cream-50 text-xs font-bold tabular-nums tracking-widest drop-shadow">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
