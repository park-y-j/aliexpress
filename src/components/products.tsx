import { useState } from "react";
import { Car, Headphones, Lamp, Shirt, Smartphone, Sparkles, Tent, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { affiliateHref } from "@/lib/affiliate";
import type { ShelfItem } from "@/lib/content";

const categoryIcons: Record<string, LucideIcon> = {
  electronics: Headphones,
  phone: Smartphone,
  fashion: Shirt,
  beauty: Sparkles,
  home: Lamp,
  kitchen: UtensilsCrossed,
  car: Car,
  camp: Tent,
};

function ordersLabel(raw: string) {
  return raw.replace(/(\d+)K\+/g, (_, digits: string) => {
    const value = Number(digits);
    return value >= 10 ? `${value / 10}만 건 이상` : `${value}천 건 이상`;
  });
}

export function HeroProducts() {
  const [slug, setSlug] = useState(catalog[0]?.slug ?? "");
  const current = catalog.find((item) => item.slug === slug) ?? catalog[0];
  if (!current) return null;

  return (
    <div id="products" className="scroll-mt-32 rounded-card border border-line bg-surface p-3">
      <div className="grid grid-cols-4 gap-2">
        {catalog.map((item) => {
          const selected = item.slug === current.slug;
          const Icon = categoryIcons[item.slug] ?? Headphones;
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => setSlug(item.slug)}
              aria-pressed={selected}
              className={
                selected
                  ? "flex flex-col items-center gap-1 rounded-2xl bg-primary-soft px-1 py-2 text-primary ring-2 ring-primary"
                  : "flex flex-col items-center gap-1 rounded-2xl px-1 py-2"
              }
            >
              <span className="grid size-12 place-items-center rounded-2xl border border-line bg-bg">
                <Icon aria-hidden size={22} />
              </span>
              <span className="block truncate text-center text-xs font-medium">{item.name}</span>
            </button>
          );
        })}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {current.items.map((item) => (
          <li key={item.id}>
            <a href={affiliateHref(item.href)} target="_blank" rel="sponsored noreferrer" className="block">
              <img src={item.image} alt="" width={640} height={640} decoding="async" className="aspect-square w-full rounded-xl object-cover" />
              <p className="mt-1 line-clamp-2 text-xs font-medium">{item.name}</p>
              <p className="text-xs font-semibold text-primary">{item.price}</p>
              <p className="text-[11px] text-muted">{item.orders ? ordersLabel(item.orders) : "판매량 확인"}</p>
            </a>
          </li>
        ))}
      </ul>
      <p className="px-1 pt-3 text-center text-xs text-muted">가격은 알리 검색 화면 기준입니다. 결제 화면에서 다시 확인하세요.</p>
    </div>
  );
}

export function ProductShelf({
  id,
  heading,
  lead,
  items,
}: {
  id: string;
  heading: string;
  lead: string;
  items: ShelfItem[];
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-32 px-4 py-10" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="text-3xl font-semibold">
        {heading}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{lead}</p>
      <p className="mt-1 text-xs text-muted">가격 확인일 2026-12-30. 결제 화면의 금액이 기준입니다.</p>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item) => (
          <li key={item.id} className="overflow-hidden rounded-card border border-line bg-surface">
            <a href={affiliateHref(item.href)} target="_blank" rel="sponsored noreferrer" className="block">
              <img src={item.image} alt="" width={640} height={640} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
              <div className="p-3">
                <p className="line-clamp-2 text-sm font-semibold">{item.name}</p>
                <p className="mt-1 text-xs text-muted">{item.note}</p>
                <p className="mt-2 text-sm font-semibold text-primary">{item.price}</p>
                <p className="text-xs text-muted">
                  주문 {ordersLabel(item.orders)}
                  {item.stars ? ` · ${item.stars}` : ""}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProductBoard({ heading }: { heading: string }) {
  const items = catalog.flatMap((category) => category.items.map((item) => ({ ...item, category: category.name })));
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-2xl font-semibold">{heading}</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.id} className="rounded-card border border-line bg-surface p-3">
            <a href={affiliateHref(item.href)} target="_blank" rel="sponsored noreferrer" className="block">
              <img src={item.image} alt="" width={640} height={640} loading="lazy" decoding="async" className="aspect-square w-full rounded-xl object-cover" />
              <p className="mt-2 text-xs text-muted">{item.category}</p>
              <p className="text-sm font-semibold">{item.name}</p>
              <p className="text-sm text-primary">{item.price}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
