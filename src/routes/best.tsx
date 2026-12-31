import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { ProductShelf } from "@/components/products";
import { bestsellers } from "@/lib/content";
import { canonical, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";

const PATH = "/best";

export const Route = createFileRoute("/best")({
  component: BestPage,
  head: () => ({
    meta: [
      { title: "알리익스프레스 베스트 · 인기 상품 | 알리.com" },
      {
        name: "description",
        content: "알리익스프레스에서 주문 수가 많은 베스트 상품입니다. 재고와 가격은 상품 페이지에서 다시 확인합니다.",
      },
    ],
    links: [{ rel: "canonical", href: canonical(PATH) }],
    scripts: [
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "베스트", item: canonical(PATH) },
        ],
      }),
    ],
  }),
});

function BestPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-6xl px-4 pt-10">
        <nav className="text-sm text-muted" aria-label="경로">
          <Link to="/" className="hover:text-primary">
            홈
          </Link>
          <span aria-hidden> · </span>
          <span className="text-ink">베스트</span>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold">알리익스프레스 베스트</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          주문 수가 많은 상품입니다. 많이 팔렸다는 뜻이지, 오늘 최저가라는 뜻은 아닙니다. 후기 날짜와 옵션 가격을 상품 페이지에서 다시 봅니다.
        </p>
      </article>
      <ProductShelf
        id="best"
        heading="주문 수가 많은 상품"
        lead="재고와 가격은 상품 페이지에서 다시 확인하세요."
        items={bestsellers}
      />
    </Shell>
  );
}
