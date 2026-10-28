import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getIndexableDestinations, getLastUpdated } from "@/data/travel/details";

/**
 * 색인 대상 페이지 목록. ComingSoon·샘플 데이터 페이지(noindex)는 넣지 않는다.
 * 각 STEP에서 실제 페이지가 완성되면 여기에 추가한다.
 */
const staticPaths: { path: string; priority: number; lastModified?: string }[] = [
  { path: "/", priority: 1 },
  { path: "/about/data", priority: 0.3 },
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
