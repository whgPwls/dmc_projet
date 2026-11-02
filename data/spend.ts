import type { Range, Source, Sourced } from "@/lib/types/common";
import type { IconKey } from "./categories";

/**
 * 소비 비교 데이터 (/spend, /spend/simulate).
 * 가격은 항목마다 출처를 붙인다 (2026-11-02 조사). 출처를 찾지 못한 항목은 샘플로 남겨 두고, 찾으면 status와 source를 채운다.
 * 샘플 값이 하나라도 있으면 소비 페이지에 '샘플' 표시가 붙는다 (hasSpendSample).
 * 여행은 data/travel의 여행지 경비를 그대로 쓰므로 여기에는 안내 문구만 둔다.
 */

export type SpendKey = "travel" | "living" | "electronics" | "hobby";

const r = (min: number, max: number): Range => ({ min, max });
const ref = (name: string, url: string): Source => ({ name, url, retrievedAt: "2026-11-02" });
const verified = <T,>(value: T, source: Source, note?: string): Sourced<T> => ({ value, status: "verified", source, note });
const estimate = <T,>(value: T, source: Source, note?: string): Sourced<T> => ({ value, status: "estimate", source, note });

export type SpendGuide = {
  key: SpendKey;
  label: string;
  nameEn: string;
  icon: IconKey;
  /** 시뮬레이션 결과 카드의 질문 */
  question: string;
  intro: string;
  /** 비용을 좌우하는 요인 */
  drivers: { title: string; body: string }[];
  tips: string[];
};

