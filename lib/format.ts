import type { Range } from "./types/common";

/** 1,060,000 → "106만" (만원 단위 반올림) */
export function manwon(n: number): string {
  return `${Math.round(n / 10_000).toLocaleString("ko-KR")}만`;
}

/** { min: 250000, max: 450000 } → "25만~45만원" */
export function wonRange(r: Range): string {
  return `${manwon(r.min)}~${manwon(r.max)}원`;
}

export function nightsLabel(nights: number): string {
  return `${nights}박 ${nights + 1}일`;
}
