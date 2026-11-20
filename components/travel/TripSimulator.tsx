"use client";

import { useState } from "react";
import Link from "next/link";
import { approxWon, manwon, nightsLabel } from "@/lib/format";
import { groupMultiplier } from "@/lib/trip-cost";
import type { Range } from "@/lib/types/common";
import { costLabels, type CostKey } from "@/data/travel/details";
import { BudgetInput } from "@/components/ui/BudgetInput";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";

export type SimDestination = {
  slug: string;
  name: string;
  country: string;
  recommendedNights: number;
  minNights: number;
  costs: Record<CostKey, Range>;
  isSample: boolean;
};

export type SimInitial = { dest: string; nights: number; people: number; budget: number };

type Level = "low" | "mid" | "high";

/** 항목별 선택지. 금액은 여행지 비용 범위의 최소(low)·중간(mid)·최대(high)를 쓴다. */
const levelOptions: Record<CostKey, { title: string; labels: Record<Level, string> }> = {
  flight: { title: "항공권", labels: { low: "특가·얼리버드", mid: "보통", high: "임박·성수기" } },
  stay: { title: "숙소", labels: { low: "가성비", mid: "일반 호텔", high: "좋은 호텔" } },
  food: { title: "식사", labels: { low: "알뜰하게", mid: "보통", high: "맛집 위주" } },
  local: { title: "교통·관광", labels: { low: "대중교통 위주", mid: "보통", high: "투어·택시 포함" } },
};
const levels: Level[] = ["low", "mid", "high"];
const costKeys = Object.keys(levelOptions) as CostKey[];
const tones: Record<CostKey, string> = { flight: "bg-ink", stay: "bg-ink/65", food: "bg-ink/40", local: "bg-ink/20" };

const pick = (r: Range, level: Level) => (level === "low" ? r.min : level === "high" ? r.max : (r.min + r.max) / 2);
const won = (n: number) => `${manwon(n)}원`;

const NIGHTS = [1, 2, 3, 4, 5, 6, 7];
const PEOPLE = [1, 2, 3, 4, 5, 6];

const selectClass = "mt-1.5 block h-11 w-full rounded-ui border border-line bg-surface px-3 text-[15px] font-normal";

