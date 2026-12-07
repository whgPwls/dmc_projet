import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { AdvisoryBadge } from "@/components/travel/Advisory";
import { ADVISORY_CHECKED_AT, isRecommendable, travelAdvisories } from "@/data/travel/advisories";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { heroQuery } from "@/data/home";
import { destinationSummaries, getDestinationImage } from "@/data/travel/destinations";
import { approxWon, josaEun, manwon, nightsLabel } from "@/lib/format";
import {
  WEIGHTS,
  explainResult,
  isGoodMonth,
  optionLabel,
  parseRecommendQuery,
  recommend,
  type BudgetFit,
  type RecommendQuery,
  type RecommendResult,
} from "@/lib/recommend";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { QueryBuilder } from "@/components/home/QueryBuilder";
import { CompareTray, CompareToggle } from "@/components/travel/CompareTray";
import { tripQuery, type TripParams } from "@/lib/trip-params";

/**
 * 조건 찾기는 입력값에 따라 결과만 바뀌는 검색 도구이므로 기본 페이지와 조건별 결과(?people=…&budget=…) 모두 색인하지 않는다
 * (noindex, follow — 결과에 있는 여행지 링크는 따라간다). sitemap에도 넣지 않는다.
 * 검색 노출이 필요하면 고유 설명이 있는 별도 랜딩 페이지를 만든다.
 */
export const metadata: Metadata = pageMetadata({
  title: `예산별 해외여행 추천 | 여행 기간·인원별 여행지 찾기 - ${siteConfig.name}`,
  absoluteTitle: true,
  description:
    "예산, 여행 기간, 인원, 동행, 여행 목적을 넣으면 조건에 맞는 해외여행지를 일치도 순으로 보여주고 1인·전체 예상 경비와 예산 대비 남는 금액을 계산합니다.",
  path: "/travel/recommend",
  noindex: true,
});

const fitStyle: Record<BudgetFit, { label: string; className: string }> = {
  within: { label: "예산 안", className: "bg-status-verified-bg text-status-verified" },
  tight: { label: "예산 빠듯", className: "bg-status-sample-bg text-status-sample" },
  over: { label: "예산 초과", className: "bg-accent-soft text-accent-ink" },
};

const won = (n: number) => `${manwon(n)}원`;
const range = (r: { min: number; max: number }) => `${manwon(r.min)}~${manwon(r.max)}원`;

function budgetMessage(fit: BudgetFit, total: { min: number; max: number }, budget: number): string {
  if (fit === "within") return `최대 경비 기준으로도 ${approxWon(budget - total.max)} 남아요`;
  if (fit === "tight") return `알뜰하게 쓰면 예산 안, 넉넉하게 쓰면 ${approxWon(total.max - budget)} 초과`;
  return `가장 알뜰하게 써도 ${approxWon(total.min - budget)} 초과`;
}

function seoulMonth(): number {
  return Number(new Intl.DateTimeFormat("en", { month: "numeric", timeZone: "Asia/Seoul" }).format(new Date()));
}

/** 점수 막대 개수(3~5)별 넓은 화면 열 수 — Tailwind가 클래스를 찾을 수 있게 그대로 적는다 */
const SM_COLS: Record<number, string> = { 3: "sm:grid-cols-3", 4: "sm:grid-cols-4", 5: "sm:grid-cols-5" };

