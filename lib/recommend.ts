import type { Range } from "./types/common";
import { heroQuery } from "@/data/home";
import type { ScoreAxis } from "@/data/score-criteria";
import { destinationSummaries } from "@/data/travel/destinations";
import { destinationDetails, type CostKey, type Destination, getDestination } from "@/data/travel/details";

/**
 * 조건 검색(/travel/recommend) 계산.
 * 조건 일치도 = 여행 목적 지표 50 + 예산 적합도 40 + 동행별 보조 지표 10 (100점 만점).
 * 계산 방식은 /about/data#match 에 공개한다 — 가중치를 바꾸면 그쪽 설명도 함께 고친다.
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
};

export const WEIGHTS = { purpose: 50, budget: 40, companion: 10 } as const;

/** 동행 유형별로 함께 고려하는 보조 지표 */
export const companionAxis: Record<Companion, ScoreAxis> = {
  solo: "mobility",
  friends: "sightseeing",
  partner: "relaxation",
  family: "mobility",
};

type SearchParams = Record<string, string | string[] | undefined>;

/** 선택지에 있는 값만 받고, 그 외에는 기본값으로 되돌린다. */
function pick<T extends string>(field: { defaultValue: T; options: readonly { value: T }[] }, raw: unknown): T {
  const v = typeof raw === "string" ? raw : undefined;
  return field.options.find((o) => o.value === v)?.value ?? field.defaultValue;
}

export function parseRecommendQuery(sp: SearchParams): RecommendQuery {
  return {
    people: Number(pick(heroQuery.people, sp.people)),
    budget: Number(pick(heroQuery.budget, sp.budget)),
    nights: Number(pick(heroQuery.nights, sp.nights)),
    with: pick(heroQuery.companion, sp.with),
    focus: pick(heroQuery.focus, sp.focus),
  };
}

export function optionLabel(field: { options: readonly { value: string; label: string }[] }, value: string | number): string {
  return field.options.find((o) => o.value === String(value))?.label ?? String(value);
}

/**
 * 일행 전체 비용. 숙박 데이터는 "2인 1실 기준 1인 몫"이므로 방 1개 = 2배,
 * 방 수는 ceil(인원 / 2) — 혼자면 방 하나를 모두 부담하고, 홀수 인원은 방을 하나 더 잡는다.
 */
export function groupCost(d: Destination, nights: number, people: number) {
  const rooms = Math.ceil(people / 2);
  const multiplier: Record<CostKey, number> = {
    flight: people,
    stay: rooms * 2 * nights,
    food: people * (nights + 1),
    local: people * (nights + 1),
  };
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

/** 예산 적합도 0~1: 최대 경비까지 예산 안이면 1, 최소 경비도 넘으면 0, 그 사이는 선형. */
export function budgetFit(total: Range, budget: number): { fit: BudgetFit; ratio: number } {
  if (total.max <= budget) return { fit: "within", ratio: 1 };
  if (total.min > budget) return { fit: "over", ratio: 0 };
  return { fit: "tight", ratio: (budget - total.min) / (total.max - total.min) };
}

export function recommend(q: RecommendQuery) {
  const axis = companionAxis[q.with];
  return destinationSummaries
    .map((s) => {
      const d = getDestination(s.slug)!;
      const cost = groupCost(d, q.nights, q.people);
      const budget = budgetFit(cost.total, q.budget);
      const parts = {
        purpose: (d.scores[q.focus] / 5) * WEIGHTS.purpose,
        budget: budget.ratio * WEIGHTS.budget,
        companion: (d.scores[axis] / 5) * WEIGHTS.companion,
      };
      const score = Math.round(parts.purpose + parts.budget + parts.companion);
      return { d, cost, budget, parts, score, axis };
    })
    .sort((a, b) => b.score - a.score || a.cost.total.min - b.cost.total.min);
}

export function isGoodMonth(slug: keyof typeof destinationDetails, month: number): boolean {
  return destinationDetails[slug].bestMonths.includes(month);
}
