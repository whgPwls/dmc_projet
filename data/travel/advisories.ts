import type { DestinationImageKey } from "./images";

/**
 * 외교부 해외안전여행(0404.go.kr) 여행경보. 여행지가 속한 지역에 적용되는 단계를 적는다.
 * 경보는 수시로 바뀌므로 확인한 날짜(ADVISORY_CHECKED_AT)를 함께 표시하고, 바뀌면 이 파일과 날짜를 고친다.
 * 한 여행지 안에서 지역마다 단계가 다르면 가장 높은 단계를 level에 두고 area에 지역별로 설명한다.
 */

/** 0: 발령 없음 · 1: 여행유의 · 2: 여행자제 · 3: 출국권고 · 4: 여행금지 */
export type AdvisoryLevel = 0 | 1 | 2 | 3 | 4;

export type TravelAdvisory = {
  level: AdvisoryLevel;
  /** 특별여행주의보 대상이면 true (2단계와 3단계 사이, 여행 취소·연기 권고) */
  special?: boolean;
  /** 이 여행지에 해당하는 적용 지역 설명 */
  area: string;
  /** 외교부 국가·지역별 안전정보 페이지 */
  url: string;
};

/** 모든 여행지의 경보를 마지막으로 확인한 날짜 */
export const ADVISORY_CHECKED_AT = "2026-11-16";

