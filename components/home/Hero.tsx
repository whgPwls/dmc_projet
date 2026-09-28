import Image from "next/image";
import Link from "next/link";
import { heroFeature } from "@/data/home";
import { destinationSummaries, getDestinationImage } from "@/data/travel/destinations";
import { Container } from "@/components/ui/Container";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { QueryBuilder } from "./QueryBuilder";

const capabilities = [
  { no: "01", en: "Explore", ko: "여행지 정보", href: "/travel" },
  { no: "02", en: "Compare", ko: "최대 3곳 비교", href: "/travel/compare" },
  { no: "03", en: "Simulate", ko: "예산 시뮬레이션", href: "/travel/simulate" },
];

const compactWon = (n: number) => `₩${Math.round(n / 1000).toLocaleString("ko-KR")}K`;

function Dots({ value }: { value: number }) {
  return (
    <span className="flex gap-1" aria-label={`5점 중 ${value}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden className={`size-[7px] rounded-full ${i <= value ? "bg-ink" : "bg-line"}`} />
      ))}
    </span>
  );
}

/** 이미지 + 여행지 메타데이터를 함께 배치한 에디토리얼 비주얼 */
function EditorialVisual() {
  const dest = destinationSummaries.find((d) => d.slug === heroFeature.slug)!;
  const img = getDestinationImage(dest.slug);
  const compareNames = heroFeature.compareWith
    .map((s) => destinationSummaries.find((d) => d.slug === s)?.name)
    .filter(Boolean);
  const compareHref = `/travel/compare?ids=${[dest.slug, ...heroFeature.compareWith].join(",")}`;

  return (
    <figure className="relative hidden lg:block">
      <div className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden rounded-hero bg-subtle">
        <Image src={img.src} alt={img.alt} fill priority sizes="440px" className="object-cover" />
      </div>

      {/* 데이터 카드 */}
      <div className="absolute bottom-10 left-0 w-[250px] rounded-card border border-line bg-surface p-5 shadow-float">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
            {dest.nameEn} · {dest.country === "일본" ? "Japan" : dest.country}
          </p>
          <DataStatusBadge status={heroFeature.estimatedCost.status} />
        </div>
        <p className="mt-1.5 text-[28px] leading-tight font-bold tracking-[-0.04em]">{dest.name}</p>

        <dl className="mt-4 grid grid-cols-2 border-t border-line pt-4">
          <div>
            <dt className="text-[11px] text-muted">추천 일정</dt>
            <dd className="text-[20px] font-bold tracking-[-0.03em] tabular-nums">
              {heroFeature.nights}N {heroFeature.nights + 1}D
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted">예상 경비</dt>
            <dd className="text-[20px] font-bold tracking-[-0.03em] tabular-nums">
              {compactWon(heroFeature.estimatedCost.value)}
            </dd>
          </div>
        </dl>

        <dl className="mt-4 space-y-2 border-t border-line pt-4">
          {heroFeature.scores.map((s) => (
            <div key={s.axis} className="flex items-center justify-between">
              <dt className="text-[11px] font-semibold tracking-[0.14em] uppercase">{s.label}</dt>
              <dd>
                <Dots value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[10px] text-muted">편집자 지표 · 경비는 샘플 값</p>

        <Link
          href={compareHref}
          className="group mt-4 flex items-center justify-between border-t border-line pt-3 text-[13px] font-semibold hover:text-accent-ink"
        >
          {compareNames.join("·")}와 비교
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>

      <figcaption className="mt-3 ml-auto w-[88%] text-[11px] leading-5 text-muted">
        <span className="block">
          <span className="font-semibold text-ink">Fig. 01</span> — 도톤보리, {dest.name}
        </span>
        <PhotoCredit credit={img.credit} className="block truncate" />
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/3 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-accent),transparent)] opacity-[0.07]"
      />
      <Container className="relative grid items-center gap-12 pt-12 pb-16 md:pt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-14 lg:pt-20 lg:pb-24">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-muted uppercase">
            <span aria-hidden className="h-px w-6 bg-ink" />
            Where to? — 여행·소비 선택 가이드
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(1.875rem,1rem+4.2vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.05em]"
          >
            어디로 갈지 고민될 때,
            <br />
            <span className="underline decoration-accent decoration-2 underline-offset-[0.16em] lg:decoration-[3px]">
              조건부터
            </span>{" "}
            넣어보세요.
          </h1>

          <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted sm:text-[17px]">
            여행지 정보를 찾아보고, 최대 3곳을 나란히 비교하고, 내 예산으로 여행을 직접 구성해보는 사이트입니다.
          </p>

          <div className="mt-9">
            <QueryBuilder />
          </div>

          <nav aria-label="주요 기능" className="mt-10">
            <ul className="grid border-t border-ink/15 sm:grid-cols-3">
              {capabilities.map((c) => (
                <li key={c.href} className="border-b border-line sm:border-b-0 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-5">
                  <Link href={c.href} className="group flex items-baseline gap-4 py-4 sm:block">
                    <span className="flex items-baseline gap-2 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                      <span className="tabular-nums">{c.no}</span>
                      {c.en}
                    </span>
                    <span className="text-[15px] font-semibold underline-offset-4 group-hover:underline sm:mt-1.5 sm:block">
                      {c.ko}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <EditorialVisual />
      </Container>
    </section>
  );
}
