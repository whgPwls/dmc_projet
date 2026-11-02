import type { Metadata } from "next";
import Link from "next/link";
import { feedAlternates } from "@/lib/site";
import { destinationSummaries } from "@/data/travel/destinations";
import { destinationDetails, isIndexable, type CostKey } from "@/data/travel/details";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { TripSimulator, type SimDestination } from "@/components/travel/TripSimulator";

export const metadata: Metadata = {
  title: "여행 경비 시뮬레이션",
  description:
    "여행지·일정·인원·예산을 정하고 항공권·숙소·식사·현지 교통 수준을 바꿔가며 해외여행 총경비와 예산 대비 남는 금액을 바로 계산해보세요.",
  alternates: { canonical: "/travel/simulate", types: feedAlternates },
  // 경비가 아직 샘플이므로 데이터가 모두 준비되기 전까지 색인하지 않는다.
  ...(Object.values(destinationDetails).every(isIndexable) ? {} : { robots: { index: false, follow: true } }),
};

/** 정수 쿼리를 범위 안에서만 받는다 */
function intParam(raw: string | string[] | undefined, min: number, max: number, fallback: number): number {
  const n = Number(raw);
  return Number.isInteger(n) && n >= min && n <= max ? n : fallback;
}

export default async function SimulatePage({ searchParams }: PageProps<"/travel/simulate">) {
  const sp = await searchParams;
  const destinations: SimDestination[] = destinationSummaries.map((s) => {
    const d = destinationDetails[s.slug];
    return {
      slug: s.slug,
      name: s.name,
      country: s.country,
      recommendedNights: d.recommendedNights,
      minNights: d.minNights,
      costs: Object.fromEntries(Object.entries(d.costs).map(([k, v]) => [k, v.value])) as Record<CostKey, { min: number; max: number }>,
      isSample: Object.values(d.costs).some((c) => c.status === "sample"),
    };
  });
  const dest = destinations.find((d) => d.slug === sp.dest) ?? destinations[0];
  const initial = {
    dest: dest.slug,
    nights: intParam(sp.nights, 1, 7, dest.recommendedNights),
    people: intParam(sp.people, 1, 6, 2),
    budget: intParam(sp.budget, 0, 100_000_000, 2_000_000),
  };

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Simulate" title="내 예산으로 여행 구성하기">
        <p>
          항공권·숙소·식사·현지 교통을 어느 수준으로 할지 고르면 총경비와 예산 대비 남는 금액이 바로 바뀝니다. 같은 여행지라도 선택에 따라
          경비가 얼마나 달라지는지 확인해 보세요.
        </p>
      </PageHeader>

      <TripSimulator key={JSON.stringify(initial)} destinations={destinations} initial={initial} />

      <section aria-labelledby="how-title" className="mt-20 border-t border-line pt-14">
        <h2 id="how-title" className="text-[26px] font-bold tracking-[-0.035em]">
          어떻게 계산하나요?
        </h2>
        <div className="doc mt-6 max-w-3xl">
          <ul>
            <li>
              여행지마다 항공·숙박·식비·현지 교통의 1인 비용을 <strong>범위(최소~최대)</strong>로 정리해 두었습니다. 선택지의 왼쪽은 최소값,
              가운데는 중간값, 오른쪽은 최대값을 씁니다.
            </li>
            <li>
              <strong>항공</strong>은 인원 수만큼, <strong>숙박</strong>은 2인 1실 기준으로 방 수(인원 ÷ 2, 올림) × 박 수만큼,{" "}
              <strong>식비·교통</strong>은 인원 × 일 수만큼 곱합니다.
            </li>
            <li>쇼핑, 입장권, 여행자 보험, 유심·로밍 등 개인 지출은 포함하지 않으니 여유 예산을 따로 잡아두세요.</li>
          </ul>
          <p>
            조건에 맞는 여행지부터 찾고 싶다면 <Link href="/travel/recommend">조건으로 찾기</Link>를, 여러 곳을 한 번에 보고 싶다면{" "}
            <Link href="/travel/compare">여행지 비교</Link>를 이용하세요. 데이터의 상태와 출처는 <Link href="/about/data">데이터 출처와 기준</Link>
            에서 확인할 수 있습니다.
          </p>
        </div>
      </section>
    </Container>
  );
}
