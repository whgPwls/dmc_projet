import type { Metadata } from "next";
import { ComingSoon, comingSoonMetadata } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "여행 시뮬레이션", ...comingSoonMetadata };

export default function SimulatePage() {
  return (
    <ComingSoon
      eyebrow="Simulate"
      title="내 예산으로 여행 구성하기"
      description="숙소·교통·식사·활동을 바꿔가며 총비용과 잔액이 어떻게 달라지는지 직접 확인합니다."
      step="STEP 5"
    />
  );
}
