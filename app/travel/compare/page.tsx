import type { Metadata } from "next";
import { ComingSoon, comingSoonMetadata } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "여행지 비교", ...comingSoonMetadata };

export default function ComparePage() {
  return (
    <ComingSoon
      eyebrow="Compare"
      title="여행지 나란히 비교하기"
      description="최대 3곳을 골라 항공·숙박·식비·교통과 여행 특성을 한눈에 비교합니다."
      step="STEP 3"
    />
  );
}
