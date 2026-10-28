import type { Metadata } from "next";
import { feedAlternates, siteConfig } from "@/lib/site";
import { Hero } from "@/components/home/Hero";
import { ConditionShortcuts } from "@/components/home/ConditionShortcuts";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { TodayChoice } from "@/components/home/TodayChoice";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — 예산·기간·인원으로 찾는 해외여행` },
  description:
    "예산, 여행 기간, 인원, 여행 목적을 넣으면 조건에 맞는 해외여행지와 1인·전체 예상 경비, 월별 날씨를 보여드립니다. 여행지를 비교하고 내 예산으로 일정을 직접 짜보세요.",
  alternates: { canonical: "/", types: feedAlternates },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ConditionShortcuts />
      <FeatureShowcase />
      <TodayChoice />
    </>
  );
}
