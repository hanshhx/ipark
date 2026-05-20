import PageHero from "@/components/PageHero";
import CallToActionBand from "@/components/CallToActionBand";
import ZoomableImage from "@/components/ZoomableImage";

export const metadata = {
  title: "광역위치도 | 성남 아이파크 디어반",
  description:
    "강남, 송파, 판교 등 주요지역과 연결되는 성남 일반산업단지 중심의 핵심입지. 분당~수서 고속화도로, 외곽순환고속도로로 수도권 어디나 이동가능.",
};

export default function WideAreaPage() {
  return (
    <>
      <PageHero
        eyebrow="02. LOCATION"
        title="광역위치도"
        subtitle="탁월한 입지에서 눈부신 비전까지 — 성공 비즈니스의 미래를 주도하다"
        breadcrumbs={[{ label: "입지환경" }, { label: "광역위치도" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <ZoomableImage
            src="/images/wide-area/wide-area.webp"
            alt="광역위치도"
            width={1600}
            height={1100}
            priority
            caption="이미지를 클릭하면 크게 확대해서 볼 수 있습니다"
          />

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card
              title="성남 하이테크밸리 중심"
              body="강남, 송파, 판교 등 주요지역과 연결되는 성남 일반산업단지 중심의 핵심입지"
            />
            <Card
              title="접근성 우수한 광역도로망"
              body="분당~수서 고속화도로, 경부고속도로, 서울외곽순환고속도로 등 비즈니스 교통망"
            />
            <Card
              title="계획된 개발비전과 인프라"
              body="위례삼동선 성남산단역(예정) 역세권 교통가치, 복지문화센터 및 상업시설의 편리한 인프라"
            />
            <Card
              title="풍부한 녹지의 쾌적한 환경"
              body="인접한 소공원과의 연계 및 옥상정원 등 업무효율 높은 쾌적한 환경 제공"
            />
            <Card
              title="주요 도로망"
              body="분당~수서 고속화도로 · 경부고속도로 · 서울외곽순환고속도로 · 성남이천로 · 외곽순환도로"
            />
            <Card
              title="주요 인접지"
              body="송파·강남·판교 차량 15분 내외 / 위례신도시 / 가천대학교 / 성남종합운동장"
            />
          </div>

          <div className="mt-12 bg-cream-100/60 rounded-2xl p-8 border border-cream-200">
            <h3 className="text-xl font-extrabold text-navy-900">
              주변 지하철·도로 주요 거점 (광역위치도 표기 기준)
            </h3>
            <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm text-navy-700">
              {[
                "지하철 8호선 — 신흥역, 수진역, 모란역, 산성역, 단대오거리역",
                "분당선 — 야탑역, 이매역, 서현역, 수내역, 정자역, 미금역",
                "신분당선 — IC 동판교 인근",
                "SRT 수서고속철도 — 수서역",
                "경강선 — 이매역",
                "수도권제1순환고속도로 IC — 송파, 성남, 판교, 갈현",
                "고속도로 — 분당~수서 고속화, 경부고속도로, 외곽순환도로",
                "예정 노선 — 성남1호선(예정), 위례삼동선 성남산단역(예정)",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-navy-700 flex-none" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-navy-500">
              ※ 상기 일러스트는 소비자의 이해를 돕기 위해 제작된 것으로 실제와
              차이가 있을 수 있습니다. 상기 지역도상의 개발계획·교통계획 등의
              실시는 당 사업과 무관하며 사업주체 및 관련기관 사정에 따라 변경,
              취소, 연기될 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <CallToActionBand />
    </>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="card-hover bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-6">
      <h3 className="text-base font-extrabold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm text-navy-600 leading-relaxed">{body}</p>
    </div>
  );
}
