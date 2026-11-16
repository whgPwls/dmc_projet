import {
  ADVISORY_CHECKED_AT,
  advisoryGuide,
  advisoryName,
  isSeriousAdvisory,
  type TravelAdvisory,
} from "@/data/travel/advisories";

/** 단계별 색: 3·4단계는 강조색, 2단계·특별여행주의보는 주의색, 1단계 이하는 중립색 */
function tone(a: TravelAdvisory) {
  if (a.level >= 3) return { box: "border-accent/40 bg-accent-soft text-accent-ink", pill: "bg-accent-soft text-accent-ink" };
  if (isSeriousAdvisory(a)) return { box: "border-status-sample/30 bg-status-sample-bg text-status-sample", pill: "bg-status-sample-bg text-status-sample" };
  return { box: "border-line bg-subtle text-muted", pill: "bg-subtle text-muted" };
}

/**
 * 여행지 상세용 외교부 여행경보 안내. 확인 날짜와 외교부 페이지 링크를 항상 함께 보여준다.
 * 2단계 이상·특별여행주의보는 눈에 띄는 경고 상자로, 그 밖에는 한 줄 안내로 표시한다.
 */
export function AdvisoryNotice({ advisory, name, className = "" }: { advisory: TravelAdvisory; name: string; className?: string }) {
  const t = tone(advisory);
  const source = (
    <>
      {ADVISORY_CHECKED_AT} 확인 ·{" "}
      <a href={advisory.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-80">
        외교부 해외안전여행에서 확인
      </a>
    </>
  );

  if (isSeriousAdvisory(advisory)) {
    return (
      <aside role="note" aria-label={`${name} 외교부 여행경보`} className={`rounded-card border px-5 py-4 ${t.box} ${className}`}>
        <p className="text-[15px] font-bold">
          외교부 여행경보 {advisoryName(advisory)} <span className="font-medium">· {advisory.area}</span>
        </p>
        <p className="mt-1 text-[14px] leading-6">{advisoryGuide(advisory)} 여행 계획 전 최신 경보를 반드시 확인하세요.</p>
        <p className="mt-2 text-[12px]">{source}</p>
      </aside>
    );
  }

  return (
    <p className={`text-[12px] leading-5 text-muted ${className}`}>
      <span className="font-semibold text-ink/80">외교부 여행경보</span> {advisoryName(advisory)}
      {advisory.level > 0 && ` (${advisory.area})`} · {source}
    </p>
  );
}

/** 목록·추천·비교 카드용 작은 표시. 2단계 이상·특별여행주의보일 때만 보여준다. */
export function AdvisoryBadge({ advisory, className = "" }: { advisory: TravelAdvisory; className?: string }) {
  if (!isSeriousAdvisory(advisory)) return null;
  return (
    <span
      title={`외교부 여행경보 ${advisoryName(advisory)} (${advisory.area}) · ${ADVISORY_CHECKED_AT} 확인`}
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-normal normal-case ${tone(advisory).pill} ${className}`}
    >
      여행경보 {advisoryName(advisory)}
    </span>
  );
}
