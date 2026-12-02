import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { groupCost } from "@/lib/recommend";
import { manwon, nightsLabel, wonRange } from "@/lib/format";
import { getArticle } from "@/data/articles";
import { destinationSummaries } from "@/data/travel/destinations";
import { estimateTripCost, getDestination } from "@/data/travel/details";
import { isRecommendable } from "@/data/travel/advisories";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArticleHeader } from "@/components/guides/ArticleHeader";
import { AdUnit } from "@/components/ads/AdUnit";
import { siteConfig } from "@/lib/site";

const article = getArticle("travel-with-1-million-won");

export const metadata: Metadata = pageMetadata({
  title: article.title,
  description: article.description,
  path: `/guides/${article.slug}`,
  type: "article",
});

const BUDGET = 1_000_000;
const NIGHTS = 3;
const mid = (r: { min: number; max: number }) => (r.min + r.max) / 2;
const monthList = (months: number[]) => `${[...months].sort((a, b) => a - b).join("·")}월`;

/**
 * 3박 4일 1인 경비(2인 1실 기준)로 100만원 안에 드는 여행지. 조건 찾기와 같은 계산식(data/travel/details.ts estimateTripCost)을 쓰고,
 * 여행경보 2단계 이상 지역과 최소 일정이 3박보다 긴 여행지는 뺀다.
 */
function budgetRows() {
  return destinationSummaries
    .filter((s) => isRecommendable(s.slug))
    .map((s) => getDestination(s.slug)!)
    .filter((d) => d.minNights <= NIGHTS)
    .map((d) => {
      const duo = estimateTripCost(d.costs, NIGHTS);
      const solo = groupCost(d, NIGHTS, 1);
      const flight = duo.items.find((i) => i.key === "flight")!.total;
      return { d, total: duo.total, solo: solo.total, flightShare: mid(flight) / mid(duo.total) };
    })
    .sort((a, b) => mid(a.total) - mid(b.total));
}

function RowList({ rows }: { rows: ReturnType<typeof budgetRows> }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map(({ d, total }) => (
        <li key={d.slug} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
          <div>
            <Link href={`/travel/${d.slug}`} className="text-[17px] font-bold tracking-[-0.02em] underline-offset-4 hover:underline">
              {d.name}
            </Link>
            <span className="ml-2 text-[13px] text-muted">
              {d.country} · 좋은 시기 {monthList(d.bestMonths)}
            </span>
          </div>
          <p className="text-[15px] font-semibold tabular-nums">{wonRange(total)}</p>
        </li>
      ))}
    </ul>
  );
}

