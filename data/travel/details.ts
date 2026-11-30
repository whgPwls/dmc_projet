import type { Range, Source, Sourced } from "@/lib/types/common";
import type { ScoreAxis } from "../score-criteria";
import { destinationSummaries, type DestinationSummary } from "./destinations";
import type { DestinationImageKey } from "./images";
import { destinationGuides } from "./guides";

/**
 * 여행지 상세 데이터 (/travel/[slug]).
 * 날씨는 각국 기상청 평년값, 비용·비행시간·교통은 2026-11-02 조사값이며 항목마다 출처를 붙인다.
 * 출처를 찾지 못한 항목만 샘플로 남겨 두고, 찾으면 status를 "estimate" | "verified"로 바꾸고 source를 채운다.
 * 비용과 날씨가 모두 샘플이 아니고 직접 쓴 가이드(data/travel/guides.ts)가 있으면 해당 페이지가 검색엔진 색인·sitemap 대상이 된다 (isIndexable).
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
  /**
   * 도시 이름과 다른 공항으로 도착할 때 그 공항 이름 (예: 인터라켄 → "취리히 공항").
   * 이때 flightTime은 이 공항까지의 시간이며, 화면에 "○○ 공항까지"로 표시된다. 공항 교통(transport)의 출발지와 같게 쓴다.
   */
  arrivalAirport?: string;
  /**
   * 인천 출발 직항이 없을 때 대표 경유지 (예: "두바이"). 있으면 flightTime은 1회 경유를 포함한 총 소요시간이며
   * 화면에 "직항" 대신 "○○ 경유"로 표시된다 (flightBasis).
   */
  flightVia?: string;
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

const NGO = kayak("인천→나고야(주부)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Nagoya-Chubu-Centrair-Intl-NGO");

