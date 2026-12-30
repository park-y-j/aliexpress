import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { articleFaqLd, findArticle, guideBySlug, linkedArticles } from "@/lib/articles";
import type { GuideSlug } from "@/lib/content";
import { canonical } from "@/lib/seo";
import { ALI_HELP } from "@/lib/affiliate";
import { SourceNote } from "@/components/sources";

export const Route = createFileRoute("/read/$slug")({
  component: ArticlePage,
  head: ({ params }) => {
    const article = findArticle(params.slug);
    if (!article) {
      return { meta: [{ title: "글을 찾을 수 없음 · 알리 직구 가이드" }] };
    }
    return {
      meta: [
        { title: `${article.title} · 알리.com` },
        { name: "description", content: article.description },
      ],
      links: [{ rel: "canonical", href: canonical(`/read/${article.slug}`) }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(articleFaqLd(article)),
        },
      ],
    };
  },
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = findArticle(slug);

  if (!article) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="text-3xl font-semibold">없는 글입니다</h1>
          <Link to="/" hash="faq" className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-5 font-semibold text-on-primary">
            자주하는 질문
          </Link>
        </div>
      </Shell>
    );
  }

  const related = linkedArticles(article.slug);
  const pillars = [article.pillar, ...article.also];

  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-10">
        <nav className="text-sm text-muted" aria-label="경로">
          <Link to="/" className="hover:text-primary">
            홈
          </Link>
          <span aria-hidden> · </span>
          <Link to="/" hash="faq" className="hover:text-primary">
            자주하는 질문
          </Link>
          <span aria-hidden> · </span>
          <span className="text-ink">{article.title}</span>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold leading-tight">{article.title}</h1>
        {article.slug === "support" ? (
          <a
            href={ALI_HELP}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-primary underline"
          >
            고객센터 바로가기
          </a>
        ) : null}
        <p className="mt-4 text-lg leading-relaxed text-muted">{article.description}</p>
        <p className="mt-3 text-sm text-muted">기준일 {article.updated}. 알리 화면과 관세 안내는 이 날짜 이후에도 바뀔 수 있습니다.</p>
        <SourceNote />

        <div className="mt-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-2xl font-semibold">{section.heading}</h2>
                {article.slug === "support" && section.heading === "어디가 고객센터인가" ? (
                  <a href={ALI_HELP} target="_blank" rel="noreferrer" className="shrink-0 pt-1 text-sm font-semibold text-primary underline">
                    고객센터 바로가기
                  </a>
                ) : null}
              </div>
              <p className="mt-3 leading-relaxed">{section.answer}</p>
              {section.points ? (
                <ul className="mt-3 space-y-2 rounded-card border border-line bg-surface p-5">
                  {section.points.map((point) => (
                    <li key={point} className="text-sm leading-relaxed text-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <section className="mt-10" aria-labelledby="article-faq">
          <h2 id="article-faq" className="text-2xl font-semibold">
            이 글의 질문
          </h2>
          <dl className="mt-4 divide-y divide-line rounded-card border border-line bg-surface">
            {article.questions.map((item) => (
              <div key={item.q} className="px-5 py-4">
                <dt className="font-medium">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10" aria-labelledby="pillar-links">
          <h2 id="pillar-links" className="text-xl font-semibold">
            관련 안내
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pillars.map((slug) => (
              <li key={slug}>
                <PillarLink slug={slug} />
              </li>
            ))}
          </ul>
        </section>

        {related.length > 0 ? (
          <section className="mt-8" aria-labelledby="see-also">
            <h2 id="see-also" className="text-xl font-semibold">
              이어 읽는 글
            </h2>
            <ul className="mt-3 grid gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/read/$slug"
                    params={{ slug: item.slug }}
                    className="block rounded-card border border-line bg-surface p-4 hover:border-primary"
                  >
                    <span className="font-semibold">{item.title}</span>
                    <span className="mt-1 block text-sm text-muted">{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </Shell>
  );
}

function PillarLink({ slug }: { slug: GuideSlug }) {
  if (slug === "discount") {
    return (
      <Link
        to="/"
        hash="codes"
        className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium hover:border-primary"
      >
        특가·쿠폰
      </Link>
    );
  }
  if (slug === "products") {
    return (
      <Link
        to="/"
        hash="products"
        className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium hover:border-primary"
      >
        상품카테고리
      </Link>
    );
  }
  const guide = guideBySlug(slug);
  if (!guide) return null;
  return (
    <Link
      to="/guide/$slug"
      params={{ slug }}
      className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium hover:border-primary"
    >
      {guide.title}
    </Link>
  );
}
