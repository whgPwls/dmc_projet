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
  sapporo: {
    src: "/images/destinations/sapporo.jpg",
    alt: "삿포로 TV타워가 보이는 오도리 공원",
    width: 1280,
    height: 960,
    credit: {
      author: "ノボホショコロトソ",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:20240923_Sapporo_Odori_Park.jpg",
      license: "CC BY 4.0",
    },
  },
  okinawa: {
    src: "/images/destinations/okinawa.jpg",
    alt: "케라마 제도의 흰 모래 해변과 바위",
    width: 1280,
    height: 853,
    credit: {
      author: "SteFou!",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Kerama_Island_-_6080663849.jpg",
      license: "CC BY 2.0",
    },
  },
  bangkok: {
    src: "/images/destinations/bangkok.jpg",
    alt: "방콕 왓 아룬 사원의 탑",
    width: 1280,
    height: 1076,
    credit: {
      author: "Diego Delso",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Templo_Wat_Arun,_Bangkok,_Tailandia,_2013-08-22,_DD_05.jpg",
      license: "CC BY-SA 3.0",
    },
  },
  danang: {
    src: "/images/destinations/danang.jpg",
    alt: "한 강 위의 다낭 용다리",
    width: 1280,
    height: 850,
    credit: {
      author: "P. Hughes",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Da_Nang_-_Dragon_Bridge.jpg",
      license: "CC BY 4.0",
    },
  },
  nhatrang: {
    src: "/images/destinations/nhatrang.jpg",
    alt: "나트랑 해변",
    width: 1280,
    height: 960,
    credit: {
      author: "Ken Eckert",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Nha_Trang_Beach,_Vietnam.jpg",
      license: "CC BY-SA 4.0",
    },
  },
  cebu: {
    src: "/images/destinations/cebu.jpg",
    alt: "막탄섬의 해변과 리조트",
    width: 1280,
    height: 951,
    credit: {
      author: "Lsj",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Mactan-beach.jpg",
      license: "CC BY-SA 3.0",
    },
  },
  bali: {
    src: "/images/destinations/bali.jpg",
    alt: "발리 뜨갈랄랑의 계단식 논",
    width: 1280,
    height: 851,
    credit: {
      author: "Philip Nalangan",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Tegallalang_Rice_Terraces_Bali.jpg",
      license: "CC BY 4.0",
    },
  },
  singapore: {
    src: "/images/destinations/singapore.jpg",
    alt: "해 질 녘 싱가포르 중심업무지구 스카이라인",
    width: 1280,
    height: 853,
    credit: {
      author: "Basile Morin",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Skylines_of_the_Central_Business_District,_Singapore_at_dusk.jpg",
      license: "CC BY-SA 4.0",
    },
  },
  hongkong: {
    src: "/images/destinations/hongkong.jpg",
    alt: "빅토리아 하버를 따라 늘어선 홍콩의 고층 빌딩",
    width: 1280,
    height: 851,
    credit: {
      author: "Wilfredor",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Victoria_Harbour_skyscrapers.jpg",
      license: "CC0",
    },
  },
  guam: {
    src: "/images/destinations/guam.jpg",
    alt: "괌 투몬 베이의 해변",
    width: 1280,
    height: 853,
    credit: {
      author: "Luke Ma",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Tumon_Bay,_Guam,_USA_(8286161887).jpg",
      license: "CC BY 2.0",
    },
  },
  qingdao: {
    src: "/images/destinations/qingdao.jpg",
    alt: "바다로 뻗은 칭다오 잔교와 회란각",
    width: 1280,
    height: 960,
    credit: {
      author: "K.Y.K.Z.K.",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Zhanqiao_pier_with_Little_Qingdao_Isle.jpg",
      license: "CC BY-SA 4.0",
    },
  },
  paris: {
    src: "/images/destinations/paris.jpg",
    alt: "밤의 에펠탑과 알렉상드르 3세 다리",
    width: 1280,
    height: 820,
    credit: {
      author: "Getfunky Paris",
      source: "Wikimedia Commons",
      url: "https://commons.wikimedia.org/wiki/File:Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg",
      license: "CC BY 2.0",
    },
  },
} satisfies Record<string, ImageAsset>;

export type DestinationImageKey = keyof typeof destinationImages;
