import type { Metadata } from "next";
import { ComingSoon, comingSoonMetadata } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "소비", ...comingSoonMetadata };

export default function SpendPage() {
  return (
    <ComingSoon
      eyebrow="Spend"
      title="내 예산으로 할 수 있는 선택"
      description="여행, 자취, 전자제품, 취미, 쇼핑 — 같은 금액으로 가능한 선택지를 비교합니다."
      step="STEP 6"
    />
  );
}