function ResultCard({ r, rank, month, focusLabel, q }: { r: RecommendResult; rank: number; month: number; focusLabel: string; q: RecommendQuery }) {
  const img = getDestinationImage(r.d.slug);
  const fit = fitStyle[r.budget.fit];
  const why = explainResult(r, q);
  // 여행 시기를 고르면 그달 기준, 고르지 않으면 지금 달 기준으로 '좋은 달' 표시
  const badgeMonth = q.month ?? month;
  // 고르지 않은 조건(여행 목적 상관없음·여행 시기 상관없음)은 점수 막대에서 뺀다
  const parts = [
    ...(r.parts.purpose === null ? [] : [{ label: `${focusLabel} 지표`, value: r.parts.purpose, max: WEIGHTS.purpose }]),
    { label: "예산 여유", value: r.parts.budget, max: WEIGHTS.budget },
    ...(r.parts.season === null ? [] : [{ label: "여행 시기", value: r.parts.season, max: WEIGHTS.season }]),
    { label: "일정", value: r.parts.nights, max: WEIGHTS.nights },
    { label: "비행 부담", value: r.parts.flight, max: WEIGHTS.flight },
  ];
  return (
    <li className="grid gap-5 py-8 md:grid-cols-[220px_1fr_auto] md:gap-8">
      <Link href={`/travel/${r.d.slug}?${tripQuery(q).slice(1)}`} className="relative block aspect-[4/3] overflow-hidden rounded-card bg-subtle" tabIndex={-1} aria-hidden>
        <Image src={img.src} alt="" fill sizes="(min-width: 768px) 220px, 100vw" className="object-cover" />
      </Link>

      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
          <span className="text-ink tabular-nums">{String(rank).padStart(2, "0")}</span> · {r.d.nameEn} · {r.d.country}
        </p>
        <h3 className="mt-1.5 text-[26px] font-bold tracking-[-0.04em]">
          <Link href={`/travel/${r.d.slug}?${tripQuery(q).slice(1)}`} className="underline-offset-4 hover:underline">
            {r.d.name}
          </Link>
        </h3>
        <p className="mt-1 text-[14px] text-muted">{r.d.tagline}</p>
        <AdvisoryBadge advisory={travelAdvisories[r.d.slug]} className="mt-2" />

        <p className="mt-4 flex flex-wrap gap-2">
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-semibold ${fit.className}`}>{fit.label}</span>
          {isGoodMonth(r.d.slug, badgeMonth) && (
            <span className="inline-flex rounded-full bg-subtle px-2.5 py-1 text-[12px] font-semibold text-ink">
              {q.month ? `${q.month}월` : `지금(${month}월)`} 여행하기 좋은 달
            </span>
          )}
        </p>

        {/* 왜 이 순위인지: 점수를 많이 받은 항목과 가장 많이 깎인 항목 (lib/recommend.ts explainResult) */}
        <div className="mt-4 space-y-1 text-[13px] leading-6">
          {why.strengths.length > 0 && (
            <p>
              <span className="font-semibold">이 순위인 이유</span>{" "}
              <span className="text-muted">{why.strengths.join(" · ")}</span>
            </p>
          )}
          {why.weakness && (
            <p>
              <span className="font-semibold">아쉬운 점</span> <span className="text-muted">{why.weakness}</span>
            </p>
          )}
        </div>

        <dl className={`mt-4 grid max-w-2xl grid-cols-3 gap-3 text-[12px] ${SM_COLS[parts.length]}`}>
          {parts.map((p) => (
            <div key={p.label}>
              <dt className="text-muted">{p.label}</dt>
              <dd className="mt-1">
                <span aria-hidden className="block h-1 bg-subtle">
                  <span className="block h-1 bg-ink" style={{ width: `${(p.value / p.max) * 100}%` }} />
                </span>
                <span className="mt-1 block font-semibold tabular-nums">
                  {Math.round(p.value)} / {p.max}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-col gap-4 md:w-60 md:items-end md:text-right">
        <p>
          <span className="block text-[12px] text-muted">조건 일치도</span>
          <span className={`text-[40px] leading-none font-bold tracking-[-0.04em] tabular-nums ${rank === 1 ? "text-accent-ink" : ""}`}>
            {r.score}%
          </span>
        </p>
        <dl className="space-y-2 text-[14px]">
          <div>
            <dt className="text-[12px] text-muted">일행 전체 예상 경비</dt>
            <dd className="font-bold tabular-nums">{range(r.cost.total)}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-muted">1인 예상 경비</dt>
            <dd className="font-semibold tabular-nums">{range(r.cost.perPerson)}</dd>
          </div>
        </dl>
        <p className="text-[12px] leading-5 text-muted">{budgetMessage(r.budget.fit, r.cost.total, q.budget)}</p>
        <CompareToggle slug={r.d.slug} name={r.d.name} />
      </div>
    </li>
  );
}

/** 처음에 펼쳐 보여주는 개수. 나머지는 '더 보기'로 접는다 */
const TOP_MATCHES = 5;
const TOP_OTHERS = 4;

/** 접힌 목록을 여닫는 버튼. <details> 기본 동작이라 JS 없이도 열리고 키보드로도 쓸 수 있다 */
function MoreSummary({ count }: { count: number }) {
  return (
    <summary className="flex cursor-pointer list-none items-center justify-center gap-1.5 border-b border-line py-5 text-[15px] font-semibold transition-colors hover:text-accent-ink [&::-webkit-details-marker]:hidden">
      <span className="group-open:hidden">나머지 {count}곳 더 보기</span>
      <span className="hidden group-open:inline">접기</span>
      <ChevronDown aria-hidden size={18} className="transition-transform group-open:rotate-180" />
    </summary>
  );
}

function OtherItem({ r, trip }: { r: RecommendResult; trip: TripParams }) {
  const img = getDestinationImage(r.d.slug);
  return (
    <li className="flex items-center gap-3 border-b border-line py-4">
      <Link href={`/travel/${r.d.slug}?${tripQuery(trip).slice(1)}`} className="group flex min-w-0 flex-1 items-center gap-4">
        <span className="relative block size-14 shrink-0 overflow-hidden rounded-ui bg-subtle">
          <Image src={img.src} alt="" fill sizes="56px" className="object-cover" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-bold tracking-[-0.02em] underline-offset-4 group-hover:underline">
            {r.d.name}
            <span className="ml-2 text-[12px] font-medium text-muted">{r.d.country}</span>
          </span>
          <span className="mt-1 flex flex-wrap gap-1.5">
            {r.reasons.map((reason) => (
              <span key={reason} className="rounded-full bg-subtle px-2 py-0.5 text-[11px] font-semibold text-muted">
                {reason}
              </span>
            ))}
          </span>
        </span>
        <span className="shrink-0 text-right text-[13px] text-muted tabular-nums">
          <span className="block font-bold text-ink">{r.score}%</span>
          {range(r.cost.total)}
        </span>
      </Link>
      <CompareToggle slug={r.d.slug} name={r.d.name} />
    </li>
  );
}

export default async function RecommendPage({ searchParams }: PageProps<"/travel/recommend">) {
  const q = parseRecommendQuery(await searchParams);
  const { matches, others } = recommend(q);
  const month = seoulMonth();
  const anySample = [...matches, ...others].some((r) => r.cost.isSample);
  const initial = {
    people: String(q.people),
    budget: String(q.budget),
    nights: String(q.nights),
    month: q.month === null ? heroQuery.month.defaultValue : String(q.month),
    with: q.with,
    focus: q.focus,
  };
  const focusLabel = optionLabel(heroQuery.focus, q.focus);
  const total = matches.length + others.length;
  const excluded = destinationSummaries.filter((s) => !isRecommendable(s.slug));
  // 맞는 곳이 3곳보다 적으면 조건을 조금 넘는 곳으로 채운다 (비교 페이지는 2곳 이상이어야 비교 표를 보여주므로)
  // 비교·상세·시뮬레이션으로 넘어가도 같은 일정·인원·총예산으로 계산되도록 넘긴다
  const trip: TripParams = { nights: q.nights, people: q.people, budget: q.budget };
  const compareIds = [...matches, ...others].slice(0, 3).map((r) => r.d.slug);

  return (
    <CompareTray trip={trip}>
    <Container className="pt-12 pb-24 lg:pt-16">
      <header className="max-w-3xl">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">Search by conditions</p>
        <h1 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.045em]">
          예산과 여행 조건에 맞는 해외여행지 추천
        </h1>
        <p className="mt-5 text-[16px] leading-7 text-muted sm:text-[17px]">
          <strong className="font-semibold text-ink">
            {optionLabel(heroQuery.companion, q.with)} 총 {optionLabel(heroQuery.people, q.people)} · {nightsLabel(q.nights)}
            {q.month !== null && ` · ${q.month}월`} · 총예산 {won(q.budget)}
          </strong>
          (1인 약 {won(q.budget / q.people)}) ·{" "}
          {q.focus === "any" ? (
            "여행 목적과 상관없이 "
          ) : (
            <>
              <strong className="font-semibold text-ink">{focusLabel}</strong> 여행 기준으로{" "}
            </>
          )}
          {total}곳 중 <strong className="font-semibold text-ink">{matches.length}곳</strong>이 조건에 맞아요.
        </p>
        {excluded.length > 0 && (
          <p className="mt-3 text-[13px] leading-6 text-muted">
            외교부 여행경보 2단계 이상인 {josaEun(excluded.map((s) => s.name).join("·"))} 추천에서 제외했습니다 ({ADVISORY_CHECKED_AT} 확인). 여행지
            정보는 각 상세 페이지에서 경보와 함께 볼 수 있습니다.
          </p>
        )}
      </header>

      <div className="mt-10">
        <QueryBuilder key={JSON.stringify(initial)} initial={initial} submitLabel="다시 찾기" />
      </div>

      <section aria-labelledby="results-title" className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
          <h2 id="results-title" className="text-[24px] font-bold tracking-[-0.035em]">
            조건에 맞는 여행지 <span className="text-muted tabular-nums">{matches.length}</span>
          </h2>
          {anySample && (
            <p className="flex items-center gap-2 text-[12px] text-muted">
              <DataStatusBadge status="sample" /> 경비는 실제 가격이 아닌 예시 값
            </p>
          )}
        </div>

        {matches.length > 0 ? (
          <>
            <ol className="divide-y divide-line border-b border-line">
              {matches.slice(0, TOP_MATCHES).map((r, idx) => (
                <ResultCard key={r.d.slug} r={r} rank={idx + 1} month={month} focusLabel={focusLabel} q={q} />
              ))}
            </ol>
            {matches.length > TOP_MATCHES && (
              <details className="group">
                <MoreSummary count={matches.length - TOP_MATCHES} />
                <ol start={TOP_MATCHES + 1} className="divide-y divide-line border-b border-line">
                  {matches.slice(TOP_MATCHES).map((r, idx) => (
                    <ResultCard
                      key={r.d.slug}
                      r={r}
                      rank={TOP_MATCHES + idx + 1}
                      month={month}
                      focusLabel={focusLabel}
                      q={q}
                    />
                  ))}
                </ol>
              </details>
            )}
          </>
        ) : (
          <div className="py-14 text-center">
            <p className="text-[18px] font-bold tracking-[-0.02em]">지금 조건에 딱 맞는 여행지가 없어요.</p>
            <p className="mt-2 text-[15px] text-muted">예산을 늘리거나 일정을 바꿔보세요. 아래에서 조건을 조금 넘는 곳을 확인할 수 있어요.</p>
          </div>
        )}
      </section>

      {others.length > 0 && (
        <section aria-labelledby="others-title" className="mt-14">
          <h2 id="others-title" className="border-b border-ink pb-4 text-[20px] font-bold tracking-[-0.03em]">
            조건을 조금 넘는 여행지 <span className="text-muted tabular-nums">{others.length}</span>
          </h2>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {others.slice(0, TOP_OTHERS).map((r) => (
              <OtherItem key={r.d.slug} r={r} trip={trip} />
            ))}
          </ul>
          {others.length > TOP_OTHERS && (
            <details className="group">
              <MoreSummary count={others.length - TOP_OTHERS} />
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {others.slice(TOP_OTHERS).map((r) => (
                  <OtherItem key={r.d.slug} r={r} trip={trip} />
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href={`/travel/compare?ids=${compareIds.join(",")}${tripQuery(trip)}`} variant="ghost">
          상위 3곳 바로 비교하기
        </ButtonLink>
        <ButtonLink href="/about/data#match" variant="ghost">
          일치도 계산 방식
        </ButtonLink>
      </div>

      <p className="mt-8 max-w-3xl text-[12px] leading-5 text-muted">
        조건 일치도 = 여행 목적 지표 {WEIGHTS.purpose}점 + 예산 여유 {WEIGHTS.budget}점 + 여행 시기 {WEIGHTS.season}점 + 일정{" "}
        {WEIGHTS.nights}점 + 비행 부담 {WEIGHTS.flight}점. 동행(혼자·친구·연인·가족)은 인원·숙소 계산에만 쓰고 점수에는 넣지 않습니다. 예산이 많이 남을수록, 고른 달이 여행하기
        좋은 달일수록, 고른 일정이 여행지 추천 일정과 가까울수록, 여행 일수에 비해 비행시간이 짧을수록 점수가 높습니다. 여행 시기를 고르지
        않거나 여행 목적을 &lsquo;상관없음&rsquo;으로 고르면 그 항목을 빼고 나머지 점수를 100점으로 환산합니다. 가장
        알뜰하게 써도 예산을 넘거나 여행지별 권장 최소 일정보다 짧으면 &lsquo;조건을 조금 넘는 여행지&rsquo;로 분류합니다. 경비는
        항공·숙박·식비·현지 교통을 합친 값이며, 숙박은 2인 1실 기준이고 혼자이거나 인원이 홀수면 남는 1명도 방 하나를 쓰는 것으로
        계산합니다. 쇼핑·입장권 등 개인 지출은 포함하지 않습니다. 여행지 지표는 편집자 기준 참고 지표입니다.
      </p>
    </Container>
    </CompareTray>
  );
}
