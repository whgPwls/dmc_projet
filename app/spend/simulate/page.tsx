import type { Metadata } from "next";
import Link from "next/link";
import { feedAlternates } from "@/lib/site";
import { destinationSummaries } from "@/data/travel/destinations";
import { destinationDetails, estimateTripCost, isIndexable } from "@/data/travel/details";
import { isSpendIndexable, spendGuides, type SpendKey } from "@/data/spend";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SpendSimulator, type SimTravel } from "@/components/spend/SpendSimulator";

export const metadata: Metadata = {
  title: "이 돈으로 무엇을 할 수 있을까? 예산별 소비 시뮬레이션",
  description:
    "예산을 입력하면 갈 수 있는 해외여행지, 자취로 버틸 수 있는 기간, 살 수 있는 전자제품 등급, 즐길 수 있는 취미 기간을 한 화면에서 비교합니다.",
  alternates: { canonical: "/spend/simulate", types: feedAlternates },
  // 예산마다 URL이 달라지고 가격이 아직 샘플이므로 데이터가 모두 준비되기 전까지 색인하지 않는다.
  ...(isSpendIndexable() && Object.values(destinationDetails).every(isIndexable) ? {} : { robots: { index: false, follow: true } }),
};

export default async function SpendSimulatePage({ searchParams }: PageProps<"/spend/simulate">) {
  const sp = await searchParams;
  const n = Number(sp.budget);
  const budget = Number.isFinite(n) && n >= 0 && n <= 1_000_000_000 ? Math.round(n) : 1_000_000;
  const pick = spendGuides.find((g) => g.key === sp.pick)?.key as SpendKey | undefined;

  const travel: SimTravel[] = destinationSummaries.map((s) => {
    const d = destinationDetails[s.slug];
    return { slug: s.slug, name: s.name, nights: d.recommendedNights, total: estimateTripCost(d.costs, d.recommendedNights).total };
  });

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Spend Simulation" title="이 돈으로 무엇을 할 수 있을까?">
        <p>예산을 넣으면 여행·자취·전자제품·취미에 썼을 때 각각 어디까지 가능한지 나란히 보여드립니다. 금액을 바꾸면 결과가 바로 바뀝니다.</p>
      </PageHeader>

      <SpendSimulator key={`${budget}-${pick}`} initialBudget={budget} pick={pick} travel={travel} isSample={!isSpendIndexable() || !Object.values(destinationDetails).every(isIndexable)} />

      <section aria-labelledby="how-title" className="mt-20 border-t border-line pt-14">
        <h2 id="how-title" className="text-[26px] font-bold tracking-[-0.035em]">
          어떻게 계산하나요?
        </h2>
        <div className="doc mt-6 max-w-3xl">
          <ul>
            <li>
              <strong>여행</strong>: 여행지별 추천 일정의 1인 경비(항공·숙박·식비·현지 교통)가 최대값까지 예산 안이면 ‘넉넉하게 가능’, 최소값만 예산
              안이면 ‘아껴 쓰면 가능’으로 분류합니다.
            </li>
            <li>
              <strong>자취</strong>: 월세·관리비·공과금·식비·통신비·생활용품을 합친 월 생활비(범위의 중간값)로 예산을 나눕니다. 보증금과 이사 비용은
              포함하지 않습니다.
            </li>
            <li>
              <strong>전자제품</strong>: 등급별 가격대의 중간값이 예산 안에 드는 가장 높은 등급을 보여줍니다.
            </li>
            <li>
              <strong>취미</strong>: 예산에서 시작 비용(장비 등)을 먼저 빼고, 남은 돈으로 월 비용을 낼 수 있는 기간을 계산합니다.
            </li>
          </ul>
          <p>
            항목별 비용 범위와 비용을 아끼는 방법은 <Link href="/spend">소비 유형 보기</Link>에서, 여행 경비를 더 자세히 조정하려면{" "}
            <Link href="/travel/simulate">여행 시뮬레이션</Link>에서 확인하세요. 표시된 가격은 실제 시세가 아닌 샘플 값입니다 —{" "}
            <Link href="/about/data">데이터 출처와 기준</Link>.
          </p>
        </div>
      </section>
    </Container>
  );
}
