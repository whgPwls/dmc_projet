/** 1~5 편집자 지표를 점 5개로 표시 */
export function ScoreDots({ value, size = "sm" }: { value: number; size?: "sm" | "md" }) {
  const dot = size === "md" ? "size-[9px]" : "size-[7px]";
  return (
    <span className="flex gap-1" role="img" aria-label={`5점 중 ${value}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden className={`${dot} rounded-full ${i <= value ? "bg-ink" : "bg-line"}`} />
      ))}
    </span>
  );
}
