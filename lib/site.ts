/** 운영 도메인. canonical·sitemap·OG URL은 항상 이 주소(https + www)로 통일한다. */
export const PRODUCTION_URL = "https://www.whereto.co.kr";

/**
 * 사이트 기본 정보.
 * base URL 우선순위:
 *   1. NEXT_PUBLIC_SITE_URL (환경변수로 바꿔야 할 때)
 *   2. 개발 서버(next dev)에서는 로컬 주소
 *   3. 그 외(빌드·프리뷰·운영)에는 운영 도메인
 * 정적 페이지는 빌드할 때 주소가 HTML에 고정되므로, 환경변수가 빠져도 운영 도메인이 들어가도록 기본값을 운영 도메인으로 둔다.
 * 프리뷰 배포도 canonical이 운영 도메인을 가리켜 중복 색인되지 않는다.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  if (process.env.NODE_ENV === "development") return "http://localhost:3000";
  return PRODUCTION_URL;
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
  /** Google 태그 관리자 컨테이너 ID (app/layout.tsx <head>) */
  gtmId: "GTM-KL89WBS2",
  /** AdSense 광고 단위 ID (components/ads/AdUnit.tsx). 애드센스 관리 화면의 광고 단위 이름을 주석으로 남긴다. */
  adSlots: {
    /** "본문 아래" — 여행지 상세·가이드 글 본문 끝 */
    belowContent: "3724172219",
  },
  /** 제휴 예약 연결 링크 (components/travel/CostBreakdown.tsx "예약하러 가기" 버튼) */
  bookingLinks: {
    flight: "http://app.ac/R3CPeZJ33",
    stay: "http://app.ac/AtnwisM53",
  },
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
