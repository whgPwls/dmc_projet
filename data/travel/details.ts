import type { Range, Source, Sourced } from "@/lib/types/common";
import type { ScoreAxis } from "../score-criteria";
import { destinationSummaries, type DestinationSummary } from "./destinations";
import type { DestinationImageKey } from "./images";

/**
 * 여행지 상세 데이터 (/travel/[slug]).
 * 날씨는 각국 기상청 평년값(verified). 비용·비행시간·교통 소요시간은 현재 샘플 값이다.
 * 실제 값으로 교체할 때는 status를 "estimate" | "verified"로 바꾸고 source를 채운다.
 * 비용과 날씨가 모두 샘플이 아니게 되면 해당 페이지가 검색엔진 색인·sitemap 대상이 된다 (isIndexable).
 */

export type CostKey = "flight" | "stay" | "food" | "local";

/** 1인 기준 비용. flight는 왕복 1회, stay는 1박당(2인 1실 기준 1인 몫), food·local은 1일당. */
export type DestinationCosts = Record<CostKey, Sourced<Range>>;

export type MonthlyWeather = {
  /** 평균 최고기온 (°C) */
  high: number;
  /** 평균 최저기온 (°C) */
  low: number;
  /** 월 강수량 (mm) */
  precipMm: number;
};

export type DestinationDetail = {
  /** 검색 결과·페이지 상단에 쓰는 2~3문장 소개 (편집 문구) */
  intro: string;
  recommendedNights: number;
  flightTime: Sourced<string>;
  costs: DestinationCosts;
  /** 1월~12월 순서, 12개 */
  weather: Sourced<MonthlyWeather[]>;
  bestMonths: number[];
  seasonNote: string;
  transport: Sourced<{ route: string; mode: string; time: string }[]>;
  foods: { name: string; note: string }[];
  highlights: { name: string; note: string }[];
  scores: Record<ScoreAxis, 1 | 2 | 3 | 4 | 5>;
};

const sample = <T,>(value: T, note?: string): Sourced<T> => ({ value, status: "sample", note });

/** 각국 기상청 1991~2020 평년값. rows: [평균 최고기온, 평균 최저기온, 월 강수량] 1월~12월 */
const normals = (rows: [number, number, number][], source: Source): Sourced<MonthlyWeather[]> => ({
  value: rows.map(([high, low, precipMm]) => ({ high, low, precipMm })),
  status: "verified",
  source,
  note: "1991~2020년 30년 평년값",
});

const jma = (station: string, precNo: number, blockNo: number): Source => ({
  name: `일본 기상청(JMA) 평년값 1991~2020 · ${station} 관측소`,
  url: `https://www.data.jma.go.jp/obd/stats/etrn/view/nml_sfc_ym.php?prec_no=${precNo}&block_no=${blockNo}`,
  retrievedAt: "2026-10-26",
});

