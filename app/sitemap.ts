import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getIndexableDestinations, getLastUpdated } from "@/data/travel/details";

/**
 * 색인 대상 페이지 목록. noindex 페이지(검색 결과, 샘플 경비의 여행지 상세)는 넣지 않는다.
 * 여행지 상세는 비용·날씨가 샘플이 아니게 되면 자동으로 추가된다 (isIndexable).
 */
const staticPaths: { path: string; priority: number; lastModified?: string }[] = [
  { path: "/", priority: 1 },
  { path: "/travel", priority: 0.9 },
  { path: "/travel/recommend", priority: 0.8 },
  { path: "/travel/compare", priority: 0.7 },
  { path: "/travel/simulate", priority: 0.7 },
  { path: "/spend", priority: 0.8 },
  { path: "/spend/simulate", priority: 0.7 },
  { path: "/about", priority: 0.4 },
  { path: "/about/data", priority: 0.3 },
  { path: "/contact", priority: 0.3 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const destinationPaths = getIndexableDestinations().map((d) => ({
    path: `/travel/${d.slug}`,
    priority: 0.8,
    lastModified: getLastUpdated(d),
  }));

  return [...staticPaths, ...destinationPaths].map(({ path, priority, lastModified }) => ({
    url: absoluteUrl(path),
    priority,
    ...(lastModified ? { lastModified } : {}),
  }));
}
