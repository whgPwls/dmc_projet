import type { Metadata } from "next";
import Link from "next/link";
import { heroQuery } from "@/data/home";
import { manwon, nightsLabel } from "@/lib/format";
import { optionLabel } from "@/lib/recommend";
import { recommendHref, search, type ParsedConditions, type SearchHit } from "@/lib/search";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SearchBar } from "@/components/layout/SearchBar";

// 검색 결과는 검색어마다 URL이 생기므로 색인하지 않는다 (robots.ts에서 크롤링도 막는다).
export const metadata: Metadata = { title: "검색", robots: { index: false, follow: true } };

const suggestions = ["100만원 2박 3일", "가족 휴양", "오사카", "야시장", "라멘", "해변", "노트북", "자취 월세", "골프"];

function conditionChips(c: ParsedConditions): string[] {
  return [
    c.budget && `예산 ${manwon(c.budget)}원`,
    c.nights && nightsLabel(c.nights),
    c.people && `${c.people}명`,
    c.month && `${c.month}월`,
    c.with && optionLabel(heroQuery.companion, c.with),
    c.focus && `${optionLabel(heroQuery.focus, c.focus)} 여행`,
  ].filter((x): x is string => Boolean(x));
}

function ResultGroup({ id, title, hits }: { id: string; title: string; hits: SearchHit[] }) {
  if (!hits.length) return null;
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="border-b border-ink pb-3 text-[20px] font-bold tracking-[-0.03em]">
        {title} <span className="text-muted tabular-nums">{hits.length}</span>
      </h2>
      <ul className="divide-y divide-line">
        {hits.map((h) => (
          <li key={h.href + h.title}>
            <Link href={h.href} className="group block py-5">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">{h.eyebrow}</p>
              <p className="mt-1 text-[19px] font-bold tracking-[-0.03em] underline-offset-4 group-hover:underline">{h.title}</p>
              <p className="mt-1 line-clamp-2 text-[14px] leading-6 text-muted">{h.description}</p>
              {h.matched && (
                <p className="mt-2 inline-flex rounded-full bg-subtle px-2.5 py-0.5 text-[12px] font-medium text-ink/80">{h.matched}</p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Suggestions() {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {suggestions.map((s) => (
        <li key={s}>
          <Link
            href={`/search?q=${encodeURIComponent(s)}`}
            className="inline-flex h-9 items-center rounded-full border border-line bg-surface px-4 text-[14px] font-medium transition-colors hover:border-ink"
          >
            {s}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim().slice(0, 100) : "";
  const r = query ? search(query) : undefined;
  const total = r ? r.destinations.length + r.spend.length + r.pages.length : 0;
  const chips = r ? conditionChips(r.conditions) : [];

  return (
    <Container className="pt-12 pb-24 lg:pt-16">
      <header className="max-w-3xl">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">Search</p>
        <h1 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.045em]">
          {query ? `“${query}” 검색 결과` : "검색"}
        </h1>
        {/* key: 추천 칩 등으로 검색어가 바뀌면 입력칸도 새 검색어로 바꾼다 (defaultValue는 처음 한 번만 반영됨) */}
        <SearchBar key={query} id="page-search" size="lg" defaultValue={query} className="mt-8" />
        {query && (
          <p className="mt-4 text-[14px] text-muted" aria-live="polite">
            {total > 0
              ? `${total}건의 결과`
              : r?.hasConditions
                ? "검색어에서 조건을 읽었어요. 아래에서 바로 찾아보세요."
                : "일치하는 결과가 없습니다."}
          </p>
        )}
      </header>

      {!query && (
        <section aria-labelledby="suggest-title" className="mt-12">
          <h2 id="suggest-title" className="text-[16px] font-bold">
            이렇게 검색해 보세요
          </h2>
          <p className="mt-1 text-[14px] text-muted">여행지·음식·볼거리 이름이나, 예산·일정·동행 같은 조건을 그대로 적으면 됩니다.</p>
          <Suggestions />
        </section>
      )}

      {r?.hasConditions && (
        <section aria-labelledby="cond-title" className="mt-12 rounded-panel bg-ink p-6 text-white sm:p-8">
          <h2 id="cond-title" className="text-[13px] font-semibold tracking-[0.14em] text-white/55 uppercase">
            검색어에서 읽은 조건
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c} className="rounded-full bg-white/10 px-3 py-1 text-[14px] font-semibold">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={recommendHref(r.conditions)} variant="accent">
              이 조건으로 여행지 찾기
            </ButtonLink>
            {r.conditions.budget && (
              <ButtonLink href={`/spend/simulate?budget=${r.conditions.budget}`} variant="ghost">
                {manwon(r.conditions.budget)}원으로 할 수 있는 것
              </ButtonLink>
            )}
          </div>
        </section>
      )}

      {r && (
        <>
          <ResultGroup id="dest-title" title="여행지" hits={r.destinations} />
          <ResultGroup id="spend-title" title="소비 정보" hits={r.spend} />
          <ResultGroup id="pages-title" title="도구·안내" hits={r.pages} />
        </>
      )}

      {query && total === 0 && (
        <section aria-labelledby="none-title" className="mt-12">
          <h2 id="none-title" className="text-[16px] font-bold">
            {r?.hasConditions ? "다른 검색어도 시도해 보세요" : "다른 검색어로 찾아보세요"}
          </h2>
          <Suggestions />
        </section>
      )}
    </Container>
  );
}
