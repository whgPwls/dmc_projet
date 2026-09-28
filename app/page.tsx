import { Hero } from "@/components/home/Hero";
import { DestinationStrip } from "@/components/home/DestinationStrip";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { TodayChoice } from "@/components/home/TodayChoice";

export default function Home() {
  return (
    <>
      <Hero />
      <DestinationStrip />
      <FeatureShowcase />
      <TodayChoice />
    </>
  );
}