export const spendGuides: SpendGuide[] = [
  {
    key: "travel",
    label: "여행",
    nameEn: "Travel",
    icon: "travel",
    question: "어디까지 갈 수 있을까",
    intro:
      "해외여행 경비는 항공·숙박·식비·현지 교통 네 가지로 나뉩니다. 같은 예산이라도 가까운 일본·대만은 3박 4일을 넉넉하게, 동남아 휴양지는 항공권만 잘 잡으면 4박 이상도 가능합니다.",
    drivers: [
      { title: "항공권", body: "출발 2~3개월 전 예약과 비수기 출발이 가장 큰 절약 포인트입니다. 연휴·방학 기간에는 같은 노선도 두 배 가까이 오릅니다." },
      { title: "숙박 등급", body: "일정이 길수록 숙박비 비중이 커집니다. 2인 1실로 나누면 1인 부담이 크게 줄어듭니다." },
      { title: "일정 길이", body: "항공권은 고정비라서 일정을 하루 늘려도 총비용은 숙박·식비만큼만 늘어납니다. 장거리일수록 길게 가는 편이 효율적입니다." },
    ],
    tips: [
      "가격 알림을 걸어두고 특가가 뜰 때 항공권부터 확보하세요.",
      "공항~시내 교통은 공항철도·버스가 택시보다 훨씬 저렴합니다.",
      "현지 결제는 환전 수수료가 낮은 카드나 환전 우대를 활용하세요.",
    ],
  },
  {
    key: "living",
    label: "자취",
    nameEn: "Living",
    icon: "living",
    question: "몇 달을 살 수 있을까",
    intro:
      "자취 비용은 매달 나가는 월세·관리비·공과금·식비·통신비와, 처음 한 번 드는 보증금·이사·살림살이 비용으로 나뉩니다. 보증금은 돌려받는 돈이라 여기서는 매달 나가는 생활비만 계산합니다.",
    drivers: [
      { title: "지역과 월세", body: "월세는 지역과 역세권 여부에 따라 가장 크게 달라지는 항목으로, 전체 생활비의 절반 가까이를 차지하기도 합니다." },
      { title: "관리비 포함 항목", body: "관리비에 인터넷·수도·난방이 포함되는지에 따라 실제 부담이 달라집니다. 계약 전에 포함 항목을 꼭 확인하세요." },
      { title: "식비 습관", body: "배달 위주면 식비가 두 배 가까이 늘어납니다. 장을 봐서 해먹는 비중이 생활비 차이를 만듭니다." },
    ],
    tips: [
      "같은 월세라면 관리비 포함 항목까지 합쳐 실제 월 부담으로 비교하세요.",
      "알뜰폰 요금제로 바꾸면 통신비를 월 몇만 원 줄일 수 있습니다.",
      "보증금을 올리고 월세를 낮추는 조정이 가능한지 문의해보세요.",
    ],
  },
  {
    key: "electronics",
    label: "전자제품",
    nameEn: "Electronics",
    icon: "electronics",
    question: "어떤 급의 제품을 살 수 있을까",
    intro:
      "전자제품은 같은 종류라도 용도에 따라 필요한 등급이 다릅니다. 문서 작업·영상 시청이 대부분이라면 보급형으로 충분하고, 영상 편집·게임처럼 성능이 필요한 용도에만 상위 등급이 의미가 있습니다.",
    drivers: [
      { title: "용도", body: "가장 무거운 작업이 무엇인지가 등급을 정합니다. 쓰지 않을 성능에 돈을 쓰는 경우가 가장 흔한 과소비입니다." },
      { title: "출시 시기", body: "신제품 출시 직후보다 이전 세대 모델이 할인될 때 같은 예산으로 더 높은 등급을 살 수 있습니다." },
      { title: "저장 용량·메모리", body: "같은 모델도 용량 옵션에 따라 수십만 원 차이가 납니다. 나중에 늘릴 수 없는 메모리는 넉넉하게 고르는 편이 좋습니다." },
    ],
    tips: [
      "학생·교직원 할인, 카드사 할인, 정기 할인 행사 시기를 확인하세요.",
      "리퍼·전시 제품은 보증 기간과 판매처를 확인하면 좋은 선택지가 됩니다.",
      "본체 외에 케이스·충전기·보증 연장 같은 추가 비용도 예산에 넣으세요.",
    ],
  },
  {
    key: "hobby",
    label: "취미",
    nameEn: "Hobby",
    icon: "hobby",
    question: "얼마나 오래 즐길 수 있을까",
    intro:
      "취미 비용은 처음 장비를 갖추는 시작 비용과 매달 드는 유지 비용으로 나뉩니다. 시작 비용이 큰 취미는 오래 할수록, 월 비용이 큰 취미는 짧게 해볼수록 부담이 줄어듭니다.",
    drivers: [
      { title: "시작 비용", body: "골프·사진처럼 장비가 필요한 취미는 처음에 목돈이 듭니다. 중고·대여로 시작하면 부담을 크게 줄일 수 있습니다." },
      { title: "수업 방식", body: "그룹 수업과 개인 레슨은 같은 종목도 두세 배 차이가 납니다. 기초만 개인 레슨으로 배우는 방법도 있습니다." },
      { title: "등록 기간", body: "장기 등록은 월 단가가 낮지만 중간에 그만두면 손해입니다. 처음에는 1~3개월로 맞는지 확인하세요." },
    ],
    tips: [
      "구민·시민 체육센터 프로그램은 사설 시설보다 저렴한 경우가 많습니다.",
      "장비는 입문용 중고로 시작하고, 계속할 확신이 생기면 바꾸세요.",
      "체험 수업·1일권으로 먼저 해보고 등록하세요.",
    ],
  },
];

/* ───────── 자취: 지역별 월 생활비 (1인) ───────── */

export type LivingItem = { label: string; monthly: Sourced<Range> };
export type LivingOption = { id: string; name: string; note: string; items: LivingItem[] };

const MOLIT = ref("국토교통부 전월세 실거래가 집계 (house.manuz.com)", "https://house.manuz.com/");

/** 지역과 관계없이 비슷한 항목 */
const commonLiving: LivingItem[] = [
  {
    label: "공과금 (전기·가스·수도)",
    monthly: estimate(
      r(60_000, 70_000),
      ref("국가데이터처 2025년 4/4분기 가계동향조사 · 에너지경제연구원 가구 연료비 분석", "https://www.korea.kr/news/policyNewsView.do?newsId=156746265"),
      "전체 가구 연료비+상하수도(3분기 10.6만~4분기 12.2만원)를 1인가구 소득 비중(57%)으로 환산",
    ),
  },
  {
    label: "식비",
    monthly: verified(
      r(230_000, 535_000),
      ref("국가데이터처 「2025 통계로 보는 1인가구」 (가계동향조사 1인가구 월평균 지출)", "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156734077"),
      "2024년 1인가구 식료품·비주류음료 23만원(집밥 위주) ~ 여기에 음식·숙박 30.7만원을 더한 금액(외식 포함)",
    ),
  },
  {
    label: "통신비",
    monthly: verified(
      r(100_000, 105_000),
      ref("국가데이터처 가계동향조사 · 1인가구 정보통신 지출", "https://www.korea.kr/news/policyNewsView.do?newsId=156746265"),
      "1인가구 월평균 2025년 4분기 10.3만원 · 2026년 2분기 10.5만원 (휴대폰 등 통신장비 구입 포함)",
    ),
  },
  {
    label: "생활용품",
    monthly: verified(
      r(60_000, 65_000),
      ref("국가데이터처 「2025 통계로 보는 1인가구」 · 가계동향조사", "https://mods.go.kr/board.es?act=view&bid=10820&list_no=442130&mainXml=Y&mid=a10301010000"),
      "1인가구 가정용품·가사서비스 월평균 2025년 4분기 5.8만원 ~ 2024년 연간 6.6만원",
    ),
  },
];

