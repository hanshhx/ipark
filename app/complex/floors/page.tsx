import PageHero from "@/components/PageHero";
import CallToActionBand from "@/components/CallToActionBand";
import FloorClient from "./FloorClient";

export const metadata = {
  title: "층별계획 | 성남 아이파크 디어반",
  description:
    "지하 2층 상업시설부터 지상 23층 단독호실까지 — 호실별 전용/공용/계약 면적 (상담북 PDF 기준).",
};

export default function FloorsPage() {
  return (
    <>
      <PageHero
        eyebrow="03. COMPLEX"
        title="층별 계획"
        subtitle="지하 2층 상업시설부터 지상 23층 단독호실까지 — 호실별 평면 및 면적 정보"
        breadcrumbs={[{ label: "단지정보" }, { label: "층별계획" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <FloorClient />
        </div>
      </section>

      <CallToActionBand
        title="원하시는 호실을 직접 보세요"
        subtitle="실사 가능 — 사전예약 후 방문 시 상세 안내드립니다."
      />
    </>
  );
}
