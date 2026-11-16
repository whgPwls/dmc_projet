import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getIndexableDestinations, getLastUpdated } from "@/data/travel/details";

/**
 * 색인 대상 페이지 목록. noindex 페이지(검색 결과, 샘플 경비의 여행지 상세)는 넣지 않는다.
 * 여행지 상세는 비용·날씨가 샘플이 아니게 되면 자동으로 추가된다 (isIndexable).
 *
 * lastModified는 페이지 내용이 실제로 바뀐 날짜다. 검색엔진은 이 값으로 다시 수집할지 정하므로
 * 페이지 문구나 그 페이지에 보이는 데이터(여행지 추가 등)를 바꾸면 날짜도 함께 고친다.
 */
const TRAVEL_DATA_UPDATED = "2026-11-09"; // 여행지 추가·수정 시 갱신 (목록·조건 찾기·비교·시뮬레이션에 반영됨)
const TRAVEL_PAGES_UPDATED = "2026-11-16"; // 여행 페이지 제목·문구 개편 (목록·조건 찾기·비교·시뮬레이션)
/** 여행지 상세 페이지 틀(제목·설명·관련 여행지 등)을 바꾼 날. 데이터 조사일보다 늦으면 이 날짜를 쓴다. */
const DESTINATION_PAGE_UPDATED = "2026-11-16";

const latest = (...dates: (string | undefined)[]) => dates.filter((x): x is string => Boolean(x)).sort().at(-1);

const staticPaths: { path: string; priority: number; lastModified?: string }[] = [
  { path: "/", priority: 1, lastModified: "2026-11-16" },
  { path: "/travel", priority: 0.9, lastModified: latest(TRAVEL_DATA_UPDATED, TRAVEL_PAGES_UPDATED) },
  { path: "/travel/recommend", priority: 0.8, lastModified: latest(TRAVEL_DATA_UPDATED, TRAVEL_PAGES_UPDATED) },
  { path: "/travel/compare", priority: 0.7, lastModified: latest(TRAVEL_DATA_UPDATED, TRAVEL_PAGES_UPDATED) },
  { path: "/travel/simulate", priority: 0.7, lastModified: latest(TRAVEL_DATA_UPDATED, TRAVEL_PAGES_UPDATED) },
  { path: "/spend", priority: 0.8, lastModified: "2026-11-02" },
  { path: "/spend/simulate", priority: 0.7, lastModified: "2026-11-02" },
  { path: "/about", priority: 0.4, lastModified: "2026-11-02" },
  { path: "/about/data", priority: 0.3, lastModified: "2026-11-02" },
  { path: "/contact", priority: 0.3, lastModified: "2026-11-02" },
  { path: "/privacy", priority: 0.2, lastModified: "2026-11-02" },
  { path: "/terms", priority: 0.2, lastModified: "2026-11-02" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const destinationPaths = getIndexableDestinations().map((d) => ({
    path: `/travel/${d.slug}`,
    priority: 0.8,
    lastModified: latest(getLastUpdated(d), DESTINATION_PAGE_UPDATED),
  }));

  return [...staticPaths, ...destinationPaths].map(({ path, priority, lastModified }) => ({
    url: absoluteUrl(path),
    priority,
    ...(lastModified ? { lastModified } : {}),
  }));
}
