import type { Metadata } from "next";
import { ComingSoon, comingSoonMetadata } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "조건으로 찾기", ...comingSoonMetadata };

export default function RecommendPage() {
  return (
    <ComingSoon
      eyebrow="Match"
      title="내 조건과 얼마나 맞을까?"
      description="예산·기간·여행 선호를 입력하면, 입력 조건과 여행지 데이터의 일치도를 계산해 보여줍니다."
      step="STEP 4"
    />
  );
}
