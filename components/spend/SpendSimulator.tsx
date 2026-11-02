"use client";

import { useState } from "react";
import Link from "next/link";
import { manwon, nightsLabel } from "@/lib/format";
import type { Range } from "@/lib/types/common";
import {
  hobbyOptions,
  livingMonthly,
  livingOptions,
  mid,
  productGroups,
  spendGuides,
  type SpendKey,
} from "@/data/spend";
import { CategoryIcon } from "@/components/ui/icons";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";

export type SimTravel = { slug: string; name: string; nights: number; total: Range };

const PRESETS = [500_000, 1_000_000, 2_000_000, 3_000_000, 5_000_000];
const won = (n: number) => `${manwon(n)}원`;

/** 개월 수를 "N년 M개월" / "N개월" / "약 N일"로 */
function duration(months: number): string {
  if (months < 1) return `약 ${Math.max(0, Math.floor(months * 30))}일`;
  const m = Math.floor(months);
  if (m < 12) return `${m}개월`;
  const y = Math.floor(m / 12);
  return m % 12 ? `${y}년 ${m % 12}개월` : `${y}년`;
}

function TravelResult({ budget, travel }: { budget: number; travel: SimTravel[] }) {
  const within = travel.filter((t) => t.total.max <= budget);
  const tight = travel.filter((t) => t.total.min <= budget && t.total.max > budget);
  if (within.length + tight.length === 0) {
    const cheapest = [...travel].sort((a, b) => a.total.min - b.total.min)[0];
    return (
      <p className="text-[15px] leading-7 text-muted">
        1인 기준으로는 추천 일정의 해외여행이 어려워요. 가장 가까운 {cheapest.name}도 최소 {won(cheapest.total.min)}이 필요합니다.
      </p>
    );
  }
  return (
    <div className="space-y-4">
      <p className="text-[28px] leading-none font-bold tracking-[-0.04em]">
        {within.length}곳<span className="ml-2 text-[15px] font-semibold text-muted">넉넉하게 가능</span>
      </p>
      {within.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {within.map((t) => (
            <li key={t.slug}>
              <Link href={`/travel/${t.slug}`} className="inline-flex rounded-full bg-status-verified-bg px-3 py-1 text-[13px] font-semibold text-status-verified hover:underline">
                {t.name} {nightsLabel(t.nights)}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {tight.length > 0 && (
        <div>
          <p className="text-[13px] text-muted">아껴 쓰면 가능 {tight.length}곳</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {tight.map((t) => (
              <li key={t.slug}>
                <Link href={`/travel/${t.slug}`} className="inline-flex rounded-full bg-subtle px-3 py-1 text-[13px] font-medium hover:underline">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link href={`/travel/simulate?budget=${budget}&people=1`} className="inline-block text-[14px] font-semibold underline underline-offset-2">
        여행 경비 자세히 계산하기
      </Link>
    </div>
  );
}

function LivingResult({ budget }: { budget: number }) {
  return (
    <ul className="divide-y divide-line">
      {livingOptions.map((o) => {
        const monthly = mid(livingMonthly(o));
        return (
          <li key={o.id} className="flex items-baseline justify-between gap-4 py-3">
            <span>
              <span className="text-[15px] font-semibold">{o.name}</span>
              <span className="block text-[12px] text-muted">월 약 {won(monthly)}</span>
            </span>
            <span className="text-[22px] font-bold tracking-[-0.03em] tabular-nums">{duration(budget / monthly)}</span>
          </li>
        );
      })}
    </ul>
  );
}

function ElectronicsResult({ budget }: { budget: number }) {
  return (
    <ul className="divide-y divide-line">
      {productGroups.map((g) => {
        const best = [...g.tiers].reverse().find((t) => mid(t.price.value) <= budget);
        return (
          <li key={g.id} className="flex items-baseline justify-between gap-4 py-3">
            <span className="text-[15px] font-semibold">{g.name}</span>
            {best ? (
              <span className="text-right">
                <span className="text-[18px] font-bold tracking-[-0.03em]">{best.name}</span>
                <span className="block text-[12px] text-muted">
                  {best.use} · 약 {won(mid(best.price.value))}
                </span>
              </span>
            ) : (
              <span className="text-[14px] text-muted">예산 부족 (보급형 약 {won(mid(g.tiers[0].price.value))})</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function HobbyResult({ budget }: { budget: number }) {
  return (
    <ul className="divide-y divide-line">
      {hobbyOptions.map((h) => {
        const setup = mid(h.setup.value);
        const monthly = mid(h.monthly.value);
        const left = budget - setup;
        return (
          <li key={h.id} className="flex items-baseline justify-between gap-4 py-3">
            <span>
              <span className="text-[15px] font-semibold">{h.name}</span>
              <span className="block text-[12px] text-muted">
                시작 {won(setup)} + 월 {won(monthly)}
              </span>
            </span>
            {left < 0 ? (
              <span className="text-[14px] text-muted">시작 비용 부족</span>
            ) : left < monthly ? (
              <span className="text-[14px] text-muted">장비만 마련 가능</span>
            ) : (
              <span className="text-[22px] font-bold tracking-[-0.03em] tabular-nums">
                {monthly > 0 && left / monthly < 120 ? duration(left / monthly) : "10년 이상"}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function SpendSimulator({
  initialBudget,
  pick,
  travel,
  isSample,
}: {
  initialBudget: number;
  pick?: SpendKey;
  travel: SimTravel[];
  isSample: boolean;
}) {
  const [budget, setBudget] = useState(initialBudget);
  // 고른 유형을 맨 앞에
  const ordered = [...spendGuides].sort((a, b) => Number(b.key === pick) - Number(a.key === pick));

  const results: Record<SpendKey, React.ReactNode> = {
    travel: <TravelResult budget={budget} travel={travel} />,
    living: <LivingResult budget={budget} />,
    electronics: <ElectronicsResult budget={budget} />,
    hobby: <HobbyResult budget={budget} />,
  };
  const notes: Record<SpendKey, string> = {
    travel: "1인 · 여행지별 추천 일정 기준",
    living: "1인 · 보증금 제외 월 생활비 기준",
    electronics: "등급별 가격대 중간값 기준",
    hobby: "시작 비용을 뺀 나머지로 월 비용을 낼 수 있는 기간",
  };

  return (
    <div>
      <div className="rounded-panel border border-line bg-surface p-5 shadow-float sm:p-6">
        <label htmlFor="spend-budget" className="text-[13px] font-semibold">
          내 예산 (만원)
        </label>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <input
            id="spend-budget"
            type="number"
            inputMode="numeric"
            min={0}
            step={10}
            value={budget / 10_000}
            onChange={(e) => setBudget(Math.max(0, Number(e.target.value) || 0) * 10_000)}
            className="h-12 w-40 rounded-ui border border-line bg-surface px-3 text-[20px] font-bold tabular-nums"
          />
          <div role="group" aria-label="예산 빠른 선택" className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={budget === p}
                onClick={() => setBudget(p)}
                className={`inline-flex h-10 items-center rounded-full px-4 text-[14px] font-semibold transition-colors ${
                  budget === p ? "bg-ink text-white" : "bg-subtle text-muted hover:text-ink"
                }`}
              >
                {manwon(p)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-b border-ink pb-4">
        <h2 className="text-[24px] font-bold tracking-[-0.035em]">
          <span className="text-accent-ink tabular-nums">{won(budget)}</span>으로 할 수 있는 것
        </h2>
        {isSample && (
          <p className="flex shrink-0 items-center gap-1.5 text-[12px] text-muted">
            <DataStatusBadge status="sample" /> 일부 항목 포함
          </p>
        )}
      </div>

      <ul className="mt-6 grid gap-5 md:grid-cols-2" aria-live="polite">
        {ordered.map((g) => (
          <li
            key={g.key}
            id={g.key}
            className={`rounded-card border bg-surface p-6 ${g.key === pick ? "border-ink ring-1 ring-ink" : "border-line"}`}
          >
            <div className="flex items-center gap-2.5">
              <CategoryIcon name={g.icon} />
              <h3 className="text-[19px] font-bold tracking-[-0.03em]">{g.label}</h3>
              <span className="text-[14px] text-muted">— {g.question}</span>
            </div>
            <p className="mt-1 text-[12px] text-muted">{notes[g.key]}</p>
            <div className="mt-5">{results[g.key]}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
