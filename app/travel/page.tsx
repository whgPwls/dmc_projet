import type { Metadata } from "next";
import { ComingSoon, comingSoonMetadata } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "여행지", ...comingSoonMetadata };

export default function TravelPage() {
  return (
    <ComingSoon
      eyebrow="Travel"
      title="여행지 둘러보기"
      description="여행지별 비용 구성, 월별 날씨, 교통, 대표 음식을 한 페이지에서 확인할 수 있습니다."
      step="STEP 2"
    />
  );
}
