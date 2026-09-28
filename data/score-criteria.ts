/**
 * 여행지 scores(1~5)의 편집자 평가 기준.
 * 이 값은 이용자 통계나 객관적 평가가 아니라, 아래 기준에 따라 편집자가 산정한 참고 지표다.
 * /about/data 페이지와 UI 라벨이 모두 이 파일을 참조한다.
 */
export type ScoreAxis =
  | "food"
  | "shopping"
  | "sightseeing"
  | "nature"
  | "relaxation"
  | "mobility";

export type ScoreCriterion = {
  axis: ScoreAxis;
  label: string;
  question: string;
  levels: { 1: string; 3: string; 5: string };
};

export const scoreCriteria: ScoreCriterion[] = [
  {
    axis: "food",
    label: "맛집",
    question: "음식이 여행의 주된 목적이 될 수 있는가?",
    levels: {
      1: "식사는 해결하는 수준",
      3: "대표 음식이 있고 찾아갈 만한 식당이 있음",
      5: "음식 자체가 대표 여행 목적으로 꼽힘",
    },
  },
  {
    axis: "shopping",
    label: "쇼핑",
    question: "쇼핑 구역의 규모와 다양성은 어떤가?",
    levels: {
      1: "기념품 위주",
      3: "쇼핑 거리·몰이 있음",
      5: "쇼핑이 대표 여행 목적으로 꼽힘",
    },
  },
  {
    axis: "sightseeing",
    label: "관광",
    question: "대표 관광지의 수와 밀도는 어떤가?",
    levels: {
      1: "대표 관광지가 소수",
      3: "일정 2~3일을 채울 만큼 있음",
      5: "일정을 늘려도 볼거리가 남음",
    },
  },
  {
    axis: "nature",
    label: "자연",
    question: "도심에서 접근 가능한 자연 경관이 있는가?",
    levels: {
      1: "도심 위주",
      3: "당일로 다녀올 자연 명소가 있음",
      5: "자연 경관이 대표 여행 목적으로 꼽힘",
    },
  },
  {
    axis: "relaxation",
    label: "휴양",
    question: "쉬는 여행을 하기에 적합한가?",
    levels: {
      1: "이동·관광 중심",
      3: "온천·해변·카페 등 쉴 곳이 있음",
      5: "휴양이 대표 여행 목적으로 꼽힘",
    },
  },
  {
    axis: "mobility",
    label: "이동 편의",
    question: "공항 접근성과 대중교통 이용이 쉬운가?",
    levels: {
      1: "렌터카·택시가 사실상 필요",
      3: "대중교통으로 주요 지역 이동 가능",
      5: "공항·도심 연결이 빠르고 노선이 촘촘함",
    },
  },
];

export const scoreLabel = Object.fromEntries(
  scoreCriteria.map((c) => [c.axis, c.label]),
) as Record<ScoreAxis, string>;

/** UI에서 점수 옆에 붙이는 공통 문구 */
export const SCORE_DISCLAIMER = "편집자 기준 참고 지표 · 이용자 통계 아님";
