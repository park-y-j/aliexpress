import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { affiliateHref } from "@/lib/affiliate";
import { listedGuides } from "@/lib/content";

const topLinks = [
  { to: "/products", label: "상품카테고리" },
  { to: "/discover", label: "오늘의 발견" },
  { to: "/best", label: "베스트" },
  { to: "/codes", label: "특가·쿠폰" },
  { to: "/faq", label: "자주하는 질문" },
] as const;

function ProductSearch() {
  const [query, setQuery] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;
    const url = affiliateHref(`https://ko.aliexpress.com/w/wholesale-${encodeURIComponent(text)}.html`);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} role="search" className="mx-auto flex max-w-6xl gap-2 px-4 pb-3">
      <label className="sr-only" htmlFor="ali-search">
        알리 상품 검색
      </label>
      <input
        id="ali-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="상품명 검색. 예: 이어폰, 케이스"
        className="h-11 min-w-0 flex-1 rounded-full border border-line bg-bg px-4 text-sm outline-none ring-primary focus:ring-2"
        enterKeyHint="search"
      />
      <button
        type="submit"
        className="inline-flex h-11 shrink-0 items-center gap-1 rounded-full bg-primary px-4 text-sm font-semibold text-on-primary"
      >
        <Search aria-hidden size={16} />
        검색
      </button>
    </form>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <img src="/ali-logo.png" alt="" className="size-9 rounded-xl" width={36} height={36} />
            <span className="text-lg font-bold tracking-tight text-primary sm:text-xl">AliExpress</span>
          </Link>
          <Link
            to="/codes"
            className="inline-flex h-9 shrink-0 items-center rounded-full bg-lid px-3 text-sm font-semibold text-on-primary"
          >
            할인쿠폰발급
          </Link>
        </div>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="상단">
          {topLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="rounded-full px-3 py-2 text-sm text-ink hover:bg-primary-soft"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line lg:hidden"
          aria-expanded={open}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <ProductSearch />
      {open ? (
        <nav
          className="absolute inset-x-0 top-full z-30 grid gap-1 border-b border-line bg-surface px-4 py-3 shadow-lg lg:hidden"
          aria-label="모바일 메뉴"
        >
          {topLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="rounded-2xl px-3 py-3 text-base"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          {listedGuides.map((guide) => (
            <Link
              key={guide.slug}
              to="/guide/$slug"
              params={{ slug: guide.slug }}
              className="rounded-2xl px-3 py-3 text-base hover:bg-primary-soft"
              onClick={() => setOpen(false)}
            >
              {guide.title}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2">
        <div className="flex gap-3">
          <img src="/ali-logo.png" alt="" className="size-12 rounded-xl" width={48} height={48} />
          <p className="text-sm leading-relaxed text-muted">
            알리익스프레스 할인, 배송, 반품, 환불, 직구, 상품 소개를 설명하는 제휴 페이지입니다. 공식 스토어가
            아니고 회원 모집을 하지 않습니다.
          </p>
        </div>
        <p className="text-sm leading-relaxed text-muted sm:text-right">
          상품 링크는 알리익스프레스 검색으로 이동합니다. 가격, 재고, 배송, 환불은 알리 주문 화면을 확인하세요.
        </p>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
