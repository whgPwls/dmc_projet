import Link from "next/link";
import { Search } from "lucide-react";
import { heroQuery } from "@/data/home";
import { costLabels, estimateTripCost, getDestination, type CostKey, type Destination } from "@/data/travel/details";
import { manwon, nightsLabel } from "@/lib/format";
import { optionLabel, parseRecommendQuery, recommend } from "@/lib/recommend";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SimMock } from "./SimMock";

/* 홈 "How it works": 사이트를 쓰는 순서(조건 입력 → 추천 → 비교 → 시뮬레이션)를 단계별 미리보기 화면과 함께 보여준다.
   미리보기는 실제 여행지 데이터(추정 경비·조건 일치도)로 계산한다. 각 기능 페이지와 같은 계산식을 쓴다. */

const mockFrame = "rounded-card border border-line bg-surface p-5";

/** 비교 미리보기: 많이 찾는 3곳을 같은 일정(3박 4일)으로 놓은 1인 경비 중간값 */
const COMPARE_IDS = ["osaka", "taipei", "danang"];
const PREVIEW_NIGHTS = 3;
const mid = (r: { min: number; max: number }) => (r.min + r.max) / 2;

function CompareMock() {
  const cities = COMPARE_IDS.map((id) => getDestination(id)!).map((d) => ({ d, cost: estimateTripCost(d.costs, PREVIEW_NIGHTS) }));
  const keys: CostKey[] = ["flight", "stay", "food"];
  const max = Math.max(...cities.flatMap((c) => c.cost.items.filter((i) => keys.includes(i.key)).map((i) => mid(i.total))));
  const tones = ["bg-ink", "bg-ink/50", "bg-ink/20"];
  return (
    <div className={mockFrame}>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold">
        {cities.map(({ d, cost }, i) => (
          <span key={d.slug} className="inline-flex items-center gap-1.5">
            <span aria-hidden className={`h-2 w-3 ${tones[i]}`} />
            {d.name} <span className="font-normal text-muted tabular-nums">약 {manwon(mid(cost.total))}원</span>
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-4" aria-hidden>
        {keys.map((key) => (
          <div key={key} className="grid grid-cols-[2.5rem_1fr] items-center gap-3">
            <p className="text-[11px] text-muted">{costLabels[key].label}</p>
            <div className="space-y-1">
              {cities.map(({ d, cost }, i) => (
                <div
                  key={d.slug}
                  className={`h-1.5 ${tones[i]}`}
                  style={{ width: `${(mid(cost.items.find((x) => x.key === key)!.total) / max) * 100}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] leading-4 text-muted">※ {nightsLabel(PREVIEW_NIGHTS)} 1인 추정 경비 중간값 (항공·숙박·식비)</p>
    </div>
  );
}

/** 일치도 미리보기: 조건 찾기의 기본 조건으로 실제 계산한 상위 3곳 */
function MatchMock() {
  const q = parseRecommendQuery({});
  const rows = recommend(q).matches.slice(0, 3);
  const condition = [
    optionLabel(heroQuery.people, q.people),
    `총 ${optionLabel(heroQuery.budget, q.budget)}`,
    nightsLabel(q.nights),
    optionLabel(heroQuery.companion, q.with),
    optionLabel(heroQuery.focus, q.focus),
  ].join(" · ");
  return (
    <div className={mockFrame}>
      <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">입력 조건과의 일치도</p>
      <ul className="mt-4 divide-y divide-line">
        {rows.map((r, i) => (
          <li key={r.d.slug} className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 py-2.5">
            <span className="truncate text-[13px] font-semibold">{r.d.name}</span>
            <span aria-hidden className="h-1.5 bg-subtle">
              <span className={`block h-1.5 ${i === 0 ? "bg-accent" : "bg-ink/25"}`} style={{ width: `${r.score}%` }} />
            </span>
            <span className="text-right text-[13px] font-bold tabular-nums">{r.score}%</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] leading-4 text-muted">※ {condition} 조건으로 계산한 값</p>
    </div>
  );
}

/** 조건 입력 미리보기: 홈 검색 바의 기본 조건 */
function InputMock() {
  const q = parseRecommendQuery({});
  const fields = [
    { label: heroQuery.people.label, value: optionLabel(heroQuery.people, q.people) },
    { label: heroQuery.companion.label, value: optionLabel(heroQuery.companion, q.with) },
    { label: heroQuery.nights.label, value: nightsLabel(q.nights) },
    { label: heroQuery.month.label, value: q.month === null ? optionLabel(heroQuery.month, "any") : `${q.month}월` },
    { label: heroQuery.budget.label, value: optionLabel(heroQuery.budget, q.budget) },
    { label: heroQuery.focus.label, value: optionLabel(heroQuery.focus, q.focus) },
  ];
  return (
    <div className={mockFrame} aria-hidden>
      <div className="grid grid-cols-2 gap-1.5">
        {fields.map((f, i) => (
          <div key={f.label} className={`rounded-ui border border-line px-3 py-2 ${i === fields.length - 1 ? "col-span-2" : ""}`}>
            <p className="text-[10px] text-muted">{f.label}</p>
            <p className="mt-0.5 text-[13px] font-semibold">{f.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex h-9 items-center justify-center gap-1.5 rounded-ui bg-ink text-[12px] font-semibold text-white">
        <Search size={14} strokeWidth={2.25} />
        여행지 찾기
      </div>
    </div>
  );
}

/** 시뮬레이션 미리보기: 오사카 3박 4일 1인(2인 1실) 추정 경비 */
const SIM_DEST: Destination = getDestination("osaka")!;

/** 이용 순서. 위에서 아래(모바일), 왼쪽에서 오른쪽(데스크톱)으로 이어진다. */
const steps = [
  {
    en: "Input",
    title: "조건 넣기",
    body: "인원·동행·기간·여행 시기·예산·여행 목적을 고르고 여행지 찾기를 누르세요. 바로 위 검색 바에서 시작합니다.",
    href: "#hero-title",
    cta: "조건 넣으러 가기",
    mock: <InputMock />,
  },
  {
    en: "Match",
    title: "추천 확인",
    body: "입력 조건과 가장 가까운 여행지부터 일치도 순으로 보여줍니다. 조건을 바꾸면 순서도 바뀝니다.",
    href: "/travel/recommend",
    cta: "조건으로 찾기",
    mock: <MatchMock />,
  },
  {
    en: "Compare",
    title: "나란히 비교",
    body: "마음에 드는 곳을 최대 3곳까지 골라 항공·숙박·식비·교통과 날씨를 표로 나란히 비교합니다.",
    href: "/travel/compare",
    cta: "여행지 비교",
    mock: <CompareMock />,
  },
  {
    en: "Simulate",
    title: "예산 맞추기",
    body: "숙소·교통·식사 수준을 바꿔가며 남은 금액을 확인합니다. 지금 여기서 숙소를 눌러보세요.",
    href: "/travel/simulate",
    cta: "시뮬레이션 해보기",
    mock: (
      <SimMock
        name={SIM_DEST.name}
        nights={PREVIEW_NIGHTS}
        costs={Object.fromEntries(Object.entries(SIM_DEST.costs).map(([k, v]) => [k, v.value])) as Record<CostKey, { min: number; max: number }>}
      />
    ),
  },
];

export function FeatureShowcase() {
  return (
    <section aria-labelledby="feature-title" className="border-t border-line bg-surface">
      <Container className="pt-12 pb-20 lg:pt-16 lg:pb-28">
        <Reveal className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">How it works</p>
            <h2 id="feature-title" className="mt-3 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.15] font-bold tracking-[-0.04em]">
              읽고 끝나는 정보가 아니라,
              <br />
              직접 넣어보고 고르는 정보.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-7 text-muted lg:justify-self-end">
            조건을 넣고, 추천을 보고, 비교하고, 예산에 맞춰보는 네 단계로 선택지를 좁혀갑니다.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-12 md:grid-cols-2 md:gap-x-8 lg:grid-cols-4 lg:gap-x-6">
          {steps.map((s, idx) => (
            <li key={s.en}>
              <Reveal delay={idx * 100} className="flex h-full flex-col">
                {/* 단계 표시: 번호 원 + 다음 단계로 이어지는 선 */}
                <div className="flex items-center gap-3" aria-hidden>
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full text-[14px] font-bold tabular-nums ${
                      idx === 0 ? "bg-accent text-white" : "bg-ink text-white"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  {idx < steps.length - 1 && (
                    <span className="hidden h-px flex-1 bg-ink/20 lg:flex lg:items-center lg:justify-end">
                      <span className="-mr-0.5 text-[12px] leading-none text-ink/40">▶</span>
                    </span>
                  )}
                </div>
                <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                  <span className="sr-only">{idx + 1}단계 · </span>Step {idx + 1} · {s.en}
                </p>
                <h3 className="mt-1.5 text-[22px] font-bold tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-muted">{s.body}</p>
                <div className="mt-6 flex-1">{s.mock}</div>
                <Link href={s.href} className="group mt-5 inline-flex w-fit items-center text-[14px] font-semibold">
                  <span className="underline-offset-4 group-hover:underline">{s.cta}</span>
                  <span aria-hidden className="ml-1.5 transition-transform group-hover:translate-x-0.5">
                    {idx === 0 ? "↑" : "→"}
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[11px] text-muted">
          미리보기의 금액과 일치도는 여행지별 추정 경비로 계산한 값입니다. 출처와 계산 방식은{" "}
          <Link href="/about/data" className="underline underline-offset-2 hover:text-ink">
            데이터 출처와 기준
          </Link>
          에서 확인할 수 있습니다.
        </p>
      </Container>
    </section>
  );
}
