import type { IconKey } from "./categories";

/**
 * 홈 Hero 문장형 조건 입력의 선택지. /travel/recommend 쿼리로 전달된다.
 * budget은 일행 전체의 총예산이다 (1인 예산 = budget / people).
 */
export const heroQuery = {
  people: {
    name: "people",
    label: "인원",
    defaultValue: "2",
    options: [
      { value: "1", label: "1명" },
      { value: "2", label: "2명" },
      { value: "3", label: "3명" },
      { value: "4", label: "4명" },
      { value: "5", label: "5명 이상" },
    ],
  },
  budget: {
    name: "budget",
    label: "총예산",
    defaultValue: "2000000",
    options: [
      { value: "500000", label: "50만원" },
      { value: "1000000", label: "100만원" },
      { value: "1500000", label: "150만원" },
      { value: "2000000", label: "200만원" },
      { value: "3000000", label: "300만원" },
      { value: "4000000", label: "400만원" },
      { value: "5000000", label: "500만원" },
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
  month: {
    name: "month",
    label: "여행 시기",
    defaultValue: "any",
    options: [
      { value: "any", label: "상관없음" },
      { value: "1", label: "1월" },
      { value: "2", label: "2월" },
      { value: "3", label: "3월" },
      { value: "4", label: "4월" },
      { value: "5", label: "5월" },
      { value: "6", label: "6월" },
      { value: "7", label: "7월" },
      { value: "8", label: "8월" },
      { value: "9", label: "9월" },
      { value: "10", label: "10월" },
      { value: "11", label: "11월" },
      { value: "12", label: "12월" },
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
    label: "여행 목적",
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
