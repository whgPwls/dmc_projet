import { ArrowUpRight, Scale } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { destinationSummaries } from "@/data/travel/destinations";
import { QueryBuilder } from "./QueryBuilder";

/** 조건 검색 바로 아래에 두는 사이트의 두 가지 장점. highlight는 제목에서 강조색으로 크게 보이는 부분 */
const strengths = [
  {
    Icon: Scale,
    highlight: `여행지 ${destinationSummaries.length}곳`,
    title: "같은 기준으로 비교",
    body: "항공권·숙박·식비·교통비와 월별 날씨를 모든 여행지에서 같은 방법으로 정리해, 나란히 놓고 비교해도 의미가 있습니다.",
  },
  {
    Icon: ArrowUpRight,
    highlight: "출처 클릭 한 번에",
    title: "최신 가격 확인·예약까지",
    body: "모든 숫자에 출처가 붙어 있고, 항공권·숙소는 출처를 누르면 바로 최신 가격을 확인하고 예약까지 이어서 할 수 있습니다.",
  },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      {/* 배경 광원만 잘라낸다 — section에 overflow-hidden을 주면 검색 바 드롭다운이 잘린다 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/3 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-accent),transparent)] opacity-[0.07]" />
      </div>
      <Container className="relative pt-12 pb-10 md:pt-16 lg:pt-20 lg:pb-14">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-14">
          <div className="min-w-0">
            {/* 검색 핵심 키워드는 H1에 두고, 브랜드 슬로건은 아래 큰 서브 카피로 둔다 (디자인은 기존과 같음) */}
            <h1 id="hero-title" className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-muted uppercase">
              <span aria-hidden className="h-px w-6 bg-ink" />
              예산에 맞는 해외여행지 찾기
            </h1>

            <p className="mt-6 text-[clamp(1.875rem,1rem+4.2vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.05em]">
              어디로 갈지 고민될 때,
              <br />
              <span className="underline decoration-accent decoration-2 underline-offset-[0.16em] lg:decoration-[3px]">
                조건부터
              </span>{" "}
              넣어보세요.
            </p>
          </div>

          <p className="max-w-xl text-[16px] leading-7 text-muted sm:text-[17px] lg:pb-2">
            <strong className="font-semibold text-ink">예산</strong>, <strong className="font-semibold text-ink">여행 기간</strong>,{" "}
            <strong className="font-semibold text-ink">인원</strong>, <strong className="font-semibold text-ink">여행 목적</strong>만
            넣으면 조건에 맞는 해외여행지 추천과 1인·전체 예상 경비, 월별 날씨를 함께 보여드립니다.
          </p>
        </div>

        <div className="mt-10 lg:mt-12">
          <QueryBuilder />
        </div>

        <ul aria-label="WHERE TO?의 장점" className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:gap-4">
          {strengths.map(({ Icon, highlight, title, body }) => (
            <li
              key={title}
              className="flex gap-4 rounded-card border border-accent/25 bg-accent-soft p-5 sm:p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-white shadow-sm">
                <Icon aria-hidden size={22} strokeWidth={2.25} />
              </span>
              <div className="min-w-0">
                <p className="text-[18px] leading-snug font-bold tracking-[-0.03em] sm:text-[20px]">
                  <span className="text-accent-ink">{highlight}</span> {title}
                </p>
                <p className="mt-1.5 text-[14px] leading-6 text-ink/70">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
