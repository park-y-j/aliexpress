import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { CodeBoard } from "@/components/codes";
import { canonical, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";

const PATH = "/codes";
const TITLE = "알리익스프레스 할인코드";

export const Route = createFileRoute("/codes")({
  component: CodesPage,
  head: () => ({
    meta: [
      { title: `${TITLE} · 쿠폰 적용 | 알리.com` },
      {
        name: "description",
        content:
          "알리익스프레스 할인코드와 쿠폰을 결제창에 넣는 방법. 최소 금액, 기간, 적용이 안 되는 경우를 따로 안내합니다. 가격은 알리 결제 화면이 기준입니다.",
      },
    ],
    links: [{ rel: "canonical", href: canonical(PATH) }],
    scripts: [
      jsonLdScript({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_ORIGIN}/` },
              { "@type": "ListItem", position: 2, name: TITLE, item: canonical(PATH) },
            ],
          },
          {
            "@type": "FAQPage",
            inLanguage: "ko",
            mainEntity: [
              {
                "@type": "Question",
                name: "알리익스프레스 할인코드는 어디에 넣나",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "상품을 장바구니에 담은 뒤 결제 화면의 코드 칸에 붙여 넣습니다. 상품 페이지의 쿠폰 받기와는 칸이 다릅니다.",
                },
              },
              {
                "@type": "Question",
                name: "알리 할인코드가 적용되지 않으면",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "최소 금액, 기간, 세일 상품만 되는 조건, 배송 국가가 안 맞으면 거절됩니다. 줄어든 금액이 보이기 전에는 결제하지 않습니다.",
                },
              },
            ],
          },
        ],
      }),
    ],
  }),
});

function CodesPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-6xl px-4 pt-10">
        <nav className="text-sm text-muted" aria-label="경로">
          <Link to="/" className="hover:text-primary">
            홈
          </Link>
          <span aria-hidden> · </span>
          <span className="text-ink">{TITLE}</span>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold">{TITLE}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          알리 할인코드는 결제창에 직접 넣는 글자입니다. 스토어 쿠폰을 받는 것과 다릅니다. 코드를 복사한 뒤 장바구니에서 결제 화면으로 가 붙여 넣고, 줄어든 금액을 확인한 다음 결제합니다.
        </p>
      </article>
      <div className="mx-auto max-w-6xl px-4 pb-10">
        <CodeBoard embedded />
      </div>
    </Shell>
  );
}
