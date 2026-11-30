/**
 * 운영 정보와 푸터 표시 정보.
 * - business·contact는 문의·개인정보처리방침·이용약관 페이지에서 쓴다 (footerValue).
 * - credit·familySites는 푸터 맨 아래 줄에 표시한다 (components/layout/Footer.tsx).
 * - href가 빈 문자열이면 링크 없이 글자만 표시된다.
 */
export type FooterField = { label: string; value: string };
export type FooterLink = { label: string; href: string };

export const footerInfo: {
  business: FooterField[];
  contact: FooterField[];
  policies: FooterLink[];
  /** 푸터 맨 아래 왼쪽: 만든 사람·만든 계기·저작권 연도 */
  credit: { maker: string; project: string; copyrightYear: string };
  /** 푸터 맨 아래 오른쪽 FAMILY SITE 목록 (새 탭으로 열린다) */
  familySites: FooterLink[];
} = {
  business: [
    { label: "대표", value: "조혜진" },
    { label: "주소", value: "경기도 광명시" },
  ],
  contact: [
    { label: "이메일", value: "heajin0305@naver.com" },
  ],
  policies: [
    { label: "이용약관", href: "/terms" },
    { label: "개인정보처리방침", href: "/privacy" },
  ],
  credit: { maker: "조혜진", project: "2026 웹페이지 만들기 수업", copyrightYear: "2026" },
  familySites: [
    { label: "원클릭에이아이", href: "https://oneclickai.co.kr" },
    { label: "트립다트", href: "https://tripdart.kr" },
  ],
};

/** 사업자·문의 정보에서 라벨로 값을 찾는다. 비어 있으면 빈 문자열. (문의·개인정보처리방침 페이지에서 사용) */
export function footerValue(label: string): string {
  return [...footerInfo.business, ...footerInfo.contact].find((f) => f.label === label)?.value ?? "";
}

/** 약관·개인정보처리방침 시행일. 내용을 바꾸면 날짜도 함께 바꾼다. */
export const POLICY_EFFECTIVE_DATE = "2026-11-30";
