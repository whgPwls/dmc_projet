import { ArrowUpRight } from "lucide-react";
import type { Sourced } from "@/lib/types/common";
import { DataStatusBadge } from "./DataStatusBadge";

/** 표 아래에 붙이는 출처 목록. 같은 출처는 한 번만 보여주고, 샘플 항목이 남아 있으면 함께 알린다. */
export function SourceList({ items, className = "" }: { items: Sourced<unknown>[]; className?: string }) {
  const sources = [...new Map(items.flatMap((i) => (i.source ? [[i.source.name, i.source] as const] : []))).values()];
  const hasSample = items.some((i) => i.status === "sample");
  if (!sources.length && !hasSample) return null;

  return (
    <div className={`text-[12px] leading-5 text-muted ${className}`}>
      {sources.length > 0 && (
        <p>
          출처:{" "}
          {sources.map((s, idx) => (
            <span key={s.name}>
              {idx > 0 && " · "}
              {s.url ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold text-accent-ink underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent-ink"
                >
                  {s.name}
                  <ArrowUpRight aria-hidden size={12} strokeWidth={2.5} className="shrink-0" />
                  <span className="sr-only">(새 창)</span>
                </a>
              ) : (
                s.name
              )}
            </span>
          ))}{" "}
          (조사일 {sources.map((s) => s.retrievedAt).sort().at(-1)})
        </p>
      )}
      {hasSample && (
        <p className="mt-1 flex items-center gap-1.5">
          <DataStatusBadge status="sample" /> 표시된 항목은 출처를 확인하는 중인 예시 값입니다.
        </p>
      )}
    </div>
  );
}
