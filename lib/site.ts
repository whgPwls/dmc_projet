/**
 * 사이트 기본 정보.
 * base URL 우선순위:
 *   1. NEXT_PUBLIC_SITE_URL (최종 도메인이 정해지면 여기에 설정)
 *   2. Vercel 프로덕션 도메인 (VERCEL_PROJECT_PRODUCTION_URL)
 *   3. Vercel 배포별 URL (VERCEL_URL, 프리뷰 배포)
 *   4. 로컬 개발 주소
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;

  const vercelPreview = process.env.VERCEL_URL;
  if (vercelPreview) return `https://${vercelPreview}`;

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "WHERE TO?",
  tagline: "어디로 갈지, 무엇을 살지 고민될 때.",
  description:
    "여행지 정보를 찾아보고, 조건을 넣어 비교하고, 예산으로 직접 시뮬레이션해보는 선택 가이드.",
  locale: "ko_KR",
  url: resolveSiteUrl(),
  /** Google AdSense 게시자 ID (app/layout.tsx 광고 스크립트) */
  adsenseClient: "ca-pub-8195409347518780",
} as const;

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}

/**
 * RSS 피드 자동 발견용 <link rel="alternate">.
 * 페이지에서 alternates를 지정하면 레이아웃 값을 통째로 덮어쓰므로, 그런 페이지는 이 값도 같이 넣는다.
 */
export const feedAlternates = {
  "application/rss+xml": [{ url: "/rss.xml", title: siteConfig.name }],
};
