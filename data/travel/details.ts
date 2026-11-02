import type { Range, Source, Sourced } from "@/lib/types/common";
import type { ScoreAxis } from "../score-criteria";
import { destinationSummaries, type DestinationSummary } from "./destinations";
import type { DestinationImageKey } from "./images";

/**
 * 여행지 상세 데이터 (/travel/[slug]).
 * 날씨는 각국 기상청 평년값, 비용·비행시간·교통은 2026-11-02 조사값이며 항목마다 출처를 붙인다.
 * 출처를 찾지 못한 항목만 샘플로 남겨 두고, 찾으면 status를 "estimate" | "verified"로 바꾸고 source를 채운다.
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
  /** 조건 검색에서 이보다 짧은 일정이면 "일정이 짧음"으로 분류한다 (장거리·휴양지) */
  minNights: number;
  flightTime: Sourced<string>;
  costs: DestinationCosts;
  /** 1월~12월 순서, 12개. 공식 평년값을 확보하기 전에는 비워둔다 (화면에 "준비 중" 표시). */
  weather?: Sourced<MonthlyWeather[]>;
  bestMonths: number[];
  seasonNote: string;
  transport: Sourced<{ route: string; mode: string; time: string }[]>;
  foods: { name: string; note: string }[];
  highlights: { name: string; note: string }[];
  scores: Record<ScoreAxis, 1 | 2 | 3 | 4 | 5>;
};

/** 2026-11-02 조사분 출처 */
const ref = (name: string, url: string): Source => ({ name, url, retrievedAt: "2026-11-02" });
/** 출처에서 직접 확인한 값 */
const verified = <T,>(value: T, source: Source, note?: string): Sourced<T> => ({ value, status: "verified", source, note });
/** 출처 값을 환산·조합한 추정치 (항공권 가격 동향처럼 시점에 따라 변하는 값 포함) */
const estimate = <T,>(value: T, source: Source, note?: string): Sourced<T> => ({ value, status: "estimate", source, note });

/**
 * 각국 기상청 평년값. rows: [평균 최고기온, 평균 최저기온, 월 강수량] 1월~12월.
 * 2차 인용이면 status를 estimate로, 1991~2020이 아닌 공식 평년값이면 period를 밝힌다.
 */
const normals = (
  rows: [number, number, number][],
  source: Source,
  status: "verified" | "estimate" = "verified",
  period = "1991~2020",
): Sourced<MonthlyWeather[]> => ({
  value: rows.map(([high, low, precipMm]) => ({ high, low, precipMm })),
  status,
  source,
  note: `${period}년 평년값`,
});