export const livingOptions: LivingOption[] = [
  {
    id: "seoul",
    name: "서울 원룸",
    note: "전용 33㎡ 이하 원룸 기준",
    items: [
      {
        label: "월세",
        monthly: estimate(
          r(500_000, 710_000),
          ref("국토교통부 실거래가 집계 · 다방 2026년 9월 다방여지도", "https://www.insight.co.kr/news/578877"),
          "실거래 월세 중앙값 50만원 ~ 다방 연립·다세대 원룸 평균 71만원(보증금 1,000만원 기준)",
        ),
      },
      {
        label: "관리비",
        monthly: verified(
          r(60_000, 105_000),
          ref("다방 서울 주요 10개 대학가 원룸 관리비 (경향신문, 2026-08-11)", "https://www.khan.co.kr/article/202608111728001"),
          "2026년 7월 대학가 원룸 관리비 최저 6.2만원(서강대)~최고 10.3만원(이화여대), 10곳 평균 8.4만원. 서울 전체가 아닌 대학가 기준",
        ),
      },
      ...commonLiving,
    ],
  },
  {
    id: "metro",
    name: "수도권 원룸",
    note: "경기·인천 전용 33㎡ 이하 원룸 기준",
    items: [
      { label: "월세", monthly: estimate(r(440_000, 450_000), MOLIT, "원룸 월세 중앙값 인천 44만원·경기 45만원 (2025.12~2026.11)") },
      {
        label: "관리비",
        monthly: estimate(
          r(100_000, 200_000),
          ref("경기일보 · 인천 대학가 원룸 관리비 보도(2023-02)", "https://www.kyeonggi.com/article/20230220580304"),
          "인천 대학가 매물 사례 10만~20만원(전기·가스·수도 별도). 지역 평균 통계가 아닌 개별 사례라 참고용",
        ),
      },
      ...commonLiving,
    ],
  },
  {
    id: "city",
    name: "지방 광역시 원룸",
    note: "부산·대구·대전 등 전용 33㎡ 이하 원룸 기준",
    items: [
      { label: "월세", monthly: estimate(r(320_000, 400_000), MOLIT, "원룸 월세 중앙값 대구 32만원 ~ 대전·울산 40만원 (2025.12~2026.11)") },
      {
        label: "관리비",
        monthly: estimate(
          r(100_000, 150_000),
          ref("오마이뉴스 · 대전 충남대 대학가 주거 보도(2026)", "https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003246411"),
          "대전 대학가 계약 사례 10만~15만원. 지역 평균 통계가 아닌 개별 사례라 참고용",
        ),
      },
      ...commonLiving,
    ],
  },
];

/* ───────── 전자제품: 종류별 등급 가격 ───────── */

export type ProductTier = { name: string; use: string; price: Sourced<Range> };
export type ProductGroup = { id: string; name: string; tiers: ProductTier[] };

/** 제조사 출고가(언론 보도·공식몰). 일부 모델은 보도 요약으로만 확인해 추정으로 둔다. */
const listPrice = (min: number, max: number, models: string, source: Source) => estimate(r(min, max), source, `출고가 기준 · ${models}`);
const EDAILY = ref("이데일리 · 애플 국내 가격 인상(2026-06)", "https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=01092246645485656");
const SAMSUNG_PR = ref("삼성전자 보도자료", "https://www.samsung.com/sec/business/insights/news/news_250922_03/");

