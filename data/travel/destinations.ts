import { destinationImages, type DestinationImageKey } from "./images";

/**
 * 여행지 기본 정보 (이름·지역·특징 태그). 가격·날씨 등 상세 데이터는 details.ts에 있다.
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
  {
    slug: "sapporo",
    name: "삿포로",
    nameEn: "Sapporo",
    country: "일본",
    region: "홋카이도",
    tagline: "겨울엔 눈 축제, 여름엔 선선한 북쪽 도시",
    tags: ["징기스칸", "오타루 근교", "눈 축제"],
  },
  {
    slug: "okinawa",
    name: "오키나와",
    nameEn: "Okinawa",
    country: "일본",
    region: "오키나와 본섬",
    tagline: "에메랄드빛 바다를 따라 달리는 섬 드라이브",
    tags: ["해변", "츄라우미 수족관", "렌터카 여행"],
  },
  {
    slug: "hongkong",
    name: "홍콩",
    nameEn: "Hong Kong",
    country: "홍콩",
    region: "홍콩",
    tagline: "야경과 딤섬, 걸어서 도는 압축된 도시",
    tags: ["빅토리아 피크", "딤섬", "야경"],
  },
  {
    slug: "qingdao",
    name: "칭다오",
    nameEn: "Qingdao",
    country: "중국",
    region: "산둥",
    tagline: "맥주와 해산물, 바다를 낀 가까운 도시",
    tags: ["칭다오 맥주", "잔교", "해산물"],
  },
  {
    slug: "bangkok",
    name: "방콕",
    nameEn: "Bangkok",
    country: "태국",
    region: "방콕",
    tagline: "사원과 야시장, 루프톱이 공존하는 도시",
    tags: ["왕궁·왓 아룬", "야시장", "마사지"],
  },
  {
    slug: "danang",
    name: "다낭",
    nameEn: "Da Nang",
    country: "베트남",
    region: "중부",
    tagline: "해변 리조트와 호이안 구시가지를 함께",
    tags: ["미케 해변", "호이안", "바나힐"],
  },
  {
    slug: "nhatrang",
    name: "나트랑",
    nameEn: "Nha Trang",
    country: "베트남",
    region: "남중부",
    tagline: "긴 해변과 섬 투어로 채우는 휴양 여행",
    tags: ["해변", "호핑 투어", "리조트"],
  },
  {
    slug: "cebu",
    name: "세부",
    nameEn: "Cebu",
    country: "필리핀",
    region: "비사야",
    tagline: "리조트에서 쉬고 바다에서 노는 섬",
    tags: ["막탄 리조트", "호핑 투어", "보홀 근교"],
  },
  {
    slug: "singapore",
    name: "싱가포르",
    nameEn: "Singapore",
    country: "싱가포르",
    region: "싱가포르",
    tagline: "깨끗하고 촘촘한 도시, 정원과 호커센터",
    tags: ["마리나 베이", "가든스 바이 더 베이", "호커센터"],
  },
  {
    slug: "guam",
    name: "괌",
    nameEn: "Guam",
    country: "미국령 괌",
    region: "괌",
    tagline: "가까운 바다에서 쇼핑과 휴양을 한 번에",
    tags: ["투몬 비치", "면세 쇼핑", "가족 여행"],
  },
  {
    slug: "bali",
    name: "발리",
    nameEn: "Bali",
    country: "인도네시아",
    region: "발리",
    tagline: "논과 사원, 서핑 해변이 어우러진 섬",
    tags: ["우붓", "스미냑 해변", "리조트"],
  },
  {
    slug: "paris",
    name: "파리",
    nameEn: "Paris",
    country: "프랑스",
    region: "일드프랑스",
    tagline: "미술관과 거리, 걷는 것만으로 충분한 도시",
    tags: ["에펠탑", "루브르", "근교 소도시"],
  },
  {
    slug: "kyoto",
    name: "교토",
    nameEn: "Kyoto",
    country: "일본",
    region: "간사이",
    tagline: "천 년 고도의 절과 신사, 골목을 걷는 여행",
    tags: ["후시미 이나리", "기요미즈데라", "아라시야마"],
  },
  {
    slug: "nagoya",
    name: "나고야",
    nameEn: "Nagoya",
    country: "일본",
    region: "주부",
    tagline: "나고야성과 독특한 향토 음식의 도시",
    tags: ["나고야성", "히쓰마부시", "지브리 파크"],
  },
  {
    slug: "london",
    name: "런던",
    nameEn: "London",
    country: "영국",
    region: "잉글랜드",
    tagline: "무료 박물관과 공원, 뮤지컬의 도시",
    tags: ["대영박물관", "뮤지컬", "근교 소도시"],
  },
  {
    slug: "rome",
    name: "로마",
    nameEn: "Rome",
    country: "이탈리아",
    region: "라치오",
    tagline: "도시 전체가 유적인 2천 년의 수도",
    tags: ["콜로세움", "바티칸", "젤라토"],
  },
  {
    slug: "barcelona",
    name: "바르셀로나",
    nameEn: "Barcelona",
    country: "스페인",
    region: "카탈루냐",
    tagline: "가우디 건축과 지중해 해변을 한 도시에서",
    tags: ["사그라다 파밀리아", "가우디", "해변"],
  },
  {
    slug: "honolulu",
    name: "호놀룰루",
    nameEn: "Honolulu",
    country: "미국",
    region: "하와이 오아후섬",
    tagline: "와이키키 해변과 하이킹, 쇼핑을 한 번에",
    tags: ["와이키키", "다이아몬드 헤드", "쇼핑"],
  },
  {
    slug: "sydney",
    name: "시드니",
    nameEn: "Sydney",
    country: "호주",
    region: "뉴사우스웨일스",
    tagline: "오페라하우스와 항구, 해변이 가까운 도시",
    tags: ["오페라하우스", "본다이 비치", "블루마운틴"],
  },
  {
    slug: "newyork",
    name: "뉴욕",
    nameEn: "New York",
    country: "미국",
    region: "뉴욕주",
    tagline: "미술관과 공연, 마천루가 모인 도시",
    tags: ["타임스스퀘어", "센트럴파크", "브로드웨이"],
  },
  {
    slug: "hanoi",
    name: "하노이",
    nameEn: "Hanoi",
    country: "베트남",
    region: "북부",
    tagline: "호수와 구시가지, 쌀국수의 본고장",
    tags: ["호안끼엠 호수", "구시가지", "하롱베이 근교"],
  },
  {
    slug: "hochiminh",
    name: "호치민",
    nameEn: "Ho Chi Minh City",
    country: "베트남",
    region: "남부",
    tagline: "활기찬 거리와 프랑스풍 건물이 섞인 남부 대도시",
    tags: ["벤탄 시장", "통일궁", "메콩 델타 근교"],
  },
  {
    slug: "shanghai",
    name: "상하이",
    nameEn: "Shanghai",
    country: "중국",
    region: "화동",
    tagline: "와이탄 야경과 옛 골목이 함께 있는 국제도시",
    tags: ["와이탄", "예원", "디즈니랜드"],
  },
  {
    slug: "kualalumpur",
    name: "쿠알라룸푸르",
    nameEn: "Kuala Lumpur",
    country: "말레이시아",
    region: "클랑밸리",
    tagline: "트윈타워 아래 여러 문화가 섞인 도시",
    tags: ["페트로나스 트윈타워", "부킷 빈탕", "바투 동굴"],
  },
];

export function getDestinationImage(slug: DestinationImageKey) {
  return destinationImages[slug];
}

/** 목록 필터용 지역 묶음 */
export const areas = ["일본", "중화권", "동남아", "유럽", "미주·대양주"] as const;
export type Area = (typeof areas)[number];

/** 나라 → 지역. 새 나라를 추가하면 여기에도 한 줄 추가한다 (빠지면 타입 오류 대신 빌드 시 에러로 알린다). */
const areaByCountry: Record<string, Area> = {
  일본: "일본",
  대만: "중화권",
  홍콩: "중화권",
  중국: "중화권",
  마카오: "중화권",
  태국: "동남아",
  베트남: "동남아",
  필리핀: "동남아",
  싱가포르: "동남아",
  인도네시아: "동남아",
  말레이시아: "동남아",
  프랑스: "유럽",
  영국: "유럽",
  이탈리아: "유럽",
  스페인: "유럽",
  체코: "유럽",
  오스트리아: "유럽",
  "미국령 괌": "미주·대양주",
  미국: "미주·대양주",
  호주: "미주·대양주",
  "미국령 북마리아나 제도": "미주·대양주",
};

export function getArea(d: DestinationSummary): Area {
  const area = areaByCountry[d.country];
  if (!area) throw new Error(`지역이 정해지지 않은 나라: ${d.country} (data/travel/destinations.ts areaByCountry)`);
  return area;
}
