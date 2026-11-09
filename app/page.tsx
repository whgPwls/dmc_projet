import type { Metadata } from "next";
import { feedAlternates, siteConfig } from "@/lib/site";
import { destinationSummaries } from "@/data/travel/destinations";
import { Hero } from "@/components/home/Hero";
import { ConditionShortcuts } from "@/components/home/ConditionShortcuts";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { TodayChoice } from "@/components/home/TodayChoice";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — 해외여행 경비 계산·여행지 추천` },
  description: `오사카·다낭·방콕·파리 등 ${destinationSummaries.length}개 해외여행지의 1인 여행 경비와 월별 날씨를 비교하세요. 예산·기간·인원을 넣으면 조건에 맞는 여행지를 추천하고, 내 예산으로 여행 경비를 직접 계산해 볼 수 있습니다.`,
  alternates: { canonical: "/", types: feedAlternates },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ConditionShortcuts />
      <PopularDestinations />
      <FeatureShowcase />
      <TodayChoice />
    </>
  );
}
