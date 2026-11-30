/**
 * 여행 가이드 글 목록 (/guides). 글 본문은 app/guides/<slug>/page.tsx에 있고, 여기에는 목록·sitemap에 쓰는 정보만 둔다.
 * 글 안의 여행지 목록과 금액은 여행지 데이터로 계산하므로, 데이터가 바뀌면 글의 숫자도 함께 바뀐다.
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  /** 처음 올린 날 */
  publishedAt: string;
  /** 본문을 마지막으로 고친 날 (sitemap lastModified) */
  updatedAt: string;
};

export const articles: Article[] = [
  {
    slug: "travel-with-1-million-won",
    title: "100만원으로 갈 수 있는 해외여행지",
    description:
      "3박 4일 1인 경비 100만원 안에서 갈 수 있는 해외여행지를 항공·숙박·식비·현지 교통 추정치로 골랐습니다. 예산을 나누는 법과 혼자 갈 때 달라지는 점도 정리했습니다.",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
  },
  {
    slug: "where-to-go-by-month",
    title: "월별 해외여행지 추천: 1월부터 12월까지",
    description:
      "1월부터 12월까지 달마다 날씨가 좋은 해외여행지를 기상청 평년값으로 골랐습니다. 축제·우기·성수기처럼 그달에 알아두면 좋은 점도 함께 정리했습니다.",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
  },
  {
    slug: "destinations-by-purpose",
    title: "목적별 해외여행지 추천: 맛집·쇼핑·관광·자연·휴양",
    description:
      "이 사이트가 매기는 여행지별 지표 가운데 맛집·쇼핑·관광·자연·휴양 5개 기준으로 가장 높은 점수를 받은 여행지를 목적별로 모았습니다.",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
  },
  {
    slug: "destinations-by-flight-time",
    title: "비행시간순 해외여행지: 2시간 안부터 장거리까지",
    description:
      "인천 출발 편도 비행시간 기준으로 2시간 이내, 2~4시간, 4~8시간, 8시간 초과 구간으로 해외여행지를 묶어 정리했습니다.",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
  },
];

export function getArticle(slug: string): Article {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`없는 글: ${slug} (data/articles.ts)`);
  return a;
}
