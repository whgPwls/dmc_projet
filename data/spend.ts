import type { Range, Sourced } from "@/lib/types/common";
import type { IconKey } from "./categories";

/**
 * 소비 비교 데이터 (/spend, /spend/simulate).
 * 가격은 모두 현재 샘플 값이다. 실제 값으로 교체할 때는 status를 "estimate" | "verified"로 바꾸고 source를 채운다.
 * 모든 값이 샘플이 아니게 되면 소비 페이지가 검색엔진 색인 대상이 된다 (isSpendIndexable).
 * 여행은 data/travel의 여행지 경비를 그대로 쓰므로 여기에는 안내 문구만 둔다.
 */

export type SpendKey = "travel" | "living" | "electronics" | "hobby";

const sample = <T,>(value: T, note?: string): Sourced<T> => ({ value, status: "sample", note });
const r = (min: number, max: number): Range => ({ min, max });

export type SpendGuide = {
  key: SpendKey;
  label: string;
  nameEn: string;
  icon: IconKey;
  /** 시뮬레이션 결과 카드의 질문 */
  question: string;
  intro: string;
  /** 비용을 좌우하는 요인 */
  drivers: { title: string; body: string }[];
  tips: string[];
};

export const spendGuides: SpendGuide[] = [
  {
    key: "travel",
    label: "여행",
    nameEn: "Travel",
    icon: "travel",
    question: "어디까지 갈 수 있을까",
    intro:
      "해외여행 경비는 항공·숙박·식비·현지 교통 네 가지로 나뉩니다. 같은 예산이라도 가까운 일본·대만은 3박 4일을 넉넉하게, 동남아 휴양지는 항공권만 잘 잡으면 4박 이상도 가능합니다.",
    drivers: [
      { title: "항공권", body: "출발 2~3개월 전 예약과 비수기 출발이 가장 큰 절약 포인트입니다. 연휴·방학 기간에는 같은 노선도 두 배 가까이 오릅니다." },
      { title: "숙박 등급", body: "일정이 길수록 숙박비 비중이 커집니다. 2인 1실로 나누면 1인 부담이 크게 줄어듭니다." },
      { title: "일정 길이", body: "항공권은 고정비라서 일정을 하루 늘려도 총비용은 숙박·식비만큼만 늘어납니다. 장거리일수록 길게 가는 편이 효율적입니다." },
    ],
    tips: [
      "가격 알림을 걸어두고 특가가 뜰 때 항공권부터 확보하세요.",
      "공항~시내 교통은 공항철도·버스가 택시보다 훨씬 저렴합니다.",
      "현지 결제는 환전 수수료가 낮은 카드나 환전 우대를 활용하세요.",
    ],
  },
  {
    key: "living",
    label: "자취",
    nameEn: "Living",
    icon: "living",
    question: "몇 달을 살 수 있을까",
    intro:
      "자취 비용은 매달 나가는 월세·관리비·공과금·식비·통신비와, 처음 한 번 드는 보증금·이사·살림살이 비용으로 나뉩니다. 보증금은 돌려받는 돈이라 여기서는 매달 나가는 생활비만 계산합니다.",
    drivers: [
      { title: "지역과 월세", body: "월세는 지역과 역세권 여부에 따라 가장 크게 달라지는 항목으로, 전체 생활비의 절반 가까이를 차지하기도 합니다." },
      { title: "관리비 포함 항목", body: "관리비에 인터넷·수도·난방이 포함되는지에 따라 실제 부담이 달라집니다. 계약 전에 포함 항목을 꼭 확인하세요." },
      { title: "식비 습관", body: "배달 위주면 식비가 두 배 가까이 늘어납니다. 장을 봐서 해먹는 비중이 생활비 차이를 만듭니다." },
    ],
    tips: [
      "같은 월세라면 관리비 포함 항목까지 합쳐 실제 월 부담으로 비교하세요.",
      "알뜰폰 요금제로 바꾸면 통신비를 월 몇만 원 줄일 수 있습니다.",
      "보증금을 올리고 월세를 낮추는 조정이 가능한지 문의해보세요.",
    ],
  },
  {
    key: "electronics",
    label: "전자제품",
    nameEn: "Electronics",
    icon: "electronics",
    question: "어떤 급의 제품을 살 수 있을까",
    intro:
      "전자제품은 같은 종류라도 용도에 따라 필요한 등급이 다릅니다. 문서 작업·영상 시청이 대부분이라면 보급형으로 충분하고, 영상 편집·게임처럼 성능이 필요한 용도에만 상위 등급이 의미가 있습니다.",
    drivers: [
      { title: "용도", body: "가장 무거운 작업이 무엇인지가 등급을 정합니다. 쓰지 않을 성능에 돈을 쓰는 경우가 가장 흔한 과소비입니다." },
      { title: "출시 시기", body: "신제품 출시 직후보다 이전 세대 모델이 할인될 때 같은 예산으로 더 높은 등급을 살 수 있습니다." },
      { title: "저장 용량·메모리", body: "같은 모델도 용량 옵션에 따라 수십만 원 차이가 납니다. 나중에 늘릴 수 없는 메모리는 넉넉하게 고르는 편이 좋습니다." },
    ],
    tips: [
      "학생·교직원 할인, 카드사 할인, 정기 할인 행사 시기를 확인하세요.",
      "리퍼·전시 제품은 보증 기간과 판매처를 확인하면 좋은 선택지가 됩니다.",
      "본체 외에 케이스·충전기·보증 연장 같은 추가 비용도 예산에 넣으세요.",
    ],
  },
  {
    key: "hobby",
    label: "취미",
    nameEn: "Hobby",
    icon: "hobby",
    question: "얼마나 오래 즐길 수 있을까",
    intro:
      "취미 비용은 처음 장비를 갖추는 시작 비용과 매달 드는 유지 비용으로 나뉩니다. 시작 비용이 큰 취미는 오래 할수록, 월 비용이 큰 취미는 짧게 해볼수록 부담이 줄어듭니다.",
    drivers: [
      { title: "시작 비용", body: "골프·사진처럼 장비가 필요한 취미는 처음에 목돈이 듭니다. 중고·대여로 시작하면 부담을 크게 줄일 수 있습니다." },
      { title: "수업 방식", body: "그룹 수업과 개인 레슨은 같은 종목도 두세 배 차이가 납니다. 기초만 개인 레슨으로 배우는 방법도 있습니다." },
      { title: "등록 기간", body: "장기 등록은 월 단가가 낮지만 중간에 그만두면 손해입니다. 처음에는 1~3개월로 맞는지 확인하세요." },
    ],
    tips: [
      "구민·시민 체육센터 프로그램은 사설 시설보다 저렴한 경우가 많습니다.",
      "장비는 입문용 중고로 시작하고, 계속할 확신이 생기면 바꾸세요.",
      "체험 수업·1일권으로 먼저 해보고 등록하세요.",
    ],
  },
];

