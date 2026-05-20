"use client";

import { useState } from "react";
import { SITE } from "@/lib/site-config";

type Item = { q: string; a: string };

// PDF에 명시된 사실 기반 FAQ
const items: Item[] = [
  {
    q: "임대료는 어떻게 책정되나요?",
    a: "전용평 1평당 25,000원~28,000원입니다 (전단지샘플 PDF 기준). 예) 전용 30평형 = 월 75만원~84만원 수준. 부가세·관리비는 별도이며, 정확한 금액은 호실/계약 조건에 따라 달라지므로 전화 상담을 통해 안내드립니다.",
  },
  {
    q: "어떤 평형까지 사용할 수 있나요?",
    a: "전용 약 24평부터 가능합니다. 한 층 단독 사용 시 약 500평, 23층 단일 호실은 전용 약 583평, 2개 층 이상 결합 시 1,000평~2,000평까지 구성 가능합니다.",
  },
  {
    q: "지금 바로 입주할 수 있나요?",
    a: "건물이 완공되어 즉시 임대·사용이 가능한 호실을 다수 보유하고 있습니다. 호실 실사 후 계약 진행이 가능합니다 (사전예약 필수).",
  },
  {
    q: "임대 계약 기간은 어떻게 되나요?",
    a: "최초 임대차 5년 계약입니다. 5년 이전에 임대 기간을 5년 범위 내에서 갱신할 수 있고, 10년 후에는 분양 전환 우선권이 부여됩니다 (2034년 5월 기준 / 2개의 감정평가법인 산술평균가, 상황에 따라 변동 가능).",
  },
  {
    q: "주차는 충분한가요?",
    a: "주차 509대를 확보하여 법정대비 152.85% 수준입니다 (법정 333대). 임직원 차량과 방문객 동선을 분리해 운영합니다.",
  },
  {
    q: "어떤 시설이 함께 들어와 있나요?",
    a: "지식산업센터(6F~23F) + 성남시 복합문화센터(4F~5F) + 복지문화센터(2F~3F) + 상업시설(B2~2F)이 한 건물에 모인 One-Stop 복합센터입니다. 대회의실, 어학강좌, 실내체육관, 헬스, 요가, 대형북카페 등 복지·문화 시설을 임직원 모두 이용할 수 있습니다.",
  },
  {
    q: "설계와 시공은 누가 했나요?",
    a: "설계는 정림건축(2017년 World Architecture 100 / 세계 16위, 국내 1위. 청와대 본관, 인천국제공항, 스타필드 등 설계). 시공은 HDC현대산업개발이 책임시공합니다. 사업 구조는 LH 리츠 사업입니다.",
  },
  {
    q: "호실을 직접 보고 결정할 수 있나요?",
    a: "네, 호실 실사 가능합니다. 평형·향·채광·동선까지 직접 확인하실 수 있도록 안내드리며, 사전예약은 필수입니다. 빠른 일정 협의를 원하시면 ☎ " + SITE.phone + " 으로 연락주세요.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`rounded-2xl border bg-cream-50 transition ${
              isOpen ? "border-bronze-300 shadow-card" : "border-cream-200 shadow-soft"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full px-5 md:px-6 py-5 flex items-center justify-between gap-4 text-left"
              aria-expanded={isOpen}
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex w-7 h-7 rounded-full bg-bronze-100 text-bronze-500 font-extrabold items-center justify-center text-sm">
                  Q
                </span>
                <span className="font-bold text-navy-800 text-base md:text-lg">
                  {it.q}
                </span>
              </div>
              <span
                className={`shrink-0 text-navy-400 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 md:px-6 pb-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex w-7 h-7 rounded-full bg-navy-100 text-navy-700 font-extrabold items-center justify-center text-sm shrink-0">
                      A
                    </span>
                    <p className="text-navy-700 leading-relaxed">{it.a}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
