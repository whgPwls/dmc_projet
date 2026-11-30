import { heroQuery } from "@/data/home";
import { hobbyOptions, livingOptions, productGroups, spendGuides } from "@/data/spend";
import { destinationSummaries } from "@/data/travel/destinations";
import { destinationDetails } from "@/data/travel/details";

/**
 * 사이트 내부 검색 (/search). 데이터가 코드에 있으므로 서버에서 바로 찾는다.
 * 1) 검색어에서 금액·일정·인원·동행·목적 조건을 읽어 조건 찾기 링크를 만들고
 * 2) 나머지 단어로 여행지·소비 정보·페이지를 찾는다 (모든 단어가 들어 있어야 일치).
 */

type Companion = (typeof heroQuery.companion.options)[number]["value"];
type Focus = (typeof heroQuery.focus.options)[number]["value"];

export type ParsedConditions = {
  budget?: number;
  nights?: number;
  people?: number;
  /** 여행 시기 (1~12월) */
  month?: number;
  with?: Companion;
  focus?: Focus;
};

const companionWords: Record<string, Companion> = {
  혼자: "solo", 나홀로: "solo", 혼행: "solo",
  친구: "friends", 친구랑: "friends", 친구와: "friends",
  연인: "partner", 커플: "partner", 신혼: "partner", 데이트: "partner",
  가족: "family", 부모님: "family", 아이: "family", 아이들: "family", 효도: "family",
};

const focusWords: Record<string, Focus> = {
  맛집: "food", 먹방: "food", 음식: "food", 미식: "food",
  쇼핑: "shopping", 면세: "shopping",
  관광: "sightseeing", 명소: "sightseeing", 구경: "sightseeing",
  자연: "nature", 등산: "nature", 풍경: "nature",
  휴양: "relaxation", 휴식: "relaxation", 리조트: "relaxation", 힐링: "relaxation", 바다: "relaxation", 해변: "relaxation",
};

/** 조건 단어 뒤에 붙는 조사·접미사 */
const SUFFIXES = ["이랑", "랑", "과", "와", "끼리", "여행", "에서", "에", "이", "가", "은", "는", "을", "를", "으로", "로"];
const suffixRe = new RegExp(`(${SUFFIXES.join("|")})$`, "u");
const trimSuffix = (w: string) => w.replace(suffixRe, "");

/**
 * 조건 단어 사전에서 찾는다. 원래 단어를 먼저 보고, 없으면 조사를 하나 뗀 형태들을 본다.
 * "아이"·"나홀로"처럼 조사처럼 보이는 글자로 끝나는 단어가 잘리지 않고, "아이랑"은 "아이"로 찾는다.
 */
function lookupWord<T>(dict: Record<string, T>, raw: string): T | undefined {
  if (dict[raw]) return dict[raw];
  for (const s of SUFFIXES) {
    const stem = raw.slice(0, -s.length);
    if (raw.endsWith(s) && dict[stem]) return dict[stem];
  }
  return undefined;
}

export function parseConditions(query: string): { conditions: ParsedConditions; rest: string[] } {
  const conditions: ParsedConditions = {};
  let text = query;

  // "100만원", "1.5만원", "150만", "50000원", "1,000,000원" — 조건 찾기가 받는 범위(1만원~10억원)만 조건으로 쓴다
  text = text.replace(/(\d[\d,]*(?:\.\d+)?)\s*만\s*원?|(\d[\d,]{3,})\s*원/u, (_, man: string, wonStr: string) => {
    const budget = Math.round(man ? Number(man.replace(/,/g, "")) * 10_000 : Number(wonStr.replace(/,/g, "")));
    if (budget >= 10_000 && budget <= 1_000_000_000) conditions.budget = budget;
    return " ";
  });
  // "7월", "12월에" — 여행 시기
  text = text.replace(/(\d{1,2})\s*월/u, (_, n: string) => {
    if (Number(n) >= 1 && Number(n) <= 12) conditions.month = Number(n);
    return " ";
  });
  // "2박 3일", "3박"
  text = text.replace(/(\d+)\s*박(\s*\d+\s*일)?/u, (_, n: string) => {
    if (Number(n) >= 1) conditions.nights = Number(n);
    return " ";
  });
  // "3일"만 쓰면 2박으로 읽는다 ("일본"의 "일"은 제외)
  text = text.replace(/(\d+)\s*일(?!본)/u, (_, n: string) => {
    if (Number(n) >= 2 && !conditions.nights) conditions.nights = Number(n) - 1;
    return " ";
  });
  // "4명", "2인"
  text = text.replace(/(\d+)\s*(명|인)/u, (_, n: string) => {
    if (Number(n) >= 1) conditions.people = Number(n);
    return " ";
  });

  const rest: string[] = [];
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    const w = trimSuffix(raw);
    const companion = lookupWord(companionWords, raw);
    const focus = lookupWord(focusWords, raw);
    if (companion && !conditions.with) conditions.with = companion;
    else if (focus && !conditions.focus) conditions.focus = focus;
    // 검색어는 원래 형태로 둔다. "카이로"·"상하이"처럼 조사처럼 보이는 글자로 끝나는 이름이 잘리지 않도록,
    // 조사 제거는 원래 단어로 검색 결과가 없을 때만 한다 (resolveWord).
    else if (w !== "") rest.push(raw.toLowerCase());
  }
  return { conditions, rest };
}

