import PageHero from "@/components/PageHero";
import KakaoMap from "@/components/KakaoMap";
import CallToActionBand from "@/components/CallToActionBand";
import { SITE } from "@/lib/site-config";

export const metadata = {
  title: "오시는길 | 성남 아이파크 디어반",
  description: `${SITE.address} — 성남 아이파크 디어반 홍보관 오시는 길`,
};

export default function DirectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="01. SALES"
        title="오시는 길"
        subtitle="호실 실사를 원하시면 사전예약을 부탁드립니다."
        breadcrumbs={[{ label: "분양정보" }, { label: "오시는길" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <KakaoMap />
            </div>
            <div className="bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-7">
              <h3 className="text-xl font-extrabold text-navy-900">
                홍보관 정보
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <div className="text-[11px] tracking-widest text-navy-500 font-semibold uppercase">
                    주소
                  </div>
                  <div className="mt-0.5 text-navy-800 font-bold">
                    {SITE.address}
                  </div>
                </li>
                <li>
                  <div className="text-[11px] tracking-widest text-navy-500 font-semibold uppercase">
                    대표 전화
                  </div>
                  <a
                    href={SITE.phoneTel}
                    className="mt-0.5 inline-block text-navy-800 font-extrabold text-lg hover:text-accent"
                  >
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <div className="text-[11px] tracking-widest text-navy-500 font-semibold uppercase">
                    상호
                  </div>
                  <div className="mt-0.5 text-navy-800 font-bold">
                    {SITE.company.name}
                  </div>
                </li>
                <li>
                  <div className="text-[11px] tracking-widest text-navy-500 font-semibold uppercase">
                    관리자
                  </div>
                  <div className="mt-0.5 text-navy-800 font-bold">
                    {SITE.company.manager}
                  </div>
                </li>
              </ul>

              <a
                href={SITE.phoneTel}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-white font-extrabold py-4 rounded-full transition"
              >
                ☎ 방문 예약 전화
              </a>
            </div>
          </div>

          {/* 길찾기 안내 */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Step
              icon="🚇"
              title="대중교통"
              body={
                <>
                  지하철 8호선 <strong>신흥역 / 단대오거리역</strong>에서
                  하차 후 도보·버스 이동이 가능합니다.
                </>
              }
            />
            <Step
              icon="🚗"
              title="자가용"
              body={
                <>
                  분당~수서 고속화도로, 외곽순환고속도로로 수도권 어디서든
                  접근이 가능합니다. 주차 509대 (법정대비 152.85%) 확보.
                </>
              }
            />
            <Step
              icon="📍"
              title="주변 랜드마크"
              body={
                <>
                  황송공원·중원초·대원초 인근. 성남공단우체국과 가까우며,
                  복지문화센터·상업시설이 한 건물에 함께 있습니다.
                </>
              }
            />
          </div>
        </div>
      </section>

      <CallToActionBand
        title="호실 실사는 사전예약 필수"
        subtitle="원하시는 평형·층·향에 맞춰 안내해 드립니다."
      />
    </>
  );
}

function Step({
  icon,
  title,
  body,
}: {
  icon: string;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <div className="card-hover bg-cream-50 rounded-2xl border border-cream-200 shadow-soft p-6">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-3 text-lg font-extrabold text-navy-900">{title}</h3>
      <p className="mt-2 text-sm text-navy-600 leading-relaxed">{body}</p>
    </div>
  );
}
