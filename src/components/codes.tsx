import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { AFFILIATE_LINK } from "@/lib/affiliate";
import {
  applySteps,
  codesAreSample,
  failNotes,
  formatRange,
  payDeals,
  promoCodes,
  quoteDeal,
  statusLabel,
  statusOf,
  usdPresets,
  wonPresets,
  type CodeStatus,
} from "@/lib/codes";

type Filter = "open" | "all" | "expired";

export function CodeBoard({ embedded = false }: { embedded?: boolean }) {
  const [filter, setFilter] = useState<Filter>("open");
  const [copied, setCopied] = useState<string | null>(null);

  const rows = promoCodes
    .map((item) => ({ ...item, status: statusOf(item.startsAt, item.endsAt) }))
    .filter((item) => {
      if (filter === "expired") return item.status === "expired";
      if (filter === "open") return item.status !== "expired";
      return true;
    });

  async function copyCode(id: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(id);
    window.setTimeout(() => setCopied((current) => (current === id ? null : current)), 1600);
  }

  return (
    <section id={embedded ? undefined : "codes"} className={embedded ? "mt-8" : "mx-auto max-w-6xl scroll-mt-32 px-4 py-10"}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">복슬복슬 새해특가</p>
          <h2 className="mt-1 text-3xl font-semibold">할인코드</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            확인일 2027-01-02. 기간은 한국시간 1월 1일 0시부터 1월 7일 23시 59분까지입니다. 공식 코드는 원화와 달러를 같이 적었습니다. 결제 화면 통화에 맞는 줄을 보세요. 커뮤니티·제휴 코드는 달러만 확인됐습니다. 결제 할인은 아래 칸에 따로 있습니다.
          </p>
        </div>
        <div className="flex gap-2" role="tablist" aria-label="코드 상태">
          <FilterButton current={filter} value="open" onSelect={setFilter}>
            사용 가능
          </FilterButton>
          <FilterButton current={filter} value="all" onSelect={setFilter}>
            전체
          </FilterButton>
          <FilterButton current={filter} value="expired" onSelect={setFilter}>
            만료
          </FilterButton>
        </div>
      </div>

      {codesAreSample ? (
        <p className="mt-4 rounded-card border border-line bg-primary-soft px-4 py-3 text-sm leading-relaxed text-ink">
          화면 예시입니다. PREVIEW, ENDED로 시작하는 코드와 금액은 실제 할인이 아닙니다. 실제 코드를 주시면 이 목록만 바꿉니다. 기간이 지나면 만료로 갈라집니다.
        </p>
      ) : null}

      {rows.length === 0 ? (
        <p className="mt-4 rounded-card border border-line bg-surface px-5 py-8 text-muted">이 탭에는 코드가 없습니다.</p>
      ) : (
        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <ul className="space-y-3">
            {rows.map((item) => (
              <li key={item.id} className="rounded-card border border-line bg-surface p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={item.status} />
                      <span className="text-xs text-muted">{item.scope}</span>
                    </div>
                    <p className="mt-2 text-lg font-semibold">
                      {item.alt ? `원화 ${item.min} 구매 시 ${item.off}` : `${item.min} 구매 시 ${item.off}`}
                    </p>
                    {item.alt ? <p className="mt-1 text-sm font-medium">{item.alt}</p> : null}
                    <p className="mt-1 text-sm text-muted">
                      {item.event} · {formatRange(item.startsAt, item.endsAt)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-12 min-w-36 items-center justify-center rounded-2xl bg-primary-soft px-4 font-semibold tracking-wide text-primary">
                      {item.code}
                    </span>
                    <a
                      href={AFFILIATE_LINK}
                      target="_blank"
                      rel="sponsored noreferrer"
                      className="inline-flex h-12 items-center rounded-full border border-line px-4 text-sm font-semibold"
                    >
                      알리에서 쓰기
                    </a>
                    <button
                      type="button"
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-on-primary"
                      onClick={() => copyCode(item.id, item.code)}
                    >
                      {copied === item.id ? <Check aria-hidden size={16} /> : <Copy aria-hidden size={16} />}
                      {copied === item.id ? "복사됨" : "복사"}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <DealCalculator copied={copied} onCopy={copyCode} />
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {copied ? "코드를 복사했습니다." : ""}
      </p>

      <h3 className="mt-10 text-xl font-semibold">결제 할인</h3>
      <p className="mt-1 text-sm text-muted">코드가 없습니다. 결제 수단이 조건에 맞을 때만 금액이 줄어듭니다.</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {payDeals
          .map((deal) => ({ ...deal, status: statusOf(deal.startsAt, deal.endsAt) }))
          .filter((deal) => deal.status !== "expired")
          .map((deal) => (
            <li key={deal.id} className="rounded-card border border-line bg-surface p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{deal.name}</p>
                <StatusBadge status={deal.status} />
              </div>
              <p className="mt-2 text-lg font-semibold">
                {deal.min} · {deal.off}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {deal.scope} · {formatRange(deal.startsAt, deal.endsAt)}
              </p>
            </li>
          ))}
      </ul>

      <h3 className="mt-10 text-xl font-semibold">적용 방법</h3>
      <ol className="mt-3 grid gap-3 sm:grid-cols-3">
        {applySteps.map((step, index) => (
          <li key={step.title} className="rounded-card border border-line bg-surface p-4">
            <p className="text-sm font-semibold text-primary">{index + 1}</p>
            <p className="mt-1 font-semibold">{step.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <ul className="mt-3 flex flex-wrap gap-2">
        {failNotes.map((note) => (
          <li key={note} className="rounded-full border border-line bg-surface px-3 py-2 text-sm text-muted">
            안 될 때 · {note}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        제휴 활동으로 수수료를 받을 수 있습니다. 가격과 코드 적용 여부는 알리익스프레스 결제 화면이 기준입니다.
      </p>
    </section>
  );
}

function DealCalculator({ copied, onCopy }: { copied: string | null; onCopy: (id: string, code: string) => void }) {
  const [currency, setCurrency] = useState<"krw" | "usd">("krw");
  const [amount, setAmount] = useState("100000");
  const presets = currency === "krw" ? wonPresets : usdPresets;
  const quote = quoteDeal(Number(amount.replace(/,/g, "")), currency);
  const payNote = currency === "krw" && Number(amount.replace(/,/g, "")) >= 100000;

  return (
    <aside className="order-first rounded-card border border-line bg-surface p-4 lg:sticky lg:top-28 lg:order-none">
      <h3 className="text-lg font-semibold">10만 원이면 얼마 할인?</h3>
      <p className="mt-1 text-sm text-muted">금액에 맞는 코드 하나만 고릅니다. 한 주문에 코드는 하나뿐입니다.</p>
      <div className="mt-3 flex gap-2" role="group" aria-label="통화">
        {(
          [
            ["krw", "원"],
            ["usd", "달러"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={currency === value}
            onClick={() => {
              setCurrency(value);
              setAmount(value === "krw" ? "100000" : "78");
            }}
            className={
              currency === value
                ? "h-10 rounded-full bg-primary px-4 text-sm font-medium text-on-primary"
                : "h-10 rounded-full border border-line px-4 text-sm"
            }
          >
            {label}
          </button>
        ))}
      </div>
      <label className="mt-3 block text-sm font-medium" htmlFor="deal-amount">
        구매 금액
      </label>
      <input
        id="deal-amount"
        inputMode="decimal"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        className="mt-1 h-12 w-full rounded-2xl border border-line bg-bg px-4 text-lg font-semibold"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setAmount(String(preset))}
            className="h-9 rounded-full border border-line px-3 text-sm"
          >
            {currency === "krw" ? `${preset / 10000}만` : `$${preset}`}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold leading-relaxed" aria-live="polite">
        {quote.text}
      </p>
      {quote.ready ? (
        <button
          type="button"
          className="mt-3 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-on-primary"
          onClick={() => onCopy(`calc-${quote.code}`, quote.code)}
        >
          {copied === `calc-${quote.code}` ? <Check aria-hidden size={16} /> : <Copy aria-hidden size={16} />}
          {copied === `calc-${quote.code}` ? "복사됨" : `${quote.code} 복사`}
        </button>
      ) : null}
      {payNote ? (
        <p className="mt-3 text-xs leading-relaxed text-muted">
          네이버페이는 코드가 아닙니다. 조건이 맞으면 10만 원 이상에서 7,000원이 더 줄어들 수 있습니다. 겹치는지는 결제 화면에서 확인하세요.
        </p>
      ) : null}
    </aside>
  );
}

function FilterButton({
  current,
  value,
  onSelect,
  children,
}: {
  current: Filter;
  value: Filter;
  onSelect: (value: Filter) => void;
  children: string;
}) {
  const active = current === value;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => onSelect(value)}
      className={
        active
          ? "h-11 rounded-full bg-primary px-4 text-sm font-medium text-on-primary"
          : "h-11 rounded-full border border-line bg-surface px-4 text-sm"
      }
    >
      {children}
    </button>
  );
}

function StatusBadge({ status }: { status: CodeStatus }) {
  const label = statusLabel(status);
  const className =
    status === "active"
      ? "rounded-full bg-primary px-3 py-1 text-xs font-semibold text-on-primary"
      : "rounded-full bg-bg px-3 py-1 text-xs font-semibold text-muted";
  return <span className={className}>{label}</span>;
}