/** 선택지 값 중 가장 가까운 것 (조건 찾기는 정해진 선택지만 받는다) */
function nearest(options: readonly { value: string }[], n: number): string {
  return options.reduce((best, o) => (Math.abs(Number(o.value) - n) < Math.abs(Number(best.value) - n) ? o : best)).value;
}

/** 읽어낸 조건으로 /travel/recommend 쿼리 문자열을 만든다. 없는 조건은 기본값을 쓴다. */
export function recommendHref(c: ParsedConditions): string {
  const people = c.people ?? (c.with === "solo" ? 1 : undefined);
  const params = new URLSearchParams({
    people: people ? nearest(heroQuery.people.options, people) : heroQuery.people.defaultValue,
    with: c.with ?? heroQuery.companion.defaultValue,
    nights: c.nights ? nearest(heroQuery.nights.options, c.nights) : heroQuery.nights.defaultValue,
    // 예산은 직접 입력한 금액도 받으므로 검색어의 금액을 그대로 쓴다
    budget: c.budget && c.budget >= 10_000 && c.budget <= 1_000_000_000 ? String(Math.round(c.budget)) : heroQuery.budget.defaultValue,
    focus: c.focus ?? heroQuery.focus.defaultValue,
    month: c.month ? String(c.month) : heroQuery.month.defaultValue,
  });
  return `/travel/recommend?${params}`;
}

export type SearchHit = {
  href: string;
  title: string;
  /** 제목 위 작은 글씨 */
  eyebrow: string;
  description: string;
  /** 어디에서 일치했는지 (예: "음식 · 타코야키") */
  matched?: string;
  score: number;
};

type Field = { label?: string; text: string; weight: number };

/** 모든 단어가 어딘가에 들어 있어야 일치. 점수는 단어가 처음 나온 필드의 가중치 합. */
function scoreFields(fields: Field[], words: string[]): { score: number; matched?: string } | undefined {
  let score = 0;
  let matched: string | undefined;
  for (const w of words) {
    const f = fields.find((x) => x.text.toLowerCase().includes(w));
    if (!f) return undefined;
    score += f.weight;
    if (!matched && f.label) matched = `${f.label} · ${f.text}`;
  }
  return { score, matched };
}

function searchDestinations(words: string[], c: ParsedConditions): SearchHit[] {
  return destinationSummaries.flatMap((s) => {
    const d = destinationDetails[s.slug];
    const fields: Field[] = [
      { text: s.name, weight: 10 },
      { text: s.nameEn, weight: 10 },
      ...(s.aliases ?? []).map((a) => ({ text: a, weight: 10 })),
      { text: s.country, weight: 6 },
      { text: s.region, weight: 5 },
      ...s.tags.map((t) => ({ label: "특징", text: t, weight: 4 })),
      ...d.foods.map((f) => ({ label: "음식", text: f.name, weight: 4 })),
      ...d.highlights.map((h) => ({ label: "볼거리", text: h.name, weight: 4 })),
      { text: s.tagline, weight: 2 },
      { text: d.intro, weight: 1 },
    ];
    // 단어 없이 조건만 있으면 목적 지표가 높은 곳만 보여준다
    const hit = words.length ? scoreFields(fields, words) : c.focus && d.scores[c.focus] >= 4 ? { score: d.scores[c.focus] } : undefined;
    if (!hit) return [];
    return [
      {
        href: `/travel/${s.slug}`,
        title: s.name,
        eyebrow: `${s.nameEn} · ${s.country}`,
        description: s.tagline,
        matched: "matched" in hit ? hit.matched : undefined,
        score: hit.score,
      },
    ];
  });
}

