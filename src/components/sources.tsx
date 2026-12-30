import { SITE_UPDATED, sources } from "@/lib/seo";

export function SourceNote({ label = "안내 기준일" }: { label?: string }) {
  return (
    <div className="mt-4 rounded-card border border-line bg-surface p-4 text-sm leading-relaxed text-muted">
      <p>
        {label} {SITE_UPDATED}. 화면 문구와 세금 기준은 이 날짜 뒤에도 바뀔 수 있습니다. 주문, 결제, 통관은 아래 공식 화면에서 다시 확인하세요.
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
        {sources.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="underline hover:text-primary" rel="noreferrer" target="_blank">
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