/* ───────── 자취: 지역별 월 생활비 (1인) ───────── */

export type LivingItem = { label: string; monthly: Range };
export type LivingOption = { id: string; name: string; note: string; items: LivingItem[]; data: Sourced<null> };

/** 지역과 관계없이 비슷한 항목 */
const commonLiving: LivingItem[] = [
  { label: "공과금 (전기·가스·수도)", monthly: r(50_000, 100_000) },
  { label: "식비", monthly: r(350_000, 550_000) },
  { label: "통신비", monthly: r(20_000, 70_000) },
  { label: "생활용품", monthly: r(30_000, 60_000) },
];

export const livingOptions: LivingOption[] = [
  {
    id: "seoul",
    name: "서울 원룸",
    note: "역세권 원룸 기준",
    items: [{ label: "월세", monthly: r(550_000, 800_000) }, { label: "관리비", monthly: r(70_000, 120_000) }, ...commonLiving],
    data: sample(null),
  },
  {
    id: "metro",
    name: "수도권 원룸",
    note: "경기·인천 역세권 원룸 기준",
    items: [{ label: "월세", monthly: r(400_000, 600_000) }, { label: "관리비", monthly: r(50_000, 100_000) }, ...commonLiving],
    data: sample(null),
  },
  {
    id: "city",
    name: "지방 광역시 원룸",
    note: "부산·대구·대전 등 도심 원룸 기준",
    items: [{ label: "월세", monthly: r(300_000, 450_000) }, { label: "관리비", monthly: r(40_000, 80_000) }, ...commonLiving],
    data: sample(null),
  },
];

