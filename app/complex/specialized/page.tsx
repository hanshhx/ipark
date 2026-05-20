import PageHero from "@/components/PageHero";
import CallToActionBand from "@/components/CallToActionBand";
import ZoomableImage from "@/components/ZoomableImage";

export const metadata = {
  title: "특화설계 | 성남 아이파크 디어반",
  description:
    "B2층부터 2층까지 입체 보행로 동선 하나로 연결. 지식산업센터+상업시설+복지문화센터를 어우른 One-Stop 복합센터.",
};

export default function SpecializedPage() {
  return (
    <>
      <PageHero
        eyebrow="03. COMPLEX"
        title="특화설계"
        subtitle="One-Stop Space — 지식산업센터 + 상업시설 + 복지문화센터가 어우러진 랜드마크 복합센터"
        breadcrumbs={[{ label: "단지정보" }, { label: "특화설계" }]}
      />

      {/* 층별 배치도 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">
            층별 배치도
          </h2>
          <p className="mt-2 text-navy-600">
            업무, 주거, 복지, 문화, 지원시설이 어우러진 복합 구성
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-8 items-start">
            <ZoomableImage
              src="/images/specialized/floor-arrangement.webp"
              alt="층별 배치도"
              width={1309}
              height={914}
              priority
              caption="클릭해서 크게 보기"
            />

            <ul className="space-y-3">
              {[
                ["지식산업센터", "6F ~ 23F"],
                ["성남시 복합문화센터", "4F ~ 5F"],
                ["복지문화센터", "2F ~ 3F"],
                ["상업시설", "B2 ~ 2F"],
                ["주차장", "B1 ~ 1F"],
                ["옥상정원", "최상부"],
              ].map(([k, v]) => (
                <li
                  key={k}
                  className="flex items-center justify-between bg-cream-50 rounded-xl border border-cream-200 px-5 py-4 shadow-soft"
                >
                  <span className="font-bold text-navy-800">{k}</span>
                  <span className="text-sm text-bronze-600 font-bold">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 특화설계 1 */}
      <section className="py-16 bg-cream-100/60 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">
            B2층부터 2층까지 입체 보행로 동선 하나로 연결
          </h2>
          <p className="mt-2 text-navy-600">
            입체 보행로 연결로 접근성 및 열린공간 확보
          </p>

          <div className="mt-8 grid lg:grid-cols-2 gap-8 items-start">
            <ZoomableImage
              src="/images/specialized/special-1.webp"
              alt="특화설계 1"
              width={1265}
              height={885}
              caption="클릭해서 크게 보기"
            />

            <div className="grid gap-4">
              <Highlight
                title="도시적 맥락을 고려한 열린공간"
                points={[
                  "상징가로축 교차점에 플라자를 계획하고, 소공원 연계",
                  "공개공지와 망덕산을 이어주는 열린 외부공간계획",
                ]}
              />
              <Highlight
                title="대지로의 편리한 접근"
                points={[
                  "레벨차로 단절된 대지를 연결하는 입체 공공보행통로",
                  "보행동선과 차량동선을 명확히 분리하여 보행안전성 확보",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 특화설계 2 — One-Stop Space */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">
            One-Stop Space
          </h2>
          <p className="mt-2 text-navy-600">
            지식산업센터 + 상업시설 + 복지문화센터 — 업무·주거·복지·문화·지원시설이 어우러진 랜드마크 복합센터
          </p>

          <div className="mt-8 grid lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-3xl border border-cream-200 bg-cream-50 shadow-soft order-2 lg:order-1">
              <div className="grid sm:grid-cols-2 gap-3 p-3">
                {[
                  ["Public Space", "웰컴플라자, 이벤트플라자 등 지역주민과 함께하는 만남과 소통의 열린 공간"],
                  ["Open Street Mall", "대규모 중정의 연계로 가시성이 좋고 유동인구 유입에 유리한 오픈 스트리트몰"],
                  ["Green Space", "공개공지와 소공원, 옥상정원 등 휴식과 여유를 주는 친환경 조경 설계"],
                  ["Culture Space", "지역주민과 성남시 직장인들이 모여드는 복지문화센터와의 연계효과"],
                ].map(([t, d]) => (
                  <div key={t} className="bg-cream-100 rounded-xl p-5 border border-cream-200">
                    <div className="text-[11px] tracking-[0.2em] text-bronze-500 font-bold uppercase">
                      Feature
                    </div>
                    <h4 className="mt-1 font-extrabold text-navy-800">{t}</h4>
                    <p className="mt-2 text-sm text-navy-600 leading-relaxed">
                      {d}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <ZoomableImage
                src="/images/specialized/special-2.webp"
                alt="특화설계 2 — One-Stop Space"
                width={1297}
                height={893}
                caption="클릭해서 크게 보기"
              />
            </div>
          </div>
        </div>
      </section>

      <CallToActionBand
        title="실제 호실에서 직접 확인해보세요"
        subtitle="특화 설계와 입체 동선은 현장에서 더 분명하게 느낄 수 있습니다."
      />
    </>
  );
}

function Highlight({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="card-hover bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-6">
      <h3 className="text-lg font-extrabold text-navy-900">{title}</h3>
      <ul className="mt-3 space-y-2 text-navy-700">
        {points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-bronze-400 flex-none" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
