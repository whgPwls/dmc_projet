import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, UtensilsCrossed } from "lucide-react";
import { notFound } from "next/navigation";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { josaWa, manwon, nightsLabel, wonRange } from "@/lib/format";
import { groupCost } from "@/lib/recommend";
import { parseTripParams, tripQuery } from "@/lib/trip-params";
import { destinationSummaries, getArea, getDestinationImage, type DestinationSummary } from "@/data/travel/destinations";
import { destinationDetails, estimateTripCost, flightBasis, flightOffSeason, getDestination, isIndexable, type Destination } from "@/data/travel/details";
import { destinationGuides } from "@/data/travel/guides";
import { getSpotImage } from "@/data/travel/spot-images";
import { scoreCriteria, SCORE_DISCLAIMER } from "@/data/score-criteria";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { ScoreDots } from "@/components/ui/ScoreDots";
import { SourceNote } from "@/components/ui/SourceNote";
import { JsonLd } from "@/components/seo/JsonLd";
import { AdvisoryBadge, AdvisoryNotice } from "@/components/travel/Advisory";
import { isRecommendable, travelAdvisories } from "@/data/travel/advisories";
import { CostBreakdown } from "@/components/travel/CostBreakdown";
import { MonthlyWeather } from "@/components/travel/MonthlyWeather";
import { AdUnit } from "@/components/ads/AdUnit";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinationSummaries.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/travel/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  const img = getDestinationImage(d.slug);
  return pageMetadata({
    title: `${d.name} 여행 경비 총정리 | ${nightsLabel(d.recommendedNights)} 예상 비용·날씨·교통`,
    description: buildDescription(d),
    path: `/travel/${d.slug}`,
    type: "article",
    image: { url: img.src, width: img.width, height: img.height, alt: img.alt },
    // 직접 쓴 가이드가 없거나 비용·날씨가 샘플이면 색인하지 않는다 (data/travel/details.ts isIndexable)
    noindex: !isIndexable(d),
  });
}

/**
 * 여행지별 meta description. 문장 틀이 같아도 숫자·달·음식·볼거리가 여행지 데이터에서 들어가 페이지마다 달라진다.
 * 샘플 값은 사실처럼 보이지 않도록 description에 넣지 않는다.
 */
function buildDescription(d: Destination): string {
  const nights = nightsLabel(d.recommendedNights);
  const { total, isSample } = estimateTripCost(d.costs, d.recommendedNights);
  const foods = d.foods.slice(0, 2).map((f) => f.name).join("·");
  const sight = d.highlights[0]?.name;
  const parts = [
    isSample
      ? `${d.name} ${nights} 여행 경비 구성(항공·숙박·식비·교통)과 월별 날씨를 정리했습니다.`
      : `${d.name} ${nights} 1인 예상 경비는 항공·숙박·식비·교통을 더해 약 ${wonRange(total)}입니다.`,
    `여행하기 좋은 달은 ${monthList(d.bestMonths)}${d.flightTime.status === "sample" ? "" : `, ${flightPhrase(d)}`}.`,
    `${foods}${sight ? `, ${sight}` : ""} 등 음식·볼거리와 공항에서 시내 가는 법까지 확인하세요.`,
  ];
  return parts.join(" ");
}

/** 설명문용 비행 문구: "인천 직항 약 2시간", "인천→간사이공항 직항 …", "인천에서 두바이 경유 …", "인천에서 콜롬보 경유 벨라나 국제공항까지 …" */
function flightPhrase(d: Destination): string {
  const t = d.flightTime.value;
  if (d.flightVia) return `인천에서 ${d.flightVia} 경유${d.arrivalAirport ? ` ${d.arrivalAirport}까지` : ""} ${t}`;
  const off = d.flightSeasonal && ` (${d.flightSeasonal.offMonths}에는 ${d.flightSeasonal.via} 경유 ${d.flightSeasonal.time})`;
  return `인천${d.arrivalAirport ? `→${d.arrivalAirport}` : ""} ${flightBasis(d)} ${t}${off ?? ""}`;
}

/** "중동·기타" 안에서 서로 가까운 나라끼리 묶은 하위 권역 (관련 여행지에서 같은 권역으로 본다) */
const SUB_REGIONS: { name: string; countries: Set<string> }[] = [
  { name: "중동", countries: new Set(["아랍에미리트", "카타르", "이집트", "튀르키예"]) },
  { name: "중앙아시아", countries: new Set(["카자흐스탄", "우즈베키스탄", "몽골"]) },
];

