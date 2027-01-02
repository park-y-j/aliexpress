export type CodeStatus = "active" | "upcoming" | "expired";

export type PromoCode = {
  id: string;
  event: string;
  code: string;
  min: string;
  off: string;
  alt?: string;
  scope: string;
  startsAt: string;
  endsAt: string;
};

export type PayDeal = {
  id: string;
  name: string;
  min: string;
  off: string;
  scope: string;
  startsAt: string;
  endsAt: string;
};

/** 실제 프로모션. 예시 코드가 아니다. */
export const codesAreSample = false;

const EVENT = "복슬복슬 새해특가";
const START = "2027-01-01T00:00:00+09:00";
const END = "2027-01-07T23:59:59+09:00";

const official = [
  ["KRNY04", "50,000원 이상", "6,000원", "$34 이상", "$4"],
  ["KRNY09", "100,000원 이상", "11,500원", "$78 이상", "$9"],
  ["KRNY16", "200,000원 이상", "21,000원", "$150 이상", "$16"],
  ["KRNY23", "300,000원 이상", "31,000원", "$220 이상", "$23"],
  ["KRNY40", "500,000원 이상", "53,000원", "$375 이상", "$40"],
] as const;

const community = [
  ["KBTY", "커뮤니티 전용"],
  ["GONS", "제휴 코드"],
] as const;

const communityTiers = [
  ["04", "$34 이상", "$4"],
  ["09", "$78 이상", "$9"],
  ["16", "$150 이상", "$16"],
  ["40", "$375 이상", "$40"],
] as const;

export const promoCodes: PromoCode[] = [
  ...official.map(([code, min, off, usdMin, usdOff]) => ({
    id: code.toLowerCase(),
    event: EVENT,
    code,
    min,
    off,
    alt: `달러 결제 ${usdMin} 구매 시 ${usdOff}`,
    scope: "공식 코드",
    startsAt: START,
    endsAt: END,
  })),
  ...community.flatMap(([prefix, scope]) =>
    communityTiers.map(([tier, min, off]) => ({
      id: `${prefix}${tier}`.toLowerCase(),
      event: EVENT,
      code: `${prefix}${tier}`,
      min,
      off,
      scope,
      startsAt: START,
      endsAt: END,
    })),
  ),
];

export const payDeals: PayDeal[] = [
  {
    id: "naver",
    name: "네이버페이",
    min: "100,000원 이상",
    off: "7,000원",
    scope: "해외직구. 포인트 또는 간편계좌만. 등록 카드는 제외. ID당 1회, 취소해도 사용한 것으로 처리",
    startsAt: START,
    endsAt: END,
  },
];

export const applySteps = [
  { title: "코드 복사", body: "사용할 코드의 복사 버튼을 누릅니다." },
  { title: "장바구니", body: "상품을 담고 결제 화면으로 갑니다." },
  { title: "할인코드 입력", body: "결제창 칸에 붙여넣고 적용 금액을 확인합니다." },
];

export const failNotes = ["최소 금액이 안 됨", "기간이 지남", "일부 상품은 적용 안 됨", "선착순으로 소진됨", "배송 국가가 다름"];

const kst = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function statusOf(startsAt: string, endsAt: string, now = Date.now()): CodeStatus {
  const start = new Date(startsAt).getTime();
  const end = new Date(endsAt).getTime();
  if (now < start) return "upcoming";
  if (now > end) return "expired";
  return "active";
}

export function statusLabel(status: CodeStatus) {
  if (status === "active") return "사용 가능";
  if (status === "upcoming") return "예정";
  return "만료";
}

export function formatRange(startsAt: string, endsAt: string) {
  return `${kst.format(new Date(startsAt))} ~ ${kst.format(new Date(endsAt))} (한국시간)`;
}

export function activeCodes(now = Date.now()) {
  return promoCodes.filter((item) => statusOf(item.startsAt, item.endsAt, now) === "active");
}
