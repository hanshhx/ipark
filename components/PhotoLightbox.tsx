"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

type Props = {
  images: { src: string; alt?: string }[];
  startIndex: number;
  onClose: () => void;
};

const MIN_SCALE = 1;
const MAX_SCALE = 5;

export default function PhotoLightbox({ images, startIndex, onClose }: Props) {
  const [index, setIndex] = useState(startIndex);
  const [scale, setScale] = useState(1);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);
  const dragRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
  const touchRef = useRef<{ startX: number; startY: number; startTime: number } | null>(null);
  const pinchRef = useRef<{ d0: number; s0: number } | null>(null);

  const reset = useCallback(() => {
    setScale(1);
    setTx(0);
    setTy(0);
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % images.length);
    reset();
  }, [images.length, reset]);
  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length);
    reset();
  }, [images.length, reset]);

  // ESC, ←→, +-
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "+" || e.key === "=") setScale((s) => Math.min(MAX_SCALE, s + 0.5));
      else if (e.key === "-") {
        setScale((s) => {
          const ns = Math.max(MIN_SCALE, s - 0.5);
          if (ns === 1) {
            setTx(0);
            setTy(0);
          }
          return ns;
        });
      } else if (e.key === "0") reset();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [next, prev, onClose, reset]);

  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.002;
    setScale((s) => {
      const ns = Math.min(MAX_SCALE, Math.max(MIN_SCALE, s + delta));
      if (ns === 1) {
        setTx(0);
        setTy(0);
      }
      return ns;
    });
  };

  const onMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    dragRef.current = { x: e.clientX, y: e.clientY, tx, ty };
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragRef.current) return;
    setTx(dragRef.current.tx + (e.clientX - dragRef.current.x));
    setTy(dragRef.current.ty + (e.clientY - dragRef.current.y));
  };
  const onMouseUp = () => (dragRef.current = null);

  const onDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (scale > 1) {
      reset();
    } else {
      setScale(2.5);
    }
  };

  // 터치 — 핀치 줌 + 스와이프
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchRef.current = { d0: Math.hypot(dx, dy), s0: scale };
    } else if (e.touches.length === 1) {
      touchRef.current = {
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        startTime: Date.now(),
      };
      if (scale > 1) {
        dragRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, tx, ty };
      }
    }
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const d = Math.hypot(dx, dy);
      const ns = Math.min(MAX_SCALE, Math.max(MIN_SCALE, pinchRef.current.s0 * (d / pinchRef.current.d0)));
      setScale(ns);
      if (ns === 1) {
        setTx(0);
        setTy(0);
      }
    } else if (e.touches.length === 1 && dragRef.current && scale > 1) {
      setTx(dragRef.current.tx + (e.touches[0].clientX - dragRef.current.x));
      setTy(dragRef.current.ty + (e.touches[0].clientY - dragRef.current.y));
    }
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    pinchRef.current = null;
    dragRef.current = null;
    if (touchRef.current && scale === 1) {
      const dx = (e.changedTouches[0]?.clientX ?? 0) - touchRef.current.startX;
      const dy = (e.changedTouches[0]?.clientY ?? 0) - touchRef.current.startY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next();
        else prev();
      }
    }
    touchRef.current = null;
  };

  const current = images[index];

  return (
    <div
      className="fixed inset-0 z-[100] bg-navy-900/95 backdrop-blur-sm flex items-center justify-center select-none"
      role="dialog"
      aria-modal="true"
    >
      {/* 상단 바 */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 text-cream-100">
        <div className="text-sm font-semibold tracking-wider">
          {index + 1} / {images.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setScale((s) => Math.max(MIN_SCALE, s - 0.5))}
            disabled={scale <= 1}
            aria-label="축소"
            className="w-10 h-10 rounded-full bg-cream-50/10 hover:bg-cream-50/20 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-cream-50 transition"
          >
            −
          </button>
          <span className="text-xs tabular-nums w-14 text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() => setScale((s) => Math.min(MAX_SCALE, s + 0.5))}
            disabled={scale >= MAX_SCALE}
            aria-label="확대"
            className="w-10 h-10 rounded-full bg-cream-50/10 hover:bg-cream-50/20 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-cream-50 transition"
          >
            +
          </button>
          <button
            onClick={reset}
            aria-label="리셋"
            className="px-3 h-10 rounded-full bg-cream-50/10 hover:bg-cream-50/20 text-xs font-bold text-cream-50 transition"
          >
            리셋
          </button>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="w-10 h-10 rounded-full bg-cream-50/10 hover:bg-cream-50/20 text-cream-50 transition flex items-center justify-center text-2xl"
          >
            ×
          </button>
        </div>
      </div>

      {/* 이전/다음 */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="이전"
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-cream-50/10 hover:bg-cream-50/20 text-cream-50 flex items-center justify-center transition"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={next}
            aria-label="다음"
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-cream-50/10 hover:bg-cream-50/20 text-cream-50 flex items-center justify-center transition"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      )}

      {/* 이미지 */}
      <div
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
        onWheel={onWheel}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onDoubleClick={onDoubleClick}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={(e) => {
          if (e.target === e.currentTarget && scale === 1) onClose();
        }}
      >
        <div
          className="lightbox-img relative w-full h-full max-w-6xl max-h-[80vh] mx-auto"
          style={{
            transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
            cursor: scale > 1 ? "grab" : "zoom-in",
            transition: dragRef.current ? "none" : "transform 0.2s ease-out",
          }}
        >
          <Image
            src={current.src}
            alt={current.alt ?? ""}
            fill
            sizes="100vw"
            priority
            className="object-contain pointer-events-none"
            draggable={false}
          />
        </div>
      </div>

      {/* 썸네일 (옵션) */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 bg-cream-50/10 backdrop-blur p-2 rounded-full max-w-[90vw] overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => {
                setIndex(i);
                reset();
              }}
              className={`relative w-10 h-10 rounded-full overflow-hidden flex-none border-2 transition ${
                i === index ? "border-bronze-300 scale-110" : "border-transparent opacity-60"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="40px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* 도움말 (데스크톱) */}
      <div className="absolute bottom-4 left-4 z-10 text-cream-200 text-[11px] leading-tight space-y-0.5 hidden md:block">
        <div>← → 이동 · ESC 닫기</div>
        <div>휠 / +/- 줌 · 더블클릭 토글 · 드래그로 이동</div>
      </div>
    </div>
  );
}
