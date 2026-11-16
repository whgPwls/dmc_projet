import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SimMock } from "./SimMock";

/* 각 미리보기는 실제 화면의 모양을 보여주기 위한 예시다. 막대 길이·퍼센트는 실제 데이터가 아니다. */

const mockFrame = "rounded-card border border-line bg-surface p-5";

function CompareMock() {
  const cities = ["여행지 A", "여행지 B", "여행지 C"];
  const rows = [
    { label: "항공", widths: [78, 58, 68] },
    { label: "숙박", widths: [66, 54, 60] },
    { label: "식비", widths: [72, 62, 50] },
  ];
  const tones = ["bg-ink", "bg-ink/50", "bg-ink/20"];
  return (
    <div className={mockFrame} aria-hidden>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold">
        {cities.map((c, i) => (
          <span key={c} className="inline-flex items-center gap-1.5">
            <span className={`h-2 w-3 ${tones[i]}`} />
            {c}
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-4">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[2.5rem_1fr] items-center gap-3">
            <p className="text-[11px] text-muted">{r.label}</p>
            <div className="space-y-1">
              {r.widths.map((w, i) => (
                <div key={i} className={`h-1.5 ${tones[i]}`} style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MatchMock() {
  const rows = [
    { name: "여행지 A", pct: 87 },
    { name: "여행지 B", pct: 82 },
    { name: "여행지 C", pct: 76 },
  ];
  return (
    <div className={mockFrame} aria-hidden>
      <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">입력 조건과의 일치도</p>
      <ul className="mt-4 divide-y divide-line">
        {rows.map((r, i) => (
          <li key={r.name} className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 py-2.5">
            <span className="text-[13px] font-semibold">{r.name}</span>
            <span className="h-1.5 bg-subtle">
              <span className={`block h-1.5 ${i === 0 ? "bg-accent" : "bg-ink/25"}`} style={{ width: `${r.pct}%` }} />
            </span>
            <span className="text-right text-[13px] font-bold tabular-nums">{r.pct}%</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] leading-4 text-muted">※ 입력 조건과 사이트 데이터로 계산한 값</p>
    </div>
  );
}

const features = [
  {
    no: "01",
    en: "Compare",
    title: "나란히 비교하기",
    body: "최대 3곳을 골라 항공·숙박·식비 등 해외여행 경비를 막대로 나란히 비교합니다. 표를 읽지 않아도 차이가 보입니다.",
    href: "/travel/compare",
    cta: "여행지 비교",
    mock: <CompareMock />,
  },
  {
    no: "02",
    en: "Match",
    title: "조건 일치도 확인",
    body: "예산·기간·선호를 넣으면 입력 조건과 가장 가까운 여행지부터 보여줍니다. 조건을 바꾸면 순서도 바뀝니다.",
    href: "/travel/recommend",
    cta: "조건으로 찾기",
    mock: <MatchMock />,
  },
  {
    no: "03",
    en: "Simulate",
    title: "예산으로 직접 구성",
    body: "숙소·교통·식사 수준을 바꿔가며 여행 예산을 계산하면 남은 금액이 바로 바뀝니다. 지금 여기서 숙소를 눌러보세요.",
    href: "/travel/simulate",
    cta: "시뮬레이션 해보기",
    mock: <SimMock />,
  },
];

export function FeatureShowcase() {
  return (
    <section aria-labelledby="feature-title" className="border-t border-line bg-surface">
      <Container className="py-20 lg:py-28">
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
            보고, 비교하고, 넣어보는 세 단계로 선택지를 좁혀갑니다.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-12 border-t border-ink pt-8 lg:grid-cols-3 lg:gap-10">
          {features.map((f, idx) => (
            <li key={f.no}>
              <Reveal delay={idx * 100} className="flex h-full flex-col">
                <p className="flex items-baseline gap-2 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                  <span className="tabular-nums text-ink">{f.no}</span>
                  {f.en}
                </p>
                <h3 className="mt-2 text-[22px] font-bold tracking-[-0.03em]">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-muted">{f.body}</p>
                <div className="mt-6 flex-1">{f.mock}</div>
                <Link href={f.href} className="group mt-5 inline-flex w-fit items-center text-[14px] font-semibold">
                  <span className="underline-offset-4 group-hover:underline">{f.cta}</span>
                  <span aria-hidden className="ml-1.5 transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[11px] text-muted">위 미리보기는 화면 예시이며, 막대 길이·비율·금액은 실제 데이터가 아닙니다.</p>
      </Container>
    </section>
  );
}
