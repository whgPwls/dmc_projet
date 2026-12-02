import { absoluteUrl, siteConfig } from "@/lib/site";
import { destinationSummaries } from "@/data/travel/destinations";
import { destinationDetails, getLastUpdated } from "@/data/travel/details";
import { articles } from "@/data/articles";

// 데이터가 코드에 들어 있으므로 빌드 시 한 번 생성한다.
export const dynamic = "force-static";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * RSS 2.0 피드. 네이버 서치어드바이저 등록을 위해 샘플 데이터 페이지를 포함한 모든 여행지를 내보낸다.
 * (sitemap은 색인 대상만 포함한다.) pubDate는 해당 여행지 데이터의 가장 최근 출처 조사일이다.
 * 가이드 글(data/articles.ts)도 함께 내보내며, pubDate는 글을 마지막으로 고친 날이다.
 */
export function GET() {
  const destinations = destinationSummaries.map((s) => ({ ...s, ...destinationDetails[s.slug] }));
  const items = destinations.map((d) => {
    const url = absoluteUrl(`/travel/${d.slug}`);
    const updated = getLastUpdated(d);
    return [
      "    <item>",
      `      <title>${escapeXml(`${d.name} 여행 정보 — ${d.tagline}`)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <description>${escapeXml(d.intro)}</description>`,
      `      <category>${escapeXml(d.country)}</category>`,
      updated ? `      <pubDate>${new Date(updated).toUTCString()}</pubDate>` : "",
      "    </item>",
    ]
      .filter(Boolean)
      .join("\n");
  });

  const guideItems = articles.map((a) => {
    const url = absoluteUrl(`/guides/${a.slug}`);
    return [
      "    <item>",
      `      <title>${escapeXml(a.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <description>${escapeXml(a.description)}</description>`,
      "      <category>여행 가이드</category>",
      `      <pubDate>${new Date(a.updatedAt).toUTCString()}</pubDate>`,
      "    </item>",
    ].join("\n");
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>ko</language>
    <atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml" />
${[...guideItems, ...items].join("\n")}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
