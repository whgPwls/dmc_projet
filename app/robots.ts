import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 내부 검색 결과는 검색어마다 URL이 무한히 생기므로 크롤링하지 않는다.
      disallow: "/search",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