export const destinationDetails = {
  osaka: {
    intro:
      "오사카는 '먹다 망한다(쿠이다오레)'는 말이 있을 만큼 음식이 여행의 중심이 되는 도시입니다. 도톤보리·신사이바시 일대에 먹거리와 쇼핑이 모여 있고, 교토·나라·고베를 당일로 다녀올 수 있어 일정을 넓히기 좋습니다.",
    recommendedNights: 3,
    flightTime: sample("약 1시간 40분"),
    costs: {
      flight: sample({ min: 250_000, max: 450_000 }),
      stay: sample({ min: 80_000, max: 150_000 }),
      food: sample({ min: 50_000, max: 80_000 }),
      local: sample({ min: 30_000, max: 50_000 }),
    },
    weather: normals(
      [
        [9.7, 3.0, 47.0], [10.5, 3.2, 60.5], [14.2, 6.0, 103.1], [19.9, 10.9, 101.9],
        [24.9, 16.0, 136.5], [28.0, 20.3, 185.1], [31.8, 24.6, 174.4], [33.7, 25.8, 113.0],
        [29.5, 21.9, 152.8], [23.7, 16.0, 136.0], [17.8, 10.2, 72.5], [12.3, 5.3, 55.5],
      ],
      jma("오사카", 62, 47772),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "6~7월은 장마, 7~8월은 무덥고 습하며 8~9월은 태풍 영향이 있을 수 있습니다.",
    transport: sample([
      { route: "간사이공항 → 난바", mode: "난카이 특급 라피트", time: "약 40분" },
      { route: "간사이공항 → 오사카역(우메다)", mode: "JR 간쿠쾌속", time: "약 70분" },
      { route: "간사이공항 → 주요 호텔", mode: "공항 리무진버스", time: "약 50~60분" },
    ]),
    foods: [
      { name: "타코야키", note: "도톤보리 길거리 대표 간식" },
      { name: "오코노미야키", note: "철판에 구워 먹는 오사카식 부침" },
      { name: "쿠시카츠", note: "신세카이의 꼬치 튀김" },
    ],
    highlights: [
      { name: "도톤보리", note: "네온 간판과 먹거리가 모인 운하 거리" },
      { name: "오사카성", note: "공원과 함께 둘러보는 대표 랜드마크" },
      { name: "유니버설 스튜디오 재팬", note: "하루를 통째로 쓰는 테마파크" },
      { name: "교토·나라 당일치기", note: "전철로 1시간 안팎의 근교 여행" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 4, nature: 2, relaxation: 2, mobility: 4 },
  },
  fukuoka: {
    intro:
      "후쿠오카는 공항에서 도심까지 지하철로 몇 정거장이면 닿는, 짧은 일정에 잘 맞는 여행지입니다. 하카타 라멘과 나카스 강변의 야타이(포장마차)로 대표되는 음식 여행지이자, 다자이후·유후인 같은 근교로 넓히기 쉽습니다.",
    recommendedNights: 2,
    flightTime: sample("약 1시간 20분"),
    costs: {
      flight: sample({ min: 200_000, max: 380_000 }),
      stay: sample({ min: 70_000, max: 130_000 }),
      food: sample({ min: 45_000, max: 70_000 }),
      local: sample({ min: 20_000, max: 40_000 }),
    },
    weather: normals(
      [
        [10.2, 3.9, 74.4], [11.6, 4.4, 69.8], [15.0, 7.2, 103.7], [19.9, 11.5, 118.2],
        [24.4, 16.1, 133.7], [27.2, 20.3, 249.6], [31.2, 24.6, 299.1], [32.5, 25.4, 210.0],
        [28.6, 21.6, 175.1], [23.7, 16.0, 94.5], [18.2, 10.6, 91.4], [12.6, 5.8, 67.5],
      ],
      jma("후쿠오카", 82, 47807),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "6~7월 장마철 강수량이 특히 많고, 8~9월은 태풍 영향이 있을 수 있습니다.",
    transport: sample([
      { route: "후쿠오카공항 → 하카타역", mode: "지하철 공항선", time: "약 5분" },
      { route: "후쿠오카공항 → 텐진", mode: "지하철 공항선", time: "약 11분" },
    ]),
    foods: [
      { name: "하카타 돈코츠 라멘", note: "진한 돼지뼈 국물의 가는 면 라멘" },
      { name: "모츠나베", note: "곱창을 넣은 후쿠오카식 전골" },
      { name: "멘타이코", note: "명란젓을 활용한 요리와 기념품" },
    ],
    highlights: [
      { name: "나카스 야타이", note: "강변을 따라 늘어선 저녁 포장마차" },
      { name: "다자이후 텐만구", note: "학문의 신을 모신 근교 신사" },
      { name: "오호리 공원", note: "호수를 따라 걷는 도심 공원" },
      { name: "모모치 해변", note: "후쿠오카 타워 앞 인공 해변" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 3, nature: 3, relaxation: 3, mobility: 5 },
  },
  taipei: {
    intro:
      "타이베이는 야시장 먹거리와 근교 소도시 여행을 함께 즐길 수 있는 도시입니다. MRT가 시내 대부분을 연결하고, 지우펀·스펀·예류 같은 근교 명소를 하루 코스로 묶어 다녀오는 일정이 많습니다.",
    recommendedNights: 3,
    flightTime: sample("약 2시간 30분"),
    costs: {
      flight: sample({ min: 250_000, max: 450_000 }),
      stay: sample({ min: 70_000, max: 140_000 }),
      food: sample({ min: 35_000, max: 60_000 }),
      local: sample({ min: 20_000, max: 40_000 }),
    },
    weather: normals(
      [
        [19.4, 14.2, 90.5], [20.3, 14.4, 143.2], [22.7, 16.0, 157.2], [26.4, 19.3, 152.5],
        [29.7, 22.6, 239.9], [32.7, 25.1, 345.0], [34.8, 26.6, 226.1], [34.2, 26.4, 337.8],
        [31.5, 25.0, 315.2], [27.6, 22.4, 150.2], [24.8, 19.7, 83.2], [21.0, 16.0, 88.7],
      ],
      {
        name: "대만 중앙기상서(CWA) 월평균값 1991~2020 · 타이베이 관측소",
        url: "https://www.cwa.gov.tw/V8/C/C/Statistics/monthlymean.html",
        retrievedAt: "2026-10-26",
      },
    ),
    bestMonths: [3, 4, 10, 11, 12],
    seasonNote: "5~6월은 장마, 7~9월은 무더위와 태풍이 잦습니다. 겨울에도 비교적 온화합니다.",
    transport: sample([
      { route: "타오위안공항 → 타이베이역", mode: "공항 MRT 직통열차", time: "약 35분" },
      { route: "쑹산공항 → 시내", mode: "MRT 원후선", time: "약 10~20분" },
    ]),
    foods: [
      { name: "우육면", note: "진한 소고기 국물의 대만식 국수" },
      { name: "샤오롱바오", note: "육즙이 가득한 대만식 만두" },
      { name: "루러우판", note: "간장에 졸인 돼지고기 덮밥" },
      { name: "버블티", note: "타피오카 펄을 넣은 밀크티" },
    ],
    highlights: [
      { name: "타이베이 101", note: "도시를 내려다보는 전망대" },
      { name: "스린 야시장", note: "타이베이 최대 규모의 야시장" },
      { name: "지우펀", note: "홍등이 걸린 산골 마을" },
      { name: "국립고궁박물원", note: "중국 왕실 소장품을 모은 박물관" },
    ],
    scores: { food: 5, shopping: 3, sightseeing: 4, nature: 3, relaxation: 3, mobility: 4 },
  },
  tokyo: {
    intro:
      "도쿄는 시부야·신주쿠·아사쿠사처럼 동네마다 분위기가 뚜렷하게 다른 대도시입니다. 쇼핑과 전시, 맛집이 모두 촘촘해 일정을 늘려도 볼거리가 남고, 지하철·JR 노선으로 대부분의 지역을 이동할 수 있습니다.",
    recommendedNights: 4,
    flightTime: sample("약 2시간 20분"),
    costs: {
      flight: sample({ min: 280_000, max: 500_000 }),
      stay: sample({ min: 100_000, max: 180_000 }),
      food: sample({ min: 55_000, max: 90_000 }),
      local: sample({ min: 35_000, max: 60_000 }),
    },
    weather: normals(
      [
        [9.8, 1.2, 59.7], [10.9, 2.1, 56.5], [14.2, 5.0, 116.0], [19.4, 9.8, 133.7],
        [23.6, 14.6, 139.7], [26.1, 18.5, 167.8], [29.9, 22.4, 156.2], [31.3, 23.5, 154.7],
        [27.5, 20.3, 224.9], [22.0, 14.8, 234.8], [16.7, 8.8, 96.3], [12.0, 3.8, 57.9],
      ],
      jma("도쿄", 44, 47662),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "6~7월은 장마, 7~8월은 무덥고 습하며 9~10월은 태풍 영향이 있을 수 있습니다.",
    transport: sample([
      { route: "하네다공항 → 시나가와", mode: "게이큐선", time: "약 15분" },
      { route: "나리타공항 → 우에노", mode: "게이세이 스카이라이너", time: "약 45분" },
      { route: "나리타공항 → 도쿄역", mode: "JR 나리타 익스프레스", time: "약 55분" },
    ]),
    foods: [
      { name: "스시", note: "츠키지·도요스 일대의 신선한 초밥" },
      { name: "몬자야키", note: "츠키시마의 철판 요리" },
      { name: "라멘", note: "동네마다 다른 스타일의 라멘 가게" },
      { name: "텐동", note: "튀김을 올린 덮밥" },
    ],
    highlights: [
      { name: "시부야 스크램블 교차로", note: "도쿄를 상징하는 대형 교차로" },
      { name: "아사쿠사 센소지", note: "도쿄에서 가장 오래된 절" },
      { name: "신주쿠", note: "쇼핑·야경·교통의 중심지" },
      { name: "롯폰기 미술관 거리", note: "모리 미술관·국립신미술관 일대" },
    ],
    scores: { food: 4, shopping: 5, sightseeing: 5, nature: 2, relaxation: 2, mobility: 4 },
  },
} satisfies Record<DestinationImageKey, DestinationDetail>;

export const costLabels: Record<CostKey, { label: string; unit: string }> = {
  flight: { label: "항공", unit: "왕복" },
  stay: { label: "숙박", unit: "1박" },
  food: { label: "식비", unit: "1일" },
  local: { label: "교통·관광", unit: "1일" },
};

export type Destination = DestinationSummary & DestinationDetail;

export function getDestination(slug: string): Destination | undefined {
  const summary = destinationSummaries.find((d) => d.slug === slug);
  if (!summary) return undefined;
  return { ...summary, ...destinationDetails[summary.slug] };
}

/** 일정(박) 기준 항목별 1인 비용과 합계 */
export function estimateTripCost(costs: DestinationCosts, nights: number) {
  const multiplier: Record<CostKey, number> = { flight: 1, stay: nights, food: nights + 1, local: nights + 1 };
  const items = (Object.keys(costs) as CostKey[]).map((key) => {
    const { value, status } = costs[key];
    const m = multiplier[key];
    return { key, multiplier: m, unit: value, total: { min: value.min * m, max: value.max * m }, status };
  });
  const total = items.reduce((s, i) => ({ min: s.min + i.total.min, max: s.max + i.total.max }), { min: 0, max: 0 });
  return { items, total, isSample: items.some((i) => i.status === "sample") };
}

/** 핵심 수치(비용·날씨)가 샘플이 아니어야 검색엔진 색인 대상이 된다. 샘플 값으로 채운 얇은 페이지가 색인되는 것을 막는다. */
export function isIndexable(d: DestinationDetail): boolean {
  const costsReady = Object.values(d.costs).every((c) => c.status !== "sample");
  return costsReady && d.weather.status !== "sample";
}
