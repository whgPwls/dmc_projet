/**
 * 카테고리 레지스트리. 새 카테고리는 여기에 한 줄 추가하고 라우트를 만들면 된다.
 * 아이콘은 데이터와 UI를 분리하기 위해 문자열 키로만 저장한다 (components/ui/icons.tsx 에서 매핑).
 */
export type CategoryStatus = "live" | "planned";

export type Category = {
  slug: string;
  name: string;
  nameEn: string;
  href: string;
  icon: IconKey;
  summary: string;
  actions: { label: string; href: string }[];
  status: CategoryStatus;
};

export type IconKey =
  | "travel"
  | "spend"
  | "living"
  | "electronics"
  | "hobby"
  | "shopping";

export const categories: Category[] = [
  {
    slug: "travel",
    name: "여행",
    nameEn: "Travel",
    href: "/travel",
    icon: "travel",
    summary: "여행지 정보를 보고, 최대 3곳을 비교하고, 내 예산으로 일정을 구성해봅니다.",
    actions: [
      { label: "여행지 둘러보기", href: "/travel" },
      { label: "조건으로 찾기", href: "/travel/recommend" },
      { label: "여행 시뮬레이션", href: "/travel/simulate" },
    ],
    status: "live",
  },
  {
    slug: "spend",
    name: "소비",
    nameEn: "Spend",
    href: "/spend",
    icon: "spend",
    summary: "같은 예산으로 할 수 있는 선택지를 나란히 놓고 비교해봅니다.",
    actions: [
      { label: "소비 유형 보기", href: "/spend" },
      { label: "이 돈으로?", href: "/spend/simulate" },
    ],
    status: "live",
  },
  {
    slug: "living",
    name: "자취",
    nameEn: "Living",
    href: "/living",
    icon: "living",
    summary: "월세·관리비·생활비 구성을 비교합니다.",
    actions: [],
    status: "planned",
  },
  {
    slug: "electronics",
    name: "전자제품",
    nameEn: "Electronics",
    href: "/electronics",
    icon: "electronics",
    summary: "용도와 예산에 맞는 제품군을 비교합니다.",
    actions: [],
    status: "planned",
  },
];

export const liveCategories = categories.filter((c) => c.status === "live");
export const plannedCategories = categories.filter((c) => c.status === "planned");
