import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="pb-24 lg:pb-0 bg-navy-900 text-cream-100 no-print">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <Image
              src="/logo.png"
              alt={SITE.name}
              width={250}
              height={71}
              className="h-12 w-auto brightness-0 invert opacity-95"
            />
            <p className="mt-5 text-sm text-cream-200 leading-relaxed">
              {SITE.fullTitle}
              <br />
              성남하이테크밸리 중심 · 즉시 임대 사용 가능
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-cream-50 mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-bronze-400 rounded" />
              홍보관 정보
            </h4>
            <ul className="space-y-2 text-sm text-cream-200">
              <li>
                <span className="text-cream-300">상호 :</span> {SITE.company.name}
              </li>
              <li>
                <span className="text-cream-300">사업자번호 :</span>{" "}
                {SITE.company.bizNo}
              </li>
              <li>
                <span className="text-cream-300">관리자 :</span>{" "}
                {SITE.company.manager}
              </li>
              <li>
                <span className="text-cream-300">주소 :</span> {SITE.address}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-cream-50 mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-bronze-400 rounded" />
              바로 연결
            </h4>
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-bronze-400 to-bronze-500 text-cream-50 px-5 py-3 rounded-full font-bold shadow"
            >
              <PhoneIcon /> {SITE.phone}
            </a>
            <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-cream-200">
              <li><Link href="/sales/overview" className="hover:text-bronze-200">사업개요</Link></li>
              <li><Link href="/sales/directions" className="hover:text-bronze-200">오시는길</Link></li>
              <li><Link href="/location/wide-area" className="hover:text-bronze-200">광역위치도</Link></li>
              <li><Link href="/location/hitech-valley" className="hover:text-bronze-200">하이테크밸리</Link></li>
              <li><Link href="/complex/specialized" className="hover:text-bronze-200">특화설계</Link></li>
              <li><Link href="/complex/floors" className="hover:text-bronze-200">층별계획</Link></li>
              <li><Link href="/pr/site-photos" className="hover:text-bronze-200">현장 사진</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-navy-700/60">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 text-xs text-cream-300 flex flex-col md:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} {SITE.fullTitle}. All rights reserved.</span>
          <span>본 홈페이지에 사용된 사진 및 이미지 등은 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다.</span>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01z" />
    </svg>
  );
}
