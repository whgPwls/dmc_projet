import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getArticle } from "@/data/articles";
import { destinationSummaries } from "@/data/travel/destinations";
import { getDestination } from "@/data/travel/details";
import { isRecommendable } from "@/data/travel/advisories";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArticleHeader } from "@/components/guides/ArticleHeader";
import { AdUnit } from "@/components/ads/AdUnit";
import { siteConfig } from "@/lib/site";

const article = getArticle("where-to-go-by-month");

export const metadata: Metadata = pageMetadata({
  title: article.title,
  description: article.description,
  path: `/guides/${article.slug}`,
  type: "article",
});

/** 달마다 알아두면 좋은 점 (직접 쓴 글). 여행지 목록은 각 여행지의 '여행하기 좋은 달' 데이터로 고른다. */
const monthNotes: Record<number, string> = {
  1: "한국이 가장 추운 달이라 따뜻한 곳이 인기입니다. 태국·필리핀 같은 동남아는 비가 적은 건기이고, 호주·뉴질랜드는 한여름입니다. 일본은 한겨울이라 온천과 설경을 즐기는 여행에 어울립니다.",
  2: "홋카이도 삿포로에서는 해마다 2월 초 눈축제가 열립니다. 동남아 건기가 이어지고, 베트남 중부(다낭·호이안)도 이 무렵부터 비가 줄어듭니다. 설 연휴가 끼면 항공권 수요가 몰리니 날짜를 먼저 확인하세요.",
  3: "일본은 3월 말부터 남쪽 지방부터 벚꽃이 피기 시작합니다. 유럽은 아직 쌀쌀하지만 여름보다 관광객이 적어 박물관·미술관 위주 여행에 좋습니다.",
  4: "도쿄·오사카 등 일본 주요 도시의 벚꽃이 절정을 맞는 때입니다. 태국은 일 년 중 가장 더운 시기로, 4월 중순 물을 뿌리며 새해를 맞는 송끄란 축제가 열립니다.",
  5: "일본·중국·유럽 모두 덥지도 춥지도 않아 걷는 여행에 좋은 달입니다. 연휴가 몰리는 주간은 항공권이 비싸지니, 연휴를 살짝 비켜 가는 일정이 유리합니다.",
  6: "홋카이도를 뺀 일본 본토는 6월부터 7월 중순까지 장마철입니다(오키나와는 5~6월). 유럽은 해가 길어 하루를 길게 쓸 수 있고, 밴쿠버·시애틀 같은 북미 서해안은 비가 적은 건기에 들어섭니다.",
  7: "여름휴가 성수기라 항공권과 숙박비가 가장 비싼 때입니다. 남유럽은 한낮 기온이 매우 높으니 이른 아침과 저녁 위주로 다니세요. 캐나다와 홋카이도는 선선해 여름 여행지로 인기가 많습니다.",
  8: "7월과 마찬가지로 성수기입니다. 일본·대만 등 동아시아는 8~9월에 태풍이 잦으니 여행 직전 예보를 확인하세요. 북미 서해안과 북유럽은 여전히 쾌적합니다.",
  9: "유럽은 한여름 더위가 지나고 관광객이 줄기 시작해 다니기 좋아집니다. 추석 연휴가 9월에 있는 해에는 연휴 기간 항공권이 비싸집니다.",
  10: "일본·중국 등 동아시아는 맑고 선선한 가을 날씨라 도시 여행에 좋습니다. 반대로 베트남 중부는 10~11월이 비가 가장 많은 우기입니다.",
  11: "교토 등 일본의 단풍이 절정을 맞는 달입니다. 태국은 비가 그치고 건기가 시작되며, 두바이 같은 중동 도시도 더위가 꺾여 여행하기 좋아집니다.",
  12: "연말 항공권은 일찍 오릅니다. 동남아 건기와 호주·뉴질랜드의 여름이 이어지고, 빈·프라하 등 유럽 도시에서는 11월 중하순부터 크리스마스 마켓이 열립니다.",
};

function monthRows(month: number) {
  return destinationSummaries
    .filter((s) => isRecommendable(s.slug))
    .map((s) => getDestination(s.slug)!)
    .filter((d) => d.bestMonths.includes(month))
    .map((d) => ({ d, w: d.weather?.value[month - 1] }));
}

export default function WhereToGoByMonthPage() {
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <Container className="pt-12 pb-24 lg:pt-16">
      <ArticleHeader article={article}>
        <p>
          같은 여행지라도 언제 가느냐에 따라 여행이 달라집니다. 달마다 날씨가 좋은 해외여행지를 각국 기상청의 평년값(기온·강수량, 대부분 1991~2020년)으로
          골라 정리했습니다. 그달에 알아두면 좋은 축제·우기·성수기 정보도 함께 적었습니다.
        </p>
      </ArticleHeader>

      <Section id="basis" no="기준" title="어떻게 골랐나요">
        <div className="doc">
          <p>
            여행지마다 월별 평균 최고·최저기온과 강수량을 보고, 너무 덥거나 춥지 않고 비가 적은 달을 ‘여행하기 좋은 달’로 정했습니다. 아래
            목록의 기온은 그달 평균 최고/최저기온입니다. 평년값은 30년 평균이라 해마다 날씨는 다를 수 있습니다.
          </p>
          <p>
            외교부 여행경보 2단계 이상인 지역은 목록에서 뺐습니다. 여행지 이름을 누르면 경비·공항 교통·월별 날씨를 자세히 볼 수 있습니다.
          </p>
        </div>
        <nav aria-label="달 바로가기" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {months.map((m) => (
              <li key={m}>
                <a href={`#m${m}`} className="inline-flex rounded-full bg-subtle px-3 py-1.5 text-[13px] font-medium hover:bg-line">
                  {m}월
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {months.map((m) => {
        const rows = monthRows(m);
        return (
          <Section key={m} id={`m${m}`} no={String(m).padStart(2, "0")} title={`${m}월에 가기 좋은 곳`}>
            <p className="text-[15px] leading-7">{monthNotes[m]}</p>
            <p className="mt-5 text-[13px] font-semibold text-muted">날씨가 좋은 여행지 {rows.length}곳</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {rows.map(({ d, w }) => (
                <li key={d.slug}>
                  <Link
                    href={`/travel/${d.slug}`}
                    className="inline-flex items-baseline gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[14px] font-semibold hover:border-ink"
                  >
                    {d.name}
                    {w && (
                      <span className="text-[12px] font-normal text-muted tabular-nums">
                        {Math.round(w.high)}°/{Math.round(w.low)}°
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        );
      })}

      <AdUnit slot={siteConfig.adSlots.belowContent} className="border-t border-line py-10" />

      <div className="flex flex-wrap gap-3 border-t border-line pt-10">
        <ButtonLink href="/travel/recommend">예산·기간으로 여행지 찾기</ButtonLink>
        <ButtonLink href="/travel/compare" variant="ghost">
          여행지 나란히 비교하기
        </ButtonLink>
      </div>
    </Container>
  );
}