export function TripSimulator({ destinations, initial }: { destinations: SimDestination[]; initial: SimInitial }) {
  const [slug, setSlug] = useState(initial.dest);
  const [nights, setNights] = useState(initial.nights);
  const [people, setPeople] = useState(initial.people);
  const [budget, setBudget] = useState(initial.budget);
  const [choice, setChoice] = useState<Record<CostKey, Level>>({ flight: "mid", stay: "mid", food: "mid", local: "mid" });

  const d = destinations.find((x) => x.slug === slug) ?? destinations[0];
  const multiplier = groupMultiplier(nights, people);
  const items = costKeys.map((key) => ({ key, amount: pick(d.costs[key], choice[key]) * multiplier[key] }));
  const total = items.reduce((s, i) => s + i.amount, 0);
  const left = budget - total;
  // 막대는 예산과 총비용 중 큰 값을 100%로 본다
  const scale = Math.max(budget, total) || 1;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      {/* 입력 */}
      <div className="space-y-8">
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-3 text-[15px] font-bold">여행 기본 정보</legend>
          <label className="text-[13px] font-semibold sm:col-span-2">
            여행지
            <select value={slug} onChange={(e) => setSlug(e.target.value)} className={selectClass}>
              {destinations.map((x) => (
                <option key={x.slug} value={x.slug}>
                  {x.name} ({x.country})
                </option>
              ))}
            </select>
          </label>
          <label className="text-[13px] font-semibold">
            일정
            <select value={nights} onChange={(e) => setNights(Number(e.target.value))} className={selectClass}>
              {NIGHTS.map((n) => (
                <option key={n} value={n}>
                  {nightsLabel(n)}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[13px] font-semibold">
            인원
            <select value={people} onChange={(e) => setPeople(Number(e.target.value))} className={selectClass}>
              {PEOPLE.map((n) => (
                <option key={n} value={n}>
                  {n}명
                </option>
              ))}
            </select>
          </label>
          <label className="text-[13px] font-semibold sm:col-span-2">
            일행 전체 예산 (만원)
            <BudgetInput
              value={budget}
              onChange={setBudget}
              className="mt-1.5"
              inputClassName="block h-11 rounded-ui border border-line bg-surface px-3 text-[15px] font-normal"
            />
          </label>
        </fieldset>

        {costKeys.map((key) => (
          <fieldset key={key}>
            <legend className="text-[15px] font-bold">{levelOptions[key].title}</legend>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-ui border border-line bg-surface p-1">
              {levels.map((lv) => (
                <label
                  key={lv}
                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-[6px] px-2 py-2 text-center text-[13px] font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink ${
                    choice[key] === lv ? "bg-ink text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  <input
                    type="radio"
                    name={key}
                    value={lv}
                    checked={choice[key] === lv}
                    onChange={() => setChoice((c) => ({ ...c, [key]: lv }))}
                    className="sr-only"
                  />
                  {levelOptions[key].labels[lv]}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      {/* 결과 */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-panel border border-line bg-surface p-6 shadow-float sm:p-8" aria-live="polite">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="text-[13px] text-muted">
              {d.name} · {nightsLabel(nights)} · {people}명
            </p>
            {d.isSample && <DataStatusBadge status="sample" />}
          </div>
          <p className="mt-2 text-[clamp(2rem,5vw,2.75rem)] leading-none font-bold tracking-[-0.04em] tabular-nums">약 {won(total)}</p>
          <p className="mt-2 text-[14px] text-muted tabular-nums">1인 약 {won(total / people)}</p>

          <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-subtle" aria-hidden>
            {items.map((i) => (
              <span key={i.key} className={tones[i.key]} style={{ width: `${(i.amount / scale) * 100}%` }} />
            ))}
          </div>
          <p
            className={`mt-4 rounded-ui px-4 py-3 text-[15px] font-semibold ${
              left >= 0 ? "bg-status-verified-bg text-status-verified" : "bg-accent-soft text-accent-ink"
            }`}
          >
            {budget === 0
              ? "예산을 입력하면 남는 금액을 계산합니다."
              : left >= 0
                ? `예산에서 ${approxWon(left)} 남아요`
                : `예산보다 ${approxWon(-left)} 초과해요`}
          </p>

          <table className="mt-6 w-full text-left text-[14px]">
            <caption className="sr-only">항목별 일행 전체 비용</caption>
            <tbody className="divide-y divide-line">
              {items.map((i) => (
                <tr key={i.key}>
                  <th scope="row" className="py-3 pr-3 font-semibold whitespace-nowrap">
                    <span aria-hidden className={`mr-2.5 inline-block h-2 w-3 ${tones[i.key]}`} />
                    {costLabels[i.key].label}
                  </th>
                  <td className="py-3 pr-3 text-[13px] text-muted">{levelOptions[i.key].labels[choice[i.key]]}</td>
                  <td className="py-3 text-right font-semibold whitespace-nowrap tabular-nums">{won(i.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {nights < d.minNights && (
            <p className="mt-4 text-[13px] text-accent-ink">
              {d.name}은(는) {nightsLabel(d.minNights)} 이상 일정을 권장합니다.
            </p>
          )}
          <p className="mt-5 text-[12px] leading-5 text-muted">
            숙박은 2인 1실 기준으로 방 {Math.ceil(people / 2)}개, 식비·교통은 {nights + 1}일 기준입니다. 쇼핑·입장권 등 개인 지출은 포함하지
            않습니다.
            {d.isSample && " 금액은 실제 가격이 아닌 예시 값입니다."}
          </p>
          <Link href={`/travel/${d.slug}`} className="mt-4 inline-block text-[14px] font-semibold underline underline-offset-2">
            {d.name} 여행 정보 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
