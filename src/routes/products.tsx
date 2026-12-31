import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { catalog } from "@/lib/catalog";
import { categoryCopy } from "@/lib/category-copy";
import { canonical, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";

const PATH = "/products";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "알리익스프레스 상품 카테고리 · 전자 패션 뷰티 | 알리.com" },
      {
        name: "description",
        content:
          "알리익스프레스 상품을 전자, 휴대폰, 패션, 뷰티, 홈, 주방, 자동차, 캠핑으로 나눠 보여 줍니다. 분류를 누르면 그 상품 6개가 나옵니다.",
      },
    ],
    links: [{ rel: "canonical", href: canonical(PATH) }],
    scripts: [
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "상품 카테고리", item: canonical(PATH) },
        ],
      }),
    ],
  }),
});

function ProductsPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-6xl px-4 py-10">
        <nav className="text-sm text-muted" aria-label="경로">
          <Link to="/" className="hover:text-primary">
            홈
          </Link>
          <span aria-hidden> · </span>
          <span className="text-ink">상품 카테고리</span>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold">알리익스프레스 상품 카테고리</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          알리에서 자주 찾는 상품을 여덟 분류로 나눴습니다. 분류를 누르면 그 안의 상품 6개와, 그 검색어로 볼 때 먼저 확인할 점이 나옵니다.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {catalog.map((item) => (
            <li key={item.slug}>
              <Link
                to="/category/$slug"
                params={{ slug: item.slug }}
                className="block rounded-card border border-line bg-surface p-5 hover:border-primary"
              >
                <span className="text-xl font-semibold">{categoryCopy[item.slug]?.label ?? item.name}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{categoryCopy[item.slug]?.lead}</span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </Shell>
  );
}
