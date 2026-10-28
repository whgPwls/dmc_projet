import type { Metadata } from "next";
import { scoreCriteria, scoreLabel } from "@/data/score-criteria";
import { WEIGHTS, companionAxis } from "@/lib/recommend";
import { feedAlternates } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { DataStatusBadge } from "@/components/ui/DataStatusBadge";
import { Section } from "@/components/ui/Section";
import type { DataStatus } from "@/lib/types/common";

export const metadata: Metadata = {
  title: "데이터 출처와 기준",
  description:
    "WHERE TO?에 표시되는 가격·날씨 데이터의 상태 구분, 편집자 참고 지표(1~5)의 평가 기준, 조건 일치도 계산 방식을 안내합니다.",
  alternates: { canonical: "/about/data", types: feedAlternates },
};

const statusRows: { status: DataStatus; body: string }[] = [
  {
    status: "sample",
    body: "개발 단계의 자리표시 값입니다. 실제 가격·날씨·통계가 아니며, 화면에 항상 ‘샘플’ 표시가 붙습니다.",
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

export default function AboutDataPage() {
  return (
    <Container className="pt-16 pb-24 lg:pt-24">
      <header className="max-w-3xl pb-14">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-muted uppercase">About the data</p>
        <h1 className="mt-4 text-[clamp(2.25rem,6vw,4rem)] leading-[1.05] font-bold tracking-[-0.045em]">
          데이터 출처와 기준
        </h1>
        <p className="mt-6 text-[17px] leading-8 text-muted">
          이 사이트의 숫자가 어디서 왔는지, 어떤 기준으로 만들어졌는지 공개합니다. 실제 정보와 샘플 값을 구분해 표시하는 것을 원칙으로
          합니다.
        </p>
      </header>

      <Section id="status" no="01" title="데이터 상태 구분">
        <ul className="divide-y divide-line rounded-card border border-line bg-surface">
          {statusRows.map((r) => (
            <li key={r.status} className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:gap-6">
              <DataStatusBadge status={r.status} className="w-fit shrink-0 sm:mt-1" />
              <p className="text-[15px] leading-7">{r.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-ui bg-status-sample-bg px-5 py-4 text-[14px] leading-6 text-status-sample">
          <strong className="font-semibold">현재 상태:</strong> 월별 날씨는 각국 기상청의 1991~2020년 평년값(출처 확인)이고, 가격·비행시간·교통
          소요시간은 아직 <strong>샘플</strong>입니다. 실제 데이터로 교체되는 항목은 출처와 조사일이 함께 표시됩니다.
        </p>
      </Section>

      <Section id="scores" no="02" title="편집자 참고 지표 (1~5)">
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

      <Section id="match" no="03" title="조건 일치도">
        <p className="text-[15px] leading-7 text-muted">
          조건 일치도는 <strong className="text-ink">사용자가 입력한 예산·기간·여행 선호 조건</strong>과{" "}
          <strong className="text-ink">사이트의 여행지 데이터</strong>가 얼마나 맞는지를 계산한 값입니다. 여행지에 대한 객관적 평가나
          추천 순위가 아니며, 입력 조건이 바뀌면 결과도 바뀝니다.
        </p>
        <ul className="mt-6 divide-y divide-line rounded-card border border-line bg-surface text-[15px] leading-7">
          <li className="p-5">
            <strong className="font-semibold">여행 목적 지표 · {WEIGHTS.purpose}점</strong>
            <span className="block text-muted">선택한 목적(맛집·쇼핑·관광·자연·휴양)의 편집자 지표(1~5)를 5로 나눈 비율입니다.</span>
          </li>
          <li className="p-5">
            <strong className="font-semibold">예산 적합도 · {WEIGHTS.budget}점</strong>
            <span className="block text-muted">
              일행 전체 예상 경비의 최대값까지 예산 안이면 만점, 최소값도 예산을 넘으면 0점, 그 사이면 예산이 경비 범위의 어디쯤인지에
              비례해 줍니다.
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

      <Section id="images" no="04" title="이미지">
        <p className="text-[15px] leading-7 text-muted">
          여행지 이미지는 Unsplash 등 무료 라이선스 이미지를 사용하며, 각 이미지에 촬영자와 출처를 표기합니다.
        </p>
      </Section>
    </Container>
  );
}
