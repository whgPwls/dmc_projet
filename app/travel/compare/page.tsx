import type { Metadata } from "next";
import { hasQuery, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import Form from "next/form";
import { AdvisoryBadge } from "@/components/travel/Advisory";
import { travelAdvisories } from "@/data/travel/advisories";
import Image from "next/image";
import Link from "next/link";
import { heroQuery } from "@/data/home";
import { scoreCriteria, SCORE_DISCLAIMER } from "@/data/score-criteria";
import { destinationSummaries, getArea, getDestinationImage } from "@/data/travel/destinations";
import { costLabels, destinationDetails, estimateTripCost, flightBasis, flightOffSeason, getDestination, type CostKey, type Destination } from "@/data/travel/details";
import { approxWon, manwon, nightsLabel, wonRange } from "@/lib/format";
import { budgetFit, groupCost } from "@/lib/recommend";
import { parseTripParams, tripQuery } from "@/lib/trip-params";
import { groupMultiplier } from "@/lib/trip-cost";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScoreDots } from "@/components/ui/ScoreDots";
import { CompareTray } from "@/components/travel/CompareTray";
import { ComparePicker, type CompareCard } from "@/components/travel/ComparePicker";

const compareDescription =
  "최대 3개 해외여행지를 선택해 항공권, 숙박비, 식비, 교통비와 비행시간, 여행하기 좋은 달, 공항 교통을 나란히 비교해 보세요.";

/** 여행지를 고른 비교 결과(?ids=…)는 조합마다 URL이 생기므로 색인하지 않고, 기본 비교 페이지만 색인한다. */
export async function generateMetadata({ searchParams }: PageProps<"/travel/compare">): Promise<Metadata> {
  return pageMetadata({
    title: `해외여행 경비 비교 | 일본·베트남·대만 여행지 비교 - ${siteConfig.name}`,
    absoluteTitle: true,
    description: compareDescription,
    path: "/travel/compare",
    noindex: hasQuery(await searchParams),
  });
}

const MAX = 3;
const costKeys = Object.keys(costLabels) as CostKey[];

/** ?ids=a,b,c 또는 ?ids=a&ids=b 둘 다 받는다. 없는 여행지·중복은 버리고 최대 3곳까지만 쓴다. */
function parseIds(raw: string | string[] | undefined): Destination[] {
  const ids = (Array.isArray(raw) ? raw : [raw ?? ""]).flatMap((v) => v.split(","));
  return [...new Set(ids)].flatMap((id) => getDestination(id) ?? []).slice(0, MAX);
}

/** 비교 탭 고르기 화면의 카드 목록 (/travel 목록과 같은 데이터 구성, components/travel/DestinationBrowser.tsx) */
function buildPickerCards(): CompareCard[] {
  return destinationSummaries.map((s) => {
    const d = destinationDetails[s.slug];
    const { total, isSample } = estimateTripCost(d.costs, d.recommendedNights);
    const img = getDestinationImage(s.slug);
    return {
      slug: s.slug,
      name: s.name,
      nameEn: s.nameEn,
      country: s.country,
      tagline: s.tagline,
      area: getArea(s),
      nights: d.recommendedNights,
      total,
      isSample,
      advisory: travelAdvisories[s.slug],
      img: { src: img.src, alt: img.alt },
    };
  });
}

/** 일행 전체 비용 범위 (조건 찾기·시뮬레이션과 같은 배수 규칙, lib/trip-cost.ts) */
function groupTotal(d: Destination, nights: number, people: number) {
  const m = groupMultiplier(nights, people);
  const keys = Object.keys(d.costs) as (keyof typeof d.costs)[];
  return {
    min: keys.reduce((sum, k) => sum + d.costs[k].value.min * m[k], 0),
    max: keys.reduce((sum, k) => sum + d.costs[k].value.max * m[k], 0),
  };
}

