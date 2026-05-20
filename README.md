# 성남 아이파크 디어반 — Next.js 홈페이지

## 빠른 시작

```bash
cd web
npm install

# 카카오맵 키 설정
cp .env.local.example .env.local
# .env.local 파일을 열어 NEXT_PUBLIC_KAKAO_MAP_KEY 값에 본인의 카카오맵 JS API 키 입력

npm run dev
# http://localhost:3000
```

빌드 / 프로덕션 실행:

```bash
npm run build
npm run start
```

## 프로젝트 구조

```
web/
├── app/
│   ├── page.tsx                    # 메인 (히어로 + 평수별 매물 카드)
│   ├── layout.tsx                  # 공통 레이아웃 (네비/푸터/플로팅콜)
│   ├── globals.css
│   ├── sales/
│   │   ├── overview/page.tsx       # 분양정보 > 사업개요
│   │   └── directions/page.tsx     # 분양정보 > 오시는길 (카카오맵)
│   ├── location/
│   │   ├── wide-area/page.tsx      # 입지환경 > 광역위치도
│   │   └── hitech-valley/page.tsx  # 입지환경 > 성남하이테크밸리
│   ├── complex/
│   │   ├── specialized/page.tsx    # 단지정보 > 특화설계
│   │   └── floors/                 # 단지정보 > 층별계획 (인터랙티브)
│   │       ├── page.tsx
│   │       └── FloorClient.tsx
│   └── pr/
│       └── site-photos/            # 홍보센터 > 현장 사진 (라이트박스)
│           ├── page.tsx
│           └── PhotoGallery.tsx
├── components/
│   ├── Navigation.tsx              # 상단 네비 (드롭다운, 모바일 메뉴)
│   ├── Footer.tsx                  # 푸터
│   ├── FloatingCall.tsx            # 우하단 플로팅 전화 버튼
│   ├── CallToActionBand.tsx        # 페이지 하단 전화 CTA 밴드
│   ├── PageHero.tsx                # 서브페이지 헤더
│   ├── ListingCard.tsx             # 평형별 매물 카드
│   ├── InquiryForm.tsx             # 상담 신청 폼
│   └── KakaoMap.tsx                # 카카오맵 컴포넌트
├── lib/
│   ├── site-config.ts              # 전화번호·주소 등 사이트 정보
│   ├── listings.ts                 # 평형별 매물 데이터 (PDF 기반)
│   └── floors.ts                   # 층별 호실 데이터 (PDF 기반)
└── public/
    ├── logo.png                    # 로고
    └── images/                     # 모든 이미지 (메인/사업개요/광역위치도 등 폴더별)
```

## 데이터 출처

본 사이트는 다음 PDF 자료에 기재된 사실만 사용합니다 (`성남 아이파크 디어반/`).

- `상담북 성남 아이파크 디어반.pdf` — 사업개요, 층별 호실 평면 및 면적
- `상담북성남아이파크디어반 홍보관용.pdf` — 동일 (홍보관용)
- `성남전단지 하이테크.pdf` — 하이테크밸리 입지 강조
- `전단지샘플-파격임대.pdf` — 임대 조건, 평당 단가
- `전단지샘플.pdf` — 임대 조건, 평당 단가 (전용평 25,000~28,000원)

임대료 산정식: `임대료(월) ≈ 전용평 × 25,000 ~ 28,000원` (전단지샘플 PDF 기준)

## 카카오맵 키

- 카카오 디벨로퍼스(https://developers.kakao.com/) 로그인 → 애플리케이션 등록 → "JavaScript 키" 복사
- 사이트 도메인을 카카오 콘솔의 "Web 플랫폼 등록"에 추가 (개발 시: `http://localhost:3000`)
- `.env.local` 파일에 `NEXT_PUBLIC_KAKAO_MAP_KEY=발급받은_키` 입력

## 메인 색상 / 디자인 톤

- 배경: 화이트
- 포인트: Navy (`#102b50` ~ `#1f4a87`)
- 강조 CTA: Accent Red (`#c8102e`)
- 폰트: Pretendard (CDN)
