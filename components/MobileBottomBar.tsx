"use client";

import Link from "next/link";
import { SITE } from "@/lib/site-config";

export default function MobileBottomBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 no-print">
      <div className="bg-cream-50/95 backdrop-blur border-t border-cream-200 shadow-[0_-8px_24px_-12px_rgba(14,31,51,0.18)]">
        <div className="grid grid-cols-3">
          <Link
            href="/complex/floors"
            className="flex flex-col items-center justify-center gap-1 py-3 text-navy-700 active:bg-cream-100"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2M13 9h2M9 13h2M13 13h2M9 17h2M13 17h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[11px] font-bold">층별 도면</span>
          </Link>
          <Link
            href="/sales/directions"
            className="flex flex-col items-center justify-center gap-1 py-3 text-navy-700 active:bg-cream-100 border-l border-r border-cream-200"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 22s8-7.5 8-13a8 8 0 10-16 0c0 5.5 8 13 8 13z" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <span className="text-[11px] font-bold">오시는 길</span>
          </Link>
          <a
            href={SITE.phoneTel}
            className="flex flex-col items-center justify-center gap-1 py-3 bg-gradient-to-r from-bronze-400 to-bronze-500 text-cream-50 active:from-bronze-500 active:to-bronze-600"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01z" />
            </svg>
            <span className="text-[11px] font-bold">전화 {SITE.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
