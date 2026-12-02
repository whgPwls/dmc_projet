import type { Range } from "./types/common";
import { groupMultiplier } from "./trip-cost";
import { approxWon } from "./format";
import { heroQuery } from "@/data/home";
import { destinationSummaries } from "@/data/travel/destinations";
import { isRecommendable } from "@/data/travel/advisories";
import { destinationDetails, flightBasis, type CostKey, type Destination, getDestination } from "@/data/travel/details";

/**
 * 조건 검색(/travel/recommend) 계산.
 * 조건 일치도 = 여행 목적 50 + 예산 여유 15 + 여행 시기 15 + 일정 적합 10 + 비행 부담 10 (100점 만점).
 * 동행(혼자·친구·연인·가족)은 인원·숙소 계산에만 쓰고 점수에는 넣지 않는다 — 여행의 성격은 사용자가 고른 여행 목적으로 반영한다.
 * 사용자가 고른 여행 목적이 가장 중요한 조건이므로 비중을 가장 크게 둔다 (목적이 약한 곳이 싸고 가깝다는 이유만으로 앞서지 않도록).
 * 여행 시기를 고르지 않으면 시기 항목을 빼고 나머지 85점을 100점으로 환산한다.
 * 여행 목적이 "상관없음"이면 목적 항목(50점)을 빼고 나머지 점수를 100점으로 환산한다 (시기도 안 고르면 35점 → 100점).
 * 예산 안에 드는 곳이 모두 같은 점수가 되지 않도록 예산 여유·일정·비행시간을 연속값으로 반영한다.
 * 계산 방식은 /about/data#match 에 공개한다 — 가중치나 식을 바꾸면 그쪽 설명도 함께 고친다.
 */

type Companion = (typeof heroQuery.companion.options)[number]["value"];
type Focus = (typeof heroQuery.focus.options)[number]["value"];

export type RecommendQuery = {
  people: number;
  /** 일행 전체 총예산 (원) */
  budget: number;
  nights: number;
  with: Companion;
  focus: Focus;
  /** 여행 시기(1~12월). 고르지 않았으면 null */
  month: number | null;
};

export const WEIGHTS = { purpose: 50, budget: 15, season: 15, nights: 10, flight: 10 } as const;

type SearchParams = Record<string, string | string[] | undefined>;

/** 선택지에 있는 값만 받고, 그 외에는 기본값으로 되돌린다. */
function pick<T extends string>(field: { defaultValue: T; options: readonly { value: T }[] }, raw: unknown): T {
  const v = typeof raw === "string" ? raw : undefined;
  return field.options.find((o) => o.value === v)?.value ?? field.defaultValue;
}

/** 총예산은 선택지 외에 직접 입력한 금액도 받는다 (1만원 ~ 10억원, 원 단위 정수). */
function parseBudget(raw: unknown): number {
  const n = Number(typeof raw === "string" ? raw : undefined);
  return Number.isInteger(n) && n >= 10_000 && n <= 1_000_000_000 ? n : Number(heroQuery.budget.defaultValue);
}

export function parseRecommendQuery(sp: SearchParams): RecommendQuery {
  const { people, with: companion } = matchCompanion(Number(pick(heroQuery.people, sp.people)), pick(heroQuery.companion, sp.with));
  return {
    people,
    budget: parseBudget(sp.budget),
    nights: Number(pick(heroQuery.nights, sp.nights)),
    with: companion,
    focus: pick(heroQuery.focus, sp.focus),
    month: parseMonth(pick(heroQuery.month, sp.month)),
  };
}

/**
 * 인원과 동행을 서로 맞춘다: "혼자"면 1명, 1명이면 "혼자".
 * 주소를 직접 고쳐 둘이 어긋나면(예: 2명·혼자) "혼자"를 우선해 1명으로 계산한다. 검색 바(QueryBuilder)도 같은 규칙을 쓴다.
 */
export function matchCompanion(people: number, companion: Companion): { people: number; with: Companion } {
  if (companion === "solo") return { people: 1, with: "solo" };
  if (people === 1) return { people: 1, with: "solo" };
  return { people, with: companion };
}

function parseMonth(v: (typeof heroQuery.month.options)[number]["value"]): number | null {
  return v === "any" ? null : Number(v);
}

export function optionLabel(field: { options: readonly { value: string; label: string }[] }, value: string | number): string {
  return field.options.find((o) => o.value === String(value))?.label ?? String(value);
}

/** 일행 전체 비용 (배수 규칙은 lib/trip-cost.ts) */
export function groupCost(d: Destination, nights: number, people: number) {
  const rooms = Math.ceil(people / 2);
  const multiplier = groupMultiplier(nights, people);
  const keys = Object.keys(d.costs) as CostKey[];
  const items = keys.map((key) => {
    const { value, status } = d.costs[key];
    return { key, status, total: { min: value.min * multiplier[key], max: value.max * multiplier[key] } };
  });
  const total = items.reduce<Range>((s, i) => ({ min: s.min + i.total.min, max: s.max + i.total.max }), { min: 0, max: 0 });
  const perPerson = { min: total.min / people, max: total.max / people };
  return { items, total, perPerson, rooms, isSample: items.some((i) => i.status === "sample") };
}

