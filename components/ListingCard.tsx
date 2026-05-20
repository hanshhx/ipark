import Link from "next/link";
import { Listing } from "@/lib/listings";
import { SITE } from "@/lib/site-config";

const badgeStyles: Record<string, string> = {
  navy: "bg-navy-700 text-cream-50",
  red: "bg-accent text-cream-50",
  green: "bg-bronze-500 text-cream-50",
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const tone =
    listing.badgeColor && badgeStyles[listing.badgeColor]
      ? badgeStyles[listing.badgeColor]
      : badgeStyles.navy;

  return (
    <article className="card-hover group relative flex flex-col bg-cream-50 rounded-2xl border border-cream-200 shadow-soft hover:shadow-card overflow-hidden">
      {/* 골드 헤어라인 */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-bronze-300 via-bronze-400 to-bronze-300" />

      {listing.badge && (
        <span
          className={`absolute top-4 right-4 z-10 px-3 py-1 text-[11px] tracking-wider font-bold rounded-full shadow-soft ${tone}`}
        >
          {listing.badge}
        </span>
      )}

      <div className="p-6">
        <div className="text-[11px] font-bold tracking-[0.18em] text-bronze-500 uppercase">
          {listing.unitType}
        </div>
        <h3 className="mt-2 text-2xl font-extrabold text-navy-900 tracking-tight">
          {listing.pyeong}
        </h3>
        <div className="mt-1 text-sm text-navy-500">
          전용 {listing.exclusiveSqm}
          {listing.contractSqm && (
            <>
              <span className="mx-1.5 text-bronze-300">·</span>계약 {listing.contractSqm}
            </>
          )}
        </div>

        <div className="mt-5 bg-gradient-to-br from-cream-100 to-cream-50 rounded-xl p-4 border border-cream-200">
          <div className="text-[10px] font-bold tracking-[0.2em] text-bronze-500 uppercase">
            월 임대료
          </div>
          <div className="mt-1 text-lg md:text-xl font-extrabold text-navy-800">
            {listing.rent}
          </div>
          <div className="mt-1 text-[11px] text-navy-500">
            * PDF 기준 전용평당 25,000~28,000원 / 부가세·관리비 별도
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-navy-600">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <path
              d="M3 21h18M5 21V7l7-4 7 4v14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{listing.floor}</span>
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 border-t border-cream-200">
        <Link
          href="/complex/floors"
          className="px-4 py-3.5 text-center text-sm font-bold text-navy-700 hover:bg-cream-100 transition-colors"
        >
          도면 보기
        </Link>
        <a
          href={SITE.phoneTel}
          className="px-4 py-3.5 text-center text-sm font-bold text-cream-50 bg-gradient-to-r from-navy-700 to-navy-600 hover:from-navy-800 hover:to-navy-700 transition-colors"
        >
          ☎ 전화 문의
        </a>
      </div>
    </article>
  );
}