const LHR = kayak("인천→런던(히드로)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/London-Heathrow-LHR");
const FCO = kayak("인천→로마(피우미치노)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Rome-Fiumicino-FCO");
const BCN = kayak("인천→바르셀로나", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Barcelona-El-Prat-BCN");
/** 영국 파운드 환율 (유럽중앙은행 기준환율 교차 계산, 2026-10-30) */
const FX_GBP = "1GBP≈1,789.11원 (유럽중앙은행 기준환율 교차 계산, 2026-10-30)";
const wmoNormals = (agency: string, station: string, path: string) =>
  ref(`${agency} WMO 기후평년값 1991~2020 · ${station} (NOAA NCEI 보관)`, `https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/${path}`);

const HNL = kayak("인천→호놀룰루", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Honolulu-HNL");
const SYD = kayak("인천→시드니", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Sydney-Kingsford-Smith-SYD");
const JFK = kayak("인천→뉴욕(JFK)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/New-York-John-F-Kennedy-Intl-JFK");
/** 호주 달러 환율 (유럽중앙은행 기준환율, 2026-10-30) */
const FX_AUD = "1AUD=937.98원 (유럽중앙은행 기준환율, 2026-10-30)";
const noaaNormals = (station: string, id: string) =>
  ref(`미국 해양대기청(NOAA NCEI) 기후평년값 1991~2020 · ${station} (°F·inch를 °C·mm로 환산)`, `https://www.ncei.noaa.gov/data/normals-monthly/1991-2020/access/${id}.csv`);

const HAN = kayak("인천→하노이", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Hanoi-Noi-Bai-Intl-HAN");
const SGN = kayak("인천→호치민", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Ho-Chi-Minh-City-Tan-Son-Nhat-SGN");
const PVG = kayak("인천→상하이(푸둥)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Shanghai-Pu-Dong-PVG");
const KUL = kayak("인천→쿠알라룸푸르", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Kuala-Lumpur-Intl-KUL");
/** 말레이시아 링깃 환율 */
const FX_MYR = "1USD=1,341.65원·1MYR=329.48원 (x-rates.com, 2026-11-02)";

const BJS = kayak("인천→베이징", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Beijing-BJS");
const MFM = kayak("인천→마카오", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Macau-Macau-Intl-MFM");
const LAX = kayak("인천→로스앤젤레스", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Los-Angeles-Intl-LAX");
const PRG = kayak("인천→프라하", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Prague-Vaclav-Havel-PRG");
const VIE = kayak("인천→빈", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Vienna-Schwechat-VIE");
const SPN = kayak("인천→사이판", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Saipan-SPN");
/** 마카오 파타카·체코 코루나 환율 */
const FX_MOP = "1MOP=164.95원 (ExchangeRate-API, 2026-11-02)";
const FX_CZK = "1CZK≈61.26원 (유럽중앙은행 기준환율 교차 계산, 2026-10-30)";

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

/** 2026-11-09 조사분 (중동·기타 권역) */
const ref1109 = (name: string, url: string): Source => ({ name, url, retrievedAt: "2026-11-09" });
const kayak1109 = (label: string, url: string) => ref1109(`KAYAK ${label} 노선 페이지`, url);
const wmo1109 = (station: string, path: string) =>
  ref1109(`WMO 기후평년값 1991~2020 · ${station} (NOAA NCEI 보관)`, `https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/${path}`);
const DXB = kayak1109("인천→두바이", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Dubai-DXB");
const IST = kayak1109("인천→이스탄불", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Istanbul-IST");
const UBN = ref1109("KAYAK 인천→몽골 항공권 페이지", "https://www.kayak.co.kr/항공권/서울-인천국제공항-ICN/몽골-MN0");
const FX_AED = "1AED=367.15원 (x-rates.com, 2026-11-09)";
const FX_TRY = "1TRY=27.12원 (ExchangeRate-API, 2026-11-09)";
const FX_MNT = "1USD=1,361.40원 (ExchangeRate-API, 2026-11-09) · ₮ 금액은 Numbeo 원화 표시 기준(₮1≈0.375원)";
const PQC = kayak1109("인천→푸꾸옥", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Phu-Quoc-PQC");
const CNX = kayak1109("인천→치앙마이", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Chiang-Mai-CNX");
const HKT = kayak1109("인천→푸껫", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Phuket-HKT");
const BKI = kayak1109("인천→코타키나발루", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Kota-Kinabalu-BKI");
const KLO = kayak1109("인천→칼리보(보라카이)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Kalibo-KLO");
/** 동남아 2차 조사분 환율 */
const FX_SEA_1109 = "1USD=1,361.40원·1THB=40.56원·1MYR=335.29원·1PHP≈21.57원·1,000동≈53.1원 (ExchangeRate-API, 2026-11-09)";
const YVR = kayak1109("인천→밴쿠버", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Vancouver-YVR");
const SFO = kayak1109("인천→샌프란시스코", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/San-Francisco-Intl-SFO");
const LAS = kayak1109("인천→라스베이거스", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Las-Vegas-Harry-Reid-Intl-LAS");
const MEL = kayak1109("인천→멜버른", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Melbourne-MEL");
const noaa1109 = (station: string, id: string) =>
  ref1109(`미국 해양대기청(NOAA NCEI) 기후평년값 1991~2020 · ${station} (°F·inch를 °C·mm로 환산)`, `https://www.ncei.noaa.gov/data/normals-monthly/1991-2020/access/${id}.csv`);
/** 미주·대양주 2차 조사분 환율 */
const FX_AM_1109 = "1USD=1,361.40원·1CAD=964.71원 (ExchangeRate-API, 2026-11-09) · 1AUD=930.01원 (x-rates.com, 2026-11-09)";
const OIT = kayak1109("인천→오이타", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Oita-OIT");
const MYJ = kayak1109("인천→마쓰야마", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Matsuyama-MYJ");
const UKB = kayak1109("인천→고베", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Kobe-UKB");
const KHH = kayak1109("인천→가오슝", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Kaohsiung-KHH");
const DYG = kayak1109("인천→장자제", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Zhangjiajie-DYG");
/** 일본·중화권 2차 조사분 환율 */
const FX_EA_1109 = "100엔=851.72원·1TWD=40.96원·1CNY=201.56원 (x-rates.com, 2026-11-09) · 1USD=1,361.40원 (ExchangeRate-API, 2026-11-09)";
const ZRH = kayak1109("인천→취리히", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Zurich-ZRH");
const BUD = kayak1109("인천→부다페스트", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Budapest-Liszt-Ferenc-Intl-BUD");
const LIS = kayak1109("인천→리스본", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Lisbon-Humberto-Delgado-LIS");
const MAD = kayak1109("인천→마드리드", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Madrid-Barajas-MAD");
/** 유럽 2차 조사분 환율 */
const FX_EU_1109 = "1EUR=1,517.02원 (유럽중앙은행 기준환율, 2026-11-06) · 1CHF=1,644.48원·1HUF=4.15원 (x-rates.com, 2026-11-09) · 1USD=1,361.40원 (ExchangeRate-API, 2026-11-09)";

/** 2026-11-16 조사분 (중동·기타 권역 추가) */
const ref1116 = (name: string, url: string): Source => ({ name, url, retrievedAt: "2026-11-16" });
const FX_MALDIVES = "1USD=1,362원 (FRED DEXKOUS, 2026-11-06 1,361.89원), 1USD=15.42MVR (몰디브 통화청 MMA 기준 중간환율, 2026-10-31) → 1MVR≈88.3원";
const FX_CAIRO = "1USD=1,336원, 1USD=53.74EGP(1EGP≈24.9원) (ExchangeRate-API open.er-api.com, 2026-11-16 00:02 UTC 기준)";
const FX_ABUDHABI = "1AED=363.69원 · 1USD=1,335.64원 (x-rates.com, 2026-11-16)";
const FX_DOHA = "1USD=1,335.64원, 1QAR=366.96원 (x-rates.com, 2026-11-16 11:27 UTC)";

const FX_ALMATY = "1USD=1,335원, 1USD=445텡게(1텡게≈3.0원) (X-Rates, 2026-11-16)";
const FX_TASHKENT = "1USD=1,336원, 1USD=11,919숨 (ExchangeRate-API open.er-api.com, 2026-11-16)";
const FX_XIAN = "1USD=1,335.37원, 1USD=6.6684위안(1위안≈200.25원) (X-Rates, 2026-11-16)";
const FX_SANYA = "1USD=1,335원, 1CNY=200원 (X-Rates, 2026년 11월 16일)";

/** 2026-11-20 조사분 (미주·대양주 추가) */
const ref1120 = (name: string, url: string): Source => ({ name, url, retrievedAt: "2026-11-20" });
const kayak1120 = (label: string, url: string) => ref1120(`KAYAK ${label} 노선 페이지`, url);
const SEA_KAYAK = kayak1120("인천→시애틀", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Seattle-Tacoma-Intl-SEA");
const FX_SEATTLE = "1USD=1,330.97원 (ExchangeRate-API open.er-api.com, 2026-11-20)";
const YYZ = kayak1120("인천→토론토(피어슨)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Toronto-Pearson-Intl-YYZ");
/** 토론토 환율 */
const FX_TORONTO = "1USD=1,330.97원·1CAD=929.75원 (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC)";
const AKL = kayak1120("인천→오클랜드", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Auckland-AKL");
/** 뉴질랜드 달러 환율 */
const FX_AUCKLAND = "1NZD=732.43원·1USD=1,330.97원 (ExchangeRate-API open.er-api.com, 2026-11-20)";
const BNE = kayak1120("인천→브리즈번", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Brisbane-BNE");
const FX_BRISBANE = "1AUD=889.51원 (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC 기준)";
const FX_CANCUN = "1USD=1,330.97원, 1USD=19.03MXN(1페소≈69.94원) (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC 기준)";
const CUN = kayak1120("인천→칸쿤", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Cancun-CUN");
const HIROSHIMA_KAYAK = kayak1120("인천→히로시마", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Hiroshima-HIJ");
/** 히로시마 환율 */
const FX_HIROSHIMA = "100엔=832.93원·1USD=1,330.97원 (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC)";
/** 청두: KAYAK 노선 페이지는 솽류(CTU) 기준만 있음 (톈푸 TFU 노선 페이지 없음) */
const CHENGDU_KAYAK = kayak1120("인천→청두(솽류)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Chengdu-CTU");
const CHENGDU_DIRECT = ref1120(
  "FlightMapper 인천→청두(톈푸) 직항 시간표 (아시아나 OZ323·중국국제항공 CA402·쓰촨항공 3U3974)",
  "https://info.flightmapper.net/route/Asiana_Airlines_AAR_ICN_TFU",
);
const FX_CHENGDU = "1USD=1,330.97원, 1USD=6.6920위안(1위안≈198.89원) (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC 기준)";
const AMSTERDAM_KAYAK = kayak1120("인천→암스테르담(스히폴)", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Amsterdam-Schiphol-AMS");
/** 암스테르담 환율 (유로) */
const FX_AMSTERDAM = "1EUR=1,460.70원·1USD=1,330.97원 (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC)";
const FLORENCE_KAYAK = kayak1120("인천→피렌체", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Florence-Peretola-FLR");
/** 피렌체 환율 */
const FX_FLORENCE = "1EUR=1,460.70원·1USD=1,330.97원 (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC)";
const FLORENCE_WMO = ref1120(
  "이탈리아 공군 기상청 WMO 기후평년값 1991~2020 · 피렌체 페레톨라 관측소 (NOAA NCEI 보관)",
  "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-6-WMO-Normals-9120/Italy/CSV/Firenze_Peretola_16170.csv",
);
/** 아테네 (2026-11-20 조사분) */
const ATHENS_ATH = kayak1120("인천→아테네", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Athens-Eleftherios-Venizelos-ATH");
const FX_ATHENS = "1EUR=1,460.70원·1USD=1,330.97원 (ExchangeRate-API open.er-api.com, 2026-11-20 00:02 UTC 기준)";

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
        // TODO: 맥주박물관 입장료 출처 다시 확인 필요 (기존 新浪 기사 링크가 삭제됨, 2026-11-16)
        ref("Numbeo 칭다오 교통비", "https://www.numbeo.com/cost-of-living/in/Qingdao"),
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
    transport: verified(
      [{ route: "수완나품공항 → 파야타이", mode: "공항철도 ARL(시티라인)", time: "30분 이내" }],
      ref("태국 정부 공식 포털(THAILAND.GO.TH) · 공항철도 안내", "https://thailand.go.th/issue-focus-detail/001_01_107-2"),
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
    arrivalAirport: "깜라인공항",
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
        { route: "막탄세부공항 → 막탄 리조트 지역", mode: "택시·그랩", time: "약 15~20분" },
        { route: "막탄세부공항 → 세부 시티", mode: "택시·그랩", time: "약 40분" },
      ],
      ref("막탄-세부 국제공항(MCIA) 공식 안내", "https://mactancebuairport.com/"),
      "공항 공식 사이트가 점검 중이라 검색에 남은 공식 안내 문구 기준. 교통 상황에 따라 달라짐",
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
      [{ route: "괌 국제공항 → 투몬 호텔 지역(약 3km)", mode: "택시·렌터카", time: "약 10분" }],
      ref("괌정부관광청(GVB) 공식 공항 안내", "https://www.visitguam.com/planning/airport/"),
      "관광청은 '투몬 호텔까지 2마일'로 거리만 안내해 소요시간은 거리 기준 추정",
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
        { route: "응우라라이공항 → 꾸따·르기안", mode: "택시·차량", time: "약 20분" },
        { route: "응우라라이공항 → 스미냑", mode: "택시·차량", time: "약 30분" },
        { route: "응우라라이공항 → 우붓", mode: "택시·차량", time: "약 60~90분" },
      ],
      ref("인도네시아 관광부 공식 사이트(Indonesia.travel) · Airport Transfer Portal", "https://www.indonesia.travel/gb/en/destination/bali-nusa-tenggara/bali/legian"),
      "꾸따·르기안 약 20분은 관광부 공식 안내, 스미냑·우붓은 공식 안내가 없어 공항 이동 가이드 기준",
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
  kyoto: {
    intro:
      "교토는 천 년 넘게 일본의 수도였던 도시로, 기요미즈데라·후시미 이나리·금각사 같은 사찰과 신사가 도시 곳곳에 있습니다. 기온의 옛 거리와 아라시야마 대나무숲처럼 걸으며 보는 곳이 많습니다. 공항이 없어 간사이공항에서 기차로 들어가며, 오사카·나라와 함께 묶는 일정도 많습니다.",
    recommendedNights: 3,
    minNights: 2,
    arrivalAirport: "간사이공항",
    flightTime: estimate("약 1시간 50분", KIX, "공항이 없어 인천→간사이공항 기준. KAYAK 직항 평균 1시간 51분"),
    costs: {
      flight: estimate(
        { min: 200_000, max: 310_000 },
        KIX,
        "간사이공항 왕복. KAYAK '일반적인 금액' 199,318~307,626원 반올림",
      ),
      stay: estimate(
        { min: 160_000, max: 180_000 },
        tripCom("교토", "kyoto"),
        `3성급 평일 $239·주말 $267의 절반. 벚꽃·단풍철은 더 비쌈. ${FX_JP}`,
      ),
      food: estimate(
        { min: 35_000, max: 50_000 },
        numbeo("Numbeo 교토 생활비", "Kyoto"),
        `${JP_FOOD}. ${FX_JP}`,
      ),
      local: estimate(
        { min: 10_000, max: 15_000 },
        ref("교토시 교통국 시버스 운임 · 금각사 참배료", "https://www.city.kyoto.lg.jp/kotsu/page/0000240682.html"),
        `시버스 ¥230 4회 ~ 6회+금각사 ¥500. ${FX_JP}`,
      ),
    },
    weather: normals(
      [
        [9.1, 1.5, 53.3], [10.0, 1.6, 65.1], [14.1, 4.3, 106.2], [20.1, 9.2, 117.0],
        [25.1, 14.5, 151.4], [28.1, 19.2, 199.7], [32.0, 23.6, 223.6], [33.7, 24.7, 153.8],
        [29.2, 20.7, 178.5], [23.4, 14.4, 143.2], [17.3, 8.4, 73.9], [11.6, 3.5, 57.3],
      ],
      jma("교토", 61, 47759),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "4월 벚꽃과 11월 단풍 시기에는 숙박비가 오르고 붐빕니다. 분지라 여름은 무덥고 겨울은 쌀쌀합니다.",
    transport: verified(
      [
        { route: "간사이공항 → 교토역", mode: "JR 특급 하루카", time: "약 1시간 20분" },
      ],
      ref("JR서일본 하루카 시간표(2026-03 개정)", "https://www.westjr.co.jp/travel-information/en/train-usage-guide/howto/pdf/haruka_timetable.pdf"),
    ),
    foods: [
      { name: "유도후", note: "두부를 데워 먹는 교토 요리" },
      { name: "말차 디저트", note: "우지 말차로 만든 디저트" },
      { name: "오반자이", note: "교토식 가정 반찬" },
    ],
    highlights: [
      { name: "후시미 이나리 신사", note: "붉은 도리이가 이어진 산길" },
      { name: "기요미즈데라", note: "목조 무대에서 도시를 내려다보는 절" },
      { name: "금각사", note: "금박을 입힌 누각" },
      { name: "아라시야마", note: "대나무숲과 강변 풍경" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 5, nature: 4, relaxation: 3, mobility: 4 },
  },
  nagoya: {
    intro:
      "나고야는 일본 중부의 중심 도시로, 나고야성과 오스 상점가, 토요타 산업기술기념관 같은 볼거리가 있습니다. 장어덮밥 히쓰마부시, 된장 돈가스 같은 독특한 향토 음식이 유명하고, 지브리 파크와 다카야마·시라카와고 같은 근교 여행의 출발점이 됩니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 1시간 55분", NGO, "KAYAK 직항 평균 1시간 53분"),
    costs: {
      flight: estimate(
        { min: 250_000, max: 380_000 },
        NGO,
        "KAYAK '일반적인 금액' 252,309~380,937원 반올림",
      ),
      stay: estimate(
        { min: 130_000, max: 170_000 },
        tripCom("나고야", "nagoya"),
        `3성급 평일 $190·주말 $247의 절반. ${FX_JP}`,
      ),
      food: estimate(
        { min: 30_000, max: 50_000 },
        numbeo("Numbeo 나고야 생활비", "Nagoya"),
        `${JP_FOOD}. ${FX_JP}`,
      ),
      local: estimate(
        { min: 5_000, max: 20_000 },
        ref("나고야시 교통국 지하철 운임 · 나고야성 관람료", "https://www.nagoyajo.city.nagoya.jp/info/fee/"),
        `지하철 ¥210 4회 ~ 6회+나고야성 ¥1,000(2026-10 개정). ${FX_JP}`,
      ),
    },
    weather: normals(
      [
        [9.3, 1.1, 50.8], [10.5, 1.4, 64.7], [14.5, 4.6, 116.2], [20.1, 9.7, 127.5],
        [24.6, 14.9, 150.3], [27.6, 19.4, 186.5], [31.4, 23.5, 211.4], [33.2, 24.7, 139.5],
        [29.1, 21.0, 231.6], [23.3, 14.8, 164.7], [17.3, 8.6, 79.1], [11.7, 3.4, 56.6],
      ],
      jma("나고야", 51, 47636),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "6~7월은 장마, 8월은 무덥고 습합니다. 겨울은 맑은 날이 많지만 바람이 찹니다.",
    transport: verified(
      [
        { route: "주부국제공항 → 나고야역", mode: "메이테츠 뮤스카이", time: "최단 28분" },
      ],
      ref("메이테츠 중부국제공항역 안내", "https://www.meitetsu.co.jp/exp-nagoya/eng/1270186_8916.html"),
    ),
    foods: [
      { name: "히쓰마부시", note: "장어를 세 가지 방법으로 먹는 덮밥" },
      { name: "미소카츠", note: "된장 소스를 끼얹은 돈가스" },
      { name: "데바사키", note: "달짝지근한 닭날개 튀김" },
    ],
    highlights: [
      { name: "나고야성", note: "금색 범고래 장식이 있는 성" },
      { name: "오스 상점가", note: "먹거리와 잡화 상점이 모인 골목" },
      { name: "지브리 파크", note: "지브리 작품 세계를 재현한 공원 (예약제)" },
      { name: "토요타 산업기술기념관", note: "자동차·직기 산업 박물관" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 3, nature: 3, relaxation: 2, mobility: 4 },
  },
  london: {
    intro:
      "런던은 대영박물관·내셔널 갤러리 같은 대형 박물관 상당수를 무료로 볼 수 있는 도시입니다. 웨스트엔드 뮤지컬, 넓은 공원, 시장 구경이 대표적이고 지하철과 버스가 촘촘합니다. 옥스퍼드·바스 같은 근교 도시는 기차로 당일 다녀올 수 있습니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 14시간 45분", LHR, "KAYAK 직항 평균 14시간 46분"),
    costs: {
      flight: estimate(
        { min: 950_000, max: 1_350_000 },
        LHR,
        "KAYAK '일반적인 금액' 954,996~1,353,547원 반올림",
      ),
      stay: estimate(
        { min: 187_000, max: 191_000 },
        ref("HotelsCombined 런던 연평균 호텔 요금", "https://www.hotelscombined.co.uk/Place/London.htm"),
        `3성급 £209·4성급 £214의 절반 (두 등급 평균이 거의 같음, 천원 단위 반올림). ${FX_GBP}`,
      ),
      food: estimate(
        { min: 115_000, max: 150_000 },
        ref("Numbeo 런던 생활비", "https://www.numbeo.com/cost-of-living/in/London?displayCurrency=GBP"),
        `${WEST_FOOD}. ${FX_GBP}`,
      ),
      local: estimate(
        { min: 20_000, max: 90_000 },
        ref("Numbeo 런던 교통비 · 런던탑 공식 요금(Historic Royal Palaces)", "https://www.hrp.org.uk/tower-of-london/visit/tickets-and-prices/"),
        `대중교통 4회(£3) ~ 여기에 런던탑 성인 £38. 대영박물관 등 무료 박물관만 다니면 최소값에 가까움. ${FX_GBP}`,
      ),
    },
    weather: normals(
      [
        [8.4, 2.7, 58.8], [9.0, 2.6, 45.0], [11.7, 4.1, 38.8], [15.0, 6.0, 42.3],
        [18.4, 9.1, 45.9], [21.6, 12.0, 47.2], [23.9, 14.2, 45.8], [23.4, 14.1, 52.8],
        [20.2, 11.6, 49.6], [15.8, 8.8, 65.1], [11.5, 5.3, 66.6], [8.8, 3.1, 57.0],
      ],
      wmoNormals("영국 기상청(Met Office)", "히드로 관측소", "Region-6-WMO-Normals-9120/UnitedKingdom/CSV/Heathrow_03772.csv"),
    ),
    bestMonths: [5, 6, 7, 8, 9],
    seasonNote: "비가 자주 오지만 양은 많지 않습니다. 11~2월은 해가 짧고 흐린 날이 많으며, 여름은 선선합니다.",
    transport: verified(
      [
        { route: "히드로 공항 → 패딩턴역", mode: "히드로 익스프레스", time: "약 15분" },
        { route: "히드로 공항 → 패딩턴역", mode: "엘리자베스 라인", time: "약 28분" },
      ],
      ref("런던교통공사(TfL) · 히드로 익스프레스 공식 안내", "https://tfl.gov.uk/modes/elizabeth-line/getting-to-and-from-heathrow-on-the-elizabeth-line"),
    ),
    foods: [
      { name: "피시 앤 칩스", note: "흰살생선 튀김과 감자튀김" },
      { name: "잉글리시 브렉퍼스트", note: "달걀·소시지·베이크드 빈스로 차린 아침" },
      { name: "애프터눈 티", note: "스콘과 디저트를 곁들인 홍차" },
    ],
    highlights: [
      { name: "대영박물관", note: "무료로 관람하는 세계적 박물관" },
      { name: "타워 브리지·런던탑", note: "템스강의 상징 다리와 옛 요새" },
      { name: "웨스트민스터", note: "국회의사당과 빅벤" },
      { name: "웨스트엔드", note: "뮤지컬 극장가" },
    ],
    scores: { food: 3, shopping: 5, sightseeing: 5, nature: 3, relaxation: 2, mobility: 5 },
  },
  rome: {
    intro:
      "로마는 콜로세움과 포로 로마노, 판테온 같은 고대 유적이 도심 곳곳에 남아 있는 도시입니다. 도시 안의 나라 바티칸에서는 성 베드로 대성당과 바티칸 박물관을 볼 수 있습니다. 주요 명소가 가까워 걸어 다니기 좋고, 파스타·젤라토 같은 먹거리도 큰 즐거움입니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 13시간 40분", FCO, "KAYAK 직항 평균"),
    costs: {
      flight: estimate(
        { min: 880_000, max: 1_380_000 },
        FCO,
        "KAYAK '일반적인 금액' 884,272~1,377,181원 반올림",
      ),
      stay: estimate(
        { min: 80_000, max: 90_000 },
        ref("HotelsCombined 로마 연평균 호텔 요금", "https://www.hotelscombined.co.uk/Place/Rome.htm"),
        `3성급 £85·4성급 £100의 절반. 성수기·도심 호텔은 더 비쌀 수 있음. ${FX_GBP}`,
      ),
      food: estimate(
        { min: 75_000, max: 95_000 },
        ref("Numbeo 로마 생활비", "https://www.numbeo.com/cost-of-living/in/Rome?displayCurrency=EUR"),
        `${WEST_FOOD}. ${FX_ECB}`,
      ),
      local: estimate(
        { min: 10_000, max: 35_000 },
        ref("Numbeo 로마 교통비 · 콜로세움 고고학 공원 공식 요금", "https://colosseo.it/en/tickets/colosseum-roman-forum-palatine/"),
        `대중교통 4회(€1.50) ~ 여기에 콜로세움·포로 로마노 통합권 €18 (온라인 예약 수수료 별도). ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [13.2, 3.4, 53.8], [13.9, 3.7, 57.9], [16.1, 5.7, 51.5], [18.9, 8.2, 46.7],
        [23.0, 11.8, 37.1], [27.1, 15.9, 18.7], [29.6, 18.4, 12.3], [30.0, 18.9, 23.3],
        [26.4, 16.0, 59.8], [22.4, 12.3, 90.0], [17.8, 8.5, 98.9], [14.1, 4.9, 72.6],
      ],
      wmoNormals("이탈리아 공군 기상청", "피우미치노 관측소", "Region-6-WMO-Normals-9120/Italy/CSV/Roma_Fiumicino_16242.csv"),
    ),
    bestMonths: [4, 5, 6, 9, 10],
    seasonNote: "7~8월은 매우 덥고 관광객이 많습니다. 10~12월은 비가 많은 편이고, 겨울은 온화합니다.",
    transport: verified(
      [
        { route: "피우미치노 공항 → 로마 테르미니역", mode: "레오나르도 익스프레스", time: "약 32분" },
      ],
      ref("트렌이탈리아 레오나르도 익스프레스 공식 안내", "https://www.trenitalia.com/it/regionale/collegamenti-regionale/leonardo-express.html"),
    ),
    foods: [
      { name: "카르보나라", note: "달걀노른자·치즈·관찰레로 만든 로마식 파스타" },
      { name: "카초 에 페페", note: "치즈와 후추만으로 맛을 낸 파스타" },
      { name: "젤라토", note: "쫀득한 이탈리아식 아이스크림" },
    ],
    highlights: [
      { name: "콜로세움", note: "고대 로마의 원형 경기장" },
      { name: "바티칸 박물관", note: "시스티나 성당 천장화를 볼 수 있는 박물관" },
      { name: "트레비 분수", note: "동전을 던지는 바로크 분수" },
      { name: "판테온", note: "2천 년 가까이 된 원형 신전" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 5, nature: 2, relaxation: 2, mobility: 3 },
  },
  barcelona: {
    intro:
      "바르셀로나는 사그라다 파밀리아·구엘 공원·카사 바트요 같은 가우디 건축물로 유명한 도시입니다. 고딕 지구의 골목과 보케리아 시장, 바르셀로네타 해변이 가까이 있어 관광과 휴식을 함께 즐기기 좋습니다. 늦은 저녁 식사와 타파스 문화도 특징입니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 14시간 55분", BCN, "KAYAK 직항 평균"),
    costs: {
      flight: estimate(
        { min: 780_000, max: 1_350_000 },
        BCN,
        "KAYAK '일반적인 금액' 775,804~1,349,602원 반올림",
      ),
      stay: estimate(
        { min: 140_000, max: 180_000 },
        ref("HotelsCombined 바르셀로나 연평균 호텔 요금", "https://www.hotelscombined.co.uk/Place/Barcelona.htm"),
        `3성급 £153·4성급 £201의 절반. ${FX_GBP}`,
      ),
      food: estimate(
        { min: 75_000, max: 95_000 },
        ref("Numbeo 바르셀로나 생활비", "https://www.numbeo.com/cost-of-living/in/Barcelona?displayCurrency=EUR"),
        `${WEST_FOOD}. ${FX_ECB}`,
      ),
      local: estimate(
        { min: 15_000, max: 55_000 },
        ref("Numbeo 바르셀로나 교통비 · 사그라다 파밀리아 공식 요금", "https://sagradafamilia.org/en/prices"),
        `대중교통 4회(€2.90) ~ 여기에 사그라다 파밀리아 기본 입장 €26. ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [14.2, 6.2, 42.6], [14.7, 6.6, 32.8], [16.8, 8.8, 41.7], [18.9, 11.1, 47.3],
        [22.2, 14.7, 41.9], [26.2, 18.8, 27.0], [29.0, 21.7, 27.2], [29.7, 22.1, 51.2],
        [26.7, 18.8, 86.1], [22.7, 15.0, 83.5], [17.9, 9.9, 47.5], [14.7, 6.9, 37.7],
      ],
      wmoNormals("스페인 기상청(AEMET)", "바르셀로나 공항 관측소", "Region-6-WMO-Normals-9120/Spain/CSV/BARCELONAAEROPUERTO_08181.csv"),
    ),
    bestMonths: [5, 6, 9, 10],
    seasonNote: "7~8월은 덥고 붐빕니다. 9~11월에 비가 비교적 많고, 겨울은 온화하지만 바다 수영은 어렵습니다.",
    transport: verified(
      [
        { route: "엘프라트 공항(T1·T2) → 카탈루냐 광장", mode: "에어로버스(공항버스)", time: "약 35분" },
      ],
      ref("에어로버스 바르셀로나 공식 안내", "https://aerobusbarcelona.es/en/guia-de-viaje/aerobus-journey/"),
    ),
    foods: [
      { name: "파에야", note: "해산물이나 고기를 넣은 스페인식 쌀 요리" },
      { name: "타파스", note: "여러 접시를 나눠 먹는 작은 요리" },
      { name: "하몽", note: "숙성시킨 스페인식 생햄" },
    ],
    highlights: [
      { name: "사그라다 파밀리아", note: "백 년 넘게 짓고 있는 가우디의 성당" },
      { name: "구엘 공원", note: "타일 모자이크로 꾸민 언덕 공원" },
      { name: "고딕 지구", note: "중세 골목과 대성당" },
      { name: "바르셀로네타 해변", note: "도심에서 걸어가는 해변" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 5, nature: 3, relaxation: 4, mobility: 4 },
  },
  honolulu: {
    intro:
      "호놀룰루는 하와이 오아후섬의 중심 도시로, 와이키키 해변을 따라 호텔과 쇼핑가가 이어집니다. 다이아몬드 헤드 하이킹, 하나우마 베이 스노클링, 노스쇼어 드라이브처럼 자연을 즐기는 일정이 많고, 1년 내내 따뜻해 계절을 덜 탑니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 7시간 55분", HNL, "KAYAK 직항 평균 7시간 53분"),
    costs: {
      flight: estimate(
        { min: 630_000, max: 980_000 },
        HNL,
        "KAYAK '일반적인 금액' 633,795~983,972원 반올림",
      ),
      stay: estimate(
        { min: 220_000, max: 390_000 },
        ref("Trip.com 호놀룰루 호텔 평균 요금 (최근 12개월)", "https://kr.trip.com/hotels/honolulu-hotels-list-757/"),
        "3성급 평일 442,237원 ~ 4성급 평일 783,359원의 절반. 와이키키 해변 앞 호텔은 3성급도 1박 60만원대(HotelsCombined)",
      ),
      food: estimate(
        { min: 125_000, max: 180_000 },
        ref("Numbeo 호놀룰루 생활비", "https://www.numbeo.com/cost-of-living/in/Honolulu"),
        `${WEST_FOOD}. ${FX_ECB}`,
      ),
      local: estimate(
        { min: 15_000, max: 25_000 },
        ref("TheBus 공식 요금표 · 하와이 주립공원 다이아몬드 헤드", "https://www.thebus.org/Fare202607/FareTran_TheBusFares.asp"),
        `버스 2시간권 $3 4회 ~ 여기에 다이아몬드 헤드 비거주자 입장 $5 (사전 예약). 렌터카 이용 시 더 듦. ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [26.9, 19.3, 46.7], [26.9, 19.5, 49.3], [27.3, 20.1, 59.9], [28.4, 21.2, 19.6],
        [29.3, 21.9, 20.8], [30.5, 23.2, 12.7], [31.2, 23.9, 13.2], [31.6, 24.2, 21.3],
        [31.3, 23.8, 22.4], [30.5, 23.3, 38.4], [28.9, 22.1, 57.1], [27.7, 20.7, 55.4],
      ],
      noaaNormals("호놀룰루 국제공항", "USW00022521"),
    ),
    bestMonths: [4, 5, 6, 9, 10],
    seasonNote: "1년 내내 따뜻합니다. 11~3월은 비가 조금 더 오고 북쪽 해안 파도가 높으며, 여름 휴가철과 연말연시가 성수기입니다.",
    transport: verified(
      [
        { route: "다니엘 K. 이노우에 공항 → 와이키키", mode: "TheBus W라인(공항-와이키키 급행)", time: "약 35분" },
      ],
      ref("하와이주 공항 공식 안내 · TheBus W라인 시간표", "https://airports.hawaii.gov/hnl/the-bus-and-skyline/"),
      "큰 짐은 중형 캐리어 1개+기내용 1개까지",
    ),
    foods: [
      { name: "포케", note: "깍둑 썬 생선회를 양념한 하와이식 덮밥" },
      { name: "로코모코", note: "밥 위에 햄버그스테이크와 달걀프라이" },
      { name: "말라사다", note: "설탕을 묻힌 포르투갈식 도넛" },
    ],
    highlights: [
      { name: "와이키키 해변", note: "호텔과 쇼핑가가 이어진 대표 해변" },
      { name: "다이아몬드 헤드", note: "분화구 정상 전망 하이킹 (사전 예약)" },
      { name: "하나우마 베이", note: "스노클링 명소인 해양 보호구역" },
      { name: "노스쇼어", note: "서핑 해변과 작은 마을" },
    ],
    scores: { food: 3, shopping: 5, sightseeing: 3, nature: 5, relaxation: 5, mobility: 2 },
  },
  sydney: {
    intro:
      "시드니는 오페라하우스와 하버 브리지가 있는 항구를 중심으로 해변과 공원이 가까운 도시입니다. 페리를 타고 맨리로 건너가거나 본다이 비치 해안 산책로를 걷는 일정이 대표적이고, 블루마운틴은 기차로 당일 다녀올 수 있습니다. 남반구라 계절이 한국과 반대입니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 10시간 20분", SYD, "KAYAK 직항 평균 10시간 19분"),
    costs: {
      flight: estimate(
        { min: 770_000, max: 1_250_000 },
        SYD,
        "KAYAK '일반적인 금액' 767,556~1,248,620원 반올림",
      ),
      stay: estimate(
        { min: 180_000, max: 260_000 },
        ref("Trip.com 시드니 호텔 평균 요금 (최근 12개월)", "https://kr.trip.com/hotels/sydney-hotels-list-501/"),
        "3성급 평일 359,556원 ~ 4성급 평일 528,755원의 절반",
      ),
      food: estimate(
        { min: 75_000, max: 115_000 },
        ref("Numbeo 시드니 생활비", "https://www.numbeo.com/cost-of-living/in/Sydney"),
        `${WEST_FOOD}. ${FX_AUD}`,
      ),
      local: estimate(
        { min: 15_000, max: 65_000 },
        ref("Opal 교통카드 요금(IPART 고시) · 시드니 오페라하우스 공식 투어", "https://www.sydneyoperahouse.com/tours/sydney-opera-house-tour"),
        `기차 10km 이내 A$4.33 4회 ~ 여기에 오페라하우스 투어 A$50. ${FX_AUD}`,
      ),
    },
    weather: normals(
      [
        [27.0, 20.0, 91.1], [26.8, 19.9, 131.5], [25.7, 18.4, 117.5], [23.6, 15.3, 114.1],
        [20.9, 12.3, 100.8], [18.3, 10.0, 142.0], [17.9, 8.9, 80.3], [19.3, 9.7, 75.1],
        [21.6, 12.3, 63.4], [23.2, 14.6, 67.7], [24.2, 16.6, 90.6], [25.7, 18.4, 73.0],
      ],
      ref("호주 기상청(BoM) 평년값 1991~2020 · 옵저버토리 힐 관측소 (위키백과 기후표 인용)", "http://www.bom.gov.au/climate/averages/tables/cw_066062.shtml"),
      "estimate",
      "1991~2020",
    ),
    bestMonths: [3, 4, 10, 11],
    seasonNote: "남반구라 12~2월이 여름, 6~8월이 겨울입니다. 여름은 덥고 자외선이 강하며, 2~6월에 비가 비교적 많습니다.",
    transport: verified(
      [
        { route: "시드니공항 → 센트럴·시내", mode: "공항철도(T8 에어포트 링크)", time: "약 13분" },
        { route: "시드니공항 → 시내(CBD)", mode: "택시", time: "약 20분" },
      ],
      ref("시드니공항 공식 교통 안내", "https://www.sydneyairport.com.au/info-sheet/transport-options"),
      "공항역은 기차 요금에 역 이용료(약 A$18.6)가 따로 붙음",
    ),
    foods: [
      { name: "미트파이", note: "다진 고기를 넣은 호주식 파이" },
      { name: "플랫 화이트", note: "호주에서 시작된 우유 커피" },
      { name: "해산물", note: "항구 수산시장에서 먹는 굴·새우" },
    ],
    highlights: [
      { name: "시드니 오페라하우스", note: "항구의 상징 공연장" },
      { name: "하버 브리지", note: "다리 위 산책과 항구 전망" },
      { name: "본다이 비치", note: "해안 산책로가 이어지는 해변" },
      { name: "블루마운틴", note: "기차로 가는 국립공원" },
    ],
    scores: { food: 3, shopping: 4, sightseeing: 4, nature: 5, relaxation: 4, mobility: 4 },
  },
  newyork: {
    intro:
      "뉴욕은 맨해튼에 메트로폴리탄 미술관·MoMA 같은 미술관, 브로드웨이 공연, 센트럴파크가 모여 있는 도시입니다. 지하철이 24시간 다니고 길이 바둑판처럼 반듯해 걸어서 둘러보기 좋습니다. 물가와 숙박비가 높은 편이라 경비 계획이 중요합니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 14시간", JFK, "KAYAK 직항 평균 14시간 4분"),
    costs: {
      flight: estimate(
        { min: 1_010_000, max: 1_580_000 },
        JFK,
        "KAYAK '일반적인 금액' 1,008,168~1,584,707원 반올림",
      ),
      stay: estimate(
        { min: 180_000, max: 330_000 },
        ref("HotelsCombined 뉴욕시 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/New_York_City.htm"),
        "3성급 365,283원 ~ 4성급 660,482원의 절반. 연말 시즌은 더 비쌈",
      ),
      food: estimate(
        { min: 115_000, max: 160_000 },
        ref("Numbeo 뉴욕 생활비", "https://www.numbeo.com/cost-of-living/in/New-York"),
        `${WEST_FOOD}. ${FX_ECB}`,
      ),
      local: estimate(
        { min: 15_000, max: 75_000 },
        ref("MTA 공식 요금 · 엠파이어 스테이트 빌딩 공식 전망대 요금", "https://www.mta.info/fares"),
        `지하철·버스 $3 4회 ~ 여기에 엠파이어 스테이트 빌딩 86층 전망대 $46부터. ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [4.2, -2.3, 92.5], [5.7, -1.4, 81.0], [9.9, 2.1, 109.0], [16.6, 7.5, 103.9],
        [21.9, 12.8, 100.6], [26.5, 18.0, 115.3], [29.4, 21.2, 116.8], [28.5, 20.5, 115.8],
        [24.6, 16.8, 109.5], [18.1, 10.8, 111.3], [12.2, 5.6, 90.9], [6.8, 1.0, 111.3],
      ],
      noaaNormals("뉴욕 센트럴파크", "USW00094728"),
    ),
    bestMonths: [5, 6, 9, 10],
    seasonNote: "7~8월은 덥고 습하며, 12~2월은 춥고 눈이 올 수 있습니다. 연말 시즌은 숙박비가 크게 오릅니다.",
    transport: estimate(
      [
        { route: "JFK 공항 → 펜역·그랜드 센트럴 매디슨", mode: "에어트레인 + 롱아일랜드철도(LIRR)", time: "약 30~40분" },
        { route: "JFK 공항 → 맨해튼", mode: "에어트레인 + 지하철", time: "약 50분 이상" },
      ],
      ref("JFK 공항 공식 대중교통 안내 · MTA 공항 가이드", "https://www.jfkairport.com/transportation/public-transport"),
      "공식 안내는 LIRR 구간 약 20분만 명시. 에어트레인을 포함한 전체 시간은 추정",
    ),
    foods: [
      { name: "뉴욕 피자", note: "크게 잘라 접어 먹는 얇은 피자" },
      { name: "베이글", note: "크림치즈를 바른 쫄깃한 빵" },
      { name: "스테이크", note: "스테이크하우스의 숙성 스테이크" },
    ],
    highlights: [
      { name: "타임스스퀘어", note: "전광판이 둘러싼 맨해튼 한복판" },
      { name: "센트럴파크", note: "도심 한가운데의 거대한 공원" },
      { name: "메트로폴리탄 미술관", note: "세계 최대 규모의 미술관 중 하나" },
      { name: "자유의 여신상", note: "페리를 타고 가는 상징 조각상" },
    ],
    scores: { food: 4, shopping: 5, sightseeing: 5, nature: 2, relaxation: 2, mobility: 5 },
  },
  hanoi: {
    intro:
      "하노이는 천 년 넘게 베트남의 수도였던 도시로, 호안끼엠 호수 주변 구시가지 골목에 쌀국수·분짜 같은 먹거리와 카페가 빼곡합니다. 차로 2~3시간 거리의 하롱베이를 당일이나 1박으로 다녀오는 일정이 많습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 5시간", HAN, "KAYAK 직항 평균 5시간 4분"),
    costs: {
      flight: estimate(
        { min: 310_000, max: 520_000 },
        HAN,
        "KAYAK '일반적인 금액' 314,778~519,537원 반올림",
      ),
      stay: estimate(
        { min: 27_000, max: 32_000 },
        hotelsCombined("하노이", "Hanoi"),
        `3성급 $40·4성급 $47의 절반 (천원 단위 반올림). ${FX_SEA}`,
      ),
      food: estimate(
        { min: 10_000, max: 25_000 },
        ref("Numbeo 하노이 생활비", "https://www.numbeo.com/cost-of-living/in/Hanoi"),
        `${WEST_FOOD}. ${FX_SEA}`,
      ),
      local: estimate(
        { min: 5_000, max: 10_000 },
        ref("Numbeo 하노이 교통비 · 문묘 공식 입장료", "https://vanmieu.gov.vn/"),
        `대중교통 4회 ~ 6회+택시 1회+문묘 성인 ₫70,000. ${FX_SEA}`,
      ),
    },
    weather: normals(
      [
        [20.0, 14.6, 28], [21.3, 16.2, 19], [23.5, 18.7, 55], [27.7, 21.9, 79],
        [31.7, 24.5, 188], [33.8, 26.3, 231], [33.3, 26.5, 300], [32.5, 25.8, 335],
        [31.6, 24.7, 195], [29.6, 22.4, 126], [26.3, 19.2, 48], [22.1, 15.4, 24],
      ],
      ref("세계기상기구(WMO) 세계날씨정보 · 베트남 기상수문청(VNMHA) 하노이 평년값 1991~2020", "https://worldweather.wmo.int/en/city.html?cityId=308"),
    ),
    bestMonths: [3, 4, 10, 11],
    seasonNote: "5~9월은 덥고 비가 많으며, 12~2월은 흐리고 쌀쌀해 겉옷이 필요합니다.",
    transport: estimate(
      [
        { route: "노이바이공항 → 하노이역(구시가지 인근)", mode: "86번 공항버스", time: "약 50~60분" },
        { route: "노이바이공항 → 시내", mode: "그랩·택시", time: "약 40~60분" },
      ],
      ref("Wego 하노이 공항 가이드", "https://blog.wego.com/hanoi-airport-guide/"),
      "공항 공식 안내를 찾지 못해 여행 가이드 기준. 출퇴근 시간에는 1시간 이상",
    ),
    foods: [
      { name: "쌀국수(퍼)", note: "맑은 소고기 육수의 하노이식 쌀국수" },
      { name: "분짜", note: "숯불 돼지고기를 곁들여 먹는 쌀국수" },
      { name: "에그커피", note: "달걀 크림을 올린 하노이 명물 커피" },
    ],
    highlights: [
      { name: "호안끼엠 호수", note: "구시가지 한가운데의 호수 산책로" },
      { name: "하노이 구시가지", note: "36거리로 불리는 상점 골목" },
      { name: "문묘", note: "베트남 최초의 대학이 있던 사원" },
      { name: "하롱베이", note: "석회암 섬이 늘어선 바다 (투어로 다녀옴)" },
    ],
    scores: { food: 5, shopping: 3, sightseeing: 4, nature: 4, relaxation: 2, mobility: 2 },
  },
  hochiminh: {
    intro:
      "호치민은 베트남 최대의 경제 도시로, 노트르담 대성당·중앙우체국 같은 프랑스 식민지 시절 건물과 오토바이 물결이 함께 있습니다. 벤탄 시장과 1군 일대에 먹거리·쇼핑이 모여 있고, 메콩 델타와 구찌 터널을 하루 투어로 다녀올 수 있습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 5시간 30분", SGN, "KAYAK 직항 평균 5시간 34분"),
    costs: {
      flight: estimate(
        { min: 330_000, max: 540_000 },
        SGN,
        "KAYAK '일반적인 금액' 334,777~540,271원 반올림",
      ),
      stay: estimate(
        { min: 30_000, max: 60_000 },
        hotelsCombined("호치민", "Ho_Chi_Minh_City"),
        `3성급 $47 ~ 4성급 $90의 절반. ${FX_SEA}`,
      ),
      food: estimate(
        { min: 10_000, max: 25_000 },
        ref("Numbeo 호치민 생활비", "https://www.numbeo.com/cost-of-living/in/Ho-Chi-Minh-City"),
        `${WEST_FOOD}. ${FX_SEA}`,
      ),
      local: estimate(
        { min: 5_000, max: 10_000 },
        ref("Numbeo 호치민 교통비 · 통일궁(독립궁) 공식 입장료", "https://dinhdoclap.gov.vn/en/"),
        `대중교통 4회 ~ 6회+택시 1회+통일궁 성인 ₫80,000. ${FX_SEA}`,
      ),
    },
    weather: normals(
      [
        [32.0, 23.4, 12], [32.7, 23.1, 8], [33.6, 24.9, 18], [34.5, 26.4, 57],
        [34.9, 26.4, 202], [33.5, 25.5, 224], [33.0, 25.2, 231], [32.9, 25.1, 219],
        [32.6, 25.0, 273], [32.3, 25.0, 240], [32.4, 24.9, 128], [31.6, 23.9, 41],
      ],
      ref("세계기상기구(WMO) 세계날씨정보 · 베트남 기상수문청(VNMHA) 호치민 평년값 1991~2020", "https://worldweather.wmo.int/en/city.html?cityId=309"),
    ),
    bestMonths: [12, 1, 2, 3],
    seasonNote: "5~11월은 우기로 오후 소나기가 잦고, 12~4월은 건기로 맑지만 3~4월은 매우 덥습니다.",
    transport: estimate(
      [
        { route: "떤선녓공항 → 1군 시내", mode: "그랩·택시", time: "약 25~45분" },
        { route: "떤선녓공항 → 벤탄 시장", mode: "109번 버스", time: "약 45~60분" },
      ],
      ref("떤선녓공항→1군 이동 가이드", "https://www.vietnamtourism.com/en/tan-son-nhat-airport-to-district-1-taxi-grab-bus-109-and-real-prices"),
      "공항 공식 안내를 찾지 못해 여행 가이드 기준",
    ),
    foods: [
      { name: "반미", note: "바게트에 고기·채소를 넣은 샌드위치" },
      { name: "껌땀", note: "구운 돼지갈비를 올린 깨진 쌀밥" },
      { name: "반쎄오", note: "쌀가루 반죽에 새우·숙주를 넣은 부침" },
    ],
    highlights: [
      { name: "벤탄 시장", note: "먹거리와 기념품이 모인 중앙 시장" },
      { name: "사이공 중앙우체국", note: "프랑스 시절의 우체국 건물" },
      { name: "통일궁", note: "남베트남 대통령궁이었던 건물" },
      { name: "메콩 델타", note: "배를 타고 수로 마을을 도는 투어" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 3, nature: 3, relaxation: 2, mobility: 2 },
  },
  shanghai: {
    intro:
      "상하이는 황푸강을 사이에 두고 와이탄의 근대 건축물과 푸둥의 초고층 빌딩이 마주 보는 도시입니다. 예원과 신톈디·톈쯔팡 같은 옛 골목, 넓은 쇼핑가가 있고 지하철이 촘촘해 이동이 편합니다. 근교 수향마을 주자자오도 당일로 다녀올 수 있습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 2시간 15분", PVG, "KAYAK 직항 평균 2시간 17분"),
    costs: {
      flight: estimate(
        { min: 270_000, max: 420_000 },
        PVG,
        "KAYAK '일반적인 금액' 274,180~415,039원 반올림",
      ),
      stay: estimate(
        { min: 50_000, max: 70_000 },
        hotelsCombined("상하이", "Shanghai"),
        `3성급 $74 ~ 4성급 $107의 절반. ${FX_ECB}`,
      ),
      food: estimate(
        { min: 25_000, max: 35_000 },
        ref("Numbeo 상하이 생활비", "https://www.numbeo.com/cost-of-living/in/Shanghai"),
        `${WEST_FOOD}. ${FX}`,
      ),
      local: estimate(
        { min: 5_000, max: 10_000 },
        ref("Numbeo 상하이 교통비 · 예원 입장료", "https://www.numbeo.com/cost-of-living/in/Shanghai"),
        `지하철 4회 ~ 6회+예원 성수기 ¥40 (예원 요금은 여행 가이드 기준). ${FX}`,
      ),
    },
    weather: normals(
      [
        [8.2, 2.2, 69.8], [10.1, 3.6, 64.0], [14.3, 6.9, 86.5], [20.1, 12.0, 77.1],
        [25.1, 17.5, 90.2], [27.8, 21.7, 196.7], [32.4, 25.9, 146.9], [31.9, 25.9, 210.1],
        [27.9, 22.2, 116.5], [22.9, 16.7, 71.4], [17.5, 10.7, 57.5], [11.0, 4.4, 49.3],
      ],
      wmoNormals("중국기상국(CMA)", "상하이 바오산 관측소", "Region-2-WMO-Normals-9120/China/CSV/SHANGHAI__BAOSHAN_58362.csv"),
    ),
    bestMonths: [4, 5, 10, 11],
    seasonNote: "6~7월은 장마, 7~8월은 무덥고 태풍 영향이 있을 수 있으며, 겨울은 습하고 쌀쌀합니다.",
    transport: estimate(
      [
        { route: "푸둥공항 → 룽양루역", mode: "자기부상열차", time: "약 8분" },
        { route: "푸둥공항 → 인민광장", mode: "지하철 2호선", time: "약 1시간 5분" },
        { route: "푸둥공항 → 시내", mode: "택시", time: "약 50분" },
      ],
      ref("Trip.com 푸둥공항→상하이 시내 교통 안내", "https://www.trip.com/transport/airport-city/shanghai-pudong-international-airport-to-shanghai.html"),
      "자기부상열차 공식 사이트에 접속할 수 없어 여행 가이드 기준",
    ),
    foods: [
      { name: "샤오롱바오", note: "얇은 피에 육즙을 담은 만두" },
      { name: "성젠바오", note: "바닥을 바삭하게 구운 군만두" },
      { name: "홍샤오러우", note: "간장에 졸인 상하이식 돼지고기" },
    ],
    highlights: [
      { name: "와이탄", note: "강변을 따라 근대 건축물이 늘어선 산책로" },
      { name: "동방명주", note: "푸둥의 상징 전망 탑" },
      { name: "예원", note: "명나라 시대 정원과 상점가" },
      { name: "상하이 디즈니랜드", note: "하루를 쓰는 테마파크" },
    ],
    scores: { food: 4, shopping: 5, sightseeing: 4, nature: 2, relaxation: 2, mobility: 5 },
  },
  kualalumpur: {
    intro:
      "쿠알라룸푸르는 말레이·중국·인도 문화가 섞인 말레이시아의 수도입니다. 페트로나스 트윈타워와 부킷 빈탕의 대형 쇼핑몰, 노점 음식이 대표적이며 물가가 비교적 낮아 경비 부담이 적습니다. 바투 동굴과 말라카를 근교로 다녀올 수 있습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 6시간 45분", KUL, "KAYAK 직항 평균 6시간 46분"),
    costs: {
      flight: estimate(
        { min: 360_000, max: 600_000 },
        KUL,
        "KAYAK '일반적인 금액' 362,783~601,163원 반올림",
      ),
      stay: estimate(
        { min: 30_000, max: 40_000 },
        hotelsCombined("쿠알라룸푸르", "Kuala_Lumpur"),
        `3성급 $43 ~ 4성급 $65의 절반. ${FX_MYR}`,
      ),
      food: estimate(
        { min: 25_000, max: 35_000 },
        ref("Numbeo 쿠알라룸푸르 생활비", "https://www.numbeo.com/cost-of-living/in/Kuala-Lumpur"),
        `${WEST_FOOD}. ${FX_MYR}`,
      ),
      local: estimate(
        { min: 5_000, max: 50_000 },
        ref("Numbeo 쿠알라룸푸르 교통비 · 페트로나스 트윈타워 공식 입장료", "https://www.petronastwintowers.com.my/plan-your-visit/admission-ticketing/"),
        `대중교통 4회(RM3) ~ 6회+트윈타워 외국인 성인 평일 RM127. ${FX_MYR}`,
      ),
    },
    weather: normals(
      [
        [32.6, 23.8, 226.7], [33.3, 24.0, 192.8], [33.7, 24.5, 270.4], [33.7, 24.7, 301.5],
        [33.6, 25.0, 229.9], [33.3, 24.8, 145.8], [32.8, 24.4, 165.2], [32.8, 24.5, 174.3],
        [32.7, 24.2, 220.3], [32.6, 24.2, 283.8], [32.3, 24.1, 355.8], [32.0, 24.0, 280.6],
      ],
      wmoNormals("말레이시아 기상청", "수방 관측소", "Region-5-WMO-Normals-9120/Malaysia/CSV/Subang_48647.csv"),
    ),
    bestMonths: [1, 2, 6, 7],
    seasonNote: "1년 내내 덥고 습하며 오후 소나기가 잦습니다. 4월과 10~11월에 비가 특히 많습니다.",
    transport: verified(
      [
        { route: "KLIA 1터미널 → KL 센트럴", mode: "KLIA 익스프레스", time: "약 28분" },
        { route: "KLIA 2터미널 → KL 센트럴", mode: "KLIA 트랜싯", time: "약 39분" },
      ],
      ref("KLIA 익스프레스 공식 운행 안내", "https://www.kliaekspres.com/products-fares/klia-ekspres/"),
    ),
    foods: [
      { name: "나시르막", note: "코코넛 밥에 매콤한 삼발 소스를 곁들인 국민 음식" },
      { name: "사테", note: "땅콩 소스에 찍어 먹는 꼬치구이" },
      { name: "락사", note: "매콤한 코코넛 국물 국수" },
    ],
    highlights: [
      { name: "페트로나스 트윈타워", note: "스카이브리지 전망대가 있는 쌍둥이 빌딩" },
      { name: "바투 동굴", note: "계단 위 석회암 동굴 사원" },
      { name: "부킷 빈탕", note: "쇼핑몰과 먹자골목이 모인 번화가" },
      { name: "메르데카 광장", note: "식민지 시절 건물이 둘러싼 광장" },
    ],
    scores: { food: 4, shopping: 5, sightseeing: 3, nature: 3, relaxation: 2, mobility: 4 },
  },
  beijing: {
    intro:
      "베이징은 명·청 왕조의 수도였던 도시로, 자금성·천단·이화원 같은 황실 유적이 도심에 모여 있습니다. 만리장성은 바다링·무톈위 구간을 하루 일정으로 다녀오고, 후퉁 골목에서 옛 베이징의 생활 모습을 볼 수 있습니다. 자금성 등 주요 명소는 사전 예약이 필요합니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 2시간 15분", BJS, "KAYAK 직항 평균 2시간 17분"),
    costs: {
      flight: estimate(
        { min: 240_000, max: 390_000 },
        BJS,
        "KAYAK '일반적인 금액' 239,556~393,704원 반올림",
      ),
      stay: estimate(
        { min: 45_000, max: 60_000 },
        hotelsCombined("베이징", "Beijing"),
        `3성급 $69·4성급 $85의 절반. ${FX_ECB}`,
      ),
      food: estimate(
        { min: 25_000, max: 35_000 },
        ref("Numbeo 베이징 생활비", "https://www.numbeo.com/cost-of-living/in/Beijing?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 15_000 },
        ref("베이징시 발전개혁위원회 지하철 요금 · 고궁박물원 입장료", "https://intl.dpm.org.cn/visit.html?l=en"),
        `지하철 4元(6~12km) 4회 ~ 여기에 고궁(자금성) 성수기 입장료 60元(11~3월은 40元, 월요일 휴관). ${FX}`,
      ),
    },
    weather: normals(
      [
        [2.3, -6.9, 2.2], [6.1, -4.2, 5.8], [13.2, 1.9, 8.6], [21.0, 9.0, 21.7],
        [27.2, 15.1, 36.1], [30.8, 20.0, 72.4], [31.8, 23.0, 169.7], [30.7, 22.0, 113.4],
        [26.5, 16.3, 53.7], [19.3, 8.8, 28.7], [10.3, 0.7, 13.5], [3.7, -5.0, 2.2],
      ],
      ref("중국기상국(CMA) 평년값 1991~2020 · 베이징 관측소 (위키백과 기후표 인용)", "https://en.wikipedia.org/wiki/Beijing"),
      "estimate",
      "1991~2020",
    ),
    bestMonths: [4, 5, 9, 10],
    seasonNote: "7~8월은 덥고 비가 몰려 오며, 12~2월은 영하로 내려가고 건조합니다. 봄에는 황사가 있을 수 있습니다.",
    transport: verified(
      [
        { route: "다싱 국제공항 → 차오차오역", mode: "지하철 다싱공항선", time: "약 19분" },
      ],
      ref("베이징시 교통위원회 다싱공항선 안내", "https://jtw.beijing.gov.cn/xxgk/dtxx/201912/t20191210_1029553.html"),
      "서우두 국제공항은 서우두공항선(25元)으로 둥즈먼까지 연결. 공식 안내에 소요시간은 없음",
    ),
    foods: [
      { name: "베이징 덕", note: "얇은 전병에 싸 먹는 오리구이" },
      { name: "자장몐", note: "볶은 춘장을 얹은 베이징식 국수" },
      { name: "솬양러우", note: "구리 냄비에 양고기를 데쳐 먹는 전골" },
    ],
    highlights: [
      { name: "자금성", note: "명·청 황제의 궁궐 (사전 예약)" },
      { name: "만리장성", note: "바다링·무톈위 구간 당일 여행" },
      { name: "천단", note: "황제가 하늘에 제사를 지내던 곳" },
      { name: "이화원", note: "호수를 품은 황실 정원" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 5, nature: 3, relaxation: 2, mobility: 4 },
  },
  macau: {
    intro:
      "마카오는 포르투갈 식민지 시절의 광장과 성당이 남은 구시가지(세계유산)와 코타이의 대형 리조트가 한 도시에 있는 곳입니다. 면적이 작아 2~3일이면 주요 명소를 둘러볼 수 있고, 홍콩과 다리·페리로 연결돼 함께 여행하기도 좋습니다.",
    recommendedNights: 2,
    minNights: 1,
    flightTime: estimate("약 4시간", MFM, "KAYAK 직항 평균 4시간 7분"),
    costs: {
      flight: estimate(
        { min: 320_000, max: 480_000 },
        MFM,
        "KAYAK '일반적인 금액' 318,374~477,963원 반올림",
      ),
      stay: estimate(
        { min: 55_000, max: 70_000 },
        hotelsCombined("마카오", "Macau"),
        `4성급 $85·3성급 $106의 절반 (마카오는 3성급 평균이 4성급보다 높음). 코타이 대형 리조트는 더 비쌈. ${FX_ECB}`,
      ),
      food: estimate(
        { min: 30_000, max: 60_000 },
        ref("Numbeo 마카오 생활비", "https://www.numbeo.com/cost-of-living/in/Macao?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 40_000 },
        ref("마카오관광청 대중교통 안내 · 마카오타워 전망대 공식 요금", "https://www.macautower.com.mo/en/entertainment/observation-deck/"),
        `버스 MOP 6 4회 ~ 여기에 마카오타워 전망대 MOP 208. 성 바울 성당 유적·세나도 광장은 무료. ${FX_MOP}`,
      ),
    },
    weather: normals(
      [
        [18.6, 12.7, 34.2], [19.2, 13.9, 43.9], [21.4, 16.5, 80.0], [25.1, 20.3, 153.5],
        [28.7, 23.7, 286.0], [30.5, 25.7, 373.7], [31.4, 26.1, 290.7], [31.5, 25.9, 331.4],
        [30.8, 25.1, 227.8], [28.5, 22.7, 75.1], [24.7, 18.8, 39.0], [20.3, 14.3, 31.3],
      ],
      ref("마카오 지구물리기상국(SMG) 기상관측월보 · 1991~2020 기후평균값", "https://cms.smg.gov.mo/uploads/sync/pdf/CLI/CLI_Month_report/c_resumo_202501.pdf"),
    ),
    bestMonths: [10, 11, 12],
    seasonNote: "5~9월은 덥고 비가 많으며 태풍 시기입니다. 10~12월이 맑고 건조해 여행하기 좋습니다.",
    transport: estimate(
      [
        { route: "마카오 공항역 → 바하역(마카오반도)", mode: "경전철(LRT) 타이파선", time: "약 25분" },
        { route: "마카오 공항 → 관문(Barrier Gate)", mode: "버스 AP1 (MOP 6)", time: "시간 공식 안내 없음" },
      ],
      ref("마카오경전철(MLM) 노선 안내", "https://www.mlm.com.mo/en/route.html"),
      "공식 안내는 타이파선 전 구간 약 28분. 공항역~바하역 시간은 이를 바탕으로 한 추정. 호텔·카지노 무료 셔틀도 많음",
    ),
    foods: [
      { name: "에그타르트", note: "포르투갈식 커스터드 타르트" },
      { name: "주빠빠오", note: "돼지고기 커틀릿을 넣은 빵" },
      { name: "아프리칸 치킨", note: "매콤한 양념의 마카오식 닭구이" },
    ],
    highlights: [
      { name: "성 바울 성당 유적", note: "정면 벽만 남은 성당 유적" },
      { name: "세나도 광장", note: "물결무늬 타일이 깔린 구시가지 광장" },
      { name: "마카오 타워", note: "도시를 내려다보는 전망대" },
      { name: "코타이 스트립", note: "대형 리조트와 공연" },
    ],
    scores: { food: 4, shopping: 4, sightseeing: 3, nature: 1, relaxation: 4, mobility: 4 },
  },
  losangeles: {
    intro:
      "로스앤젤레스는 할리우드와 산타모니카 해변, 유니버설 스튜디오·디즈니랜드 같은 테마파크가 모인 미국 서부의 대도시입니다. 그리피스 천문대에서 도시 야경을 볼 수 있고 게티 센터 같은 무료 미술관도 있습니다. 도시가 넓게 퍼져 있어 렌터카나 차량 호출 서비스를 많이 이용합니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 11시간", LAX, "KAYAK 평균 11시간 5분"),
    costs: {
      flight: estimate(
        { min: 790_000, max: 1_210_000 },
        LAX,
        "KAYAK '일반적인 금액' 787,073~1,208,195원 반올림",
      ),
      stay: estimate(
        { min: 160_000, max: 210_000 },
        hotelsCombined("로스앤젤레스", "Los_Angeles"),
        `3성급 $238·4성급 $318의 절반. ${FX_ECB}`,
      ),
      food: estimate(
        { min: 120_000, max: 165_000 },
        ref("Numbeo 로스앤젤레스 생활비", "https://www.numbeo.com/cost-of-living/in/Los-Angeles?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 10_000, max: 25_000 },
        ref("LA 메트로 요금 · 그리피스 천문대 플라네타륨 요금", "https://www.metro.net/riding/fares/"),
        `메트로 $1.75 4회 ~ 여기에 그리피스 천문대 플라네타륨 $12 (천문대 입장은 무료). 차로 다니는 도시라 렌터카를 쓰면 더 듦. ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [20.0, 9.4, 83.6], [20.0, 10.0, 92.5], [21.1, 11.3, 56.6], [22.4, 12.7, 17.5],
        [23.2, 14.5, 8.1], [25.1, 16.3, 2.3], [27.8, 18.2, 0.5], [28.9, 18.6, 0.0],
        [28.3, 17.9, 3.3], [25.9, 15.5, 14.7], [22.7, 11.7, 19.8], [19.7, 9.0, 63.0],
      ],
      noaaNormals("LA 다운타운(USC)", "USW00093134"),
    ),
    bestMonths: [3, 4, 5, 9, 10, 11],
    seasonNote: "비가 거의 오지 않는 건조한 기후라 1년 내내 여행할 수 있습니다. 7~9월은 내륙이 덥고, 비는 주로 12~3월에 옵니다.",
    transport: estimate(
      [
        { route: "LAX → 유니언 스테이션(다운타운)", mode: "FlyAway 공항버스", time: "약 30~60분" },
        { route: "LAX → LAX/메트로 환승센터 → 메트로 C·K선", mode: "무료 셔틀 + 경전철", time: "셔틀 약 10분 간격" },
      ],
      ref("LA 메트로 LAX/Metro Transit Center 개통 안내", "https://www.metro.net/about/media-relations/now-boarding-metros-lax-metro-transit-center-station-officially-opens-connecting-communities-bringing-faster-easier-travel-for-angelenos-visitors/"),
      "FlyAway 소요시간은 교통 상황에 따라 크게 달라짐. 공항 피플무버 개통 전까지는 셔틀로 환승센터 연결",
    ),
    foods: [
      { name: "타코", note: "멕시코식 길거리 타코" },
      { name: "햄버거", note: "캘리포니아 대표 패스트푸드 버거" },
      { name: "한인타운 고기구이", note: "LA 한인타운의 바비큐" },
    ],
    highlights: [
      { name: "할리우드", note: "명예의 거리와 할리우드 사인" },
      { name: "그리피스 천문대", note: "도시 전망과 무료 천문 전시" },
      { name: "산타모니카 피어", note: "해변 놀이공원과 부두" },
      { name: "유니버설 스튜디오 할리우드", note: "영화 테마파크" },
    ],
    scores: { food: 4, shopping: 5, sightseeing: 4, nature: 3, relaxation: 3, mobility: 1 },
  },
  prague: {
    intro:
      "프라하는 블타바강을 사이에 두고 프라하성과 구시가지가 마주한 도시로, 중세와 바로크 건물이 잘 보존돼 있습니다. 카를교와 천문시계가 있는 구시가지 광장은 걸어서 둘러볼 수 있고, 맥주와 물가가 서유럽보다 저렴한 편입니다. 체스키크룸로프를 근교로 다녀오기도 합니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 13시간 30분", PRG, "KAYAK 직항 평균"),
    costs: {
      flight: estimate(
        { min: 850_000, max: 1_210_000 },
        PRG,
        "KAYAK '일반적인 금액' 849,288~1,206,497원 반올림",
      ),
      stay: estimate(
        { min: 70_000, max: 95_000 },
        ref("HotelsCombined 프라하 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Prague.htm"),
        "3성급 136,328원·4성급 188,664원의 절반",
      ),
      food: estimate(
        { min: 50_000, max: 65_000 },
        ref("Numbeo 프라하 생활비", "https://www.numbeo.com/cost-of-living/in/Prague?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 10_000, max: 40_000 },
        ref("프라하 대중교통(PID) 요금 · 프라하성 공식 요금표", "https://pid.cz/en/tickets/"),
        `90분권 50CZK 4회 ~ 여기에 프라하성 메인 서킷 450CZK. ${FX_CZK}`,
      ),
    },
    weather: normals(
      [
        [1.8, -3.5, 20.2], [3.7, -3.0, 18.2], [8.4, 0.0, 29.2], [14.5, 3.6, 27.5],
        [18.9, 7.8, 60.3], [22.2, 11.3, 73.1], [24.5, 13.1, 79.2], [24.4, 12.9, 67.2],
        [19.1, 9.1, 38.5], [12.9, 4.9, 34.2], [6.5, 1.0, 28.5], [2.7, -2.2, 25.9],
      ],
      wmoNormals("체코 수문기상청(ČHMÚ)", "프라하 루지녜 관측소", "Region-6-WMO-Normals-9120/CzechRepublic/CSV/PrahaRuzyne_11518.csv"),
    ),
    bestMonths: [5, 6, 9],
    seasonNote: "6~8월이 가장 따뜻하지만 소나기가 잦습니다. 11~3월은 춥고 해가 짧으며, 12월에는 크리스마스 마켓이 열립니다.",
    transport: verified(
      [
        { route: "바츨라프 하벨 공항 → 프라하 중앙역", mode: "공항 익스프레스(AE) 버스", time: "약 45분" },
        { route: "공항 → 벨레슬라빈역 → 시내", mode: "59번 트롤리버스 + 지하철 A선", time: "약 35분" },
      ],
      ref("프라하 대중교통(PID) 공항 연결 안내", "https://pid.cz/en/travel-information/airport-and-stations/"),
      "AE 버스는 별도 요금(200CZK)이라 일반 대중교통 승차권으로 탈 수 없음",
    ),
    foods: [
      { name: "꼴레뇨", note: "통째로 구운 돼지 무릎 요리" },
      { name: "스비치코바", note: "크림소스를 곁들인 소고기 요리" },
      { name: "체코 맥주", note: "필스너의 본고장 생맥주" },
    ],
    highlights: [
      { name: "카를교", note: "성인 조각상이 늘어선 돌다리" },
      { name: "프라하성", note: "언덕 위의 성과 성 비투스 대성당" },
      { name: "구시가지 광장", note: "천문시계가 있는 광장" },
      { name: "체스키크룸로프", note: "근교의 중세 마을" },
    ],
    scores: { food: 3, shopping: 3, sightseeing: 5, nature: 2, relaxation: 3, mobility: 4 },
  },
  vienna: {
    intro:
      "비엔나(빈)는 합스부르크 왕가의 수도였던 도시로, 쇤브룬·벨베데레 같은 궁전과 슈테판 대성당이 대표적입니다. 오페라·클래식 공연을 비교적 저렴한 입석표로 볼 수 있고, 오래된 카페에서 커피와 케이크를 즐기는 문화가 있습니다. 대중교통이 편리하고 치안이 좋습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 13시간 5분", VIE, "KAYAK 직항 평균"),
    costs: {
      flight: estimate(
        { min: 800_000, max: 1_120_000 },
        VIE,
        "KAYAK '일반적인 금액' 803,329~1,120,888원 반올림",
      ),
      stay: estimate(
        { min: 75_000, max: 120_000 },
        ref("HotelsCombined 빈 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Vienna.htm"),
        "3성급 146,867원·4성급 241,334원의 절반",
      ),
      food: estimate(
        { min: 85_000, max: 115_000 },
        ref("Numbeo 빈 생활비", "https://www.numbeo.com/cost-of-living/in/Vienna?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 20_000, max: 65_000 },
        ref("쇤브룬 궁전 공식 티켓 요금", "https://www.schoenbrunn.at/en/tickets-and-prices/all-tickets-tours"),
        `대중교통 1회권 €3.20(언론 보도 기준, 2027년 인상 예정) 4회 ~ 여기에 쇤브룬 궁전 State Apartments €30. ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [3.5, -1.3, 42.1], [6.5, -0.5, 38.1], [10.7, 2.6, 51.6], [17.2, 6.7, 41.8],
        [20.7, 10.7, 78.9], [25.1, 14.7, 70.0], [26.4, 15.9, 77.7], [26.1, 15.6, 69.1],
        [21.1, 12.0, 64.1], [14.3, 7.3, 46.9], [8.8, 3.7, 46.0], [4.0, -0.4, 46.8],
      ],
      ref("빈 시 공식통계 기후평균 1991~2020 · 호에 바르테 관측소 (오스트리아 기상청 측정)", "https://www.wien.gv.at/statistik/lebensraum/tabellen/klimamittelwerte-zr-1991.html"),
    ),
    bestMonths: [5, 6, 9, 10],
    seasonNote: "7~8월은 따뜻하고 소나기가 있으며, 11~2월은 춥고 흐리지만 크리스마스 마켓이 열립니다.",
    transport: verified(
      [
        { route: "빈 공항 → 빈 중앙역", mode: "ÖBB 레일젯·인터시티", time: "약 15분" },
        { route: "빈 공항 → 빈 미테역", mode: "S7 근교열차", time: "약 25분" },
      ],
      ref("빈 공항 공식 철도 안내", "https://viennaairport.com/en/passengers/arrival__parking/s-bahn__suburban_railway"),
      "공항 급행열차 CAT는 2027년 10월까지 선로 공사로 버스로 대체 운행",
    ),
    foods: [
      { name: "비너 슈니첼", note: "얇게 두드려 튀긴 송아지 커틀릿" },
      { name: "자허토르테", note: "살구잼을 넣은 초콜릿 케이크" },
      { name: "멜랑주", note: "비엔나식 밀크 커피" },
    ],
    highlights: [
      { name: "쇤브룬 궁전", note: "합스부르크 왕가의 여름 궁전" },
      { name: "슈테판 대성당", note: "모자이크 지붕의 고딕 성당" },
      { name: "빈 국립 오페라", note: "입석표로도 보는 오페라 공연" },
      { name: "벨베데레 궁전", note: "클림트의 「키스」를 소장한 미술관" },
    ],
    scores: { food: 4, shopping: 4, sightseeing: 5, nature: 2, relaxation: 3, mobility: 5 },
  },
  saipan: {
    intro:
      "사이판은 비행 4시간대 거리의 미국령 섬으로, 맑은 바다와 리조트에서 쉬는 휴양 여행지입니다. 배로 15분 거리의 마나가하섬에서 스노클링을 하고, 섬 북쪽의 버드 아일랜드·만세절벽은 렌터카로 둘러봅니다. 가족 단위 여행객이 많고 일정이 짧아도 다녀오기 좋습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 4시간 25분", SPN, "KAYAK 직항 평균"),
    costs: {
      flight: estimate(
        { min: 320_000, max: 500_000 },
        SPN,
        "KAYAK '일반적인 금액' 320,611~497,462원 반올림",
      ),
      stay: estimate(
        { min: 80_000, max: 170_000 },
        ref("Trip.com 사이판 3성급·4성급 호텔 평균 요금", "https://kr.trip.com/hotels/star3/city/us/saipan.html"),
        "3성급 주중 161,883원·4성급 주중 336,108원의 절반",
      ),
      food: estimate(
        { min: 65_000, max: 75_000 },
        ref("Numbeo 북마리아나 제도 생활비", "https://www.numbeo.com/cost-of-living/country_result.jsp?country=Northern+Mariana+Islands&displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시. 사이판 도시 자료가 없어 국가 자료(표본 적음) 사용`,
      ),
      local: estimate(
        { min: 30_000, max: 85_000 },
        ref("VIP Cars 사이판 렌터카 요금 · 마나가하섬 페리", "https://www.vipcars.com/car-rental/northern-mariana-islands/saipan"),
        `소형 렌터카 하루 약 63,000원을 2인이 나눔 ~ 여기에 마나가하섬 페리 왕복 $30 + 입도료 $10. 연료비 별도. 버스가 없어 렌터카·호텔 셔틀로 다님. ${FX_ECB}`,
      ),
    },
    weather: normals(
      [
        [28.9, 23.8, 93], [28.9, 23.4, 64], [29.4, 24.0, 50], [30.6, 24.9, 70],
        [31.2, 25.6, 79], [31.3, 25.8, 108], [31.0, 25.6, 189], [30.7, 25.3, 327],
        [30.7, 25.1, 290], [30.3, 25.1, 272], [30.3, 25.2, 132], [29.8, 24.7, 96],
      ],
      noaaNormals("사이판 국제공항", "CQC00914855"),
    ),
    bestMonths: [12, 1, 2, 3, 4],
    seasonNote: "1년 내내 따뜻합니다. 7~10월은 우기로 소나기가 잦고 태풍 영향이 있을 수 있으며, 12~4월 건기가 쾌적합니다.",
    transport: estimate(
      [
        { route: "사이판 공항 → 가라판", mode: "택시 ($25~30 이상)", time: "약 15~20분" },
        { route: "사이판 공항 → 가라판 호텔", mode: "호텔 픽업 (1인 약 $10)", time: "약 15~20분" },
      ],
      ref("위키보이지 사이판", "https://en.wikivoyage.org/wiki/Saipan"),
      "공식 관광청 안내를 확인하지 못해 여행 안내서 기준. 공영버스는 없음",
    ),
    foods: [
      { name: "차모로 바비큐", note: "원주민식 양념 바비큐" },
      { name: "레드라이스", note: "아초테 씨앗으로 붉게 지은 밥" },
      { name: "해산물", note: "참치·코코넛크랩 요리" },
    ],
    highlights: [
      { name: "마나가하섬", note: "배로 가는 스노클링 섬" },
      { name: "마이크로 비치", note: "가라판 앞의 잔잔한 해변" },
      { name: "버드 아일랜드", note: "바다새가 사는 바위섬 전망대" },
      { name: "그로토", note: "다이버들이 찾는 천연 바다 동굴" },
    ],
    scores: { food: 2, shopping: 3, sightseeing: 2, nature: 5, relaxation: 5, mobility: 2 },
  },
  dubai: {
    intro:
      "두바이는 세계 최고층 빌딩 부르즈 칼리파와 초대형 쇼핑몰, 사막 사파리가 한 도시에 모인 중동의 허브입니다. 올드 두바이의 수크(전통시장)와 아브라 수상택시에서는 옛 무역항의 분위기도 느낄 수 있습니다. 6~9월은 낮 기온이 40℃를 넘어 겨울철 방문이 많습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 10시간 25분", DXB, "KAYAK 직항 평균 10시간 24분"),
    costs: {
      flight: estimate(
        { min: 680_000, max: 1_460_000 },
        DXB,
        "KAYAK '일반적인 금액' 682,881~1,457,888원 반올림",
      ),
      stay: estimate(
        { min: 70_000, max: 130_000 },
        ref1109("HotelsCombined 두바이 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Dubai.htm"),
        "4성급 135,605원·3성급 256,022원의 절반 (출처 표기 그대로이며 4성급이 3성급보다 낮게 나옴)",
      ),
      food: estimate(
        { min: 60_000, max: 100_000 },
        ref1109("Numbeo 두바이 생활비", "https://www.numbeo.com/cost-of-living/in/Dubai?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 10_000, max: 75_000 },
        ref1109("Numbeo 두바이 교통비 · 두바이 관광청 부르즈 칼리파 앳 더 톱 예매 페이지", "https://experiences.visitdubai.com/at-the-top-burj-khalifa-get-your-tickets"),
        `대중교통 4회(1회 약 1,927원) ~ 여기에 부르즈 칼리파 앳 더 톱 124·125층 비혼잡 시간대 AED 189부터. ${FX_AED}`,
      ),
    },
    weather: normals(
      [
        [24.4, 15.3, 20.8], [26.1, 16.4, 9.9], [28.9, 18.6, 21.7], [33.7, 22.3, 3.3],
        [38.2, 26.1, 0.1], [40.3, 28.6, 0.0], [41.5, 31.2, 1.1], [41.9, 31.5, 0.0],
        [39.5, 28.9, 0.0], [35.9, 25.4, 1.5], [30.7, 21.1, 5.9], [26.5, 17.3, 14.8],
      ],
      wmo1109("두바이 국제공항 관측소", "Region-2-WMO-Normals-9120/UAE/CSV/DubaiIntlAirport_41194.csv"),
    ),
    bestMonths: [11, 12, 1, 2, 3],
    seasonNote: "11~3월은 낮 최고 24~31℃로 쾌적하지만, 6~9월은 낮 최고 40℃ 안팎으로 더워 야외 활동이 어렵습니다. 비는 거의 오지 않습니다.",
    transport: estimate(
      [
        { route: "두바이 공항 1·3터미널 → 시내 중심", mode: "메트로 레드라인", time: "약 15~20분" },
        { route: "두바이 공항 → 시내", mode: "택시 (기본요금 AED 25 + 거리 요금)", time: "교통 상황에 따라 다름" },
      ],
      ref1109("위키보이지 두바이 · 두바이 공항 공식 교통 안내", "https://dubaiairports.ae/transport/metro"),
      "노선·택시 기본요금은 두바이 공항 공식 안내, 메트로 소요 시간은 여행 안내서(위키보이지) 기준",
    ),
    foods: [
      { name: "샤와르마", note: "얇게 썬 구운 고기를 빵에 싸 먹는 길거리 음식" },
      { name: "알 마크부스", note: "향신료 밥에 고기나 생선을 올린 에미리트 전통 요리" },
      { name: "루카이맛", note: "대추야자 시럽을 뿌린 튀김 경단 디저트" },
    ],
    highlights: [
      { name: "부르즈 칼리파", note: "124·125층 전망대에서 보는 도시와 사막" },
      { name: "두바이 몰·두바이 분수", note: "초대형 쇼핑몰과 저녁 분수 쇼" },
      { name: "알 파히디 역사지구", note: "바람탑 가옥과 아브라 수상택시, 금·향신료 수크" },
      { name: "사막 사파리", note: "사륜구동 듄 드라이브와 사막 캠프 저녁" },
    ],
    scores: { food: 4, shopping: 5, sightseeing: 4, nature: 3, relaxation: 4, mobility: 4 },
  },
  istanbul: {
    intro:
      "이스탄불은 보스포루스 해협을 사이에 두고 유럽과 아시아에 걸쳐 있는 튀르키예(터키) 최대 도시입니다. 비잔틴과 오스만 제국의 수도였던 만큼 아야소피아, 톱카프 궁전, 블루 모스크가 구시가지에 모여 있습니다. 그랜드 바자르 구경과 해협을 건너는 페리, 케밥과 바클라바도 빼놓을 수 없습니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 12시간", IST, "KAYAK 직항 평균 12시간 1분"),
    costs: {
      flight: estimate(
        { min: 750_000, max: 1_210_000 },
        IST,
        "KAYAK '일반적인 금액' 747,778~1,213,104원 반올림",
      ),
      stay: estimate(
        { min: 80_000, max: 130_000 },
        ref1109("Trip.com 이스탄불 호텔 평균 요금", "https://kr.trip.com/hotels/istanbul-hotels-list-532/"),
        "3성급 평일 164,014원 ~ 4성급 주말 258,776원의 절반",
      ),
      food: estimate(
        { min: 55_000, max: 75_000 },
        ref1109("Numbeo 이스탄불 생활비", "https://www.numbeo.com/cost-of-living/in/Istanbul?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 80_000 },
        ref1109("Numbeo 이스탄불 교통비 · 톱카프 궁전 입장료 보도(TRHaber, 2026-06-17)", "https://www.trhaber.com.tr/fatih/topkapi-sarayi-nda-muzekart-gecerli-mi-2026-giris-ucreti-ne-kadar-h974444.html"),
        `대중교통 4회(1회 약 1,209원) ~ 여기에 톱카프 궁전 외국인 2,750TL (하렘 별도). 공식 요금표를 확인하지 못해 언론 보도 기준. ${FX_TRY}`,
      ),
    },
    weather: normals(
      [
        [9.2, 3.7, 74.4], [9.8, 3.7, 77.1], [12.4, 5.3, 60.5], [17.1, 8.6, 47.2],
        [22.2, 13.4, 33.1], [26.9, 17.9, 31.0], [29.5, 20.5, 19.4], [29.7, 21.1, 22.9],
        [25.8, 17.4, 42.5], [20.8, 13.6, 75.1], [15.8, 9.3, 70.4], [11.1, 5.7, 87.7],
      ],
      wmo1109("이스탄불 플로리아 관측소", "Region-6-WMO-Normals-9120/Turkiye/CSV/Florya_17636.csv"),
    ),
    bestMonths: [4, 5, 6, 9, 10],
    seasonNote: "4~6월과 9~10월은 낮 최고 17~27℃로 걷기 좋고, 7~8월은 30℃ 가까이 덥습니다. 11~2월은 쌀쌀하고 비가 잦습니다.",
    transport: estimate(
      [
        { route: "이스탄불 공항 → 가이레테페", mode: "M11 메트로 (M2로 갈아타 탁심)", time: "약 30분" },
        { route: "이스탄불 공항 → 악사라이", mode: "하바이스트 공항버스", time: "약 90분" },
      ],
      ref1109("이스탄불 공항 공식 대중교통 안내 · M11 개통 보도(yasemin.com) · 위키보이지 이스탄불", "https://www.istairport.com/en/airport/airport-transportation/urban-transportation/public-transportation?locale=en"),
      "노선은 공항 공식 안내, 소요 시간은 M11 개통 당시 발표(2024-01-30)와 여행 안내서 기준. 술탄아흐메트는 직행 노선이 없어 트램 등으로 환승",
    ),
    foods: [
      { name: "케밥", note: "되네르·이스켄데르 등 구운 고기 요리" },
      { name: "바클라바", note: "견과류와 시럽을 넣은 겹겹의 페이스트리" },
      { name: "발릭 에크멕", note: "에미뇌뉘 선착장의 고등어 샌드위치" },
    ],
    highlights: [
      { name: "아야소피아", note: "비잔틴 건축의 걸작, 지금은 모스크" },
      { name: "톱카프 궁전", note: "오스만 술탄의 궁전과 하렘" },
      { name: "그랜드 바자르", note: "수천 개 상점이 모인 지붕 덮인 시장" },
      { name: "보스포루스 페리", note: "유럽·아시아 해안을 함께 보는 뱃길" },
    ],
    scores: { food: 5, shopping: 5, sightseeing: 5, nature: 3, relaxation: 3, mobility: 4 },
  },
  ulaanbaatar: {
    intro:
      "울란바토르는 몽골의 수도로, 테를지 국립공원과 고비 사막 같은 대자연 투어의 출발점입니다. 시내에서는 간단 사원과 수흐바타르 광장을 둘러보고, 교외로 나가면 게르 숙박과 승마, 쏟아지는 별을 즐길 수 있습니다. 여행하기 좋은 시기는 짧은 여름입니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 3시간 40분", UBN, "KAYAK 몽골행 직항 평균 3시간 41분"),
    costs: {
      flight: estimate(
        { min: 500_000, max: 585_000 },
        UBN,
        "울란바토르 노선 페이지에 '일반적인 금액'이 없어 몽골행 페이지의 시간대별 평균 왕복 500,301원(오전)~583,975원(밤) 사용. 7~8월 성수기 평균 570,686~582,743원",
      ),
      stay: estimate(
        { min: 60_000, max: 80_000 },
        ref1109("Trip.com 울란바토르 3성급·4성급 호텔 평균 요금", "https://www.trip.com/hotels/star3/city/mn/ulaanbaatar.html"),
        `3성급 $87 ~ 4성급 주말 $119의 절반. ${FX_MNT}`,
      ),
      food: estimate(
        { min: 25_000, max: 40_000 },
        ref1109("Numbeo 울란바토르 생활비", "https://www.numbeo.com/cost-of-living/in/Ulaanbaatar?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 10_000 },
        ref1109("Numbeo 울란바토르 교통비 · 칭기스칸 기마상 입장료 안내", "https://genghiskhanstatue.com/"),
        `대중교통 4회(₮1,000)+택시 3km 1회 ~ 여기에 칭기스칸 기마상 ₮20,000. 입장료는 비공식 안내 사이트 기준. 테를지·고비 투어 비용은 포함하지 않음. ${FX_MNT}`,
      ),
    },
    weather: normals(
      [
        [-15.5, -25.6, 2.1], [-9.4, -21.7, 2.8], [-0.2, -12.6, 4.6], [10.4, -3.3, 8.4],
        [17.8, 3.5, 21.7], [23.1, 10.3, 47.2], [25.2, 13.5, 74.5], [23.0, 11.1, 65.4],
        [17.2, 4.1, 27.9], [7.7, -4.5, 8.6], [-4.8, -15.1, 6.3], [-13.7, -22.9, 3.5],
      ],
      ref1109("위키백과 울란바토르 기후표 (Pogoda.ru.net 1991~2020 평년값 인용)", "https://en.wikipedia.org/wiki/Ulaanbaatar"),
      "estimate",
    ),
    bestMonths: [6, 7, 8],
    seasonNote: "6~8월은 낮 최고 23~25℃로 초원 여행에 좋지만 비가 이때 몰립니다. 11~3월은 최저 영하 15~25℃의 혹한입니다.",
    transport: estimate(
      [
        { route: "칭기스칸 공항 → 수흐바타르 광장", mode: "공항버스 X19 (₮15,000)", time: "약 1시간" },
        { route: "칭기스칸 공항 → 시내 중심", mode: "공항 공식 택시 (₮120,000)", time: "약 30~40분" },
      ],
      ref1109("울란바토르 공항 공식 택시·대중교통 안내", "https://en.ulaanbaatar-airport.mn/vip-taxi"),
      "택시 요금은 공항 공식 안내, 버스 노선·요금과 소요 시간은 2026년 5월 여행자 후기 기준. 공항은 시내에서 약 50km",
    ),
    foods: [
      { name: "허르헉", note: "달군 돌로 익히는 유목민식 양고기 요리" },
      { name: "보즈", note: "양고기 소를 넣은 몽골식 찐만두" },
      { name: "수테차", note: "우유와 소금을 넣은 몽골식 밀크티" },
    ],
    highlights: [
      { name: "테를지 국립공원", note: "거북바위와 게르 캠프, 승마 체험" },
      { name: "칭기스칸 기마상", note: "높이 40m 기마상과 전망대" },
      { name: "간단 사원", note: "몽골 최대의 티베트 불교 사원" },
      { name: "수흐바타르 광장", note: "정부청사와 칭기스칸 좌상이 있는 도심 광장" },
    ],
    scores: { food: 2, shopping: 2, sightseeing: 3, nature: 5, relaxation: 3, mobility: 2 },
  },
  phuquoc: {
    intro:
      "푸꾸옥은 베트남 남서쪽 타이만에 떠 있는 베트남 최대의 섬입니다. 하얀 모래 해변과 리조트, 혼텀섬으로 이어지는 해상 케이블카, 야시장 해산물이 어우러진 휴양지로, 건기인 12~3월에는 비가 적어 바다를 즐기기 좋습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 6시간", PQC, "KAYAK 직항 평균 5시간 59분"),
    costs: {
      flight: estimate(
        { min: 320_000, max: 480_000 },
        PQC,
        "KAYAK '일반적인 금액' 315,404~483,074원 반올림",
      ),
      stay: estimate(
        { min: 65_000, max: 90_000 },
        ref1109("HotelsCombined 푸꾸옥 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Phu-Quoc-4-Star-Hotels.4sr.54054.ksp"),
        "4성급 126,354원·3성급 184,336원의 절반 (출처 표기 그대로이며 4성급이 3성급보다 낮게 나옴). Trip.com 평균은 이보다 훨씬 높게 나와 참고하지 않음",
      ),
      food: estimate(
        { min: 10_000, max: 25_000 },
        ref1109("Numbeo 푸꾸옥·베트남 생활비", "https://www.numbeo.com/cost-of-living/in/Phu-Quoc-Vietnam?displayCurrency=KRW"),
        `${SEA_FOOD}. 식당 가격은 푸꾸옥 자료(표본 적음), 커피·생수는 베트남 전국 자료`,
      ),
      local: estimate(
        { min: 5_000, max: 45_000 },
        ref1109("Numbeo 베트남 교통비 · 선월드 혼텀 케이블카 요금 안내", "https://sunparadiseland.com/en/SunParadiseLandPhuQuoc/tin-tuc/latest-guide-on-how-to-buy-sun-world-hon-thom-tickets-online-18153"),
        `택시 5km 1회 ~ 대중교통 4회+혼텀 케이블카 850,000동(워터파크 포함). 케이블카 요금은 운영사(선그룹) 안내 기준. ${FX_SEA_1109}`,
      ),
    },
    weather: {
      ...normals(
        [
          [30.6, 23.0, 27.7], [31.1, 23.7, 27.2], [32.1, 24.9, 61.0], [32.5, 25.6, 148.2],
          [31.6, 25.8, 280.8], [30.4, 25.6, 381.9], [29.8, 25.2, 419.2], [29.6, 25.2, 485.6],
          [29.5, 25.0, 473.6], [30.2, 24.5, 354.2], [30.7, 24.4, 163.5], [30.3, 23.4, 59.1],
        ],
        ref1109("위키백과 푸꾸옥 기후표 (베트남 건축과학기술원 건축기후자료 인용)", "https://en.wikipedia.org/wiki/Phu_Quoc"),
        "estimate",
      ),
      note: "베트남 건축기후자료 기준, 관측 기간 미표기. WMO 평년값을 찾지 못해 2차 인용",
    },
    bestMonths: [12, 1, 2, 3],
    seasonNote: "12~3월 건기에는 월 강수량이 30~60mm 안팎으로 적고, 5~10월 우기에는 월 280~490mm의 비가 내려 바다 활동이 제한될 수 있습니다.",
    transport: estimate(
      [
        { route: "푸꾸옥 공항 → 즈엉동", mode: "택시 (180,000~220,000동)", time: "약 30~40분" },
        { route: "푸꾸옥 공항 → 즈엉동", mode: "시내버스 (25,000동)", time: "약 30~40분" },
        { route: "푸꾸옥 공항 → 섬 북부 리조트 단지", mode: "차량", time: "약 40~50분" },
      ],
      ref1109("빈원더스 푸꾸옥 공항 교통 안내 (2025-11-17)", "https://vinwonders.com/en/wonderpedia/news/phu-quoc-airport-what-to-know-to-get-the-best-trip-ever/"),
      "리조트 운영사(빈그룹) 안내 기준. 무료 셔틀버스(빈버스)는 2026년 유료 전환 보도가 있어 표에서 뺌",
    ),
    foods: [
      { name: "해산물 바비큐", note: "즈엉동 야시장에서 골라 굽는 성게·새우·조개" },
      { name: "분꾸어이", note: "직접 양념을 섞어 먹는 푸꾸옥 향토 쌀국수" },
      { name: "고이까 찌", note: "생청어 무침을 라이스페이퍼에 싸 먹는 별미" },
    ],
    highlights: [
      { name: "혼텀 케이블카", note: "바다 위를 건너 혼텀섬까지 가는 케이블카" },
      { name: "사오 비치", note: "고운 백사장과 맑은 바다의 남동부 해변" },
      { name: "즈엉동 야시장", note: "해산물과 길거리 음식이 모인 야시장" },
      { name: "선셋 타운", note: "섬 남쪽에서 노을을 보는 명소" },
    ],
    scores: { food: 4, shopping: 2, sightseeing: 3, nature: 5, relaxation: 5, mobility: 2 },
  },
  chiangmai: {
    intro:
      "치앙마이는 태국 북부 산간 분지에 자리한 란나 왕국의 옛 수도입니다. 해자로 둘러싸인 구시가지에 오래된 사원이 모여 있고, 도이수텝 산 위 사원에서는 도시가 한눈에 내려다보입니다. 물가가 저렴하고 분위기가 느긋해 오래 머무는 여행자도 많습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 6시간", CNX, "KAYAK 직항 평균 6시간 3분"),
    costs: {
      flight: estimate(
        { min: 360_000, max: 530_000 },
        CNX,
        "KAYAK '일반적인 금액' 363,173~531,578원 반올림",
      ),
      stay: estimate(
        { min: 70_000, max: 165_000 },
        ref1109("Trip.com 치앙마이 3성급·4성급 호텔 평균 요금", "https://us.trip.com/hotels/star3/city/th/chiang-mai.html"),
        `3성급 $101 ~ 4성급 주말 $243의 절반. HotelsCombined 4성급 평균(306,127원)과도 비슷함. ${FX_SEA_1109}`,
      ),
      food: estimate(
        { min: 10_000, max: 20_000 },
        ref1109("Numbeo 치앙마이 생활비", "https://www.numbeo.com/cost-of-living/in/Chiang-Mai?displayCurrency=KRW"),
        `${SEA_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 10_000 },
        ref1109("Numbeo 치앙마이 교통비 · 태국관광청 왓 프라탓 도이수텝 안내", "https://www.tourismthailand.org/Attraction/wat-phra-that-doi-suthep"),
        `대중교통 4회 ~ 여기에 택시 10km 1회+도이수텝 외국인 입장료 30밧. 입장료는 관광청 페이지 검색 요약 기준. ${FX_SEA_1109}`,
      ),
    },
    weather: normals(
      [
        [30.0, 15.7, 11.3], [32.9, 16.8, 9.6], [35.4, 20.1, 20.4], [36.7, 23.4, 54.3],
        [34.7, 24.2, 167.5], [33.2, 24.5, 118.2], [32.1, 24.3, 148.6], [31.6, 24.0, 223.3],
        [32.0, 23.7, 207.2], [31.7, 22.6, 123.8], [30.8, 19.9, 40.9], [29.2, 16.9, 14.1],
      ],
      wmo1109("치앙마이 관측소", "Region-2-WMO-Normals-9120/Thailand/CSV/ChiangMai_48327.csv"),
    ),
    bestMonths: [11, 12, 1, 2],
    seasonNote: "11~2월은 비가 적고 아침 최저 16~20℃로 선선해 여행하기 가장 좋습니다. 3~4월은 낮 최고 35℃ 이상으로 덥고, 5~10월은 우기입니다.",
    transport: estimate(
      [
        { route: "치앙마이 공항 → 님만해민·구시가지", mode: "공항 셔틀버스 A1 (40밧)", time: "경유 정류장에 따라 다름" },
        { route: "치앙마이 공항 → 나이트바자", mode: "공항 셔틀버스 A2 (40밧)", time: "경유 정류장에 따라 다름" },
        { route: "치앙마이 공항 → 시내", mode: "공항 택시·차량 호출 (약 150밧)", time: "약 10~20분" },
      ],
      ref1109("치앙마이 국제공항 공식 교통 안내 (태국공항공사)", "https://chiangmai.airportthai.co.th/service/transportation/detail/145"),
      "셔틀버스 노선·요금은 공항 공식 안내, 택시 요금과 소요 시간은 여행 안내서 기준",
    ),
    foods: [
      { name: "카오소이", note: "코코넛 커리 국물에 달걀면을 넣은 북부 국수" },
      { name: "싸이우아", note: "허브와 향신료를 넣어 구운 북부식 소시지" },
      { name: "깽항레", note: "돼지고기를 생강·타마린드로 졸인 커리" },
    ],
    highlights: [
      { name: "왓 프라탓 도이수텝", note: "산 위 황금 불탑과 시내 전망" },
      { name: "구시가지·타패 게이트", note: "해자와 성벽 안에 옛 사원이 모인 중심가" },
      { name: "선데이 워킹 스트리트", note: "일요일 저녁 구시가지에 열리는 야시장" },
      { name: "님만해민", note: "카페와 편집숍이 모인 거리" },
    ],
    scores: { food: 5, shopping: 3, sightseeing: 4, nature: 4, relaxation: 5, mobility: 3 },
  },
  phuket: {
    intro:
      "푸껫(푸켓)은 안다만해에 접한 태국 최대의 섬이자 대표 해변 휴양지입니다. 빠통·까따·까론 등 서해안 해변을 따라 리조트가 늘어서 있고, 배를 타고 피피섬과 팡아만으로 섬 투어를 떠나기 좋습니다. 12~3월 건기가 성수기입니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 6시간 35분", HKT, "KAYAK 직항 평균 6시간 36분"),
    costs: {
      flight: estimate(
        { min: 410_000, max: 650_000 },
        HKT,
        "KAYAK '일반적인 금액' 405,120~651,673원 반올림",
      ),
      stay: estimate(
        { min: 70_000, max: 110_000 },
        ref1109("HotelsCombined 푸껫 4성급·빠통 호텔 평균 요금", "https://www.hotelscombined.co.kr/Place/Phuket-City-4-Star-Hotels.4sr.23911.ksp"),
        "빠통 전체 호텔 당일 평균 141,966원 ~ 푸껫 4성급 평균 221,268원의 절반. 3성급 평균은 출처에 없음. Trip.com 등급별 평균은 이보다 2~3배 높게 나와 참고하지 않음",
      ),
      food: estimate(
        { min: 25_000, max: 40_000 },
        ref1109("Numbeo 푸껫 생활비", "https://www.numbeo.com/cost-of-living/in/Phuket?displayCurrency=KRW"),
        `${SEA_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 10_000, max: 25_000 },
        ref1109("Numbeo 푸껫 교통비 · 피피섬 국립공원 입장료 안내(Thai National Parks)", "https://www.thainationalparks.com/hat-noppharat-thara-mu-ko-phi-phi-national-park"),
        `대중교통 4회 ~ 여기에 피피섬 국립공원 외국인 성인 입장료 200~400밧. 공식 요금표를 찾지 못해 안내 사이트·보도 기준이며, 섬 투어 보트 요금은 별도. ${FX_SEA_1109}`,
      ),
    },
    weather: normals(
      [
        [32.1, 22.9, 66.2], [33.2, 23.1, 32.0], [33.6, 23.7, 117.2], [33.5, 24.2, 143.7],
        [32.4, 24.6, 277.5], [31.8, 24.6, 314.0], [31.5, 24.6, 260.4], [31.3, 24.7, 378.2],
        [30.9, 24.1, 399.2], [31.0, 23.7, 370.5], [31.4, 23.5, 219.0], [31.3, 23.1, 86.4],
      ],
      wmo1109("푸껫 공항 관측소", "Region-2-WMO-Normals-9120/Thailand/CSV/PhuketAirport_48565.csv"),
    ),
    bestMonths: [12, 1, 2, 3],
    seasonNote: "12~3월은 비가 적은 건기라 해변 여행에 가장 좋습니다. 5~10월은 월 260~400mm의 비가 내리는 우기로 바다가 거칠어질 수 있습니다.",
    transport: estimate(
      [
        { route: "푸껫 공항 → 빠통·까론·까따", mode: "스마트버스 (100밧)", time: "약 1시간" },
        { route: "푸껫 공항 → 푸껫타운", mode: "공항버스 8411 (약 100밧)", time: "약 1시간 30분" },
        { route: "푸껫 공항 → 빠통", mode: "택시 (600~700밧+공항 수수료 100밧)", time: "약 50~60분" },
      ],
      ref1109("푸껫 국제공항 공식 교통 안내 (태국공항공사) · Phuket 101", "https://phuket.airportthai.co.th/service/transportation/detail/1175"),
      "버스 노선과 스마트버스 요금은 공항 공식 안내, 소요 시간과 택시 요금은 여행 안내서 기준",
    ),
    foods: [
      { name: "똠얌꿍", note: "새우를 넣은 맵고 새콤한 태국식 수프" },
      { name: "미 홋끼엔", note: "푸껫 화교식 해산물 볶음면" },
      { name: "해산물 바비큐", note: "해변과 시장에서 먹는 생선·새우 구이" },
    ],
    highlights: [
      { name: "피피섬", note: "보트 투어로 가는 국립공원 섬" },
      { name: "빠통 비치", note: "방라로드 나이트라이프로 유명한 번화가 해변" },
      { name: "빅 부다", note: "섬 남부 언덕 위의 대형 불상과 전망" },
      { name: "푸껫 올드타운", note: "시노-포르투갈풍 건물이 늘어선 구시가지" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 3, nature: 5, relaxation: 5, mobility: 2 },
  },
  kotakinabalu: {
    intro:
      "코타키나발루는 보르네오섬 북서쪽, 말레이시아 사바주의 주도입니다. 앞바다 툰쿠 압둘 라만 해양공원에서 섬 호핑과 스노클링을 즐기고, 해 질 무렵에는 바닷가 노을을 보러 갑니다. 동남아 최고봉 중 하나인 키나발루산으로 가는 출발점이기도 합니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 5시간 30분", BKI, "KAYAK 직항 평균 5시간 33분"),
    costs: {
      flight: estimate(
        { min: 310_000, max: 460_000 },
        BKI,
        "KAYAK '일반적인 금액' 313,449~460,487원 반올림",
      ),
      stay: estimate(
        { min: 35_000, max: 40_000 },
        ref1109("HotelsCombined 코타키나발루 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Kota-Kinabalu-4-Star-Hotels.4sr.28359.ksp"),
        "3성급 69,223원·4성급 80,870원의 절반",
      ),
      food: estimate(
        { min: 20_000, max: 25_000 },
        ref1109("Numbeo 코타키나발루 생활비", "https://www.numbeo.com/cost-of-living/in/Kota-Kinabalu?displayCurrency=KRW"),
        `${SEA_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 15_000 },
        ref1109("Numbeo 코타키나발루 교통비 · 사바 국립공원청 툰쿠 압둘 라만 공원 요금", "https://www.sabahparks.org.my/tunku-abdul-rahman-park"),
        `택시 5km 1회 ~ 여기에 툰쿠 압둘 라만 해양공원 외국인 성인 RM25. 섬까지 가는 보트 요금은 별도. ${FX_SEA_1109}`,
      ),
    },
    weather: normals(
      [
        [31.3, 23.5, 140.7], [31.4, 23.6, 78.1], [32.1, 23.9, 93.1], [33.0, 24.5, 123.4],
        [33.1, 24.7, 212.3], [32.6, 24.4, 283.9], [32.3, 24.1, 288.3], [32.4, 24.1, 278.6],
        [32.2, 24.0, 287.3], [31.8, 24.0, 387.3], [31.9, 24.0, 283.3], [31.7, 23.9, 261.8],
      ],
      wmo1109("코타키나발루 관측소", "Region-5-WMO-Normals-9120/Malaysia/CSV/KotaKinabalu_96471.csv"),
    ),
    bestMonths: [2, 3, 4],
    seasonNote: "1년 내내 낮 최고 31~33℃로 덥습니다. 2~4월이 가장 건조하고, 10월은 월 387mm로 비가 가장 많습니다.",
    transport: estimate(
      [
        { route: "코타키나발루 공항 → 시내", mode: "쿠폰 택시 (약 RM30)", time: "약 20분" },
        { route: "코타키나발루 공항 → 시내", mode: "공항버스 (약 RM5)", time: "약 25~30분" },
      ],
      ref1109("Southeast Asia Backpacker 코타키나발루 공항 안내", "https://southeastasiabackpacker.com/airport-kota-kinabalu/"),
      "공항 공식 페이지에서 요금을 확인하지 못해 여행 안내서 기준. 공항은 시내에서 약 8km",
    ),
    foods: [
      { name: "사바 해산물", note: "워터프런트 식당에서 골라 요리하는 생선·새우·게" },
      { name: "나시 르막", note: "코코넛 밥에 삼발 소스를 곁들인 아침 식사" },
      { name: "응아우 미엔", note: "진한 소고기 육수의 사바식 국수" },
    ],
    highlights: [
      { name: "툰쿠 압둘 라만 해양공원", note: "섬 호핑과 스노클링을 하는 앞바다 섬들" },
      { name: "탄중아루 해변", note: "공항 근처의 노을 명소" },
      { name: "코타키나발루 시티 모스크", note: "물 위에 떠 있는 듯한 이슬람 사원" },
      { name: "키나발루 국립공원", note: "키나발루산을 품은 유네스코 세계유산" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 3, nature: 5, relaxation: 5, mobility: 3 },
  },
  boracay: {
    intro:
      "보라카이는 필리핀 파나이섬 북서쪽 끝의 작은 섬으로, 약 4km 길이의 화이트비치와 석양으로 유명합니다. 인천에서 칼리보 공항까지 직항으로 간 뒤 차량과 배를 갈아타야 섬에 들어갈 수 있습니다. 바다 액티비티와 휴양을 함께 즐기기 좋습니다.",
    recommendedNights: 4,
    minNights: 3,
    arrivalAirport: "칼리보 공항",
    flightTime: estimate("약 4시간 35분", KLO, "KAYAK 인천→칼리보 직항 평균 4시간 35분. 섬까지 육로·배로 2시간 안팎 추가"),
    costs: {
      flight: estimate(
        { min: 310_000, max: 520_000 },
        KLO,
        "KAYAK '일반적인 금액' 306,295~521,108원 반올림",
      ),
      stay: estimate(
        { min: 70_000, max: 180_000 },
        ref1109("Trip.com 보라카이 3성급·4성급 호텔 평균 요금", "https://kr.trip.com/hotels/star3/city/ph/boracay.html"),
        "3성급 평일 139,200원 ~ 4성급 주말 358,253원의 절반",
      ),
      food: estimate(
        { min: 25_000, max: 35_000 },
        ref1109("Numbeo 보라카이 생활비", "https://www.numbeo.com/cost-of-living/in/Boracay-Philippines?displayCurrency=KRW"),
        `${SEA_FOOD}, 원화 표시. 표본이 적은 자료`,
      ),
      local: estimate(
        { min: 5_000, max: 15_000 },
        ref1109("보라카이 iPass 공식 포털 (환경세·터미널 이용료)", "https://www.boracayipass.ph/ipassApplication"),
        `트라이시클 4회(₱25~50) ~ 여기에 입도 시 1회 내는 환경세 ₱300·터미널 이용료 ₱150. 트라이시클 요금은 여행 안내서 기준. ${FX_SEA_1109}`,
      ),
    },
    weather: normals(
      [
        [28.9, 24.8, 83.6], [29.3, 24.8, 63.1], [30.4, 25.2, 62.3], [31.6, 25.9, 65.1],
        [32.3, 25.9, 142.2], [31.9, 25.5, 283.9], [31.4, 25.2, 274.4], [31.5, 25.2, 197.6],
        [31.5, 25.1, 219.2], [31.0, 25.2, 305.1], [30.7, 25.6, 212.9], [29.6, 25.2, 227.7],
      ],
      wmo1109("로하스시티 관측소 (보라카이에서 동쪽 약 100km, 가장 가까운 평년값 관측소)", "Region-5-WMO-Normals-9120/Philippines/CSV/RoxasCityCapiz_98538.csv"),
    ),
    bestMonths: [1, 2, 3, 4],
    seasonNote: "1~4월은 월 강수량 60~80mm대로 가장 건조하고, 6~10월은 월 200~300mm의 비가 내리는 우기입니다. 기온은 1년 내내 낮 최고 29~32℃입니다.",
    transport: estimate(
      [
        { route: "칼리보 공항 → 카티클란 제티포트", mode: "승합차·버스 (₱180~250)", time: "약 1시간 30분~2시간" },
        { route: "카티클란 제티포트 → 보라카이 카그반항", mode: "방카 보트", time: "약 10~15분" },
        { route: "카그반항 → 화이트비치 숙소", mode: "e-트라이시클", time: "약 5~20분" },
      ],
      ref1109("My Boracay Guide 카티클란→보라카이 이동 안내", "https://myboracayguide.com/info/how-to-get-from-caticlan-to-boracay-29"),
      "여행 안내서 기준. 환경세·터미널 이용료는 보라카이 iPass 공식 포털에서 확인",
    ),
    foods: [
      { name: "레촌", note: "통돼지를 숯불에 구운 필리핀 잔치 요리" },
      { name: "시니강", note: "타마린드로 새콤하게 끓인 국물 요리" },
      { name: "망고 셰이크", note: "필리핀 망고로 만든 대표 음료" },
    ],
    highlights: [
      { name: "화이트비치", note: "스테이션 1~3으로 나뉜 섬 서쪽의 대표 해변" },
      { name: "푸카셸 비치", note: "섬 북쪽의 한적한 해변" },
      { name: "파라우 세일링", note: "전통 돛단배를 타고 보는 석양" },
      { name: "루호산 전망대", note: "섬에서 가장 높은 곳의 전망대" },
    ],
    scores: { food: 3, shopping: 2, sightseeing: 3, nature: 5, relaxation: 5, mobility: 2 },
  },
  vancouver: {
    intro:
      "밴쿠버는 바다와 설산, 울창한 숲이 도심을 감싸는 캐나다 서해안의 대표 도시입니다. 스탠리 파크 해안 산책로와 그랜빌 아일랜드 마켓, 개스타운 같은 명소가 가까이 모여 있습니다. 여름은 건조하고 선선하며, 겨울은 온화하지만 비가 잦습니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 9시간 50분", YVR, "KAYAK 직항 평균 9시간 50분"),
    costs: {
      flight: estimate(
        { min: 790_000, max: 1_390_000 },
        YVR,
        "KAYAK '일반적인 금액' 789,784~1,391,134원 반올림",
      ),
      stay: estimate(
        { min: 90_000, max: 145_000 },
        ref1109("HotelsCombined 밴쿠버 연평균 호텔 요금", "https://www.hotelscombined.com/Place/Vancouver-4-Star-Hotels.4sr.6668.ksp"),
        `3성급 $129·4성급 $211의 절반. Trip.com 평균(3성급 평일 261,000원·4성급 평일 402,181원)은 이보다 높게 나옴. ${FX_AM_1109}`,
      ),
      food: estimate(
        { min: 75_000, max: 100_000 },
        ref1109("Numbeo 밴쿠버 생활비", "https://www.numbeo.com/cost-of-living/in/Vancouver?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 15_000, max: 90_000 },
        ref1109("Numbeo 밴쿠버 교통비 · 카필라노 서스펜션 브리지 파크 공식 요금", "https://www.capbridge.com/tickets-and-hours/"),
        `대중교통 4회 ~ 여기에 카필라노 서스펜션 브리지 성인 현장가 C$79.95. ${FX_AM_1109}`,
      ),
    },
    weather: normals(
      [
        [6.8, 1.4, 174.0], [7.9, 1.5, 90.8], [10.1, 3.3, 106.4], [13.1, 5.7, 85.5],
        [16.9, 9.0, 59.1], [19.6, 11.9, 51.1], [22.4, 13.9, 34.1], [22.4, 14.0, 36.1],
        [19.1, 11.2, 51.9], [13.5, 7.0, 123.9], [9.3, 3.6, 174.6], [6.6, 1.2, 172.2],
      ],
      ref1109("캐나다 환경기후변화부 기후평년값 1991~2020 · 밴쿠버 국제공항", "https://climate.weather.gc.ca/climate_normals/results_1991_2020_e.html?searchType=stnName_1991&txtStationName_1991=vancouver&searchMethod=contains&txtCentralLatMin=0&txtCentralLatSec=0&txtCentralLongMin=0&txtCentralLongSec=0&climate_id=1108395&dispBack=0"),
    ),
    bestMonths: [6, 7, 8, 9],
    seasonNote: "7~8월은 낮 최고 22℃에 비가 가장 적어 쾌적합니다. 11~1월은 월 170mm 이상 비가 내리는 우기지만 최저기온은 1℃ 안팎으로 온화합니다.",
    transport: verified(
      [
        { route: "YVR 공항역 → 워터프런트역(다운타운)", mode: "스카이트레인 캐나다 라인 (공항 추가요금 C$6.50 포함)", time: "약 25분" },
        { route: "YVR 공항 → 다운타운·캐나다 플레이스", mode: "택시 정액요금 C$46 (세금·공항 요금 포함)", time: "교통 상황에 따라 다름" },
      ],
      ref1109("트랜스링크 방문객 안내 · BC 여객운송위원회 공항 택시 요금표", "https://www.translink.ca/rider-guide/visiting-vancouver"),
      "캐나다 라인 소요 시간·추가요금은 트랜스링크, 택시 정액요금은 BC 여객운송위원회 공식 자료",
    ),
    foods: [
      { name: "연어 요리", note: "태평양 연안 연어를 구이·훈제로" },
      { name: "푸틴", note: "감자튀김에 치즈커드와 그레이비를 얹은 간식" },
      { name: "나나이모 바", note: "BC주 나나이모에서 이름을 딴 3층 디저트" },
    ],
    highlights: [
      { name: "스탠리 파크", note: "해안 산책로를 걷거나 자전거로 도는 도심 공원" },
      { name: "그랜빌 아일랜드", note: "퍼블릭 마켓과 공방이 모인 섬" },
      { name: "카필라노 서스펜션 브리지", note: "협곡 위 출렁다리와 나무 위 산책로" },
      { name: "개스타운", note: "증기시계와 벽돌 건물이 남은 옛 거리" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 4, nature: 5, relaxation: 4, mobility: 4 },
  },
  sanfrancisco: {
    intro:
      "샌프란시스코는 금문교와 언덕길을 오르내리는 케이블카로 상징되는 미국 서부의 항구 도시입니다. 피셔맨스 워프와 알카트라즈섬, 차이나타운 등 볼거리가 도심에 모여 있고, 1년 내내 서늘하고 온화한 해양성 기후가 이어집니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 10시간 40분", SFO, "KAYAK 직항 평균 10시간 39분"),
    costs: {
      flight: estimate(
        { min: 770_000, max: 1_360_000 },
        SFO,
        "KAYAK '일반적인 금액' 772,694~1,360,481원 반올림",
      ),
      stay: estimate(
        { min: 175_000, max: 185_000 },
        ref1109("HotelsCombined 샌프란시스코 연평균 호텔 요금", "https://www.hotelscombined.com/Place/San-Francisco-4-Star-Hotels.4sr.13852.ksp"),
        `3성급 $254·4성급 $274의 절반. Trip.com 3성급 평균(평일 628,370원)은 이보다 훨씬 높게 나옴. ${FX_AM_1109}`,
      ),
      food: estimate(
        { min: 125_000, max: 170_000 },
        ref1109("Numbeo 샌프란시스코 생활비", "https://www.numbeo.com/cost-of-living/in/San-Francisco?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 15_000, max: 30_000 },
        ref1109("샌프란시스코 교통국(SFMTA) 공식 요금", "https://www.sfmta.com/getting-around/muni/fares"),
        `뮤니 버스·전차 4회($2.85) ~ 여기에 케이블카 1회 $9. ${FX_AM_1109}`,
      ),
    },
    weather: normals(
      [
        [14.3, 8.1, 111.8], [15.8, 8.8, 111.0], [16.7, 9.4, 80.0], [17.2, 9.8, 40.6],
        [17.8, 10.8, 17.8], [19.2, 11.7, 5.1], [19.1, 12.4, 0.3], [19.9, 13.1, 1.5],
        [21.2, 13.1, 2.5], [21.0, 12.4, 23.9], [17.6, 10.4, 66.0], [14.4, 8.3, 120.9],
      ],
      noaa1109("샌프란시스코 다운타운", "USW00023272"),
    ),
    bestMonths: [5, 6, 9, 10],
    seasonNote: "1년 내내 낮 최고 14~21℃로 서늘합니다. 9~10월이 가장 따뜻하고 맑으며, 6~8월은 비가 거의 없지만 바다 안개가 잦아 쌀쌀합니다. 11~3월은 우기입니다.",
    transport: estimate(
      [
        { route: "SFO 공항 → 파월 스트리트역", mode: "에어트레인 + BART 지하철 (약 $10~11)", time: "약 30분" },
        { route: "SFO 공항 → 다운타운", mode: "택시 (미터제, 약 $45~65+팁)", time: "교통 상황에 따라 다름" },
      ],
      ref1109("SFO 공항 공식 대중교통 안내 · Unscripted San Fran BART 안내", "https://www.flysfo.com/passengers/ground-transportation/public-transit"),
      "BART 승차 위치와 택시 공항 요금($6 포함)은 SFO 공식 안내, BART 소요 시간·요금과 택시 총요금은 여행 안내서 기준",
    ),
    foods: [
      { name: "클램 차우더", note: "사워도우 빵을 그릇 삼은 크림 수프" },
      { name: "던저니스 크랩", note: "겨울이 제철인 샌프란시스코 대표 게 요리" },
      { name: "미션 부리토", note: "미션 지구에서 탄생한 큼직한 부리토" },
    ],
    highlights: [
      { name: "금문교", note: "걷거나 자전거로 건너는 붉은 현수교" },
      { name: "케이블카", note: "언덕길을 오르는 옛 노면 교통수단" },
      { name: "알카트라즈섬", note: "페리로 가는 옛 연방 교도소 섬" },
      { name: "피셔맨스 워프·피어 39", note: "해산물 노점과 바다사자가 있는 부둣가" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 5, nature: 4, relaxation: 3, mobility: 4 },
  },
  lasvegas: {
    intro:
      "라스베이거스는 네바다 사막 한가운데 자리한 엔터테인먼트 도시로, 스트립을 따라 대형 카지노 리조트와 공연, 분수 쇼가 이어집니다. 그랜드캐니언 당일 투어의 출발지로도 많이 찾습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 11시간 10분", LAS, "KAYAK 직항 평균 11시간 11분"),
    costs: {
      flight: estimate(
        { min: 1_090_000, max: 2_150_000 },
        LAS,
        "KAYAK '일반적인 금액' 1,091,622~2,153,084원 반올림",
      ),
      stay: estimate(
        { min: 140_000, max: 220_000 },
        ref1109("HotelsCombined 라스베이거스 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Las_Vegas.htm"),
        "3성급 277,319원·4성급 439,978원의 절반. 스트립 리조트는 1박 $45~55 안팎의 리조트피를 따로 받는 곳이 많음(여행 안내서 기준)",
      ),
      food: estimate(
        { min: 110_000, max: 145_000 },
        ref1109("Numbeo 라스베이거스 생활비", "https://www.numbeo.com/cost-of-living/in/Las-Vegas?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 8_000, max: 11_000 },
        ref1109("RTC 남네바다 교통공사 공식 요금", "https://rtcws.rtcsnv.com/mobile/geoFares.html"),
        `스트립 버스 2시간권 $6 ~ 24시간권 $8. 벨라지오 분수 쇼는 무료이며, 그랜드캐니언 투어 비용은 포함하지 않음. ${FX_AM_1109}`,
      ),
    },
    weather: normals(
      [
        [14.7, 4.7, 14.2], [17.2, 6.7, 20.3], [21.7, 10.3, 10.7], [25.8, 13.8, 5.1],
        [31.4, 18.9, 1.8], [37.4, 24.3, 1.0], [40.3, 27.8, 9.7], [39.3, 27.0, 8.1],
        [34.9, 22.4, 8.1], [27.3, 15.3, 8.1], [19.5, 8.5, 7.6], [13.8, 4.2, 11.4],
      ],
      noaa1109("라스베이거스 해리 리드 공항", "USW00023169"),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "비가 거의 오지 않는 사막 기후입니다. 6~8월은 낮 최고 37~40℃로 매우 덥고, 12~1월은 아침 최저 4℃ 안팎으로 쌀쌀합니다. 봄(3~5월)과 가을(10~11월)이 다니기 좋습니다.",
    transport: estimate(
      [
        { route: "해리 리드 공항 → 스트립", mode: "택시 정액 구간요금 $22.25~30.25 (+공항 요금 $2.40)", time: "교통 상황에 따라 다름" },
        { route: "해리 리드 공항 → 스트립·다운타운", mode: "센테니얼 익스프레스(CX) 버스", time: "약 30~45분" },
      ],
      ref1109("네바다 택시청 공항 요금 안내 · 해리 리드 공항 버스 안내", "https://www.taxi.nv.gov/passenger-info/approximate-fare-information/"),
      "택시 정액요금은 네바다 택시청 공식 자료, CX 버스 소요 시간은 여행 안내서 기준. 공항 연결 터널 공사로 2026년 12월까지 지연될 수 있음",
    ),
    foods: [
      { name: "리조트 뷔페", note: "대형 리조트마다 운영하는 라스베이거스식 뷔페" },
      { name: "스테이크하우스", note: "스트립 리조트 안의 셰프 스테이크하우스" },
      { name: "인앤아웃 버거", note: "미국 서부를 대표하는 버거 체인" },
    ],
    highlights: [
      { name: "라스베이거스 스트립", note: "대형 리조트가 늘어선 중심가와 야경" },
      { name: "벨라지오 분수 쇼", note: "음악에 맞춘 무료 분수 쇼" },
      { name: "하이롤러 관람차", note: "스트립을 내려다보는 대형 관람차" },
      { name: "그랜드캐니언 투어", note: "버스·경비행기로 다녀오는 당일 투어" },
    ],
    scores: { food: 4, shopping: 4, sightseeing: 5, nature: 3, relaxation: 3, mobility: 3 },
  },
  melbourne: {
    intro:
      "멜버른은 골목마다 숨은 카페와 그래피티 골목으로 유명한 호주의 커피 도시입니다. 트램을 타고 빅토리아풍 건축과 공원을 둘러보고, 하루 일정으로 그레이트 오션 로드의 해안 절벽 '12사도'를 다녀올 수 있습니다. 남반구라 계절이 한국과 반대입니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 10시간 30분", MEL, "KAYAK 직항 평균 10시간 30분"),
    costs: {
      flight: estimate(
        { min: 1_000_000, max: 1_620_000 },
        MEL,
        "KAYAK 직항 '일반적인 금액' 996,228~1,615,673원 반올림. 1회 경유는 771,527~1,169,788원",
      ),
      stay: estimate(
        { min: 80_000, max: 115_000 },
        ref1109("HotelsCombined 멜버른 4성급·전체 호텔 평균 요금", "https://www.hotelscombined.co.kr/Place/Melbourne-4-Star-Hotels.4sr.13998.ksp"),
        "4성급 평균 165,883원 ~ 전체 호텔 평균 234,829원의 절반. 3성급 평균은 출처에 없음. Trip.com 평균은 이보다 약 2.5배 높게 나옴",
      ),
      food: estimate(
        { min: 75_000, max: 110_000 },
        ref1109("Numbeo 멜버른 생활비", "https://www.numbeo.com/cost-of-living/in/Melbourne?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 40_000 },
        ref1109("빅토리아주 정부 대중교통 요금 발표 · 멜버른 스카이덱 공식 요금", "https://www.premier.vic.gov.au/extra-month-free-pt-then-half-price-fares-all"),
        `마이키 하루 상한 A$5.70(2026년 말까지 반값) ~ 정상 하루 상한 A$11.40+스카이덱 성인 A$31.60. 시내 무료 트램 구역은 요금 없음. ${FX_AM_1109}`,
      ),
    },
    weather: normals(
      [
        [26.0, 15.7, 47.2], [25.7, 16.1, 46.1], [23.7, 14.4, 37.4], [20.7, 11.4, 54.7],
        [17.4, 9.8, 45.2], [14.8, 7.9, 44.9], [14.4, 7.4, 40.2], [15.4, 7.8, 47.6],
        [17.5, 9.4, 51.6], [19.8, 10.7, 51.9], [22.0, 12.6, 61.1], [23.8, 14.1, 60.9],
      ],
      wmo1109("멜버른 올림픽파크 관측소", "Region-5-WMO-Normals-9120/Australia/CSV/MelbourneOlympicPark_95936.csv"),
    ),
    bestMonths: [2, 3, 4, 11],
    seasonNote: "남반구라 계절이 반대입니다. 12~2월 여름은 낮 최고 24~26℃, 6~8월 겨울은 최고 14~15℃로 쌀쌀합니다. 하루에도 날씨가 자주 바뀌어 겉옷이 필요합니다.",
    transport: verified(
      [
        { route: "멜버른 공항 → 서던크로스역", mode: "스카이버스 (편도 A$25.90)", time: "약 30분" },
        { route: "멜버른 공항 → 시내(CBD)", mode: "택시", time: "약 30분" },
      ],
      ref1109("스카이버스 공식 요금·시간표 · 멜버른 공항 택시 안내", "https://www.skybus.com.au/fares/"),
      "스카이버스는 성수기 10분, 그 외 15분 간격 운행 (멜버른 공항 공식 안내)",
    ),
    foods: [
      { name: "플랫화이트", note: "멜버른 카페 문화를 대표하는 우유 커피" },
      { name: "스매시드 아보카도", note: "골목 카페의 단골 브런치 메뉴" },
      { name: "미트파이", note: "호주식 고기 파이" },
    ],
    highlights: [
      { name: "호시어 레인", note: "그래피티로 뒤덮인 거리 예술 골목" },
      { name: "플린더스 스트리트역", note: "돔과 시계탑이 있는 시내 랜드마크" },
      { name: "그레이트 오션 로드", note: "12사도 해안 절벽을 보는 당일 여행" },
      { name: "퀸 빅토리아 마켓", note: "식료품과 기념품이 모인 전통 시장" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 4, nature: 4, relaxation: 4, mobility: 4 },
  },
  beppu: {
    intro:
      "벳푸·유후인은 규슈 오이타현의 대표 온천 여행지입니다. 김이 피어오르는 벳푸의 '지옥 순례'와 유후다케 아래 조용한 온천 마을 유후인을 함께 둘러볼 수 있고, 오이타 공항에서 버스로 1시간 안팎이라 짧은 일정으로도 료칸 숙박을 즐기기 좋습니다.",
    recommendedNights: 2,
    minNights: 1,
    arrivalAirport: "오이타 공항",
    flightTime: estimate("약 1시간 50분", OIT, "KAYAK 인천→오이타 직항 평균 1시간 48분"),
    costs: {
      flight: estimate(
        { min: 290_000, max: 440_000 },
        OIT,
        "KAYAK '일반적인 금액' 291,319~439,496원 반올림",
      ),
      stay: estimate(
        { min: 145_000, max: 180_000 },
        ref1109("Trip.com 벳푸 3성급 호텔 평균 요금", "https://kr.trip.com/hotels/star3/city/jp/beppu.html"),
        "3성급 평일 289,043원·주말 358,443원의 절반. 유후인 4성급은 평일 739,487원으로 훨씬 비쌈. 료칸 평균 요금은 출처를 찾지 못함",
      ),
      food: estimate(
        { min: 25_000, max: 45_000 },
        ref1109("Numbeo 일본 생활비", "https://www.numbeo.com/cost-of-living/country_result.jsp?country=Japan&displayCurrency=KRW"),
        `${JP_FOOD}. 오이타 도시 자료가 없어 일본 전국 자료 사용`,
      ),
      local: estimate(
        { min: 10_000, max: 30_000 },
        ref1109("가메노이버스 1일 미니 프리 승차권 · 벳푸 지옥 순례 공통 관람권", "https://www.umijigoku.co.jp/fee/"),
        `벳푸 시내버스 1일권 1,100엔 ~ 여기에 지옥 순례 7곳 공통권 성인 2,400엔. ${FX_EA_1109}`,
      ),
    },
    weather: normals(
      [
        [10.7, 2.6, 49.8], [11.5, 3.0, 64.1], [14.6, 5.9, 99.2], [19.7, 10.3, 119.7],
        [24.1, 15.0, 133.6], [26.5, 19.3, 313.6], [30.9, 23.5, 261.3], [32.2, 24.3, 165.7],
        [28.2, 20.9, 255.2], [23.3, 15.2, 144.8], [18.1, 9.5, 72.9], [13.0, 4.6, 47.1],
      ],
      wmo1109("오이타 관측소 (해안. 내륙 고지대인 유후인은 이보다 서늘함)", "Region-2-WMO-Normals-9120/Japan/CSV/Oita_47815.csv"),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "봄(3~5월)과 가을(10~11월)이 다니기 좋습니다. 6~7월은 장마로 비가 많고 8월은 낮 최고 32℃로 무덥습니다. 겨울은 아침 2~5℃로 쌀쌀하지만 노천온천을 즐기기 좋습니다.",
    transport: verified(
      [
        { route: "오이타 공항 → 벳푸역", mode: "공항버스 에어라이너 (1,600엔)", time: "약 53분" },
        { route: "오이타 공항 → 유후인역", mode: "유후인 라이너 (2,000엔)", time: "약 55분" },
        { route: "후쿠오카(텐진) → 유후인역", mode: "고속버스 유후인호 (3,250엔)", time: "약 2시간 25분" },
      ],
      ref1109("오이타 공항 버스 안내 · 오이타교통 요금표 · 니시테쓰 고속버스", "https://www.oita-airport.jp/access/bus/"),
      "후쿠오카 공항으로 들어가 고속버스로 가는 방법도 많이 씀",
    ),
    foods: [
      { name: "도리텐", note: "폰즈에 찍어 먹는 오이타식 닭튀김" },
      { name: "지옥찜", note: "온천 증기로 쪄 낸 해산물과 채소" },
      { name: "분고규", note: "오이타 브랜드 와규" },
    ],
    highlights: [
      { name: "벳푸 지옥 순례", note: "색과 모양이 다른 열탕 7곳을 도는 코스" },
      { name: "우미지고쿠", note: "코발트빛 열탕 연못" },
      { name: "긴린코 호수", note: "이른 아침 물안개로 유명한 유후인 호수" },
      { name: "유노쓰보 거리", note: "유후인의 산책·쇼핑 거리" },
    ],
    scores: { food: 4, shopping: 2, sightseeing: 4, nature: 4, relaxation: 5, mobility: 3 },
  },
  matsuyama: {
    intro:
      "마쓰야마는 시코쿠 에히메현의 온천 도시로, 오래된 목조 공중목욕탕 도고온천 본관과 산 위에 천수각이 남은 마쓰야마성이 대표 명소입니다. 노면전차로 성과 상점가, 온천가를 쉽게 오갈 수 있어 짧은 일정의 휴식 여행에 알맞습니다.",
    recommendedNights: 2,
    minNights: 1,
    flightTime: estimate("약 1시간 35분", MYJ, "KAYAK 직항 평균 1시간 35분"),
    costs: {
      flight: estimate(
        { min: 210_000, max: 340_000 },
        MYJ,
        "KAYAK '일반적인 금액' 208,595~340,764원 반올림",
      ),
      stay: estimate(
        { min: 95_000, max: 110_000 },
        ref1109("Trip.com 마쓰야마 3성급 호텔 평균 요금", "https://us.trip.com/hotels/star3/city/jp/matsuyama.html"),
        `3성급 평일 $138·주말 $165의 절반. ${FX_EA_1109}`,
      ),
      food: estimate(
        { min: 25_000, max: 40_000 },
        ref1109("Numbeo 마쓰야마 생활비", "https://www.numbeo.com/cost-of-living/in/Matsuyama-Japan?displayCurrency=KRW"),
        `${JP_FOOD}. 표본이 적은 자료`,
      ),
      local: estimate(
        { min: 10_000, max: 25_000 },
        ref1109("이요테쓰 노면전차 요금 · 도고온천 본관 · 마쓰야마성 공식 요금", "https://www.dogo.or.jp/time/"),
        `노면전차 4회(250엔) ~ 여기에 도고온천 본관 가미노유 700엔+마쓰야마성 천수각·로프웨이 왕복 1,040엔. ${FX_EA_1109}`,
      ),
    },
    weather: normals(
      [
        [10.2, 2.6, 50.9], [11.0, 2.8, 65.7], [14.4, 5.6, 105.1], [19.6, 10.3, 107.3],
        [24.2, 15.0, 129.5], [27.0, 19.4, 228.7], [31.2, 23.8, 223.5], [32.6, 24.6, 99.0],
        [29.1, 21.0, 148.9], [23.8, 15.1, 113.0], [18.1, 9.6, 71.3], [12.6, 4.8, 61.8],
      ],
      wmo1109("마쓰야마 관측소", "Region-2-WMO-Normals-9120/Japan/CSV/Matsuyama_47887.csv"),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "봄(3~5월)과 가을(10~11월)이 걷기 좋습니다. 6~7월은 장마로 비가 많고 8월은 낮 최고 33℃ 가까이 무덥습니다. 겨울은 쌀쌀하지만 온천 여행에 좋습니다.",
    transport: verified(
      [
        { route: "마쓰야마 공항 → 마쓰야마시역", mode: "리무진버스 (1,000엔)", time: "약 25분" },
        { route: "마쓰야마 공항 → 도고온센역 앞", mode: "리무진버스 (1,200엔)", time: "약 40분" },
      ],
      ref1109("이요테쓰 공항 리무진버스 공식 안내", "https://www.iyotetsu.co.jp/railbus/limousine/airport/"),
      "요금은 이요테쓰 공식 요금표(현금 기준, 교통카드는 20엔 할인), 소요 시간은 이요테쓰 공식 블로그 기준",
    ),
    foods: [
      { name: "다이메시", note: "에히메 명물 도미를 넣은 향토 밥" },
      { name: "봇짱 당고", note: "소설 「도련님」에서 이름을 딴 3색 경단" },
      { name: "감귤 주스", note: "감귤 산지 에히메의 대표 음료" },
    ],
    highlights: [
      { name: "도고온천 본관", note: "중요문화재로 지정된 목조 공중목욕탕" },
      { name: "마쓰야마성", note: "로프웨이로 오르는 산 위 천수각" },
      { name: "오카이도 상점가", note: "시내 중심의 아케이드 쇼핑 거리" },
      { name: "봇짱 열차", note: "옛 증기기관차 모양의 관광 열차" },
    ],
    scores: { food: 4, shopping: 2, sightseeing: 4, nature: 3, relaxation: 5, mobility: 4 },
  },
  kobe: {
    intro:
      "고베는 바다와 롯코산 사이에 자리한 간사이의 항구 도시입니다. 붉은 포트타워가 빛나는 메리켄 파크의 야경, 개항기 서양인 주택이 남은 기타노 이진칸 거리, 본고장 고베규까지 짧은 일정으로도 둘러보기 좋습니다. 인천에서 고베 공항 직항이 있습니다.",
    recommendedNights: 2,
    minNights: 1,
    flightTime: estimate("약 1시간 50분", UKB, "KAYAK 인천→고베 공항 직항 평균 1시간 48분. 간사이 공항 이용 시 1시간 51분"),
    costs: {
      flight: estimate(
        { min: 200_000, max: 320_000 },
        UKB,
        "KAYAK 인천→고베 공항 일반적인 금액 200,392~321,019원 반올림",
      ),
      stay: estimate(
        { min: 115_000, max: 160_000 },
        ref1109("HotelsCombined 고베 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Kobe-4-Star-Hotels.4sr.27458.ksp"),
        "3성급 230,614원·4성급 320,418원의 절반",
      ),
      food: estimate(
        { min: 30_000, max: 45_000 },
        ref1109("Numbeo 고베 생활비", "https://www.numbeo.com/cost-of-living/in/Kobe?displayCurrency=KRW"),
        `${JP_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 10_000, max: 15_000 },
        ref1109("Numbeo 고베 교통비 · 고베 포트타워 공식 요금", "https://kobe-port-tower.com/"),
        `대중교통 4회 ~ 여기에 포트타워 전망층 성인 1,000엔. ${FX_EA_1109}`,
      ),
    },
    weather: normals(
      [
        [9.4, 3.1, 38.4], [10.1, 3.4, 55.6], [13.5, 6.3, 94.2], [18.9, 11.4, 100.6],
        [23.6, 16.5, 134.7], [26.7, 20.6, 176.7], [30.4, 24.7, 187.9], [32.2, 26.1, 103.4],
        [28.8, 22.6, 157.2], [23.2, 16.7, 118.0], [17.5, 10.9, 62.4], [12.0, 5.7, 48.7],
      ],
      ref1109("일본 기상청 평년값 1991~2020 · 고베 관측소", "https://www.data.jma.go.jp/obd/stats/etrn/view/nml_sfc_ym.php?prec_no=63&block_no=47770&year=&month=&day=&view="),
    ),
    bestMonths: [4, 5, 10, 11],
    seasonNote: "봄(4~5월)과 가을(10~11월)이 낮 최고 17~24℃로 걷기 좋습니다. 6~7월은 장마로 비가 많고, 8월은 낮 최고 32℃로 무덥습니다. 겨울은 비교적 온화하고 건조합니다.",
    transport: verified(
      [
        { route: "고베 공항 → 산노미야", mode: "포트라이너 (340엔)", time: "약 18분" },
        { route: "간사이 공항 → 산노미야", mode: "공항 리무진버스 (2,200엔)", time: "약 65분" },
        { route: "간사이 공항 → 고베 공항", mode: "베이 셔틀 고속선 (포트라이너 포함 1,880엔)", time: "약 30분" },
      ],
      ref1109("고베시 포트라이너 안내 · 한큐관광버스 리무진 · 고베-간쿠 베이 셔틀", "https://faq.city.kobe.lg.jp/faq/show/1373?site_domain=default"),
      "모두 운영사·고베시 공식 안내 기준. 간사이 공항 1터미널 기준이며 2터미널은 리무진버스로 약 80분",
    ),
    foods: [
      { name: "고베규", note: "철판 스테이크로 먹는 고베의 대표 와규" },
      { name: "부타만", note: "난킨마치 차이나타운의 돼지고기 만두" },
      { name: "소바메시", note: "볶음면과 밥을 철판에 함께 볶은 서민 음식" },
    ],
    highlights: [
      { name: "메리켄 파크·포트타워", note: "붉은 타워와 해양박물관이 있는 항구 야경 명소" },
      { name: "기타노 이진칸", note: "개항기 서양인 주택이 남은 언덕 거리" },
      { name: "하버랜드", note: "바다를 보며 쇼핑과 식사를 하는 워터프런트" },
      { name: "롯코산", note: "케이블카로 오르는 산 위 야경 전망대" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 4, nature: 3, relaxation: 3, mobility: 5 },
  },
  kaohsiung: {
    intro:
      "가오슝은 대만 남부 최대의 항구 도시로, 따뜻한 날씨와 여유로운 분위기가 특징입니다. 렌츠탄의 용호탑, 옛 항구 창고를 고친 보얼예술특구, 페리로 건너는 치진섬까지 MRT와 경전철로 편하게 둘러볼 수 있고, 밤에는 야시장에서 길거리 음식을 즐깁니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 3시간 20분", KHH, "KAYAK 직항 평균 3시간 20분"),
    costs: {
      flight: estimate(
        { min: 320_000, max: 460_000 },
        KHH,
        "KAYAK '일반적인 금액' 319,866~460,929원 반올림",
      ),
      stay: estimate(
        { min: 60_000, max: 90_000 },
        ref1109("Trip.com 가오슝 3성급 호텔 평균 요금", "https://www.trip.com/hotels/star3/city/cn/kaohsiung.html"),
        `3성급 평일 $88·주말 $132의 절반. HotelsCombined 3성급 연평균($86)과 비슷함. ${FX_EA_1109}`,
      ),
      food: estimate(
        { min: 20_000, max: 35_000 },
        ref1109("Numbeo 가오슝 생활비", "https://www.numbeo.com/cost-of-living/in/Kaohsiung?displayCurrency=KRW"),
        `${SEA_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 5_000, max: 10_000 },
        ref1109("가오슝 MRT(KRTC) 공식 1일권 요금", "https://www.krtc.com.tw/Ticket/ticket_more?id=c97ac5f85c2a4d70862272ec95a98375"),
        `MRT 1일권 NT$150 ~ MRT+경전철 1일권 NT$200+치진섬 페리 NT$30. 페리 요금은 공식 페이지 검색 요약 기준. ${FX_EA_1109}`,
      ),
    },
    weather: normals(
      [
        [24.2, 16.2, 19.1], [25.0, 17.2, 17.7], [27.0, 19.7, 32.3], [29.3, 22.8, 68.4],
        [31.0, 25.2, 202.2], [32.1, 26.3, 416.2], [32.7, 26.7, 377.2], [32.1, 26.3, 512.4],
        [31.8, 25.9, 224.5], [30.1, 24.4, 53.4], [28.1, 21.6, 25.6], [25.3, 17.9, 19.2],
      ],
      ref1109("위키백과 가오슝 기후표 (대만 중앙기상서 1991~2020 평년값 인용)", "https://en.wikipedia.org/wiki/Kaohsiung"),
      "estimate",
    ),
    bestMonths: [10, 11, 12, 1, 2, 3],
    seasonNote: "11~3월은 낮 최고 24~28℃에 비가 적어 쾌적합니다. 5~9월은 낮 최고 31~33℃로 덥고 월 200~500mm의 비가 내리며 태풍 영향이 있을 수 있습니다.",
    transport: estimate(
      [
        { route: "가오슝 공항역 → 메이리다오역", mode: "MRT 레드라인 (NT$30)", time: "약 16분" },
        { route: "가오슝 공항역 → 가오슝역", mode: "MRT 레드라인 (NT$35)", time: "약 18분" },
      ],
      ref1109("가오슝 국제공항 공식 교통 안내 · Trip.com 가이드", "https://www.kia.gov.tw/EN/TRANS.html"),
      "공항역 위치와 배차 간격은 공항 공식 안내, 소요 시간과 요금은 여행 안내서 기준",
    ),
    foods: [
      { name: "파파야 우유", note: "가오슝의 명물 과일 음료" },
      { name: "치진섬 해산물", note: "해산물 거리에서 골라 먹는 요리" },
      { name: "야시장 먹거리", note: "루이펑·류허 야시장의 길거리 간식" },
    ],
    highlights: [
      { name: "렌츠탄 용호탑", note: "연못 위에 선 용과 호랑이 쌍탑" },
      { name: "보얼예술특구", note: "옛 항구 창고를 고친 예술 거리" },
      { name: "치진섬", note: "페리로 건너는 해변과 해산물 거리" },
      { name: "메이리다오역", note: "스테인드글라스 천장 '빛의 돔'이 있는 역" },
    ],
    scores: { food: 5, shopping: 3, sightseeing: 4, nature: 3, relaxation: 4, mobility: 4 },
  },
  zhangjiajie: {
    intro:
      "장자제(장가계)는 수천 개의 사암 봉우리가 숲처럼 솟은 무릉원으로 유명한 후난성의 자연 여행지로, 유네스코 세계자연유산입니다. 백룡 엘리베이터와 케이블카로 원가계·천자산 전망대에 오를 수 있어 부모님과 함께하는 여행지로도 인기가 높고, 시내에서는 천문산 케이블카를 탑니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 3시간 40분", DYG, "KAYAK 직항 평균 3시간 37분"),
    costs: {
      flight: estimate(
        { min: 460_000, max: 700_000 },
        DYG,
        "KAYAK '일반적인 금액' 461,003~702,318원 반올림",
      ),
      stay: estimate(
        { min: 40_000, max: 60_000 },
        ref1109("HotelsCombined 장자제 연평균 호텔 요금", "https://www.hotelscombined.com/Place/Zhangjiajie.htm"),
        `3성급 $59·4성급 $90의 절반. Trip.com 평균(3성급 $72·4성급 $116)은 이보다 높음. ${FX_EA_1109}`,
      ),
      food: estimate(
        { min: 15_000, max: 30_000 },
        ref1109("Numbeo 중국 생활비", "https://www.numbeo.com/cost-of-living/country_result.jsp?country=China&displayCurrency=KRW"),
        `${SEA_FOOD}. 장자제 도시 자료가 없어 중국 전국 자료 사용`,
      ),
      local: estimate(
        { min: 5_000, max: 60_000 },
        ref1109("무릉원 관광 공식 사이트 입장권·백룡 엘리베이터 요금", "http://www.hnzjj.com/"),
        `시내버스+무릉원 셔틀버스(¥2+¥13) ~ 무릉원 연계 입장권 ¥236(셔틀 포함, 4일 유효)+백룡 엘리베이터 편도 ¥65. 셔틀 요금은 여행 안내서 기준이며, 천문산(약 ¥285, 여행사 안내 기준)은 별도. ${FX_EA_1109}`,
      ),
    },
    weather: normals(
      [
        [9.5, 2.9, 46.2], [12.2, 4.9, 58.3], [17.0, 8.5, 88.4], [23.4, 13.8, 125.5],
        [27.4, 18.2, 192.7], [30.5, 21.9, 219.8], [33.5, 24.4, 226.9], [33.6, 24.2, 114.9],
        [29.4, 20.4, 100.6], [23.3, 15.1, 94.5], [17.9, 9.7, 64.2], [12.2, 4.9, 26.9],
      ],
      ref1109("위키백과 장자제 기후표 (중국기상국 1991~2020 평년값 인용)", "https://en.wikipedia.org/wiki/Zhangjiajie"),
      "estimate",
    ),
    bestMonths: [4, 5, 9, 10],
    seasonNote: "4~5월과 9~10월이 낮 23~29℃로 걷기 좋습니다. 6~7월은 비가 많고 7~8월은 낮 최고 33℃대로 무덥습니다. 겨울은 쌀쌀하며, 산 위는 시내보다 더 춥습니다.",
    transport: estimate(
      [
        { route: "장자제 공항 → 시내", mode: "택시 (¥20~30)", time: "약 15분" },
        { route: "장자제 공항 → 무릉원", mode: "택시 (¥100~120)", time: "약 40~50분" },
        { route: "장자제 중앙버스터미널 → 무릉원", mode: "셔틀버스 (¥13)", time: "약 50분" },
      ],
      ref1109("Zhangjiajie Travels 공항 교통 안내", "https://zhangjiajietravels.com/zhangjiajie-airport-transportation/"),
      "공식 교통 안내를 찾지 못해 여행 안내서 기준. 공항은 시내에서 약 5km, 무릉원에서 약 35km",
    ),
    foods: [
      { name: "삼하과", note: "돼지고기·내장을 매콤하게 끓인 토가족 전골" },
      { name: "라러우", note: "장작 연기에 말린 훈제 돼지고기 볶음" },
      { name: "후난 요리", note: "고추를 듬뿍 쓰는 맵고 짭짤한 가정식" },
    ],
    highlights: [
      { name: "원가계", note: "백룡 엘리베이터로 오르는 봉우리 전망대" },
      { name: "천자산", note: "케이블카로 오르는 봉우리 숲 전망" },
      { name: "천문산·천문동", note: "긴 케이블카와 999계단 위 거대한 동굴 문" },
      { name: "금편계곡", note: "봉우리 사이를 따라 걷는 평탄한 계곡 길" },
    ],
    scores: { food: 3, shopping: 2, sightseeing: 4, nature: 5, relaxation: 2, mobility: 3 },
  },
  interlaken: {
    intro:
      "인터라켄은 툰 호수와 브리엔츠 호수 사이에 자리한 스위스 알프스의 관문입니다. 해발 3,454m 융프라우요흐까지 산악열차로 오를 수 있고, 폭포가 쏟아지는 라우터브루넨 계곡과 호수 유람선도 가깝습니다. 스위스 물가가 높아 교통 패스와 할인을 잘 조합하는 것이 중요합니다.",
    recommendedNights: 5,
    minNights: 4,
    arrivalAirport: "취리히 공항",
    flightTime: estimate("약 13시간 15분", ZRH, "노선 페이지의 평균 소요시간 문구가 비어 있어, 같은 페이지 직항편 목록(13시간 10~20분) 기준. 취리히에서 기차로 2시간 반 안팎 추가"),
    costs: {
      flight: estimate(
        { min: 970_000, max: 1_440_000 },
        ZRH,
        "KAYAK 인천→취리히 경유 '일반적인 금액' 969,919~1,436,274원 반올림. 직항은 1,288,957~1,704,399원",
      ),
      stay: estimate(
        { min: 180_000, max: 185_000 },
        ref1109("Trip.com 인터라켄 3성급 호텔 평균 요금", "https://www.trip.com/hotels/star3/city/ch/interlaken.html"),
        `3성급 평일 $263·주말 $273의 절반. HotelsCombined 4성급 비수기(3월) 평균도 342,064원으로 비슷함. ${FX_EU_1109}`,
      ),
      food: estimate(
        { min: 130_000, max: 155_000 },
        ref1109("Numbeo 인터라켄 생활비", "https://www.numbeo.com/cost-of-living/in/Interlaken-Switzerland?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시. 표본이 적은 자료`,
      ),
      local: estimate(
        { min: 0, max: 65_000 },
        ref1109("인터라켄 관광청 게스트 카드 · 융프라우요흐 요금 안내", "https://interlaken.swiss/guestcard"),
        `숙소에서 주는 게스트 카드로 시내버스 무료 ~ 융프라우요흐 왕복(인터라켄 오스트 출발 CHF 234.80)을 여행 6일로 나눈 값. 융프라우요흐 요금은 공식 요금 계산기를 열 수 없어 판매 대행 사이트 기준이며, 하프페어 카드·스위스 트래블 패스로 할인됨. ${FX_EU_1109}`,
      ),
    },
    weather: normals(
      [
        [3.2, -2.8, 71.6], [5.4, -2.5, 66.6], [10.5, 0.9, 72.7], [14.7, 4.1, 82.5],
        [18.7, 8.3, 122.0], [22.4, 12.1, 126.9], [24.3, 13.8, 145.8], [23.7, 13.6, 145.8],
        [19.2, 10.0, 93.9], [14.1, 6.0, 79.9], [7.8, 1.2, 79.9], [3.7, -1.8, 90.8],
      ],
      wmo1109("인터라켄 관측소", "Region-6-WMO-Normals-9120/Switzerland/CSV/Interlaken_06734.csv"),
    ),
    bestMonths: [6, 7, 8, 9],
    seasonNote: "6~9월은 낮 최고 19~24℃로 하이킹과 산악열차에 가장 좋지만, 7~8월은 비가 가장 많아 오후 소나기에 대비해야 합니다. 겨울은 최저 영하 3℃ 안팎이며, 융프라우요흐 정상은 여름에도 영하권입니다.",
    transport: estimate(
      [
        { route: "취리히 공항 → 인터라켄 오스트", mode: "SBB 기차 (베른 환승)", time: "약 2시간 30분" },
        { route: "취리히 공항 → 인터라켄 오스트", mode: "SBB 기차 (루체른 환승, 루체른-인터라켄 익스프레스)", time: "약 3시간 15분" },
      ],
      ref1109("스위스 대중교통 시간표 (transport.opendata.ch)", "https://transport.opendata.ch/v1/connections?from=Z%C3%BCrich%20Flughafen&to=Interlaken%20Ost"),
      "2026년 11월 시간표 기준. 이 기간 인터라켄 베스트~오스트 구간은 대체버스로 운행. 요금(편도 2등석 약 CHF 75~77)은 여행 안내서 기준",
    ),
    foods: [
      { name: "퐁뒤", note: "녹인 치즈에 빵을 찍어 먹는 스위스 대표 요리" },
      { name: "뢰스티", note: "채 썬 감자를 바삭하게 부친 베른 지방 음식" },
      { name: "라클렛", note: "녹인 치즈를 감자·피클과 곁들이는 산악 요리" },
    ],
    highlights: [
      { name: "융프라우요흐", note: "해발 3,454m 기차역과 알레치 빙하 전망" },
      { name: "라우터브루넨 계곡", note: "절벽 사이로 폭포가 떨어지는 빙하 계곡" },
      { name: "하더쿨름", note: "시내와 두 호수, 알프스 봉우리를 보는 전망대" },
      { name: "브리엔츠 호수", note: "에메랄드빛 호수 유람선과 이젤트발트 마을" },
    ],
    scores: { food: 3, shopping: 2, sightseeing: 5, nature: 5, relaxation: 4, mobility: 4 },
  },
  budapest: {
    intro:
      "부다페스트는 도나우강을 사이에 두고 부다와 페스트가 마주한 헝가리의 수도입니다. 강변의 국회의사당과 세체니 다리가 만드는 야경이 유명하고, 세체니 같은 대형 온천에서 여행의 피로를 풀 수 있습니다. 서유럽보다 물가가 낮은 편입니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 12시간 50분", BUD, "KAYAK 직항 평균 12시간 50분"),
    costs: {
      flight: estimate(
        { min: 730_000, max: 1_140_000 },
        BUD,
        "KAYAK 경유 '일반적인 금액' 726,359~1,140,713원 반올림. 직항(대한항공)은 1,123,854~1,547,645원",
      ),
      stay: estimate(
        { min: 65_000, max: 130_000 },
        ref1109("HotelsCombined 부다페스트 연평균 호텔 요금", "https://www.hotelscombined.com/Place/Budapest.htm"),
        `3성급 $95·4성급 $189의 절반. HotelsCombined 한국어 페이지의 4성급 평균(116,356원)은 이보다 낮게 나옴. ${FX_EU_1109}`,
      ),
      food: estimate(
        { min: 60_000, max: 85_000 },
        ref1109("Numbeo 부다페스트 생활비", "https://www.numbeo.com/cost-of-living/in/Budapest?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 10_000, max: 65_000 },
        ref1109("세체니 온천 공식 요금 (2026)", "https://www.szechenyifurdo.hu/arak"),
        `대중교통 24시간권 2,750포린트 ~ 여기에 세체니 온천 평일 입장 13,200포린트. 교통권 요금은 BKK 공식 사이트 접속이 막혀 여행 안내서 기준. ${FX_EU_1109}`,
      ),
    },
    weather: normals(
      [
        [4.7, -1.2, 33.0], [7.1, 0.1, 30.2], [12.3, 3.9, 31.2], [18.8, 9.1, 32.5],
        [23.1, 12.8, 57.3], [26.8, 16.3, 60.0], [28.8, 18.0, 53.7], [28.9, 17.7, 54.2],
        [23.1, 13.3, 46.1], [17.2, 8.7, 44.1], [10.6, 4.3, 46.2], [5.1, -0.2, 37.7],
      ],
      wmo1109("부다페스트 시내 관측소", "Region-6-WMO-Normals-9120/Hungary/CSV/BudapestBelterulet_12840.csv"),
    ),
    bestMonths: [4, 5, 9, 10],
    seasonNote: "4~5월과 9~10월은 낮 최고 17~23℃로 걷기 좋습니다. 7~8월은 낮 최고 29℃ 안팎으로 덥고, 12~2월은 최저 0℃ 안팎으로 춥지만 크리스마스 마켓과 온천을 즐기기 좋습니다.",
    transport: estimate(
      [
        { route: "부다페스트 공항 → 데아크 페렌츠 광장", mode: "100E 공항버스 (2,500포린트)", time: "약 35~40분" },
        { route: "부다페스트 공항 → 시내", mode: "공식 택시 (미터제)", time: "약 20~35분" },
      ],
      ref1109("Budapest Trip 공항 교통 안내", "https://www.budapest-trip.com/guides/budapest-airport-to-city-center/"),
      "BKK·공항 공식 사이트에서 요금을 확인하지 못해 여행 안내서 기준. 100E 버스는 일반 교통권으로 탈 수 없음",
    ),
    foods: [
      { name: "굴라시", note: "파프리카로 맛을 낸 헝가리식 소고기 수프" },
      { name: "랑고시", note: "튀긴 반죽에 사워크림과 치즈를 올린 간식" },
      { name: "굴뚝빵", note: "설탕을 입혀 구운 원통형 빵(퀴르퇴슈칼라치)" },
    ],
    highlights: [
      { name: "국회의사당", note: "도나우강변의 네오고딕 양식 건물과 야경" },
      { name: "부다 왕궁·어부의 요새", note: "언덕 위에서 강과 시가지를 내려다보는 전망" },
      { name: "세체니 온천", note: "시민공원 안의 대형 노천 온천" },
      { name: "세체니 다리", note: "부다와 페스트를 처음 이은 사슬 다리" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 5, nature: 3, relaxation: 4, mobility: 4 },
  },
  lisbon: {
    intro:
      "리스본은 테주강 하구의 언덕 위에 자리한 포르투갈의 수도로, 노란 28번 트램이 알파마의 좁은 골목을 오르내립니다. 대항해시대의 흔적이 남은 벨렝 지구와 타일로 장식한 건물, 갓 구운 에그타르트가 여행의 즐거움입니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 15시간 45분", LIS, "KAYAK 직항(대한항공) 평균 15시간 44분"),
    costs: {
      flight: estimate(
        { min: 1_070_000, max: 1_580_000 },
        LIS,
        "KAYAK '일반적인 금액' 1,074,973~1,581,402원 반올림. 직항은 1,483,714~2,036,207원",
      ),
      stay: estimate(
        { min: 45_000, max: 125_000 },
        ref1109("HotelsCombined 리스본 연평균 호텔 요금", "https://www.hotelscombined.com/Place/Lisbon-4-Star-Hotels.4sr.2172.ksp"),
        `3성급 $69·4성급 $184의 절반. ${FX_EU_1109}`,
      ),
      food: estimate(
        { min: 70_000, max: 90_000 },
        ref1109("Numbeo 리스본 생활비", "https://www.numbeo.com/cost-of-living/in/Lisbon?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 10_000, max: 40_000 },
        ref1109("리스본 지하철·카리스 2026년 요금 · 제로니무스 수도원 공식 요금", "https://mosteirojeronimos.torrebelem.gov.pt/visitar"),
        `카리스·지하철 24시간권 €7.25 ~ 여기에 제로니무스 수도원 €18. 28번 트램은 차내 구매 시 €3.30. ${FX_EU_1109}`,
      ),
    },
    weather: normals(
      [
        [15.1, 8.6, 103.8], [16.4, 9.1, 77.8], [18.9, 11.0, 68.7], [20.4, 12.3, 71.8],
        [23.1, 14.4, 57.8], [26.1, 16.8, 14.1], [28.2, 18.2, 2.6], [28.8, 18.8, 5.4],
        [26.6, 17.6, 38.6], [22.8, 15.3, 110.6], [18.1, 11.8, 133.9], [15.4, 9.4, 108.5],
      ],
      ref1109("포르투갈 기상청(IPMA) 기후평년값 1991~2020 · 리스보아 지구물리연구소", "https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GEOFISICO.pdf"),
    ),
    bestMonths: [4, 5, 6, 9, 10],
    seasonNote: "7~8월은 낮 최고 28~29℃에 비가 거의 없습니다. 11~1월은 비가 가장 많지만 아침 최저 8~9℃로 온화합니다. 4~6월과 9~10월이 다니기 좋습니다.",
    transport: verified(
      [
        { route: "리스본 공항 → 사우다냐역", mode: "지하철 빨간색 노선 (€1.90)", time: "약 18분" },
        { route: "리스본 공항 → 시내", mode: "택시 (€16~19)", time: "약 20~30분" },
      ],
      ref1109("리스본 지하철 공식 공항 안내", "https://www.metrolisboa.pt/en/lisboa-by-metro-from-airport/"),
      "교통 체증이 없을 때 기준",
    ),
    foods: [
      { name: "파스텔 드 나타", note: "포르투갈식 에그타르트" },
      { name: "바칼라우", note: "소금에 절인 대구로 만드는 국민 요리" },
      { name: "정어리 구이", note: "숯불에 구운 여름철 대표 음식" },
    ],
    highlights: [
      { name: "제로니무스 수도원", note: "마누엘 양식의 세계유산 수도원" },
      { name: "벨렝 탑", note: "테주강가의 대항해시대 요새" },
      { name: "28번 트램·알파마", note: "옛 트램으로 가장 오래된 동네를 도는 코스" },
      { name: "코메르시우 광장", note: "강변 광장과 언덕 위 전망대" },
    ],
    scores: { food: 5, shopping: 3, sightseeing: 5, nature: 3, relaxation: 4, mobility: 4 },
  },
  madrid: {
    intro:
      "마드리드는 프라도 미술관과 왕궁, 활기찬 그란 비아 거리가 어우러진 스페인의 수도입니다. 늦은 저녁까지 이어지는 타파스 바 문화를 즐길 수 있고, 고속열차로 톨레도와 세고비아를 당일로 다녀오기 좋습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 15시간 15분", MAD, "KAYAK 직항(대한항공) 평균 15시간 15분"),
    costs: {
      flight: estimate(
        { min: 710_000, max: 1_170_000 },
        MAD,
        "KAYAK 경유 '일반적인 금액' 711,107~1,168,326원 반올림. 직항(대한항공)은 1,274,425~1,642,223원",
      ),
      stay: estimate(
        { min: 105_000, max: 140_000 },
        ref1109("HotelsCombined 마드리드 연평균 호텔 요금", "https://www.hotelscombined.co.kr/Place/Madrid-4-Star-Hotels.4sr.32213.ksp"),
        "3성급 213,203원·4성급 277,064원의 절반",
      ),
      food: estimate(
        { min: 80_000, max: 100_000 },
        ref1109("Numbeo 마드리드 생활비", "https://www.numbeo.com/cost-of-living/in/Madrid?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 15_000, max: 45_000 },
        ref1109("마드리드 교통공사(CRTM) 관광 교통권 · 왕궁 공식 요금", "https://tickets.patrimonionacional.es/en/tickets/palacio-real-de-madrid"),
        `관광 교통권 1일(A구역) €10.30 ~ 여기에 마드리드 왕궁 자유 관람 €18. ${FX_EU_1109}`,
      ),
    },
    weather: normals(
      [
        [10.2, 3.0, 32.0], [12.3, 3.7, 33.5], [16.4, 6.3, 35.3], [19.1, 8.2, 46.1],
        [23.5, 11.9, 48.3], [29.4, 16.5, 19.6], [33.3, 19.5, 9.2], [32.6, 19.3, 10.4],
        [26.9, 15.5, 23.6], [20.0, 11.1, 64.2], [13.7, 6.4, 52.2], [10.4, 3.7, 42.4],
      ],
      wmo1109("마드리드 레티로 관측소", "Region-6-WMO-Normals-9120/Spain/CSV/MADRIDRETIRO_8222.csv"),
    ),
    bestMonths: [4, 5, 9, 10],
    seasonNote: "봄(4~5월)과 가을(9~10월)은 낮 최고 19~27℃로 걷기 좋습니다. 7~8월은 낮 최고 33℃ 안팎의 건조한 더위가 이어지고, 겨울은 아침 3~4℃로 쌀쌀합니다.",
    transport: estimate(
      [
        { route: "마드리드 공항 → 누에보스 미니스테리오스", mode: "지하철 8호선 (공항 추가요금 포함 €6)", time: "약 15~20분" },
        { route: "마드리드 공항 → 아토차역", mode: "공항 급행버스 (€5)", time: "약 30~40분" },
        { route: "마드리드 공항 4터미널 → 차마르틴역", mode: "근교 열차 C1", time: "약 12분" },
      ],
      ref1109("마드리드 버스공사(EMT) 공항 급행버스 · 마드리드 교통공사(CRTM) 요금", "https://www.emtmadrid.es/aeropuerto"),
      "요금과 급행버스 소요 시간은 공식 안내, 지하철·근교 열차 소요 시간은 여행 안내서 기준",
    ),
    foods: [
      { name: "오징어 튀김 샌드위치", note: "마요르 광장 주변의 명물 보카디요" },
      { name: "코시도 마드릴레뇨", note: "병아리콩과 고기를 푹 끓인 전통 스튜" },
      { name: "추로스 콘 초콜라테", note: "진한 핫초콜릿에 찍어 먹는 추로스" },
    ],
    highlights: [
      { name: "프라도 미술관", note: "벨라스케스·고야의 걸작이 모인 미술관" },
      { name: "마드리드 왕궁", note: "화려한 방들을 둘러보는 대형 왕궁" },
      { name: "그란 비아·마요르 광장", note: "20세기 초 건축물의 번화가와 17세기 광장" },
      { name: "레티로 공원", note: "호수와 유리 궁전이 있는 도심 공원" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 5, nature: 2, relaxation: 3, mobility: 5 },
  },
  maldives: {
    intro:
      "인도양 위에 흩어진 산호섬들로 이루어진 몰디브는 '1섬 1리조트'로 대표되는 세계적인 휴양지입니다. 투명한 라군 위 수상 빌라에서 머물며 바로 앞 산호초에서 스노클링과 다이빙을 즐길 수 있습니다. 관문인 말레에 들러 작은 수도의 모스크와 어시장을 둘러보는 것도 색다른 경험입니다.",
    recommendedNights: 5,
    minNights: 4,
    arrivalAirport: "벨라나 국제공항",
    flightVia: "콜롬보",
    flightTime: estimate("약 11시간 50분", ref1116("KAYAK 인천→말레 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Male-MLE"), "KAYAK에 '현재 인천국제공항 - 말레 사이에는 직항편이 없습니다'로 명시. 경유지별 편도 최단 평균은 콜롬보(CMB) 경유 11시간 53분(약 11시간 50분으로 반올림). 1회 경유편은 쿠알라룸푸르·싱가포르 경유가 각 35%로 가장 흔함(싱가포르 경유 평균 15시간 30분)."),
    costs: {
      flight: estimate(
        { min: 890_000, max: 1_300_000 },
        ref1116("KAYAK 인천→말레 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Male-MLE"),
        "KAYAK 왕복 '일반적인 금액' 894,709~1,301,311원을 1만 원 단위로 반올림(경유편 기준).",
      ),
      stay: estimate(
        { min: 620_000, max: 770_000 },
        ref1116("HotelsCombined 몰디브 숙소 평균 요금", "https://www.hotelscombined.co.kr/Place/Maldives.htm"),
        `몰디브 여행의 대표 형태를 리조트 숙박으로 보고, 리조트가 대부분인 몰디브 전체 평균 요금을 사용. 가장 저렴한 요일(토) 평균 1,236,693원과 가장 비싼 요일(금) 평균 1,542,468원의 각 절반(2인 1실 1인 몫)을 1만 원 단위로 반올림. 식사·리조트 이동 교통비는 미포함. 환율: ${FX_MALDIVES}`,
      ),
      food: estimate(
        { min: 30_000, max: 45_000 },
        ref1116("livingcost.org 말레 물가", "https://livingcost.org/cost/maldives/male"),
        `Numbeo 말레 페이지가 접속 한도로 열리지 않아 livingcost.org(2026-06-21 갱신) 값 사용. 최소=점심 메뉴 6.01달러×3+카푸치노 3.24달러+물 1L 0.38달러=21.65달러, 최대=점심 메뉴 6.01달러×2+레스토랑 2인 저녁 38.50달러의 절반+카푸치노 3.24달러=34.51달러. 1USD=1,362원으로 환산 후 5천 원 단위 반올림(29,487원→30,000원, 47,003원→45,000원). 말레·로컬섬 식당 기준이며 리조트 식사는 훨씬 비쌈. 환율: ${FX_MALDIVES}`,
      ),
      local: estimate(
        { min: 5_000, max: 10_000 },
        ref1116("livingcost.org 말레 물가 / Holidify 국립박물관 입장료", "https://livingcost.org/cost/maldives/male"),
        `최소=말레 대중교통 1회권 0.65달러×4회=2.60달러(약 3,541원)를 5천 원 단위로 올림. 최대=여기에 말레 국립박물관 성인 입장료 MVR 100(1MVR≈88.3원, 약 8,833원)을 더한 약 12,374원을 5천 원 단위 반올림. 입장료 출처: https://www.holidify.com/places/maldives/national-museum-maldives-sightseeing-10928.html . 리조트 왕복 이동(스피드보트·수상비행기)은 별도이며 공항 교통 안내에 요금을 적었습니다. 환율: ${FX_MALDIVES}`,
      ),
    },
    weather: normals(
      [[30.6, 26.0, 86.8], [31.0, 26.3, 37.9], [31.6, 26.8, 48.6], [31.9, 27.1, 127.2], [31.5, 26.6, 238.2], [31.1, 26.4, 146.1], [30.8, 25.9, 198.1], [30.7, 25.9, 193.2], [30.5, 25.7, 213.7], [30.5, 25.7, 245.4], [30.4, 25.5, 235.6], [30.4, 25.6, 212.2]],
      ref1116("WMO 기후평년값 1991~2020 · Hulhule (훌훌레, 벨라나 국제공항, WMO 43555) (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-2-WMO-Normals-9120/Maldives/CSV/Hulhule_43555.csv"),
      "verified",
      "1991~2020",
    ),
    bestMonths: [1, 2, 3],
    seasonNote: "일 년 내내 최고기온 30~32도의 열대 기후로, 월 강수량이 40~90mm 안팎으로 적은 1~3월 건기가 가장 쾌적하고 5~12월은 비가 잦은 우기입니다.",
    transport: estimate(
      [
        { route: "벨라나 국제공항 → 말레 시내", mode: "공항 페리 (MVR 15, 현금)", time: "약 10분" },
        { route: "벨라나 국제공항 → 말레 시내", mode: "택시 (시나말레 대교 경유, 말레 택시라인 기준 MVR 70) 또는 R3 버스 (MVR 10)", time: "약 15분" },
        { route: "벨라나 국제공항 → 리조트 섬", mode: "리조트 스피드보트 (공유 왕복 1인 약 100~200달러) 또는 수상비행기 (공유 왕복 1인 약 290~700달러)", time: "스피드보트 약 15~90분 / 수상비행기 약 15~45분" },
      ],
      ref1116("A Social Nomad 말레 공항 교통 안내", "https://asocialnomad.com/maldives/male-airport-to-male-city/"),
      "페리·R3 버스 요금과 페리 소요 시간은 A Social Nomad(2026-01-19 갱신). 택시 공항 요금 MVR 70은 The Standard 기사(2026-04-19, https://standard.mv/mtcc-rolls-out-online-booking-platform-as-male-taxi-line-introduces-fares/), 택시 소요 시간 약 15분은 여행 가이드 기준. 리조트 이동 요금·시간은 amaldives.com 2026년 가이드(https://amaldives.com/blog/maldives-transfer-guide, 2026-05-12) 기준이며 리조트별로 크게 다름.",
    ),
    foods: [
      { name: "가루디야", note: "참치를 끓인 맑은 생선 수프" },
      { name: "마스후니", note: "참치·코코넛·양파 무침 아침식" },
      { name: "비스 키미야", note: "참치·양배추 속 튀김 간식" },
    ],
    highlights: [
      { name: "수상 빌라 리조트", note: "라군 위 객실에서 즐기는 휴식" },
      { name: "하우스 리프 스노클링", note: "리조트 앞 산호초와 열대어 관찰" },
      { name: "수상비행기 환초 비행", note: "하늘에서 보는 산호섬 풍경" },
      { name: "말레 시내 산책", note: "금요 모스크·어시장·국립박물관" },
    ],
    scores: { food: 3, shopping: 1, sightseeing: 2, nature: 5, relaxation: 5, mobility: 2 },
  },
  cairo: {
    intro:
      "나일강을 끼고 펼쳐진 이집트의 수도 카이로는 수천 년 역사가 한 도시에 겹겹이 쌓인 곳입니다. 도심에서 조금만 벗어나면 기자의 대피라미드와 스핑크스가 사막 위에 모습을 드러내고, 이슬람 카이로의 골목과 시장에서는 오래된 일상의 활기를 느낄 수 있습니다. 고대 이집트 유물을 모은 박물관까지 더하면, 짧은 일정으로도 인류 문명의 시작을 눈으로 확인하는 여행이 됩니다.",
    recommendedNights: 5,
    minNights: 4,
    flightVia: "두바이",
    flightTime: estimate("약 17시간 30분", ref1116("KAYAK 인천→카이로 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Cairo-CAI"), "KAYAK 페이지에 '현재 인천국제공항 - 카이로 사이에는 직항편이 없습니다'라고 명시. 1회 경유 최단 평균 소요시간은 두바이(DXB) 경유 약 17시간 30분(뮌헨 약 17시간 57분, 도하 약 18시간 7분). 경유 비중은 아부다비 27%, 상하이 푸둥 21%, 두바이 19%, 도하 16% 순."),
    costs: {
      flight: estimate(
        { min: 800_000, max: 1_150_000 },
        ref1116("KAYAK 인천→카이로 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Cairo-CAI"),
        "KAYAK 왕복 '일반적인 금액' 803,607~1,149,542원을 1만 원 단위로 반올림. 직항 없음(1회 이상 경유).",
      ),
      stay: estimate(
        { min: 90_000, max: 155_000 },
        ref1116("HotelsCombined 카이로 숙소 요금", "https://www.hotelscombined.co.kr/Place/Cairo.htm"),
        `최저: 가장 저렴한 달(5월) 1박 평균 176,596원의 절반(88,298원)을 5천 원 단위로 반올림. 최고: 카이로 지역 숙소 평균 요금 311,316원/박의 절반(155,658원)을 5천 원 단위로 반올림. 2인 1실 기준 1인 몫. 환율: ${FX_CAIRO}`,
      ),
      food: estimate(
        { min: 20_000, max: 35_000 },
        ref1116("Wise 카이로 생활비(2026)", "https://wise.com/us/cost-of-living/egypt/cairo"),
        `Numbeo는 접속 차단(429)으로 열람 불가해 같은 형식의 Wise 2026 생활비 자료(USD) 사용, 1USD=1,336원 환산. 최소: 저렴한 식당 식사 $4.66×3 + 카푸치노 $1.78 + 생수 1.5L $0.20 ≈ 21,300원 → 2만 원. 최대: 저렴한 식당 $4.66×2 + 중급 식당 2인 3코스 $27.98의 절반 + 카푸치노 + 생수 ≈ 33,800원 → 3만 5천 원(5천 원 단위 반올림). 환율: ${FX_CAIRO}`,
      ),
      local: estimate(
        { min: 5_000, max: 20_000 },
        ref1116("이집트 관광유물부 기자 고원 입장료", "https://egymonuments.gov.eg/en/archaeological-sites/giza-plateau"),
        `최소: 카이로 메트로 23개역 이내 요금 15EGP×4회(60EGP≈1,500원, 2026년 3월 27일 개정 요금, Egyptian Streets https://egyptianstreets.com/2026/03/27/egypt-raises-train-and-metro-ticket-prices-starting-today/) + 피라미드 등 메트로가 닿지 않는 곳을 위한 약 10km 택시 1회(Wise 기본요금 $0.37+km당 $0.21×10 ≈ $2.47≈3,300원) ≈ 4,800원 → 5천 원. 최대: 여기에 기자 고원 외국인 성인 입장료 700EGP(≈17,400원, 1EGP≈24.9원)를 더한 약 22,200원을 5천 원 단위로 반올림해 2만 원. 피라미드 내부 입장은 별도(대피라미드 1,000EGP). 환율: ${FX_CAIRO}`,
      ),
    },
    weather: normals(
      [[18.9, 10.1, 4.8], [20.5, 11.0, 3.8], [23.8, 13.2, 6.3], [28.1, 15.9, 1.3], [32.2, 19.3, 0.2], [34.6, 22.2, 0], [35.0, 23.8, 0], [34.9, 24.3, 0], [33.4, 22.7, 0], [30.0, 20.0, 0.7], [24.9, 15.6, 4.3], [20.5, 11.7, 3.4]],
      ref1116("WMO 기후평년값 1991~2020 · CAIRO (A.P.) (WMO 62366, 카이로 국제공항) (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-1-WMO-Normals-9120/Egypt/CSV/CairoAP_62366.csv"),
      "verified",
      "1991~2020",
    ),
    bestMonths: [11, 12, 1, 2, 3],
    seasonNote: "11~3월은 낮 최고 19~25℃로 선선해 야외 유적 관람에 좋고, 6~9월은 낮 최고 35℃ 안팎의 무더위가 이어지며 연 강수량은 25mm 정도로 비가 거의 내리지 않습니다.",
    transport: estimate(
      [
        { route: "공항 → 다운타운(타흐리르 광장)", mode: "우버·카림 등 차량 호출(약 200~320EGP) 또는 미터 택시(약 80~150EGP)", time: "약 30~50분" },
        { route: "공항 → 기자 피라미드", mode: "우버(약 300~500EGP) 또는 미터 택시(약 150~250EGP)", time: "약 45~75분" },
        { route: "공항 → 다운타운", mode: "공항 셔틀 + 시내버스(약 5~15EGP)", time: "약 50~75분 이상" },
      ],
      ref1116("AirConnect 카이로 공항 택시 요금 안내(2026년 초 기준)", "https://airconnect.live/en/airports/cairo-airport-taxi-cost"),
      "택시·우버 요금과 시간은 AirConnect(2026년 초 기준), 버스 요금·시간은 Wego 블로그(2026년 7월 16일 갱신, https://blog.wego.com/cairo-airport-transfer/) 기준. 공항과 직결된 메트로는 없음. 비공식 여행 정보라 앱 견적 확인 권장.",
    ),
    foods: [
      { name: "코샤리", note: "쌀·면·렌틸콩에 토마토소스" },
      { name: "풀 메담마스", note: "푹 삶은 잠두콩 아침 요리" },
      { name: "타메이야", note: "잠두콩으로 만든 이집트식 팔라펠" },
    ],
    highlights: [
      { name: "기자 피라미드와 스핑크스", note: "사막 위 고대 7대 불가사의" },
      { name: "대이집트 박물관(GEM)", note: "투탕카멘 유물을 모은 대형 박물관" },
      { name: "칸 엘 칼릴리 시장", note: "이슬람 카이로의 오래된 시장 골목" },
      { name: "나일강 펠루카", note: "돛단배로 즐기는 해 질 녘 나일강" },
    ],
    scores: { food: 3, shopping: 3, sightseeing: 5, nature: 2, relaxation: 2, mobility: 2 },
  },
  abudhabi: {
    intro:
      "아부다비는 아랍에미리트의 수도로, 순백의 대리석 돔이 늘어선 셰이크 자이드 그랜드 모스크가 도시를 대표합니다. 사디야트 섬에는 바다 위에 떠 있는 듯한 돔 지붕의 루브르 아부다비가, 야스 섬에는 테마파크와 F1 서킷이 모여 있어 문화와 레저를 함께 즐길 수 있습니다. 두바이보다 차분한 분위기 속에서 해변과 코니시 산책을 여유롭게 누리기 좋습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 10시간 15분", ref1116("KAYAK 인천→아부다비 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Abu-Dhabi-AUH"), "KAYAK '평균 소요 시간은 10시간 15분' (에티하드항공 직항)"),
    costs: {
      flight: estimate(
        { min: 820_000, max: 1_300_000 },
        ref1116("KAYAK 인천→아부다비 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Abu-Dhabi-AUH"),
        "KAYAK 왕복 '일반적인 금액' 819,655~1,303,540원을 만 원 단위 반올림 (직항만은 861,997~1,321,696원)",
      ),
      stay: estimate(
        { min: 80_000, max: 135_000 },
        ref1116("HotelsCombined 아부다비 호텔 요금", "https://www.hotelscombined.co.kr/Place/Abu_Dhabi.htm"),
        `알 와흐다 지역 보통 1박 158,525원(지역 페이지)의 절반 ~ 4성급 1박 보통 269,443원(HotelsCombined 홀리데이 인 아부다비 페이지 https://www.hotelscombined.co.kr/Hotel/Holiday_Inn_Abu_Dhabi.htm)의 절반, 5,000원 단위 반올림 환율: ${FX_ABUDHABI}`,
      ),
      food: estimate(
        { min: 40_000, max: 75_000 },
        ref1116("Livingcost 아부다비 생활비", "https://livingcost.org/cost/united-arab-emirates/abu-dhabi"),
        `저가 식당 3끼+커피 ~ 저가 식당 2끼+중급 식당 1끼+커피. 점심 메뉴 $8.11, 2인 저녁 $67.90(1인 $33.95), 카푸치노 $5.69 → $30.02~$55.86 원화 환산 후 5,000원 단위 반올림 (Numbeo 접속 차단으로 대체 출처, 2026-06-21 갱신) 환율: ${FX_ABUDHABI}`,
      ),
      local: estimate(
        { min: 5_000, max: 30_000 },
        ref1116("위키보이지 자이드 국제공항 · 루브르 아부다비 입장료(트립위스)", "https://en.wikivoyage.org/wiki/Zayed_International_Airport"),
        `버스 4회(기본요금 AED 2+km당 AED 0.05, 1회 약 AED 2.5 가정 → AED 10≈3,637원) ~ 여기에 루브르 아부다비 성인 입장권 AED 70(https://tripwis.com/louvre-museum-in-abu-dhabi/, 2026-03 갱신) 추가. 5,000원 단위 반올림. 셰이크 자이드 그랜드 모스크는 2026년 9월부터 외국인 관광객 AED 10 유료(공식 FAQ https://szgmc.gov.ae/en/FAQs). 1AED=363.69원 환율: ${FX_ABUDHABI}`,
      ),
    },
    weather: normals(
      [[24.5, 13.8, 12.5], [26.5, 15.0, 8.1], [29.7, 17.5, 12.9], [35.0, 21.1, 5.2], [39.6, 24.6, 0.3], [41.4, 27.0, 0.0], [42.5, 29.7, 0.7], [43.4, 30.2, 0.1], [40.9, 27.4, 0.0], [36.6, 23.7, 0.2], [31.0, 19.6, 2.4], [26.5, 15.7, 7.8]],
      ref1116("WMO 기후평년값 1991~2020 · 아부다비 국제공항 관측소 (WMO 41217) (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-2-WMO-Normals-9120/UAE/CSV/AbuDhabiIntlAirport_41217.csv"),
      "verified",
      "1991~2020",
    ),
    bestMonths: [11, 12, 1, 2, 3],
    seasonNote: "11~3월은 낮 최고 24~31℃로 야외 관광하기 좋지만, 5~9월은 낮 최고 40℃를 넘는 혹서기이며 연 강수량은 50mm 남짓으로 비가 거의 오지 않습니다.",
    transport: estimate(
      [
        { route: "자이드 국제공항 → 알 자히야(시내 중심)", mode: "A1 공항버스 (AED 4, 하필라트 교통카드 필요)", time: "약 50분" },
        { route: "자이드 국제공항 → 시내 중심", mode: "미터 택시 (기본 AED 25 + km당 AED 1.6~1.69, 시내까지 약 AED 60~80)", time: "약 30~40분" },
        { route: "자이드 국제공항 → 야스 섬", mode: "택시·차량 호출 (약 AED 30~50)", time: "약 10~15분" },
      ],
      ref1116("위키보이지 자이드 국제공항 · 아부다비 관광청 교통 안내", "https://en.wikivoyage.org/wiki/Zayed_International_Airport"),
      "A1 요금·택시 요금·소요 시간은 위키보이지, 야스 섬 택시 요금·시간은 아부다비 관광청(https://visitabudhabi.ae/en/plan-your-trip/island-transportation-abu-dhabi), A1 소요 시간은 Rome2Rio(https://www.rome2rio.com/s/Zayed-International-Airport-Terminal-A/Al-Zahiyah) 기준",
    ),
    foods: [
      { name: "하리스", note: "밀과 고기를 오래 끓인 전통 죽" },
      { name: "살로나", note: "채소와 고기를 넣은 향신료 스튜" },
      { name: "발랄리트", note: "달콤한 국수에 오믈렛을 얹은 아침" },
    ],
    highlights: [
      { name: "셰이크 자이드 그랜드 모스크", note: "흰 대리석 돔과 화려한 내부 장식의 대모스크" },
      { name: "루브르 아부다비", note: "사디야트 섬의 빛이 쏟아지는 돔 미술관" },
      { name: "야스 섬", note: "페라리 월드 등 테마파크와 F1 서킷" },
      { name: "카스르 알 와탄", note: "내부를 둘러볼 수 있는 대통령궁" },
    ],
    scores: { food: 3, shopping: 4, sightseeing: 4, nature: 3, relaxation: 4, mobility: 3 },
  },
  doha: {
    intro:
      "도하는 걸프만을 따라 초승달처럼 휘어진 코니시 해안 산책로를 중심으로 펼쳐진 카타르의 수도입니다. 이오 밍 페이가 설계한 이슬람 예술 박물관과 사막 장미를 닮은 카타르 국립박물관 같은 건축물이 볼거리이고, 저녁이면 수크 와키프의 골목에서 향신료와 매 시장 같은 전통 풍경을 만날 수 있습니다. 시내에서 차로 조금만 벗어나면 모래언덕이 바다와 맞닿는 남부 내해(코르 알 우다이드) 사막 투어도 즐길 수 있습니다.",
    recommendedNights: 3,
    minNights: 2,
    flightTime: estimate("약 10시간 30분", ref1116("KAYAK 인천→도하 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Doha-Hamad-Intl-DOH"), "KAYAK 기준 카타르항공 직항 평균 10시간 30분(주 약 8회 운항). 1회 경유 최단은 아부다비 경유 14시간 7분"),
    costs: {
      flight: estimate(
        { min: 900_000, max: 1_300_000 },
        ref1116("KAYAK 인천→도하 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Doha-Hamad-Intl-DOH"),
        "KAYAK '일반적인 금액' 904,213~1,298,294원을 1만 원 단위로 반올림 (직항 평균 왕복 1,121,843원)",
      ),
      stay: estimate(
        { min: 60_000, max: 135_000 },
        ref1116("HotelsCombined 도하 호텔 요금", "https://www.hotelscombined.co.kr/Place/Doha.htm"),
        `가장 저렴한 달(8월) 평균 118,831원 ~ 도하 숙소 전체 평균 267,837원/박의 절반(2인 1실 기준 1인 몫), 5천 원 단위 반올림. 등급별 평균은 페이지에 없음 환율: ${FX_DOHA}`,
      ),
      food: estimate(
        { min: 50_000, max: 85_000 },
        ref1116("Livingcost 도하 생활비", "https://livingcost.org/cost/qatar/doha"),
        `저가 식당 3끼+커피·생수 ~ 저가 식당 2끼+중급 식당 1끼+커피. 점심 메뉴 $10.1, 2인 저녁 $74.8(1인 $37.4), 카푸치노 $5.59, 생수 1L $0.35 → $36.24~$63.19 원화 환산 후 5,000원 단위 반올림 (Numbeo 접속 차단으로 대체 출처, 2026-06-21 갱신) 환율: ${FX_DOHA}`,
      ),
      local: estimate(
        { min: 5_000, max: 15_000 },
        ref1116("카타르 리빙 도하 메트로 안내 · 카타르 국립박물관 입장료 안내", "https://www.qatarliving.com/en/article/doha-metro-guide-getting-around-cool-summer"),
        `도하 메트로 스탠더드 1일 최대 요금(데이패스) QAR 6≈2,202원 ~ 여기에 카타르 국립박물관 비거주자 성인 QAR 25(카타르 리빙 2026.10.7 기사)를 더한 QAR 31≈11,376원, 각각 5천 원 단위 올림. 1QAR=366.96원(x-rates, 2026-11-16) 환율: ${FX_DOHA}`,
      ),
    },
    weather: normals(
      [[23, 15, 10], [24, 15, 10], [28, 18, 11], [33, 23, 6], [39, 28, 3], [42, 30, 0], [42, 32, 2], [41, 31, 2], [39, 29, 2], [36, 26, 6], [30, 22, 17], [25, 17, 12]],
      ref1116("Climate-Zone 도하 기후 (NOAA 일별 관측 기반 1991~2020 평년값)", "https://www.climate-zone.com/climate/qa/doha/"),
      "estimate",
      "1991~2020",
    ),
    bestMonths: [11, 12, 1, 2, 3],
    seasonNote: "11~3월은 낮 최고 23~30℃로 야외 활동하기 좋지만, 5~9월은 낮 최고 39~42℃의 무더위가 이어지고 비는 겨울철에 조금 내리는 정도입니다.",
    transport: estimate(
      [
        { route: "하마드 국제공항 1터미널역 → 므셰이레브(시내 중심)", mode: "도하 메트로 레드라인 (스탠더드 QAR 2, 골드클럽 QAR 10)", time: "약 25~35분" },
        { route: "하마드 국제공항 → 수크 와키프·므셰이레브·웨스트베이", mode: "카르와 택시 (공항 기본요금 QAR 25, 시내까지 약 QAR 35~70)", time: "약 15~25분 (교통 상황에 따라 다름)" },
      ],
      ref1116("카타르 리빙 하마드 공항 교통 안내 · Nomado 도하 교통 가이드", "https://www.qatarliving.com/en/article/airport-transport-qatar-hamad-airport"),
      "노선·요금은 카타르 리빙(2026.7.29) 기준, 소요 시간은 Nomado 가이드(https://www.nomadotravel.app/en/guides/getting-around-doha) 기준. 택시 요금은 두 출처의 추정치(QAR 35~60, 40~70)를 합친 범위",
    ),
    foods: [
      { name: "하리스", note: "밀과 고기를 오래 끓인 걸쭉한 죽" },
      { name: "타리드", note: "얇은 빵을 고기·채소 스튜에 적신 요리" },
      { name: "발랄리트", note: "달콤한 국수 위에 달걀부침을 올린 아침" },
    ],
    highlights: [
      { name: "이슬람 예술 박물관", note: "아치 너머로 웨스트베이 야경이 보이는 박물관" },
      { name: "수크 와키프", note: "향신료·매 시장이 있는 전통 시장 골목" },
      { name: "카타르 국립박물관", note: "사막 장미를 본뜬 건물과 카타르 역사 전시" },
      { name: "내해(코르 알 우다이드) 사막 투어", note: "모래언덕이 바다와 만나는 남부 사막 드라이브" },
    ],
    scores: { food: 3, shopping: 4, sightseeing: 4, nature: 3, relaxation: 4, mobility: 4 },
  },
  almaty: {
    intro:
      "만년설을 인 톈산 산맥 자락에 자리한 알마티는 가로수 길과 소련 시대 건축, 활기찬 시장이 어우러진 카자흐스탄의 옛 수도입니다. 시내에서 차로 한 시간 남짓이면 메데우·심불락의 산악 리조트와 청록빛 빅 알마티 호수에 닿고, 조금 더 멀리 차린 협곡까지 당일로 다녀올 수 있습니다. 도시 여행과 대자연을 한 번에 즐기고 싶은 여행자에게 잘 맞는 곳입니다.",
    recommendedNights: 5,
    minNights: 3,
    flightTime: estimate("약 7시간 10분", ref1116("KAYAK 인천→알마티 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Almaty-ALA"), "KAYAK 노선 페이지에 표시된 아스타나항공 직항편 평균 소요 시간(7시간 10분)입니다. 검색 결과에는 이스타항공 직항편(약 7시간 15분)도 보입니다."),
    costs: {
      flight: estimate(
        { min: 680_000, max: 1_000_000 },
        ref1116("KAYAK 인천→알마티 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Almaty-ALA"),
        "KAYAK에 표시된 왕복 '일반적인 금액' 684,200원~1,004,269원을 1만 원 단위로 반올림했습니다. 가장 저렴한 달은 6월(왕복 중앙값 약 68만 원)로 안내됩니다.",
      ),
      stay: estimate(
        { min: 100_000, max: 130_000 },
        ref1116("호텔스컴바인 알마티 호텔", "https://www.hotelscombined.co.kr/Place/Almaty.htm"),
        `호텔스컴바인 기준 알마티 숙소 가장 저렴한 달(6월) 평균 201,120원~전체 평균 260,175원(2026년 11월 12일 업데이트)을 2인 1실 기준으로 보고 절반을 1인 1박 요금으로 계산한 뒤 5천 원 단위로 반올림했습니다. 고급 호텔 비중이 높아 평균이 높게 잡히며, 3성급 이하 숙소를 고르면 더 저렴할 수 있습니다. 환율: ${FX_ALMATY}`,
      ),
      food: estimate(
        { min: 40_000, max: 50_000 },
        ref1116("Livingcost 알마티 생활비", "https://livingcost.org/cost/kazakhstan/almaty"),
        `Numbeo 접속이 제한되어 Livingcost(2026년 6월 21일 업데이트) 자료를 사용했습니다. 최소는 점심 메뉴 3회($8.96×3)+카푸치노($2.82)+생수 1L($0.60)=$30.30, 최대는 점심 메뉴 2회+2인 레스토랑 저녁($35.8)의 절반+카푸치노=$38.64입니다. 1달러=1,335원으로 환산해 5천 원 단위로 반올림했습니다. 환율: ${FX_ALMATY}`,
      ),
      local: estimate(
        { min: 5_000, max: 25_000 },
        ref1116("카즈인폼 심불락 요금 기사", "https://www.inform.kz/ru/shimbulak-vvel-differentsirovannie-tarifi-a9e2ba"),
        `알마티 시내버스 요금은 1회 120텡게(zakon.kz, 2026년 9월 16일 보도, 현금 결제 불가)로, 하루 4회 탑승 시 480텡게(약 1,400원)이며 최소 표기 단위인 5천 원으로 올려 표시했습니다. 최대는 여기에 메데우~심불락 곤돌라 왕복권(성인 8,000텡게, 2025~2026 시즌)을 더한 약 25,400원을 5천 원 단위로 반올림했습니다. 1텡게=약 3.0원으로 환산했습니다. 환율: ${FX_ALMATY}`,
      ),
    },
    weather: normals(
      [[0.5, -8.1, 34.7], [2.8, -6.2, 42.6], [10.1, 0.0, 72.4], [17.9, 6.8, 112.4], [22.9, 11.5, 98.7], [27.9, 16.4, 59.0], [30.5, 18.6, 42.9], [29.7, 17.4, 33.5], [24.5, 12.0, 27.8], [16.9, 5.4, 49.8], [8.2, -0.9, 55.3], [2.1, -6.0, 44.3]],
      ref1116("WMO 기후평년값 1991~2020 · 알마티 OGMS 관측소 (WMO 36870, 해발 약 847m) (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-2-WMO-Normals-9120/Kazakhstan/CSV/ALMATYOGMS_36870.csv"),
      "verified",
      "1991~2020",
    ),
    bestMonths: [5, 6, 9],
    seasonNote: "평균 최고기온이 20~28도 안팎인 5·6·9월이 산행과 근교 여행에 쾌적하며, 4~5월은 월 강수량이 100mm 안팎으로 가장 많고 12~2월은 평균 최저기온이 영하 6~8도까지 내려갑니다.",
    transport: estimate(
      [
        { route: "공항 → 시내(라임베크 바티르 거리 방면)", mode: "시내버스 92번 (1회 120텡게, 오나이 교통카드·앱 결제)", time: "약 25분(교통 상황에 따라 더 걸림)" },
        { route: "공항 → 시내 각지", mode: "택시·호출 앱(얀덱스 고 등)", time: "약 20분(약 16km)" },
      ],
      ref1116("Rome2rio 알마티 공항→시내", "https://www.rome2rio.com/s/Almaty-Airport-ALA/Almaty"),
      "소요 시간은 Rome2rio(버스 23분, 택시 17분) 기준이며 출퇴근 시간에는 더 걸립니다. 공항 경유 노선(92번, 야간 3번)은 카자흐스탄 관광 안내 사이트 Welcome.kz(https://welcome.kz/en/info-cities/almaty/airport), 버스 요금은 zakon.kz 보도를 따랐습니다. 외교부는 공항 입구에서 호객하는 무허가 택시를 피하고 앱 택시를 이용할 것을 권고합니다.",
    ),
    foods: [
      { name: "베쉬바르막", note: "삶은 고기와 넓적한 면 요리" },
      { name: "플로프", note: "고기·당근을 넣은 볶음밥" },
      { name: "샤슬릭", note: "숯불에 구운 꼬치구이" },
    ],
    highlights: [
      { name: "메데우·심불락", note: "곤돌라로 오르는 설산 산악 리조트" },
      { name: "빅 알마티 호수", note: "톈산 계곡 속 청록빛 고산 호수" },
      { name: "차린 협곡", note: "붉은 암벽이 이어지는 당일치기 협곡" },
      { name: "판필로프 공원·젠코프 성당", note: "목조 정교회 성당이 있는 도심 공원" },
    ],
    scores: { food: 3, shopping: 3, sightseeing: 3, nature: 5, relaxation: 3, mobility: 3 },
  },
  tashkent: {
    intro:
      "우즈베키스탄의 수도 타슈켄트에 머물며 고속열차 아프로시욥을 타고 옛 실크로드 도시 사마르칸트까지 다녀오는 여정입니다. 레기스탄 광장과 샤히 진다의 푸른 타일 건축을 보고, 타슈켄트에서는 시끌벅적한 바자르와 역마다 장식이 다른 지하철을 구경할 수 있습니다. 갓 지은 플로프와 화덕에서 구운 빵처럼 소박하고 든든한 음식도 여행의 즐거움입니다.",
    recommendedNights: 5,
    minNights: 3,
    flightTime: estimate("약 7시간 23분", ref1116("카약 인천-타슈켄트 노선", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Tashkent-TAS"), "카약 노선 페이지에 우즈베키스탄항공 등의 직항편이 안내되어 있으며, 평균 소요 시간 7시간 23분을 그대로 옮겼습니다."),
    costs: {
      flight: estimate(
        { min: 680_000, max: 930_000 },
        ref1116("카약 인천-타슈켄트 노선", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Tashkent-TAS"),
        "카약에 나온 왕복 '일반적인 금액' 677,305원~933,672원을 만 원 단위로 반올림했습니다.",
      ),
      stay: estimate(
        { min: 65_000, max: 105_000 },
        ref1116("호텔스컴바인 타슈켄트", "https://www.hotelscombined.co.kr/Place/Tashkent.htm"),
        `2인 1실 기준으로 가장 저렴한 달(1월)의 평균 127,026원과 연평균 209,035원을 각각 절반으로 나눠 1인 1박 요금을 구한 뒤 5천 원 단위로 반올림했습니다. 가장 비싼 4월에는 평균이 391,451원까지 오릅니다. 환율: ${FX_TASHKENT}`,
      ),
      food: estimate(
        { min: 25_000, max: 40_000 },
        ref1116("Livingcost 타슈켄트 물가", "https://livingcost.org/cost/uzbekistan/tashkent"),
        `Numbeo 접속이 막혀 Livingcost 자료를 썼습니다. 최소는 점심 세트 3끼(각 5.84달러)에 카푸치노(2.39달러)와 생수 1L(0.30달러)를 더한 20.21달러, 최대는 점심 세트 2끼와 2인 레스토랑 저녁(33.70달러)의 절반, 카푸치노를 더한 30.92달러입니다. 원화로 바꾼 뒤 5천 원 단위로 반올림했습니다. 환율: ${FX_TASHKENT}`,
      ),
      local: estimate(
        { min: 5_000, max: 35_000 },
        ref1116("UzDaily 타슈켄트 대중교통 요금", "https://www.uzdaily.uz/en/tashkent-approves-new-public-transport-fares-from-1-october/"),
        `2026년 10월 1일부터 지하철 1회 요금은 교통카드 2,500숨, 현금 3,000숨입니다. 최소는 카드로 4회 탄 10,000숨(약 1,100원)인데, 5천 원 단위로 반올림하면 0원이 되어 5천 원으로 올려 잡았습니다. 최대는 여기에 아프로시욥 고속열차 타슈켄트→사마르칸트 편도 이코노미석 311,000숨(2026년 2월 인상 요금, kun.uz 보도)을 더한 321,000숨(약 35,980원)을 5천 원 단위로 반올림했습니다. 왕복이면 열차 요금이 두 배가 됩니다. 환율: ${FX_TASHKENT}`,
      ),
    },
    weather: normals(
      [[7.3, -1.2, 54.9], [9.7, 0.2, 72.1], [16.2, 5.5, 66.4], [22.3, 10.1, 63.3], [28.1, 14.3, 41.1], [33.6, 18.5, 16.8], [36.0, 20.1, 3.4], [34.8, 18.4, 2.1], [29.6, 13.4, 4.6], [22.2, 8.3, 23.7], [14.2, 3.7, 51.2], [8.7, -0.1, 58.4]],
      ref1116("WMO 기후평년값 1991~2020 · 타슈켄트 (WMO 38457) (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-2-WMO-Normals-9120/Uzbekistan/CSV/Tashkent_38457.csv"),
      "verified",
      "1991~2020",
    ),
    bestMonths: [4, 5, 9, 10],
    seasonNote: "4~5월과 9~10월은 낮 최고기온이 22~30도 안팎으로 걷기 좋고, 7~8월은 비가 거의 없지만 낮 기온이 35도 안팎까지 올라 한낮 관광이 힘듭니다.",
    transport: estimate(
      [
        { route: "타슈켄트 공항 → 시내 중심", mode: "얀덱스 고(Yandex Go) 등 차량 호출 앱, 약 40,000~70,000숨", time: "약 20~40분" },
        { route: "타슈켄트 공항 → 시내(지하철역 환승)", mode: "시내버스 67번·40번 등, 1회 2,000~3,000숨 수준", time: "약 40~60분" },
        { route: "타슈켄트 공항 → 시내 중심", mode: "공항 택시(사전 흥정 필요), 약 80,000~150,000숨", time: "약 20~40분" },
        { route: "타슈켄트역 → 사마르칸트역", mode: "아프로시욥 고속열차, 이코노미석 편도 311,000숨", time: "약 2시간 18분~2시간 30분" },
      ],
      ref1116("AirConnect 타슈켄트 공항 교통 안내", "https://airconnect.live/en/airports/tashkent-airport-transport-guide"),
      "공항-시내 요금과 시간은 AirConnect 안내(2026년 7월 갱신)를, 버스 노선은 Cestee 안내(https://www.cestee.com/airport/tashkent-tas/transport)를 참고했습니다. 2026년 10월부터 시내버스 요금은 교통카드 2,500숨, 현금 3,000숨입니다. 아프로시욥 소요 시간은 Advantour 시간표(https://www.advantour.com/uzbekistan/trains/afrosiyob.htm), 요금은 kun.uz 보도(https://kun.uz/en/news/2026/01/16/uzbekistan-railways-raises-train-fares-again-from-february-1) 기준입니다.",
    ),
    foods: [
      { name: "플로프(오시)", note: "고기·당근을 넣고 지은 기름진 볶음밥" },
      { name: "삼사", note: "화덕에 구운 고기 파이" },
      { name: "샤슬릭", note: "숯불에 구운 양고기 꼬치" },
    ],
    highlights: [
      { name: "레기스탄 광장", note: "사마르칸트의 세 마드라사가 둘러싼 광장" },
      { name: "샤히 진다 영묘군", note: "푸른 타일 영묘가 이어진 사마르칸트의 길" },
      { name: "초르수 바자르", note: "타슈켄트의 둥근 지붕 전통 시장" },
      { name: "타슈켄트 지하철", note: "역마다 장식이 다른 지하철" },
    ],
    scores: { food: 4, shopping: 2, sightseeing: 5, nature: 2, relaxation: 2, mobility: 3 },
  },
  xian: {
    intro:
      "시안은 진시황의 병마용과 당나라 장안성의 흔적이 남아 있는 중국 고대 왕조의 수도입니다. 도심을 네모나게 감싼 명대 성벽 위를 자전거로 달리고, 해가 지면 회족 거리의 노점에서 양고기 꼬치와 국수를 맛보며 실크로드의 출발점다운 분위기를 느낄 수 있습니다. 대안탑과 종루 같은 랜드마크가 도심 가까이 모여 있어 역사 유적과 먹거리를 함께 즐기기 좋은 도시입니다.",
    recommendedNights: 4,
    minNights: 3,
    arrivalAirport: "시안 셴양 국제공항",
    flightTime: estimate("약 3시간 28분", ref1116("KAYAK 인천→시안 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Xian-Xianyang-XIY"), "KAYAK 페이지 기준 인천-시안 셴양 직항 평균 소요시간 3시간 28분. 대한항공·중국동방항공·아시아나항공이 주 약 19회(하루 2~3편) 직항을 운항합니다."),
    costs: {
      flight: estimate(
        { min: 390_000, max: 560_000 },
        ref1116("KAYAK 인천→시안 노선 페이지", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Xian-Xianyang-XIY"),
        "KAYAK 왕복 '일반적인 금액'(최근 12개월 검색 기준) 386,582~556,271원을 1만 원 단위로 반올림했습니다.",
      ),
      stay: estimate(
        { min: 55_000, max: 75_000 },
        ref1116("HotelsCombined 시안 숙소 요금", "https://www.hotelscombined.co.kr/Place/Xian.htm"),
        `최저: 가장 저렴한 달(12월) 1박 평균 107,947원의 절반(53,974원)을 5천 원 단위로 반올림. 최고: 시안 지역 숙소 평균 요금 150,656원/박의 절반(75,328원)을 5천 원 단위로 반올림. 2인 1실 기준 1인 몫이며, 가장 비싼 달(5월)은 평균 337,680원까지 오릅니다. 환율: ${FX_XIAN}`,
      ),
      food: estimate(
        { min: 15_000, max: 20_000 },
        ref1116("Livingcost 시안 생활비", "https://livingcost.org/cost/china/xi-an"),
        `Numbeo는 접속 차단(429)으로 열람하지 못해 Livingcost 자료를 사용했습니다. 최저: 점심 메뉴 3끼(2.94달러×3)+카푸치노 2.09달러+물 1L 0.37달러=11.28달러(약 15,063원). 최고: 점심 메뉴 2끼(5.88달러)+레스토랑 2인 저녁 17.7달러의 절반(8.85달러)+카푸치노 2.09달러=16.82달러(약 22,461원). 각각 5천 원 단위로 반올림했습니다. 환율: ${FX_XIAN}`,
      ),
      local: estimate(
        { min: 5_000, max: 25_000 },
        ref1116("진시황제릉박물원 공식 매표 안내", "https://www.bmy.com.cn/jingtai/bmyweb/ticketing.html"),
        `시안 지하철은 거리 비례제로 6km 이내 2위안, 이후 구간별로 1위안씩 오릅니다(서우후 보도 2025.9.26, https://m.sohu.com/a/938853287_681384/). 최저: 시내 지하철 4회(회당 2~4위안, 8~16위안≈1,600~3,200원)를 최소 단위인 5천 원으로 올렸습니다. 최고: 지하철 16위안+병마용(진시황제릉박물원) 성인 입장료 120위안=136위안(약 27,234원)을 5천 원 단위로 반올림했습니다. 환율: ${FX_XIAN}`,
      ),
    },
    weather: normals(
      [[4.9, -3.1, 5.5], [9.2, 0.3, 9.0], [16.6, 6.1, 18.5], [23.0, 11.6, 35.4], [27.6, 16.4, 58.7], [32.1, 21.0, 64.6], [32.8, 23.4, 84.9], [30.9, 22.2, 90.9], [25.4, 17.3, 97.3], [19.7, 11.5, 52.5], [12.9, 4.8, 21.9], [6.8, -1.5, 2.9]],
      ref1116("WMO 기후평년값 1991~2020 · 징허(Jinghe, WMO 57131, 시안시 북부) (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-2-WMO-Normals-9120/China/CSV/JINGHE_57131.csv"),
      "verified",
      "1991~2020",
    ),
    bestMonths: [4, 5, 10],
    seasonNote: "평균 최고기온이 20도 안팎인 4~5월과 10월이 걷기 좋고, 6~8월은 30도를 넘는 더위가, 7~9월은 비가 잦은 편입니다.",
    transport: estimate(
      [
        { route: "시안 셴양 국제공항 → 베이커잔(14호선) → 종루(2호선 환승)", mode: "지하철 14호선+2호선, 7~10위안", time: "약 60~70분" },
        { route: "시안 셴양 국제공항 → 종루·시안역·남문", mode: "공항버스, 25위안", time: "약 60~90분" },
        { route: "시안 셴양 국제공항 → 시내 중심", mode: "택시, 약 120~150위안", time: "약 40~60분" },
      ],
      ref1116("Trip.com 시안 공항→시내 교통 안내", "https://my.trip.com/guide/transport/xian-airport-to-city.html"),
      "공항은 시안 도심에서 약 40km 떨어진 셴양시에 있습니다. 지하철은 06:00~23:00 운행, 공항버스는 20~30분 간격으로 운행하며 택시는 공식 승차장에서 24시간 이용할 수 있습니다(Trip.com 안내 기준).",
    ),
    foods: [
      { name: "뱡뱡면", note: "넓적한 수타면에 고추기름 듬뿍" },
      { name: "양러우파오모", note: "빵을 뜯어 넣은 양고기 탕" },
      { name: "러우자모", note: "고기를 끼운 중국식 버거" },
    ],
    highlights: [
      { name: "병마용", note: "진시황릉을 지키는 흙 병사 군단" },
      { name: "시안 성벽", note: "성벽 위를 자전거로 한 바퀴" },
      { name: "회족 거리", note: "양꼬치·국수 노점이 늘어선 먹자골목" },
      { name: "대안탑", note: "당나라 현장법사와 인연 깊은 불탑" },
    ],
    scores: { food: 5, shopping: 3, sightseeing: 5, nature: 2, relaxation: 2, mobility: 3 },
  },
  sanya: {
    intro:
      "하이난섬 남쪽 끝에 자리한 싼야는 야룽베이, 싼야베이, 하이탕베이 같은 해변을 따라 리조트가 늘어선 열대 휴양지입니다. 낮에는 해변과 리조트 수영장에서 쉬고, 하이탕베이의 대형 면세점에서 쇼핑을 즐기거나 난산 문화관광구와 톈야하이자오에 들러 볼 수 있습니다. 바쁜 관광보다 느긋한 휴식을 원하는 여행에 잘 어울립니다.",
    recommendedNights: 4,
    minNights: 3,
    flightVia: "지난",
    flightTime: estimate("약 6시간 45분", ref1116("카약 인천-싼야 노선", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Sanya-SYX"), "카약 노선 페이지에 '현재 인천국제공항 - 싼야 사이에는 직항편이 없습니다'라고 안내되어 있습니다. 가장 짧은 일정은 산둥항공 편 6시간 45분(인천→싼야)인데, 이 편은 같은 편명으로 지난을 거쳐 가는 경유편입니다. 소요 시간은 지난 기착 시간을 포함한 값입니다."),
    costs: {
      flight: estimate(
        { min: 290_000, max: 400_000 },
        ref1116("카약 인천-싼야 노선", "https://www.kayak.co.kr/flight-routes/Seoul-Incheon-Intl-ICN/Sanya-SYX"),
        "카약에 표시된 왕복 '일반적인 금액' 292,971원~401,399원을 만 원 단위로 반올림했습니다. 같은 페이지 기준으로 가장 저렴한 달은 6월이고 가장 비싼 달은 2월입니다(2026년 11월 16일 확인).",
      ),
      stay: estimate(
        { min: 115_000, max: 155_000 },
        ref1116("호텔스컴바인 싼야 숙소", "https://www.hotelscombined.co.kr/Place/Sanya.htm"),
        `2인 1실 기준 1박 요금의 절반을 1인 숙박비로 잡았습니다. 최저값은 가장 저렴한 달(11월) 평균 230,932원, 최고값은 연중 전체 평균 310,486원을 각각 반으로 나눈 뒤 5천 원 단위로 반올림했습니다(요금 데이터 2026년 11월 12일 업데이트). 지역별 평균은 싼야베이 약 152,352원, 야룽베이 약 194,613원, 하이탕베이 약 537,398원으로 차이가 크니, 하이탕베이 고급 리조트에 묵는다면 예산을 더 넉넉히 잡으세요. 환율: ${FX_SANYA}`,
      ),
      food: estimate(
        { min: 15_000, max: 25_000 },
        ref1116("Livingcost 싼야 생활비", "https://livingcost.org/cost/china/sanya"),
        `Numbeo 접속이 제한되어 Livingcost의 싼야 물가(달러 표기)를 썼습니다. 최저값은 저렴한 식사 3끼(2.58달러×3)+카푸치노(1.85달러)+생수 1L(0.40달러)=9.99달러, 최고값은 저렴한 식사 2끼+2인 레스토랑 저녁(22달러)의 절반+카푸치노=18.01달러입니다. 1달러=1,335원으로 환산하고 5천 원 단위로 반올림했습니다. 환율: ${FX_SANYA}`,
      ),
      local: estimate(
        { min: 5_000, max: 30_000 },
        ref1116("Livingcost 싼야 생활비", "https://livingcost.org/cost/china/sanya"),
        `최저값은 시내버스 2회(1회 1.18달러, Livingcost 기준)=2.36달러(약 3,150원)입니다. 최고값은 여기에 난산 문화관광구 성수기(11월~4월) 성인 입장료 124위안(약 24,830원, China Educational Tours 안내 기준)을 더했습니다. 1달러=1,335원, 1위안=200원으로 환산하고 5천 원 단위로 반올림했습니다. 공항이나 리조트 사이를 택시로 이동하면 비용이 더 듭니다. 환율: ${FX_SANYA}`,
      ),
    },
    weather: normals(
      [[26.6, 19.6, 6.2], [27.3, 20.6, 13.5], [29.1, 22.8, 20.9], [31.1, 25.0, 50.7], [32.4, 26.5, 131.0], [32.5, 26.5, 181.7], [32.0, 26.9, 211.7], [31.9, 26.2, 227.1], [31.7, 25.4, 248.5], [30.9, 24.2, 235.9], [29.6, 22.7, 74.3], [27.3, 20.4, 16.0]],
      ref1116("위키백과 싼야 기후표 (중국 기상청 1991~2020 평년값 인용, 해발 6m 관측소)", "https://en.wikipedia.org/wiki/Sanya"),
      "estimate",
      "1991~2020",
    ),
    bestMonths: [11, 12, 1, 2, 3, 4],
    seasonNote: "11월부터 이듬해 4월까지는 낮 최고 27~31℃에 월 강수량이 6~75mm 안팎으로 건조하고, 7~10월은 월 210~250mm의 비가 집중되는 우기입니다.",
    transport: estimate(
      [
        { route: "공항 → 싼야베이·시내", mode: "택시·차량 호출 30~50위안", time: "약 20~30분" },
        { route: "공항 → 야룽베이", mode: "공항버스(15~25위안) 또는 택시(60~80위안)", time: "버스 약 50~60분, 택시 약 35분" },
        { route: "공항 → 하이탕베이", mode: "공항버스 2호선(하이탕베이 면세점·아틀란티스 경유, 15~25위안)", time: "약 50~60분" },
      ],
      ref1116("트립닷컴 싼야 공항 가이드", "https://uk.trip.com/guide/china/sanya-airport.html"),
      "2026년 8월 기준 안내입니다. 공항버스는 하루 운행 편수가 많지 않으니 시간표를 미리 확인하세요. 택시는 밤 11시 이후 20~30% 할증이 붙습니다. 공항에서 고속철로 싼야역까지 약 7~10분(약 7위안) 걸립니다.",
    ),
    foods: [
      { name: "원창계", note: "하이난 4대 명물로 꼽히는 백숙 닭요리" },
      { name: "하이난 해산물", note: "제일시장 등에서 골라 바로 조리" },
      { name: "칭부량", note: "코코넛 밀크에 곡물·과일 넣은 빙수" },
    ],
    highlights: [
      { name: "야룽베이", note: "고운 모래와 맑은 바다로 유명한 대표 해변" },
      { name: "하이탕베이 면세점", note: "리조트 단지 곁의 대형 면세 쇼핑몰" },
      { name: "난산 문화관광구", note: "바다 위 거대한 해상 관음상이 있는 불교 문화 단지" },
      { name: "톈야하이자오", note: "'하늘 끝 바다 끝'이라 불리는 바위 해안" },
    ],
    scores: { food: 3, shopping: 4, sightseeing: 3, nature: 4, relaxation: 5, mobility: 2 },
  },
  seattle: {
    intro:
      "시애틀은 퓨젓사운드 만과 설산에 둘러싸인 미국 북서부의 항구 도시로, 스페이스 니들과 파이크 플레이스 마켓이 대표 명소입니다. 스타벅스 1호점이 있는 커피의 도시이며, 맑은 날에는 도심 너머로 레이니어산이 보입니다. 여름은 건조하고 선선하며, 가을부터 겨울까지는 비가 잦습니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 10시간", SEA_KAYAK, "KAYAK 직항 평균 9시간 59분"),
    costs: {
      flight: estimate(
        { min: 980_000, max: 1_390_000 },
        SEA_KAYAK,
        "KAYAK '일반적인 금액' 978,976~1,394,687원 반올림 (직항만은 993,575~1,409,807원)",
      ),
      stay: estimate(
        { min: 90_000, max: 145_000 },
        ref1120("HotelsCombined 시애틀 호텔 평균 요금", "https://www.hotelscombined.com/Place/Seattle.htm"),
        `3성급 $138·4성급 $216의 절반(약 91,800원·143,700원). 성수기 7월 평균은 $294로 더 높음. ${FX_SEATTLE}`,
      ),
      food: estimate(
        { min: 110_000, max: 140_000 },
        ref1120("Numbeo 시애틀 생활비", "https://www.numbeo.com/cost-of-living/in/Seattle?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시 (저가 식당 1끼 33,369원·중급 식당 2인 133,476원·카푸치노 8,852원 기준 약 109,000~142,000원)`,
      ),
      local: estimate(
        { min: 8_000, max: 80_000 },
        ref1120("사운드 트랜싯 공식 요금 · 스페이스 니들 공식 관람 안내", "https://www.soundtransit.org/fares-and-passes"),
        `ORCA 1일권 $6(1회 $3 이하 노선 무제한) ~ 여기에 스페이스 니들 일반 입장권 $35~55(스페이스 니들 공식 안내). ${FX_SEATTLE}`,
      ),
    },
    weather: normals(
      [
        [8.9, 3.2, 146.8], [10.2, 3.2, 95.5], [12.3, 4.4, 105.9], [15.2, 6.3, 80.8],
        [19.1, 9.3, 47.8], [21.7, 11.7, 36.8], [25.2, 13.8, 15.2], [25.3, 14.0, 24.6],
        [22.0, 12.0, 40.9], [15.8, 8.3, 99.3], [11.2, 4.9, 160.3], [8.3, 2.8, 145.3],
      ],
      ref1120(
        "미국 해양대기청(NOAA NCEI) 기후평년값 1991~2020 · 시애틀-타코마 국제공항 (°F·inch를 °C·mm로 환산)",
        "https://www.ncei.noaa.gov/data/normals-monthly/1991-2020/access/USW00024233.csv",
      ),
    ),
    bestMonths: [6, 7, 8, 9],
    seasonNote: "7~8월은 낮 최고 25℃에 월 강수량 15~25mm로 가장 맑고 건조합니다. 11~1월은 월 145~160mm 비가 잦은 우기지만 최저기온은 3℃ 안팎으로 온화합니다.",
    transport: estimate(
      [
        { route: "SEA 공항역 → 웨스트레이크역(다운타운)", mode: "링크 경전철 1호선 ($3 균일 요금)", time: "약 40분" },
        { route: "SEA 공항 → 다운타운", mode: "택시 (미터제, 약 $50~70)", time: "교통 상황에 따라 다름" },
      ],
      ref1120("비지트 시애틀 공항·시내 교통 안내 · 사운드 트랜싯 공식 요금", "https://visitseattle.org/visitor-information/getting-around/"),
      "경전철 요금은 사운드 트랜싯 공식 요금표, 소요 시간과 택시 요금 범위는 시애틀 관광청(Visit Seattle) 안내 기준. 시애틀 공항 공식 안내상 공항 출발 택시는 최저요금 $20",
    ),
    foods: [
      { name: "클램 차우더", note: "파이크 플레이스 마켓 노점의 크림 조개 수프" },
      { name: "던저니스 크랩·굴", note: "퓨젓사운드 연안에서 나는 해산물" },
      { name: "시애틀 커피", note: "스타벅스 1호점과 로컬 로스터리 카페" },
    ],
    highlights: [
      { name: "스페이스 니들", note: "1962년 세계박람회 때 세운 전망탑" },
      { name: "파이크 플레이스 마켓", note: "생선 던지기 퍼포먼스로 유명한 공설 시장" },
      { name: "치훌리 가든 앤 글래스", note: "스페이스 니들 옆 유리 공예 전시관" },
      { name: "레이니어산 국립공원", note: "차로 다녀오는 만년설 화산 당일 여행" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 4, nature: 4, relaxation: 3, mobility: 4 },
  },
  toronto: {
    intro:
      "토론토는 온타리오 호숫가에 자리한 캐나다 최대 도시로, CN 타워가 솟은 스카이라인과 세계 각국 음식이 모인 다문화 거리로 유명합니다. 세인트로렌스 마켓과 토론토 아일랜드를 둘러보고, 하루를 내어 나이아가라 폭포를 다녀오는 일정이 대표적입니다. 여름은 따뜻하지만 겨울은 영하로 내려가는 추운 날씨입니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 13시간 5분", YYZ, "KAYAK 직항 평균 13시간 05분 (대한항공·에어캐나다 운항)"),
    costs: {
      flight: estimate(
        { min: 1_480_000, max: 2_080_000 },
        YYZ,
        "KAYAK 왕복 요금 1,479,403~2,079,581원 반올림 (최근 12개월 평균 1,776,074원). 직항 왕복 평균은 1,908,873원",
      ),
      stay: estimate(
        { min: 95_000, max: 130_000 },
        ref1120("HotelsCombined 토론토 연평균 호텔 요금", "https://www.hotelscombined.com/Place/Toronto-4-Star-Hotels.4sr.11592.ksp"),
        `3성급 $142·4성급 $197의 절반. ${FX_TORONTO}`,
      ),
      food: estimate(
        { min: 75_000, max: 105_000 },
        ref1120("Numbeo 토론토 생활비", "https://www.numbeo.com/cost-of-living/in/Toronto?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시`,
      ),
      local: estimate(
        { min: 12_000, max: 56_000 },
        ref1120("토론토 교통공사(TTC) 공식 요금 · CN 타워 공식 요금", "https://www.ttc.ca/Fares-and-passes"),
        `TTC 4회(C$3.30) ~ PRESTO 1일권 C$13.50+CN 타워 성인 C$47(세금 별도). 나이아가라 폭포 당일 여행 비용은 제외. ${FX_TORONTO}`,
      ),
    },
    weather: normals(
      [
        [-1.2, -8.9, 61.6], [-0.3, -8.5, 50.2], [5.0, -3.8, 50.5], [12.0, 1.9, 76.7],
        [19.2, 8.2, 77.6], [24.5, 13.9, 80.7], [27.4, 16.6, 74.0], [26.3, 15.8, 68.5],
        [22.3, 11.6, 69.4], [14.6, 5.3, 67.2], [7.9, 0.2, 71.8], [1.9, -5.0, 58.6],
      ],
      ref1120("캐나다 환경기후변화부 기후평년값 1991~2020 · 토론토 피어슨 국제공항", "https://climate.weather.gc.ca/climate_normals/results_1991_2020_e.html?searchType=stnName_1991&txtStationName_1991=toronto&searchMethod=contains&txtCentralLatMin=0&txtCentralLatSec=0&txtCentralLongMin=0&txtCentralLongSec=0&climate_id=6158731&dispBack=0"),
    ),
    bestMonths: [6, 7, 8, 9],
    seasonNote: "6~9월은 낮 최고 22~27℃로 여행하기 좋습니다. 12~2월은 낮 최고도 2℃ 이하, 최저 -9~-5℃의 추운 겨울입니다. 비·눈은 1년 내내 월 50~80mm로 고르게 내립니다.",
    transport: verified(
      [
        { route: "피어슨 공항역 → 유니언역(다운타운)", mode: "UP 익스프레스 공항철도 (성인 편도 C$12.35, 15분 간격)", time: "약 28분" },
        { route: "피어슨 공항 → 키플링역 → 다운타운", mode: "TTC 900번 에어포트 익스프레스 버스 + 지하철 2호선 (TTC 1회 요금 C$3.30)", time: "약 45분 (버스 20~25분)" },
      ],
      ref1120("UP 익스프레스 공식 요금·시간표 · TTC 공항 노선 안내", "https://www.upexpress.com/en/fares"),
      "UP 익스프레스 소요 시간·배차 간격은 유니언역 시간표(https://www.upexpress.com/en/up-express-stations/union-station/departures-and-schedules), 900번 버스는 TTC 공항 노선 안내(https://www.ttc.ca/riding-the-ttc/Service-to-the-airport/Toronto-Pearson-International-Airport) 기준. 공항 택시 공식 요금표는 확인하지 못해 넣지 않음",
    ),
    foods: [
      { name: "피밀 베이컨 샌드위치", note: "세인트로렌스 마켓의 대표 메뉴" },
      { name: "푸틴", note: "감자튀김에 치즈커드와 그레이비를 얹은 간식" },
      { name: "버터 타르트", note: "온타리오에서 즐겨 먹는 달콤한 파이" },
    ],
    highlights: [
      { name: "CN 타워", note: "도시와 온타리오 호수를 내려다보는 전망 타워" },
      { name: "나이아가라 폭포 당일 여행", note: "기차나 투어 버스로 다녀오는 대표 근교 여행" },
      { name: "세인트로렌스 마켓", note: "식료품과 먹거리가 모인 오래된 실내 시장" },
      { name: "토론토 아일랜드", note: "페리로 건너가 스카이라인을 바라보는 호수 섬" },
    ],
    scores: { food: 4, shopping: 4, sightseeing: 4, nature: 4, relaxation: 3, mobility: 4 },
  },
  auckland: {
    intro:
      "오클랜드는 두 바다 사이 좁은 땅에 자리 잡은 뉴질랜드 최대 도시로, 요트가 가득한 항구 덕분에 '돛의 도시'라고 불립니다. 스카이 타워와 바이어덕트 하버를 둘러본 뒤 페리를 타고 와이헤케섬의 와이너리나 데번포트로 건너가고, 시내 곳곳의 화산 언덕에 올라 항구 전망을 볼 수 있습니다. 남반구라 계절이 한국과 반대입니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 11시간 30분", AKL, "KAYAK 직항 평균 11시간 30분 (대한항공 매일 운항)"),
    costs: {
      flight: estimate(
        { min: 1_130_000, max: 1_710_000 },
        AKL,
        "KAYAK '일반적인 금액' 1,128,357~1,713,305원 반올림. 직항 평균 1,604,368원, 브리즈번 1회 경유 평균 1,081,496원. 같은 날 다시 조회하면 1,133,089~1,720,491원으로 표시되는 등 소폭 변동",
      ),
      stay: estimate(
        { min: 75_000, max: 100_000 },
        ref1120("HotelsCombined 오클랜드 숙소 요금", "https://www.hotelscombined.co.kr/Place/Auckland.htm"),
        "가장 저렴한 달(7월) 1박 평균 147,949원의 절반 ~ 오클랜드 지역 숙소 평균 199,174원/박의 절반을 5천 원 단위로 반올림. 가장 비싼 달(2월)은 266,003원(1인 약 133,000원). 3성급 평균은 출처에 없음",
      ),
      food: estimate(
        { min: 60_000, max: 85_000 },
        ref1120("Numbeo 오클랜드 생활비", "https://www.numbeo.com/cost-of-living/in/Auckland?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시 (저가 식당 18,287원·중급 식당 2인 3코스 87,779원·카푸치노 4,462원, 2026-11-18 갱신)`,
      ),
      local: estimate(
        { min: 10_000, max: 50_000 },
        ref1120("오클랜드 교통공사(AT) 버스·열차 요금 · 스카이 타워 공식 입장료", "https://at.govt.nz/bus-train-ferry/fares-discounts/bus-and-train-fares"),
        `버스·열차 1구역 NZ$3(AT HOP·비접촉 카드 성인) 4회 ~ 비접촉 결제 하루 상한 NZ$20+스카이 타워 성인 NZ$47(https://skycityauckland.co.nz/sky-tower/admissions). ${FX_AUCKLAND}`,
      ),
    },
    weather: normals(
      [
        [23.9, 16.1, 58.1], [24.4, 16.6, 63.1], [22.9, 14.9, 75.0], [20.4, 12.8, 87.1],
        [17.7, 10.8, 119.8], [15.5, 8.7, 119.4], [14.6, 7.7, 136.9], [15.2, 8.3, 117.2],
        [16.5, 9.7, 100.1], [17.9, 11.3, 91.6], [19.6, 12.8, 68.9], [22.0, 15.0, 81.7],
      ],
      ref1120("WMO 기후평년값 1991~2020 · 오클랜드 공항 관측소 (AUCKLAND AERO AWS, WMO 93110) (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-5-WMO-Normals-9120/NewZealand/CSV/Auckland_Aero_AWS_93110.csv"),
    ),
    bestMonths: [12, 1, 2, 3],
    seasonNote: "남반구라 계절이 반대입니다. 12~3월 여름은 낮 최고 22~24℃에 비가 월 60~80mm로 가장 적고, 5~8월 겨울은 최고 15~18℃에 월 120~140mm 안팎으로 비가 잦습니다. 바닷바람에 날씨가 자주 바뀌어 겉옷이 필요합니다.",
    transport: verified(
      [
        { route: "오클랜드 공항 → 푸히누이역", mode: "에어포트링크(AirportLink) 버스 (10분 간격, 04:30~00:40)", time: "약 18~20분 (국제선 터미널 기준)" },
        { route: "푸히누이역 → 와이테마타역(브리토마트·시내)", mode: "사우스시티선 열차 (버스 포함 3구역 NZ$6.50)", time: "약 37분" },
      ],
      ref1120("오클랜드 교통공사(AT) 에어포트링크 안내 · 사우스시티선 시간표", "https://at.govt.nz/bus-train-ferry/bus-services/airport-services"),
      "버스 소요 시간·운행 간격은 AT 공항 노선 안내, 열차 시간은 AT 사우스시티선 시간표(푸히누이 15:12 → 와이테마타 15:49 등) 기준. 요금은 공항·푸히누이(노던 마누카우)~아이스머스~시티 3구역 AT HOP·비접촉 카드 성인 요금(AT 요금표). 환승 대기 포함 총 1시간 안팎. 공항 철도·공항버스 직행편은 없고 택시는 공식 요금표가 없어 생략",
    ),
    foods: [
      { name: "피시 앤드 칩스", note: "바닷가에서 먹는 뉴질랜드식 생선튀김" },
      { name: "초록입홍합", note: "뉴질랜드 특산 대형 홍합 요리" },
      { name: "파블로바", note: "머랭에 크림과 과일을 올린 디저트" },
    ],
    highlights: [
      { name: "스카이 타워", note: "도심과 항구를 내려다보는 전망 타워" },
      { name: "바이어덕트 하버", note: "요트와 식당이 모인 항구 산책로" },
      { name: "와이헤케섬", note: "페리로 가는 와이너리와 해변의 섬" },
      { name: "마웅가화우(마운트 이든)", note: "분화구 위에서 보는 시내 전망" },
    ],
    scores: { food: 3, shopping: 3, sightseeing: 3, nature: 5, relaxation: 4, mobility: 3 },
  },
  brisbane: {
    intro:
      "브리즈번은 브리즈번강을 따라 도심과 사우스뱅크 공원, 스토리 브리지가 이어지는 호주 퀸즐랜드주의 주도입니다. 도심에서 코알라 보호구역을 다녀올 수 있고, 기차와 트램으로 골드코스트 서퍼스 파라다이스 해변까지 당일 여행이 가능합니다. 인천에서 직항이 있으며 남반구라 계절이 한국과 반대입니다.",
    recommendedNights: 5,
    minNights: 4,
    flightTime: estimate("약 9시간 40분", BNE, "KAYAK 직항 평균 9시간 37분 (대한항공·젯스타 직항)"),
    costs: {
      flight: estimate(
        { min: 730_000, max: 1_200_000 },
        BNE,
        "KAYAK 직항 '일반적인 금액' 726,368~1,197,737원 반올림. 전체(경유 포함) 764,689~1,219,656원",
      ),
      stay: estimate(
        { min: 140_000, max: 180_000 },
        ref1120("Trip.com 브리즈번 호텔 평균 요금 (최근 12개월)", "https://kr.trip.com/hotels/brisbane-hotels-list-680/"),
        "3성급 평일 273,282원 ~ 4성급 평일 354,690원의 절반. HotelsCombined 전체 숙소 평균은 246,801원/박",
      ),
      food: estimate(
        { min: 72_000, max: 103_000 },
        ref1120("Numbeo 브리즈번 생활비", "https://www.numbeo.com/cost-of-living/in/Brisbane?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시 (저가 식당 22,209원, 중급 식당 2인 106,602원, 카푸치노 5,546원)`,
      ),
      local: estimate(
        { min: 2_000, max: 32_000 },
        ref1120("트랜스링크(퀸즐랜드주 대중교통) 현행 요금 · 스카이포인트 전망대 공식 요금", "https://translink.com.au/tickets-and-fares/fares-and-zones/current-fares"),
        `트랜스링크 전 노선 50센트 균일 요금 4회(A$2) ~ 골드코스트 당일 왕복 포함 6회(A$3)+스카이포인트 전망대 A$33부터. 에어트레인은 50센트 요금 제외. ${FX_BRISBANE}`,
      ),
    },
    weather: normals(
      [
        [29.2, 21.5, 125.8], [28.9, 21.2, 147.1], [28.0, 19.7, 116.1], [26.0, 16.5, 67.0],
        [23.6, 13.2, 87.4], [21.3, 10.7, 62.9], [21.0, 9.3, 31.2], [22.0, 9.8, 34.6],
        [24.1, 12.8, 31.7], [25.4, 15.8, 71.7], [26.9, 18.3, 87.4], [28.2, 20.1, 120.2],
      ],
      ref1120("호주 기상청(BoM) WMO 기후평년값 1991~2020 · 브리즈번 공항 관측소 (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-5-WMO-Normals-9120/Australia/CSV/BrisbaneAero_94578.csv"),
    ),
    bestMonths: [4, 5, 9, 10],
    seasonNote: "남반구라 12~3월이 여름으로 낮 최고 28~29℃에 습하고 소나기·뇌우가 잦아 월 강수량이 116~147mm입니다. 6~8월 겨울은 낮 21~22℃로 온화하고 7~9월은 비가 가장 적지만 아침 기온은 9~10℃로 내려갑니다.",
    transport: verified(
      [
        { route: "브리즈번 공항 → 센트럴역(시내)", mode: "에어트레인 (성인 A$23.30)", time: "약 20분" },
        { route: "브리즈번 공항 → 시내(CBD)", mode: "택시 (약 A$67~82)", time: "약 20분" },
        { route: "브리즈번 공항 → 골드코스트", mode: "에어트레인 + 헬렌스베일역에서 G:link 트램 환승", time: "약 1시간 45분~2시간" },
      ],
      ref1120("브리즈번 공항 공식 교통 안내 · 에어트레인 골드코스트 이동 안내", "https://bne.com.au/passenger/to-and-from/transport-options"),
      "에어트레인은 피크 15분·그 외 30분 간격. 택시는 공항 이용료 A$4.86·통행료 별도. 골드코스트 소요시간은 에어트레인 공식 블로그 기준 (https://www.airtrain.com.au/blog/travel-101-with-airtrain-getting-from-brisbane-to-the-gold-coast/)",
    ),
    foods: [
      { name: "모어턴베이 버그", note: "모어턴만에서 나는 부채새우(슬리퍼 랍스터)" },
      { name: "바라문디", note: "호주를 대표하는 흰살생선 구이" },
      { name: "플랫 화이트", note: "호주식 우유 커피" },
    ],
    highlights: [
      { name: "사우스뱅크 파크랜드", note: "강변 공원과 무료 인공 해변 '스트리츠 비치'" },
      { name: "스토리 브리지", note: "도심 강변의 상징 다리와 야경" },
      { name: "론파인 코알라 보호구역", note: "코알라와 캥거루를 가까이 보는 동물원" },
      { name: "골드코스트", note: "서퍼스 파라다이스 해변으로 가는 당일 여행" },
    ],
    scores: { food: 3, shopping: 3, sightseeing: 3, nature: 4, relaxation: 4, mobility: 4 },
  },
  cancun: {
    intro:
      "칸쿤은 멕시코 유카탄반도 끝, 카리브해와 니춥테 석호 사이로 길게 뻗은 호텔존의 해변으로 유명한 휴양지입니다. 에메랄드빛 바다에서 쉬다가 배로 이슬라 무헤레스에 건너가거나, 치첸이트사 같은 마야 유적과 세노테(천연 샘)를 당일로 다녀올 수 있습니다. 2~4월은 비가 적은 건기이고, 9~10월은 비가 많으며 허리케인 시즌과 겹칩니다.",
    recommendedNights: 5,
    minNights: 4,
    flightVia: "애틀랜타",
    flightTime: estimate("약 21시간", CUN, "KAYAK에 '현재 인천국제공항 - 칸쿤 사이에는 직항편이 없습니다'로 명시. 1회 경유 왕복편 중 애틀랜타(ATL) 경유가 39%로 가장 흔하며 평균 21시간 2분(약 21시간으로 반올림). 경유지별 최단 평균은 로스앤젤레스(LAX) 경유 19시간 12분, 멕시코시티(MEX) 경유 20시간 42분. 샌프란시스코(32%)·밴쿠버(12%) 경유편도 많음."),
    costs: {
      flight: estimate(
        { min: 1_340_000, max: 2_120_000 },
        CUN,
        "KAYAK 왕복 '일반적인 금액' 1,341,966~2,122,992원을 1만 원 단위로 반올림(경유편 기준). 가장 저렴한 달은 8월(평균 왕복 1,178,089원).",
      ),
      stay: estimate(
        { min: 95_000, max: 200_000 },
        ref1120("Trip.com 칸쿤 3성급·4성급 호텔 평균 요금", "https://www.trip.com/hotels/star3/city/mx/cancun.html"),
        `식사·음료가 포함된 호텔존 올인클루시브 리조트가 아닌 일반 호텔(객실만) 기준. 최소=Trip.com 3성급 평일 평균 185,929원·주말 187,884원의 절반(약 93,000원)을 5천 원 단위 반올림, 최대=Trip.com 4성급 주말 평균 US$300(평일 US$289)의 절반(약 199,600원)을 반올림. 4성급 평균에는 일부 올인클루시브 요금이 섞였을 수 있음(https://www.trip.com/hotels/star4/city/mx/cancun.html). 참고로 올인클루시브가 많이 포함된 HotelsCombined 칸쿤 평균은 1박 526,185원(최근 3일, 가장 싼 요일 화 469,912원~가장 비싼 요일 토 558,970원)으로 훨씬 높음(https://www.hotelscombined.co.kr/Place/Cancun.htm). 환율: ${FX_CANCUN}`,
      ),
      food: estimate(
        { min: 45_000, max: 70_000 },
        ref1120("Numbeo 칸쿤 생활비", "https://www.numbeo.com/cost-of-living/in/Cancun?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시(2026-11-18 갱신). 최소=저가 식당 13,980.54원×3+카푸치노 4,858.53원=46,800원, 최대=저가 식당 2끼+중급 식당 2인 69,902.70원의 절반+카푸치노=67,771원을 5천 원 단위 반올림. 호텔존 식당은 시내(센트로)보다 비싼 편.`,
      ),
      local: estimate(
        { min: 5_000, max: 20_000 },
        ref1120("Mobi 1번 노선(라 레오야다–호텔존) 요금 (Ruptura 360, IMOVEQROO 자료) · INAH 마야 박물관 입장료", "https://ruptura360.mx/gobierno/ruta-la-rehoyada-zona-hotelera-mobi/"),
        `최소=호텔존을 오가는 Mobi 1번 노선 일반요금 18페소×4회=72페소(약 5,036원). 은행 카드로 내면 환승 할인 대상이 아니므로 회당 18페소로 계산(2026-11-16 기사, IMOVEQROO 자료 인용). 최대=여기에 INAH 칸쿤 마야 박물관 외국인 입장료 210페소(https://lugares.inah.gob.mx/en/node/4917)를 더한 282페소(약 19,724원)를 반올림. 이슬라 무헤레스 페리·치첸이트사 투어·스카렛 같은 테마파크는 별도. 환율: ${FX_CANCUN}`,
      ),
    },
    weather: normals(
      [
        [28.7, 20.0, 103.8], [30.1, 20.6, 59.3], [31.5, 21.4, 38.7], [33.1, 22.9, 42.3],
        [34.2, 24.2, 87.0], [34.0, 24.9, 184.4], [34.8, 25.0, 67.0], [35.1, 25.0, 102.2],
        [34.2, 24.6, 181.5], [32.2, 23.7, 277.1], [30.3, 22.3, 131.4], [29.4, 21.0, 96.6],
      ],
      ref1120("멕시코 국가기상청(SMN·CONAGUA) 기후평년값 1991~2020 · 칸쿤 관측소(23155) (SMN 서버 접속 불가로 인터넷 아카이브 2026-10-16 사본)", "https://web.archive.org/web/20261016095210/https://smn.conagua.gob.mx/tools/RESOURCES/Normales_Climatologicas/Normales9120/qroo/nor9120_23155.txt"),
    ),
    bestMonths: [2, 3, 4],
    seasonNote: "2~4월은 월 강수량 40~60mm로 가장 건조하고 낮 최고 30~33℃입니다. 5~9월은 최고 34~35℃로 덥고, 9~10월은 월 180~280mm로 비가 가장 많으며 대서양 허리케인 시즌(6~11월)과 겹칩니다. 12~1월은 최고 29℃ 안팎으로 선선하지만 월 100mm 안팎의 비가 내립니다.",
    transport: estimate(
      [
        { route: "칸쿤 국제공항(T2·T3·T4) → 칸쿤 ADO 버스터미널(다운타운)", mode: "ADO 공항버스 (MX$145부터, 하루 약 26회)", time: "약 45분" },
        { route: "칸쿤 국제공항 → 호텔존(쿠쿨칸 대로)", mode: "ADO 공항버스 (하루 약 7회) 또는 택시·셔틀", time: "약 25분 (푼타 칸쿤까지 약 1시간)" },
        { route: "칸쿤 국제공항 → 플라야 델 카르멘", mode: "ADO 공항버스 (MX$270부터, 하루 약 15~18회)", time: "약 1시간 10분" },
      ],
      ref1120("ADO 칸쿤 공항버스 안내", "https://international.ado.com.mx/ado-bus/cancun-airport-bus-guide"),
      "ADO 공식 안내 페이지의 '부터' 요금과 소요 시간. 호텔존행 요금은 페이지에 없음. 호텔존 안에서는 Mobi 1번 노선 버스(일반요금 18페소)로 이동할 수 있음. 공항 택시 공식 요금표는 확인하지 못함.",
    ),
    foods: [
      { name: "타코 알 파스토르", note: "양념 돼지고기를 꼬치에 구워 얇게 썬 타코" },
      { name: "코치니타 피빌", note: "아치오테에 재워 바나나잎에 싸서 익힌 유카탄식 돼지고기" },
      { name: "세비체", note: "라임즙에 버무린 카리브해 생선·새우" },
    ],
    highlights: [
      { name: "호텔존 해변", note: "플라야 델피네스 등 카리브해 백사장" },
      { name: "이슬라 무헤레스", note: "페리로 건너가는 작은 섬과 맑은 바다" },
      { name: "치첸이트사", note: "엘 카스티요 피라미드가 있는 마야 유적 (당일 투어)" },
      { name: "마야 박물관·산미겔리토 유적", note: "호텔존 안에서 보는 마야 유물과 유적" },
    ],
    scores: { food: 3, shopping: 3, sightseeing: 4, nature: 5, relaxation: 5, mobility: 2 },
  },
  hiroshima: {
    intro:
      "히로시마는 주고쿠 지방의 중심 도시로, 원폭 돔과 평화기념공원이 도심에 있고 노면전차가 시내 곳곳을 잇습니다. 전차나 JR과 페리를 갈아타면 바다 위 대도리이로 유명한 미야지마(이쓰쿠시마 신사)까지 1시간 안팎이라 당일 여행을 곁들이기 좋습니다. 인천에서 히로시마 공항 직항이 있습니다.",
    recommendedNights: 2,
    minNights: 1,
    flightTime: estimate("약 1시간 40분", HIROSHIMA_KAYAK, "KAYAK 직항 평균 1시간 40분 (제주항공 직항). 대한항공은 2026-12-23부터 매일 운항 예정 (대한항공 공지)"),
    costs: {
      flight: estimate(
        { min: 170_000, max: 260_000 },
        HIROSHIMA_KAYAK,
        "KAYAK '일반적인 금액' 171,117~258,031원 반올림",
      ),
      stay: estimate(
        { min: 85_000, max: 105_000 },
        ref1120("Trip.com 히로시마 3성급 호텔 평균 요금", "https://kr.trip.com/hotels/star3/city/jp/hiroshima.html"),
        "3성급 주중 169,283원·주말 206,953원의 절반 (원화 표시)",
      ),
      food: estimate(
        { min: 23_000, max: 40_000 },
        ref1120("Numbeo 히로시마 생활비", "https://www.numbeo.com/cost-of-living/in/Hiroshima-Japan?displayCurrency=KRW"),
        `${JP_FOOD}, 원화 표시 (저가 식당 7,939원·패스트푸드 6,602원·생수 877원 ~ 중급 식당 2인 41,785원의 절반·카푸치노 3,656원). 표본이 적은 자료`,
      ),
      local: estimate(
        { min: 6_000, max: 13_000 },
        ref1120("히로시마전철 일일승차승선권 · 이쓰쿠시마 신사 · 평화기념자료관 공식 요금", "https://www.hiroden.co.jp/ticket-pass/bargain-tickets/oneday.html"),
        `노면전차 1일 승차권 700엔 ~ 미야지마 당일(노면전차+미야지마 페리 일일승차승선권 1,000엔, 미야지마 방문세 100엔 포함)+이쓰쿠시마 신사 승전료 300엔+평화기념자료관 200엔. ${FX_HIROSHIMA}`,
      ),
    },
    weather: normals(
      [
        [9.9, 2.0, 46.2], [10.9, 2.4, 64.0], [14.5, 5.1, 118.3], [19.8, 10.1, 141.0],
        [24.4, 15.1, 169.8], [27.2, 19.8, 226.5], [30.9, 24.1, 279.8], [32.8, 25.1, 131.4],
        [29.1, 21.1, 162.7], [23.7, 14.9, 109.2], [17.7, 8.9, 69.3], [12.1, 4.0, 54.0],
      ],
      ref1120("일본 기상청 평년값 1991~2020 · 히로시마 관측소", "https://www.data.jma.go.jp/obd/stats/etrn/view/nml_sfc_ym.php?prec_no=67&block_no=47765&year=&month=&day=&view="),
    ),
    bestMonths: [4, 5, 10, 11],
    seasonNote: "봄(4~5월)과 가을(10~11월)이 낮 최고 18~24℃로 걷기 좋습니다. 6~7월은 장마로 비가 많고(7월 약 280mm), 8월은 낮 최고 33℃ 가까이 무덥습니다. 겨울은 아침 2~4℃로 쌀쌀하지만 비가 적습니다.",
    transport: estimate(
      [
        { route: "히로시마 공항 → 히로시마역", mode: "공항 리무진버스 (1,500엔)", time: "약 50분" },
        { route: "히로시마 공항 → 히로시마 버스센터", mode: "공항 리무진버스 (1,500엔)", time: "약 55분" },
        { route: "히로시마역 → 미야지마", mode: "JR 산요 본선 (420엔) + 미야지마 페리 (200엔·방문세 100엔 별도)", time: "약 50분" },
      ],
      ref1120("히로시마버스 공항 리무진 · JR 서일본 미야지마 페리 공식 안내", "https://www.hirobus.co.jp/limousine/"),
      "리무진버스·페리 요금과 시간은 운영사 공식 안내 기준(페리 약 10분). 버스센터는 평화기념공원 근처 도심 정류장. JR 요금·소요시간(26~33분)은 공식 요금표가 아닌 승환 검색(에키탄) 기준",
    ),
    foods: [
      { name: "히로시마풍 오코노미야키", note: "반죽 위에 양배추와 소바 면을 겹겹이 쌓아 굽는 부침" },
      { name: "굴 요리", note: "굴 산지 히로시마의 구이·튀김" },
      { name: "아나고메시", note: "미야지마 명물 붕장어 덮밥" },
    ],
    highlights: [
      { name: "이쓰쿠시마 신사", note: "바다 위 대도리이로 유명한 미야지마의 세계유산 신사" },
      { name: "원폭 돔·평화기념공원", note: "평화기념자료관과 함께 둘러보는 도심의 세계유산" },
      { name: "미센", note: "로프웨이로 오르는 미야지마의 산 위 전망" },
      { name: "히로시마성·슈케이엔", note: "복원 천수각과 도심 정원" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 4, nature: 4, relaxation: 2, mobility: 3 },
  },
  chengdu: {
    intro:
      "청두는 쓰촨성의 성도로, 자이언트판다를 가까이서 볼 수 있는 판다 기지와 얼얼하게 매운 쓰촨 훠궈로 유명한 도시입니다. 콴자이샹쯔 골목과 무후사·진리 옛 거리를 걷고 공원 찻집에서 느긋하게 차를 마시는 여유로운 분위기가 매력이며, 두장옌·칭청산은 근교 당일 코스로 다녀올 수 있습니다.",
    recommendedNights: 4,
    minNights: 3,
    arrivalAirport: "청두 톈푸 국제공항",
    flightTime: estimate(
      "약 4시간",
      CHENGDU_DIRECT,
      "2026-10-25부터 동계 시간표 기준 인천→톈푸 직항: 아시아나 OZ323 4시간, 중국국제항공 CA402 4시간 10분, 쓰촨항공 3U3974 4시간 5분 (운항 요일·횟수는 시즌마다 바뀌어 자료마다 다르니 예약 전 항공사에서 확인). KAYAK 노선 페이지는 솽류(CTU) 기준만 있고 '직항편 없음'으로 표시되어 FlightMapper 시간표를 썼습니다.",
    ),
    costs: {
      flight: estimate(
        { min: 240_000, max: 460_000 },
        CHENGDU_KAYAK,
        "KAYAK 왕복 '일반적인 금액' 238,598~457,802원(지난 12개월 평균 297,815원)을 1만 원 단위로 반올림했습니다. 이 페이지는 솽류(CTU) 도착·경유편 기준이며(경유지 1위 베이징 서우두 57%), 톈푸 직항 노선 페이지는 KAYAK에 없습니다. 참고로 Trip.com에서 확인한 직항 왕복 최저가는 336,700원(쓰촨항공, 12월 3일~10일, 2026-11-20 확인)입니다.",
      ),
      stay: estimate(
        { min: 55_000, max: 75_000 },
        ref1120("HotelsCombined 청두 숙소 요금", "https://www.hotelscombined.co.kr/Place/Chengdu.htm"),
        `최저: 가장 저렴한 달(6월) 1박 평균 114,638원의 절반(57,319원), 최고: 청두 지역 숙소 평균 요금 145,276원/박의 절반(72,638원)을 각각 5천 원 단위로 반올림. 2인 1실 기준 1인 몫이며, 가장 비싼 달(5월)은 평균 173,107원입니다(요금 2026-11-20 업데이트). 환율: ${FX_CHENGDU}`,
      ),
      food: estimate(
        { min: 15_000, max: 25_000 },
        ref1120("Numbeo 청두 생활비", "https://www.numbeo.com/cost-of-living/in/Chengdu?displayCurrency=KRW"),
        `${SEA_FOOD}. 원화 표시 기준 저가 식당 1끼 3,997원·중급 식당 2인 29,981원·카푸치노 3,598원·생수 1.5L 766원으로 약 16,400~27,300원이며 5천 원 단위로 반올림했습니다(Numbeo 2026-11-18 업데이트).`,
      ),
      local: estimate(
        { min: 5_000, max: 15_000 },
        ref1120("청두 판다 번식연구기지 공식 입장권 안내 · Numbeo 청두 교통비", "https://www.panda.org.cn/en/service/ticket/"),
        `최저: 지하철 4회(Numbeo 1회 400원, 거리 비례제라 최대 약 1,000원)를 최소 단위 5천 원으로 잡았습니다. 최고: 지하철 4회 상한 약 4,000원+판다 기지 성인 입장료 ¥55(약 10,940원)=약 14,900원을 5천 원 단위로 반올림했습니다. 판다 기지는 공식 채널에서 실명 사전 예약이 필요합니다. 환율: ${FX_CHENGDU}`,
      ),
    },
    weather: normals(
      [
        [9.3, 2.7, 8.1], [12.1, 4.9, 11.4], [16.8, 8.4, 24.1], [22.5, 12.9, 44.9],
        [26.3, 17.2, 78.0], [28.3, 20.5, 109.5], [30.0, 22.1, 231.8], [29.9, 21.7, 217.1],
        [25.7, 18.9, 120.8], [20.7, 14.7, 42.6], [16.0, 9.6, 14.8], [10.7, 4.2, 6.2],
      ],
      ref1120(
        "WMO 기후평년값 1991~2020 · 원장(Wenjiang, WMO 56187, 청두시 서부) (NOAA NCEI 보관)",
        "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-2-WMO-Normals-9120/China/CSV/WENJIANG_56187.csv",
      ),
    ),
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: "4~5월과 10월이 낮 21~26℃로 걷기 좋고, 3월·11월도 낮 16~17℃로 무난합니다. 7~8월은 낮 30℃ 안팎에 월 220~230mm의 비가 집중되며, 12~2월은 낮 9~12℃·밤 3~5℃로 쌀쌀합니다.",
    transport: estimate(
      [
        { route: "톈푸 국제공항 → 청두남역(火车南站)", mode: "지하철 18호선 급행, 10~15위안 (시내 중심은 1호선 환승)", time: "약 33분" },
        { route: "톈푸 국제공항 → 춘시루", mode: "공항버스 1호선, 15위안 (23:30 이후 25위안)", time: "약 60~90분" },
        { route: "톈푸 국제공항 → 시내 중심", mode: "택시·디디, 150~200위안+통행료 약 40위안", time: "약 1~2시간" },
      ],
      ref1120("Trip.com 청두 공항 교통 안내", "https://uk.trip.com/guide/transport/chengdu-airport.html"),
      "공식 교통 안내를 찾지 못해 Trip.com 안내(2026년 5월 기준) 사용. 톈푸 공항은 도심에서 50~60km 떨어져 있고(안내서 내 수치가 엇갈림), 지하철은 06:00~23:30 운행합니다. 공항버스 3호선은 판다 기지(서문)까지 갑니다. 버스·택시 소요시간은 같은 안내서 말레이시아판(2026년 3월) 기준 60~90분, 50~70분(혼잡 시 약 90분)과 영국판 1.5~2시간으로 차이가 있습니다.",
    ),
    foods: [
      { name: "쓰촨 훠궈", note: "산초와 고추기름의 얼얼한 마라 국물 전골" },
      { name: "마파두부", note: "청두에서 유래한 매콤한 두부 요리" },
      { name: "촨촨샹", note: "꼬치에 꿴 재료를 마라 국물에 익혀 먹는 길거리 음식" },
    ],
    highlights: [
      { name: "청두 판다 기지", note: "자이언트판다·레서판다를 보는 번식연구기지" },
      { name: "콴자이샹쯔", note: "청나라 골목을 살린 찻집·먹거리 거리" },
      { name: "무후사·진리", note: "제갈량 사당과 옆 옛 거리 야경" },
      { name: "두장옌·칭청산", note: "세계유산 수리시설과 도교 명산 근교 코스" },
    ],
    scores: { food: 5, shopping: 3, sightseeing: 4, nature: 3, relaxation: 3, mobility: 3 },
  },
  amsterdam: {
    intro:
      "암스테르담은 17세기에 만든 반원형 운하 지구가 그대로 남아 있는 네덜란드의 수도로, 운하를 따라 늘어선 좁고 높은 집들과 자전거 행렬이 도시의 풍경을 만듭니다. 반 고흐 미술관과 국립미술관이 모인 뮤지엄 광장, 안네 프랑크의 집이 대표 명소이며, 공항에서 중앙역까지 열차로 20분이 채 걸리지 않습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightTime: estimate("약 14시간 20분", AMSTERDAM_KAYAK, "KAYAK 직항(KLM·대한항공) 평균 14시간 18분"),
    costs: {
      flight: estimate(
        { min: 1_040_000, max: 1_700_000 },
        AMSTERDAM_KAYAK,
        "KAYAK '일반적인 금액' 1,042,395~1,702,499원 반올림. 직항은 1,288,231~1,907,569원",
      ),
      stay: estimate(
        { min: 110_000, max: 160_000 },
        ref1120("HotelsCombined 암스테르담 숙소 평균 요금", "https://www.hotelscombined.co.kr/Place/Amsterdam.htm"),
        `가장 저렴한 1월 평균 225,619원 ~ 연평균 316,835원(1박)의 절반. 영문 페이지의 등급별 연평균(3성급 $204·4성급 $188)의 절반도 약 12.5만~13.6만원으로 이 범위 안. ${FX_AMSTERDAM}`,
      ),
      food: estimate(
        { min: 95_000, max: 125_000 },
        ref1120("Numbeo 암스테르담 생활비", "https://www.numbeo.com/cost-of-living/in/Amsterdam?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시 (저가 식당 29,278원·중급 식당 2인 117,113원·카푸치노 5,943원)`,
      ),
      local: estimate(
        { min: 15_000, max: 50_000 },
        ref1120("GVB(암스테르담 대중교통) GVB Max 요금 · 반 고흐 미술관 공식 요금", "https://www.vangoghmuseum.nl/en/visit/tickets-and-ticket-prices"),
        `GVB 트램·버스·지하철을 비접촉 카드(OVpay)로 타면 하루 최대 €10.50 ~ 여기에 반 고흐 미술관 성인 €25(2027년 1월부터 €26, 온라인 사전 예약). 안네 프랑크의 집은 €16.50. ${FX_AMSTERDAM}`,
      ),
    },
    weather: normals(
      [
        [6.2, 1.2, 66.5], [6.9, 1.0, 54.7], [10.1, 2.8, 51.8], [14.3, 5.2, 39.6],
        [17.8, 8.6, 53.9], [20.3, 11.3, 64.8], [22.5, 13.5, 82.3], [22.4, 13.4, 98.6],
        [19.2, 11.0, 84.4], [14.7, 7.7, 86.7], [10.0, 4.5, 85.3], [6.9, 1.9, 81.7],
      ],
      ref1120("네덜란드 기상청(KNMI) WMO 기후평년값 1991~2020 · 암스테르담 스히폴 공항 관측소 (NOAA NCEI 보관)", "https://www.nodc.noaa.gov/archive/arc0216/0253808/3.3/data/0-data/Region-6-WMO-Normals-9120/Netherlands/CSV/AmsterdamSchipholAp_06240.csv"),
    ),
    bestMonths: [5, 6, 7, 8, 9],
    seasonNote: "6~9월은 낮 최고 19~23℃로 선선해 걷기 좋지만, 7~11월은 월 강수량이 80mm를 넘어 비가 잦습니다. 4~5월은 비가 가장 적은 편이고, 12~2월은 낮 최고 6~7℃로 춥고 흐립니다.",
    transport: estimate(
      [
        { route: "스히폴 공항 → 암스테르담 중앙역", mode: "NS 열차 (편도 €4.90)", time: "약 17분" },
        { route: "스히폴 공항 → 뮤지엄 광장", mode: "397번 암스테르담 에어포트 익스프레스 버스 (편도 €6.50)", time: "약 28분" },
      ],
      ref1120("I amsterdam(암스테르담 공식 관광 안내) 스히폴 공항 교통 안내", "https://www.iamsterdam.com/en/travel-stay/how-to-get-from-schiphol-airport-to-amsterdam"),
      "열차는 시간당 8회 운행. 열차 요금 €4.90은 I amsterdam 기준이며, 다른 여행 안내 사이트들은 결제 방식(1회용 승차권 등)에 따라 €5.60~6.20으로 안내함. 397번 버스 요금은 운영사 Connexxion 공식 안내와 같고, 소요시간은 공식 안내에 없어 여행 안내서(Holland Explorer) 기준. 택시는 시내까지 보통 €35~55",
    ),
    foods: [
      { name: "하링", note: "날 청어를 소금에 살짝 절여 양파와 먹는 길거리 음식" },
      { name: "스트루프와플", note: "얇은 와플 두 장 사이에 시럽을 넣은 과자" },
      { name: "비터발렌", note: "고기 라구를 튀긴 동그란 크로켓, 맥주 안주" },
    ],
    highlights: [
      { name: "운하 지구", note: "유람선이나 도보로 둘러보는 세계유산 운하" },
      { name: "반 고흐 미술관", note: "세계 최대 규모의 반 고흐 작품 소장처" },
      { name: "안네 프랑크의 집", note: "『안네의 일기』를 쓴 은신처 박물관" },
      { name: "국립미술관", note: "렘브란트 「야경」을 소장한 미술관" },
    ],
    scores: { food: 3, shopping: 4, sightseeing: 5, nature: 2, relaxation: 3, mobility: 5 },
  },
  florence: {
    intro:
      "피렌체는 르네상스가 꽃핀 토스카나의 중심 도시로, 브루넬레스키의 붉은 돔을 얹은 두오모가 구시가지 한가운데 솟아 있습니다. 우피치 미술관에서 보티첼리·레오나르도 다빈치의 작품을 보고, 베키오 다리를 건너 미켈란젤로 광장에서 노을을 볼 수 있습니다. 구시가지가 작아 대부분 걸어서 다닐 수 있습니다.",
    recommendedNights: 4,
    minNights: 3,
    flightVia: "뮌헨",
    flightTime: estimate(
      "약 15시간 20분",
      FLORENCE_KAYAK,
      "KAYAK에 '현재 인천국제공항 - 피렌체 사이에는 직항편이 없습니다'로 명시. 1회 경유 최단 평균은 뮌헨(MUC) 경유 15시간 19분(약 15시간 20분으로 반올림), 로마 피우미치노(FCO) 경유 16시간 28분, 프랑크푸르트(FRA) 경유 17시간 1분. 1회 경유편은 파리 샤를드골 37%, 뮌헨 29%, 암스테르담 20% 순. 로마 피우미치노 직항(약 13시간 40분)으로 들어가 기차로 오는 방법도 많이 쓰지만, 공항역에서 고속열차로 갈아타 피렌체 S.M.N.역까지 2시간 20~35분(Omio 시간표 기준)이 더 걸려 총 시간이 경유편과 비슷하거나 길어서 피렌체 공항 경유편 기준으로 표시",
    ),
    costs: {
      flight: estimate(
        { min: 990_000, max: 1_520_000 },
        FLORENCE_KAYAK,
        "KAYAK 경유 '일반적인 금액' 993,909~1,517,197원 반올림. 가장 싼 달은 2월(평균 1,008,455원), 가장 비싼 달은 8월(1,652,263원)",
      ),
      stay: estimate(
        { min: 85_000, max: 110_000 },
        ref1120("HotelsCombined 피렌체 연평균 호텔 요금", "https://www.hotelscombined.com/Place/Florence.htm"),
        `3성급 $129·4성급 $166의 절반. 가장 싼 달은 2월, 가장 비싼 달은 6월. ${FX_FLORENCE}`,
      ),
      food: estimate(
        { min: 110_000, max: 125_000 },
        ref1120("Numbeo 피렌체 생활비", "https://www.numbeo.com/cost-of-living/in/Florence?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시. 저가 식당 1끼 35,134원·중급 식당 2인 99,546원·카푸치노 2,928원 (2026-11-18 갱신)`,
      ),
      local: estimate(
        { min: 5_000, max: 50_000 },
        ref1120("우피치 미술관 공식 요금 · 아우톨리네에 토스카네(AT) 2026년 8월 시행 요금표", "https://www.uffizi.it/en/pages/tickets-fares"),
        `버스·트램 시내 1회권(90분) €2.00 2회 ~ 여기에 우피치 미술관 사전 예매 €29 (당일 구매 €25). 시내 교통 요금은 AT 요금표(https://files.at-bus.it/s3fs-public/documents/Nuove%20tariffe%20AT%202026.pdf) 기준이며 구시가지는 대부분 걸어서 다닐 수 있음. ${FX_FLORENCE}`,
      ),
    },
    weather: normals(
      [
        [11.2, 2.1, 58.1], [12.7, 2.5, 63.8], [16.2, 5.1, 61.4], [20.0, 8.1, 67.2],
        [24.3, 11.9, 63.0], [29.1, 16.0, 44.8], [32.3, 18.4, 24.6], [32.4, 18.5, 36.5],
        [27.3, 15.0, 66.8], [21.5, 10.9, 105.1], [15.6, 6.4, 115.3], [11.4, 2.6, 81.4],
      ],
      FLORENCE_WMO,
    ),
    bestMonths: [4, 5, 9, 10],
    seasonNote: "분지라 여름이 더워 7~8월은 낮 최고 32℃ 안팎이고, 6월도 29℃까지 오릅니다. 4~5월과 9~10월이 낮 최고 20~27℃로 걷기 좋지만 10~11월은 비가 가장 많습니다. 12~2월은 아침 최저 2℃ 안팎으로 쌀쌀한 대신 관광객이 적습니다.",
    transport: estimate(
      [
        { route: "피렌체 공항 → 우니타(산타 마리아 노벨라역)", mode: "트램 T2 (시내 1회권 €2.00)", time: "약 20분" },
        { route: "피렌체 공항 → 구시가지", mode: "택시 (정액 €28, 야간·휴일·짐 할증 별도)", time: "약 15~20분" },
      ],
      ref1120("아우톨리네에 토스카네(AT) 2026년 요금표", "https://files.at-bus.it/s3fs-public/documents/Nuove%20tariffe%20AT%202026.pdf"),
      "트램 요금은 AT 공식 요금표(2026-08-01 시행, T1·T2는 '피렌체 시내' 승차권 사용) 기준. 소요시간과 택시 정액 요금(피렌체시 2024-01-01 고시 기준)은 피렌체 공항·시청 공식 페이지에 접속하지 못해 여행 안내서(Visit Florence·Sicurauto) 기준",
    ),
    foods: [
      { name: "비스테카 알라 피오렌티나", note: "두툼한 티본 스테이크를 숯불에 구운 피렌체 대표 요리" },
      { name: "람프레도토", note: "소의 넷째 위를 삶아 빵에 끼운 길거리 음식" },
      { name: "리볼리타", note: "묵은 빵과 콩·채소를 끓인 토스카나식 수프" },
    ],
    highlights: [
      { name: "두오모", note: "브루넬레스키의 돔과 조토의 종탑이 있는 산타 마리아 델 피오레 대성당" },
      { name: "우피치 미술관", note: "보티첼리 '비너스의 탄생' 등 르네상스 회화의 보고" },
      { name: "베키오 다리", note: "아르노강 위로 보석 가게가 늘어선 옛 다리" },
      { name: "미켈란젤로 광장", note: "두오모와 시가지를 한눈에 내려다보는 노을 명소" },
    ],
    scores: { food: 5, shopping: 4, sightseeing: 5, nature: 3, relaxation: 2, mobility: 4 },
  },
  athens: {
    intro:
      "아테네는 언덕 위 아크로폴리스와 파르테논 신전이 도시를 내려다보는 그리스의 수도로, 고대 아고라와 아크로폴리스 박물관 같은 유적과 박물관이 도심에 모여 있습니다. 플라카·모나스티라키의 골목에서 수블라키와 그리스 요리를 즐길 수 있고, 피레우스 항의 페리나 국내선으로 산토리니 등 에게해 섬으로 넘어가는 관문이기도 합니다.",
    recommendedNights: 5,
    minNights: 4,
    flightVia: "이스탄불",
    flightTime: estimate("약 16시간 15분", ATHENS_ATH, "KAYAK 노선 페이지에 인천-아테네 직항 요금·시간 정보가 없음(직항 비행시간이 '00분'으로 표시되고 표시된 항공편은 모두 경유편). 1회 경유 왕복편 중 이스탄불(IST) 경유가 16%이며 평균 총 소요 16시간 16분(약 16시간 15분으로 반올림). 가장 흔한 경유지는 도하(DOH) 21%이나 평균 소요시간이 페이지에 없음. 그 밖에 아부다비(AUH) 13%, 베이징(PEK) 12%. 경유지별 최단 평균은 빈(VIE) 경유 15시간 46분, 프라하(PRG) 경유 16시간 9분."),
    costs: {
      flight: estimate(
        { min: 880_000, max: 1_290_000 },
        ATHENS_ATH,
        "KAYAK 왕복 '일반적인 금액' 884,342~1,291,891원 반올림(경유편 기준). 최근 12개월 평균 1,071,968원, 가장 저렴한 달은 12월(왕복 중간값 841,492원).",
      ),
      stay: estimate(
        { min: 85_000, max: 100_000 },
        ref1120("HotelsCombined 아테네 연평균 호텔 요금", "https://www.hotelscombined.com/Place/Athens.htm"),
        `3성급 $128·4성급 $150(연중 평균)의 절반. 가장 비싼 달은 6월, 가장 저렴한 달은 12월(HotelsCombined 한국어 페이지 월별 평균 기준). ${FX_ATHENS}`,
      ),
      food: estimate(
        { min: 70_000, max: 95_000 },
        ref1120("Numbeo 아테네 생활비", "https://www.numbeo.com/cost-of-living/in/Athens?displayCurrency=KRW"),
        `${WEST_FOOD}, 원화 표시(2026-11-18 갱신). 최소=저가 식당 21,958.59원×3+카푸치노 5,431.86원=71,308원, 최대=저가 식당 2끼+중급 식당 2인 3코스 95,153.90원의 절반+카푸치노=96,926원을 5천 원 단위 반올림.`,
      ),
      local: estimate(
        { min: 6_000, max: 50_000 },
        ref1120("아테네 대중교통공사(OASA) 요금 · 그리스 문화체육부(Odysseus) 아크로폴리스 공식 요금", "http://odysseus.culture.gr/h/3/eh355.jsp?obj_id=2384"),
        `최소=OASA 1일권(24시간) €4.10(약 5,989원, https://www.oasa.gr/en/tickets/prices-of-products/), 최대=여기에 아크로폴리스(남쪽 경사면 포함) 일반 입장료 €30을 더한 €34.10(약 49,810원)을 반올림. 문화체육부 공식 페이지에는 일반 €30·할인 €15만 있고 계절별 요금 구분은 없음(겨울·여름은 개장 시간만 다름: 겨울 08:00~17:00, 여름 08:00~20:00). 공항 지하철·급행버스는 1일권으로 탈 수 없음. ${FX_ATHENS}`,
      ),
    },
    weather: {
      ...normals(
        [
          [13.3, 7.1, 55.6], [14.2, 7.3, 44.4], [17.0, 9.2, 45.6], [21.1, 12.3, 27.6],
          [26.5, 17.0, 20.7], [31.6, 21.6, 11.6], [34.3, 24.2, 10.7], [34.3, 24.4, 5.4],
          [29.6, 20.4, 25.8], [24.3, 16.2, 38.6], [18.9, 12.2, 70.8], [14.4, 8.7, 76.3],
        ],
        ref1120("아테네 국립천문대(NOA) 기후평년값 1991~2020 · 티시오 관측소 (NOA 과학 매거진 Kosmos '아테네의 새로운 기후')", "https://magazine.noa.gr/archives/4446"),
        "estimate",
      ),
      note: "1991~2020년 평년값. 기온(평균 최고·최저)은 아테네 국립천문대 기사 표 1에서 직접 확인. 강수량은 같은 기사 그림 2에 막대그래프로만 있어, NOA 티시오 1991~2020 수치를 정리한 Meteoclub 표(https://www.meteoclub.gr/themata/egkyklopaideia/to-klima-ths-athinas)를 2차 인용(그림 2 막대와 대체로 일치). 그리스 기상청(HNMS, emy.gr) 평년값 페이지는 강수량 값이 비정상이고 기온이 정수로만 나와 쓰지 않았고, WMO 1991~2020 평년값(NOAA NCEI 보관)에는 그리스 자료가 없음",
    },
    bestMonths: [4, 5, 9, 10],
    seasonNote: "4~5월과 9~10월은 낮 최고 21~30℃에 비가 적어 유적을 걷기 좋습니다. 7~8월은 낮 최고 34℃ 안팎으로 매우 덥고 비가 거의 오지 않아, 아크로폴리스는 이른 아침에 오르는 편이 좋습니다. 11~1월은 비가 가장 많고(월 55~76mm) 아침 최저 7~12℃로 선선합니다.",
    transport: estimate(
      [
        { route: "아테네 공항 → 신타그마역", mode: "지하철 3호선 (공항 승차권 €9)", time: "약 40분" },
        { route: "아테네 공항 → 신타그마 광장", mode: "X95 공항 급행버스 (€5.50)", time: "약 60분" },
      ],
      ref1120("아테네 대중교통공사(OASA) 공항 급행버스 안내", "https://www.oasa.gr/en/visit-athens/airport-express-bus-lines/"),
      "요금은 OASA 요금표(https://www.oasa.gr/en/tickets/prices-of-products/), X95 소요 시간은 OASA 안내(교통 상황에 따라 다름), 지하철 소요 시간은 아테네 관광청 컨벤션뷰로(thisisathens.org) 안내 기준. 지하철 운영사(STASY)·공항(aia.gr) 공식 페이지는 접속이 차단되어 확인하지 못함. 공항-도심 택시는 정액제이며 2026년 9월 주간 €40→€50, 야간 €55→€65 인상이 보도됨(Greek City Times, 2026-09-17).",
    ),
    foods: [
      { name: "수블라키·기로스", note: "꼬치구이나 회전구이 고기를 피타 빵에 싸 먹는 길거리 음식" },
      { name: "무사카", note: "가지·다진 고기·베샤멜 소스를 겹쳐 구운 요리" },
      { name: "호리아티키 샐러드", note: "토마토·오이·올리브에 페타 치즈를 올린 그리스식 샐러드" },
    ],
    highlights: [
      { name: "아크로폴리스·파르테논", note: "언덕 위 고대 신전들이 모인 세계유산" },
      { name: "아크로폴리스 박물관", note: "파르테논 조각과 유물을 전시한 현대식 박물관" },
      { name: "플라카·모나스티라키", note: "아크로폴리스 아래 옛 골목과 벼룩시장" },
      { name: "수니온곶 포세이돈 신전", note: "에게해 일몰로 유명한 근교 해안 유적 (당일 여행)" },
    ],
    scores: { food: 4, shopping: 3, sightseeing: 5, nature: 3, relaxation: 3, mobility: 4 },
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

/**
 * 검색엔진 색인 대상인지. 핵심 수치(비용·날씨)가 샘플이 아니고, 직접 쓴 가이드(일정·팁·주의할 점)가 있어야 한다.
 * 데이터 표만 있는 페이지는 여행지마다 틀이 같아 얇은 콘텐츠로 보이므로, 가이드를 쓰기 전까지는 색인하지 않는다.
 */
export function isIndexable(d: Destination): boolean {
  const costsReady = Object.values(d.costs).every((c) => c.status !== "sample");
  const weatherReady = d.weather !== undefined && d.weather.status !== "sample";
  return costsReady && weatherReady && destinationGuides[d.slug] !== undefined;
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

/** 비행시간 기준 문구: 직항이면 "직항", 직항이 없으면 "○○ 경유" (flightVia) */
export function flightBasis(d: Pick<DestinationDetail, "flightVia">): string {
  return d.flightVia ? `${d.flightVia} 경유` : "직항";
}
