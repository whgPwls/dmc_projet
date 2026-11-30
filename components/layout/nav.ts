export type NavItem = { label: string; href: string; match: string };

/** match: 현재 경로가 이 접두어로 시작하면 활성 표시 */
export const navItems: NavItem[] = [
  { label: "여행지", href: "/travel", match: "/travel" },
  { label: "비교", href: "/travel/compare", match: "/travel/compare" },
  { label: "조건 찾기", href: "/travel/recommend", match: "/travel/recommend" },
  { label: "시뮬레이션", href: "/travel/simulate", match: "/travel/simulate" },
  { label: "소비", href: "/spend", match: "/spend" },
  { label: "가이드", href: "/guides", match: "/guides" },
];

export function isActive(pathname: string, item: NavItem): boolean {
  if (!pathname.startsWith(item.match)) return false;
  // "/travel"은 하위 기능 페이지(조건 찾기·시뮬레이션)에서는 활성 표시하지 않는다.
  const moreSpecific = navItems.some(
    (other) =>
      other !== item &&
      other.match.startsWith(item.match) &&
      other.match.length > item.match.length &&
      pathname.startsWith(other.match),
  );
  return !moreSpecific;
}
