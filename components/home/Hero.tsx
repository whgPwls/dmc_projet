import { Container } from "@/components/ui/Container";
import { QueryBuilder } from "./QueryBuilder";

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
      </Container>
    </section>
  );
}
