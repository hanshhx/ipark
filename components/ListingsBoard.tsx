"use client";

import { useMemo, useState } from "react";
import ListingCard from "./ListingCard";
import { listings, Listing } from "@/lib/listings";
import { SITE } from "@/lib/site-config";

type Filter = "all" | "small" | "medium" | "large" | "single";
type Sort = "default" | "asc" | "desc";

const filterOptions: { key: Filter; label: string; desc: string }[] = [
  { key: "all", label: "전체", desc: "모든 매물" },
  { key: "small", label: "소형 (~30평)", desc: "스타트업 · 1인 기업" },
  { key: "medium", label: "중형 (30~50평)", desc: "팀 · 본사" },
  { key: "large", label: "대형 (100평+)", desc: "단일 호실" },
  { key: "single", label: "단독층 (500평+)", desc: "한 층 통째로" },
];

function inFilter(l: Listing, f: Filter) {
  switch (f) {
    case "small":
      return l.pyeongNum < 30;
    case "medium":
      return l.pyeongNum >= 30 && l.pyeongNum < 100;
    case "large":
      return l.pyeongNum >= 100 && l.pyeongNum < 500;
    case "single":
      return l.pyeongNum >= 500;
    default:
      return true;
  }
}

export default function ListingsBoard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("default");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: listings.length,
      small: 0,
      medium: 0,
      large: 0,
      single: 0,
    };
    for (const l of listings) {
      if (inFilter(l, "small")) c.small++;
      if (inFilter(l, "medium")) c.medium++;
      if (inFilter(l, "large")) c.large++;
      if (inFilter(l, "single")) c.single++;
    }
    return c;
  }, []);

  const filtered = useMemo(() => {
    let list = listings.filter((l) => inFilter(l, filter));
    if (sort === "asc") list = [...list].sort((a, b) => a.pyeongNum - b.pyeongNum);
    if (sort === "desc") list = [...list].sort((a, b) => b.pyeongNum - a.pyeongNum);
    return list;
  }, [filter, sort]);

  return (
    <div>
      {/* 필터 */}
      <div className="bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex flex-wrap gap-2 flex-1">
            {filterOptions.map((o) => (
              <button
                key={o.key}
                onClick={() => setFilter(o.key)}
                className={`group relative px-4 py-2.5 rounded-full text-sm font-bold transition border ${
                  filter === o.key
                    ? "bg-navy-700 text-cream-50 border-navy-700"
                    : "bg-cream-100 text-navy-700 border-cream-200 hover:bg-cream-200"
                }`}
              >
                {o.label}
                <span
                  className={`ml-2 text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                    filter === o.key
                      ? "bg-cream-50/20 text-cream-50"
                      : "bg-bronze-100 text-bronze-600"
                  }`}
                >
                  {counts[o.key]}
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm shrink-0">
            <span className="text-navy-500 font-semibold">정렬</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-cream-100 border border-cream-200 rounded-lg px-3 py-2 text-navy-800 font-semibold focus:outline-none focus:ring-2 focus:ring-bronze-300"
            >
              <option value="default">추천순</option>
              <option value="asc">평수 작은 순</option>
              <option value="desc">평수 큰 순</option>
            </select>
          </div>
        </div>
        {/* 추가 도움말 */}
        <div className="mt-3 text-xs text-navy-500">
          ※ 임대료 = 전용평 × 25,000~28,000원 (전단지샘플 PDF 기준 / 부가세·관리비 별도)
        </div>
      </div>

      {/* 리스트 */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      ) : (
        <div className="mt-6 text-center py-16 bg-cream-50 rounded-2xl border border-cream-200">
          <p className="text-navy-600">조건에 맞는 매물이 없습니다.</p>
          <a
            href={SITE.phoneTel}
            className="mt-4 inline-block bg-navy-700 hover:bg-navy-800 text-cream-50 px-5 py-2.5 rounded-full font-bold"
          >
            ☎ {SITE.phone} 직접 문의
          </a>
        </div>
      )}
    </div>
  );
}
