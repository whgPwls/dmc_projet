/**
 * 데이터 신뢰도 상태
 * - sample:   개발용 자리표시 값. 실제 가격/통계가 아님. UI에 항상 "샘플" 표시.
 * - estimate: 출처를 근거로 한 추정치. source 필수.
 * - verified: 출처에서 직접 확인한 값. source 필수.
 */
export type DataStatus = "sample" | "estimate" | "verified";

export type Source = {
  name: string;
  url?: string;
  /** 조사한 날짜 (YYYY-MM-DD) */
  retrievedAt: string;
};

/** 출처·상태가 붙은 값. 실제 데이터로 교체할 때 status/source/note만 채우면 된다. */
export type Sourced<T> =
  | { value: T; status: "sample"; source?: undefined; note?: string }
  | { value: T; status: "estimate" | "verified"; source: Source; note?: string };

export type Range = { min: number; max: number };

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: {
    author: string;
    /** 예: "Unsplash" */
    source: string;
    url?: string;
    license?: string;
  };
};
