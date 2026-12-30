export type CodeStatus = "active" | "upcoming" | "expired";

export type PromoCode = {
  id: string;
  event: string;
  code: string;
  min: string;
  off: string;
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

/** 화면 미리보기용 예시. 실제 프로모션 코드가 아니다. */
export const codesAreSample = true;

export const promoCodes: PromoCode[] = [
  {
    id: "preview-04",
    event: "연말 초이스데이",
    code: "PREVIEW04",
    min: "USD 34 이상",
    off: "USD 4 즉시할인",
    scope: "이 세일 전용",
    startsAt: "2026-12-28T00:00:00+09:00",
    endsAt: "2027-01-07T23:59:00+09:00",
  },
  {
    id: "preview-09",
    event: "연말 초이스데이",
    code: "PREVIEW09",
    min: "USD 78 이상",
    off: "USD 9 즉시할인",
    scope: "이 세일 전용",
    startsAt: "2026-12-28T00:00:00+09:00",
    endsAt: "2027-01-07T23:59:00+09:00",
  },
  {
    id: "preview-16",
    event: "연말 초이스데이",
    code: "PREVIEW16",
    min: "USD 150 이상",
    off: "USD 16 즉시할인",
    scope: "이 세일 전용",
    startsAt: "2026-12-28T00:00:00+09:00",
    endsAt: "2027-01-07T23:59:00+09:00",
  },
  {
    id: "ended-02",
    event: "지난 세일",
    code: "ENDED02",
    min: "USD 20 이상",
    off: "USD 2 즉시할인",
    scope: "기간 종료",
    startsAt: "2026-12-01T00:00:00+09:00",
    endsAt: "2026-12-15T23:59:00+09:00",
  },
];

export const payDeals: PayDeal[] = [
  {
    id: "naver",
    name: "네이버페이",
    min: "10만원 이상",
    off: "7,000원",
    scope: "해외직구 상품",
    startsAt: "2026-12-28T00:00:00+09:00",
    endsAt: "2027-01-07T23:59:00+09:00",
  },
  {
    id: "toss",
    name: "토스페이",
    min: "USD 80 이상",
    off: "USD 4",
    scope: "결제 수단 할인",
    startsAt: "2026-12-28T00:00:00+09:00",
    endsAt: "2027-01-07T23:59:00+09:00",
  },
];

export const applySteps = [
  { title: "코드 복사", body: "사용할 코드의 복사 버튼을 누릅니다." },
  { title: "장바구니", body: "상품을 담고 결제 화면으로 갑니다." },
  { title: "할인코드 입력", body: "결제창 칸에 붙여넣고 적용 금액을 확인합니다." },
];

export const failNotes = ["최소 금액이 안 됨", "기간이 지남", "세일 상품만 됨", "배송 국가가 다름"];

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