export const productGroups: ProductGroup[] = [
  {
    id: "laptop",
    name: "노트북",
    tiers: [
      { name: "보급형", use: "문서·인강·영상 시청", price: listPrice(1_190_000, 1_490_000, "맥북 네오 119만, 갤럭시 북6 14형 119만~149만", EDAILY) },
      { name: "중급형", use: "대학 과제·가벼운 사진 편집", price: listPrice(2_190_000, 2_490_000, "맥북 에어 13 M5 219만, 15 M5 249만", EDAILY) },
      {
        name: "고급형",
        use: "영상 편집·게임·개발",
        price: listPrice(3_290_000, 5_090_000, "맥북 프로 329만~, LG 그램 Pro 16 509만", ref("이데일리 · LG전자 공식몰", "https://www.lge.co.kr/product/notebook/16z90u-ku7ek")),
      },
    ],
  },
  {
    id: "phone",
    name: "스마트폰",
    tiers: [
      { name: "보급형", use: "메신저·SNS·기본 촬영", price: listPrice(320_000, 600_000, "갤럭시 A17 LTE 31.9만, A37 5G 59.8만", ref("전자신문 · 갤럭시 A37 출시", "https://www.etnews.com/20260618000017")) },
      { name: "중급형", use: "게임·카메라 성능 중시", price: listPrice(950_000, 990_000, "갤럭시 S25 FE 94.6만, 아이폰 17e 99만", SAMSUNG_PR) },
      { name: "플래그십", use: "최고 성능·카메라", price: listPrice(1_250_000, 2_190_000, "갤럭시 S26 125.4만 ~ 아이폰 18 Pro Max 219만", ref("ZDNet Korea · 아이폰 18 국내 출시", "https://zdnet.co.kr/view/?no=20260910072138")) },
    ],
  },
  {
    id: "tablet",
    name: "태블릿",
    tiers: [
      { name: "기본형", use: "영상 시청·필기", price: listPrice(450_000, 750_000, "갤럭시 탭 A11+ 45만, 아이패드 74.9만", EDAILY) },
      { name: "고급형", use: "드로잉·노트북 대용", price: listPrice(1_250_000, 1_990_000, "아이패드 에어 124.9만 ~ 아이패드 프로 199만", EDAILY) },
    ],
  },
  {
    id: "audio",
    name: "무선 이어폰",
    tiers: [
      { name: "기본형", use: "통화·음악 감상", price: listPrice(160_000, 200_000, "갤럭시 버즈3 FE 15.9만, 에어팟 4 19.9만", SAMSUNG_PR) },
      {
        name: "노이즈 캔슬링",
        use: "출퇴근·집중",
        price: listPrice(360_000, 370_000, "갤럭시 버즈4 Pro 35.9만, 에어팟 프로 3 36.9만", ref("삼성전자 뉴스룸 · 갤럭시 버즈4 공개", "https://news.samsung.com/kr/")),
      },
    ],
  },
];

/* ───────── 취미: 시작 비용 + 월 비용 ───────── */

export type HobbyOption = { id: string; name: string; note: string; setup: Sourced<Range>; monthly: Sourced<Range> };