/**
 * 관련 여행지 점수. 페이지에 보이는 데이터로 설명할 수 있는 기준만 쓴다.
 * 같은 나라 4 · 같은 권역 2 · 여행 특성 지표(1~5)가 비슷할수록 최대 2 · 1인 경비 중간값 차이 25% 이내 1 (50% 이내 0.5)
 * "중동·기타"는 여러 지역을 묶은 분류라 같은 권역으로 치지 않고, 그 안의 하위 권역(중동·중앙아시아)끼리만 묶는다.
 */
function relatedScore(d: Destination, o: DestinationSummary): { score: number; reason: string } {
  const od = destinationDetails[o.slug];
  const sameCountry = o.country === d.country;
  const subRegion = SUB_REGIONS.find((r) => r.countries.has(d.country) && r.countries.has(o.country));
  const sameArea = (getArea(o) === getArea(d) && getArea(d) !== "중동·기타") || subRegion !== undefined;
  const axes = scoreCriteria.map((c) => c.axis);
  const traitGap = axes.reduce((sum, a) => sum + Math.abs(d.scores[a] - od.scores[a]), 0) / axes.length; // 0~4
  const mid = (r: { min: number; max: number }) => (r.min + r.max) / 2;
  const dCost = mid(estimateTripCost(d.costs, d.recommendedNights).total);
  const oCost = mid(estimateTripCost(od.costs, od.recommendedNights).total);
  const costGap = Math.abs(dCost - oCost) / dCost;
  const score =
    (sameCountry ? 4 : 0) + (sameArea ? 2 : 0) + Math.max(0, 2 - traitGap) + (costGap <= 0.25 ? 1 : costGap <= 0.5 ? 0.5 : 0);
  const reason = [
    sameCountry ? `같은 ${d.country}` : sameArea ? `같은 ${subRegion?.name ?? getArea(d)} 권역` : "",
    traitGap <= 0.5 ? "비슷한 여행 특성" : "",
    costGap <= 0.25 ? "비슷한 1인 경비" : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return { score, reason };
}

const monthList = (months: number[]) => `${[...months].sort((a, b) => a - b).join("·")}월`;

/** 목차와 섹션 번호. 가이드 섹션(plan·tips·faq)은 그 여행지에 직접 쓴 가이드가 있을 때만 나온다. */
const toc = [
  { id: "cost", label: "예상 경비" },
  { id: "plan", label: "추천 일정" },
  { id: "tips", label: "여행 팁" },
  { id: "weather", label: "월별 날씨" },
  { id: "transport", label: "공항 → 시내" },
  { id: "food", label: "음식·볼거리" },
  { id: "scores", label: "참고 지표" },
  { id: "faq", label: "자주 묻는 질문" },
];

export default async function DestinationPage({ params, searchParams }: PageProps<"/travel/[slug]">) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();

  const sp = await searchParams;
  // 조건 찾기·비교에서 고른 일정을 들고 왔으면 그 일정 기준으로, 아니면 추천 일정 기준으로 경비를 보여준다
  // 인원·총예산도 들고 왔으면 일행 전체 경비를 함께 보여주고, 시뮬레이션·비교 링크에도 그대로 넘긴다
  const trip = parseTripParams(sp);
  const nights = trip.nights ?? d.recommendedNights;
  const party = trip.people !== undefined ? groupCost(d, nights, trip.people).total : undefined;
  const carry = tripQuery({ nights, people: trip.people, budget: trip.budget });
  const customNights = nights !== d.recommendedNights;

  const img = getDestinationImage(d.slug);
  const { total, isSample } = estimateTripCost(d.costs, nights);
  const guide = destinationGuides[d.slug];
  const sections = toc.filter((t) => guide || !["plan", "tips", "faq"].includes(t.id));
  const no = (id: string) => String(sections.findIndex((t) => t.id === id) + 1).padStart(2, "0");
  // 나라·권역·여행 특성·경비가 가까운 순으로 3곳 (relatedScore)
  const others = destinationSummaries
    .filter((o) => o.slug !== d.slug && isRecommendable(o.slug))
    .map((o) => ({ ...o, ...relatedScore(d, o) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const path = `/travel/${d.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "홈", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "여행지", item: absoluteUrl("/travel") },
            { "@type": "ListItem", position: 3, name: d.name, item: absoluteUrl(path) },
          ],
        }}
      />
      {isIndexable(d) && guide && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: guide.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}

      <Container className="pt-8 lg:pt-12">
        <nav aria-label="현재 위치" className="text-[13px] text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">
                홈
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/travel" className="hover:text-ink">
                여행지
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="font-semibold text-ink">
              {d.name}
            </li>
          </ol>
        </nav>

        <header className="grid gap-10 pt-8 pb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14 lg:pb-20">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold tracking-[0.16em] text-muted uppercase">
              {d.nameEn} · {d.region} · {d.country}
            </p>
            <h1 className="mt-4 font-bold tracking-[-0.05em]">
              <span className="block text-[clamp(3rem,9vw,6rem)] leading-[0.95]">{d.name}</span>
              <span className="mt-4 block text-[clamp(1.25rem,2.6vw,1.75rem)] leading-snug tracking-[-0.035em]">
                {nightsLabel(nights)} 여행 경비·날씨·교통 정리
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted sm:text-[17px] sm:leading-8">{d.intro}</p>
            <p className="mt-5 text-[13px] text-ink/70">{d.tags.join(" · ")}</p>
            <AdvisoryNotice advisory={travelAdvisories[d.slug]} name={d.name} className="mt-4" />

            <dl className="mt-8 grid grid-cols-2 gap-y-5 border-t border-ink pt-5 sm:grid-cols-4">
              <div>
                <dt className="text-[12px] text-muted">{customNights ? "선택한 일정" : "추천 일정"}</dt>
                <dd className="mt-1 text-[18px] font-bold tracking-[-0.03em]">{nightsLabel(nights)}</dd>
                {customNights && (
                  <p className="mt-1 text-[12px] text-muted">추천 일정은 {nightsLabel(d.recommendedNights)}</p>
                )}
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[12px] text-muted">
                  1인 예상 경비 {isSample && <DataStatusBadge status="sample" />}
                </dt>
                <dd className="mt-1 text-[18px] font-bold tracking-[-0.03em] tabular-nums">
                  {manwon(total.min)}~{manwon(total.max)}
                </dd>
                {customNights && <p className="mt-1 text-[12px] text-muted">{nightsLabel(nights)} 기준</p>}
              </div>
              <div>
                <dt className="text-[12px] text-muted">비행시간</dt>
                <dd className="mt-1 text-[18px] font-bold tracking-[-0.03em]">
                  {d.flightTime.value.replace("약 ", "")}
                  {(d.arrivalAirport || d.flightVia || d.flightSeasonal) && (
                    <span className="block text-[12px] font-medium tracking-normal text-muted">
                      {[(d.flightVia || d.flightSeasonal) && flightBasis(d), d.arrivalAirport && `${d.arrivalAirport}까지`].filter(Boolean).join(" · ")}
                    </span>
                  )}
                  {d.flightSeasonal && (
                    <span className="block text-[12px] font-medium tracking-normal text-muted">{flightOffSeason(d)}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-muted">좋은 시기</dt>
                <dd className="mt-1 text-[18px] font-bold tracking-[-0.03em]">{monthList(d.bestMonths)}</dd>
              </div>
            </dl>
          </div>

          {/* min-w-0: 저작자 표기가 길면 truncate가 동작하도록 그리드 칸이 늘어나지 않게 한다 */}
          <figure className="min-w-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-hero bg-subtle">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                preload
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[11px] text-muted">
              <PhotoCredit credit={img.credit} className="block truncate" />
            </figcaption>
          </figure>
        </header>
      </Container>

      <div className="sticky top-16 z-40 border-y border-line bg-bg/90 backdrop-blur-md">
        <Container>
          <nav aria-label="페이지 목차" className="-mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8">
            <ul className="flex gap-6 py-3 text-[14px] font-medium whitespace-nowrap text-muted">
              {sections.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="hover:text-ink">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>

      <Container className="pb-24">
        <Section id="cost" no={no("cost")} title={`${d.name} 여행 예상 경비`}>
          {customNights && (
            <p className="mb-5 text-[14px] leading-6 text-muted">
              검색하신 <strong className="font-semibold text-ink">{nightsLabel(nights)}</strong> 기준으로 계산했습니다. 이
              여행지의 추천 일정은 {nightsLabel(d.recommendedNights)}입니다.
            </p>
          )}
          {party && trip.people !== undefined && (
            <p className="mb-5 rounded-ui bg-subtle px-4 py-3 text-[14px] leading-6">
              검색하신 <strong className="font-semibold">{trip.people}명</strong> 기준 일행 전체 경비는{" "}
              <strong className="font-semibold tabular-nums">{wonRange(party)}</strong>입니다
              {trip.budget !== undefined && ` (총예산 ${manwon(trip.budget)}원)`}. 아래 표는 1인 기준입니다.
            </p>
          )}
          <CostBreakdown costs={d.costs} nights={nights} />
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={`/travel/simulate?dest=${d.slug}${carry}`}>내 예산으로 시뮬레이션</ButtonLink>
            <ButtonLink
              href={`/travel/compare?ids=${[d.slug, ...others.slice(0, 2).map((o) => o.slug)].join(",")}${carry}`}
              variant="ghost"
            >
              다른 여행지와 비교
            </ButtonLink>
            <ButtonLink href="/travel/recommend" variant="ghost">
              조건에 맞는 여행지 찾기
            </ButtonLink>
          </div>
        </Section>

        {guide && (
          <>
            <Section id="plan" no={no("plan")} title={`${d.name} ${nightsLabel(guide.itinerary.length - 1)} 추천 일정`}>
              <ol className="divide-y divide-line border-y border-line">
                {guide.itinerary.map((day, i) => (
                  <li key={day.title} className="grid gap-2 py-6 sm:grid-cols-[5rem_1fr] sm:gap-6">
                    <p className="text-[13px] font-bold text-accent-ink tabular-nums">{i + 1}일차</p>
                    <div>
                      <h3 className="text-[18px] font-bold tracking-[-0.02em]">{day.title}</h3>
                      <p className="mt-2 text-[15px] leading-7 text-muted">{day.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="tips" no={no("tips")} title="알아두면 좋은 점">
              <ul className="grid gap-4 sm:grid-cols-2">
                {guide.tips.map((t) => (
                  <li key={t.title} className="rounded-card border border-line bg-surface p-5">
                    <h3 className="text-[16px] font-bold tracking-[-0.02em]">{t.title}</h3>
                    <p className="mt-2 text-[14px] leading-6 text-muted">{t.body}</p>
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 border-b border-ink pb-3 text-[13px] font-semibold tracking-[0.08em] text-muted">주의할 점</h3>
              <ul className="divide-y divide-line">
                {guide.cautions.map((c) => (
                  <li key={c} className="py-3.5 text-[15px] leading-7">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] text-muted">가이드 작성일 {guide.updatedAt}</p>
            </Section>
          </>
        )}

        <Section id="weather" no={no("weather")} title="월별 날씨와 여행 시기">
          <p className="text-[15px] leading-7">
            <strong className="font-semibold">{monthList(d.bestMonths)}</strong>이 비교적 여행하기 좋습니다.{" "}
            <span className="text-muted">{d.seasonNote}</span>
          </p>
          <div className="mt-6">
            {d.weather ? (
              <MonthlyWeather name={d.name} weather={d.weather} bestMonths={d.bestMonths} />
            ) : (
              <p className="rounded-card border border-dashed border-line px-5 py-6 text-[14px] text-muted">
                월별 기온·강수량은 공식 기상청 평년값을 확인하는 중입니다. 확인되면 출처와 함께 표시됩니다.
              </p>
            )}
          </div>
        </Section>

        <Section id="transport" no={no("transport")} title="공항에서 시내까지">
          <p className="text-[15px] leading-7 text-muted">
            인천 출발 {flightBasis(d)} 기준{d.arrivalAirport ? ` ${d.arrivalAirport}까지` : ""} 비행시간은{" "}
            <strong className="font-semibold text-ink">{d.flightTime.value}</strong>입니다.
            {d.flightSeasonal &&
              ` 직항이 없는 ${d.flightSeasonal.offMonths}에는 ${d.flightSeasonal.via} 경유로 ${d.flightSeasonal.time} 걸립니다.`}
            {d.arrivalAirport && ` ${d.name}에 가려면 ${d.arrivalAirport}에서 아래 방법으로 이동합니다.`}
          </p>
          <ul className="mt-6 divide-y divide-line rounded-card border border-line bg-surface">
            {d.transport.value.map((t) => (
              <li key={`${t.route}-${t.mode}`} className="grid gap-1 p-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                <div>
                  <p className="text-[15px] font-semibold">{t.route}</p>
                  <p className="mt-0.5 text-[14px] text-muted">{t.mode}</p>
                </div>
                <p className="text-[15px] font-bold tabular-nums">{t.time}</p>
              </li>
            ))}
          </ul>
          <SourceNote data={d.transport} className="mt-3" />
        </Section>

        <Section id="food" no={no("food")} title="대표 음식과 볼거리">
          <div className="grid gap-10 sm:grid-cols-2">
            {[
              { heading: "먹어볼 것", items: d.foods, Icon: UtensilsCrossed },
              { heading: "가볼 곳", items: d.highlights, Icon: MapPin },
            ].map((group) => (
              <div key={group.heading}>
                <h3 className="border-b border-ink pb-3 text-[13px] font-semibold tracking-[0.08em] text-muted">{group.heading}</h3>
                <ul className="divide-y divide-line">
                  {group.items.map((i) => {
                    const photo = getSpotImage(slug, i.name);
                    return (
                      <li key={i.name} className="flex gap-4 py-4">
                        {/* 사진이 없는 항목은 같은 크기의 아이콘 자리로 줄을 맞춘다 */}
                        <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-ui bg-subtle sm:w-32">
                          {photo ? (
                            <Image src={photo.src} alt={photo.alt} fill sizes="128px" className="object-cover" />
                          ) : (
                            <group.Icon aria-hidden size={22} strokeWidth={1.75} className="absolute inset-0 m-auto text-ink/25" />
                          )}
                        </div>
                        <div className="min-w-0 self-center">
                          <p className="text-[17px] font-bold tracking-[-0.02em]">{i.name}</p>
                          <p className="mt-1 text-[14px] text-muted">{i.note}</p>
                          {photo && <PhotoCredit credit={photo.credit} className="mt-1.5 block truncate text-[11px] text-muted/80" />}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="scores" no={no("scores")} title="편집자 참고 지표">
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {scoreCriteria.map((c) => (
              <div key={c.axis} className="flex items-center justify-between border-b border-line py-3.5">
                <dt className="text-[15px] font-semibold">{c.label}</dt>
                <dd>
                  <ScoreDots value={d.scores[c.axis]} size="md" />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[13px] text-muted">
            {SCORE_DISCLAIMER} ·{" "}
            <Link href="/about/data#scores" className="underline underline-offset-2 hover:text-ink">
              평가 기준 보기
            </Link>
          </p>
        </Section>

        {guide && (
          <Section id="faq" no={no("faq")} title="자주 묻는 질문">
            <dl className="divide-y divide-line border-y border-line">
              {guide.faqs.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="text-[16px] font-bold tracking-[-0.02em]">{f.q}</dt>
                  <dd className="mt-2 text-[15px] leading-7 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        <AdUnit slot={siteConfig.adSlots.belowContent} className="border-t border-line py-10" />

        <section aria-labelledby="others-title" className="border-t border-line pt-14">
          <h2 id="others-title" className="text-[26px] font-bold tracking-[-0.035em]">
            {josaWa(d.name)} 비슷한 여행지
          </h2>
          <p className="mt-2 text-[14px] text-muted">나라·권역, 여행 특성 지표, 1인 예상 경비가 가까운 곳을 골랐습니다.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map((o) => {
              const oImg = getDestinationImage(o.slug);
              return (
                <li key={o.slug}>
                  <Link href={`/travel/${o.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-subtle">
                      <Image
                        src={oImg.src}
                        alt={oImg.alt}
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                      {o.nameEn} · {o.region}
                    </p>
                    <p className="mt-1 text-[20px] font-bold tracking-[-0.04em] underline-offset-4 group-hover:underline">
                      {o.name}
                    </p>
                    <p className="mt-1 text-[14px] text-muted">{o.tagline}</p>
                    {o.reason && <p className="mt-2 text-[12px] font-medium text-ink/70">{o.reason}</p>}
                    <AdvisoryBadge advisory={travelAdvisories[o.slug]} className="mt-2" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </Container>
    </>
  );
}
