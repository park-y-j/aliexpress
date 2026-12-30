import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ChevronDown, RefreshCw, Tag, Truck } from "lucide-react";
import { Shell } from "@/components/shell";
import { HeroProducts, ProductShelf } from "@/components/products";
import { CodeBoard } from "@/components/codes";
import { bestsellers, discoveries, faqs, listedGuides } from "@/lib/content";
import { articles } from "@/lib/articles";
import { canonical, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "알리익스프레스 직구 방법 · 할인 배송 반품 환불 | 알리.com" },
      {
        name: "description",
        content:
          "알리익스프레스 할인코드, 배송 조회, 반품, 환불, 관세와 직구 순서를 회원 가입 없이 안내합니다. 주문과 결제는 알리 공식 화면에서 합니다.",
      },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
    scripts: [
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "알리.com",
        url: `${SITE_ORIGIN}/`,
        inLanguage: "ko",
        description: "알리익스프레스 직구의 할인, 배송, 반품, 환불을 안내하는 제휴 페이지.",
      }),
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: "ko",
        mainEntity: [
          ...faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
          ...articles.map((article) => ({
            "@type": "Question",
            name: article.title,
            acceptedAnswer: { "@type": "Answer", text: article.description },
          })),
        ],
      }),
    ],
  }),
});

function Home() {
  return (
    <Shell>
      <section className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-8 lg:grid-cols-2 lg:gap-10 lg:py-12">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">알리.comㅣ해외 직구</h1>
          <p className="mt-3 max-w-md leading-relaxed text-muted">
            할인코드, 배송, 반품, 환불 안내. 주문은 알리익스프레스에서 합니다.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-2">
            <li className="text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full border border-line bg-surface text-primary">
                <Tag aria-hidden size={18} />
              </span>
              <span className="mt-2 block text-sm font-semibold">할인코드</span>
            </li>
            <li className="text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full border border-line bg-surface text-primary">
                <Truck aria-hidden size={18} />
              </span>
              <span className="mt-2 block text-sm font-semibold">배송</span>
            </li>
            <li className="text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full border border-line bg-surface text-primary">
                <RefreshCw aria-hidden size={18} />
              </span>
              <span className="mt-2 block text-sm font-semibold">반품</span>
            </li>
          </ul>
        </div>
        <HeroProducts />
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:col-span-2">
          <a
            href="#products"
            className="inline-flex h-14 items-center gap-3 rounded-full bg-primary pr-6 pl-2 text-base font-semibold text-on-primary"
          >
            <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-primary">
              <ArrowRight aria-hidden className="rotate-90" size={18} />
            </span>
            상품 보기
            <ArrowRight aria-hidden size={18} />
          </a>
          <a
            href="#codes"
            className="inline-flex h-14 items-center gap-2 rounded-full border border-line bg-surface px-6 text-base font-semibold"
          >
            할인코드 보기
            <ArrowRight aria-hidden size={18} />
          </a>
        </div>
      </section>

      <CodeBoard />

      <ProductShelf
        id="discover"
        heading="오늘의 발견"
        lead="알리익스프레스 한국 홈 추천 목록에서, 지금 새로 보이는 상품입니다. 가격은 그 화면을 본 값이고, 결제할 때 달라질 수 있습니다."
        items={discoveries}
      />
      <ProductShelf
        id="best"
        heading="베스트"
        lead="같은 목록에서 주문 수가 많은 상품입니다. 재고와 가격은 상품 페이지에서 다시 확인하세요."
        items={bestsellers}
      />

      <section className="mx-auto max-w-6xl px-4 pb-4" aria-labelledby="guide-heading">
        <h2 id="guide-heading" className="text-3xl font-semibold">
          안내
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <a
              href="#products"
              className="flex h-full flex-col rounded-card border border-line bg-surface p-5 hover:border-primary"
            >
              <span className="text-sm font-medium text-primary">상품</span>
              <span className="mt-2 text-xl font-semibold">상품카테고리</span>
              <span className="mt-2 text-sm leading-relaxed text-muted">분류를 누르면 그 분류의 상품 6개가 나옵니다.</span>
            </a>
          </li>
          {listedGuides.map((guide) => (
            <li key={guide.slug}>
              <Link
                to="/guide/$slug"
                params={{ slug: guide.slug }}
                className="flex h-full flex-col rounded-card border border-line bg-surface p-5 hover:border-primary"
              >
                <span className="text-sm font-medium text-primary">{guide.nav}</span>
                <span className="mt-2 text-xl font-semibold">{guide.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-muted">{guide.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="mx-auto max-w-6xl scroll-mt-32 px-4 pb-14" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-3xl font-semibold">
          자주하는 질문
        </h2>
        <div className="mt-6 divide-y divide-line rounded-card border border-line bg-surface">
          {faqs.map((item) => (
            <Faq key={item.q} q={item.q} a={item.a} />
          ))}
          {articles.map((article) => (
            <Faq key={article.slug} q={article.title} a={article.description} slug={article.slug} />
          ))}
        </div>
      </section>
    </Shell>
  );
}

function Faq({ q, a, slug }: { q: string; a: string; slug?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex items-center gap-2 px-5 py-2">
        {slug ? (
          <Link to="/read/$slug" params={{ slug }} className="min-w-0 flex-1 py-2 font-medium hover:text-primary">
            {q}
          </Link>
        ) : (
          <button
            type="button"
            className="min-w-0 flex-1 py-2 text-left font-medium"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {q}
          </button>
        )}
        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center"
          aria-expanded={open}
          aria-label={open ? `${q} 접기` : `${q} 답 열기`}
          onClick={() => setOpen((value) => !value)}
        >
          <ChevronDown aria-hidden className={open ? "rotate-180" : ""} />
        </button>
      </div>
      <p className={open ? "px-5 pb-4 text-sm leading-relaxed text-muted" : "hidden px-5 pb-4 text-sm leading-relaxed text-muted"}>{a}</p>
    </div>
  );
}
