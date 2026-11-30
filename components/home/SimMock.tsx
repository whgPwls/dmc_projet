"use client";

import { useState } from "react";
import type { Range } from "@/lib/types/common";
import type { CostKey } from "@/data/travel/details";
import { nightsLabel } from "@/lib/format";

/**
 * 홈 기능 소개용 미니 시뮬레이터. 여행지의 실제 추정 경비로 1인(2인 1실) 금액을 계산한다.
 * 숙소만 고를 수 있고 나머지 항목은 범위의 중간값을 쓴다 (여행 시뮬레이션의 '보통'과 같은 값).
 */
const BUDGET = 1_000_000;
const STAYS = [
  { key: "low", label: "가성비" },
  { key: "mid", label: "일반 호텔" },
  { key: "high", label: "좋은 호텔" },
] as const;
type StayLevel = (typeof STAYS)[number]["key"];

const won = (n: number) => `₩${Math.round(n).toLocaleString("ko-KR")}`;
const pick = (r: Range, level: StayLevel) => (level === "low" ? r.min : level === "high" ? r.max : (r.min + r.max) / 2);

export function SimMock({ name, nights, costs }: { name: string; nights: number; costs: Record<CostKey, Range> }) {
  const [stay, setStay] = useState<StayLevel>("mid");
  // 1인 기준: 항공 왕복 1회, 숙박은 2인 1실 1인 몫 × 박수, 식비·교통은 일수만큼 (data/travel/details.ts estimateTripCost와 같은 배수)
  const items = [
    { label: "항공", amount: pick(costs.flight, "mid"), tone: "bg-ink" },
    { label: "숙박", amount: pick(costs.stay, stay) * nights, tone: "bg-ink/65" },
    { label: "식비", amount: pick(costs.food, "mid") * (nights + 1), tone: "bg-ink/40" },
    { label: "교통·관광", amount: pick(costs.local, "mid") * (nights + 1), tone: "bg-ink/20" },
  ];
  const spent = items.reduce((s, i) => s + i.amount, 0);
  const left = BUDGET - spent;

  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">예산 {won(BUDGET)}</p>
        <span className="text-[11px] font-semibold text-muted">
          {name} {nightsLabel(nights)} · 1인
        </span>
      </div>

      <fieldset className="mt-4">
        <legend className="text-[13px] font-semibold">숙소</legend>
        <div className="mt-2 grid grid-cols-3 gap-1 rounded-ui border border-line p-1">
          {STAYS.map((s) => (
            <label
              key={s.key}
              className={`cursor-pointer rounded-[5px] py-1.5 text-center text-[13px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink ${
                stay === s.key ? "bg-ink text-white" : "text-muted hover:text-ink"
              }`}
            >
              <input
                type="radio"
                name="sim-stay"
                value={s.key}
                checked={stay === s.key}
                onChange={() => setStay(s.key)}
                className="sr-only"
              />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 flex h-1.5 overflow-hidden bg-subtle" aria-hidden>
        {items.map((i) => (
          <span
            key={i.label}
            className={`${i.tone} transition-[width] duration-500 ease-out`}
            style={{ width: `${(i.amount / Math.max(BUDGET, spent)) * 100}%` }}
          />
        ))}
      </div>

      <div className="mt-5 flex items-end justify-between">
        <p className="text-[13px] text-muted">남은 금액</p>
        <p
          aria-live="polite"
          className={`text-[28px] leading-none font-bold tracking-[-0.04em] tabular-nums transition-colors ${
            left < 0 ? "text-accent-ink" : "text-ink"
          }`}
        >
          {left < 0 ? `−${won(-left)}` : won(left)}
        </p>
      </div>
      <p className="mt-2 text-right text-[12px] text-muted">
        {left < 0 ? "예산 초과" : "예산 안에서 구성 가능"} · 2인 1실 기준 추정 경비
      </p>
    </div>
  );
}
