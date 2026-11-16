import Link from "next/link";
import { destinationSummaries } from "@/data/travel/destinations";
import { isRecommendable } from "@/data/travel/advisories";
import { destinationDetails, estimateTripCost } from "@/data/travel/details";
import type { DestinationImageKey } from "@/data/travel/images";
import { manwon, nightsLabel } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/**
 * 인기 여행지 경비 바로가기 (홈).
 * 링크 문구가 사람들이 검색하는 말(예: "오사카 3박 4일 여행 경비")이 되도록 구성하고,
 * 금액·좋은 시기는 상세 데이터에서 계산해 데이터가 바뀌면 함께 바뀐다.
 */
const popular: DestinationImageKey[] = [
  "osaka",
  "tokyo",
  "fukuoka",
  "sapporo",
  "danang",
  "nhatrang",
  "bangkok",
  "taipei",
  "cebu",
  "guam",
  "hongkong",
  "paris",
  // 위 여행지가 여행경보로 추천에서 빠지면 아래 순서로 채운다
  "singapore",
  "kyoto",
  "okinawa",
];
const POPULAR_COUNT = 12;

export function PopularDestinations() {
  const items = popular.filter(isRecommendable).slice(0, POPULAR_COUNT).map((slug) => {
    const s = destinationSummaries.find((d) => d.slug === slug)!;
    const d = destinationDetails[slug];
    const { total } = estimateTripCost(d.costs, d.recommendedNights);
    return {
      slug,
      name: s.name,
      nights: d.recommendedNights,
      total,
      months: [...d.bestMonths].sort((a, b) => a - b).join("·"),
    };
  });

  return (
    <section aria-labelledby="popular-title" className="border-t border-line">
      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Popular destinations</p>
          <h2 id="popular-title" className="mt-3 text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.04em]">
            여행지별 경비,
            <br />
            한눈에.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-muted">
            오사카·도쿄·다낭·방콕 등 <strong className="font-semibold text-ink">{destinationSummaries.length}개 해외여행지</strong>의{" "}
            <strong className="font-semibold text-ink">여행 경비</strong>와 여행하기 좋은 달을 정리했습니다. 항공권·숙박·식비·현지
            교통비를 출처와 함께 더한 1인 기준 예상 경비입니다.
          </p>
          <Link href="/travel" className="group mt-6 inline-flex text-[14px] font-semibold">
            <span className="underline-offset-4 group-hover:underline">여행지 전체 보기</span>
            <span aria-hidden className="ml-1.5 transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </Reveal>

        <Reveal delay={80}>
          <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2">
            {items.map((i) => (
              <li key={i.slug} className="border-b border-line">
                <Link href={`/travel/${i.slug}`} className="group flex items-baseline justify-between gap-4 py-4">
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold underline-offset-4 group-hover:underline">
                      {i.name} {nightsLabel(i.nights)} 여행 경비
                    </span>
                    <span className="mt-0.5 block text-[13px] text-muted">좋은 시기 {i.months}월</span>
                  </span>
                  <span className="shrink-0 text-[14px] font-bold tabular-nums">
                    {manwon(i.total.min)}~{manwon(i.total.max)}원
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
