/**
 * 푸터에 표시할 운영 정보. 값을 채우면 그대로 표시된다.
 * - value가 빈 문자열이면 "—"로 표시된다 (자리만 잡아둔 상태).
 * - href가 빈 문자열이면 링크 없이 글자만 표시된다.
 */
export type FooterField = { label: string; value: string };
export type FooterLink = { label: string; href: string };

export const footerInfo: {
  business: FooterField[];
  contact: FooterField[];
  policies: FooterLink[];
  social: FooterLink[];
  /** 저작권 표기 이름. 비우면 사이트 이름을 쓴다. */
  copyrightHolder: string;
} = {
  business: [
    { label: "대표", value: "조혜진" },
    { label: "주소", value: "경기도 광명시 소하2동" },
  ],
  contact: [
    { label: "이메일", value: "heajin0305@naver.com" },
  ],
  policies: [
    { label: "이용약관", href: "/terms" },
    { label: "개인정보처리방침", href: "/privacy" },
  ],
  social: [],
  copyrightHolder: "",
};

/** 사업자·문의 정보에서 라벨로 값을 찾는다. 비어 있으면 빈 문자열. (문의·개인정보처리방침 페이지에서 사용) */
export function footerValue(label: string): string {
  return [...footerInfo.business, ...footerInfo.contact].find((f) => f.label === label)?.value ?? "";
}

/** 약관·개인정보처리방침 시행일. 내용을 바꾸면 날짜도 함께 바꾼다. */
export const POLICY_EFFECTIVE_DATE = "2026-11-02";
