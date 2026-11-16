import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { destinationSummaries, getArea, getDestinationImage } from "@/data/travel/destinations";
import { destinationDetails, estimateTripCost } from "@/data/travel/details";
import { travelAdvisories } from "@/data/travel/advisories";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { DestinationBrowser, type DestinationCard } from "@/components/travel/DestinationBrowser";

export const metadata: Metadata = pageMetadata({
  title: `해외여행지 추천 ${destinationSummaries.length}곳 | 여행 경비·여행 시기 비교 - ${siteConfig.name}`,
  absoluteTitle: true,
  description: `일본, 베트남, 태국 등 ${destinationSummaries.length}개 해외여행지의 예상 경비와 추천 여행 시기를 비교해 보세요. 항공권, 숙박, 식비, 교통비를 한눈에 확인할 수 있습니다.`,
  path: "/travel",
});

const tips = [
  {
    title: "일정부터 정하세요",
    body: "2박 3일이면 비행 2시간 안팎의 일본·대만이, 4박 이상이면 동남아 휴양지나 장거리 여행지가 현실적입니다. 비행시간이 길수록 현지에서 쓰는 시간이 줄어듭니다.",
  },
  {
    title: "경비는 항공과 숙박이 좌우합니다",
    body: "대부분의 여행지에서 항공권과 숙박이 전체 경비의 절반 이상을 차지합니다. 같은 여행지라도 출발 시기와 예약 시점에 따라 차이가 커서, 경비는 범위로 보는 것이 정확합니다.",
  },
  {
    title: "날씨는 평년값으로 확인하세요",
    body: "장마·우기·태풍철은 여행지마다 다릅니다. 각 여행지 페이지의 월별 기온·강수량은 기상청 30년 평년값이라 해마다 달라지는 단기 예보보다 계획 단계에 적합합니다.",
  },
];

export default function TravelPage() {
  const cards: DestinationCard[] = destinationSummaries.map((s) => {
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
      bestMonths: d.bestMonths,
      advisory: travelAdvisories[s.slug],
      img: { src: img.src, alt: img.alt },
    };
  });

  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Travel" title={`해외여행지 추천 ${destinationSummaries.length}곳`}>
        <p>
          예산과 여행 기간에 맞춰 해외여행 경비와 추천 여행 시기를 비교해 보세요. 마음에 드는 곳을 누르면 경비 구성·월별 날씨·공항 교통·대표
          음식을 확인할 수 있습니다.
        </p>
      </PageHeader>

      <DestinationBrowser cards={cards} />

      <section aria-labelledby="tips-title" className="mt-20 border-t border-line pt-14">
        <h2 id="tips-title" className="text-[26px] font-bold tracking-[-0.035em]">
          여행지 고를 때 볼 것
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {tips.map((t, i) => (
            <li key={t.title} className="rounded-card border border-line bg-surface p-6">
              <p className="text-[13px] font-bold text-accent-ink tabular-nums">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[17px] font-bold tracking-[-0.02em]">{t.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{t.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/travel/recommend">조건으로 찾기</ButtonLink>
          <ButtonLink href="/travel/compare" variant="ghost">
            여행지 비교하기
          </ButtonLink>
        </div>
        <p className="mt-8 text-[12px] leading-5 text-muted">
          1인 예상 경비는 항공(왕복)·숙박(2인 1실 기준 1인 몫)·식비·현지 교통을 합친 값이며 쇼핑·입장권 등 개인 지출은 포함하지 않습니다.{" "}
          <Link href="/about/data" className="underline underline-offset-2 hover:text-ink">
            데이터 출처와 기준
          </Link>
        </p>
      </section>
    </Container>
  );
}
