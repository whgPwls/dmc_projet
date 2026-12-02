import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getArticle } from "@/data/articles";
import { flightHours } from "@/lib/recommend";
import { destinationSummaries } from "@/data/travel/destinations";
import { estimateTripCost, getDestination, type Destination } from "@/data/travel/details";
import { isRecommendable } from "@/data/travel/advisories";
import { manwon, nightsLabel } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArticleHeader } from "@/components/guides/ArticleHeader";
import { AdUnit } from "@/components/ads/AdUnit";
import { siteConfig } from "@/lib/site";

const article = getArticle("destinations-by-flight-time");

export const metadata: Metadata = pageMetadata({
  title: article.title,
  description: article.description,
  path: `/guides/${article.slug}`,
  type: "article",
});

/** 인천 출발 편도 비행시간 구간. flightHours()는 flightTime 값("약 2시간 30분")에서 읽는다 (lib/recommend.ts) */
const BANDS = [
  { id: "short", label: "2시간 이내", hint: "주말에 다녀올 수 있는 가까운 여행지", max: 2 },
  { id: "mid", label: "2~4시간", hint: "1박 2일부터 넉넉하게 노려볼 거리", max: 4 },
  { id: "long", label: "4~8시간", hint: "3박 이상 일정에 어울리는 거리", max: 8 },
  { id: "far", label: "8시간 초과", hint: "장거리라 일정을 길게 잡을수록 유리", max: Infinity },
] as const;

function bandRows(min: number, max: number) {
  return destinationSummaries
    .filter((s) => isRecommendable(s.slug))
    .map((s) => getDestination(s.slug)!)
    .map((d) => ({ d, hours: flightHours(d) }))
    .filter((r): r is { d: Destination; hours: number } => r.hours !== undefined && r.hours > min && r.hours <= max)
    .sort((a, b) => a.hours - b.hours);
}

export default function DestinationsByFlightTimePage() {
  const sections = BANDS.map((band, i) => ({
    ...band,
    rows: bandRows(i === 0 ? 0 : BANDS[i - 1].max, band.max),
  }));

  return (
    <Container className="pt-12 pb-24 lg:pt-16">
      <ArticleHeader article={article}>
        <p>
          비행시간이 짧을수록 이동에 쓰는 시간이 줄어 짧은 일정에도 어울리고, 길어질수록 현지에서 쓸 시간을 넉넉히 잡아야 본전을
          뽑습니다. 인천 출발 편도 비행시간 기준으로 가까운 곳부터 먼 곳까지 묶어 정리했습니다.
        </p>
      </ArticleHeader>

      {sections.map(({ id, label, hint, rows }, i) => (
        <Section key={id} id={id} no={String(i + 1).padStart(2, "0")} title={`${label} 여행지`}>
          <p className="mb-5 text-[15px] leading-7 text-muted">
            {hint}입니다. {rows.length}곳이 있습니다.
          </p>
          {rows.length > 0 ? (
            <ul className="divide-y divide-line border-y border-line">
              {rows.map(({ d }) => {
                const cost = estimateTripCost(d.costs, d.recommendedNights);
                return (
                  <li key={d.slug} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                    <div>
                      <Link
                        href={`/travel/${d.slug}`}
                        className="text-[17px] font-bold tracking-[-0.02em] underline-offset-4 hover:underline"
                      >
                        {d.name}
                      </Link>
                      <span className="ml-2 text-[13px] text-muted">
                        {d.country} · {d.flightTime.value}
                        {d.flightVia && ` (${d.flightVia} 경유)`}
                        {d.flightSeasonal && ` (직항 ${d.flightSeasonal.directMonths} · ${d.flightSeasonal.offMonths} ${d.flightSeasonal.via} 경유 ${d.flightSeasonal.time})`}
                      </span>
                    </div>
                    <p className="text-[13px] text-muted sm:text-right">
                      {nightsLabel(d.recommendedNights)} ·{" "}
                      <span className="font-semibold text-ink tabular-nums">
                        {manwon(cost.total.min)}~{manwon(cost.total.max)}원
                      </span>
                    </p>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-[14px] text-muted">이 구간에 해당하는 여행지가 아직 없습니다.</p>
          )}
        </Section>
      ))}

      <div className="flex flex-wrap gap-3 border-t border-line pt-10">
        <ButtonLink href="/travel/recommend">여행 기간으로 조건 찾기</ButtonLink>
        <ButtonLink href="/travel" variant="ghost">
          지역별 여행지 전체 보기
        </ButtonLink>
      </div>

      <AdUnit slot={siteConfig.adSlots.belowContent} className="border-t border-line pt-10" />
    </Container>
  );
}
