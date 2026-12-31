"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Card01Data, Card02Data } from "@/types/cardnews";

interface CardEditorFormProps {
  card01: Card01Data;
  card02: Card02Data;
  onChangeCard01: (next: Card01Data) => void;
  onChangeCard02: (next: Card02Data) => void;
  onReset: () => void;
}

const INPUT_CLASS =
  "w-full rounded-lg border border-[#2E3327] bg-[#121410] px-3 py-2 text-sm text-[#F4F1E8] placeholder-[#6F7267] outline-none transition-colors focus:border-[#8BA870]";

const LABEL_CLASS = "mb-1.5 block text-xs font-medium text-[#BDB9AB]";

export function CardEditorForm({
  card01,
  card02,
  onChangeCard01,
  onChangeCard02,
  onReset,
}: CardEditorFormProps) {
  const [activeTab, setActiveTab] = useState<"01" | "02">("01");

  const updateStep = (
    index: 0 | 1 | 2,
    field: "label" | "title" | "description",
    value: string
  ) => {
    const nextSteps = [...card02.steps] as Card02Data["steps"];
    nextSteps[index] = { ...nextSteps[index], [field]: value };
    onChangeCard02({ ...card02, steps: nextSteps });
  };

  const updateNote = (
    index: 0 | 1 | 2,
    field: "number" | "title" | "description",
    value: string
  ) => {
    const nextNotes = [...card02.notes] as Card02Data["notes"];
    nextNotes[index] = { ...nextNotes[index], [field]: value };
    onChangeCard02({ ...card02, notes: nextNotes });
  };

  return (
    <div className="rounded-2xl border border-[#2A2E24] bg-[#161813] p-4 sm:p-5">
      {/* Tab switcher + reset */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#262A20] pb-3.5">
        <div className="inline-flex rounded-xl border border-[#2B2F25] bg-[#10120E] p-1">
          <button
            type="button"
            onClick={() => setActiveTab("01")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "01"
                ? "bg-[#23271D] text-[#F4F1E8]"
                : "text-[#8F9286] hover:text-[#D9D6CA]"
            }`}
          >
            01 다크 카드
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("02")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "02"
                ? "bg-[#F4F1E8] text-[#161813]"
                : "text-[#8F9286] hover:text-[#D9D6CA]"
            }`}
          >
            02 라이트 카드
          </button>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#2E3327] bg-[#1A1D16] px-2.5 py-1.5 text-xs font-medium text-[#BDB9AB] transition-colors hover:border-[#49523D] hover:text-[#F4F1E8]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          기본값 복원
        </button>
      </div>

      {activeTab === "01" ? (
        <div className="space-y-4">
          <div>
            <label htmlFor="c1-badge" className={LABEL_CLASS}>
              상단 뱃지
            </label>
            <input
              id="c1-badge"
              type="text"
              className={INPUT_CLASS}
              value={card01.badge}
              onChange={(e) =>
                onChangeCard01({ ...card01, badge: e.target.value })
              }
            />
          </div>

          <div>
            <label htmlFor="c1-title" className={LABEL_CLASS}>
              메인 제목 (줄바꿈 지원)
            </label>
            <textarea
              id="c1-title"
              rows={2}
              className={INPUT_CLASS}
              value={card01.title}
              onChange={(e) =>
                onChangeCard01({ ...card01, title: e.target.value })
              }
            />
          </div>

          <div>
            <label htmlFor="c1-subtitle" className={LABEL_CLASS}>
              부제목
            </label>
            <textarea
              id="c1-subtitle"
              rows={2}
              className={INPUT_CLASS}
              value={card01.subtitle}
              onChange={(e) =>
                onChangeCard01({ ...card01, subtitle: e.target.value })
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2.5 rounded-xl border border-[#282C22] bg-[#131510] p-3">
              <div>
                <label htmlFor="c1-left-title" className={LABEL_CLASS}>
                  왼쪽 박스 제목 (다크)
                </label>
                <input
                  id="c1-left-title"
                  type="text"
                  className={INPUT_CLASS}
                  value={card01.leftTitle}
                  onChange={(e) =>
                    onChangeCard01({ ...card01, leftTitle: e.target.value })
                  }
                />
              </div>
              <div>
                <label htmlFor="c1-left-items" className={LABEL_CLASS}>
                  목록 (줄바꿈으로 구분)
                </label>
                <textarea
                  id="c1-left-items"
                  rows={5}
                  className={INPUT_CLASS}
                  value={card01.leftItems}
                  onChange={(e) =>
                    onChangeCard01({ ...card01, leftItems: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[#282C22] bg-[#131510] p-3">
              <div>
                <label htmlFor="c1-right-title" className={LABEL_CLASS}>
                  오른쪽 박스 제목 (라이트)
                </label>
                <input
                  id="c1-right-title"
                  type="text"
                  className={INPUT_CLASS}
                  value={card01.rightTitle}
                  onChange={(e) =>
                    onChangeCard01({ ...card01, rightTitle: e.target.value })
                  }
                />
              </div>
              <div>
                <label htmlFor="c1-right-items" className={LABEL_CLASS}>
                  목록 (줄바꿈으로 구분)
                </label>
                <textarea
                  id="c1-right-items"
                  rows={5}
                  className={INPUT_CLASS}
                  value={card01.rightItems}
                  onChange={(e) =>
                    onChangeCard01({ ...card01, rightItems: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="c1-footer" className={LABEL_CLASS}>
              하단 푸터
            </label>
            <input
              id="c1-footer"
              type="text"
              className={INPUT_CLASS}
              value={card01.footer}
              onChange={(e) =>
                onChangeCard01({ ...card01, footer: e.target.value })
              }
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="c2-meta-left" className={LABEL_CLASS}>
                상단 메타 (좌측)
              </label>
              <input
                id="c2-meta-left"
                type="text"
                className={INPUT_CLASS}
                value={card02.metaLeft}
                onChange={(e) =>
                  onChangeCard02({ ...card02, metaLeft: e.target.value })
                }
              />
            </div>
            <div>
              <label htmlFor="c2-meta-right" className={LABEL_CLASS}>
                상단 메타 (우측)
              </label>
              <input
                id="c2-meta-right"
                type="text"
                className={INPUT_CLASS}
                value={card02.metaRight}
                onChange={(e) =>
                  onChangeCard02({ ...card02, metaRight: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label htmlFor="c2-title" className={LABEL_CLASS}>
              메인 제목 (줄바꿈 지원)
            </label>
            <textarea
              id="c2-title"
              rows={2}
              className={INPUT_CLASS}
              value={card02.title}
              onChange={(e) =>
                onChangeCard02({ ...card02, title: e.target.value })
              }
            />
          </div>

          <div>
            <label htmlFor="c2-subtitle" className={LABEL_CLASS}>
              부제목
            </label>
            <textarea
              id="c2-subtitle"
              rows={2}
              className={INPUT_CLASS}
              value={card02.subtitle}
              onChange={(e) =>
                onChangeCard02({ ...card02, subtitle: e.target.value })
              }
            />
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#D6D2C4]">
              3단계 흐름 카드 (STEP 01 ~ 03)
            </p>
            {([0, 1, 2] as const).map((idx) => (
              <div
                key={`step-edit-${idx}`}
                className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3"
              >
                <div className="grid grid-cols-[110px_1fr] gap-2">
                  <input
                    type="text"
                    aria-label={`STEP 0${idx + 1} 라벨`}
                    className={INPUT_CLASS}
                    value={card02.steps[idx].label}
                    onChange={(e) => updateStep(idx, "label", e.target.value)}
                  />
                  <input
                    type="text"
                    aria-label={`STEP 0${idx + 1} 제목`}
                    className={INPUT_CLASS}
                    value={card02.steps[idx].title}
                    onChange={(e) => updateStep(idx, "title", e.target.value)}
                  />
                </div>
                <textarea
                  rows={2}
                  aria-label={`STEP 0${idx + 1} 설명`}
                  className={INPUT_CLASS}
                  value={card02.steps[idx].description}
                  onChange={(e) =>
                    updateStep(idx, "description", e.target.value)
                  }
                />
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#D6D2C4]">
              하단 번호 목록 (01 ~ 03)
            </p>
            {([0, 1, 2] as const).map((idx) => (
              <div
                key={`note-edit-${idx}`}
                className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3"
              >
                <div className="grid grid-cols-[72px_1fr] gap-2">
                  <input
                    type="text"
                    aria-label={`목록 ${idx + 1} 번호`}
                    className={INPUT_CLASS}
                    value={card02.notes[idx].number}
                    onChange={(e) => updateNote(idx, "number", e.target.value)}
                  />
                  <input
                    type="text"
                    aria-label={`목록 ${idx + 1} 제목`}
                    className={INPUT_CLASS}
                    value={card02.notes[idx].title}
                    onChange={(e) => updateNote(idx, "title", e.target.value)}
                  />
                </div>
                <textarea
                  rows={2}
                  aria-label={`목록 ${idx + 1} 내용`}
                  className={INPUT_CLASS}
                  value={card02.notes[idx].description}
                  onChange={(e) =>
                    updateNote(idx, "description", e.target.value)
                  }
                />
              </div>
            ))}
          </div>

          <div>
            <label htmlFor="c2-footer" className={LABEL_CLASS}>
              하단 푸터
            </label>
            <input
              id="c2-footer"
              type="text"
              className={INPUT_CLASS}
              value={card02.footer}
              onChange={(e) =>
                onChangeCard02({ ...card02, footer: e.target.value })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
