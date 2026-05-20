"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { floors, type Floor } from "@/lib/floors";
import { SITE } from "@/lib/site-config";
import PhotoLightbox from "@/components/PhotoLightbox";

const PYE = 3.3058; // 1평 = 3.3058㎡

export default function FloorClient() {
  const [activeKey, setActiveKey] = useState<string>(floors[1].key); // 6층을 기본으로
  const [zoomOpen, setZoomOpen] = useState(false);
  const active: Floor = floors.find((f) => f.key === activeKey) ?? floors[0];

  const allImages = useMemo(
    () => floors.map((f) => ({ src: f.image, alt: f.label })),
    [],
  );
  const startIndex = floors.findIndex((f) => f.key === activeKey);

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-6">
      {/* 층 선택 */}
      <aside className="bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-2 self-start lg:sticky lg:top-[140px] max-h-[calc(100vh-10rem)] overflow-y-auto">
        <div className="px-3 py-3 text-[11px] tracking-[0.2em] text-bronze-500 font-bold uppercase border-b border-cream-200">
          층 선택
        </div>
        <ul className="mt-1 space-y-1">
          {floors.map((f) => {
            const isActive = f.key === activeKey;
            return (
              <li key={f.key}>
                <button
                  onClick={() => setActiveKey(f.key)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition ${
                    isActive
                      ? "bg-navy-700 text-cream-50 font-bold shadow-soft"
                      : "text-navy-800 hover:bg-cream-100"
                  }`}
                >
                  {f.label}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* 본문 */}
      <section className="space-y-6">
        <div className="bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-6 md:p-8">
          <div className="text-[11px] tracking-[0.2em] text-bronze-500 font-bold uppercase">
            {active.type}
          </div>
          <h2 className="mt-1 text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">
            {active.label}
          </h2>
          <p className="mt-2 text-navy-600">{active.description}</p>

          <button
            onClick={() => setZoomOpen(true)}
            className="card-hover mt-6 group relative w-full overflow-hidden rounded-2xl border border-cream-200 bg-cream-50 hover:shadow-card transition"
          >
            <Image
              src={active.image}
              alt={active.label}
              width={1600}
              height={1200}
              className="w-full h-auto"
            />
            <span className="absolute top-3 right-3 bg-cream-50/95 text-navy-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-soft flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition">
              <ZoomIcon /> 클릭해서 확대
            </span>
          </button>
        </div>

        {/* 호실 표 */}
        <div className="bg-cream-50 rounded-2xl border border-cream-200 shadow-soft overflow-hidden">
          <div className="px-6 pt-5 pb-3 border-b border-cream-200 flex items-center justify-between flex-wrap gap-3">
            <h3 className="text-lg font-extrabold text-navy-800">호실별 면적</h3>
            <div className="text-xs text-navy-500">단위: ㎡ / 평</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream-100 text-navy-700">
                <tr>
                  <th className="px-4 py-3 text-left">호실</th>
                  <th className="px-4 py-3 text-right">전용 (㎡)</th>
                  <th className="px-4 py-3 text-right">전용 (평)</th>
                  <th className="px-4 py-3 text-right">공용 (㎡)</th>
                  <th className="px-4 py-3 text-right">계약 (㎡)</th>
                  <th className="px-4 py-3 text-right">계약 (평)</th>
                </tr>
              </thead>
              <tbody>
                {active.units.map((u) => (
                  <tr
                    key={u.ho}
                    className="border-b border-cream-200 last:border-0 even:bg-cream-100/50 hover:bg-cream-100"
                  >
                    <td className="px-4 py-3 font-bold text-navy-800">{u.ho}</td>
                    <td className="px-4 py-3 text-right text-navy-700 tabular-nums">
                      {u.exclusive.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-bronze-600 font-bold tabular-nums">
                      {(u.exclusive / PYE).toFixed(1)}
                    </td>
                    <td className="px-4 py-3 text-right text-navy-700 tabular-nums">
                      {u.common.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-navy-700 tabular-nums">
                      {u.contract.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-navy-700 tabular-nums">
                      {(u.contract / PYE).toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-cream-100/50 text-xs text-navy-500">
            ※ 상기 층별 평면도 및 면적은 상담북 PDF 기준이며, 사업 인·허가 추진과정에 따라 변경될 수 있습니다.
          </div>
        </div>

        {/* 전화 CTA */}
        <div className="bg-gradient-to-r from-navy-800 to-navy-600 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-cream-50 relative overflow-hidden">
          <div className="hairline-gold absolute top-0 inset-x-0" />
          <div>
            <div className="text-sm text-cream-200">{active.label} 관련 문의</div>
            <div className="mt-1 text-xl font-extrabold">
              임대료·계약 조건은 호실별로 안내드립니다
            </div>
          </div>
          <div className="flex gap-3">
            <a
              href={SITE.phoneTel}
              className="bg-cream-50 text-navy-800 hover:bg-cream-100 px-5 py-3 rounded-full font-extrabold transition"
            >
              ☎ {SITE.phone}
            </a>
            <Link
              href="/sales/directions"
              className="bg-cream-50/15 hover:bg-cream-50/25 text-cream-50 px-5 py-3 rounded-full font-bold transition"
            >
              방문 예약 →
            </Link>
          </div>
        </div>
      </section>

      {zoomOpen && (
        <PhotoLightbox
          images={allImages}
          startIndex={startIndex < 0 ? 0 : startIndex}
          onClose={() => setZoomOpen(false)}
        />
      )}
    </div>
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
