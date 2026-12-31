import type {
  Card03Data,
  Card04Data,
  Card05Data,
  Card06Data,
  Card07Data,
  Card08Data,
  Card09Data,
  Card10Data,
  Card11Data,
  Card12Data,
  PresetDataMap,
  PresetDefinition,
  PresetId,
} from "@/types/cardnews";
import { DEFAULT_CARD_01, DEFAULT_CARD_02 } from "./cardnewsDefaults";

const DEFAULT_CARD_03: Card03Data = {
  photoDataUrl: "",
  tag: "현장 기록",
  date: "2026.05.12 · 하우스 2동",
  title: "비 온 다음 날,\n환기창부터 열어야 하는 이유",
  caption:
    "잎 표면이 마르는 속도가 병 발생률을 가릅니다. 오전 7시 측창 개방 전후 습도 차이를 그대로 남겼습니다.",
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_04: Card04Data = {
  badge: "저장용 체크리스트",
  title: "장마 전 포도 하우스\n필수 점검 5가지",
  subtitle: "비 예보 이틀 전, 30분만 투자하면 헛수고를 크게 줄일 수 있습니다.",
  items: [
    { label: "배수로 입구 낙엽·잡초 제거 및 물길 확인", checked: true },
    { label: "측창·천창 개폐 모터 및 와이어 장력 점검", checked: true },
    { label: "빗물 유입 취약 구간 비닐 테이프 보수", checked: false },
    { label: "습도계·온도계 배터리 교체 및 위치 확인", checked: false },
    { label: "작업 일지에 당일 강우량·개방 시간 기록", checked: false },
  ],
  tip: "한 번에 다 고치기 어렵다면 배수로와 환기창 두 가지부터 먼저 확인하세요.",
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_05: Card05Data = {
  seriesLabel: "된다? 안 된다?",
  claimTitle: "AI가 올해 포도 수확량을\n정확히 맞출 수 있을까?",
  claimSub: "농사 커뮤니티에서 자주 보이는 예측 모델 이야기",
  verdict: "조건부",
  rationaleLine1:
    "과거 3년치 생육·기상·관수 기록이 쌓여 있다면 오차 범위를 좁히는 보조 도구는 됩니다.",
  rationaleLine2:
    "기록 없는 상태에서 국소 우박·병해 돌발 변수까지 단정적으로 예측하는 것은 어렵습니다.",
  sourceNote: "※ 현장 기록 데이터 보유 여부에 따라 정확도 편차가 큽니다.",
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_06: Card06Data = {
  badge: "작업 기록 데이터",
  metricValue: "18",
  metricUnit: "일 단축",
  contextLine: "정리 양식 표준화 후 연간 영수증·일지 결산에 걸린 시간",
  detailLine:
    "손으로 옮겨 적던 반복 입력을 표 템플릿과 AI 분류로 바꾼 실제 기록입니다.",
  sourceFootnote: "출처: 솔이숲농장 내부 작업 일지 비교 (2024 vs 2025 결산 기준)",
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_07: Card07Data = {
  badge: "BEFORE → AFTER",
  title: "같은 하루 작업,\n기록 방식만 바꿨습니다",
  beforeLabel: "BEFORE",
  beforeTitle: "머릿속 기억 의존",
  beforeItems: [
    "작년 언제 약·자재를 썼는지 찾기 어렵다",
    "비 오는 날 실수를 해마다 다시 겪는다",
    "원가 계산을 시즌 끝난 뒤에야 몰아서 한다",
  ].join("\n"),
  afterLabel: "AFTER",
  afterTitle: "3줄 현장 메모 + AI 정리",
  afterItems: [
    "사진 1장과 날짜·수치를 짧게 바로 남긴다",
    "주말에 AI로 표와 체크리스트를 갱신한다",
    "다음 해 작업 시점과 자재량을 바로 꺼내 본다",
  ].join("\n"),
  takeaway: "완벽한 앱보다, 흙 묻은 손으로 10초 안에 남기는 메모가 오래 갑니다.",
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_08: Card08Data = {
  metaLeft: "SOLI FIELD NOTE",
  date: "2026. 12. 31",
  quote: "도구는 빨라졌지만,\n땅의 속도는\n여전히 계절을 따른다.",
  reflection:
    "AI와 자동화로 줄일 수 있는 건 서류와 반복 작업이지, 현장에서 직접 보고 만져야 하는 판단의 시간은 아닙니다. 아낀 시간만큼 밭에 한 번 더 들어가 살펴봅니다.",
  author: "동네농부 @thinker_farmer",
  footer: "soliforest.com",
};

const DEFAULT_CARD_09: Card09Data = {
  badge: "Q&A · 오해 바로잡기",
  questionLabel: "Q. 자주 받는 질문",
  question: "코딩을 전혀 모르는데,\n농장 자동화 도구를 직접 쓸 수 있나요?",
  answerLabel: "A. 현장 답안",
  answerTitle: "코드보다 '반복 업무 1개'를 고르는 게 먼저입니다.",
  answerBody:
    "거창한 프로그램을 만들 필요가 없습니다. 매주 반복하는 출하 표 정리, 카드뉴스 문구 변환, 거래 내역 분류처럼 귀찮은 일 하나를 골라 AI와 대화하며 규칙을 정하면 충분합니다.",
  cautionNote:
    "주의: 개인정보나 금융 계좌 비밀번호는 어떤 AI 도구에도 직접 입력하지 마세요.",
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_10: Card10Data = {
  badge: "연간 기록 타임라인",
  title: "솔이숲농장\n기록 시스템 변화 과정",
  subtitle: "한 번에 완성하지 않고, 불편한 순간마다 한 단계씩 바꿨습니다.",
  events: [
    {
      date: "STEP 01 · 2023",
      title: "수기 노트와 휴대폰 사진",
      description: "작업 날짜와 특이사항을 종이 수첩에 적기 시작했습니다.",
    },
    {
      date: "STEP 02 · 2024",
      title: "스프레드시트 표준 양식",
      description: "자재비·출하량·기상 메모를 한 시트에 모아 비교했습니다.",
    },
    {
      date: "STEP 03 · 2025",
      title: "AI 초안 정리 + 검수",
      description: "메모에서 카드뉴스·요약표를 뽑고 사람이 사실 확인만 합니다.",
    },
    {
      date: "STEP 04 · 2026",
      title: "maker-hub 전용 도구화",
      description: "자주 쓰는 템플릿을 웹 도구로 묶어 모바일에서도 바로 꺼냅니다.",
    },
  ],
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_11: Card11Data = {
  badge: "2×2 핵심 요약",
  title: "1인 농부가 AI를 쓰는\n네 가지 기준",
  subtitle: "저장해 두고 새 도구를 도입하기 전 한 번씩 점검해 보세요.",
  cards: [
    {
      label: "01 · 속도",
      title: "반복 시간 절감",
      description: "매주 30분 이상 걸리는 단순 정리·변환 작업부터 맡깁니다.",
    },
    {
      label: "02 · 사실",
      title: "근거 없는 예측 금지",
      description: "숫자·날짜·결과는 반드시 실제 기록과 대조해 검증합니다.",
    },
    {
      label: "03 · 보안",
      title: "수동 발행 원칙",
      description: "계정 자동 로그인이나 비밀번호 위임 없이 사람이 최종 발행합니다.",
    },
    {
      label: "04 · 맥락",
      title: "우리 현장 언어 유지",
      description: "과장된 광고 문구 대신 실제 경험과 시행착오의 말투를 지킵니다.",
    },
  ],
  footer: "@thinker_farmer / soliforest.com",
};

const DEFAULT_CARD_12: Card12Data = {
  badge: "함께 이야기해요",
  question: "농사·가게·작업실에서\n가장 먼저 줄이고 싶은\n반복 작업은 무엇인가요?",
  subtitle: "댓글로 번호와 이유를 남겨주시면 다음 기록 주제를 고르겠습니다.",
  options: [
    {
      label: "1번",
      percent: "01",
      description: "영수증·거래내역·원가 표 정리",
    },
    {
      label: "2번",
      percent: "02",
      description: "스레드·인스타 카드뉴스 문구 & 제작",
    },
    {
      label: "3번",
      percent: "03",
      description: "작업 일지·일정·재고 알림 정리",
    },
  ],
  ctaLine: "댓글에 1 / 2 / 3 중 하나만 남겨주세요.",
  footer: "@thinker_farmer / soliforest.com",
};

/**
 * Modular preset registry — designed so P13~P20 can be added cleanly
 * by registering metadata, defaults, and matching preset renderer/editor cases.
 */
export const PRESET_REGISTRY: { [K in PresetId]: PresetDefinition<K> } = {
  P01: {
    id: "P01",
    shortName: "다크 2열 비교",
    description: "사람은 vs AI는 2열 대비 카드 (기존 베이스라인)",
    theme: "dark",
    defaultData: DEFAULT_CARD_01,
  },
  P02: {
    id: "P02",
    shortName: "라이트 3단계 흐름",
    description: "상단 메타 + 3단계 화살표 흐름 + 하단 01~03 목록",
    theme: "light",
    defaultData: DEFAULT_CARD_02,
  },
  P03: {
    id: "P03",
    shortName: "현장 사진 + 자막",
    description: "로컬 사진 업로드 + 하단 그라데이션 자막 카드",
    theme: "dark",
    defaultData: DEFAULT_CARD_03,
  },
  P04: {
    id: "P04",
    shortName: "체크리스트 저장형",
    description: "상단 번호 패널 + 최대 5개 한 줄 체크리스트",
    theme: "light",
    defaultData: DEFAULT_CARD_04,
  },
  P05: {
    id: "P05",
    shortName: "판정 스탬프형",
    description: "된다? 안 된다? 시리즈 + 기울어진 판정 스탬프",
    theme: "light",
    defaultData: DEFAULT_CARD_05,
  },
  P06: {
    id: "P06",
    shortName: "숫자·데이터 강조",
    description: "빅 타이포 지표 1장 + 맥락 + 출처 각주",
    theme: "dark",
    defaultData: DEFAULT_CARD_06,
  },
  P07: {
    id: "P07",
    shortName: "전/후 분할형",
    description: "Before → After 비교 배지 + 하단 핵심 요약",
    theme: "dark",
    defaultData: DEFAULT_CARD_07,
  },
  P08: {
    id: "P08",
    shortName: "에디토리얼 인용",
    description: "따뜻한 종이 톤 + 인용구 + 짧은 단상과 날짜",
    theme: "light",
    defaultData: DEFAULT_CARD_08,
  },
  P09: {
    id: "P09",
    shortName: "Q&A 오해 바로잡기",
    description: "상단 질문 말풍선 + 하단 답변 카드 + 주의 메모",
    theme: "dark",
    defaultData: DEFAULT_CARD_09,
  },
  P10: {
    id: "P10",
    shortName: "타임라인 기록형",
    description: "세로 타임라인 바 + 3~4개 날짜별 마일스톤",
    theme: "light",
    defaultData: DEFAULT_CARD_10,
  },
  P11: {
    id: "P11",
    shortName: "2×2 요약 그리드",
    description: "4개의 둥근 미니 카드로 빠른 요약·저장 유도",
    theme: "dark",
    defaultData: DEFAULT_CARD_11,
  },
  P12: {
    id: "P12",
    shortName: "투표·질문 유도 CTA",
    description: "토론 질문 + 2~3개 선택 바 (댓글 참여 유도)",
    theme: "dark",
    defaultData: DEFAULT_CARD_12,
  },
};

export const PRESET_IDS = Object.keys(PRESET_REGISTRY) as PresetId[];

export const PRESET_LIST = PRESET_IDS.map((id) => PRESET_REGISTRY[id]);

export function createInitialPresetData(): PresetDataMap {
  return {
    P01: structuredClone(PRESET_REGISTRY.P01.defaultData),
    P02: structuredClone(PRESET_REGISTRY.P02.defaultData),
    P03: structuredClone(PRESET_REGISTRY.P03.defaultData),
    P04: structuredClone(PRESET_REGISTRY.P04.defaultData),
    P05: structuredClone(PRESET_REGISTRY.P05.defaultData),
    P06: structuredClone(PRESET_REGISTRY.P06.defaultData),
    P07: structuredClone(PRESET_REGISTRY.P07.defaultData),
    P08: structuredClone(PRESET_REGISTRY.P08.defaultData),
    P09: structuredClone(PRESET_REGISTRY.P09.defaultData),
    P10: structuredClone(PRESET_REGISTRY.P10.defaultData),
    P11: structuredClone(PRESET_REGISTRY.P11.defaultData),
    P12: structuredClone(PRESET_REGISTRY.P12.defaultData),
  };
}

export function isPresetId(value: unknown): value is PresetId {
  return (
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(PRESET_REGISTRY, value)
  );
}

/**
 * Shallow-merges pasted JSON data into the target preset's defaults
 * so partial payloads also hydrate cleanly without crashing the renderer.
 */
export function parseCardNewsJson(
  raw: string
):
  | { ok: true; preset: PresetId; data: PresetDataMap[PresetId] }
  | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: "붙여넣을 JSON 내용을 먼저 입력해 주세요." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return {
      ok: false,
      error: "JSON 형식이 올바르지 않습니다. 쉼표·따옴표·중괄호를 확인해 주세요.",
    };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return {
      ok: false,
      error: '최상위 JSON은 { "preset": "P04", "data": { ... } } 객체여야 합니다.',
    };
  }

  const obj = parsed as Record<string, unknown>;
  if (!isPresetId(obj.preset)) {
    return {
      ok: false,
      error: `지원하지 않는 프리셋 번호입니다. (${PRESET_IDS.join(", ")} 중 선택)`,
    };
  }

  if (!obj.data || typeof obj.data !== "object" || Array.isArray(obj.data)) {
    return {
      ok: false,
      error: '"data" 필드는 객체({ ... }) 형태여야 합니다.',
    };
  }

  const preset = obj.preset;
  const base = structuredClone(PRESET_REGISTRY[preset].defaultData) as unknown as Record<
    string,
    unknown
  >;
  const incoming = obj.data as Record<string, unknown>;
  const merged: Record<string, unknown> = { ...base };

  for (const key of Object.keys(base)) {
    const nextVal = incoming[key];
    if (nextVal !== undefined && nextVal !== null) {
      merged[key] = nextVal;
    }
  }

  // Clamp list lengths safely for structured presets
  if (preset === "P04" && Array.isArray(merged.items)) {
    merged.items = merged.items.slice(0, 5);
  }
  if (preset === "P10" && Array.isArray(merged.events)) {
    merged.events = merged.events.slice(0, 4);
  }
  if (preset === "P12" && Array.isArray(merged.options)) {
    merged.options = merged.options.slice(0, 3);
  }

  return {
    ok: true,
    preset,
    data: merged as unknown as PresetDataMap[typeof preset],
  };
}

/** Tiny sample snippet for P04 JSON auto-fill */
export const SAMPLE_P04_JSON = JSON.stringify(
  {
    preset: "P04",
    data: {
      badge: "저장용 체크리스트",
      title: "수확 전 포도 당도 점검\n체크리스트 5",
      items: [
        { label: "송이 상·중·하단 알갱이 샘플링", checked: true },
        { label: "굴절 당도계 영점(증류수) 확인", checked: true },
        { label: "아침·오후 관수 직후 측정 피하기", checked: false },
        { label: "동일 구역 3곳 평균값 기록", checked: false },
        { label: "수확 예정일·출하 박스 수 메모", checked: false },
      ],
    },
  },
  null,
  2
);
