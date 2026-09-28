import { destinationImages, type DestinationImageKey } from "./images";

/**
 * 여행지 기본 정보 (이름·지역·특징 태그). 가격·날씨 등 상세 데이터는 STEP 2에서 추가한다.
 * tags는 여행지를 소개하는 편집 문구이며 통계가 아니다.
 */
export type DestinationSummary = {
  slug: DestinationImageKey;
  name: string;
  nameEn: string;
  country: string;
  region: string;
  tagline: string;
  tags: string[];
};

export const destinationSummaries: DestinationSummary[] = [
  {
    slug: "osaka",
    name: "오사카",
    nameEn: "Osaka",
    country: "일본",
    region: "간사이",
    tagline: "도톤보리 네온 아래서 먹고 또 먹는 도시",
    tags: ["타코야키", "도톤보리", "교토·나라 근교"],
  },
  {
    slug: "fukuoka",
    name: "후쿠오카",
    nameEn: "Fukuoka",
    country: "일본",
    region: "규슈",
    tagline: "공항에서 도심이 가까운 짧은 여행지",
    tags: ["하카타 라멘", "야타이", "공항 접근성"],
  },
  {
    slug: "taipei",
    name: "타이베이",
    nameEn: "Taipei",
    country: "대만",
    region: "타이베이",
    tagline: "야시장과 근교 소도시를 함께 도는 여행",
    tags: ["야시장", "타이베이 101", "지우펀"],
  },
  {
    slug: "tokyo",
    name: "도쿄",
    nameEn: "Tokyo",
    country: "일본",
    region: "간토",
    tagline: "동네마다 다른 얼굴, 쇼핑과 전시의 도시",
    tags: ["시부야", "쇼핑", "미술관"],
  },
];

export function getDestinationImage(slug: DestinationImageKey) {
  return destinationImages[slug];
}
