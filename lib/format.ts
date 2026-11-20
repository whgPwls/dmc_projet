import type { Range } from "./types/common";

/** 1,060,000 → "106만" (만원 단위 반올림) */
export function manwon(n: number): string {
  // -4000처럼 0으로 반올림되는 음수가 "-0만"이 되지 않도록 -0을 0으로 바꾼다
  return `${(Math.round(n / 10_000) || 0).toLocaleString("ko-KR")}만`;
}

/** 남는·초과 금액 문구용: 만원 단위로 반올림해 0이 되면 "약 0만원" 대신 "1만원 미만"으로 쓴다. */
export function approxWon(n: number): string {
  return Math.abs(n) < 5_000 ? "1만원 미만" : `약 ${manwon(n)}원`;
}

/**
 * { min: 250000, max: 450000 } → "25만~45만원".
 * 만원 단위로 반올림해 같아지면 "19만원"처럼 한 값만 쓰고, 최소값이 0(무료 포함)으로 반올림되면 "7만원 이하"로 쓴다.
 */
export function wonRange(r: Range): string {
  const min = manwon(r.min);
  const max = manwon(r.max);
  if (min === max) return `${min}원`;
  if (Math.round(r.min / 10_000) === 0) return `${max}원 이하`;
  return `${min}~${max}원`;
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

/** 마지막 글자에 받침이 있는지 (한글이 아니면 false) */
function hasBatchim(word: string): boolean {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  return code >= 0 && code <= 11171 && code % 28 !== 0;
}

/** 이름 뒤에 '와/과'를 붙인다. 마지막 글자에 받침이 있으면 '과' (예: 오사카와, 런던과). */
export function josaWa(word: string): string {
  return `${word}${hasBatchim(word) ? "과" : "와"}`;
}

/** 이름 뒤에 '은/는'을 붙인다 (예: 오사카는, 런던은). */
export function josaEun(word: string): string {
  return `${word}${hasBatchim(word) ? "은" : "는"}`;
}
