"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site-config";

export default function FloatingCall() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`no-print hidden lg:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-3 transition-all duration-500 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <a
        href={SITE.phoneTel}
        className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-bronze-400 to-bronze-500 hover:from-bronze-500 hover:to-bronze-600 text-cream-50 px-6 py-4 rounded-full shadow-card transition-all"
      >
        <span className="absolute inset-0 rounded-full bg-bronze-400 animate-ping opacity-20 -z-10" />
        <PhoneIcon />
        <div className="leading-tight">
          <div className="text-[11px] font-medium opacity-95">임대/방문예약 문의</div>
          <div className="text-base font-extrabold tracking-wider">{SITE.phone}</div>
        </div>
      </a>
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