export type BudgetFit = "within" | "tight" | "over";

/** 예산 구간: 최대 경비까지 예산 안(within) · 알뜰하게 쓰면 예산 안(tight) · 최소 경비도 예산 초과(over). ratio는 예산이 경비 범위의 어디쯤인지(0~1). */
export function budgetFit(total: Range, budget: number): { fit: BudgetFit; ratio: number } {
  if (total.max <= budget) return { fit: "within", ratio: 1 };
  if (total.min > budget) return { fit: "over", ratio: 0 };
  return { fit: "tight", ratio: (budget - total.min) / (total.max - total.min) };
}

/**
 * 예산 여유 0~1. 최대 경비까지 예산 안이면 0.6에 남는 예산 비율만큼 더한다 (예산의 절반 이상 남으면 1).
 * 빠듯하면 예산이 경비 범위의 어디쯤인지에 비례해 0~0.6, 최소 경비도 예산을 넘으면 0.
 */
export function budgetScore(total: Range, budget: number): number {
  const { fit, ratio } = budgetFit(total, budget);
  if (fit === "within") return 0.6 + 0.4 * Math.min(1, (budget - total.max) / budget / 0.5);
  return fit === "tight" ? 0.6 * ratio : 0;
}

/** 일정 적합 0~1. 고른 박수가 여행지 추천 일정과 같으면 1, 짧으면 1박마다·길면 2박마다 1/3씩 낮아진다. */
export function nightsScore(nights: number, recommendedNights: number): number {
  const gap = nights >= recommendedNights ? (nights - recommendedNights) / 2 : recommendedNights - nights;
  return Math.max(0, 1 - gap / 3);
}

/** 인천 출발 편도 비행시간(시간). flightTime 값("약 2시간 30분")에서 읽고, 읽지 못하면 undefined. */
export function flightHours(d: Destination): number | undefined {
  const m = d.flightTime.value.match(/(\d+)시간(?:\s*(\d+)분)?/);
  return m ? Number(m[1]) + Number(m[2] ?? 0) / 60 : undefined;
}

/**
 * 비행 부담 0~1. 편도 비행시간을 여행 일수로 나눠 하루 1시간 이하면 1, 하루 4시간이면 0, 그 사이는 선형.
 * 예: 3박 4일에 2시간 → 1, 10시간 → 0.5 / 6박 7일에 13시간 → 약 0.71. 비행시간을 읽지 못하면 중간값 0.5.
 */
export function flightScore(hours: number | undefined, nights: number): number {
  if (hours === undefined) return 0.5;
  const perDay = hours / (nights + 1);
  return Math.max(0, Math.min(1, 1 - (perDay - 1) / 3));
}

/** 그달이 여행지의 '여행하기 좋은 달'이면 good, 좋은 달 바로 앞뒤 달이면 near, 아니면 off */
export type SeasonFit = "good" | "near" | "off";

export function seasonFit(bestMonths: readonly number[], month: number): SeasonFit {
  if (bestMonths.includes(month)) return "good";
  const prev = month === 1 ? 12 : month - 1;
  const next = month === 12 ? 1 : month + 1;
  return bestMonths.includes(prev) || bestMonths.includes(next) ? "near" : "off";
}

/** 여행 시기 0~1: 좋은 달 1, 좋은 달 바로 앞뒤 0.5, 그 밖 0 */
export function seasonScore(bestMonths: readonly number[], month: number): number {
  return { good: 1, near: 0.5, off: 0 }[seasonFit(bestMonths, month)];
}

/**
 * 모든 여행지의 일치도를 계산해 조건에 맞는 곳(matches)과 조건을 넘는 곳(others)으로 나눈다.
 * 조건을 넘는 기준: 가장 알뜰하게 써도 예산 초과 / 여행지의 최소 일정(minNights)보다 짧음.
 */
