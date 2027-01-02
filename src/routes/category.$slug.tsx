import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { affiliateHref } from "@/lib/affiliate";
import { catalog } from "@/lib/catalog";
import { categoryCopy } from "@/lib/category-copy";
import { canonical, jsonLdScript, SITE_ORIGIN } from "@/lib/seo";

export const Route = createFileRoute("/category/$slug")({
  component: CategoryPage,
  head: ({ params }) => {
    const copy = categoryCopy[params.slug];
    const category = catalog.find((item) => item.slug === params.slug);
    const title = copy?.title ?? category?.name ?? "상품";
    const path = `/category/${params.slug}`;
    return {
      meta: [
        { title: `${title} | 알리.com` },
        { name: "description", content: copy?.description ?? "알리익스프레스 상품 분류." },
      ],
      links: [{ rel: "canonical", href: canonical(path) }],
      scripts: copy
        ? [
            jsonLdScript({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "홈", item: `${SITE_ORIGIN}/` },
                { "@type": "ListItem", position: 2, name: "상품 카테고리", item: canonical("/products") },
                { "@type": "ListItem", position: 3, name: title, item: canonical(path) },
              ],
            }),
          ]
        : [],
    };
  },
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const category = catalog.find((item) => item.slug === slug);
  const copy = categoryCopy[slug];

  if (!category || !copy) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="text-3xl font-semibold">없는 분류입니다</h1>
          <Link to="/products" className="mt-6 inline-flex h-12 items-center rounded-full bg-primary px-5 font-semibold text-on-primary">
            상품 카테고리
          </Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <article className="mx-auto max-w-6xl px-4 py-10">
        <nav className="text-sm text-muted" aria-label="경로">
          <Link to="/" className="hover:text-primary">
            홈
          </Link>
          <span aria-hidden> · </span>
          <Link to="/products" className="hover:text-primary">
            상품 카테고리
          </Link>
          <span aria-hidden> · </span>
          <span className="text-ink">{copy.label}</span>
        </nav>
        <h1 className="mt-4 text-4xl font-semibold">{copy.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{copy.lead}</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{copy.check}</p>
        <ul className="mt-8 grid grid-cols-2 gap-3">
          {category.items.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-card border border-line bg-surface">
              <a href={affiliateHref(item.href)} target="_blank" rel="sponsored noreferrer" className="block">
                <img src={item.image} alt="" width={640} height={640} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
                <div className="p-3">
                  <p className="line-clamp-2 text-sm font-semibold">{item.name}</p>
                  <p className="mt-2 text-sm font-semibold text-primary">{item.price}</p>
                  <p className="text-xs text-muted">{item.orders ? item.orders : "판매량 확인"}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">가격은 알리 화면을 본 값입니다. 결제 금액은 그 화면에서 다시 확인하세요.</p>
      </article>
    </Shell>
  );
}
