import type { CostKey } from "@/data/travel/details";

/**
 * 일행 전체 비용 배수. 숙박 데이터는 "2인 1실 기준 1인 몫"이므로 방 1개 = 2배,
 * 방 수는 ceil(인원 / 2) — 혼자면 방 하나를 모두 부담하고, 홀수 인원은 방을 하나 더 잡는다.
 * 조건 찾기(lib/recommend.ts)와 시뮬레이션(components/travel/TripSimulator.tsx)이 함께 쓴다.
 */
export function groupMultiplier(nights: number, people: number): Record<CostKey, number> {
  const rooms = Math.ceil(people / 2);
  return {
    flight: people,
    stay: rooms * 2 * nights,
    food: people * (nights + 1),
    local: people * (nights + 1),
  };
}
