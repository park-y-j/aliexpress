import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { articles } from "@/lib/articles";
import { faqs } from "@/lib/content";
import { canonical, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";

const PATH = "/faq";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () => ({
    meta: [
      { title: "알리익스프레스 자주하는 질문 · 직구 배송 반품 | 알리.com" },
      {
        name: "description",
        content:
          "알리익스프레스 직구에서 자주 나오는 질문입니다. 할인코드, 배송, 반품, 환불, 관세, 고객센터를 질문별로 나눴습니다.",
      },
    ],
    links: [{ rel: "canonical", href: canonical(PATH) }],
    scripts: [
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
      jsonLdScript({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "자주하는 질문", item: canonical(PATH) },
        ],
      }),
    ],
  }),
});

function FaqPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-10">
        <nav className="text-sm text-muted" aria-label="경로">
          <Link to="/" className="hover:text-primary">
            홈
          </Link>
          <span aria-hidden> · </span>
          <span className="text-ink">자주하는 질문</span>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold">알리익스프레스 자주하는 질문</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          알리 직구에서 주문 전에 많이 묻는 내용입니다. 계정, 결제, 배송, 반품, 환불은 알리익스프레스에서 직접 하고, 이 페이지는 그 화면을 어디를 보면 되는지 안내합니다.
        </p>
        <div className="mt-8 divide-y divide-line rounded-card border border-line bg-surface">
          {faqs.map((item) => (
            <div key={item.q} className="px-5 py-4">
              <h2 className="text-lg font-semibold">{item.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.a}</p>
            </div>
          ))}
          {articles.map((article) => (
            <div key={article.slug} className="px-5 py-4">
              <h2 className="text-lg font-semibold">
                <Link to="/read/$slug" params={{ slug: article.slug }} className="hover:text-primary">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{article.description}</p>
            </div>
          ))}
        </div>
      </article>
    </Shell>
  );
}