export const travelAdvisories = {
  osaka: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  fukuoka: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  taipei: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/372/detail" },
  tokyo: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  sapporo: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  okinawa: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  hongkong: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/377/detail" },
  qingdao: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  bangkok: { level: 1, area: "남부 접경지역·딱 주·캄보디아 국경 50km 이내를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/260/detail" },
  danang: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/86/detail" },
  nhatrang: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/86/detail" },
  cebu: { level: 2, area: "막탄섬(라푸라푸시)·보홀섬은 1단계 여행유의, 세부 시티 등 그 밖의 세부 지역은 2단계 여행자제", url: "https://0404.go.kr/ntnSafetyInfo/252/detail" },
  singapore: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/134/detail" },
  guam: { level: 1, area: "외교부 미국 페이지에 괌을 따로 표기하지 않아 '하와이를 제외한 지역 여행유의' 기준", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  bali: { level: 1, area: "파푸아·말루쿠·아체 등 지정 지역을 제외한 지역 (발리 포함)", url: "https://0404.go.kr/ntnSafetyInfo/181/detail" },
  paris: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/248/detail" },
  kyoto: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  nagoya: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  london: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/159/detail" },
  rome: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/179/detail" },
  barcelona: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/128/detail" },
  honolulu: { level: 0, area: "발령 없음 (미국 중 하와이는 여행경보 대상에서 제외)", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  sydney: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/255/detail" },
  newyork: { level: 1, area: "하와이를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  hanoi: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/86/detail" },
  hochiminh: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/86/detail" },
  shanghai: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  kualalumpur: { level: 1, area: "사바주 동부 해안·도서 지역을 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/56/detail" },
  beijing: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  macau: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/378/detail" },
  losangeles: { level: 1, area: "하와이를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  prague: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/195/detail" },
  vienna: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/163/detail" },
  saipan: { level: 1, area: "외교부 미국 페이지에 북마리아나제도를 따로 표기하지 않아 '하와이를 제외한 지역 여행유의' 기준", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  dubai: { level: 3, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/135/detail" },
  istanbul: { level: 1, area: "남동부 국경 지역 등 2·3단계 지정 지역을 제외한 지역 (이스탄불 포함)", url: "https://0404.go.kr/ntnSafetyInfo/228/detail" },
  ulaanbaatar: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/68/detail" },
  phuquoc: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/86/detail" },
  chiangmai: { level: 1, area: "남부 접경지역·딱 주·캄보디아 국경 50km 이내를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/260/detail" },
  phuket: { level: 1, area: "남부 접경지역·딱 주·캄보디아 국경 50km 이내를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/260/detail" },
  kotakinabalu: { level: 1, area: "사바주 동부 해안·도서 지역을 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/56/detail" },
  boracay: { level: 1, area: "보라카이섬", url: "https://0404.go.kr/ntnSafetyInfo/252/detail" },
  vancouver: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/204/detail" },
  sanfrancisco: { level: 1, area: "하와이를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  lasvegas: { level: 1, area: "하와이를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  melbourne: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/255/detail" },
  beppu: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  matsuyama: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  kobe: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  kaohsiung: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/372/detail" },
  zhangjiajie: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  interlaken: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/127/detail" },
  budapest: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/254/detail" },
  lisbon: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/244/detail" },
  madrid: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/128/detail" },
  maldives: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/309/detail" },
  cairo: { level: 1, area: "카이로 등 나일강 유역 도시지역", url: "https://0404.go.kr/ntnSafetyInfo/178/detail" },
  abudhabi: { level: 3, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/135/detail" },
  doha: { level: 3, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/202/detail" },
  almaty: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/201/detail" },
  tashkent: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/168/detail" },
  xian: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  sanya: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  seattle: { level: 1, area: "하와이를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  toronto: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/204/detail" },
  auckland: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/25/detail" },
  brisbane: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/255/detail" },
  cancun: { level: 2, area: "킨타나로오주(칸쿤) 포함 대부분 지역 2단계 여행자제 (치아파스·시날로아주는 3단계 출국권고, 과나후아토주는 특별여행주의보)", url: "https://0404.go.kr/ntnSafetyInfo/58/detail" },
  hiroshima: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  chengdu: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  amsterdam: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/21/detail" },
  florence: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/179/detail" },
  athens: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/11/detail" },
  kagoshima: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  nagasaki: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  takamatsu: { level: 0, area: "발령 없음 (후쿠시마 원전 반경 30km 등 일부 지정 구역만 출국권고)", url: "https://0404.go.kr/ntnSafetyInfo/183/detail" },
  cairns: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/255/detail" },
  marrakech: { level: 1, area: "서사하라 이외 지역", url: "https://0404.go.kr/ntnSafetyInfo/60/detail" },
  maui: { level: 0, area: "발령 없음 (미국 중 하와이는 여행경보 대상에서 제외)", url: "https://0404.go.kr/ntnSafetyInfo/69/detail" },
  banff: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/204/detail" },
  edinburgh: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/159/detail" },
  queenstown: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/25/detail" },
  krabi: { level: 1, area: "남부 접경지역·딱 주·캄보디아 국경 50km 이내를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/260/detail" },
  pattaya: { level: 1, area: "남부 접경지역·딱 주·캄보디아 국경 50km 이내를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/260/detail" },
  penang: { level: 1, area: "사바주 동부 해안·도서 지역을 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/56/detail" },
  berlin: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/34/detail" },
  dubrovnik: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/218/detail" },
  munich: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/34/detail" },
  milan: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/179/detail" },
  nice: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/248/detail" },
  venice: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/179/detail" },
  dalian: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  harbin: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
  taichung: { level: 0, area: "발령 없음", url: "https://0404.go.kr/ntnSafetyInfo/372/detail" },
  langkawi: { level: 1, area: "사바주 동부 해안·도서 지역을 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/56/detail" },
  siemreap: { level: 1, area: "시엠립 포함 2·3단계 지정 지역 외 전역 (캄보디아-태국 국경 50km 이내·시하누크빌시·캄폿주 보코산·바벳시·포이펫시는 3단계, 그 밖의 시하누크빌주는 2단계)", url: "https://0404.go.kr/ntnSafetyInfo/259/detail" },
  vientiane: { level: 1, area: "골든트라이앵글 경제특구(4단계 여행금지)를 제외한 지역 (비엔티안·방비엥 포함)", url: "https://0404.go.kr/ntnSafetyInfo/36/detail" },
  bohol: { level: 1, area: "보홀섬 (필리핀 내 민다나오·팔라완 남부 등 일부 지역은 2~4단계)", url: "https://0404.go.kr/ntnSafetyInfo/252/detail" },
  dalat: { level: 1, area: "전 지역", url: "https://0404.go.kr/ntnSafetyInfo/86/detail" },
  guilin: { level: 1, area: "티베트·신장위구르(특별여행주의보)를 제외한 지역", url: "https://0404.go.kr/ntnSafetyInfo/189/detail" },
} satisfies Record<DestinationImageKey, TravelAdvisory>;

export const advisoryLabels: Record<AdvisoryLevel, { name: string; guide: string }> = {
  0: { name: "발령 없음", guide: "현재 외교부 여행경보가 발령되어 있지 않습니다." },
  1: { name: "1단계 여행유의", guide: "신변 안전에 특별히 유의하세요." },
  2: { name: "2단계 여행자제", guide: "불필요한 여행은 자제하고 신변 안전에 특별히 유의하세요." },
  3: { name: "3단계 출국권고", guide: "여행 예정자는 여행을 취소하거나 연기하세요 (경유·환승 포함)." },
  4: { name: "4단계 여행금지", guide: "방문이 금지되어 있습니다. 허가 없이 방문하면 처벌받을 수 있습니다." },
};

export const SPECIAL_ADVISORY = { name: "특별여행주의보", guide: "여행을 취소하거나 연기하세요." };

/** 화면에 눈에 띄게 경고해야 하는 경보인지 (2단계 이상 또는 특별여행주의보) */
export function isSeriousAdvisory(a: TravelAdvisory): boolean {
  return a.level >= 2 || a.special === true;
}

export function advisoryName(a: TravelAdvisory): string {
  return a.special ? SPECIAL_ADVISORY.name : advisoryLabels[a.level].name;
}

export function advisoryGuide(a: TravelAdvisory): string {
  return a.special ? SPECIAL_ADVISORY.guide : advisoryLabels[a.level].guide;
}

/**
 * 추천에 넣을 수 있는 여행지인지. 2단계 이상·특별여행주의보 지역은 조건 찾기·비슷한 여행지·홈 추천에서 뺀다.
 * (상세 페이지·목록·검색·비교에서는 경보 표시와 함께 계속 볼 수 있다)
 */
export function isRecommendable(slug: DestinationImageKey): boolean {
  return !isSeriousAdvisory(travelAdvisories[slug]);
}
