import type { ImageAsset } from "@/lib/types/common";

/**
 * 여행지 대표 이미지. 여행지 데이터와 분리해 두어 이미지만 따로 교체할 수 있다.
 * 교체 시 파일을 public/images/destinations/ 에 넣고 src·크기·credit을 함께 수정한다.
 * 출처: Wikimedia Commons (각 이미지의 라이선스에 따라 저작자 표기 필요)
 */
export const destinationImages = {
  osaka: {
    src: "/images/destinations/osaka.jpg",
    alt: "밤의 도톤보리 운하와 네온 간판",
    width: 1280,
    height: 1566,
    credit: {
      author: "Martin Falbisoner",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Dotonbori,_Osaka,_at_night,_November_2016.jpg",
      license: "CC BY-SA 4.0",
    },
  },
  fukuoka: {
    src: "/images/destinations/fukuoka.jpg",
    alt: "나카스 강변의 야타이(포장마차) 거리",
    width: 1280,
    height: 853,
    credit: {
      author: "Yoshikazu TAKADA",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Nakasu_Yatai_Stalls_(19979437930).jpg",
      license: "CC BY 2.0",
    },
  },
  taipei: {
    src: "/images/destinations/taipei.jpg",
    alt: "타이베이 101이 보이는 타이베이 도심 스카이라인",
    width: 1280,
    height: 854,
    credit: {
      author: "Sinchen.Lin",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Taipei_Skyline_2016.jpg",
      license: "CC BY 2.0",
    },
  },
  tokyo: {
    src: "/images/destinations/tokyo.jpg",
    alt: "저녁 무렵 시부야 스크램블 교차로",
    width: 1280,
    height: 960,
    credit: {
      author: "Douglas P. Perkins",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Shibuya_Crossing_at_night.jpg",
      license: "CC BY 3.0",
    },
  },
} satisfies Record<string, ImageAsset>;

export type DestinationImageKey = keyof typeof destinationImages;
