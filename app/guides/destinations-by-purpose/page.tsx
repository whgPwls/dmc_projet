import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getArticle } from "@/data/articles";
import { scoreCriteria, SCORE_DISCLAIMER, type ScoreAxis } from "@/data/score-criteria";
import { destinationSummaries } from "@/data/travel/destinations";
import { estimateTripCost, getDestination } from "@/data/travel/details";
import { isRecommendable } from "@/data/travel/advisories";
import { manwon, nightsLabel } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ScoreDots } from "@/components/ui/ScoreDots";
import { ArticleHeader } from "@/components/guides/ArticleHeader";
import { AdUnit } from "@/components/ads/AdUnit";
import { siteConfig } from "@/lib/site";

const article = getArticle("destinations-by-purpose");

export const metadata: Metadata = pageMetadata({
  title: article.title,
  description: article.description,
  path: `/guides/${article.slug}`,
  type: "article",
});

/** 조건 찾기의 '여행 목적'과 같은 5개 지표 (이동 편의(mobility)는 여행 목적 선택지가 아니라 뺀다) */
const PURPOSE_AXES: ScoreAxis[] = ["food", "shopping", "sightseeing", "nature", "relaxation"];
const LIMIT = 8;
const mid = (r: { min: number; max: number }) => (r.min + r.max) / 2;

function topByAxis(axis: ScoreAxis) {
  return destinationSummaries
    .filter((s) => isRecommendable(s.slug))
    .map((s) => getDestination(s.slug)!)
    .filter((d) => d.scores[axis] >= 4)
    .map((d) => ({ d, score: d.scores[axis], cost: estimateTripCost(d.costs, d.recommendedNights) }))
    .sort((a, b) => b.score - a.score || mid(a.cost.total) - mid(b.cost.total))
    .slice(0, LIMIT);
}

export default function DestinationsByPurposePage() {
  const sections = PURPOSE_AXES.map((axis) => ({
    axis,
    criterion: scoreCriteria.find((c) => c.axis === axis)!,
    rows: topByAxis(axis),
  }));

  return (
    <Container className="pt-12 pb-24 lg:pt-16">
      <ArticleHeader article={article}>
        <p>
          이 사이트는 여행지마다 맛집·쇼핑·관광·자연·휴양·이동 편의 6개 지표를 5점 만점으로 매깁니다. 그 가운데 여행 목적과 바로 연결되는
          5개 지표에서 4점 이상을 받은 여행지 가운데, 점수가 높고 경비가 낮은 순으로 목적별 상위 {LIMIT}곳을 골랐습니다. {SCORE_DISCLAIMER}.
        </p>
      </ArticleHeader>

      {sections.map(({ axis, criterion, rows }, i) => (
        <Section key={axis} id={axis} no={String(i + 1).padStart(2, "0")} title={`${criterion.label} 여행지 추천`}>
          <p className="mb-5 text-[15px] leading-7 text-muted">
            {criterion.question} 기준으로 4점 이상인 여행지 중 상위 {LIMIT}곳입니다. 5점은 &lsquo;{criterion.levels[5]}&rsquo; 수준입니다.
          </p>
          <ul className="divide-y divide-line border-y border-line">
            {rows.map(({ d, score, cost }) => (
              <li key={d.slug} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6">
                <div>
                  <Link href={`/travel/${d.slug}`} className="text-[17px] font-bold tracking-[-0.02em] underline-offset-4 hover:underline">
                    {d.name}
                  </Link>
                  <span className="ml-2 text-[13px] text-muted">
                    {d.country} · {nightsLabel(d.recommendedNights)}
                  </span>
                  <p className="mt-1 text-[13px] text-muted">{d.tagline}</p>
                </div>
                <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1.5">
                  <ScoreDots value={score} size="md" />
                  <p className="text-[14px] font-semibold tabular-nums">
                    {manwon(cost.total.min)}~{manwon(cost.total.max)}원
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-muted">
            {criterion.label} 기준으로 예산·기간까지 직접 넣어 찾으려면{" "}
            <Link href={`/travel/recommend?focus=${axis}`} className="underline underline-offset-2 hover:text-ink">
              조건 찾기
            </Link>
            를 이용하세요.
          </p>
        </Section>
      ))}

      <div className="flex flex-wrap gap-3 border-t border-line pt-10">
        <ButtonLink href="/travel/recommend">예산·기간으로 여행지 찾기</ButtonLink>
        <ButtonLink href="/travel/compare" variant="ghost">
          여행지 나란히 비교하기
        </ButtonLink>
      </div>

      <AdUnit slot={siteConfig.adSlots.belowContent} className="border-t border-line pt-10" />
    </Container>
  );
}
