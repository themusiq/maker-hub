export type PreviewScaleMode = "fit" | "50" | "100";

export type PresetId =
  | "P01"
  | "P02"
  | "P03"
  | "P04"
  | "P05"
  | "P06"
  | "P07"
  | "P08"
  | "P09"
  | "P10"
  | "P11"
  | "P12";

/** P01: 다크 2열 비교 (사람은 vs AI는) */
export interface Card01Data {
  badge: string;
  title: string;
  subtitle: string;
  leftTitle: string;
  leftItems: string;
  rightTitle: string;
  rightItems: string;
  footer: string;
}

export interface StepItem {
  label: string;
  title: string;
  description: string;
}

export interface NoteListItem {
  number: string;
  title: string;
  description: string;
}

/** P02: 라이트 3단계 흐름 */
export interface Card02Data {
  metaLeft: string;
  metaRight: string;
  title: string;
  subtitle: string;
  steps: [StepItem, StepItem, StepItem];
  notes: [NoteListItem, NoteListItem, NoteListItem];
  footer: string;
}

/** P03: 현장 사진 + 하단 그라데이션 자막형 */
export interface Card03Data {
  photoDataUrl: string;
  tag: string;
  date: string;
  title: string;
  caption: string;
  footer: string;
}

export interface ChecklistRow {
  label: string;
  checked: boolean;
}

/** P04: 체크리스트 저장형 (최대 5개) */
export interface Card04Data {
  badge: string;
  title: string;
  subtitle: string;
  items: ChecklistRow[];
  tip: string;
  footer: string;
}

export type VerdictType = "진짜" | "조건부" | "과장" | "사기";

/** P05: 판정 스탬프형 (된다? 안 된다?) */
export interface Card05Data {
  seriesLabel: string;
  claimTitle: string;
  claimSub: string;
  verdict: VerdictType;
  rationaleLine1: string;
  rationaleLine2: string;
  sourceNote: string;
  footer: string;
}

/** P06: 숫자·데이터 강조형 (빅 타이포 1장) */
export interface Card06Data {
  badge: string;
  metricValue: string;
  metricUnit: string;
  contextLine: string;
  detailLine: string;
  sourceFootnote: string;
  footer: string;
}

/** P07: 전/후(Before -> After) 분할형 */
export interface Card07Data {
  badge: string;
  title: string;
  beforeLabel: string;
  beforeTitle: string;
  beforeItems: string;
  afterLabel: string;
  afterTitle: string;
  afterItems: string;
  takeaway: string;
  footer: string;
}

/** P08: 에디토리얼 인용·단상형 */
export interface Card08Data {
  metaLeft: string;
  date: string;
  quote: string;
  reflection: string;
  author: string;
  footer: string;
}

/** P09: Q&A 말풍선 / 오해 바로잡기형 */
export interface Card09Data {
  badge: string;
  questionLabel: string;
  question: string;
  answerLabel: string;
  answerTitle: string;
  answerBody: string;
  cautionNote: string;
  footer: string;
}

export interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

/** P10: 타임라인 / 단계별 기록형 */
export interface Card10Data {
  badge: string;
  title: string;
  subtitle: string;
  events: TimelineItem[];
  footer: string;
}

export interface GridCardItem {
  label: string;
  title: string;
  description: string;
}

/** P11: 2x2 요약 그리드형 */
export interface Card11Data {
  badge: string;
  title: string;
  subtitle: string;
  cards: [GridCardItem, GridCardItem, GridCardItem, GridCardItem];
  footer: string;
}

export interface PollOption {
  label: string;
  percent: string;
  description: string;
}

/** P12: 투표·질문 유도 CTA형 */
export interface Card12Data {
  badge: string;
  question: string;
  subtitle: string;
  options: PollOption[];
  ctaLine: string;
  footer: string;
}

export interface PresetDataMap {
  P01: Card01Data;
  P02: Card02Data;
  P03: Card03Data;
  P04: Card04Data;
  P05: Card05Data;
  P06: Card06Data;
  P07: Card07Data;
  P08: Card08Data;
  P09: Card09Data;
  P10: Card10Data;
  P11: Card11Data;
  P12: Card12Data;
}

export interface PresetDefinition<K extends PresetId = PresetId> {
  id: K;
  shortName: string;
  description: string;
  theme: "dark" | "light";
  defaultData: PresetDataMap[K];
}

export interface CardNewsJsonPayload<K extends PresetId = PresetId> {
  preset: K;
  data: PresetDataMap[K];
}
