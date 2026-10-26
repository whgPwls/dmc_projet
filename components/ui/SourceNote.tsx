import type { Sourced } from "@/lib/types/common";
import { DataStatusBadge } from "./DataStatusBadge";

/** Sourced 값 아래에 붙이는 상태 배지 + 출처·조사일 한 줄 */
export function SourceNote({ data, className = "" }: { data: Sourced<unknown>; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted ${className}`}>
      <DataStatusBadge status={data.status} />
      {data.source ? (
        <span>
          출처:{" "}
          {data.source.url ? (
            <a href={data.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
              {data.source.name}
            </a>
          ) : (
            data.source.name
          )}{" "}
          · 조사일 {data.source.retrievedAt}
        </span>
      ) : (
        <span>{data.note ?? "실제 정보가 아닌 화면 예시 값"}</span>
      )}
    </p>
  );
}
