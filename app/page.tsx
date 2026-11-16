import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { destinationSummaries } from "@/data/travel/destinations";
import { Hero } from "@/components/home/Hero";
import { ConditionShortcuts } from "@/components/home/ConditionShortcuts";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { TodayChoice } from "@/components/home/TodayChoice";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: `해외여행 경비 계산기 | 예산별 여행지 추천·비교 - ${siteConfig.name}`,
  absoluteTitle: true,
  description: `내 예산으로 갈 수 있는 해외여행지를 찾아보세요. 여행 기간과 인원에 따른 예상 경비, 항공·숙박·식비 비교, 월별 날씨까지 ${siteConfig.name}에서 확인할 수 있습니다.`,
  path: "/",
});

export default function Home() {
  return (
    <>
      {/* 사이트 이름·운영 주체 구조화 데이터. 검색 기능(SearchAction)은 /search가 색인 제외 페이지라 넣지 않는다. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${absoluteUrl("/")}#website`,
              name: siteConfig.name,
              url: absoluteUrl("/"),
              description: `${destinationSummaries.length}개 해외여행지의 예상 경비와 월별 날씨를 비교하고 예산에 맞는 여행지를 찾는 서비스`,
              inLanguage: "ko-KR",
              publisher: { "@id": `${absoluteUrl("/")}#organization` },
            },
            {
              "@type": "Organization",
              "@id": `${absoluteUrl("/")}#organization`,
              name: siteConfig.name,
              url: absoluteUrl("/"),
            },
          ],
        }}
      />
      <Hero />
      <ConditionShortcuts />
      <PopularDestinations />
      <FeatureShowcase />
      <TodayChoice />
    </>
  );
}