/** 조건 찾기 결과와 같은 예산 판정 (lib/recommend.ts budgetFit) */
function budgetText(total: { min: number; max: number }, budget: number): string {
  const { fit } = budgetFit(total, budget);
  if (fit === "within") return `예산 안 · ${approxWon(budget - total.max)} 남음`;
  if (fit === "tight") return "알뜰하게 쓰면 예산 안";
  return `예산 ${approxWon(total.min - budget)} 초과`;
}

const monthList = (months: number[]) => `${[...months].sort((a, b) => a - b).join("·")}월`;

export default async function ComparePage({ searchParams }: PageProps<"/travel/compare">) {
  const sp = await searchParams;
  const list = parseIds(sp.ids);

  // 아직 2곳 미만을 골랐으면(처음 들어왔을 때 포함) 비교표 대신 전체 여행지에서 고르는 화면을 보여준다
  if (list.length < 2) {
    return (
      <Container className="pt-16 pb-24 lg:pt-24">
        <PageHeader eyebrow="Compare" title="해외여행 경비 비교">
          <p>{compareDescription}</p>
        </PageHeader>
        <CompareTray initial={list.map((d) => d.slug)} trip={parseTripParams(sp)}>
          <ComparePicker cards={buildPickerCards()} />
        </CompareTray>
      </Container>
    );
  }

  // 일정을 고르지 않으면 각 여행지의 추천 일정으로 비교한다.
  // 인원을 고르면(조건 찾기에서 넘어온 경우 포함) 조건 찾기·시뮬레이션과 같은 규칙으로 일행 전체 경비를 계산한다.
  const trip = parseTripParams(sp);
  const fixedNights = trip.nights;
  const people = trip.people;
  const rows = list.map((d) => {
    const nights = fixedNights ?? d.recommendedNights;
    return { d, nights, cost: people !== undefined ? groupCost(d, nights, people) : estimateTripCost(d.costs, nights) };
  });
  // 총예산은 일행 전체 금액이므로 인원을 정했을 때만 예산과 비교한다
  const budget = people !== undefined ? trip.budget : undefined;
  const carry = (nights: number) => tripQuery({ nights, people, budget: trip.budget });
  const cheapest = Math.min(...rows.map((r) => r.cost.total.min));
  const anySample = rows.some((r) => r.cost.isSample);
  // Tailwind가 클래스를 찾을 수 있도록 전체 문자열로 둔다
  const cols = rows.length === 3 ? "grid-cols-[120px_repeat(3,minmax(180px,1fr))]" : "grid-cols-[120px_repeat(2,minmax(180px,1fr))]";

  const rowClass = `grid ${cols} gap-4 border-b border-line py-4 text-[14px]`;
  const headClass = "text-[13px] font-semibold text-muted";

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Compare" title="해외여행 경비 비교">
        <p>
          최대 {MAX}개 여행지를 선택해 항공권, 숙박비, 식비, 교통비와 여행 시기를 한눈에 비교해 보세요. 일정을 정하면 모든 여행지를 같은
          일정으로 계산합니다.
        </p>
      </PageHeader>

      <Form action="/travel/compare" aria-label="비교할 여행지 선택" className="rounded-panel border border-line bg-surface p-4 shadow-float sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto] lg:items-end">
          {Array.from({ length: MAX }, (_, i) => (
            <label key={i} className="text-[13px] font-semibold">
              여행지 {i + 1}
              <select
                name="ids"
                defaultValue={list[i]?.slug ?? ""}
                className="mt-1.5 block h-11 w-full rounded-ui border border-line bg-surface px-3 text-[15px] font-normal"
              >
                {i >= 2 && <option value="">선택 안 함</option>}
                {destinationSummaries.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} ({s.country})
                  </option>
                ))}
              </select>
            </label>
          ))}
          <label className="text-[13px] font-semibold">
            일정
            <select
              name="nights"
              defaultValue={fixedNights ? String(fixedNights) : ""}
              className="mt-1.5 block h-11 w-full rounded-ui border border-line bg-surface px-3 text-[15px] font-normal"
            >
              <option value="">여행지별 추천 일정</option>
              {heroQuery.nights.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[13px] font-semibold">
            인원
            <select
              name="people"
              defaultValue={people ? String(people) : ""}
              className="mt-1.5 block h-11 w-full rounded-ui border border-line bg-surface px-3 text-[15px] font-normal"
            >
              <option value="">1인 기준</option>
              {heroQuery.people.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.value === "1" ? "1명(혼자)" : `${o.label} 합계`}
                </option>
              ))}
            </select>
          </label>
          {trip.budget !== undefined && <input type="hidden" name="budget" value={trip.budget} />}
          <button
            type="submit"
            className="h-11 rounded-full bg-ink px-6 text-[14px] font-semibold text-white transition-colors hover:bg-black sm:col-span-2 lg:col-span-1"
          >
            비교하기
          </button>
        </div>
      </Form>

      <section aria-labelledby="result-title" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
          <h2 id="result-title" className="text-[24px] font-bold tracking-[-0.035em]">
            {rows.map((r) => r.d.name).join(" vs ")}
          </h2>
          {anySample && (
            <p className="flex items-center gap-2 text-[12px] text-muted">
              <DataStatusBadge status="sample" /> 경비·비행시간·교통은 실제 정보가 아닌 예시 값
            </p>
          )}
        </div>

        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="min-w-fit">
            {/* 여행지 헤더 */}
            <div className={`grid ${cols} gap-4 py-6`}>
              <span />
              {rows.map(({ d }) => {
                const img = getDestinationImage(d.slug);
                return (
                  <Link key={d.slug} href={`/travel/${d.slug}?${carry(rows.find((r) => r.d.slug === d.slug)!.nights).slice(1)}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-subtle">
                      <Image src={img.src} alt={img.alt} fill sizes="300px" className="object-cover" />
                    </div>
                    <p className="mt-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                      {d.nameEn} · {d.country}
                    </p>
                    <p className="mt-1 text-[22px] font-bold tracking-[-0.04em] underline-offset-4 group-hover:underline">{d.name}</p>
                    <AdvisoryBadge advisory={travelAdvisories[d.slug]} className="mt-2" />
                  </Link>
                );
              })}
            </div>

            <h3 className="border-b border-ink pt-4 pb-3 text-[15px] font-bold">
              경비 ({people === undefined ? "1인" : people === 1 ? "혼자 · 방 1개" : `${people}명 합계`})
              {budget !== undefined && <span className="ml-2 text-[13px] font-normal text-muted">총예산 {manwon(budget)}원</span>}
            </h3>
            <div className={rowClass}>
              <span className={headClass}>합계</span>
              {rows.map(({ d, nights, cost }) => (
                <p key={d.slug}>
                  <span className={`block text-[20px] font-bold tracking-[-0.03em] tabular-nums ${cost.total.min === cheapest ? "text-accent-ink" : ""}`}>
                    {manwon(cost.total.min)}~{manwon(cost.total.max)}원
                  </span>
                  <span className="text-[12px] text-muted">
                    {nightsLabel(nights)} 기준{cost.total.min === cheapest && " · 가장 저렴"}
                  </span>
                  {people !== undefined && people > 1 && (
                    <span className="block text-[12px] text-muted tabular-nums">1인당 {wonRange({ min: cost.total.min / people, max: cost.total.max / people })}</span>
                  )}
                  {budget !== undefined && <span className="mt-1 block text-[12px] font-semibold">{budgetText(cost.total, budget)}</span>}
                </p>
              ))}
            </div>
            {costKeys.map((key) => (
              <div key={key} className={rowClass}>
                <span className={headClass}>{costLabels[key].label}</span>
                {rows.map(({ d, cost }) => {
                  const item = cost.items.find((i) => i.key === key)!;
                  return (
                    <span key={d.slug} className="tabular-nums">
                      {wonRange(item.total)}
                    </span>
                  );
                })}
              </div>
            ))}

            <h3 className="border-b border-ink pt-10 pb-3 text-[15px] font-bold">일정·날씨·교통</h3>
            <div className={rowClass}>
              <span className={headClass}>비행시간</span>
              {rows.map(({ d }) => (
                <span key={d.slug}>
                  {d.flightTime.value}
                  {(d.arrivalAirport || d.flightVia || d.flightSeasonal) && (
                    <span className="block text-[12px] text-muted">
                      {[(d.flightVia || d.flightSeasonal) && flightBasis(d), d.arrivalAirport && `${d.arrivalAirport}까지`].filter(Boolean).join(" · ")}
                    </span>
                  )}
                  {d.flightSeasonal && <span className="block text-[12px] text-muted">{flightOffSeason(d)}</span>}
                </span>
              ))}
            </div>
            <div className={rowClass}>
              <span className={headClass}>추천 일정</span>
              {rows.map(({ d }) => (
                <span key={d.slug}>
                  {nightsLabel(d.recommendedNights)}
                  <span className="block text-[12px] text-muted">최소 {nightsLabel(d.minNights)}</span>
                </span>
              ))}
            </div>
            <div className={rowClass}>
              <span className={headClass}>좋은 시기</span>
              {rows.map(({ d }) => (
                <span key={d.slug}>
                  <strong className="font-semibold">{monthList(d.bestMonths)}</strong>
                  <span className="mt-1 block text-[12px] leading-5 text-muted">{d.seasonNote}</span>
                </span>
              ))}
            </div>
            <div className={rowClass}>
              <span className={headClass}>공항 → 시내</span>
              {rows.map(({ d }) => {
                const t = d.transport.value[0];
                return (
                  <span key={d.slug}>
                    {t.mode} <strong className="font-semibold">{t.time}</strong>
                    <span className="block text-[12px] text-muted">{t.route}</span>
                  </span>
                );
              })}
            </div>
            <div className={rowClass}>
              <span className={headClass}>대표 음식</span>
              {rows.map(({ d }) => (
                <span key={d.slug}>{d.foods.map((f) => f.name).join(", ")}</span>
              ))}
            </div>

            <h3 className="border-b border-ink pt-10 pb-3 text-[15px] font-bold">여행 특성</h3>
            {scoreCriteria.map((c) => (
              <div key={c.axis} className={`${rowClass} items-center`}>
                <span className={headClass}>{c.label}</span>
                {rows.map(({ d }) => (
                  <ScoreDots key={d.slug} value={d.scores[c.axis]} size="md" />
                ))}
              </div>
            ))}

            <div className={`grid ${cols} gap-4 pt-6`}>
              <span />
              {rows.map(({ d, nights }) => (
                <ButtonLink key={d.slug} href={`/travel/simulate?dest=${d.slug}${carry(nights)}`} variant="ghost" className="w-fit">
                  {d.name} 시뮬레이션
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-[12px] leading-5 text-muted">
          경비는 {people !== undefined ? `${people}명 일행 전체의 ` : "1인 기준 "}항공(왕복)·숙박(
          {people !== undefined ? `2인 1실, 방 ${Math.ceil(people / 2)}개` : "2인 1실 기준 1인 몫"})·식비·현지 교통을 합친 값이며 쇼핑·입장권 등 개인 지출은 포함하지 않습니다. 여행
          특성은 {SCORE_DISCLAIMER}입니다.{" "}
          <Link href="/about/data" className="underline underline-offset-2 hover:text-ink">
            데이터 출처와 기준
          </Link>
        </p>
      </section>

      <section aria-labelledby="basis-title" className="mt-20 border-t border-line pt-14">
        <h2 id="basis-title" className="text-[26px] font-bold tracking-[-0.035em]">
          해외여행 경비 비교 기준
        </h2>
        <div className="doc mt-6 max-w-3xl">
          <h3 className="pt-4 text-[17px] font-bold tracking-[-0.02em] text-ink first:pt-0">무엇을 더해서 비교하나요</h3>
          <p>
            모든 여행지를 같은 네 항목 — 인천 출발 왕복 항공권, 숙박, 식비, 현지 교통·관광 — 으로 나눠 1인 기준으로 더합니다. 일정을 고르지
            않으면 여행지마다 추천 일정으로, 일정을 고르면 모든 여행지를 같은 일정으로 계산합니다. 금액은 하나의 값이 아니라 출처에서 확인한
            범위(최소~최대)로 보여드립니다.
          </p>
          <h3 className="pt-4 text-[17px] font-bold tracking-[-0.02em] text-ink first:pt-0">항공권과 숙박비는 어떻게 계산하나요</h3>
          <ul>
            <li>
              <strong>항공권</strong>: 왕복 1인 요금 범위를 한 번 더합니다. 일정이 길어져도 항공권 금액은 그대로입니다.
            </li>
            <li>
              <strong>숙박</strong>: 숙박 데이터는 2인 1실 요금의 1인 몫이며, 박 수만큼 곱합니다.
            </li>
            <li>
              <strong>식비·현지 교통</strong>: 하루 비용에 여행 일수(박 수 + 1)를 곱합니다.
            </li>
          </ul>
          <h3 className="pt-4 text-[17px] font-bold tracking-[-0.02em] text-ink first:pt-0">혼자 갈 때와 둘이 갈 때 1인 비용은 왜 다른가요</h3>
          <p>
            숙박은 방 단위로 계산합니다. 둘이 가면 방 하나를 나눠 쓰지만, 혼자 가면 방 하나 값을 모두 부담하므로 1인 경비가 숙박비만큼
            올라갑니다. 지금 비교 중인 여행지로 계산하면 다음과 같습니다.
          </p>
        </div>
        <div className="mt-6 max-w-3xl overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-ink text-[13px] text-muted">
                <th scope="col" className="py-3 pr-4 font-semibold">여행지 · 일정</th>
                <th scope="col" className="py-3 pr-4 font-semibold">혼자 갈 때 (1인)</th>
                <th scope="col" className="py-3 pr-4 font-semibold">둘이 갈 때 1인당</th>
                <th scope="col" className="py-3 font-semibold">둘이 갈 때 합계</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map(({ d, nights }) => {
                const solo = groupTotal(d, nights, 1);
                const duo = groupTotal(d, nights, 2);
                return (
                  <tr key={d.slug}>
                    <th scope="row" className="py-3 pr-4 font-semibold">
                      {d.name} <span className="font-normal text-muted">· {nightsLabel(nights)}</span>
                    </th>
                    <td className="py-3 pr-4 tabular-nums">{wonRange(solo)}</td>
                    <td className="py-3 pr-4 tabular-nums">{wonRange({ min: duo.min / 2, max: duo.max / 2 })}</td>
                    <td className="py-3 tabular-nums">{wonRange(duo)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {anySample && (
            <p className="mt-3 text-[12px] text-muted">
              <DataStatusBadge status="sample" /> 표시가 있는 여행지의 경비는 실제 가격이 아닌 예시 값입니다.
            </p>
          )}
        </div>
        <div className="doc mt-8 max-w-3xl">
          <h3 className="pt-4 text-[17px] font-bold tracking-[-0.02em] text-ink first:pt-0">비교할 때 주의할 점</h3>
          <ul>
            <li>예상 경비는 조사일 기준의 범위입니다. 성수기·연휴, 예약 시점, 환율에 따라 실제 금액은 범위를 벗어날 수 있습니다.</li>
            <li>쇼핑, 여행자 보험, 유심·로밍 같은 개인 지출은 포함하지 않으니 여유 예산을 따로 잡아두세요.</li>
            <li>
              일정이 다른 여행지끼리는 총액만으로 비교하기 어렵습니다. 위에서 같은 일정을 골라 비교하거나,{" "}
              <Link href="/travel/simulate">여행 경비 시뮬레이션</Link>에서 인원과 숙소 수준을 바꿔 계산해 보세요.
            </li>
            <li>
              항목별 출처와 조사일은 각 여행지 상세 페이지의 경비 표에서, 산정 방법은 <Link href="/about/data">데이터 출처와 기준</Link>에서 확인할 수
              있습니다.
            </li>
          </ul>
        </div>
      </section>
    </Container>
  );
}
