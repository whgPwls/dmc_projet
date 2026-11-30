import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { scoreCriteria, scoreLabel } from "@/data/score-criteria";
import { spendSourced } from "@/data/spend";
import { destinationDetails } from "@/data/travel/details";
import { WEIGHTS, companionAxis } from "@/lib/recommend";
import { Container } from "@/components/ui/Container";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import type { DataStatus, Sourced } from "@/lib/types/common";

export const metadata: Metadata = pageMetadata({
  title: "데이터 출처와 기준",
  description:
    "WHERE TO?에 표시되는 여행 경비·날씨·소비 가격의 출처와 산정 방법, 데이터 상태 구분, 편집자 참고 지표(1~5)와 조건 일치도 계산 방식을 안내합니다.",
  path: "/about/data",
});

const statusRows: { status: DataStatus; body: string }[] = [
  {
    status: "sample",
    body: "아직 출처를 확인하지 못한 예시 값입니다. 실제 가격이 아니며, 화면에 항상 ‘샘플’ 표시가 붙습니다. 출처를 찾으면 추정·확인 값으로 바꿉니다.",
  },
  {
    status: "estimate",
    body: "공개된 출처를 근거로 계산한 추정치입니다. 출처 이름·링크·조사일을 함께 표시합니다.",
  },
  {
    status: "verified",
    body: "출처에서 직접 확인한 값입니다. 출처 이름·링크·조사일을 함께 표시합니다.",
  },
];

/** 경비·시간 산정 방법 (data/travel/details.ts, data/spend.ts의 조사 방식과 맞춘다) */
const methods: { title: string; body: string }[] = [
  {
    title: "항공권",
    body: "인천 출발 왕복 이코노미 1인 기준입니다. 가격 비교 사이트(KAYAK) 노선 페이지의 ‘일반적인 금액’ 범위를 1만 원 단위로 반올림했습니다. 노선 페이지에 금액이 없는 곳은 같은 사이트의 국가별 평균 요금을 쓰고 계산 메모에 밝힙니다. 연휴·성수기에는 이 범위를 넘을 수 있습니다.",
  },
  {
    title: "숙박",
    body: "3~4성급 또는 비즈니스호텔 2인 1실 1박 요금의 절반(1인 몫)입니다. 호텔 예약·비교 사이트의 도시별 평균 요금을 근거로 했습니다. 사이트마다 평균 요금 차이가 큰 곳은 연평균 값을 우선하고, 어떤 값을 썼는지 계산 메모에 밝힙니다.",
  },
  {
    title: "식비",
    body: "1인 1일 기준입니다. 생활물가 집계 사이트(Numbeo)의 식당 가격으로 ‘저렴한 식당 세 끼’부터 ‘저렴한 식당 두 끼 + 중급 식당 한 끼’까지를 범위로 계산했습니다.",
  },
  {
    title: "현지 교통·관광",
    body: "1인 1일 기준으로 대중교통 요금과 대표 관광지 입장료 1곳을 더했습니다. 렌터카·차량 대절·투어가 일반적인 여행지(오키나와·괌·사이판·발리·세부)는 그 비용을 2인이 나누는 것으로 계산했습니다.",
  },
  {
    title: "비행시간·공항 교통",
    body: "비행시간은 항공사 시간표 또는 가격 비교 사이트의 직항 평균 소요시간입니다. 인천 출발 직항이 없는 곳은 대표 경유지를 밝히고 1회 경유를 포함한 총 소요시간으로 표시합니다. 여행지마다 외교부 해외안전여행의 여행경보 단계를 확인한 날짜, 외교부 페이지 링크와 함께 표시하며, 2단계 이상이나 특별여행주의보 지역은 목록·비교 화면에 따로 표시하고, 조건 찾기·소비 시뮬레이션·비슷한 여행지 등 추천에서는 제외합니다. 공항에서 시내까지는 철도·공항 운영사의 공식 안내를 우선했고, 공식 안내가 없으면 여행 가이드를 쓰고 ‘추정’으로 표시합니다.",
  },
  {
    title: "환율",
    body: "외화 금액은 조사일 기준 환율(은행 매매기준율·유럽중앙은행 기준환율 또는 환율 집계 사이트 x-rates·ExchangeRate-API)로 원화로 환산했습니다. 적용한 환율은 각 항목의 계산 메모에 남겨 둡니다.",
  },
  {
    title: "소비 비교",
    body: "자취 비용은 국토교통부 실거래가 집계·부동산 플랫폼 리포트·통계청 1인가구 통계, 전자제품은 제조사 출고가, 취미는 공공 체육시설·업체의 공개 요금표와 공식 판매 가격을 근거로 했습니다.",
  },
];

