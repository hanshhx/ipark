import PageHero from "@/components/PageHero";
import CallToActionBand from "@/components/CallToActionBand";
import ZoomableImage from "@/components/ZoomableImage";

export const metadata = {
  title: "사업개요 | 성남 아이파크 디어반",
  description:
    "성남산단재생 복합지식산업센터 리츠사업 — 대지면적 11,088㎡, 연면적 83,481㎡, 지하4층~지상23층 규모. 정림건축 설계 / HDC현대산업개발 시공.",
};

export default function OverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="01. SALES"
        title="사업개요"
        subtitle="성남산단재생 복합지식산업센터 리츠사업 — 지식산업센터 + 상업시설 + 복지문화센터가 어우러진 랜드마크 복합센터"
        breadcrumbs={[{ label: "분양정보" }, { label: "사업개요" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {/* 건축개요 표 */}
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">
            건축 개요
          </h2>
          <p className="mt-2 text-navy-600">
            상담북 PDF에 기재된 사업·설계 개요입니다.
          </p>

          <div className="mt-8 grid lg:grid-cols-2 gap-10 items-start">
            <div className="overflow-hidden rounded-2xl border border-cream-200 shadow-soft bg-cream-50">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["사업명칭", "성남산단재생 복합지식산업센터 리츠사업"],
                    ["대지위치", "경기도 성남시 중원구 상대원동 252-1 일원"],
                    ["지역지구", "도시지역, 준주거지역, 지구단위계획구역, 재생사업지구 활성화구역"],
                    ["용도", "지식산업센터, 근린생활시설, 노유자시설(근로자종합복지관)"],
                    ["대지면적", "11,088.00㎡ (3,354.12평)"],
                    ["건축면적", "7,732.43㎡ (2,339.06평)"],
                    ["연면적", "83,481.90㎡ (25,253.27평)"],
                    ["건폐율 / 용적률", "69.74% (법정 70%) / 493.88% (법정 500%)"],
                    ["건축물 규모", "지하 4층 ~ 지상 23층 (높이 97.73m)"],
                    ["주차대수", "509대 (법정 333대 / 법정대비 152.85%)"],
                  ].map(([k, v]) => (
                    <tr
                      key={k}
                      className="border-b border-cream-200 last:border-0 even:bg-cream-100/50"
                    >
                      <th className="text-left text-bronze-500 font-bold w-44 px-5 py-3.5 align-top text-[12px] tracking-wider uppercase">
                        {k}
                      </th>
                      <td className="text-navy-800 font-medium px-5 py-3.5">
                        {v}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ZoomableImage
              src="/images/overview/business-overview.webp"
              alt="사업개요 다이어그램"
              width={1200}
              height={900}
              priority
              caption="클릭하면 크게 볼 수 있습니다"
            />
          </div>
        </div>
      </section>

      {/* 용도별 면적표 */}
      <section className="py-16 bg-cream-100/60 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">
            용도별 면적표
          </h2>
          <p className="mt-2 text-navy-600">
            상담북 기준 / 면적 단위는 평
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-cream-200 shadow-soft bg-cream-50">
            <table className="w-full text-sm">
              <thead className="bg-navy-700 text-cream-50">
                <tr>
                  <th className="px-4 py-3.5 text-left">구분</th>
                  <th className="px-4 py-3.5 text-right">호실수</th>
                  <th className="px-4 py-3.5 text-right">전용 (평)</th>
                  <th className="px-4 py-3.5 text-right">계약 (평)</th>
                  <th className="px-4 py-3.5 text-right">비율</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["지식산업센터", "218", "9,148.93", "18,186.87", "72.00%"],
                  ["근린생활시설", "43", "1,248.93", "2,347.34", "9.30%"],
                  ["노유자시설(근로자종합복지관)", "46", "1,311.58", "2,814.15", "11.10%"],
                  ["성남시문화센터/진흥원관련 사업장", "30", "957.82", "1,904.05", "7.50%"],
                ].map((row) => (
                  <tr
                    key={row[0]}
                    className="border-b border-cream-200 last:border-0 even:bg-cream-100/50"
                  >
                    {row.map((c, i) => (
                      <td
                        key={i}
                        className={`px-4 py-3 tabular-nums ${
                          i === 0
                            ? "text-navy-800 font-semibold"
                            : "text-navy-700 text-right"
                        }`}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-bronze-100 font-bold text-navy-900">
                  <td className="px-4 py-3.5">합계</td>
                  <td className="px-4 py-3.5 text-right tabular-nums">337</td>
                  <td className="px-4 py-3.5 text-right tabular-nums">12,667.26</td>
                  <td className="px-4 py-3.5 text-right tabular-nums">25,252.41</td>
                  <td className="px-4 py-3.5 text-right">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 설계·시공 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-6">
          <Card
            title="설계 — 정림건축"
            body="2017년 World Architecture 100 / 세계 16위, 국내 1위 랭크. 청와대 본관 및 춘추관, 인천국제공항, 스타필드 하남, 서울 월드컵 경기장 등 국내 최고의 글로벌 건축회사 ‘정림건축’ 설계."
          />
          <Card
            title="시공 — HDC현대산업개발"
            body="HDC현대산업개발의 책임시공으로 신뢰할 수 있는 품질을 보장합니다."
          />
          <Card
            title="사업 구조 — LH 리츠 사업"
            body="합리적인 가격의 10년 임대 공공 지식산업센터로, 10년 후 시세대비 낮은 분양가로 프리미엄 분양 우선권이 부여됩니다."
          />
          <Card
            title="계약 조건"
            body="최초 임대차 5년 계약 → 5년 이전 임대 기간 갱신 → 10년 후 분양 전환 (2034년 5월 기준 / 2개의 감정평가법인 산술평균가, 상황에 따라 변동될 수 있음)."
          />
        </div>
      </section>

      <CallToActionBand
        title="사업 자료를 더 보고 싶으신가요?"
        subtitle="상담북·평면 자료를 안내해 드립니다. 사전예약 시 호실 실사도 가능합니다."
      />
    </>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="card-hover bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-7 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-bronze-300 via-bronze-400 to-bronze-300" />
      <div className="text-[11px] tracking-[0.2em] text-bronze-500 font-bold uppercase">
        Highlight
      </div>
      <h3 className="mt-1 text-xl font-extrabold text-navy-900">{title}</h3>
      <p className="mt-3 text-navy-700 leading-relaxed">{body}</p>
    </div>
  );
}