/* ───────── 전자제품: 종류별 등급 가격 ───────── */

export type ProductTier = { name: string; use: string; price: Sourced<Range> };
export type ProductGroup = { id: string; name: string; tiers: ProductTier[] };

export const productGroups: ProductGroup[] = [
  {
    id: "laptop",
    name: "노트북",
    tiers: [
      { name: "보급형", use: "문서·인강·영상 시청", price: sample(r(600_000, 900_000)) },
      { name: "중급형", use: "대학 과제·가벼운 사진 편집", price: sample(r(1_000_000, 1_500_000)) },
      { name: "고급형", use: "영상 편집·게임·개발", price: sample(r(2_000_000, 3_500_000)) },
    ],
  },
  {
    id: "phone",
    name: "스마트폰",
    tiers: [
      { name: "보급형", use: "메신저·SNS·기본 촬영", price: sample(r(300_000, 600_000)) },
      { name: "중급형", use: "게임·카메라 성능 중시", price: sample(r(700_000, 1_000_000)) },
      { name: "플래그십", use: "최고 성능·카메라", price: sample(r(1_200_000, 2_000_000)) },
    ],
  },
  {
    id: "tablet",
    name: "태블릿",
    tiers: [
      { name: "기본형", use: "영상 시청·필기", price: sample(r(400_000, 700_000)) },
      { name: "고급형", use: "드로잉·노트북 대용", price: sample(r(1_000_000, 1_800_000)) },
    ],
  },
  {
    id: "audio",
    name: "무선 이어폰",
    tiers: [
      { name: "기본형", use: "통화·음악 감상", price: sample(r(50_000, 150_000)) },
      { name: "노이즈 캔슬링", use: "출퇴근·집중", price: sample(r(200_000, 400_000)) },
    ],
  },
];

/* ───────── 취미: 시작 비용 + 월 비용 ───────── */

export type HobbyOption = { id: string; name: string; note: string; setup: Sourced<Range>; monthly: Sourced<Range> };

export const hobbyOptions: HobbyOption[] = [
  { id: "gym", name: "헬스", note: "일반 헬스장 자유 이용", setup: sample(r(50_000, 150_000), "운동복·운동화"), monthly: sample(r(40_000, 80_000)) },
  { id: "swim", name: "수영", note: "주 2~3회 강습", setup: sample(r(50_000, 120_000), "수영복·수경·수모"), monthly: sample(r(80_000, 140_000)) },
  { id: "pilates", name: "필라테스", note: "그룹 수업 주 2회", setup: sample(r(30_000, 80_000), "운동복·양말"), monthly: sample(r(200_000, 320_000)) },
  { id: "golf", name: "골프 입문", note: "연습장 + 주 1회 레슨", setup: sample(r(500_000, 1_500_000), "입문용 클럽 세트·장갑·신발"), monthly: sample(r(250_000, 450_000)) },
  { id: "game", name: "콘솔 게임", note: "콘솔 구매 + 월 구독", setup: sample(r(450_000, 800_000), "콘솔·게임 타이틀 1~2개"), monthly: sample(r(10_000, 30_000)) },
  { id: "photo", name: "사진", note: "미러리스 입문", setup: sample(r(900_000, 1_800_000), "카메라 본체·렌즈·메모리"), monthly: sample(r(0, 30_000)) },
];

/* ───────── 계산 ───────── */

export const mid = (x: Range) => (x.min + x.max) / 2;

export function livingMonthly(o: LivingOption): Range {
  return o.items.reduce((s, i) => ({ min: s.min + i.monthly.min, max: s.max + i.monthly.max }), r(0, 0));
}

/** 소비 데이터가 모두 샘플이 아니어야 소비 페이지가 검색엔진 색인 대상이 된다. */
export function isSpendIndexable(): boolean {
  const all: Sourced<unknown>[] = [
    ...livingOptions.map((o) => o.data),
    ...productGroups.flatMap((g) => g.tiers.map((t) => t.price)),
    ...hobbyOptions.flatMap((h) => [h.setup, h.monthly]),
  ];
  return all.every((s) => s.status !== "sample");
}
