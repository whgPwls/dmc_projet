"use client";

import { useState } from "react";
/**
 * 홈 기능 소개용 미니 시뮬레이터. 금액은 기능을 보여주기 위한 고정 예시이며 여행지 데이터가 아니다.
 * 데이터 상태 배지(샘플·추정·출처 확인)는 실제 데이터에만 쓰므로, 여기서는 별도의 '화면 예시' 표시를 쓴다.
 * (/about/data의 값 개수에도 포함되지 않는다)
 */
const BUDGET = 1_000_000;
const FIXED = [
  { label: "항공", amount: 280_000, tone: "bg-ink" },
  { label: "식비", amount: 180_000, tone: "bg-ink/40" },
  { label: "교통·관광", amount: 180_000, tone: "bg-ink/20" },
];
const STAYS = [
  { key: "budget", label: "가성비", amount: 180_000 },
  { key: "standard", label: "일반", amount: 240_000 },
  { key: "premium", label: "좋은 호텔", amount: 390_000 },
] as const;

const won = (n: number) => `₩${n.toLocaleString("ko-KR")}`;

export function SimMock() {
  const [stay, setStay] = useState<(typeof STAYS)[number]["key"]>("standard");
  const stayAmount = STAYS.find((s) => s.key === stay)!.amount;
  const items = [...FIXED.slice(0, 1), { label: "숙박", amount: stayAmount, tone: "bg-ink/65" }, ...FIXED.slice(1)];
  const spent = items.reduce((s, i) => s + i.amount, 0);
  const left = BUDGET - spent;

  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">예산 ₩1,000,000</p>
        <span
          title="기능을 보여주는 예시 화면입니다. 금액은 실제 여행지 가격이 아닙니다."
          className="inline-flex items-center rounded-full bg-subtle px-2 py-0.5 text-[11px] font-semibold tracking-wide text-muted"
        >
          화면 예시
          <span className="sr-only"> — 기능을 보여주는 예시 화면입니다. 금액은 실제 여행지 가격이 아닙니다.</span>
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
            style={{ width: `${(i.amount / BUDGET) * 100}%` }}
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
      <p className="mt-2 text-right text-[12px] text-muted">{left < 0 ? "예산 초과" : "예산 안에서 구성 가능"}</p>
    </div>
  );
}
