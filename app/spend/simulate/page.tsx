import type { Metadata } from "next";
import { hasQuery, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { destinationSummaries } from "@/data/travel/destinations";
import { isRecommendable } from "@/data/travel/advisories";
import { destinationDetails, type CostKey } from "@/data/travel/details";
import { groupMultiplier } from "@/lib/trip-cost";
import { hasSpendSample, spendGuides, type SpendKey } from "@/data/spend";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SpendSimulator, type SimTravel } from "@/components/spend/SpendSimulator";

/** 예산을 미리 넣은 링크(?budget=…)는 같은 도구의 변형이므로 색인하지 않고, 기본 페이지만 색인한다. */
export async function generateMetadata({ searchParams }: PageProps<"/spend/simulate">): Promise<Metadata> {
  return pageMetadata({
    title: "이 돈으로 무엇을 할 수 있을까? 예산별 소비 시뮬레이션",
    description:
      "예산을 입력하면 갈 수 있는 해외여행지, 자취로 버틸 수 있는 기간, 살 수 있는 전자제품 등급, 즐길 수 있는 취미 기간을 한 화면에서 비교합니다.",
    path: "/spend/simulate",
    noindex: hasQuery(await searchParams),
  });
}

export default async function SpendSimulatePage({ searchParams }: PageProps<"/spend/simulate">) {
  const sp = await searchParams;
  // 빈 값(?budget=)은 Number("") === 0이 되므로 문자열이 있을 때만 받는다
  const n = typeof sp.budget === "string" && sp.budget.trim() !== "" ? Number(sp.budget) : NaN;
  const budget = Number.isFinite(n) && n >= 0 && n <= 1_000_000_000 ? Math.round(n) : 1_000_000;
  const pick = spendGuides.find((g) => g.key === sp.pick)?.key as SpendKey | undefined;

  let travelSample = false;
  // 외교부 여행경보 2단계 이상 지역은 "갈 수 있는 여행지"에 넣지 않는다
  const travel: SimTravel[] = destinationSummaries.filter((s) => isRecommendable(s.slug)).map((s) => {
    const d = destinationDetails[s.slug];
    // 혼자 가는 경비로 판정한다 — 방 하나를 모두 부담 (여행 시뮬레이션 people=1과 같은 규칙, lib/trip-cost.ts)
    const m = groupMultiplier(d.recommendedNights, 1);
    const keys = Object.keys(d.costs) as CostKey[];
    travelSample ||= keys.some((k) => d.costs[k].status === "sample");
    const total = {
      min: keys.reduce((sum, k) => sum + d.costs[k].value.min * m[k], 0),
      max: keys.reduce((sum, k) => sum + d.costs[k].value.max * m[k], 0),
    };
    return { slug: s.slug, name: s.name, nights: d.recommendedNights, total };
  });
  const isSample = travelSample || hasSpendSample();

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Spend Simulation" title="이 돈으로 무엇을 할 수 있을까?">
        <p>예산을 넣으면 여행·자취·전자제품·취미에 썼을 때 각각 어디까지 가능한지 나란히 보여드립니다. 금액을 바꾸면 결과가 바로 바뀝니다.</p>
      </PageHeader>

      <SpendSimulator key={`${budget}-${pick}`} initialBudget={budget} pick={pick} travel={travel} isSample={isSample} />

      <section aria-labelledby="how-title" className="mt-20 border-t border-line pt-14">
        <h2 id="how-title" className="text-[26px] font-bold tracking-[-0.035em]">
          어떻게 계산하나요?
        </h2>
        <div className="doc mt-6 max-w-3xl">
          <ul>
            <li>
              <strong>여행</strong>: 여행지별 추천 일정으로 혼자 갈 때의 경비(항공·숙박·식비·현지 교통, 숙소는 방 하나를 혼자 쓰는 기준)가 최대값까지 예산 안이면 ‘넉넉하게 가능’, 최소값만 예산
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
            <Link href="/travel/simulate">여행 시뮬레이션</Link>에서 확인하세요. 항목별 출처와 아직 샘플인 항목은 소비 유형 보기의 각 표 아래에서 확인할 수 있습니다 —{" "}
            <Link href="/about/data">데이터 출처와 기준</Link>.
          </p>
        </div>
      </section>
    </Container>
  );
}
