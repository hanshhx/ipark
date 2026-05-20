import PageHero from "@/components/PageHero";
import CallToActionBand from "@/components/CallToActionBand";
import ZoomableImage from "@/components/ZoomableImage";

export const metadata = {
  title: "성남하이테크밸리 | 성남 아이파크 디어반",
  description:
    "성남하이테크밸리 재생사업 추진 → 임대료·분양가 상승 예상. 송파권·판교권 차량 15분 내외, 최적의 비즈니스 입지.",
};

export default function HitechValleyPage() {
  return (
    <>
      <PageHero
        eyebrow="02. LOCATION"
        title="성남하이테크밸리"
        subtitle="성공 비즈니스의 미래를 주도하는 성남 하이테크밸리의 중심"
        breadcrumbs={[{ label: "입지환경" }, { label: "성남하이테크밸리" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <ZoomableImage
            src="/images/hitech-valley/hitech.webp"
            alt="성남하이테크밸리 위치도"
            width={1600}
            height={1000}
            priority
            caption="클릭하면 크게 확대해서 볼 수 있습니다"
          />

          <div className="mt-10 grid lg:grid-cols-2 gap-8 items-start">
            <div className="bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-7">
              <h3 className="text-xl font-extrabold text-navy-900">
                성공 비즈니스의 미래를 주도하는 성남 하이테크밸리의 중심
              </h3>
              <p className="mt-3 text-navy-700 leading-relaxed">
                강남, 송파, 판교 등 주요지역과 연결되는 성남 일반산업단지
                중심의 핵심입지이며, 성남1호선(예정), 위례삼동선(예정) 개발로
                교통 미래가치가 상승하고 있습니다.
              </p>
            </div>

            <div className="bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-7">
              <h3 className="text-xl font-extrabold text-navy-900">
                재생사업 추진 — 미래가치 선점
              </h3>
              <ul className="mt-3 space-y-2 text-navy-700">
                <li className="flex gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-navy-700 flex-none" />
                  <span>성남하이테크밸리 재생사업 추진 → 임대료&분양가 상승 예상</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-navy-700 flex-none" />
                  <span>송파권·판교권 차량 15분 내외 → 최적의 비즈니스 입지</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-navy-700 flex-none" />
                  <span>LH 리츠 사업 + HDC현대산업개발 책임시공</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-navy-700 flex-none" />
                  <span>정림건축 설계 (청와대, 스타필드, 인천공항 설계팀 참여)</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-navy-700 flex-none" />
                  <span>대형평형 100평~2,000평 가능 (멀티층 사용 시)</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-navy-700 flex-none" />
                  <span>중계 수수료 없이 즉시 입주 가능한 현장</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-8 text-xs text-navy-500">
            ※ 상기 일러스트는 소비자의 이해를 돕기 위해 제작된 것으로 실제와
            차이가 있을 수 있습니다. 상기 개발계획은 관련기관의 사업추진
            과정 중 변경, 지연, 취소될 수 있으며 이는 시행·시공사와 무관합니다.
          </p>
        </div>
      </section>

      <CallToActionBand />
    </>
  );
}
