import type { Metadata } from "next";
import Link from "next/link";
import { destinationSummaries } from "@/data/travel/destinations";
import { isRecommendable } from "@/data/travel/advisories";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없어요",
  robots: { index: false, follow: true },
};

/** 없는 주소로 들어왔을 때 보여주는 화면. 여행지 목록으로 다시 이어지게 한다. */
export default function NotFound() {
  const picks = destinationSummaries.filter((s) => isRecommendable(s.slug)).slice(0, 8);
  return (
    <Container className="flex flex-1 flex-col justify-center py-24">
      <p className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">404</p>
      <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">
        찾는 페이지가 없어요
      </h1>
      <p className="mt-5 max-w-lg text-[16px] leading-7 text-muted">
        주소가 바뀌었거나 잘못 입력된 것 같아요. 아래에서 여행지를 골라 다시 둘러보세요.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/travel">여행지 전체 보기</ButtonLink>
        <ButtonLink href="/" variant="ghost">
          홈으로
        </ButtonLink>
      </div>
      <ul className="mt-12 flex flex-wrap gap-2">
        {picks.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/travel/${d.slug}`}
              className="inline-flex rounded-full bg-subtle px-4 py-2 text-[14px] font-semibold text-muted transition-colors hover:text-ink"
            >
              {d.name}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
