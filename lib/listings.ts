// 평수별 매물 정보 — PDF(상담북·전단지)에 기재된 사실만 사용
//
// 출처:
// - 상담북 "성남 아이파크 디어반": 6F~23F 호실별 전용/공용/계약 면적 (㎡)
// - 전단지샘플: 임대료 평당 25,000원 ~ 28,000원 (전용평 기준)
// - 전단지 파격임대: 전용 24평 ~ 1,000평 이상 대형평형 가능
// - 전단지 하이테크: 100평 ~ 2,000평 대형평형 가능 (멀티층 사용 시)
//
// 평 환산: 1평 = 3.3058㎡

export type Listing = {
  id: string;
  pyeong: string; // 표기용 평수
  pyeongNum: number; // 숫자 (정렬용)
  exclusiveSqm: string; // 전용 면적 (㎡)
  contractSqm?: string; // 계약 면적 (㎡)
  rent: string; // 월 임대료 범위 (전용평 × 25,000~28,000원)
  unitType: string; // 권장 활용 (소형/중형/단독층 등)
  floor: string; // 어느 층에 있는 호실인지
  badge?: string; // 뱃지 (NEW, 추천 등)
  badgeColor?: "navy" | "red" | "green";
};

// 임대료 = 전용평 × 25,000 ~ 28,000원
// (전단지샘플: "임대료: 평당 25,000원~28,000원")
function rentFromPyeong(pyeong: number): string {
  const low = Math.round((pyeong * 25000) / 10000);
  const high = Math.round((pyeong * 28000) / 10000);
  return `월 ${low.toLocaleString()}만원 ~ ${high.toLocaleString()}만원`;
}

export const listings: Listing[] = [
  {
    id: "p24",
    pyeong: "전용 약 24평형",
    pyeongNum: 24,
    exclusiveSqm: "79.39㎡",
    contractSqm: "157.81㎡",
    rent: rentFromPyeong(24),
    unitType: "소규모 사무실 · 1인 기업",
    floor: "10층 1007호",
    badge: "소형",
    badgeColor: "green",
  },
  {
    id: "p25",
    pyeong: "전용 약 25평형",
    pyeongNum: 25,
    exclusiveSqm: "81.76㎡",
    contractSqm: "162.53㎡",
    rent: rentFromPyeong(25),
    unitType: "스타트업 · 연구팀",
    floor: "6~9 · 13층 (07호 라인)",
    badge: "인기",
    badgeColor: "red",
  },
  {
    id: "p30",
    pyeong: "전용 약 30평형",
    pyeongNum: 30,
    exclusiveSqm: "99.54㎡",
    contractSqm: "197.87㎡",
    rent: rentFromPyeong(30),
    unitType: "표준 사무실 (가장 많은 호실)",
    floor: "6F~13F 다수",
    badge: "추천",
    badgeColor: "navy",
  },
  {
    id: "p33",
    pyeong: "전용 약 33평형",
    pyeongNum: 33,
    exclusiveSqm: "109.02㎡",
    contractSqm: "216.72㎡",
    rent: rentFromPyeong(33),
    unitType: "중규모 팀 (코너 호실)",
    floor: "6F~22F (08호 라인)",
  },
  {
    id: "p37",
    pyeong: "전용 약 37평형",
    pyeongNum: 37,
    exclusiveSqm: "123.24㎡",
    contractSqm: "244.99㎡",
    rent: rentFromPyeong(37),
    unitType: "법인 본사 · 회의공간 포함",
    floor: "6F~22F (01호 라인)",
  },
  {
    id: "p40",
    pyeong: "전용 약 40평형",
    pyeongNum: 40,
    exclusiveSqm: "134.23㎡",
    contractSqm: "266.84㎡",
    rent: rentFromPyeong(40),
    unitType: "본사 + 미팅룸 + 휴게공간",
    floor: "6F~22F (08호 코너 라인)",
  },
  {
    id: "p125",
    pyeong: "전용 약 125평형",
    pyeongNum: 125,
    exclusiveSqm: "411.65㎡",
    contractSqm: "818.32㎡",
    rent: rentFromPyeong(125),
    unitType: "대형 단일 호실",
    floor: "14F~17F",
    badge: "대형",
    badgeColor: "navy",
  },
  {
    id: "p131",
    pyeong: "전용 약 131평형",
    pyeongNum: 131,
    exclusiveSqm: "433.10㎡",
    contractSqm: "860.96㎡",
    rent: rentFromPyeong(131),
    unitType: "대형 단일 호실",
    floor: "14F~17F",
  },
  {
    id: "p160",
    pyeong: "전용 약 160평형",
    pyeongNum: 160,
    exclusiveSqm: "529.82㎡",
    contractSqm: "1,053.23㎡",
    rent: rentFromPyeong(160),
    unitType: "대형 단일 호실",
    floor: "14F~17F",
  },
  {
    id: "p500",
    pyeong: "한 층 단독 약 500평",
    pyeongNum: 500,
    exclusiveSqm: "약 1,654㎡",
    rent: "임대료 별도 협의",
    unitType: "한 층 통째로 사용 (조직 분리·동선 분리 가능)",
    floor: "단독 층 사용",
    badge: "VIP",
    badgeColor: "red",
  },
  {
    id: "p583",
    pyeong: "전용 약 583평 단일",
    pyeongNum: 583,
    exclusiveSqm: "1,929.52㎡",
    contractSqm: "3,835.70㎡",
    rent: "임대료 별도 협의",
    unitType: "23층 단일 호실 (랜드마크)",
    floor: "23F (2301호)",
    badge: "프리미엄",
    badgeColor: "red",
  },
  {
    id: "p1000",
    pyeong: "1,000평 이상 (멀티층)",
    pyeongNum: 1000,
    exclusiveSqm: "전용 1,000평 ~ 2,000평",
    rent: "임대료 별도 협의",
    unitType: "본사·연구·제조 통합 / 대기업·플랫폼",
    floor: "2개 층 이상 결합",
    badge: "프리미엄",
    badgeColor: "red",
  },
];
