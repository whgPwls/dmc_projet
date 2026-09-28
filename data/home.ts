import type { IconKey } from "./categories";
import type { Sourced } from "@/lib/types/common";
import type { ScoreAxis } from "./score-criteria";

/**
 * Hero 오른쪽 에디토리얼 데이터 카드.
 * estimatedCost는 샘플 값(실제 여행 경비 아님), scores는 편집자 참고 지표(샘플)다.
 * STEP 2에서 여행지 데이터가 생기면 해당 데이터를 참조하도록 교체한다.
 */
export const heroFeature: {
  slug: "osaka";
  nights: number;
  estimatedCost: Sourced<number>;
  scores: { axis: ScoreAxis; label: string; value: 1 | 2 | 3 | 4 | 5 }[];
  compareWith: string[];
} = {
  slug: "osaka",
  nights: 3,
  estimatedCost: { value: 820_000, status: "sample", note: "1인 기준 화면 예시 값" },
  scores: [
    { axis: "food", label: "Food", value: 5 },
    { axis: "shopping", label: "Shopping", value: 4 },
  ],
  compareWith: ["fukuoka", "taipei"],
};

/** 홈 Hero 문장형 조건 입력의 선택지. /travel/recommend 쿼리로 전달된다. */
export const heroQuery = {
  budget: {
    name: "budget",
    label: "예산",
    defaultValue: "1000000",
    options: [
      { value: "500000", label: "50만원" },
      { value: "1000000", label: "100만원" },
      { value: "1500000", label: "150만원" },
      { value: "2000000", label: "200만원" },
      { value: "3000000", label: "300만원" },
    ],
  },
  nights: {
    name: "nights",
    label: "기간",
    defaultValue: "3",
    options: [
      { value: "1", label: "1박 2일" },
      { value: "2", label: "2박 3일" },
      { value: "3", label: "3박 4일" },
      { value: "4", label: "4박 5일" },
      { value: "6", label: "6박 7일" },
    ],
  },
  companion: {
    name: "with",
    label: "동행",
    defaultValue: "friends",
    options: [
      { value: "solo", label: "혼자" },
      { value: "friends", label: "친구와" },
      { value: "partner", label: "연인과" },
      { value: "family", label: "가족과" },
    ],
  },
  focus: {
    name: "focus",
    label: "여행 스타일",
    defaultValue: "food",
    options: [
      { value: "food", label: "맛집" },
      { value: "shopping", label: "쇼핑" },
      { value: "sightseeing", label: "관광" },
      { value: "nature", label: "자연" },
      { value: "relaxation", label: "휴양" },
    ],
  },
} as const;

/** 홈 "오늘의 선택" — 사용자가 고르는 질문. 금액은 사용자가 가정하는 예산이며 가격 정보가 아니다. */
export const todayChoice = {
  budget: 1_000_000,
  question: "100만원이 있다면?",
  options: [
    { key: "travel", label: "여행", hint: "며칠, 어디까지 갈 수 있을까", icon: "travel" },
    { key: "electronics", label: "전자제품", hint: "어떤 급의 제품을 고를 수 있을까", icon: "electronics" },
    { key: "living", label: "자취", hint: "몇 달의 생활비가 될까", icon: "living" },
    { key: "hobby", label: "취미", hint: "얼마나 오래 즐길 수 있을까", icon: "hobby" },
  ] satisfies { key: string; label: string; hint: string; icon: IconKey }[],
};