/** KAYAK 노선 페이지: 직항 평균 소요시간·왕복 '일반적인 금액' */
const kayak = (label: string, url: string) => ref(`KAYAK ${label} 노선 페이지`, url);
const KIX = kayak("인천→오사카(간사이)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Osaka-Kansai-Intl-KIX");
const FUK = kayak("인천→후쿠오카", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Fukuoka-FUK");
const NRT = kayak("인천→도쿄(나리타)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Tokyo-Narita-Intl-NRT");
const CTS = kayak("인천→삿포로(신치토세)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Sapporo-Chitose-CTS");
const OKA = kayak("인천→오키나와(나하)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Okinawa-Naha-OKA");
const BKK = kayak("인천→방콕(수완나품)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Bangkok-Suvarnabhumi-BKK");
const DAD = kayak("인천→다낭", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Da-Nang-DAD");
const CXR = kayak("인천→나트랑(깜라인)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Nha-Trang-Cam-Ranh-CXR");
const CEB = kayak("인천→세부", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Cebu-Mactan-Cebu-Intl-CEB");
const SIN = kayak("인천→싱가포르", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Singapore-Changi-SIN");
const GUM = kayak("인천→괌", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Guam-Intl-GUM");
const DPS = kayak("인천→발리(덴파사르)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Denpasar-Bali-Ngurah-Rai-Bali-Intl-DPS");
const CDG = kayak("인천→파리(샤를드골)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Paris-Charles-de-Gaulle-CDG");
const TPE = kayak("인천→타이베이", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Taipei-Taiwan-Taoyuan-Intl-other-Airports-TPE");
const HKG = kayak("인천→홍콩", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Hong-Kong-Intl-HKG");
const TAO = kayak("인천→칭다오", "https://www.kayak.co.kr/flight-routes/Incheon-Intl-ICN/Qingdao-Jiaodong-Intl-TAO");

/** 환율 기준 (x-rates.com, 2026-11-02 10:44 UTC) */
const FX = "1USD=1,341.68원·1HKD=171.00원·1TWD=41.20원·1CNY=201.75원 (x-rates.com, 2026-11-02)";
/** 동남아 환율 기준 */
const FX_SEA = "1USD=1,341.7원·1THB=39.74원·1PHP=21.10원 (x-rates.com, 2026-11-02) · 1,000VND≈51.7원 (ExchangeRate-API, 2026-11-02)";
const SEA_FOOD = "저가 식당 3끼+커피·생수 ~ 저가 식당 2끼+중급 식당 1끼+커피·생수 (Numbeo 원화 표시)";
const keSchedule = (flight: string, url: string) => ref(`대한항공 ${flight} 동계 시간표 (FlightMapper)`, url);
const tripComList = (city: string, url: string) => ref(`Trip.com ${city} 호텔 평균 요금 (최근 12개월)`, url);
/** 싱가포르·괌·발리·파리 환율 기준 */
const FX_ECB = "1EUR=1,491.76원·1USD≈1,335.27원·1SGD≈1,044.50원·1IDR≈0.0736원 (유럽중앙은행 기준환율, 2026-10-30)";
const hotelsCombined = (city: string, path: string) => ref(`HotelsCombined ${city} 연평균 호텔 요금`, `https://www.hotelscombined.com/Place/${path}.htm`);
const WEST_FOOD = "저가 식당 3끼+커피 ~ 저가 식당 2끼+중급 식당 1끼+커피 (Numbeo)";
/** 2차 조사분 환율 기준 (한국무역협회 환율종합, KB국민은행 매매기준율) */
const FX_KB = "1USD=1,342.20원·100엔=849.55원·1PHP=21.11원·100IDR=7.40원 (KB국민은행, 2026-11-02)";
/** 일본 환율 기준 (하나은행 고시, 2026-11-02) */
const FX_JP = "100엔=848.32원·1USD=1,339.20원 (하나은행, 2026-11-02)";
const tripCom = (city: string, slug: string) => ref(`Trip.com ${city} 3성급 호텔 평균 요금`, `https://us.trip.com/hotels/star3/city/jp/${slug}.html`);
const numbeo = (label: string, city: string) => ref(label, `https://www.numbeo.com/cost-of-living/in/${city}`);
const JP_FOOD = "저가 식당 2끼+패스트푸드 1끼+생수 ~ 저가 식당 2끼+중급 식당 1끼+커피";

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
    minNights: 2,
    flightTime: estimate("약 1시간 50분", KIX, "KAYAK 직항 평균 1시간 51분"),
    costs: {
      flight: estimate({ min: 200_000, max: 310_000 }, KIX, "KAYAK '일반적인 금액' 199,318~307,626원 반올림"),
      stay: estimate({ min: 90_000, max: 110_000 }, tripCom("오사카", "osaka"), `3성급 평일 $133·주말 $159의 절반. ${FX_JP}`),
      food: estimate({ min: 25_000, max: 40_000 }, numbeo("Numbeo 오사카 생활비", "Osaka"), `${JP_FOOD}. ${FX_JP}`),
      local: estimate(
        { min: 5_000, max: 20_000 },
        numbeo("Numbeo 오사카 교통비 · 오사카성 천수각 입장료", "Osaka"),
        `지하철 4회 ~ 6회+천수각 ¥1,200. ${FX_JP}`,
      ),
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
    transport: verified(
      [{ route: "간사이공항 → 난바", mode: "난카이 특급 라피트", time: "최단 34분" }],
      ref("난카이전철 공식 라피트 안내", "https://www.nankai.co.jp/en/community/natts/odekake/rapit-express-airport-discount/"),
    ),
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
    minNights: 1,
    flightTime: estimate("약 1시간 30분", FUK, "KAYAK 직항 평균"),
    costs: {
      flight: estimate({ min: 200_000, max: 320_000 }, FUK, "KAYAK '일반적인 금액' 195,629~323,187원 반올림"),
      stay: estimate(
        { min: 50_000, max: 85_000 },
        ref("트래블코 도요코인 하카타구치에키마에 요금 · HotelsCombined 후쿠오카 3성급 평균", "https://www.tour.ne.jp/j_hotel/8022/"),
        `비즈니스호텔 더블 2인 ¥11,226의 절반 ~ 3성급 연평균 $128의 절반. ${FX_KB}`,
      ),
      food: estimate({ min: 30_000, max: 55_000 }, numbeo("Numbeo 후쿠오카 생활비", "Fukuoka"), `${JP_FOOD}. ${FX_JP}`),
      local: estimate(
        { min: 5_000, max: 20_000 },
        numbeo("Numbeo 후쿠오카 교통비 · 후쿠오카타워 입장료", "Fukuoka"),
        `지하철 4회 ~ 6회+후쿠오카타워 ¥1,000. ${FX_JP}`,
      ),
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
    transport: verified(
      [
        { route: "후쿠오카공항(국내선) → 하카타", mode: "지하철 공항선", time: "약 5분" },
        { route: "후쿠오카공항(국내선) → 텐진", mode: "지하철 공항선", time: "약 10분" },
      ],
      ref("후쿠오카공항 공식 이용 안내", "https://www.fukuoka-airport.jp/en/target/beginner.html"),
      "국제선 터미널에서는 국내선 터미널까지 무료 셔틀버스를 먼저 탄다",
    ),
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
    minNights: 2,
    flightTime: estimate("약 2시간 50분", TPE, "KAYAK 직항 평균 2시간 53분"),
    costs: {
      flight: estimate({ min: 280_000, max: 410_000 }, TPE, "KAYAK '일반적인 금액' 275,757~411,350원 반올림"),
      stay: estimate(
        { min: 30_000, max: 60_000 },
        ref("KAYAK 타이베이 3성급 호텔", "https://www.kayak.com/Taipei-City-Hotels_3-stars.Hts.19888.hotel.ksp"),
        `객실 1박 $45~$95의 절반. ${FX}`,
      ),
      food: estimate(
        { min: 25_000, max: 50_000 },
        ref("Numbeo 타이베이 생활비", "https://www.numbeo.com/cost-of-living/in/Taipei"),
        `저가 식당 3끼+커피 ~ 저가 2끼+중급 식당 1끼+커피. ${FX}`,
      ),
      local: estimate(
        { min: 20_000, max: 25_000 },
        ref("Numbeo 타이베이 교통비 · 국립고궁박물원 입장료", "https://www.npm.gov.tw/Articles.aspx?sno=02007004&l=2"),
        `MRT 4~6회 + 고궁박물원 입장(+택시 1회). ${FX}`,
      ),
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
    transport: verified(
      [
        { route: "타오위안공항 제1터미널 → 타이베이역", mode: "공항 MRT 직통열차", time: "약 35분" },
        { route: "타오위안공항 제2터미널 → 타이베이역", mode: "공항 MRT 직통열차", time: "약 39분" },
        { route: "타오위안공항 제1터미널 → 타이베이역", mode: "공항 MRT 일반열차", time: "약 49분" },
      ],
      ref("타오위안시 관광 공식 사이트 · 공항 MRT", "https://travel.tycg.gov.tw/en/traffic/airportmrt"),
    ),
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
    minNights: 2,
    flightTime: estimate("약 2시간 30분", NRT, "KAYAK 나리타 직항 평균 2시간 29분"),
    costs: {
      flight: estimate({ min: 260_000, max: 370_000 }, NRT, "KAYAK 나리타 노선 '일반적인 금액' 258,352~369,494원 반올림"),
      stay: estimate({ min: 140_000, max: 170_000 }, tripCom("도쿄", "tokyo"), `3성급 평일 $212·주말 $247의 절반. ${FX_JP}`),
      food: estimate({ min: 30_000, max: 50_000 }, numbeo("Numbeo 도쿄 생활비", "Tokyo"), `${JP_FOOD}. ${FX_JP}`),
      local: estimate(
        { min: 5_000, max: 20_000 },
        numbeo("Numbeo 도쿄 교통비 · 도쿄국립박물관 관람료", "Tokyo"),
        `지하철 4회 ~ 6회+도쿄국립박물관 ¥1,000. ${FX_JP}`,
      ),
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
    transport: verified(
      [
        { route: "나리타공항 → 우에노", mode: "게이세이 스카이라이너", time: "최단 41분" },
        { route: "하네다공항 → 하마마쓰초", mode: "도쿄 모노레일", time: "약 13분" },
      ],
      ref("게이세이 스카이라이너 공식 안내 · 도쿄 모노레일", "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/"),
    ),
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
  sapporo: {
    intro:
      "삿포로는 계절에 따라 전혀 다른 여행이 되는 홋카이도의 중심 도시입니다. 겨울에는 눈 축제와 스키, 여름에는 선선한 날씨와 라벤더 꽃밭이 대표적이고, 징기스칸·미소 라멘·수프카레 같은 먹거리가 유명합니다. 오타루는 전철로 당일 다녀올 수 있습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 2시간 40분", CTS, "KAYAK 직항 평균 2시간 42분"),
    costs: {
      flight: estimate({ min: 370_000, max: 600_000 }, CTS, "KAYAK '일반적인 금액' 370,924~595,401원 반올림"),
      stay: estimate({ min: 140_000, max: 160_000 }, tripCom("삿포로", "sapporo"), `3성급 평일 $205·주말 $246의 절반. 눈 축제 기간은 더 비쌈. ${FX_JP}`),
      food: estimate({ min: 25_000, max: 45_000 }, numbeo("Numbeo 삿포로 생활비", "Sapporo"), `${JP_FOOD}. ${FX_JP}`),
      local: estimate(
        { min: 10_000, max: 25_000 },
        numbeo("Numbeo 삿포로 교통비 · 삿포로TV타워 요금", "Sapporo"),
        `지하철 4회 ~ 6회+TV타워 전망대 ¥1,200. ${FX_JP}`,
      ),
    },
    weather: normals(
      [
        [-0.4, -6.4, 108.4], [0.4, -6.2, 91.9], [4.5, -2.4, 77.6], [11.7, 3.4, 54.6],
        [17.9, 9.0, 55.5], [21.8, 13.4, 60.4], [25.4, 17.9, 90.7], [26.4, 19.1, 126.8],
        [22.8, 14.8, 142.2], [16.4, 8.0, 109.9], [8.7, 1.6, 113.8], [2.0, -4.0, 114.5],
      ],
      jma("삿포로", 14, 47412),
    ),
    bestMonths: [2, 6, 7, 8, 9],
    seasonNote: "12~2월은 눈이 많고 영하로 내려가며, 2월 초 눈 축제 기간에는 숙박비가 크게 오릅니다. 여름은 습도가 낮아 선선합니다.",
    transport: verified(
      [
        { route: "신치토세공항 → 삿포로역", mode: "JR 특별쾌속 에어포트", time: "약 33분" },
        { route: "신치토세공항 → 삿포로역", mode: "JR 쾌속 에어포트", time: "약 37분" },
        { route: "신치토세공항 → 삿포로 시내", mode: "공항 연락버스", time: "약 70분" },
      ],
      ref("삿포로시 공식 관광 사이트 교통 안내", "https://www.sapporo.travel/en/info/about/transportation/"),
    ),
    foods: [
      { name: "징기스칸", note: "철판에 구워 먹는 양고기 구이" },
      { name: "미소 라멘", note: "된장 국물의 삿포로식 라멘" },
      { name: "수프카레", note: "채소와 고기를 넣은 묽은 카레" },
    ],
    highlights: [
      { name: "오도리 공원", note: "눈 축제가 열리는 도심 공원" },
      { name: "오타루 운하", note: "전철로 다녀오는 운하 마을" },
      { name: "스스키노", note: "삿포로의 먹자골목·번화가" },
      { name: "비에이·후라노", note: "여름 꽃밭과 언덕 풍경 (투어·렌터카)" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 3, nature: 5, relaxation: 3, mobility: 3 },
  },
  okinawa: {
    intro:
      "오키나와는 일본 본토와 다른 문화와 에메랄드빛 바다를 가진 섬입니다. 해변·수족관·리조트가 섬 곳곳에 흩어져 있어 렌터카로 해안 도로를 따라 이동하는 여행이 일반적이며, 아이와 함께하는 가족 여행지로도 많이 찾습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 2시간 30분", OKA, "KAYAK 직항 평균"),
    costs: {
      flight: estimate({ min: 310_000, max: 470_000 }, OKA, "KAYAK '일반적인 금액' 306,169~472,910원 반올림"),
      stay: estimate({ min: 90_000, max: 100_000 }, tripCom("나하", "naha"), `3성급 평일 $129·주말 $153의 절반. ${FX_JP}`),
      food: estimate({ min: 20_000, max: 40_000 }, numbeo("Numbeo 나하 생활비", "Naha-Japan"), `${JP_FOOD}. ${FX_JP}`),
      local: estimate(
        { min: 30_000, max: 80_000 },
        ref("라쿠텐트래블 오키나와 렌터카 · 츄라우미 수족관 공식 요금 · 오키나와 유가(자원에너지청)", "https://travel.rakuten.co.jp/cars/area/okinawa/"),
        `컴팩트 렌터카 1일(면책 포함) ¥5,830~¥10,230과 연료비 100km를 2인이 나눔 + 최대는 츄라우미 입장·고속도로 왕복 포함. ${FX_KB}`,
      ),
    },
    weather: normals(
      [
        [19.8, 14.9, 101.6], [20.2, 15.1, 114.5], [21.9, 16.7, 142.8], [24.3, 19.1, 161.0],
        [27.0, 22.1, 245.3], [29.8, 25.2, 284.4], [31.9, 27.0, 188.1], [31.8, 26.8, 240.0],
        [30.6, 25.8, 275.2], [28.1, 23.5, 179.2], [25.0, 20.4, 119.1], [21.5, 16.8, 110.0],
      ],
      jma("나하", 91, 47936),
    ),
    bestMonths: [3, 4, 10, 11],
    seasonNote: "5~6월은 장마, 7~9월은 태풍이 자주 지나갑니다. 바다 수영은 대체로 4~10월에 즐깁니다.",
    transport: verified(
      [
        { route: "나하공항 → 겐초마에(국제거리 입구)", mode: "유이레일(모노레일)", time: "약 13분" },
        { route: "나하공항 → 슈리", mode: "유이레일(모노레일)", time: "약 27분" },
      ],
      ref("유이레일 공식 나하공항역 안내", "https://www.yui-rail.co.jp/routemap/nahakuko/"),
    ),
    foods: [
      { name: "오키나와 소바", note: "돼지고기를 올린 굵은 면 국수" },
      { name: "고야 참푸루", note: "여주를 넣은 볶음 요리" },
      { name: "타코라이스", note: "타코 재료를 밥에 올린 오키나와 음식" },
    ],
    highlights: [
      { name: "츄라우미 수족관", note: "고래상어가 있는 대형 수족관" },
      { name: "국제거리", note: "나하 중심의 쇼핑·먹거리 거리" },
      { name: "케라마 제도", note: "페리로 당일 다녀오는 바다" },
      { name: "해안 드라이브", note: "해변과 전망대를 잇는 서해안 도로" },
    ],
    scores: { food: 3, shopping: 3, sightseeing: 3, nature: 5, relaxation: 5, mobility: 2 },
  },
  hongkong: {
    intro:
      "홍콩은 좁은 면적에 고층 빌딩, 오래된 골목, 바다가 겹쳐 있어 걸어 다니며 보기 좋은 도시입니다. 딤섬과 완탕면 같은 먹거리, 빅토리아 하버의 야경, 쇼핑몰이 촘촘하고 대중교통이 편리해 짧은 일정에도 잘 맞습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 4시간 10분", HKG, "KAYAK 직항 평균 4시간 9분"),
    costs: {
      flight: estimate({ min: 270_000, max: 380_000 }, HKG, "KAYAK '일반적인 금액' 272,001~376,084원 반올림"),
      stay: estimate(
        { min: 30_000, max: 80_000 },
        ref("KAYAK 홍콩 3성급 호텔", "https://www.kayak.com/Hong-Kong-Hotels_3-stars.Hts.23190.hotel.ksp"),
        `객실 1박 $39~$117의 절반. 3월 등 성수기에는 이보다 크게 오름. ${FX}`,
      ),
      food: estimate(
        { min: 40_000, max: 70_000 },
        ref("Numbeo 홍콩 생활비", "https://www.numbeo.com/cost-of-living/in/Hong-Kong"),
        `저가 식당 3끼+커피 ~ 저가 2끼+중급 식당 1끼+커피. ${FX}`,
      ),
      local: estimate(
        { min: 25_000, max: 50_000 },
        ref("Numbeo 홍콩 교통비 · 피크트램 공식 요금", "https://www.thepeak.com.hk/en/ticket-and-booking/purchase-ticket/peak-tram-sky-pass"),
        `대중교통 4~6회 + 피크트램 왕복(~스카이테라스 포함, 택시 1회). ${FX}`,
      ),
    },
    weather: normals(
      [
        [18.7, 14.6, 33.2], [19.4, 15.3, 38.9], [21.9, 17.6, 75.3], [25.6, 21.1, 153.0],
        [28.8, 24.5, 290.6], [30.7, 26.5, 491.5], [31.6, 26.9, 385.8], [31.3, 26.7, 453.2],
        [30.5, 26.1, 321.4], [28.1, 23.9, 120.3], [24.5, 20.3, 39.3], [20.4, 16.2, 28.8],
      ],
      ref("홍콩 천문대(HKO) 평년값 1991~2020 · 천문대 본부", "https://www.hko.gov.hk/en/cis/normal/1991_2020/normals.htm"),
    ),
    bestMonths: [10, 11, 12],
    seasonNote: "5~9월은 덥고 비가 많으며 태풍 시기입니다. 10~12월이 맑고 건조해 여행하기 좋습니다.",
    transport: verified(
      [{ route: "홍콩국제공항 → 홍콩역(센트럴)", mode: "MTR 공항철도(Airport Express)", time: "약 24분" }],
      ref("MTR 공식 Airport Express 안내", "https://www.mtr.com.hk/en/customer/services/airport_express_index.html"),
    ),
    foods: [
      { name: "딤섬", note: "찻집에서 즐기는 한입 요리" },
      { name: "완탕면", note: "새우 완탕을 넣은 가는 면 국수" },
      { name: "에그타르트", note: "바삭한 파이에 커스터드를 채운 간식" },
    ],
    highlights: [
      { name: "빅토리아 피크", note: "트램을 타고 오르는 야경 명소" },
      { name: "침사추이 해안 산책로", note: "건너편 스카이라인을 보는 산책길" },
      { name: "스타페리", note: "빅토리아 하버를 건너는 페리" },
      { name: "몽콕", note: "시장과 상점이 모인 번화가" },
    ],
    scores: { food: 5, shopping: 5, sightseeing: 4, nature: 2, relaxation: 2, mobility: 5 },
  },
  qingdao: {
    intro:
      "칭다오는 비행시간이 짧아 주말에도 다녀오기 좋은 중국 해안 도시입니다. 독일 조차지 시절의 건물이 남은 구시가지, 칭다오 맥주, 저렴한 해산물이 대표적이며, 바다를 따라 산책로와 해변이 이어집니다.",
    recommendedNights: 2,
    minNights: 1,
    flightTime: estimate("약 1시간 40분", TAO, "KAYAK 직항 평균 1시간 43분"),
    costs: {
      flight: estimate({ min: 100_000, max: 230_000 }, TAO, "KAYAK '일반적인 금액' 98,576~226,255원 반올림. 7~8월이 가장 비쌈"),
      stay: estimate(
        { min: 30_000, max: 40_000 },
        ref("KAYAK 칭다오 3성급 호텔", "https://www.kayak.com/Qingdao-Hotels_3-stars.Hts.13023.hotel.ksp"),
        `객실 1박 $38~$63의 절반. 7월 성수기는 더 비쌈. ${FX}`,
      ),
      food: estimate(
        { min: 15_000, max: 25_000 },
        ref("Numbeo 칭다오 생활비", "https://www.numbeo.com/cost-of-living/in/Qingdao"),
        `저가 식당 3끼+커피 ~ 저가 2끼+중급 식당 1끼+커피. ${FX}`,
      ),
      local: estimate(
        { min: 10_000, max: 20_000 },
        ref("Numbeo 칭다오 교통비 · 칭다오맥주박물관 요금(新浪 기사)", "https://travel.sina.cn/2026-07-13/detail-inihqzxm4287234.d.html?vt=4"),
        `지하철 4~6회 + 맥주박물관 입장(+택시 1회). ${FX}`,
      ),
    },
    weather: normals(
      [
        [3.4, -2.4, 10.3], [5.6, -0.6, 15.7], [10.0, 3.4, 18.0], [15.7, 8.7, 34.0],
        [21.1, 14.1, 64.1], [24.3, 18.5, 70.7], [27.6, 22.7, 159.1], [28.7, 23.4, 159.6],
        [25.8, 19.5, 69.4], [20.2, 13.7, 35.5], [12.8, 6.7, 35.2], [5.9, 0.1, 14.8],
      ],
      ref("중국기상국(CMA) 평년값 1991~2020 · 칭다오 관측소 (위키백과 기후표 인용)", "https://en.wikipedia.org/wiki/Qingdao"),
      "estimate",
    ),
    bestMonths: [5, 6, 9, 10],
    seasonNote: "7~8월은 비가 많고 습하며, 8월 맥주 축제 기간에는 붐빕니다. 겨울은 바닷바람 때문에 체감 온도가 낮습니다.",
    transport: estimate(
      [{ route: "자오둥국제공항 → 54광장(시내)", mode: "지하철 8호선 쾌속열차", time: "약 40분" }],
      ref("IT之家 보도 · 칭다오 지하철 8호선 전 구간 개통(2026-09-21)", "https://news.17173.com/content/09212026/220444999.shtml"),
      "운영사 공식 페이지가 아닌 언론 보도 기준",
    ),
    foods: [
      { name: "해산물 요리", note: "조개·새우를 볶거나 쪄 먹는 요리" },
      { name: "칭다오 맥주", note: "양조장에서 마시는 생맥주" },
      { name: "양꼬치", note: "향신료를 뿌린 양고기 꼬치" },
    ],
    highlights: [
      { name: "잔교", note: "바다로 뻗은 칭다오의 상징" },
      { name: "칭다오 맥주 박물관", note: "옛 양조장을 개조한 박물관" },
      { name: "팔대관", note: "유럽풍 별장이 모인 산책 거리" },
      { name: "라오산", note: "바다와 맞닿은 산과 도교 사원" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 3, nature: 3, relaxation: 3, mobility: 3 },
  },
  bangkok: {
    intro:
      "방콕은 화려한 사원과 왕궁, 거대한 야시장, 강변 루프톱 바가 한 도시에 모여 있는 곳입니다. 길거리 음식부터 고급 레스토랑까지 먹거리의 폭이 넓고, 마사지·쇼핑 물가가 비교적 낮아 일정 대비 할 거리가 많습니다.",
    recommendedNights: 3,
    minNights: 3,
    flightTime: verified(
      "약 6시간 10분",
      keSchedule("KE651", "https://info.flightmapper.net/flight/Korean_Air_KE_651"),
      "동계(10월 말~) 기준. 하계는 약 5시간 40분",
    ),
    costs: {
      flight: estimate({ min: 300_000, max: 490_000 }, BKK, "KAYAK '일반적인 금액' 297,413~493,229원 반올림"),
      stay: estimate(
        { min: 60_000, max: 110_000 },
        tripComList("방콕", "https://us.trip.com/hotels/bangkok-hotels-list-359/"),
        `3성급 평일 $86 ~ 4성급 평일 $161의 절반. ${FX_SEA}`,
      ),
      food: estimate({ min: 15_000, max: 35_000 }, ref("Numbeo 방콕 생활비", "https://www.numbeo.com/cost-of-living/in/Bangkok?displayCurrency=KRW"), SEA_FOOD),
      local: estimate(
        { min: 25_000, max: 45_000 },
        ref("Numbeo 방콕 교통비 · 왕궁 입장료 500바트", "https://www.numbeo.com/cost-of-living/in/Bangkok?displayCurrency=KRW"),
        `BTS·MRT 4회+왕궁 입장 ~ 여기에 택시 10km 1회. ${FX_SEA}`,
      ),
    },
    weather: normals(
      [
        [32.7, 23.4, 23.6], [33.7, 24.8, 21.4], [34.7, 26.4, 51.0], [35.7, 27.2, 93.3],
        [35.1, 26.9, 216.8], [34.1, 26.4, 198.5], [33.5, 26.1, 189.7], [33.3, 25.9, 227.1],
        [33.2, 25.4, 335.9], [33.0, 25.2, 288.7], [33.1, 24.7, 44.6], [32.3, 23.2, 11.6],
      ],
      ref(
        "태국 기상청(TMD) WMO 기후평년값 1991~2020 · 방콕 메트로폴리스 관측소 (NOAA NCEI 아카이브)",
        "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-2-WMO-Normals-9120/Thailand/CSV/BangkokMetropolis_48455.csv",
      ),
    ),
    bestMonths: [11, 12, 1, 2],
    seasonNote: "3~5월은 가장 덥고, 5~10월 우기에는 오후 소나기가 잦습니다. 11~2월이 비교적 선선한 건기입니다.",
    transport: estimate(
      [{ route: "수완나품공항 → 파야타이", mode: "공항철도 ARL(시티라인)", time: "약 27분" }],
      ref("위키백과 · 방콕 공항철도(Airport Rail Link)", "https://en.wikipedia.org/wiki/Airport_Rail_Link_(Bangkok)"),
      "운영사 공식 페이지에서 확인하지 못해 백과사전 기준",
    ),
    foods: [
      { name: "팟타이", note: "새우·숙주를 넣은 태국식 볶음 쌀국수" },
      { name: "똠얌꿍", note: "새콤하고 매운 새우 수프" },
      { name: "망고 찹쌀밥", note: "코코넛 밀크를 곁들인 디저트" },
    ],
    highlights: [
      { name: "왕궁·왓 프라깨우", note: "에메랄드 불상을 모신 왕실 사원" },
      { name: "왓 아룬", note: "짜오프라야강 변의 새벽 사원" },
      { name: "짜뚜짝 주말 시장", note: "주말에만 열리는 대형 시장" },
      { name: "아유타야", note: "옛 왕조 유적이 남은 근교 도시" },
    ],
    scores: { food: 5, shopping: 5, sightseeing: 5, nature: 2, relaxation: 3, mobility: 3 },
  },
  danang: {
    intro:
      "다낭은 길게 이어진 미케 해변과 리조트, 가까운 호이안 구시가지를 함께 즐길 수 있는 베트남 중부 도시입니다. 공항에서 해변까지 가깝고 물가가 비교적 낮아 가족·커플 여행지로 많이 찾습니다.",
    recommendedNights: 3,
    minNights: 3,
    flightTime: verified(
      "약 5시간",
      keSchedule("KE457", "https://info.flightmapper.net/flight/Korean_Air_KE_457"),
      "동계(10월 말~) 5시간 5분, 하계 4시간 45분",
    ),
    costs: {
      flight: estimate({ min: 270_000, max: 410_000 }, DAD, "KAYAK '일반적인 금액' 267,763~408,368원 반올림"),
      stay: estimate(
        { min: 50_000, max: 110_000 },
        tripComList("다낭", "https://us.trip.com/hotels/da-nang-hotels-list-1356/"),
        `3성급 평일 $68 ~ 4성급 평일 $158의 절반. ${FX_SEA}`,
      ),
      food: estimate({ min: 10_000, max: 20_000 }, ref("Numbeo 다낭 생활비", "https://www.numbeo.com/cost-of-living/in/Da-Nang?displayCurrency=KRW"), SEA_FOOD),
      local: estimate(
        { min: 10_000, max: 20_000 },
        ref("Numbeo 다낭 택시 요금 · 오행산 입장료", "https://www.numbeo.com/cost-of-living/in/Da-Nang?displayCurrency=KRW"),
        `택시 5km 2회 ~ 8km 3회 + 오행산 입장. ${FX_SEA}`,
      ),
    },
    weather: normals(
      [
        [25.2, 19.7, 83], [26.3, 20.4, 22], [28.4, 22.1, 36], [30.9, 24.0, 50],
        [33.4, 25.4, 71], [34.9, 26.3, 68], [34.4, 26.0, 92], [34.0, 25.8, 167],
        [32.0, 24.8, 394], [29.6, 23.7, 658], [27.7, 22.5, 486], [25.3, 20.5, 272],
      ],
      ref("세계기상기구(WMO) 세계날씨정보 · 베트남 기상수문청(VNMHA) 다낭 평년값 1991~2020", "https://worldweather.wmo.int/en/city.html?cityId=656"),
    ),
    bestMonths: [2, 3, 4, 5],
    seasonNote: "9~12월은 우기로 비가 많고 태풍·홍수 영향이 있을 수 있습니다. 6~8월은 덥지만 비가 적은 편입니다.",
    transport: verified(
      [
        { route: "다낭공항 → 시내 중심(약 3km)", mode: "택시", time: "약 10~15분" },
        { route: "다낭공항 → 시내 중심", mode: "차량 호출 앱(그랩 등)", time: "약 10~20분" },
      ],
      ref("베트남항공 여행 가이드 · 다낭공항에서 시내까지", "https://www.vietnamairlines.com/ch/en/plan-book/travel/travel-guide/da-nang-airport-to-city"),
    ),
    foods: [
      { name: "미꽝", note: "강황 쌀국수에 국물을 자작하게 부은 중부 국수" },
      { name: "반쎄오", note: "새우·숙주를 넣은 베트남식 부침" },
      { name: "분짜까", note: "어묵을 넣은 다낭식 쌀국수" },
    ],
    highlights: [
      { name: "미케 해변", note: "도심과 맞닿은 긴 모래 해변" },
      { name: "호이안 구시가지", note: "등불이 걸린 옛 무역항 거리" },
      { name: "바나힐", note: "케이블카로 오르는 산 위 테마파크" },
      { name: "용다리", note: "주말 밤 불을 뿜는 다리" },
    ],
    scores: { food: 4, shopping: 2, sightseeing: 4, nature: 4, relaxation: 5, mobility: 3 },
  },
  nhatrang: {
    intro:
      "나트랑은 도심을 따라 긴 해변이 펼쳐지고 앞바다에 섬이 흩어져 있는 베트남 남중부의 휴양 도시입니다. 리조트에서 쉬다가 섬 호핑 투어나 머드 스파를 즐기는 일정이 많습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: verified(
      "약 5시간 40분",
      keSchedule("KE467", "https://info.flightmapper.net/route/Korean_Air_KE_ICN_CXR"),
      "동계(10월 말~) 기준. 하계는 약 5시간 5분",
    ),
    costs: {
      flight: estimate({ min: 290_000, max: 430_000 }, CXR, "KAYAK '일반적인 금액' 293,523~434,236원 반올림"),
      stay: estimate(
        { min: 40_000, max: 70_000 },
        tripComList("나트랑", "https://www.trip.com/hotels/nha-trang-hotels-list-1777/"),
        `3성급 평일 $63 ~ 4성급 평일 $107의 절반. ${FX_SEA}`,
      ),
      food: estimate({ min: 15_000, max: 25_000 }, ref("Numbeo 나트랑 생활비", "https://www.numbeo.com/cost-of-living/in/Nha-Trang?displayCurrency=KRW"), SEA_FOOD),
      local: estimate(
        { min: 10_000, max: 20_000 },
        ref("Numbeo 나트랑 택시 요금 · 포나가르 탑 입장료", "https://www.numbeo.com/cost-of-living/in/Nha-Trang?displayCurrency=KRW"),
        `택시 5km 2회 ~ 8km 3회 + 포나가르 탑 입장. 공항 왕복·섬 투어 제외. ${FX_SEA}`,
      ),
    },
    weather: normals(
      [
        [27.2, 21.9, 54], [28.1, 22.2, 13], [29.6, 23.5, 39], [31.2, 25.1, 46],
        [32.5, 26.0, 78], [32.8, 26.3, 48], [32.6, 26.1, 45], [32.8, 26.0, 54],
        [31.9, 25.4, 176], [30.1, 24.5, 325], [28.7, 23.9, 400], [27.4, 22.9, 224],
      ],
      ref("세계기상기구(WMO) 세계날씨정보 · 베트남 기상수문청(VNMHA) 나트랑 평년값 1991~2020", "https://worldweather.wmo.int/en/city.html?cityId=3027"),
    ),
    bestMonths: [2, 3, 4, 5, 6],
    seasonNote: "10~12월은 우기로 비가 많고 바다가 거칠어질 수 있습니다. 1~8월은 비교적 건조합니다.",
    transport: verified(
      [
        { route: "깜라인공항 → 나트랑 시내(약 35km)", mode: "택시·그랩", time: "약 45~60분" },
        { route: "깜라인공항 → 나트랑 시내", mode: "18번 버스", time: "약 60~75분" },
      ],
      ref("베트남항공 여행 가이드 · 나트랑공항에서 시내까지", "https://www.vietnamairlines.com/us/en/plan-book/travel/travel-guide/nha-trang-airport-to-city"),
    ),
    foods: [
      { name: "넴느엉", note: "구운 고기를 채소와 함께 싸 먹는 요리" },
      { name: "분까", note: "어묵을 넣은 나트랑식 쌀국수" },
      { name: "해산물", note: "해변 식당에서 먹는 구이·찜" },
    ],
    highlights: [
      { name: "나트랑 해변", note: "도심을 따라 이어진 해변" },
      { name: "섬 호핑 투어", note: "배로 섬을 돌며 스노클링" },
      { name: "빈원더스", note: "섬에 있는 테마파크" },
      { name: "뽀나가르 참탑", note: "참파 왕국 시절의 힌두 사원" },
    ],
    scores: { food: 3, shopping: 2, sightseeing: 3, nature: 4, relaxation: 5, mobility: 2 },
  },
  cebu: {
    intro:
      "세부는 막탄섬의 리조트에서 쉬면서 배를 타고 주변 섬으로 호핑 투어를 나가는 휴양형 여행지입니다. 바다 액티비티가 중심이며, 배로 보홀까지 넓혀 일정을 짜기도 합니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: verified(
      "약 4시간 30분",
      keSchedule("KE601", "https://info.flightmapper.net/route/Korean_Air_KE_ICN_CEB"),
      "동계(10월 말~) 기준. 하계는 약 4시간 25분",
    ),
    costs: {
      flight: estimate({ min: 300_000, max: 470_000 }, CEB, "KAYAK '일반적인 금액' 302,253~467,215원 반올림"),
      stay: estimate(
        { min: 40_000, max: 70_000 },
        tripComList("세부", "https://us.trip.com/hotels/cebu-hotels-list-1239/"),
        `3성급 평일 $59 ~ 4성급 평일 $106의 절반. ${FX_SEA}`,
      ),
      food: estimate({ min: 20_000, max: 30_000 }, ref("Numbeo 세부 생활비", "https://www.numbeo.com/cost-of-living/in/Cebu?displayCurrency=KRW"), SEA_FOOD),
      local: estimate(
        { min: 5_000, max: 75_000 },
        ref("Numbeo 세부 택시 요금 · Cebu Destinations 아일랜드 호핑 가격 비교", "https://cebudestinations.com/guide/best-island-hopping-tours-in-cebu-compare-operators-prices/"),
        `시내 이동일(택시 4회를 2인이 나눔+산페드로 요새) ~ 호핑 투어일(점심·장비 포함 1인 최대 ₱3,500). ${FX_KB}`,
      ),
    },
    weather: normals(
      [
        [29.7, 24.0, 135.1], [30.0, 24.0, 88.9], [31.0, 24.6, 60.9], [32.2, 25.5, 55.6],
        [32.8, 26.0, 94.4], [32.3, 25.5, 180.7], [31.6, 25.1, 210.6], [31.9, 25.2, 157.9],
        [31.9, 25.0, 190.4], [31.4, 24.9, 207.6], [31.0, 25.0, 131.0], [30.3, 24.6, 171.9],
      ],
      ref(
        "필리핀 기상청(PAGASA) 기후평년값 1991~2020 · 막탄국제공항 관측소",
        "https://pubfiles.pagasa.dost.gov.ph/pagasaweb/files/cad/CLIMATOLOGICAL%20NORMALS%20(1991-2020)/MACTAN.pdf",
      ),
    ),
    bestMonths: [1, 2, 3, 4, 5],
    seasonNote: "6~11월은 우기이며 태풍 영향이 있을 수 있습니다. 12~5월이 건기입니다.",
    transport: estimate(
      [
        { route: "막탄세부공항 → 세부 시티", mode: "공항 택시", time: "약 30~45분" },
        { route: "막탄세부공항 → 세부 시티", mode: "그랩", time: "약 25~45분" },
        { route: "막탄세부공항 → SM시티 세부", mode: "MyBus", time: "약 1시간" },
      ],
      ref("Wego 여행 블로그 · 세부공항 이동 가이드(2026-07 갱신)", "https://blog.wego.com/cebu-airport-transfer/"),
      "공항 공식 사이트 점검 중이라 여행 가이드 기준",
    ),
    foods: [
      { name: "레촌", note: "통째로 구운 돼지고기" },
      { name: "망고", note: "생망고와 건망고가 유명" },
      { name: "해산물 바비큐", note: "골라서 구워 먹는 해산물" },
    ],
    highlights: [
      { name: "막탄섬 리조트", note: "전용 해변이 있는 리조트 단지" },
      { name: "호핑 투어", note: "배로 섬을 돌며 스노클링" },
      { name: "보홀", note: "배로 다녀오는 초콜릿 힐의 섬" },
      { name: "산토니뇨 성당", note: "세부 시티의 오래된 성당" },
    ],
    scores: { food: 3, shopping: 2, sightseeing: 3, nature: 5, relaxation: 5, mobility: 2 },
  },
  singapore: {
    intro:
      "싱가포르는 깨끗한 거리와 촘촘한 대중교통 덕분에 처음 가는 해외여행지로도 부담이 적은 도시입니다. 마리나 베이의 건축물, 대형 정원, 다양한 민족의 음식을 모아둔 호커센터가 대표적이며, 숙박비는 동남아 다른 도시보다 높은 편입니다.",
    recommendedNights: 3,
    minNights: 3,
    flightTime: estimate("약 6시간 40분", SIN, "KAYAK 직항 평균 6시간 44분"),
    costs: {
      flight: estimate({ min: 400_000, max: 630_000 }, SIN, "KAYAK '일반적인 금액' 398,289~627,177원 반올림. 12~1월 성수기는 더 비쌈"),
      stay: estimate({ min: 80_000, max: 110_000 }, hotelsCombined("싱가포르", "Singapore"), `3성급 $123 ~ 4성급 $161의 절반. ${FX_ECB}`),
      food: estimate({ min: 55_000, max: 85_000 }, ref("Numbeo 싱가포르 생활비", "https://www.numbeo.com/cost-of-living/in/Singapore?displayCurrency=SGD"), `${WEST_FOOD}. ${FX_ECB}`),
      local: estimate(
        { min: 10_000, max: 55_000 },
        ref("Numbeo 싱가포르 교통비 · 가든스 바이 더 베이 공식 요금", "https://www.gardensbythebay.com.sg/en/things-to-do/attractions/cloud-forest.html"),
        `대중교통 4회 ~ 여기에 플라워돔·클라우드 포레스트 입장(S$46). ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [30.6, 24.3, 221.6], [31.5, 24.6, 105.1], [32.2, 24.9, 151.7], [32.4, 25.3, 164.3],
        [32.3, 25.7, 164.3], [31.9, 25.7, 135.3], [31.4, 25.4, 146.6], [31.4, 25.3, 146.9],
        [31.6, 25.2, 124.9], [31.8, 25.0, 168.3], [31.2, 24.6, 252.3], [30.5, 24.3, 331.9],
      ],
      ref("싱가포르 기상청(MSS) 평년값 1991~2020 · 창이 관측소", "https://www.weather.gov.sg/climate-climate-of-singapore/"),
    ),
    bestMonths: [2, 3, 4, 7, 8],
    seasonNote: "연중 덥고 습하며, 11~1월은 비가 더 잦습니다. 계절 차이가 작아 언제 가도 무난한 편입니다.",
    transport: verified(
      [
        { route: "창이공항 → 마리나베이", mode: "MRT", time: "약 50분" },
        { route: "창이공항 → 시내", mode: "택시", time: "약 20~30분" },
      ],
      ref("싱가포르 육상교통청(LTA) 보도자료 · 창이공항 공식 안내", "https://www.lta.gov.sg/content/ltagov/en/newsroom/2025/7/news-releases/TELe_and_CRL_changi_airport_to_city_centre.html"),
    ),
    foods: [
      { name: "칠리크랩", note: "매콤달콤한 소스의 게 요리" },
      { name: "치킨라이스", note: "닭 육수로 지은 밥과 삶은 닭" },
      { name: "락사", note: "코코넛 커리 국물의 국수" },
    ],
    highlights: [
      { name: "마리나 베이 샌즈", note: "스카이라인을 대표하는 건물" },
      { name: "가든스 바이 더 베이", note: "슈퍼트리와 대형 온실 정원" },
      { name: "센토사섬", note: "해변과 테마파크가 모인 섬" },
      { name: "차이나타운·리틀인디아", note: "민족별 거리와 음식" },
    ],
    scores: { food: 5, shopping: 5, sightseeing: 4, nature: 3, relaxation: 3, mobility: 5 },
  },
  guam: {
    intro:
      "괌은 공항에서 호텔까지 가깝고 투몬 해변을 따라 리조트와 면세 쇼핑몰이 모여 있어 이동이 적은 휴양지입니다. 아이와 함께하는 가족 여행지로 많이 찾으며, 이동은 렌터카나 셔틀버스를 주로 이용합니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 4시간 20분", GUM, "KAYAK 직항 평균"),
    costs: {
      flight: estimate({ min: 260_000, max: 500_000 }, GUM, "KAYAK '일반적인 금액' 261,854~495,528원 반올림"),
      stay: estimate({ min: 80_000, max: 130_000 }, hotelsCombined("괌", "Guam"), `3성급 $121 ~ 4성급 $188의 절반. ${FX_ECB}`),
      food: estimate(
        { min: 110_000, max: 115_000 },
        ref("Numbeo 괌 생활비 (표본 적음)", "https://www.numbeo.com/cost-of-living/country_result.jsp?country=Guam&displayCurrency=USD"),
        `${WEST_FOOD}. ${FX_ECB}`,
      ),
      local: estimate(
        { min: 25_000, max: 45_000 },
        ref("괌 레드 셔틀 공식 1일권 · Blake's Car Rental 공식 요금 · 사랑의 절벽 입장료", "https://guamredshuttle.com/products/0f8da12d-37de-5951-9a85-bdfa15e981a0?lng=en-US"),
        `레드 셔틀 1일권 $15+사랑의 절벽 $3 ~ 컴팩트 렌터카 1일 $48과 연료비를 2인이 나눔+입장료(보험 제외). ${FX_KB}`,
      ),
    },
    weather: normals(
      [
        [29.9, 24.1, 135.6], [30.0, 23.9, 105.4], [30.5, 24.2, 70.4], [31.2, 24.9, 88.9],
        [31.4, 25.4, 113.0], [31.5, 25.6, 165.4], [31.1, 25.1, 311.2], [30.7, 24.7, 448.6],
        [30.7, 24.6, 385.3], [30.8, 24.9, 323.3], [30.9, 25.2, 210.6], [30.4, 24.9, 134.6],
      ],
      ref("미국 해양대기청(NOAA NCEI) 기후평년값 1991~2020 · 괌 국제공항 (°F·inch를 °C·mm로 환산)", "https://www.ncei.noaa.gov/data/normals-monthly/1991-2020/access/GQW00041415.csv"),
    ),
    bestMonths: [12, 1, 2, 3, 4],
    seasonNote: "7~11월은 우기로 소나기가 잦고 태풍 영향이 있을 수 있습니다. 12~6월이 건기입니다.",
    transport: estimate(
      [
        { route: "괌 국제공항 → 투몬", mode: "택시", time: "약 5~20분" },
        { route: "괌 국제공항 → 투몬", mode: "셔틀버스", time: "약 15분" },
      ],
      ref("Rome2Rio 괌공항→투몬 경로", "https://www.rome2rio.com/s/Guam-Airport-GUM/Tumon"),
      "공항 공식 안내를 찾지 못해 경로 검색 서비스 기준. 택시는 교통 상황에 따라 다름",
    ),
    foods: [
      { name: "차모로 바비큐", note: "괌 원주민식 양념 바비큐" },
      { name: "레드라이스", note: "아초테 씨앗으로 붉게 지은 밥" },
      { name: "켈라구엔", note: "레몬과 코코넛을 넣은 닭고기 요리" },
    ],
    highlights: [
      { name: "투몬 비치", note: "호텔 앞에 펼쳐진 얕은 바다" },
      { name: "사랑의 절벽", note: "투몬만이 내려다보이는 전망대" },
      { name: "투몬 쇼핑 거리", note: "면세점과 쇼핑몰" },
      { name: "남부 해안 드라이브", note: "마을과 전망대를 잇는 해안 도로" },
    ],
    scores: { food: 3, shopping: 4, sightseeing: 2, nature: 4, relaxation: 5, mobility: 2 },
  },
  bali: {
    intro:
      "발리는 우붓의 계단식 논과 사원, 남부의 서핑 해변과 리조트가 한 섬에 있는 인도네시아의 휴양지입니다. 지역 간 이동에 시간이 걸려 숙소를 두 곳으로 나눠 머무는 일정이 많고, 비행시간이 길어 4박 이상을 권합니다.",
    recommendedNights: 4,
    minNights: 4,
    flightTime: estimate("약 7시간 20분", DPS, "KAYAK 직항 평균 7시간 17분"),
    costs: {
      flight: estimate({ min: 560_000, max: 830_000 }, DPS, "KAYAK '일반적인 금액' 559,842~828,126원 반올림"),
      stay: estimate({ min: 40_000, max: 60_000 }, hotelsCombined("발리", "Bali"), `3성급 $56 ~ 4성급 $94의 절반. ${FX_ECB}`),
      food: estimate({ min: 10_000, max: 25_000 }, ref("Numbeo 덴파사르 생활비", "https://www.numbeo.com/cost-of-living/in/Denpasar?displayCurrency=IDR"), `${WEST_FOOD}. ${FX_ECB}`),
      local: estimate(
        { min: 25_000, max: 40_000 },
        ref("Bali Touristic·Ohana Agency 기사 포함 차량 대절 요금 · 울루와뚜 사원 입장료", "https://www.balitouristic.com/bali-rent-a-car-with-driver/"),
        `기사 포함 차량 10시간 IDR 550,000 ~ 전용 기사 하루 $55를 2인이 나눔 + 울루와뚜 입장 IDR 60,000. ${FX_KB}`,
      ),
    },
    // 1991~2020 공식 평년값(최고·최저·강수)이 없어 WMO에 제출된 1961~1990 평년값을 쓴다
    weather: normals(
      [
        [33.0, 24.1, 345], [33.4, 24.2, 274], [33.6, 24.0, 234], [34.4, 24.8, 88],
        [33.1, 24.1, 93], [31.4, 23.5, 53], [30.4, 23.0, 55], [29.6, 22.5, 25],
        [31.4, 22.9, 47], [33.6, 23.7, 63], [32.7, 23.5, 179], [33.0, 23.5, 276],
      ],
      ref("세계기상기구(WMO) 세계날씨정보 · 인도네시아 기상청(BMKG) 덴파사르 평년값 1961~1990", "https://worldweather.wmo.int/en/city.html?cityId=649"),
      "verified",
      "1961~1990",
    ),
    bestMonths: [5, 6, 7, 8, 9],
    seasonNote: "11~3월은 우기로 소나기가 잦고, 4~10월 건기가 여행하기 좋습니다. 7~8월은 성수기입니다.",
    transport: estimate(
      [
        { route: "응우라라이공항 → 꾸따·르기안", mode: "택시·차량", time: "약 15~20분" },
        { route: "응우라라이공항 → 스미냑", mode: "택시·차량", time: "약 30분" },
        { route: "응우라라이공항 → 우붓", mode: "택시·차량", time: "약 60~90분" },
      ],
      ref("Airport Transfer Portal · 발리 공항 이동 가이드", "https://www.airporttransferportal.com/airport-guides/dps"),
      "공항 공식 안내를 찾지 못해 이동 가이드 기준",
    ),
    foods: [
      { name: "나시고렝", note: "인도네시아식 볶음밥" },
      { name: "바비굴링", note: "향신료를 채워 구운 돼지 통구이" },
      { name: "사테", note: "땅콩 소스를 곁들인 꼬치구이" },
    ],
    highlights: [
      { name: "우붓 계단식 논", note: "뜨갈랄랑 일대의 논 풍경" },
      { name: "울루와뚜 사원", note: "절벽 위 사원과 석양" },
      { name: "스미냑·짱구 해변", note: "비치 클럽과 서핑 해변" },
      { name: "따나롯 사원", note: "바다 위 바위에 지은 사원" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 4, nature: 5, relaxation: 5, mobility: 2 },
  },
  paris: {
    intro:
      "파리는 루브르·오르세 같은 미술관, 센강을 따라 이어진 거리, 카페와 빵집이 도시 전체에 퍼져 있어 걷는 것만으로 여행이 되는 곳입니다. 비행시간이 길어 최소 5박 이상이 일반적이며, 베르사유나 근교 소도시를 함께 묶기도 합니다.",
    recommendedNights: 6,
    minNights: 5,
    flightTime: estimate("약 14시간 30분", CDG, "KAYAK 직항 평균 14시간 33분 (러시아 영공 우회 항로)"),
    costs: {
      flight: estimate({ min: 890_000, max: 1_380_000 }, CDG, "KAYAK '일반적인 금액' 890,074~1,382,381원 반올림. 9월이 가장 비쌈"),
      stay: estimate(
        { min: 150_000, max: 250_000 },
        hotelsCombined("파리", "Paris"),
        `3성급 $229 ~ 4성급 $371의 절반. 같은 사이트 한국어판은 4성급 1박 약 24만원으로 더 낮게 표시. ${FX_ECB}`,
      ),
      food: estimate({ min: 85_000, max: 110_000 }, ref("Numbeo 파리 생활비", "https://www.numbeo.com/cost-of-living/in/Paris?displayCurrency=EUR"), `${WEST_FOOD}. ${FX_ECB}`),
      local: estimate(
        { min: 15_000, max: 65_000 },
        ref("Numbeo 파리 교통비 · 루브르 박물관 공식 요금", "https://www.louvre.fr/en/visit/hours-admission"),
        `대중교통 4회 ~ 여기에 루브르 입장(비EEA €32). ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [7.6, 3.2, 47.6], [8.8, 3.3, 41.8], [12.8, 5.6, 45.2], [16.6, 7.9, 45.8],
        [20.2, 11.1, 69.0], [23.4, 14.2, 51.3], [25.7, 16.2, 59.4], [25.6, 16.0, 58.0],
        [21.5, 13.0, 44.7], [16.5, 9.9, 55.2], [11.1, 6.2, 54.3], [8.0, 3.8, 62.0],
      ],
      ref("프랑스 기상청(Météo-France) 평년값 1991~2020 · 파리-몽수리 관측소", "https://donneespubliques.meteofrance.fr/FichesClim/FICHECLIM_75114001.pdf"),
    ),
    bestMonths: [5, 6, 9, 10],
    seasonNote: "7~8월은 성수기로 붐비고 더울 수 있습니다. 11~2월은 해가 짧고 흐린 날이 많습니다.",
    transport: verified(
      [
        { route: "샤를드골공항 → 파리 시내", mode: "RER B선", time: "약 35분" },
        { route: "샤를드골공항 → 생드니 플레옐", mode: "급행버스 9517", time: "약 30분" },
        { route: "샤를드골공항 → 포르트 드 라 샤펠", mode: "버스 350번", time: "약 1시간~1시간 20분" },
      ],
      ref("Transilien(SNCF) 파리 공항 교통 안내", "https://www.transilien.com/en/page-deplacements/paris-airports"),
      "루아시버스는 2026-03-01 운행 종료",
    ),
    foods: [
      { name: "크루아상·바게트", note: "동네 빵집의 아침" },
      { name: "스테이크 프리트", note: "감자튀김을 곁들인 비스트로 스테이크" },
      { name: "마카롱", note: "파티스리의 대표 디저트" },
    ],
    highlights: [
      { name: "에펠탑", note: "파리를 상징하는 철탑" },
      { name: "루브르 박물관", note: "세계 최대 규모의 미술관" },
      { name: "몽마르트르", note: "언덕 위 성당과 예술가 거리" },
      { name: "베르사유 궁전", note: "기차로 다녀오는 근교 궁전" },
    ],
    scores: { food: 5, shopping: 5, sightseeing: 5, nature: 2, relaxation: 3, mobility: 4 },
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
  return costsReady && d.weather !== undefined && d.weather.status !== "sample";
}

/** sitemap·RSS에 내보내는 여행지. 색인 대상(isIndexable)만 포함한다. */
export function getIndexableDestinations(): Destination[] {
  return destinationSummaries
    .map((s) => ({ ...s, ...destinationDetails[s.slug] }))
    .filter(isIndexable);
}

/** 출처 조사일(retrievedAt) 중 가장 최근 날짜. 출처가 하나도 없으면 undefined. */
export function getLastUpdated(d: DestinationDetail): string | undefined {
  const sourced: Sourced<unknown>[] = [d.flightTime, d.transport, ...Object.values(d.costs)];
  if (d.weather) sourced.push(d.weather);
  const dates = sourced.flatMap((s) => (s.source ? [s.source.retrievedAt] : []));
  return dates.length ? dates.sort().at(-1) : undefined;
}