export const hobbyOptions: HobbyOption[] = [
  {
    id: "gym",
    name: "헬스",
    note: "헬스장 자유 이용",
    setup: estimate(
      r(165_000, 185_000),
      ref("나이키 코리아 공식 온라인스토어", "https://www.nike.com/kr/"),
      "운동복·운동화 (러닝화+트레이닝 티셔츠+쇼츠, 할인가~정가)",
    ),
    monthly: estimate(
      r(45_000, 80_000),
      ref("서울 구 시설관리공단 헬스 요금 · 소비자교육중앙회 조사 · 2025 국민생활체육조사", "https://www.newspim.com/news/view/20260119000042"),
      "서울 공공 체육센터 월 4.7만~4.95만원 ~ 민간 헬스장 1개월 평균 8만원(2018년 조사). 2025년 체육활동 월평균 경비 6.2만원과도 비슷",
    ),
  },
  {
    id: "swim",
    name: "수영",
    note: "구민체육센터 주 2~3회 강습",
    setup: estimate(
      r(130_000, 155_000),
      ref("아레나코리아 공식몰", "https://arena.co.kr/"),
      "수영복·수경·수모 (남성 숏사각~여성 원피스 기준)",
    ),
    monthly: verified(r(43_000, 49_000), ref("서초구민체육센터 수영 프로그램 요금", "https://seochoymca.com/프로그램/수영"), "성인 강습 주 2회 43,000원 · 주 3회 49,000원"),
  },
  {
    id: "pilates",
    name: "필라테스",
    note: "4:1 그룹 수업 주 2회",
    setup: estimate(
      r(85_000, 110_000),
      ref("안다르 공식몰", "https://andar.co.kr/"),
      "레깅스·상의·논슬립 양말 (할인가~소비자가)",
    ),
    monthly: estimate(
      r(120_000, 180_000),
      ref("강남구·동작구 공공 체육센터 기구필라테스 요금 · 민간 스튜디오 가격표", "https://life.gangnam.go.kr/fmcs/52"),
      "공공 센터 기구필라테스 주 2회 월 12만원(강남·동작) ~ 민간 스튜디오 1개월권 17.6만원",
    ),
  },
  {
    id: "golf",
    name: "골프 입문",
    note: "연습장 + 주 1회 레슨",
    setup: estimate(
      r(300_000, 1_760_000),
      ref("데카트론·캘러웨이골프 코리아 공식몰 · 나이키 코리아", "https://kr.callawaygolf.com/"),
      "입문용 클럽 세트 (데카트론 7클럽 30만원 ~ 캘러웨이 12클럽 162만원+장갑·골프화)",
    ),
    monthly: estimate(
      r(215_000, 330_000),
      ref("종로구시설관리공단 종로골프센터 이용요금", "https://www.ijongno.co.kr/fmcs/40"),
      "주말 이용+토요 레슨 3개월권 월 환산 21.3만원 ~ 월 이용료 18만+레슨 15만원",
    ),
  },
  {
    id: "game",
    name: "콘솔 게임",
    note: "콘솔 구매 + 온라인 구독",
    setup: estimate(
      r(850_000, 950_000),
      ref("게임메카 · 닌텐도 스위치 2·PS5 국내 가격 인상", "https://www.gamemeca.com/view.php?gid=1774570"),
      "스위치 2 75.8만 + 마리오 카트 월드 9만 ~ PS5 디스크 에디션 94.8만",
    ),
    monthly: verified(r(5_900, 12_000), ref("ZDNet Korea · 게임메카 구독료 인상 보도", "https://zdnet.co.kr/view/?no=20260508161012"), "닌텐도 스위치 온라인 5,900원 ~ PS Plus 에센셜 12,000원"),
  },
  {
    id: "photo",
    name: "사진",
    note: "미러리스 입문",
    setup: estimate(r(1_200_000, 1_650_000), ref("니콘 공식 e숍 · ZDNet Korea", "https://eshop.nikc.nikon.com/product/NK0003193"), "캐논 EOS R50 렌즈킷 119.9만 ~ 니콘 Z50II 렌즈킷 164.8만"),
    monthly: estimate(
      r(15_000, 35_000),
      ref("어도비 코리아 포토그래피 플랜 · 찍스 사진 인화", "https://www.adobe.com/kr/creativecloud/photography.html"),
      "라이트룸 1TB 월 15,200원 ~ 포토그래피 플랜 30,300원+4x6 인화 20장 (구독하지 않으면 0원)",
    ),
  },
];

/* ───────── 계산 ───────── */

export const mid = (x: Range) => (x.min + x.max) / 2;

export function livingMonthly(o: LivingOption): Range {
  return o.items.reduce((s, i) => ({ min: s.min + i.monthly.value.min, max: s.max + i.monthly.value.max }), r(0, 0));
}

/** 소비 데이터 전체 (출처 목록·샘플 여부 계산용) */
export const spendSourced = {
  living: livingOptions.flatMap((o) => o.items.map((i) => i.monthly)),
  electronics: productGroups.flatMap((g) => g.tiers.map((t) => t.price)),
  hobby: hobbyOptions.flatMap((h) => [h.setup, h.monthly]),
} satisfies Record<Exclude<SpendKey, "travel">, Sourced<unknown>[]>;

/** 소비 데이터에 샘플 값이 하나라도 있는지 ('샘플' 표시 여부) */
export function hasSpendSample(): boolean {
  return Object.values(spendSourced).some((list) => list.some((s) => s.status === "sample"));
}