export default function TravelWithOneMillionPage() {
  const rows = budgetRows();
  const within = rows.filter((r) => r.total.max <= BUDGET);
  const tight = rows.filter((r) => r.total.min <= BUDGET && r.total.max > BUDGET);
  const shown = [...within, ...tight];
  const flightShare = Math.round((shown.reduce((s, r) => s + r.flightShare, 0) / shown.length) * 100);
  const soloWithin = rows.filter((r) => r.solo.max <= BUDGET);

  return (
    <Container className="pt-12 pb-24 lg:pt-16">
      <ArticleHeader article={article}>
        <p>
          연차를 이틀 정도 붙이면 다녀올 수 있는 {nightsLabel(NIGHTS)}, 1인 경비 100만원이면 어디까지 갈 수 있을까요? 항공권·숙박·식비·현지
          교통을 모두 더한 추정 경비로, 100만원 안에 넉넉하게 들어오는 곳 {within.length}곳과 아껴 쓰면 가능한 곳 {tight.length}곳을
          골랐습니다.
        </p>
      </ArticleHeader>

      <Section id="basis" no="01" title="어떻게 골랐나요">
        <div className="doc">
          <p>
            경비는 이 사이트의 여행지별 추정치로 계산했습니다. 인천 출발 왕복 항공권, 2명이 방 하나를 함께 쓸 때의 1인 숙박비(3박), 4일 동안의
            식비와 현지 교통·관광비를 더한 값입니다. 쇼핑과 기념품, 여행자 보험은 들어 있지 않습니다.
          </p>
          <p>
            각 여행지의 경비는 범위로 표시됩니다. 범위의 <strong>최대값까지 100만원 안</strong>이면 ‘넉넉하게 가능’, 가장 알뜰하게 썼을 때만
            100만원 안이면 ‘아껴 쓰면 가능’으로 나눴습니다. 외교부 여행경보 2단계 이상인 지역과, 3박으로는 일정이 너무 짧은 장거리 여행지는
            뺐습니다. 금액은 조사일 기준이라 예약 시점에는 달라질 수 있습니다.
          </p>
        </div>
      </Section>

      <Section id="within" no="02" title={`넉넉하게 가능한 곳 ${within.length}곳`}>
        <p className="mb-5 text-[15px] leading-7 text-muted">
          최대 경비 기준으로도 100만원 안에 들어오는 곳입니다. 대부분 일본·중화권·동남아 도시이며, 동남아 일부는 비행시간이 10시간 안팎이라 짧은 일정에는 부담이 될 수 있습니다.
        </p>
        <RowList rows={within} />
      </Section>

      {tight.length > 0 && (
        <Section id="tight" no="03" title={`아껴 쓰면 가능한 곳 ${tight.length}곳`}>
          <p className="mb-5 text-[15px] leading-7 text-muted">
            항공권을 싸게 사고 숙소·식사를 알뜰하게 고르면 100만원 안에 다녀올 수 있는 곳입니다. 성수기에 가거나 좋은 호텔을 고르면 예산을
            넘기 쉬우니 아래 ‘예산을 나누는 법’을 참고하세요.
          </p>
          <RowList rows={tight} />
        </Section>
      )}

      <Section id="split" no={tight.length > 0 ? "04" : "03"} title="100만원 안에서 예산을 나누는 법">
        <div className="doc">
          <p>
            위 여행지들은 1인 경비 가운데 항공권이 평균 <strong>약 {flightShare}%</strong>를 차지합니다. 항공권을 얼마에 사느냐가 전체 예산을
            가장 크게 좌우한다는 뜻입니다. 그래서 예산이 빠듯할수록 항공권부터 정하고 나머지를 맞추는 순서가 좋습니다.
          </p>
          <ul>
            <li>
              <strong>항공권은 연휴를 피해서.</strong> 설·추석·여름휴가처럼 수요가 몰리는 때는 같은 노선도 값이 크게 오릅니다. 날짜를 하루
              이틀 옮기거나 주중에 출발하는 것만으로 차이가 나는 경우가 많습니다.
            </li>
            <li>
              <strong>숙소는 위치와 가격을 함께 보기.</strong> 시내 중심에서 조금 떨어진 숙소는 싸지만, 매일 오가는 교통비와 시간이 늘어납니다.
              지하철역과 가까운지 먼저 확인하세요.
            </li>
            <li>
              <strong>식비는 하루 한 끼만 힘주기.</strong> 이 사이트의 식비 범위는 저렴한 식당 세 끼부터 ‘저렴한 식당 두 끼 + 중급 식당 한 끼’까지입니다.
              하루 한 끼만 맛집에 쓰면 범위 안에서 충분히 즐길 수 있습니다.
            </li>
          </ul>
        </div>
      </Section>

      <Section id="solo" no={tight.length > 0 ? "05" : "04"} title="혼자 가면 달라지는 점">
        <div className="doc">
          <p>
            위 목록은 2명이 방 하나를 나눠 쓰는 기준입니다. 혼자 방을 쓰면 숙박비를 모두 부담하므로, 최대 경비까지 100만원 안에 들어오는 곳이{" "}
            {within.length}곳에서 <strong>{soloWithin.length}곳</strong>으로 줄어듭니다. 혼자 간다면 일정을 하루 줄이거나, 1인실이 따로 있는
            호스텔·비즈니스호텔을 찾아보는 것이 방법입니다.
          </p>
          {soloWithin.length > 0 && (
            <p>
              혼자 가도 최대 경비까지 100만원 안인 곳:{" "}
              {soloWithin.map((r, i) => (
                <span key={r.d.slug}>
                  {i > 0 && ", "}
                  <Link href={`/travel/${r.d.slug}`}>{r.d.name}</Link>({manwon(r.solo.min)}~{manwon(r.solo.max)}원)
                </span>
              ))}
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`/travel/recommend?people=2&budget=${BUDGET * 2}&nights=${NIGHTS}`}>내 조건으로 다시 찾기</ButtonLink>
          <ButtonLink href={`/travel/simulate?budget=${BUDGET}&people=1&nights=${NIGHTS}`} variant="ghost">
            혼자 가는 경비 계산하기
          </ButtonLink>
        </div>
      </Section>

      <AdUnit slot={siteConfig.adSlots.belowContent} className="border-t border-line pt-10" />
    </Container>
  );
}
