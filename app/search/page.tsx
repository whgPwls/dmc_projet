import type { Metadata } from "next";
import { ComingSoon, comingSoonMetadata } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "검색", ...comingSoonMetadata };

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  return (
    <ComingSoon
      eyebrow="Search"
      title={query ? `“${query}” 검색 결과` : "검색"}
      description="여행지·여행 정보·소비 정보·시뮬레이션을 카테고리별로 보여줍니다."
      step="STEP 2"
    />
  );
}
