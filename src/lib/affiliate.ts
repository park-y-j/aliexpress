export const ALI_HOME = "https://ko.aliexpress.com/";
export const ALI_HELP = "https://helpcenter.aliexpress.com/s/BuyerHelp";
export const AFFILIATE_STORAGE_KEY = "ali-affiliate-code";

/** 알리 Portals 제휴 링크. 검색·상품은 이 키로 모두 이동합니다. */
export const AFFILIATE_LINK = "https://s.click.aliexpress.com/e/_c3ah1OVW";
export const AFFILIATE_SHORT_KEY = "_c3ah1OVW";

function shortKeyFrom(value: string) {
  const match = value.match(/\/e\/([A-Za-z0-9_]+)/);
  if (match) return match[1];
  if (value && !/^https?:\/\//i.test(value)) return value;
  return "";
}

/** 상품·검색 주소를 제휴 딥링크로 바꿉니다. 알리 주소가 아니면 그대로 둡니다. */
export function affiliateHref(target: string, code = AFFILIATE_SHORT_KEY) {
  const destination = target.trim();
  if (!destination || !/aliexpress\.com/i.test(destination)) return destination;
  const key = shortKeyFrom(code) || AFFILIATE_SHORT_KEY;
  const url = new URL("https://s.click.aliexpress.com/deep_link.htm");
  url.searchParams.set("aff_short_key", key);
  url.searchParams.set("dl_target_url", destination);
  return url.toString();
}

/** 코드가 없으면 사이트 제휴 키를 씁니다. 주소면 그 목적지로, 코드면 한국 홈에 붙입니다. */
export function withAffiliate(code: string, fallback = ALI_HOME) {
  const value = code.trim();
  if (/^https?:\/\//i.test(value) && !/\/e\/|_c3ah1OVW|s\.click\.aliexpress/i.test(value)) return value;
  return affiliateHref(fallback, value || AFFILIATE_SHORT_KEY);
}
