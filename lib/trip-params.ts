import { heroQuery } from "@/data/home";

/**
 * 조건 찾기 → 여행지 상세·비교 → 시뮬레이션으로 넘어갈 때 같은 조건(일정·인원·총예산)을 이어 주는 주소 파라미터.
 * 조건 찾기에서 오지 않았으면(값이 없으면) undefined로 두고 각 페이지의 기본 계산을 쓴다.
 */
export type TripParams = { nights?: number; people?: number; budget?: number };

type Raw = string | string[] | undefined;

export function parseTripParams(sp: { nights?: Raw; people?: Raw; budget?: Raw }): TripParams {
  const nights = heroQuery.nights.options.some((o) => o.value === sp.nights) ? Number(sp.nights) : undefined;
  const people = heroQuery.people.options.some((o) => o.value === sp.people) ? Number(sp.people) : undefined;
  // 총예산은 직접 입력한 금액도 받는다 (조건 찾기와 같은 범위: 1만원 ~ 10억원)
  const b = typeof sp.budget === "string" && sp.budget !== "" ? Number(sp.budget) : NaN;
  const budget = Number.isInteger(b) && b >= 10_000 && b <= 1_000_000_000 ? b : undefined;
  return { nights, people, budget };
}

/** "&nights=3&people=2&budget=2000000"처럼 값이 있는 것만 이어 붙인다 (앞에 &가 붙는다) */
export function tripQuery(p: TripParams): string {
  return (["nights", "people", "budget"] as const)
    .filter((k) => p[k] !== undefined)
    .map((k) => `&${k}=${p[k]}`)
    .join("");
}
