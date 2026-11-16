import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { manwon, nightsLabel, topic, wonRange } from "@/lib/format";
import { destinationSummaries } from "@/data/travel/destinations";
import { isRecommendable } from "@/data/travel/advisories";
import { destinationDetails, estimateTripCost } from "@/data/travel/details";
import {
  hobbyOptions,
  hasSpendSample,
  spendSourced,
  livingMonthly,
  livingOptions,
  productGroups,
  spendGuides,
  type SpendGuide,
  type SpendKey,
} from "@/data/spend";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { CategoryIcon } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { SourceList } from "@/components/ui/SourceList";
import type { Sourced } from "@/lib/types/common";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({
  title: "예산별 소비 비교 — 여행·자취·전자제품·취미",
  description:
    "같은 예산으로 여행, 자취, 전자제품, 취미 중 무엇을 할 수 있을까요? 항목별 비용 범위와 비용을 좌우하는 요인, 아끼는 방법을 정리했습니다.",
  path: "/spend",
});

const BUDGETS = [500_000, 1_000_000, 2_000_000, 3_000_000, 5_000_000];

const tableWrap = "overflow-x-auto rounded-card border border-line bg-surface";
const th = "px-4 py-3 font-semibold";
const td = "px-4 py-3";

function TravelTable() {
  const rows = destinationSummaries
    .filter((s) => isRecommendable(s.slug))
    .map((s) => {
      const d = destinationDetails[s.slug];
      const { total, isSample } = estimateTripCost(d.costs, d.recommendedNights);
      return { s, nights: d.recommendedNights, total, isSample };
    })
    .sort((a, b) => a.total.min - b.total.min)
    .slice(0, 6);
  return (
    <div className={tableWrap}>
      <table className="w-full min-w-[480px] text-left text-[14px]">
        <caption className="sr-only">1인 경비가 낮은 여행지</caption>
        <thead className="border-b border-line bg-subtle/60 text-[13px] text-muted">
          <tr>
            <th scope="col" className={th}>여행지</th>
            <th scope="col" className={th}>추천 일정</th>
            <th scope="col" className={`${th} text-right`}>1인 예상 경비</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(({ s, nights, total, isSample }) => (
            <tr key={s.slug}>
              <th scope="row" className={td}>
                <Link href={`/travel/${s.slug}`} className="font-semibold underline-offset-2 hover:underline">
                  {s.name}
                </Link>
                <span className="ml-2 text-[12px] text-muted">{s.country}</span>
              </th>
              <td className={`${td} text-muted`}>{nightsLabel(nights)}</td>
              <td className={`${td} text-right font-semibold tabular-nums`}>
                {wonRange(total)}
                {isSample && <SampleMark />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LivingTable() {
  const labels = livingOptions[0].items.map((i) => i.label);
  return (
    <div className={tableWrap}>
      <table className="w-full min-w-[560px] text-left text-[14px]">
        <caption className="sr-only">지역별 1인 자취 월 생활비</caption>
        <thead className="border-b border-line bg-subtle/60 text-[13px] text-muted">
          <tr>
            <th scope="col" className={th}>항목 (월)</th>
            {livingOptions.map((o) => (
              <th key={o.id} scope="col" className={`${th} text-right`}>{o.name}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {labels.map((label, idx) => (
            <tr key={label}>
              <th scope="row" className={`${td} font-normal text-muted`}>{label}</th>
              {livingOptions.map((o) => (
                <td key={o.id} className={`${td} text-right tabular-nums`}>
                  {wonRange(o.items[idx].monthly.value)}
                  {o.items[idx].monthly.status === "sample" && <SampleMark />}
                </td>
              ))}
            </tr>
          ))}
          <tr className="bg-subtle/40">
            <th scope="row" className={`${td} font-bold`}>월 합계</th>
            {livingOptions.map((o) => (
              <td key={o.id} className={`${td} text-right font-bold tabular-nums`}>{wonRange(livingMonthly(o))}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ElectronicsTable() {
  return (
    <div className={tableWrap}>
      <table className="w-full min-w-[520px] text-left text-[14px]">
        <caption className="sr-only">전자제품 종류별 등급 가격</caption>
        <thead className="border-b border-line bg-subtle/60 text-[13px] text-muted">
          <tr>
            <th scope="col" className={th}>제품</th>
            <th scope="col" className={th}>등급 · 용도</th>
            <th scope="col" className={`${th} text-right`}>가격대</th>
          </tr>
        </thead>
        {productGroups.map((g) => (
          <tbody key={g.id} className="divide-y divide-line border-b border-line last:border-b-0">
            {g.tiers.map((t, idx) => (
              <tr key={t.name}>
                {idx === 0 && (
                  <th scope="rowgroup" rowSpan={g.tiers.length} className={`${td} align-top font-semibold`}>
                    {g.name}
                  </th>
                )}
                <td className={td}>
                  {t.name}
                  <span className="block text-[12px] text-muted">{t.use}</span>
                </td>
                <td className={`${td} text-right font-semibold tabular-nums`}>
                  {wonRange(t.price.value)}
                  {t.price.status === "sample" && <SampleMark />}
                  {t.price.note && <span className="block text-[11px] font-normal text-muted">{t.price.note}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

function HobbyTable() {
  return (
    <div className={tableWrap}>
      <table className="w-full min-w-[560px] text-left text-[14px]">
        <caption className="sr-only">취미별 시작 비용과 월 비용</caption>
        <thead className="border-b border-line bg-subtle/60 text-[13px] text-muted">
          <tr>
            <th scope="col" className={th}>취미</th>
            <th scope="col" className={`${th} text-right`}>시작 비용</th>
            <th scope="col" className={`${th} text-right`}>월 비용</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {hobbyOptions.map((h) => (
            <tr key={h.id}>
              <th scope="row" className={td}>
                <span className="font-semibold">{h.name}</span>
                <span className="block text-[12px] font-normal text-muted">{h.note}</span>
              </th>
              <td className={`${td} text-right tabular-nums`}>
                {wonRange(h.setup.value)}
                {h.setup.status === "sample" && <SampleMark />}
                <span className="block text-[12px] text-muted">{h.setup.note}</span>
              </td>
              <td className={`${td} text-right font-semibold tabular-nums`}>
                {wonRange(h.monthly.value)}
                {h.monthly.status === "sample" && <SampleMark />}
                {h.monthly.status !== "sample" && h.monthly.note && (
                  <span className="block text-[11px] font-normal text-muted">{h.monthly.note}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 샘플 값 옆에 붙이는 작은 표시 */
function SampleMark() {
  return <DataStatusBadge status="sample" className="ml-1.5 align-middle" />;
}

const tables: Record<SpendKey, { heading: string; node: React.ReactNode; sources?: Sourced<unknown>[]; more?: { href: string; label: string } }> = {
  travel: { heading: "1인 경비가 낮은 여행지", node: <TravelTable />, more: { href: "/travel", label: "여행지별 경비 출처 보기" } },
  living: { heading: "지역별 1인 월 생활비", node: <LivingTable />, sources: spendSourced.living },
  electronics: { heading: "제품별 등급과 가격대", node: <ElectronicsTable />, sources: spendSourced.electronics },
  hobby: { heading: "취미별 시작 비용과 월 비용", node: <HobbyTable />, sources: spendSourced.hobby },
};

function GuideSection({ g, no }: { g: SpendGuide; no: number }) {
  const t = tables[g.key];
  return (
    <Section id={g.key} no={String(no).padStart(2, "0")} title={`${g.label} — ${g.question}`}>
      <p className="text-[16px] leading-8">{g.intro}</p>

      <h3 className="mt-10 text-[15px] font-bold">{t.heading}</h3>
      <div className="mt-3">{t.node}</div>
      {t.sources && <SourceList items={t.sources} className="mt-3" />}
      {t.more && (
        <Link href={t.more.href} className="mt-3 inline-block text-[14px] font-semibold underline underline-offset-2">
          {t.more.label}
        </Link>
      )}

      <h3 className="mt-10 text-[15px] font-bold">비용을 좌우하는 것</h3>
      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {g.drivers.map((d) => (
          <li key={d.title} className="rounded-card border border-line bg-surface p-5">
            <p className="text-[15px] font-bold">{d.title}</p>
            <p className="mt-1.5 text-[14px] leading-6 text-muted">{d.body}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-[15px] font-bold">아끼는 방법</h3>
      <ul className="doc mt-3">
        {g.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

      <div className="mt-8">
        <ButtonLink href={`/spend/simulate?budget=1000000&pick=${g.key}`} variant="ghost">
          100만원이면 {topic(g.label)}?
        </ButtonLink>
      </div>
    </Section>
  );
}

export default function SpendPage() {
  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="Spend" title="내 예산으로 할 수 있는 선택">
        <p>
          100만원이 생겼다면 여행을 갈까, 노트북을 바꿀까, 자취 생활비로 쓸까? 같은 금액으로 할 수 있는 선택지를 나란히 놓고 비교할 수 있도록
          항목별 비용과 비용을 좌우하는 요인을 정리했습니다.
        </p>
      </PageHeader>

      <nav aria-label="소비 유형" className="grid grid-cols-2 gap-3 pb-6 md:grid-cols-4">
        {spendGuides.map((g) => (
          <a key={g.key} href={`#${g.key}`} className="group rounded-card border border-line bg-surface p-5 transition-colors hover:border-ink">
            <CategoryIcon name={g.icon} size={22} />
            <p className="mt-4 text-[18px] font-bold tracking-[-0.03em]">{g.label}</p>
            <p className="mt-1 text-[13px] text-muted">{g.question}</p>
          </a>
        ))}
      </nav>

      <div className="mb-14 rounded-panel bg-ink p-6 text-white sm:p-8">
        <p className="text-[18px] font-bold tracking-[-0.03em]">예산을 정하면 한 번에 비교해 드려요</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <li key={b}>
              <Link
                href={`/spend/simulate?budget=${b}`}
                className="inline-flex h-10 items-center rounded-full bg-white/10 px-4 text-[14px] font-semibold transition-colors hover:bg-white/20"
              >
                {manwon(b)}원
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {spendGuides.map((g, i) => (
        <GuideSection key={g.key} g={g} no={i + 1} />
      ))}

      <p className="border-t border-line pt-8 text-[12px] leading-5 text-muted">
        가격은 항목마다 출처와 조사일을 표시합니다. 출고가·요금은 수시로 바뀌므로 구매·계약 전에는 판매처에서 최신 가격을 확인하세요.{" "}
        {hasSpendSample() && (
          <>
            <strong className="font-semibold">샘플</strong> 표시가 붙은 항목은 출처를 확인하는 중인 예시 값입니다.{" "}
          </>
        )}
        <Link href="/about/data" className="underline underline-offset-2 hover:text-ink">
          데이터 출처와 기준
        </Link>
      </p>
    </Container>
  );
}