function searchSpend(words: string[]): SearchHit[] {
  if (!words.length) return [];
  const hits: SearchHit[] = [];
  const add = (href: string, title: string, eyebrow: string, description: string, fields: Field[]) => {
    const hit = scoreFields(fields, words);
    if (hit) hits.push({ href, title, eyebrow, description, ...hit });
  };

  for (const g of spendGuides) {
    add(`/spend#${g.key}`, `${g.label} — ${g.question}`, "소비 가이드", g.intro, [
      { text: g.label, weight: 10 },
      { text: "소비 예산 비용", weight: 2 },
      ...g.drivers.map((d) => ({ label: "비용 요인", text: d.title, weight: 3 })),
      { text: g.intro, weight: 1 },
    ]);
  }
  for (const o of livingOptions) {
    add("/spend#living", `${o.name} 월 생활비`, "자취", o.note, [
      { text: o.name, weight: 8 },
      { text: "자취 원룸 월세 생활비", weight: 5 },
      ...o.items.map((i) => ({ label: "항목", text: i.label, weight: 3 })),
    ]);
  }
  for (const p of productGroups) {
    add("/spend#electronics", `${p.name} 등급별 가격대`, "전자제품", p.tiers.map((t) => `${t.name}: ${t.use}`).join(" / "), [
      { text: p.name, weight: 10 },
      { text: "전자제품", weight: 4 },
      ...p.tiers.map((t) => ({ label: "등급", text: `${t.name} ${t.use}`, weight: 3 })),
    ]);
  }
  for (const h of hobbyOptions) {
    add("/spend#hobby", `${h.name} 시작 비용과 월 비용`, "취미", h.note, [
      { text: h.name, weight: 10 },
      { text: "취미 운동", weight: 4 },
      { label: "구성", text: `${h.note} ${h.setup.note ?? ""}`, weight: 2 },
    ]);
  }
  return hits;
}

const pages: { href: string; title: string; description: string; keywords: string }[] = [
  { href: "/travel", title: "여행지 둘러보기", description: "여행지별 1인 예상 경비와 좋은 시기를 한눈에", keywords: "여행지 목록 해외여행 전체" },
  { href: "/travel/recommend", title: "조건으로 찾기", description: "예산·기간·동행·목적에 맞는 여행지 찾기", keywords: "추천 조건 예산 여행 찾기" },
  { href: "/travel/compare", title: "여행지 비교", description: "최대 3곳을 나란히 비교", keywords: "비교 vs 어디가 나을까" },
  { href: "/travel/simulate", title: "여행 경비 시뮬레이션", description: "항공·숙소·식사 수준별 총경비 계산", keywords: "시뮬레이션 경비 계산 비용 예산 항공권 숙소" },
  { href: "/spend/simulate", title: "이 돈으로?", description: "같은 예산으로 여행·자취·전자제품·취미 비교", keywords: "소비 시뮬레이션 예산 돈 비교" },
  { href: "/about/data", title: "데이터 출처와 기준", description: "가격·날씨 데이터 상태와 평가 기준", keywords: "데이터 출처 기준 샘플 날씨 기상청 지표 일치도" },
  { href: "/about", title: "사이트 소개", description: "만든 이유와 콘텐츠 원칙", keywords: "소개 운영 원칙" },
  { href: "/contact", title: "문의하기", description: "오류 제보·제휴 문의", keywords: "문의 연락 이메일 제보 오류" },
];

function searchPages(words: string[]): SearchHit[] {
  if (!words.length) return [];
  return pages.flatMap((p) => {
    const hit = scoreFields(
      [
        { text: p.title, weight: 5 },
        { text: p.keywords, weight: 3 },
        { text: p.description, weight: 1 },
      ],
      words,
    );
    return hit ? [{ href: p.href, title: p.title, eyebrow: "도구·안내", description: p.description, score: hit.score }] : [];
  });
}

const byScore = (a: SearchHit, b: SearchHit) => b.score - a.score;

/**
 * 원래 단어로 검색 결과가 하나도 없을 때만 조사를 뗀 형태로 바꾼다 ("오사카로" → "오사카", "도쿄에" → "도쿄").
 * "카이로"·"상하이"처럼 원래 단어로 결과가 나오면 그대로 둔다.
 */
function resolveWord(w: string): string {
  const hits = searchDestinations([w], {}).length + searchSpend([w]).length + searchPages([w]).length;
  if (hits > 0) return w;
  const stem = trimSuffix(w);
  return stem || w;
}

export function search(query: string) {
  const parsed = parseConditions(query);
  const conditions = parsed.conditions;
  const rest = parsed.rest.map(resolveWord);
  // "여행", "해외" 같은 단어는 모든 여행지에 해당하므로 여행지 검색에서는 빼고 조건 검색으로 넘긴다
  const generic = new Set(["여행", "해외", "해외여행", "여행지", "추천", "어디"]);
  const destWords = rest.filter((w) => !generic.has(w));
  const hasConditions = Object.keys(conditions).length > 0;

  return {
    conditions,
    hasConditions,
    destinations: destWords.length || conditions.focus ? searchDestinations(destWords, conditions).sort(byScore) : [],
    spend: searchSpend(rest).sort(byScore),
    pages: searchPages(rest).sort(byScore),
  };
}
