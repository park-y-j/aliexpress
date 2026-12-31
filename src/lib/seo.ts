import { articles } from "@/lib/articles";
import type { GuideSlug } from "@/lib/content";

/** 알리.com. 미리보기 주소가 아니라 이 도메인으로 신호를 모읍니다. */
export const SITE_ORIGIN = "https://xn--oy2bp6s.com";
export const SITE_UPDATED = "2026-12-30";

export function canonical(path: string) {
  if (path === "/" || path === "") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export const sources = [
  { name: "알리익스프레스 한국", href: "https://ko.aliexpress.com/" },
  { name: "알리익스프레스 내 주문", href: "https://www.aliexpress.com/p/order/index.html" },
  { name: "알리익스프레스 도움말", href: "https://helpcenter.aliexpress.com/s/BuyerHelp/category" },
  { name: "관세청 유니패스", href: "https://unipass.customs.go.kr/" },
] as const;

const guideQueryTitle: Partial<Record<GuideSlug, string>> = {
  shipping: "알리익스프레스 배송 조회",
  return: "알리익스프레스 반품 방법",
  refund: "알리익스프레스 환불 기간",
  jikgu: "알리익스프레스 직구 방법",
};

export function guideDocumentTitle(slug: string, fallback: string) {
  return guideQueryTitle[slug as GuideSlug] ?? fallback;
}

export function sitemapPaths() {
  const guides = ["shipping", "return", "refund", "jikgu"].map((slug) => `/guide/${slug}`);
  const reads = articles.map((article) => `/read/${article.slug}`);
  const categories = ["electronics", "phone", "fashion", "beauty", "home", "kitchen", "car", "camp"].map(
    (slug) => `/category/${slug}`,
  );
  return ["/", "/codes", "/products", "/discover", "/best", "/faq", ...categories, ...guides, ...reads];
}

export function jsonLdScript(data: unknown) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data),
  };
}
