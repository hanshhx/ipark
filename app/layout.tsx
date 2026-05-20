import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingCall from "@/components/FloatingCall";
import BackToTop from "@/components/BackToTop";
import MobileBottomBar from "@/components/MobileBottomBar";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${SITE.name} | 성남 하이테크밸리 중심 지식산업센터`,
  description:
    "성남 아이파크 디어반 — 성남 하이테크밸리 중심에 위치한 즉시 임대 가능한 지식산업센터. 전용 24평형부터 한 층 단독 약 583평까지, 사무실·연구소·공장 입주 가능. 임대/방문 예약 1800-3357.",
  keywords: [
    "성남 아이파크 디어반",
    "I PARK THE URBAN",
    "성남 지식산업센터",
    "상대원동 지식산업센터",
    "성남 하이테크밸리",
    "성남 사무실 임대",
    "성남 공장 임대",
    "성남 연구소 임대",
  ],
  openGraph: {
    title: `${SITE.name} | 성남 하이테크밸리 중심`,
    description:
      "전용 24평형부터 한 층 단독 약 583평까지. 즉시 임대/입주 가능. 호실 실사 사전예약.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <FloatingCall />
        <BackToTop />
        <MobileBottomBar />
      </body>
    </html>
  );
}
