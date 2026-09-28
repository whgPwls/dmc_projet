import type { Metadata } from "next";
import { ComingSoon, comingSoonMetadata } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "이 돈으로?", ...comingSoonMetadata };

export default function SpendSimulatePage() {
  return (
    <ComingSoon
      eyebrow="Spend Simulation"
      title="이 돈으로 무엇을 할 수 있을까?"
      description="예산을 입력하면 여러 소비 선택지를 나란히 놓고 시각적으로 비교합니다."
      step="STEP 7"
    />
  );
}
