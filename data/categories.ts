/**
 * 카테고리 레지스트리. 새 카테고리는 여기에 한 줄 추가하고 라우트를 만들면 된다.
 */
export type CategoryStatus = "live" | "planned";

export type Category = {
  slug: string;
  name: string;
  nameEn: string;
  href: string;
  summary: string;
  actions: { label: string; href: string }[];
  status: CategoryStatus;
};

export const categories: Category[] = [
  {
    slug: "travel",
    name: "여행",
    nameEn: "Travel",
    href: "/travel",
    summary: "여행지 정보를 보고, 최대 3곳을 비교하고, 내 예산으로 일정을 구성해봅니다.",
    actions: [
      { label: "여행지 둘러보기", href: "/travel" },
      { label: "조건으로 찾기", href: "/travel/recommend" },
      { label: "여행 시뮬레이션", href: "/travel/simulate" },
      { label: "여행 가이드", href: "/guides" },
    ],
    status: "live",
  },
];

export const liveCategories = categories.filter((c) => c.status === "live");
export const plannedCategories = categories.filter((c) => c.status === "planned");
