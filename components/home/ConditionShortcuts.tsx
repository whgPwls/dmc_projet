import Link from "next/link";
import { heroQuery } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/**
 * 자주 찾는 조건 조합으로 바로 검색하는 홈 섹션.
 * 링크 문구가 사람들이 검색하는 문장(예: "혼자 100만원으로 3박 4일")이 되도록 구성한다.
 */
type Query = { people: string; budget: string; nights: string; with: string; focus: string };

const defaults: Query = {
  people: heroQuery.people.defaultValue,
  budget: heroQuery.budget.defaultValue,
  nights: heroQuery.nights.defaultValue,
  with: heroQuery.companion.defaultValue,
  focus: heroQuery.focus.defaultValue,
};

function recommendHref(q: Partial<Query>): string {
  return `/travel/recommend?${new URLSearchParams({ ...defaults, ...q })}`;
}

const topics: { key: string; title: string; desc: string; links: { label: string; q: Partial<Query> }[] }[] = [
  {
    key: "budget",
    title: "예산·기간으로",
    desc: "가진 돈과 쉴 수 있는 날짜로 갈 수 있는 곳",
    links: [
      { label: "혼자 50만원으로 1박 2일", q: { people: "1", with: "solo", budget: "500000", nights: "1" } },
      { label: "혼자 100만원으로 3박 4일", q: { people: "1", with: "solo", budget: "1000000", nights: "3" } },
      { label: "둘이서 200만원으로 3박 4일", q: { people: "2", budget: "2000000", nights: "3" } },
      { label: "4명이 400만원으로 4박 5일", q: { people: "4", with: "family", budget: "4000000", nights: "4" } },
    ],
  },
  {
    key: "with",
    title: "누구와 가나요",
    desc: "인원과 동행에 맞춰 숙박·이동 경비를 다시 계산",
    links: [
      { label: "혼자 떠나는 여행", q: { with: "solo", people: "1", budget: "1000000" } },
      { label: "친구와 함께하는 여행", q: { with: "friends", people: "2" } },
      { label: "연인과 둘이 가는 여행", q: { with: "partner", people: "2" } },
      { label: "가족 4명 여행", q: { with: "family", people: "4", budget: "4000000" } },
    ],
  },
  {
    key: "focus",
    title: "여행 목적으로",
    desc: "맛집·쇼핑·관광·자연·휴양 중 가장 중요한 한 가지",
    links: heroQuery.focus.options.filter((o) => o.value !== "any").map((o) => ({ label: `${o.label} 여행`, q: { focus: o.value } })),
  },
];

export function ConditionShortcuts() {
  return (
    <section aria-labelledby="shortcuts-title" className="border-t border-line">
      <Container className="grid gap-12 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Popular conditions</p>
          <h2 id="shortcuts-title" className="mt-3 text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.04em]">
            지역보다 먼저,
            <br />
            내 조건부터.
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-muted">
            WHERE TO?는 <strong className="font-semibold text-ink">예산</strong>,{" "}
            <strong className="font-semibold text-ink">여행 기간</strong>,{" "}
            <strong className="font-semibold text-ink">인원</strong>,{" "}
            <strong className="font-semibold text-ink">여행 목적</strong>에 맞는 해외여행지를 추천하고, 1인·전체 여행 경비와 월별
            날씨를 비교하는 여행 정보 사이트입니다. 예산별 해외여행 계획을 세울 때 먼저 조건을 넣어보세요. 모든 숫자에는 출처와 데이터 상태를 함께 표시합니다.
          </p>
          <Link href="/about/data" className="group mt-6 inline-flex text-[14px] font-semibold">
            <span className="underline-offset-4 group-hover:underline">데이터 출처와 기준</span>
            <span aria-hidden className="ml-1.5 transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {topics.map((t, idx) => (
            <Reveal key={t.key} delay={idx * 80}>
              <h3 className="border-b border-ink pb-3 text-[18px] font-bold tracking-[-0.03em]">{t.title}</h3>
              <p className="mt-3 text-[13px] leading-5 text-muted">{t.desc}</p>
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {t.links.map((l) => (
                  <li key={l.label}>
                    <Link href={recommendHref(l.q)} className="group flex items-baseline justify-between gap-3 py-3">
                      <span className="text-[14px] font-medium underline-offset-4 group-hover:underline">{l.label}</span>
                      <span aria-hidden className="shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-ink">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
