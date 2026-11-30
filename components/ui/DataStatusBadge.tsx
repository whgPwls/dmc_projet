import type { DataStatus } from "@/lib/types/common";

const styles: Record<DataStatus, { label: string; className: string; title: string }> = {
  sample: {
    label: "샘플",
    className: "bg-status-sample-bg text-status-sample",
    title: "아직 출처를 확인하지 못한 예시 값입니다. 실제 가격이나 통계가 아닙니다.",
  },
  estimate: {
    label: "추정",
    className: "bg-subtle text-muted",
    title: "출처를 근거로 한 추정치입니다.",
  },
  verified: {
    label: "출처 확인",
    className: "bg-status-verified-bg text-status-verified",
    title: "출처에서 확인한 값입니다.",
  },
};

export function DataStatusBadge({
  status,
  className = "",
}: {
  status: DataStatus;
  className?: string;
}) {
  const s = styles[status];
  return (
    <span
      title={s.title}
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wide ${s.className} ${className}`}
    >
      {s.label}
      <span className="sr-only"> — {s.title}</span>
    </span>
  );
}
