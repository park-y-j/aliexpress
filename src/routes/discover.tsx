import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { ProductShelf } from "@/components/products";
import { discoveries } from "@/lib/content";
import { canonical, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";

const PATH = "/discover";

export const Route = createFileRoute("/discover")({
  component: DiscoverPage,
  head: () => ({
    meta: [
      { title: "알리익스프레스 오늘의 발견 · 추천 상품 | 알리.com" },
      {
        name: "description",
        content:
          "알리익스프레스 한국 홈에서 새로 보이는 추천 상품입니다. 가격은 그 화면을 본 값이고, 결제할 때 달라질 수 있습니다.",
      },
    ],
    links: [{ rel: "canonical", href: canonical(PATH) }],
    scripts: [
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "오늘의 발견", item: canonical(PATH) },
        ],
      }),
    ],
  }),
});

function DiscoverPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-6xl px-4 pt-10">
        <nav className="text-sm text-muted" aria-label="경로">
          <Link to="/" className="hover:text-primary">
            홈
          </Link>
          <span aria-hidden> · </span>
          <span className="text-ink">오늘의 발견</span>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold">알리익스프레스 오늘의 발견</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          알리익스프레스 한국 홈의 추천 칸에 새로 나온 상품입니다. 인기순인 베스트와 다르고, 목록은 알리 화면이 바뀌면 같이 바뀝니다.
        </p>
      </article>
      <ProductShelf
        id="discover"
        heading="지금 보이는 상품"
        lead="가격은 그 화면을 본 값입니다. 결제 화면의 금액이 기준입니다."
        items={discoveries}
      />
    </Shell>
  );
}
