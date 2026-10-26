import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { heroQuery } from "@/data/home";
import { scoreLabel } from "@/data/score-criteria";
import { destinationDetails, isIndexable } from "@/data/travel/details";
import { getDestinationImage } from "@/data/travel/destinations";
import { manwon, nightsLabel } from "@/lib/format";
import { WEIGHTS, budgetFit, isGoodMonth, optionLabel, parseRecommendQuery, recommend, type BudgetFit } from "@/lib/recommend";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { QueryBuilder } from "@/components/home/QueryBuilder";

export const metadata: Metadata = {
  title: "조건으로 찾는 해외여행지",
  description:
    "예산, 여행 기간, 인원, 동행, 여행 목적을 넣으면 조건에 맞는 해외여행지를 일치도 순으로 보여주고 1인·전체 예상 경비와 예산 대비 남는 금액을 계산합니다.",
  alternates: { canonical: "/travel/recommend" },
  // 결과가 쿼리마다 달라지고 비용이 아직 샘플이므로, 여행지 데이터가 모두 준비되기 전까지 색인하지 않는다.
  ...(Object.values(destinationDetails).every(isIndexable) ? {} : { robots: { index: false, follow: true } }),
};

const fitStyle: Record<BudgetFit, { label: string; className: string }> = {
  within: { label: "예산 안", className: "bg-status-verified-bg text-status-verified" },
  tight: { label: "예산 빠듯", className: "bg-status-sample-bg text-status-sample" },
  over: { label: "예산 초과", className: "bg-accent-soft text-accent-ink" },
};

const won = (n: number) => `${manwon(n)}원`;
const range = (r: { min: number; max: number }) => `${manwon(r.min)}~${manwon(r.max)}원`;

function budgetMessage(fit: BudgetFit, total: { min: number; max: number }, budget: number): string {
  if (fit === "within") return `최대 경비 기준으로도 약 ${won(budget - total.max)} 남아요`;
  if (fit === "tight") return `알뜰하게 쓰면 예산 안, 넉넉하게 쓰면 최대 ${won(total.max - budget)} 초과`;
  return `가장 알뜰하게 써도 약 ${won(total.min - budget)} 초과`;
}

function seoulMonth(): number {
  return Number(new Intl.DateTimeFormat("en", { month: "numeric", timeZone: "Asia/Seoul" }).format(new Date()));
}

export default async function RecommendPage({ searchParams }: PageProps<"/travel/recommend">) {
  const q = parseRecommendQuery(await searchParams);
  const results = recommend(q);
  const month = seoulMonth();
  const anySample = results.some((r) => r.cost.isSample);
  const initial = { people: String(q.people), budget: String(q.budget), nights: String(q.nights), with: q.with, focus: q.focus };
  const focusLabel = optionLabel(heroQuery.focus, q.focus);
  const withinCount = results.filter((r) => budgetFit(r.cost.total, q.budget).fit !== "over").length;

  return (
    <Container className="pt-12 pb-24 lg:pt-16">
      <header className="max-w-3xl">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">Search by conditions</p>
        <h1 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.045em]">
          조건에 맞는 해외여행지
        </h1>
        <p className="mt-5 text-[16px] leading-7 text-muted sm:text-[17px]">
          <strong className="font-semibold text-ink">
            {optionLabel(heroQuery.companion, q.with)} 총 {optionLabel(heroQuery.people, q.people)} · {nightsLabel(q.nights)} · 총예산{" "}
            {won(q.budget)}
          </strong>
          (1인 약 {won(q.budget / q.people)}) · <strong className="font-semibold text-ink">{focusLabel}</strong> 여행 기준으로{" "}
          {results.length}곳 중 {withinCount}곳이 예산 안에 들어올 수 있어요.
        </p>
      </header>

      <div className="mt-10">
        <QueryBuilder key={JSON.stringify(initial)} initial={initial} submitLabel="조건 바꿔서 다시 찾기" />
      </div>

      <section aria-labelledby="results-title" className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
          <h2 id="results-title" className="text-[24px] font-bold tracking-[-0.035em]">
            일치도 순 결과
          </h2>
          {anySample && (
            <p className="flex items-center gap-2 text-[12px] text-muted">
              <DataStatusBadge status="sample" /> 경비는 실제 가격이 아닌 예시 값
            </p>
          )}
        </div>

        <ol className="divide-y divide-line">
          {results.map((r, idx) => {
            const img = getDestinationImage(r.d.slug);
            const fit = fitStyle[r.budget.fit];
            const good = isGoodMonth(r.d.slug, month);
            return (
              <li key={r.d.slug} className="grid gap-5 py-8 md:grid-cols-[220px_1fr_auto] md:gap-8">
                <Link href={`/travel/${r.d.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-card bg-subtle" tabIndex={-1} aria-hidden>
                  <Image src={img.src} alt="" fill sizes="(min-width: 768px) 220px, 100vw" className="object-cover" />
                </Link>

                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                    <span className="text-ink tabular-nums">{String(idx + 1).padStart(2, "0")}</span> · {r.d.nameEn} · {r.d.country}
                  </p>
                  <h3 className="mt-1.5 text-[26px] font-bold tracking-[-0.04em]">
                    <Link href={`/travel/${r.d.slug}`} className="underline-offset-4 hover:underline">
                      {r.d.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[14px] text-muted">{r.d.tagline}</p>

                  <p className="mt-4 flex flex-wrap gap-2">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-semibold ${fit.className}`}>{fit.label}</span>
                    {good && (
                      <span className="inline-flex rounded-full bg-subtle px-2.5 py-1 text-[12px] font-semibold text-ink">
                        지금({month}월) 여행하기 좋은 달
                      </span>
                    )}
                  </p>

                  <dl className="mt-4 grid max-w-md grid-cols-3 gap-3 text-[12px]">
                    {[
                      { label: `${focusLabel} 지표`, value: r.parts.purpose, max: WEIGHTS.purpose },
                      { label: "예산 적합도", value: r.parts.budget, max: WEIGHTS.budget },
                      { label: scoreLabel[r.axis], value: r.parts.companion, max: WEIGHTS.companion },
                    ].map((p) => (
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
                    <span className={`text-[40px] leading-none font-bold tracking-[-0.04em] tabular-nums ${idx === 0 ? "text-accent-ink" : ""}`}>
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
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href={`/travel/compare?ids=${results.slice(0, 3).map((r) => r.d.slug).join(",")}`}>상위 3곳 비교하기</ButtonLink>
        <ButtonLink href="/about/data#match" variant="ghost">
          일치도 계산 방식
        </ButtonLink>
      </div>

      <p className="mt-8 max-w-3xl text-[12px] leading-5 text-muted">
        조건 일치도 = 여행 목적 지표 {WEIGHTS.purpose}점 + 예산 적합도 {WEIGHTS.budget}점 + 동행별 보조 지표 {WEIGHTS.companion}점. 경비는
        항공·숙박·식비·현지 교통을 합친 값이며, 숙박은 2인 1실 기준이며, 혼자이거나 인원이 홀수면 남는 1명도 방 하나를 쓰는 것으로 계산합니다. 쇼핑·입장권
        등 개인 지출은 포함하지 않습니다. 여행지 지표는 편집자 기준 참고 지표입니다.
      </p>
    </Container>
  );
}
