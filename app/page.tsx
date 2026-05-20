import Image from "next/image";
import Link from "next/link";
import ListingsBoard from "@/components/ListingsBoard";
import InquiryForm from "@/components/InquiryForm";
import CallToActionBand from "@/components/CallToActionBand";
import StatCounter from "@/components/StatCounter";
import FAQ from "@/components/FAQ";
import HeroSlider from "@/components/HeroSlider";
import { SITE } from "@/lib/site-config";

export default function Home() {
  return (
    <>
      {/* HERO — 풀스크린 슬라이더 (오버레이 없음) */}
      <HeroSlider>
        <div
          className="max-w-7xl mx-auto px-5 lg:px-8 w-full text-cream-50"
          style={{ textShadow: "0 2px 16px rgba(0,0,0,0.45)" }}
        >
          <div className="inline-flex items-center gap-2 bg-bronze-400/95 text-navy-900 font-bold px-4 py-2 rounded-full text-sm md:text-base shadow-card animate-fade-in" style={{ textShadow: "none" }}>
            <span className="w-2 h-2 rounded-full bg-navy-800 animate-pulse" />
            즉시 임대 사용 가능한 업무공간
          </div>

          <h1 className="mt-6 text-3xl md:text-6xl font-extrabold leading-[1.15] tracking-tight max-w-3xl animate-fade-up">
            성남 하이테크밸리 중심,
            <br />
            <span className="text-gradient-bronze" style={{ textShadow: "none" }}>
              아이파크 디어반
            </span>
          </h1>

          <p className="mt-5 text-base md:text-lg text-cream-100 max-w-2xl animate-fade-up">
            정림건축 설계 · HDC현대산업개발 책임시공 · LH 리츠 사업
            <br className="hidden md:block" />
            지식산업센터 + 상업시설 + 복지문화센터를 한자리에 모은 랜드마크 복합센터
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5 animate-fade-up" style={{ textShadow: "none" }}>
            {[
              "합리적인 임대가",
              "사무실 · 공장 · 연구소",
              "즉시 입주 가능",
              "호실 실사 가능 (사전예약 필수)",
            ].map((t) => (
              <span
                key={t}
                className="bg-cream-50/15 backdrop-blur border border-cream-50/30 px-4 py-2 rounded-full text-sm font-semibold"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up" style={{ textShadow: "none" }}>
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-bronze-400 to-bronze-500 hover:from-bronze-500 hover:to-bronze-600 px-7 py-4 rounded-full text-base md:text-lg font-extrabold tracking-wide shadow-card transition"
            >
              <PhoneIcon /> 임대/방문예약 {SITE.phone}
            </a>
            <Link
              href="/complex/floors"
              className="inline-flex items-center gap-2 bg-cream-50/95 hover:bg-cream-50 text-navy-800 px-6 py-4 rounded-full font-bold transition"
            >
              층별 도면 보기 →
            </Link>
            <a
              href="#listings"
              className="inline-flex items-center gap-2 text-cream-50 hover:text-bronze-200 px-2 py-2 font-bold transition"
              style={{ textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}
            >
              평형별 매물 보기 ↓
            </a>
          </div>
        </div>
      </HeroSlider>

      {/* QUICK STATS */}
      <section className="border-y border-cream-200 bg-cream-50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-cream-200">
          <div className="px-4 py-8">
            <StatCounter value={23} label="지상 층수 (지하 4층 ~ 지상 23층)" suffix="F" />
          </div>
          <div className="px-4 py-8">
            <StatCounter value={11088} label="대지면적 (㎡)" suffix="㎡" />
          </div>
          <div className="px-4 py-8">
            <StatCounter value={509} label="주차대수 (법정대비 152.85%)" suffix="대" />
          </div>
          <div className="px-4 py-8">
            <StatCounter value={218} label="지식산업센터 호실 (임대)" suffix="실" />
          </div>
        </div>
      </section>

      {/* LISTINGS — 평형별 매물 */}
      <section id="listings" className="py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-bronze-400" />
                <div className="text-xs tracking-[0.3em] text-bronze-500 font-bold uppercase">
                  Available Units
                </div>
              </div>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
                평형별 임대 매물
              </h2>
              <p className="mt-3 text-navy-600 max-w-2xl">
                전용 약 24평부터 한 층 단독 약 583평까지 — 소형 사무실, 중규모 팀,
                대형 단독 사용까지 다양한 구성으로 즉시 입주 가능합니다.
              </p>
            </div>
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-2 text-navy-700 font-bold hover:text-bronze-500 transition"
            >
              전체 매물 전화 상담 <span aria-hidden>→</span>
            </a>
          </div>

          <ListingsBoard />

          <div className="mt-10 bg-cream-50 rounded-2xl border border-cream-200 p-6 text-sm text-navy-600 leading-relaxed">
            * 임대료 단가 출처: 전단지샘플 PDF (전용 평당 25,000원~28,000원).
            부가세·관리비 별도. 호실/계약 조건에 따라 변동될 수 있으며 정확한
            금액은 전화 상담을 통해 안내드립니다.
            <br />* 면적 단위는 ㎡ 기준이며, 평 환산은 1평 = 3.3058㎡로 계산했습니다 (상담북 PDF 면적표 기준).
          </div>
        </div>
      </section>

      {/* PROJECT HIGHLIGHTS */}
      <section className="py-20 bg-cream-100/60 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-bronze-400" />
              <div className="text-xs tracking-[0.3em] text-bronze-500 font-bold uppercase">
                Why I PARK THE URBAN
              </div>
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
              성공 비즈니스의 미래를 주도하는
              <br /> <span className="text-gradient-bronze">성남 하이테크밸리의 중심</span>
            </h2>
            <p className="mt-4 text-navy-600 leading-relaxed">
              강남, 송파, 판교 등 주요지역과 연결되는 성남 일반산업단지 중심의
              핵심입지. 성남1호선(예정), 위례삼동선(예정) 개발로 교통 미래가치
              상승. 분당~수서 고속화도로, 외곽순환고속도로로 수도권 어디나
              이동가능합니다.
            </p>
            <ul className="mt-6 space-y-3.5">
              {[
                ["즉시 입주 가능", "건물 완공 후 즉시 임대 가능한 호실 다수 보유"],
                ["소형부터 대형까지", "전용 약 24평부터 한 층 단독 약 583평까지 유연한 구성"],
                ["랜드마크 복합센터", "지식산업센터 + 상업시설 + 복지문화센터 One-Stop"],
                ["국내 최고 설계·시공", "정림건축 설계 / HDC현대산업개발 책임시공"],
                ["10년 후 분양 우선권", "10년 임대 후 시세대비 낮은 분양가로 프리미엄 분양 우선권 부여"],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 inline-flex w-5 h-5 rounded-full bg-bronze-400 text-cream-50 text-xs font-bold items-center justify-center flex-none">
                    ✓
                  </span>
                  <span>
                    <span className="font-bold text-navy-800">{t}</span>{" "}
                    <span className="text-navy-600">— {d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <Link
                href="/sales/overview"
                className="bg-navy-700 hover:bg-navy-800 text-cream-50 px-6 py-3 rounded-full font-bold transition"
              >
                사업 개요 보기
              </Link>
              <Link
                href="/location/hitech-valley"
                className="bg-cream-50 hover:bg-cream-200 border border-cream-300 text-navy-800 px-6 py-3 rounded-full font-bold transition"
              >
                입지 분석
              </Link>
            </div>
          </div>

          <div className="relative aspect-[5/4] rounded-3xl overflow-hidden shadow-card">
            <Image
              src="/images/main/hero-2.jpg"
              alt="성남 아이파크 디어반 내부"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex gap-3">
              <div className="bg-cream-50/95 backdrop-blur rounded-xl px-4 py-3 text-navy-800 shadow-card flex-1">
                <div className="text-[10px] tracking-widest font-bold text-bronze-500 uppercase">
                  쾌적한 업무환경
                </div>
                <div className="text-sm font-bold mt-0.5">
                  개방감 있는 호실 설계
                </div>
              </div>
              <div className="bg-cream-50/95 backdrop-blur rounded-xl px-4 py-3 text-navy-800 shadow-card flex-1">
                <div className="text-[10px] tracking-widest font-bold text-bronze-500 uppercase">
                  One-Stop
                </div>
                <div className="text-sm font-bold mt-0.5">
                  복지·문화·상업 결합
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + INQUIRY */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-bronze-400" />
              <div className="text-xs tracking-[0.3em] text-bronze-500 font-bold uppercase">
                Visit & Tour
              </div>
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">
              호실 실사 가능
              <br />
              <span className="text-accent">사전예약 필수!</span>
            </h2>
            <p className="mt-4 text-navy-600 leading-relaxed">
              실제 호실을 직접 보고 결정하세요. 평형, 향, 채광, 동선까지
              방문 시 한 번에 확인하실 수 있습니다. 빠른 상담을 원하시면 아래
              번호로 전화주세요.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE.phoneTel}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-bronze-400 to-bronze-500 hover:from-bronze-500 hover:to-bronze-600 text-cream-50 px-6 py-4 rounded-full font-extrabold text-lg shadow-card transition"
              >
                <PhoneIcon /> {SITE.phone}
              </a>
              <Link
                href="/sales/directions"
                className="inline-flex items-center gap-2 bg-cream-50 hover:bg-cream-100 text-navy-800 border border-cream-300 px-6 py-4 rounded-full font-bold transition"
              >
                오시는 길 →
              </Link>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-3 text-sm">
              <Info label="홍보관 주소" value={SITE.address} />
              <Info label="대표 전화" value={SITE.phone} />
              <Info label="상호" value={SITE.company.name} />
              <Info label="관리자" value={SITE.company.manager} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-cream-100/60 border-y border-cream-200">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 justify-center mb-3">
            <span className="w-8 h-px bg-bronze-400" />
            <div className="text-xs tracking-[0.3em] text-bronze-500 font-bold uppercase">
              FAQ
            </div>
            <span className="w-8 h-px bg-bronze-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight text-center">
            자주 묻는 질문
          </h2>
          <p className="mt-3 text-navy-600 text-center">
            궁금하신 내용을 빠르게 확인해보세요. 더 자세한 안내는 전화 상담이 가장 빠릅니다.
          </p>
          <div className="mt-10">
            <FAQ />
          </div>
          <div className="mt-8 text-center">
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-2 bg-navy-700 hover:bg-navy-800 text-cream-50 px-6 py-3 rounded-full font-bold transition"
            >
              <PhoneIcon /> 더 궁금한 점 전화로 문의 ({SITE.phone})
            </a>
          </div>
        </div>
      </section>

      <CallToActionBand />
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-cream-50 rounded-xl border border-cream-200 px-4 py-3">
      <div className="text-[10px] tracking-widest text-bronze-500 uppercase font-bold">
        {label}
      </div>
      <div className="text-navy-800 font-bold mt-0.5">{value}</div>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01z" />
    </svg>
  );
}
