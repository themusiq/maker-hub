import type { Card01Data, Card02Data } from "@/types/cardnews";

export const CARD_WIDTH = 1080;
export const CARD_HEIGHT = 1350;

export const DEFAULT_CARD_01: Card01Data = {
  badge: "AI 대전환시대",
  title: "질문하는 사람과\n실행하는 도구의 역할",
  subtitle:
    "농장과 작업실에서도 기준을 잡는 쪽과 반복을 줄이는 쪽을 분명히 나눠야 합니다.",
  leftTitle: "사람은",
  leftItems: [
    "현장에서 직접 겪은 문제와 맥락을 기록한다",
    "우리 농장에 맞는 기준과 방향을 판단한다",
    "실패한 시도와 예외 상황을 다음 규칙으로 바꾼다",
    "독자와 손님에게 책임질 말과 선택을 고른다",
  ].join("\n"),
  rightTitle: "AI는",
  rightItems: [
    "흩어진 메모와 영수증 데이터를 표로 정리한다",
    "긴 작업 일지에서 핵심 수치와 패턴을 추린다",
    "초안·비교표·체크리스트의 첫 버전을 빠르게 만든다",
    "반복적인 문서 변환과 형식 검사를 대신 처리한다",
  ].join("\n"),
  footer: "@thinker_farmer / soliforest.com",
};

export const DEFAULT_CARD_02: Card02Data = {
  metaLeft: "AI 대전환시대",
  metaRight: "AI SEARCH NOTE",
  title: "기록이 쌓여야\n검색과 답변이 달라집니다",
  subtitle:
    "그럴듯한 질문 하나보다, 현장의 짧은 메모가 더 정확한 결과를 만듭니다.",
  steps: [
    {
      label: "STEP 01",
      title: "현장 메모",
      description: "날짜·수치·실패 원인을 있는 그대로 짧게 남깁니다.",
    },
    {
      label: "STEP 02",
      title: "맥락 연결",
      description: "비교 기준과 제약 조건을 붙여 AI가 읽게 합니다.",
    },
    {
      label: "STEP 03",
      title: "결정과 실행",
      description: "검증된 초안을 다듬어 실제 작업과 기록에 반영합니다.",
    },
  ],
  notes: [
    {
      number: "01",
      title: "예측보다 기록 먼저",
      description:
        "막연한 질문에는 뻔한 답만 돌아옵니다. 실제로 해본 숫자와 사진 메모가 먼저입니다.",
    },
    {
      number: "02",
      title: "작은 반복 작업부터 자동화",
      description:
        "거창한 시스템보다 자주 쓰는 표 정리, 카드뉴스 제작처럼 손이 많이 가는 일부터 줄입니다.",
    },
    {
      number: "03",
      title: "최종 확인은 늘 사람의 몫",
      description:
        "AI가 만든 초안이라도 현장 사실과 맞는지 직접 대조한 뒤 발행합니다.",
    },
  ],
  footer: "@thinker_farmer / soliforest.com",
};

/** Parse newline-separated textarea strings cleanly for card lists. */
export function splitLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}
