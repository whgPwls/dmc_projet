import { ArrowUpRight } from "lucide-react";
import { costLabels, estimateTripCost, type CostKey, type DestinationCosts } from "@/data/travel/details";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { SourceNote } from "@/components/ui/SourceNote";
import { nightsLabel, wonRange } from "@/lib/format";
import { siteConfig } from "@/lib/site";

const tones = ["bg-ink", "bg-ink/65", "bg-ink/40", "bg-ink/20"];

/** 항공권·숙소 항목에만 제휴 예약 링크를 붙인다 (lib/site.ts bookingLinks) */
const bookingLinkFor: Partial<Record<CostKey, string>> = {
  flight: siteConfig.bookingLinks.flight,
  stay: siteConfig.bookingLinks.stay,
};

/** 1인 기준 항목별 비용과 합계. 막대는 각 항목 범위의 중간값 비율이다. */
export function CostBreakdown({ costs, nights }: { costs: DestinationCosts; nights: number }) {
  const { items, total } = estimateTripCost(costs, nights);
  const allSample = items.every((i) => i.status === "sample");
  const mid = (r: { min: number; max: number }) => (r.min + r.max) / 2;
  const totalMid = mid(total);

  return (
    <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[13px] text-muted">1인 · {nightsLabel(nights)} 기준 예상 경비</p>
          <p className="mt-1 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-[-0.04em] tabular-nums">
            약 {wonRange(total)}
          </p>
        </div>
        {allSample && <DataStatusBadge status="sample" className="mt-1" />}
      </div>

      <div className="mt-6 flex h-2 overflow-hidden bg-subtle" aria-hidden>
        {items.map((i, idx) => (
          <span key={i.key} className={tones[idx]} style={{ width: `${(mid(i.total) / totalMid) * 100}%` }} />
        ))}
      </div>

      <table className="mt-6 w-full text-left text-[14px]">
        <caption className="sr-only">항목별 1인 예상 비용</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">항목</th>
            <th scope="col">계산</th>
            <th scope="col">소계</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {items.map((i, idx) => {
            const { label, unit } = costLabels[i.key];
            return (
              <tr key={i.key} className="align-top">
                <th scope="row" className="py-3.5 pr-3 font-semibold whitespace-nowrap">
                  <span aria-hidden className={`mr-2.5 inline-block h-2 w-3 ${tones[idx]}`} />
                  {label}
                </th>
                <td className="py-3.5 pr-3 text-muted">
                  {unit} {wonRange(i.unit)}
                  {i.multiplier > 1 && ` × ${i.multiplier}`}
                  {!allSample && <SourceNote data={costs[i.key]} className="mt-1.5" />}
                  {bookingLinkFor[i.key] && (
                    <a
                      href={bookingLinkFor[i.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex h-8 items-center gap-1 rounded-full bg-ink px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-black"
                    >
                      예약하러 가기
                      <ArrowUpRight aria-hidden size={14} />
                    </a>
                  )}
                </td>
                <td className="py-3.5 text-right font-semibold whitespace-nowrap tabular-nums">{wonRange(i.total)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="mt-4 text-[12px] leading-5 text-muted">
        숙박은 2인 1실 기준 1인 몫, 식비·교통·관광은 {nights + 1}일 기준입니다. 쇼핑·입장권 등 개인 지출은 포함하지 않습니다.
        {allSample && " 표시된 금액은 실제 가격이 아닌 화면 예시 값입니다."}
      </p>
    </div>
  );
}
