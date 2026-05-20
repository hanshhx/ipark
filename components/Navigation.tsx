"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site-config";

type SubItem = { label: string; href: string };
type NavItem = { label: string; href: string; sub?: SubItem[] };

const navItems: NavItem[] = [
  {
    label: "분양정보",
    href: "/sales/overview",
    sub: [
      { label: "사업개요", href: "/sales/overview" },
      { label: "오시는길", href: "/sales/directions" },
    ],
  },
  {
    label: "입지환경",
    href: "/location/wide-area",
    sub: [
      { label: "광역위치도", href: "/location/wide-area" },
      { label: "성남하이테크밸리", href: "/location/hitech-valley" },
    ],
  },
  {
    label: "단지정보",
    href: "/complex/specialized",
    sub: [
      { label: "특화설계", href: "/complex/specialized" },
      { label: "층별계획", href: "/complex/floors" },
    ],
  },
  {
    label: "홍보센터",
    href: "/pr/site-photos",
    sub: [{ label: "현장 사진", href: "/pr/site-photos" }],
  },
];

const TRANSITION = "transition-all duration-500 ease-out";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [openMobile, setOpenMobile] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const pathname = usePathname();

  // 메인 페이지 + 스크롤 안 한 상태 + 모바일 메뉴 닫힌 상태일 때만 transparent
  const transparent = pathname === "/" && !scrolled && !openMobile;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMobile(false);
    setOpenDrop(null);
  }, [pathname]);

  return (
    <div className="fixed top-0 inset-x-0 z-50 no-print">
      {/* ─── 배경 레이어 (페이드 인/아웃) ─── */}
      {/* 정보바 배경 (PC 전용) */}
      <div
        className={`absolute top-0 left-0 right-0 h-9 hidden lg:block bg-navy-800 ${TRANSITION}`}
        style={{ opacity: transparent ? 0 : 1 }}
        aria-hidden
      />
      {/* 헤더 배경 */}
      <div
        className={`absolute left-0 right-0 lg:top-9 top-0 bg-cream-50/95 backdrop-blur shadow-soft border-b border-cream-200 h-20 lg:h-[88px] ${TRANSITION}`}
        style={{ opacity: transparent ? 0 : 1 }}
        aria-hidden
      />

      {/* ─── 콘텐츠 (위치 고정) ─── */}
      <div className="relative">
        {/* 정보바 */}
        <div className="hidden lg:block">
          <div
            className={`max-w-7xl mx-auto px-5 lg:px-8 h-9 flex items-center justify-between text-xs ${TRANSITION} ${
              transparent ? "text-cream-50/90" : "text-cream-100"
            }`}
          >
            <div className="flex items-center gap-5">
              <span>📍 {SITE.address}</span>
              <span className="opacity-50">|</span>
              <span>호실 실사 가능 · 사전예약 필수</span>
            </div>
            <a
              href={SITE.phoneTel}
              className="flex items-center gap-1.5 hover:text-bronze-200 transition-colors"
            >
              <span className="text-bronze-300">☎</span>
              <span className="font-bold tracking-wider">{SITE.phone}</span>
            </a>
          </div>
        </div>

        {/* 메인 헤더 */}
        <header className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-[88px]">
            {/* 로고 */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <Image
                src="/logo.png"
                alt={SITE.name}
                width={290}
                height={83}
                priority
                className={`h-12 lg:h-16 w-auto group-hover:scale-105 ${TRANSITION} ${
                  transparent ? "brightness-0 invert" : ""
                }`}
              />
            </Link>

            {/* 데스크톱 메뉴 */}
            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => {
                const sectionPrefix = "/" + item.href.split("/")[1];
                const isActive = pathname.startsWith(sectionPrefix);
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDrop(item.label)}
                    onMouseLeave={() => setOpenDrop(null)}
                  >
                    <Link
                      href={item.href}
                      className={`relative px-5 py-3 text-[15px] font-bold tracking-tight ${TRANSITION} ${
                        transparent
                          ? "text-cream-50 hover:text-bronze-200"
                          : isActive
                          ? "text-navy-800"
                          : "text-navy-700 hover:text-navy-900"
                      }`}
                      style={
                        transparent
                          ? { textShadow: "0 1px 12px rgba(0,0,0,0.35)" }
                          : undefined
                      }
                    >
                      {item.label}
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 bottom-2 h-0.5 transition-all duration-500 ${
                          isActive
                            ? "w-6 " + (transparent ? "bg-bronze-300" : "bg-bronze-400")
                            : "w-0"
                        }`}
                      />
                    </Link>
                    {item.sub && openDrop === item.label && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 min-w-[180px] z-50">
                        <div className="bg-cream-50 rounded-xl shadow-card border border-cream-200 overflow-hidden">
                          {item.sub.map((s) => (
                            <Link
                              key={s.href}
                              href={s.href}
                              className={`block px-5 py-3 text-sm transition-colors ${
                                pathname === s.href
                                  ? "bg-navy-700 text-cream-50 font-bold"
                                  : "text-navy-800 hover:bg-cream-100"
                              }`}
                            >
                              {s.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* 우측 전화 CTA */}
            <a
              href={SITE.phoneTel}
              className={`hidden lg:flex items-center gap-2.5 px-6 py-3 rounded-full font-bold ${TRANSITION} ${
                transparent
                  ? "bg-cream-50/15 hover:bg-cream-50/25 backdrop-blur border border-cream-50/30 text-cream-50"
                  : "bg-gradient-to-r from-bronze-400 to-bronze-500 hover:from-bronze-500 hover:to-bronze-600 text-cream-50 shadow-soft hover:shadow-card"
              }`}
            >
              <PhoneIcon />
              <span className="tracking-wide">{SITE.phone}</span>
            </a>

            {/* 모바일 토글 */}
            <button
              className="lg:hidden p-2 -mr-2"
              onClick={() => setOpenMobile((v) => !v)}
              aria-label="메뉴 열기"
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d={
                    openMobile
                      ? "M6 6l12 12M6 18L18 6"
                      : "M4 7h16M4 12h16M4 17h16"
                  }
                  stroke={transparent ? "#fbf8f1" : "#0e1f33"}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* 모바일 메뉴 */}
          {openMobile && (
            <div className="lg:hidden pb-6 border-t border-cream-200 mt-1 animate-fade-up bg-cream-50 rounded-b-2xl shadow-card">
              {navItems.map((item) => (
                <div key={item.label} className="py-2 px-2">
                  <div className="px-2 py-2 text-[11px] font-bold tracking-[0.2em] text-bronze-400 uppercase">
                    {item.label}
                  </div>
                  {item.sub?.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className={`block px-4 py-3 rounded-lg text-base ${
                        pathname === s.href
                          ? "bg-navy-700 text-cream-50 font-bold"
                          : "text-navy-800 hover:bg-cream-100"
                      }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="px-3 pt-2">
                <a
                  href={SITE.phoneTel}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-bronze-400 to-bronze-500 text-cream-50 px-4 py-4 rounded-full font-bold text-lg"
                >
                  <PhoneIcon />
                  {SITE.phone}
                </a>
              </div>
            </div>
          )}
        </header>
      </div>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01z" />
    </svg>
  );
}
