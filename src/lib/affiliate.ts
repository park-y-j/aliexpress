export const ALI_HOME = "https://ko.aliexpress.com/";
export const ALI_HELP = "https://helpcenter.aliexpress.com/s/BuyerHelp";
export const AFFILIATE_STORAGE_KEY = "ali-affiliate-code";

/** 코드가 없으면 공식 주소 그대로. 주소면 그 링크. 코드면 한국 홈에 붙입니다. */
export function withAffiliate(code: string, fallback = ALI_HOME) {
  const value = code.trim();
  if (!value) return fallback;
  if (/^https?:\/\//i.test(value)) return value;
  const url = new URL(fallback);
  url.searchParams.set("aff_short_key", value);
  return url.toString();
}
