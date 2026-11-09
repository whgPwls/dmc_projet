import type { Range } from "./types/common";

/** 1,060,000 → "106만" (만원 단위 반올림) */
export function manwon(n: number): string {
  return `${Math.round(n / 10_000).toLocaleString("ko-KR")}만`;
}

/** { min: 250000, max: 450000 } → "25만~45만원". 만원 단위로 반올림해 같아지면 "19만원"처럼 한 값만 쓴다. */
export function wonRange(r: Range): string {
  const min = manwon(r.min);
  const max = manwon(r.max);
  return min === max ? `${min}원` : `${min}~${max}원`;
}

export function nightsLabel(nights: number): string {
  return `${nights}박 ${nights + 1}일`;
}

/** 받침에 맞춰 주제 조사를 붙인다: "여행" → "여행은", "취미" → "취미는" */
export function topic(word: string): string {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  const hasFinal = code >= 0 && code <= 11171 && code % 28 !== 0;
  return `${word}${hasFinal ? "은" : "는"}`;
}