export function recommend(q: RecommendQuery) {
  // 외교부 여행경보 2단계 이상·특별여행주의보 지역은 추천하지 않는다 (data/travel/advisories.ts)
  const scored = destinationSummaries
    .filter((s) => isRecommendable(s.slug))
    .map((s) => {
      const d = getDestination(s.slug)!;
      const cost = groupCost(d, q.nights, q.people);
      const budget = budgetFit(cost.total, q.budget);
      const parts = {
        // 목적이 상관없음이면 null — 점수에서 빼고 나머지로 환산한다
        purpose: q.focus === "any" ? null : (d.scores[q.focus] / 5) * WEIGHTS.purpose,
        budget: budgetScore(cost.total, q.budget) * WEIGHTS.budget,
        // 시기를 고르지 않으면 null — 점수에서 빼고 나머지로 환산한다
        season: q.month === null ? null : seasonScore(d.bestMonths, q.month) * WEIGHTS.season,
        nights: nightsScore(q.nights, d.recommendedNights) * WEIGHTS.nights,
        flight: flightScore(flightHours(d), q.nights) * WEIGHTS.flight,
      };
      const earned = (parts.purpose ?? 0) + parts.budget + (parts.season ?? 0) + parts.nights + parts.flight;
      const maxPoints = 100 - (parts.season === null ? WEIGHTS.season : 0) - (parts.purpose === null ? WEIGHTS.purpose : 0);
      const score = Math.round((earned / maxPoints) * 100);
      const reasons = [
        ...(budget.fit === "over" ? [`예산 ${approxWon(cost.total.min - q.budget)} 부족`] : []),
        ...(q.nights < d.minNights ? [`${d.minNights}박 이상 권장`] : []),
      ];
      return { d, cost, budget, parts, score, reasons };
    })
    .sort((a, b) => b.score - a.score || a.cost.total.min - b.cost.total.min);

  return {
    matches: scored.filter((r) => r.reasons.length === 0),
    others: scored.filter((r) => r.reasons.length > 0),
  };
}

export type RecommendResult = ReturnType<typeof recommend>["matches"][number];

/**
 * 결과마다 '왜 이 순위인지'를 말로 풀어 준다. 항목별 점수 비율(받은 점수/배점)이 높은 순으로 강점 최대 3개,
 * 배점 대비 가장 많이 깎인 항목 하나를 아쉬운 점으로 고른다 (비율 0.6 미만일 때만).
 */
export function explainResult(r: RecommendResult, q: RecommendQuery): { strengths: string[]; weakness?: string } {
  const d = r.d;
  const gap = q.nights - d.recommendedNights;
  const hours = flightHours(d);
  const flightText = `${flightBasis(d)} ${d.flightTime.value}`;
  // text는 강점일 때, weakText는 아쉬운 점일 때 쓰는 문구 (없으면 text)
  const factors: { ratio: number; weight: number; text: string; weakText?: string }[] = [
    ...(q.focus === "any" || r.parts.purpose === null
      ? []
      : [
          {
            ratio: r.parts.purpose / WEIGHTS.purpose,
            weight: WEIGHTS.purpose,
            text: `${optionLabel(heroQuery.focus, q.focus)} 지표 ${d.scores[q.focus]}/5`,
          },
        ]),
    {
      ratio: r.parts.budget / WEIGHTS.budget,
      weight: WEIGHTS.budget,
      text:
        r.budget.fit === "within"
          ? `최대 경비로도 예산 ${approxWon(q.budget - r.cost.total.max)} 남음`
          : r.budget.fit === "tight"
            ? "알뜰하게 써야 예산 안"
            : "예산 초과",
    },
    {
      ratio: r.parts.nights / WEIGHTS.nights,
      weight: WEIGHTS.nights,
      text: gap === 0 ? `추천 일정(${d.recommendedNights}박)과 같음` : `추천 일정(${d.recommendedNights}박)과 ${Math.abs(gap)}박 차이`,
      weakText: `추천 일정(${d.recommendedNights}박)보다 ${Math.abs(gap)}박 ${gap < 0 ? "짧음" : "김"}`,
    },
    {
      ratio: r.parts.flight / WEIGHTS.flight,
      weight: WEIGHTS.flight,
      text: hours === undefined ? "비행시간 정보 없음" : flightText,
      weakText: hours === undefined ? "비행시간 정보 없음" : `여행 일수에 비해 긴 비행(${flightText})`,
    },
  ];
  if (q.month !== null && r.parts.season !== null) {
    const fit = seasonFit(d.bestMonths, q.month);
    factors.push({
      ratio: r.parts.season / WEIGHTS.season,
      weight: WEIGHTS.season,
      text: { good: `${q.month}월은 여행하기 좋은 달`, near: `${q.month}월은 좋은 시기 바로 앞뒤`, off: `${q.month}월은 추천 시기가 아님` }[fit],
    });
  }
  const strengths = factors
    .filter((f) => f.ratio >= 0.7)
    .sort((a, b) => b.ratio - a.ratio || b.weight - a.weight)
    .map((f) => f.text)
    .slice(0, 3);
  const lost = factors.filter((f) => f.ratio < 0.6).sort((a, b) => b.weight * (1 - b.ratio) - a.weight * (1 - a.ratio))[0];
  return { strengths, weakness: lost ? (lost.weakText ?? lost.text) : undefined };
}

export function isGoodMonth(slug: keyof typeof destinationDetails, month: number): boolean {
  return destinationDetails[slug].bestMonths.includes(month);
}
