import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { liveCategories, plannedCategories } from "@/data/categories";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({
  title: "사이트 소개",
  description: `${siteConfig.name}는 여행지 경비·날씨·교통 정보를 정리하고, 예산과 조건으로 여행지를 비교해보는 선택 가이드입니다. 운영 목적과 콘텐츠 원칙을 소개합니다.`,
  path: "/about",
});

const principles = [
  {
    title: "모든 숫자에 출처를 붙입니다",
    body: "가격·시간 값마다 출처 이름과 조사일을 함께 적고, 출처에서 직접 확인한 값과 출처를 근거로 계산한 추정치를 구분해 표시합니다.",
  },
  {
    title: "평가 기준을 공개합니다",
    body: "여행지 참고 지표(1~5)와 조건 일치도는 어떤 기준과 계산식으로 만들어졌는지 모두 공개합니다.",
  },
  {
    title: "여행지에 우열을 매기지 않습니다",
    body: "어느 여행지가 더 낫다고 평가하지 않습니다. 조건 찾기의 순서는 사용자가 입력한 예산·기간·선호 조건과 얼마나 맞는지(조건 일치도) 순일 뿐이며, 조건이 바뀌면 순서도 바뀝니다.",
  },
  {
    title: "광고와 콘텐츠를 분리합니다",
    body: "광고는 광고임을 알 수 있는 영역에만 표시하며, 광고주가 콘텐츠의 내용이나 조건 일치도 계산에 관여하지 않습니다.",
  },
];

export default function AboutPage() {
  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="About" title={`${siteConfig.name} 소개`}>
        <p>
          {siteConfig.tagline} {siteConfig.name}는 여행지 정보를 한곳에 모아 정리하고, 내 예산과 조건을 넣어 직접 비교해볼 수 있도록 돕는
          선택 가이드입니다.
        </p>
      </PageHeader>

      <Section id="why" no="01" title="만든 이유">
        <div className="doc">
          <p>
            여행을 계획할 때 필요한 정보 — 항공권과 숙박비, 현지 물가, 계절별 날씨, 공항에서 시내까지 가는 법 — 는 여러 사이트에 흩어져
            있습니다. 정보를 모으는 데 시간을 쓰고 나면 정작 <strong>“그래서 나한테는 어디가 맞지?”</strong>라는 질문에는 답하기 어렵습니다.
          </p>
          <p>
            {siteConfig.name}는 여행지마다 같은 형식으로 정보를 정리해 나란히 놓고 볼 수 있게 하고, 예산·기간·동행·여행 목적 같은
            조건을 넣으면 그 조건에 맞는 여행지를 찾아볼 수 있도록 만들었습니다.
          </p>
        </div>
      </Section>

      <Section id="features" no="02" title="제공하는 것">
        <ul className="grid gap-4 sm:grid-cols-2">
          {liveCategories.map((c) => (
            <li key={c.slug} className="rounded-card border border-line bg-surface p-6">
              <p className="text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">{c.nameEn}</p>
              <h3 className="mt-1 text-[19px] font-bold tracking-[-0.03em]">{c.name}</h3>
              <p className="mt-3 text-[15px] leading-7 text-muted">{c.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.actions.map((a) => (
                  <li key={a.href}>
                    <Link
                      href={a.href}
                      className="inline-flex rounded-full bg-subtle px-3 py-1.5 text-[13px] font-medium transition-colors hover:bg-line"
                    >
                      {a.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {plannedCategories.length > 0 && (
          <p className="mt-5 text-[14px] leading-6 text-muted">
            준비 중인 카테고리: {plannedCategories.map((c) => c.name).join(", ")}
          </p>
        )}
      </Section>

      <Section id="principles" no="03" title="콘텐츠 원칙">
        <ol className="divide-y divide-line rounded-card border border-line bg-surface">
          {principles.map((p, i) => (
            <li key={p.title} className="flex gap-5 p-6">
              <span className="text-[14px] font-bold text-accent-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[16px] font-bold">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-7 text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[14px] leading-6 text-muted">
          데이터의 상태 구분과 평가 기준은{" "}
          <Link href="/about/data" className="text-ink underline underline-offset-2">
            데이터 출처와 기준
          </Link>
          에서 자세히 확인할 수 있습니다.
        </p>
      </Section>

      <Section id="notice" no="04" title="이용 시 유의사항">
        <div className="doc">
          <p>
            이 사이트의 정보는 여행 계획을 돕기 위한 <strong>참고 자료</strong>입니다. 항공권·숙박 요금, 환율, 현지 교통 요금과 운행 정보는
            수시로 바뀌므로 예약·결제 전에는 반드시 항공사·숙박업체·현지 교통기관 등 공식 채널에서 최신 정보를 확인해 주세요.
          </p>
          <p>
            잘못된 정보를 발견하셨다면 알려주세요. 확인 후 빠르게 수정하고, 수정된 항목에는 새 조사일을 표시합니다.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact">문의하기</ButtonLink>
          <ButtonLink href="/travel/recommend" variant="ghost">
            여행지 찾기
          </ButtonLink>
        </div>
      </Section>
    </Container>
  );
}
