import { SITE } from "@/lib/site-config";

export default function CallToActionBand({
  title = "임대/방문 예약 문의",
  subtitle = "호실 실사 가능 / 사전예약 필수",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative bg-gradient-to-r from-navy-800 via-navy-700 to-navy-600 text-cream-50 overflow-hidden">
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-bronze-400 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="hairline-gold absolute top-0 inset-x-0" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-xs tracking-[0.3em] text-bronze-300 uppercase font-bold mb-2">
            CONTACT
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            {title}
          </h3>
          <p className="mt-2 text-cream-200">{subtitle}</p>
        </div>
        <a
          href={SITE.phoneTel}
          className="group inline-flex items-center gap-3 bg-cream-50 text-navy-800 hover:bg-bronze-50 px-7 py-4 rounded-full shadow-card font-extrabold text-xl tracking-wider transition"
        >
          <span className="bg-bronze-400/20 text-bronze-500 w-9 h-9 rounded-full flex items-center justify-center group-hover:bg-bronze-400 group-hover:text-cream-50 transition">
            <PhoneIcon />
          </span>
          {SITE.phone}
        </a>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01z" />
    </svg>
  );
}
