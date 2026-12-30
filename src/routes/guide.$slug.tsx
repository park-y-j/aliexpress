import { useEffect, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { ProductBoard } from "@/components/products";
import { CodeBoard } from "@/components/codes";
import { findGuide, listedGuides, type Block, type GuideSlug } from "@/lib/content";
import { articlesForGuide } from "@/lib/articles";
import { AFFILIATE_STORAGE_KEY, ALI_HOME, withAffiliate } from "@/lib/affiliate";
import { canonical, guideDocumentTitle, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";
import { SourceNote } from "@/components/sources";
import type { Guide } from "@/lib/content";

function guideLd(guide: Guide, path: string) {
  const steps = guide.blocks.find((block) => block.type === "steps");
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: guide.title, item: canonical(path) },
      ],
    },
  ];
  if (steps?.type === "steps") {
    graph.push({
      "@type": "HowTo",
      name: guideDocumentTitle(guide.slug, guide.title),
      description: guide.lead,
      inLanguage: "ko",
      step: steps.items.map((item, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: item.title,
        text: item.body,
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export const Route = createFileRoute("/guide/$slug")({
  beforeLoad: ({ params }) => {
    if (params.slug === "discount") {
      throw redirect({ to: "/", hash: "codes" });
    }
  },
  component: GuidePage,
  head: ({ params }) => {
    const guide = findGuide(params.slug);
    const title = guide ? `${guideDocumentTitle(params.slug, guide.title)} · 알리.com` : "가이드를 찾을 수 없음";
    const path = `/guide/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: guide?.lead ?? "요청한 안내를 찾지 못했습니다." },
      ],
      links: [{ rel: "canonical", href: canonical(path) }],
      scripts: guide ? [jsonLdScript(guideLd(guide, path))] : [],
    };
  },
});

function GuidePage() {
  const { slug } = Route.useParams();
  const guide = findGuide(slug);
  const affiliate = useAffiliateCode();

  if (!guide) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="text-3xl font-semibold">없는 안내입니다</h1>
          <p className="mt-3 text-muted">배송, 반품, 환불, 직구안내 중에서 선택하세요.</p>
          <Link to="/" className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-5 font-semibold text-on-primary">
            홈으로
          </Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <article className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold text-muted">안내</p>
          <nav className="mt-3 flex gap-2 overflow-x-auto lg:flex-col" aria-label="다른 가이드">
            <Link
              to="/"
              hash="products"
              className="shrink-0 rounded-full border border-line px-3 py-2 text-sm lg:rounded-2xl"
            >
              상품카테고리
            </Link>
            {listedGuides.map((item) => (
              <Link
                key={item.slug}
                to="/guide/$slug"
                params={{ slug: item.slug }}
                className="shrink-0 rounded-full border border-line px-3 py-2 text-sm lg:rounded-2xl"
                activeProps={{
                  className:
                    "shrink-0 rounded-full border border-primary bg-primary-soft px-3 py-2 text-sm font-medium text-primary lg:rounded-2xl",
                }}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </aside>
        <div>
          <p className="text-sm font-semibold text-primary">알리익스프레스 · {guide.nav}</p>
          <h1 className="mt-2 text-4xl font-semibold">{guide.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{guide.lead}</p>
          {guide.slug === "jikgu" ? <AffiliateBox code={affiliate.code} onSave={affiliate.save} /> : null}
          <SourceNote />
          {guide.slug === "discount" ? <CodeBoard embedded /> : null}
          <div className="mt-8 space-y-6">
            {guide.blocks.map((block, index) => (
              <BlockView key={index} block={block} official={officialLink(guide.slug, affiliate.code)} />
            ))}
          </div>
          <RelatedArticles slug={guide.slug} />
        </div>
      </article>
      {guide.slug === "products" ? <ProductBoard heading="예시 상품" /> : null}
    </Shell>
  );
}

function RelatedArticles({ slug }: { slug: GuideSlug }) {
  const list = articlesForGuide(slug);
  if (list.length === 0) return null;
  return (
    <section className="mt-10" aria-labelledby="related-articles">
      <h2 id="related-articles" className="text-xl font-semibold">
        이 안내와 이어지는 글
      </h2>
      <ul className="mt-3 grid gap-3">
        {list.map((article) => (
          <li key={article.slug}>
            <Link
              to="/read/$slug"
              params={{ slug: article.slug }}
              className="block rounded-card border border-line bg-surface p-4 hover:border-primary"
            >
              <span className="font-semibold">{article.title}</span>
              <span className="mt-1 block text-sm text-muted">{article.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const ORDER_PAGE = "https://ko.aliexpress.com/p/order/index.html";

function useAffiliateCode() {
  const [code, setCode] = useState("");
  useEffect(() => {
    setCode(localStorage.getItem(AFFILIATE_STORAGE_KEY) ?? "");
  }, []);
  function save(next: string) {
    const value = next.trim();
    setCode(value);
    if (value) localStorage.setItem(AFFILIATE_STORAGE_KEY, value);
    else localStorage.removeItem(AFFILIATE_STORAGE_KEY);
  }
  return { code, save };
}

function AffiliateBox({ code, onSave }: { code: string; onSave: (value: string) => void }) {
  const [draft, setDraft] = useState(code);
  useEffect(() => {
    setDraft(code);
  }, [code]);
  const href = withAffiliate(code);
  return (
    <form
      className="mt-5 rounded-card border border-line bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(draft);
      }}
    >
      <div className="flex flex-wrap items-end gap-2">
        <label className="min-w-48 flex-1 text-sm font-semibold">
          제휴 코드
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="코드 또는 제휴 링크"
            className="mt-1 h-12 w-full rounded-2xl border border-line bg-bg px-3 font-normal"
            autoComplete="off"
          />
        </label>
        <button type="submit" className="h-12 rounded-2xl bg-primary px-4 font-semibold text-on-primary">
          적용
        </button>
        <a href={href} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center text-sm font-semibold text-primary underline">
          공식 홈 바로가기
        </a>
      </div>
      <p className="mt-2 text-sm text-muted">비우면 {ALI_HOME} 으로 이동합니다. 코드는 이 브라우저에 저장됩니다.</p>
    </form>
  );
}

function officialLink(slug: GuideSlug, code = "") {
  if (slug === "return") return { label: "반품 바로가기", href: ORDER_PAGE };
  if (slug === "refund") return { label: "환불 바로가기", href: ORDER_PAGE };
  if (slug === "jikgu") return { label: "공식 홈 바로가기", href: withAffiliate(code) };
  return null;
}

function BlockView({ block, official }: { block: Block; official: { label: string; href: string } | null }) {
  if (block.type === "p") {
    return <p className="leading-relaxed text-muted">{block.text}</p>;
  }
  if (block.type === "notes") {
    return (
      <ul className="space-y-2 rounded-card border border-line bg-surface p-5">
        {block.items.map((item) => (
          <li key={item} className="text-sm leading-relaxed text-muted">
            {item}
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "steps") {
    return (
      <ol className="space-y-3">
        {block.items.map((item, index) => (
          <li key={item.title} className="rounded-card border border-line bg-surface p-5">
            <p className="text-sm font-semibold text-primary">{index + 1}</p>
            <div className="mt-1 flex items-start justify-between gap-3">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              {official ? (
                <a
                  href={official.href}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 pt-1 text-sm font-semibold text-primary underline"
                >
                  {official.label}
                </a>
              ) : null}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className="overflow-x-auto rounded-card border border-line bg-surface">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <caption className="px-4 py-3 text-left font-medium">{block.caption}</caption>
        <thead className="border-y border-line text-muted">
          <tr>
            {block.headers.map((header) => (
              <th key={header} className="px-4 py-3 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]} className="border-b border-line last:border-0">
              {row.map((cell) => (
                <td key={cell} className="px-4 py-3 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