/** 화면에 표시되는 출처 붙은 값 전체 (샘플 개수를 세는 데 쓴다). 개수는 데이터에서 직접 센다. */
const travelSourced: Sourced<unknown>[] = Object.values(destinationDetails).flatMap((d) => [
  d.flightTime,
  d.transport,
  ...Object.values(d.costs),
  ...(d.weather ? [d.weather] : []),
]);
const spendSourcedList: Sourced<unknown>[] = Object.values(spendSourced).flat();
const allSourced: Sourced<unknown>[] = [...travelSourced, ...spendSourcedList];
const destinationCount = Object.keys(destinationDetails).length;
const sampleCount = allSourced.filter((x) => x.status === "sample").length;
const lastRetrieved = allSourced.flatMap((x) => (x.source ? [x.source.retrievedAt] : [])).sort().at(-1);

export default function AboutDataPage() {
  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <PageHeader eyebrow="About the data" title="데이터 출처와 기준">
        <p>
          이 사이트의 숫자가 어디서 왔는지, 어떤 기준으로 만들어졌는지 공개합니다. 모든 값에 출처와 조사일을 붙이고, 출처에서 직접 확인한
          값과 출처를 근거로 계산한 추정치를 구분해 표시합니다.
        </p>
      </PageHeader>

      <Section id="status" no="01" title="데이터 상태 구분">
        <ul className="divide-y divide-line rounded-card border border-line bg-surface">
          {/* 샘플 값이 하나도 없으면 샘플 설명은 보여주지 않는다 */}
          {statusRows.filter((r) => r.status !== "sample" || sampleCount > 0).map((r) => (
            <li key={r.status} className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:gap-6">
              <DataStatusBadge status={r.status} className="w-fit shrink-0 sm:mt-1" />
              <p className="text-[15px] leading-7">{r.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-ui bg-subtle px-5 py-4 text-[14px] leading-6">
          <strong className="font-semibold">현재 상태:</strong> 여행지 {destinationCount}곳의 경비·비행시간·공항 교통·날씨 값{" "}
          {travelSourced.length}개와 소비 비교 값 {spendSourcedList.length}개, 모두 {allSourced.length}개 중{" "}
          {sampleCount > 0 ? (
            <>
              <strong className="font-semibold">{sampleCount}개</strong>가 아직 샘플이고 나머지는 출처와 조사일이 붙어 있습니다.
            </>
          ) : (
            "샘플 없이 모두 출처와 조사일이 붙어 있습니다."
          )}
          {lastRetrieved && ` 가장 최근 조사일은 ${lastRetrieved}입니다.`} 가격은 시점에 따라 달라지므로 예약·구매 전에는 판매처에서 최신
          가격을 확인하세요.
        </p>
      </Section>

      <Section id="method" no="02" title="경비 산정 방법">
        <ul className="divide-y divide-line rounded-card border border-line bg-surface text-[15px] leading-7">
          {methods.map((m) => (
            <li key={m.title} className="p-5">
              <strong className="font-semibold">{m.title}</strong>
              <span className="block text-muted">{m.body}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="weather" no="03" title="월별 날씨">
        <p className="text-[15px] leading-7 text-muted">
          월별 평균 최고·최저기온과 강수량은 <strong className="text-ink">30년 평년값</strong>입니다. 일본 기상청(JMA), 대만 중앙기상서,
          홍콩 천문대, 미국 해양대기청(NOAA), 캐나다 환경기후변화부 등 각국 기상청 자료나, 각국 기상청이 세계기상기구(WMO)에 제출한 값을
          씁니다. 기본은 1991~2020년 평년값이며, 공식 자료가 다른 기간뿐인 곳(발리: 1961~1990년)은 출처 이름에 기간을 밝힙니다. 원자료를
          직접 확인하지 못해 백과사전 등에 인용된 기상청 값을 쓴 곳은 ‘추정’으로 표시하고, 여행지에 관측소가 없으면 가장 가까운 관측소 값을
          쓰고 출처에 관측소 이름을 밝힙니다. 그해의 실제 날씨나 예보와는 다를 수 있습니다.
        </p>
      </Section>

      <Section id="scores" no="04" title="편집자 참고 지표 (1~5)">
        <p className="text-[15px] leading-7 text-muted">
          여행지별 맛집·쇼핑·관광·자연·휴양·이동 편의 값은 <strong className="text-ink">이용자 설문이나 통계가 아닙니다.</strong> 아래
          기준에 따라 편집자가 산정한 <strong className="text-ink">참고 지표</strong>이며, 여행지의 우열을 평가하는 점수가 아닙니다.
        </p>
        <div className="mt-6 overflow-x-auto rounded-card border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left text-[14px]">
            <caption className="sr-only">편집자 참고 지표 평가 기준</caption>
            <thead className="border-b border-line bg-subtle/60 text-[13px] text-muted">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-semibold">항목</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">1</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">3</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">5</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line align-top">
              {scoreCriteria.map((c) => (
                <tr key={c.axis}>
                  <th scope="row" className="px-5 py-4">
                    <span className="block font-bold">{c.label}</span>
                    <span className="mt-1 block text-[13px] font-normal text-muted">{c.question}</span>
                  </th>
                  <td className="px-5 py-4 text-muted">{c.levels[1]}</td>
                  <td className="px-5 py-4 text-muted">{c.levels[3]}</td>
                  <td className="px-5 py-4 text-muted">{c.levels[5]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-muted">2와 4는 인접한 두 기준 사이에 해당할 때 부여합니다.</p>
      </Section>

      <Section id="match" no="05" title="조건 일치도">
        <p className="text-[15px] leading-7 text-muted">
          조건 일치도는 <strong className="text-ink">사용자가 입력한 예산·기간·여행 선호 조건</strong>과{" "}
          <strong className="text-ink">사이트의 여행지 데이터</strong>가 얼마나 맞는지를 계산한 값입니다. 여행지에 대한 객관적 평가나
          추천 순위가 아니며, 입력 조건이 바뀌면 결과도 바뀝니다. 결과마다 점수를 많이 받은 항목은 ‘이 순위인 이유’로, 가장 많이 깎인
          항목은 ‘아쉬운 점’으로 함께 보여줍니다.
        </p>
        <ul className="mt-6 divide-y divide-line rounded-card border border-line bg-surface text-[15px] leading-7">
          <li className="p-5">
            <strong className="font-semibold">여행 목적 지표 · {WEIGHTS.purpose}점</strong>
            <span className="block text-muted">선택한 목적(맛집·쇼핑·관광·자연·휴양)의 편집자 지표(1~5)를 5로 나눈 비율입니다.</span>
          </li>
          <li className="p-5">
            <strong className="font-semibold">예산 여유 · {WEIGHTS.budget}점</strong>
            <span className="block text-muted">
              일행 전체 예상 경비의 최대값까지 예산 안이면 60%를 주고, 남는 예산이 많을수록 더해 예산의 절반 이상이 남으면 만점입니다.
              알뜰하게 써야 예산 안이면 예산이 경비 범위의 어디쯤인지에 비례해 0~60%, 최소값도 예산을 넘으면 0점입니다.
            </span>
          </li>
          <li className="p-5">
            <strong className="font-semibold">여행 시기 · {WEIGHTS.season}점</strong>
            <span className="block text-muted">
              고른 달이 여행지의 ‘여행하기 좋은 달’(기상청 평년값 기준)이면 만점, 좋은 달의 바로 앞뒤 달이면 절반, 그 밖의 달이면 0점입니다.
              여행 시기를 ‘상관없음’으로 두면 이 항목을 빼고 나머지 {100 - WEIGHTS.season}점 만점을 100점으로 환산합니다.
            </span>
          </li>
          <li className="p-5">
            <strong className="font-semibold">일정 · {WEIGHTS.nights}점</strong>
            <span className="block text-muted">
              고른 일정이 여행지별 추천 일정과 같으면 만점입니다. 추천 일정보다 짧으면 1박마다, 길면 2박마다 3분의 1씩 줄어듭니다.
            </span>
          </li>
          <li className="p-5">
            <strong className="font-semibold">비행 부담 · {WEIGHTS.flight}점</strong>
            <span className="block text-muted">
              인천 출발 편도 비행시간을 여행 일수로 나눈 값으로 계산합니다. 하루당 1시간 이하면 만점, 4시간이면 0점이며 그 사이는
              비례합니다. 예를 들어 3박 4일에 비행 10시간이면 절반입니다.
            </span>
          </li>
          <li className="p-5">
            <strong className="font-semibold">동행별 보조 지표 · {WEIGHTS.companion}점</strong>
            <span className="block text-muted">
              혼자·가족은 {scoreLabel[companionAxis.solo]}, 친구는 {scoreLabel[companionAxis.friends]}, 연인은{" "}
              {scoreLabel[companionAxis.partner]} 지표를 반영합니다.
            </span>
          </li>
        </ul>
        <p className="mt-4 text-[14px] leading-6 text-muted">
          경비는 항공·숙박·식비·현지 교통의 합이며 인원에 맞춰 계산합니다. 숙박은 2인 1실 기준이고, 혼자이거나 인원이 홀수면 남는 1명도
          방 하나를 쓰는 것으로 계산합니다.
        </p>
      </Section>

      <Section id="images" no="06" title="이미지">
        <p className="text-[15px] leading-7 text-muted">
          여행지 이미지는 Wikimedia Commons에 공개된 자유 라이선스(CC BY·CC BY-SA·CC0) 이미지를 사용하며, 각 이미지에 촬영자·라이선스·출처를
          표기합니다.
        </p>
      </Section>

      <Section id="correction" no="07" title="정정 요청">
        <p className="text-[15px] leading-7 text-muted">
          잘못되었거나 오래된 정보를 발견하셨다면{" "}
          <Link href="/contact" className="text-ink underline underline-offset-2">
            문의하기
          </Link>
          로 알려주세요. 해당 페이지 주소와 확인한 출처를 함께 보내주시면 검토 후 수정하고, 수정한 항목에는 새 조사일을 표시합니다.
        </p>
      </Section>
    </Container>
  );
}
