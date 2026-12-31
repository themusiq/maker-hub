"use client";

import { RotateCcw, Trash2, Upload } from "lucide-react";
import { PRESET_REGISTRY } from "@/lib/cardnewsPresets";
import type {
  PresetDataMap,
  PresetId,
  VerdictType,
} from "@/types/cardnews";

interface PresetEditorFormProps {
  presetId: PresetId;
  dataMap: PresetDataMap;
  onUpdatePresetData: <K extends PresetId>(
    id: K,
    next: PresetDataMap[K]
  ) => void;
  onResetCurrent: () => void;
}

const INPUT_CLASS =
  "w-full rounded-lg border border-[#2E3327] bg-[#121410] px-3 py-2 text-sm text-[#F4F1E8] placeholder-[#6F7267] outline-none transition-colors focus:border-[#8BA870]";

const LABEL_CLASS = "mb-1.5 block text-xs font-medium text-[#BDB9AB]";

const VERDICTS: VerdictType[] = ["진짜", "조건부", "과장", "사기"];

function TextField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 2,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <label className={LABEL_CLASS}>{label}</label>
      {multiline ? (
        <textarea
          rows={rows}
          className={INPUT_CLASS}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type="text"
          className={INPUT_CLASS}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

export function PresetEditorForm({
  presetId,
  dataMap,
  onUpdatePresetData,
  onResetCurrent,
}: PresetEditorFormProps) {
  const presetMeta = PRESET_REGISTRY[presetId];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      onUpdatePresetData("P03", { ...dataMap.P03, photoDataUrl: result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="rounded-2xl border border-[#2A2E24] bg-[#161813] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#262A20] pb-3.5">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#242B1D] px-2 py-0.5 text-xs font-bold text-[#B8D19A]">
              {presetMeta.id}
            </span>
            <h2 className="text-sm font-semibold text-[#F4F1E8]">
              {presetMeta.shortName}
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#9C9A8E]">
            {presetMeta.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onResetCurrent}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#2E3327] bg-[#1A1D16] px-2.5 py-1.5 text-xs font-medium text-[#BDB9AB] transition-colors hover:border-[#49523D] hover:text-[#F4F1E8]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          기본값
        </button>
      </div>

      <div className="space-y-4">
        {presetId === "P01" && (
          <>
            <TextField
              label="상단 뱃지"
              value={dataMap.P01.badge}
              onChange={(v) =>
                onUpdatePresetData("P01", { ...dataMap.P01, badge: v })
              }
            />
            <TextField
              label="메인 제목 (줄바꿈 지원)"
              value={dataMap.P01.title}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P01", { ...dataMap.P01, title: v })
              }
            />
            <TextField
              label="부제목"
              value={dataMap.P01.subtitle}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P01", { ...dataMap.P01, subtitle: v })
              }
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2.5 rounded-xl border border-[#282C22] bg-[#131510] p-3">
                <TextField
                  label="왼쪽 박스 제목"
                  value={dataMap.P01.leftTitle}
                  onChange={(v) =>
                    onUpdatePresetData("P01", { ...dataMap.P01, leftTitle: v })
                  }
                />
                <TextField
                  label="목록 (줄바꿈 구분)"
                  value={dataMap.P01.leftItems}
                  multiline
                  rows={5}
                  onChange={(v) =>
                    onUpdatePresetData("P01", { ...dataMap.P01, leftItems: v })
                  }
                />
              </div>
              <div className="space-y-2.5 rounded-xl border border-[#282C22] bg-[#131510] p-3">
                <TextField
                  label="오른쪽 박스 제목"
                  value={dataMap.P01.rightTitle}
                  onChange={(v) =>
                    onUpdatePresetData("P01", { ...dataMap.P01, rightTitle: v })
                  }
                />
                <TextField
                  label="목록 (줄바꿈 구분)"
                  value={dataMap.P01.rightItems}
                  multiline
                  rows={5}
                  onChange={(v) =>
                    onUpdatePresetData("P01", { ...dataMap.P01, rightItems: v })
                  }
                />
              </div>
            </div>
            <TextField
              label="하단 푸터"
              value={dataMap.P01.footer}
              onChange={(v) =>
                onUpdatePresetData("P01", { ...dataMap.P01, footer: v })
              }
            />
          </>
        )}

        {presetId === "P02" && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="상단 메타 (좌)"
                value={dataMap.P02.metaLeft}
                onChange={(v) =>
                  onUpdatePresetData("P02", { ...dataMap.P02, metaLeft: v })
                }
              />
              <TextField
                label="상단 메타 (우)"
                value={dataMap.P02.metaRight}
                onChange={(v) =>
                  onUpdatePresetData("P02", { ...dataMap.P02, metaRight: v })
                }
              />
            </div>
            <TextField
              label="메인 제목"
              value={dataMap.P02.title}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P02", { ...dataMap.P02, title: v })
              }
            />
            <TextField
              label="부제목"
              value={dataMap.P02.subtitle}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P02", { ...dataMap.P02, subtitle: v })
              }
            />
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#D6D2C4]">
                3단계 흐름 (STEP 01~03)
              </p>
              {([0, 1, 2] as const).map((idx) => (
                <div
                  key={`p2-step-${idx}`}
                  className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3"
                >
                  <div className="grid grid-cols-[105px_1fr] gap-2">
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={dataMap.P02.steps[idx].label}
                      onChange={(e) => {
                        const steps = [...dataMap.P02.steps] as typeof dataMap.P02.steps;
                        steps[idx] = { ...steps[idx], label: e.target.value };
                        onUpdatePresetData("P02", { ...dataMap.P02, steps });
                      }}
                    />
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={dataMap.P02.steps[idx].title}
                      onChange={(e) => {
                        const steps = [...dataMap.P02.steps] as typeof dataMap.P02.steps;
                        steps[idx] = { ...steps[idx], title: e.target.value };
                        onUpdatePresetData("P02", { ...dataMap.P02, steps });
                      }}
                    />
                  </div>
                  <textarea
                    rows={2}
                    className={INPUT_CLASS}
                    value={dataMap.P02.steps[idx].description}
                    onChange={(e) => {
                      const steps = [...dataMap.P02.steps] as typeof dataMap.P02.steps;
                      steps[idx] = { ...steps[idx], description: e.target.value };
                      onUpdatePresetData("P02", { ...dataMap.P02, steps });
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#D6D2C4]">
                하단 번호 목록 (01~03)
              </p>
              {([0, 1, 2] as const).map((idx) => (
                <div
                  key={`p2-note-${idx}`}
                  className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3"
                >
                  <div className="grid grid-cols-[68px_1fr] gap-2">
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={dataMap.P02.notes[idx].number}
                      onChange={(e) => {
                        const notes = [...dataMap.P02.notes] as typeof dataMap.P02.notes;
                        notes[idx] = { ...notes[idx], number: e.target.value };
                        onUpdatePresetData("P02", { ...dataMap.P02, notes });
                      }}
                    />
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={dataMap.P02.notes[idx].title}
                      onChange={(e) => {
                        const notes = [...dataMap.P02.notes] as typeof dataMap.P02.notes;
                        notes[idx] = { ...notes[idx], title: e.target.value };
                        onUpdatePresetData("P02", { ...dataMap.P02, notes });
                      }}
                    />
                  </div>
                  <textarea
                    rows={2}
                    className={INPUT_CLASS}
                    value={dataMap.P02.notes[idx].description}
                    onChange={(e) => {
                      const notes = [...dataMap.P02.notes] as typeof dataMap.P02.notes;
                      notes[idx] = { ...notes[idx], description: e.target.value };
                      onUpdatePresetData("P02", { ...dataMap.P02, notes });
                    }}
                  />
                </div>
              ))}
            </div>
            <TextField
              label="하단 푸터"
              value={dataMap.P02.footer}
              onChange={(v) =>
                onUpdatePresetData("P02", { ...dataMap.P02, footer: v })
              }
            />
          </>
        )}

        {presetId === "P03" && (
          <>
            <div className="space-y-2 rounded-xl border border-dashed border-[#444D38] bg-[#121410] p-3.5">
              <span className={LABEL_CLASS}>현장 사진 업로드 (로컬 → Data URL)</span>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#242B1D] px-3 py-2 text-xs font-semibold text-[#E8F0DC] transition-colors hover:bg-[#2E3825]">
                  <Upload className="h-3.5 w-3.5 text-[#B8D19A]" />
                  사진 선택
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </label>
                {dataMap.P03.photoDataUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdatePresetData("P03", {
                        ...dataMap.P03,
                        photoDataUrl: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#3A3128] px-2.5 py-2 text-xs text-red-200 hover:bg-red-950/30"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    사진 제거
                  </button>
                )}
              </div>
              <p className="text-[11px] text-[#8E9185]">
                외부 URL 대신 기기 사진을 바로 불러와 PNG 저장 시 CORS 오류 없이 깔끔하게 출력됩니다.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="상단 태그"
                value={dataMap.P03.tag}
                onChange={(v) =>
                  onUpdatePresetData("P03", { ...dataMap.P03, tag: v })
                }
              />
              <TextField
                label="날짜 / 위치"
                value={dataMap.P03.date}
                onChange={(v) =>
                  onUpdatePresetData("P03", { ...dataMap.P03, date: v })
                }
              />
            </div>
            <TextField
              label="자막 제목"
              value={dataMap.P03.title}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P03", { ...dataMap.P03, title: v })
              }
            />
            <TextField
              label="하단 설명"
              value={dataMap.P03.caption}
              multiline
              rows={3}
              onChange={(v) =>
                onUpdatePresetData("P03", { ...dataMap.P03, caption: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P03.footer}
              onChange={(v) =>
                onUpdatePresetData("P03", { ...dataMap.P03, footer: v })
              }
            />
          </>
        )}

        {presetId === "P04" && (
          <>
            <TextField
              label="상단 패널 뱃지"
              value={dataMap.P04.badge}
              onChange={(v) =>
                onUpdatePresetData("P04", { ...dataMap.P04, badge: v })
              }
            />
            <TextField
              label="제목"
              value={dataMap.P04.title}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P04", { ...dataMap.P04, title: v })
              }
            />
            <TextField
              label="부제목"
              value={dataMap.P04.subtitle}
              onChange={(v) =>
                onUpdatePresetData("P04", { ...dataMap.P04, subtitle: v })
              }
            />
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#D6D2C4]">
                체크리스트 항목 (최대 5개)
              </p>
              {dataMap.P04.items.slice(0, 5).map((item, idx) => (
                <div
                  key={`p4-i-${idx}`}
                  className="flex items-center gap-2 rounded-xl border border-[#282C22] bg-[#131510] p-2.5"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    aria-label={`항목 ${idx + 1} 체크`}
                    className="h-4 w-4 accent-[#8BA870]"
                    onChange={(e) => {
                      const items = [...dataMap.P04.items];
                      items[idx] = { ...items[idx], checked: e.target.checked };
                      onUpdatePresetData("P04", { ...dataMap.P04, items });
                    }}
                  />
                  <input
                    type="text"
                    className={INPUT_CLASS}
                    value={item.label}
                    onChange={(e) => {
                      const items = [...dataMap.P04.items];
                      items[idx] = { ...items[idx], label: e.target.value };
                      onUpdatePresetData("P04", { ...dataMap.P04, items });
                    }}
                  />
                </div>
              ))}
            </div>
            <TextField
              label="하단 한 줄 팁"
              value={dataMap.P04.tip}
              onChange={(v) =>
                onUpdatePresetData("P04", { ...dataMap.P04, tip: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P04.footer}
              onChange={(v) =>
                onUpdatePresetData("P04", { ...dataMap.P04, footer: v })
              }
            />
          </>
        )}

        {presetId === "P05" && (
          <>
            <TextField
              label="시리즈 라벨"
              value={dataMap.P05.seriesLabel}
              onChange={(v) =>
                onUpdatePresetData("P05", { ...dataMap.P05, seriesLabel: v })
              }
            />
            <TextField
              label="주장 / 질문 제목"
              value={dataMap.P05.claimTitle}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P05", { ...dataMap.P05, claimTitle: v })
              }
            />
            <TextField
              label="보조 문구"
              value={dataMap.P05.claimSub}
              onChange={(v) =>
                onUpdatePresetData("P05", { ...dataMap.P05, claimSub: v })
              }
            />
            <div>
              <span className={LABEL_CLASS}>판정 스탬프 선택</span>
              <div className="grid grid-cols-4 gap-2">
                {VERDICTS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() =>
                      onUpdatePresetData("P05", { ...dataMap.P05, verdict: v })
                    }
                    className={`rounded-lg border py-2 text-xs font-bold transition-colors ${
                      dataMap.P05.verdict === v
                        ? "border-[#D69E2E] bg-[#3B3017] text-[#FBD38D]"
                        : "border-[#2E3327] bg-[#121410] text-[#A6A396] hover:text-[#F4F1E8]"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <TextField
              label="판정 근거 1줄"
              value={dataMap.P05.rationaleLine1}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P05", { ...dataMap.P05, rationaleLine1: v })
              }
            />
            <TextField
              label="판정 근거 2줄"
              value={dataMap.P05.rationaleLine2}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P05", { ...dataMap.P05, rationaleLine2: v })
              }
            />
            <TextField
              label="참고 문구"
              value={dataMap.P05.sourceNote}
              onChange={(v) =>
                onUpdatePresetData("P05", { ...dataMap.P05, sourceNote: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P05.footer}
              onChange={(v) =>
                onUpdatePresetData("P05", { ...dataMap.P05, footer: v })
              }
            />
          </>
        )}

        {presetId === "P06" && (
          <>
            <TextField
              label="상단 뱃지"
              value={dataMap.P06.badge}
              onChange={(v) =>
                onUpdatePresetData("P06", { ...dataMap.P06, badge: v })
              }
            />
            <div className="grid grid-cols-[120px_1fr] gap-3">
              <TextField
                label="큰 숫자"
                value={dataMap.P06.metricValue}
                onChange={(v) =>
                  onUpdatePresetData("P06", { ...dataMap.P06, metricValue: v })
                }
              />
              <TextField
                label="단위 / 짧은 표현"
                value={dataMap.P06.metricUnit}
                onChange={(v) =>
                  onUpdatePresetData("P06", { ...dataMap.P06, metricUnit: v })
                }
              />
            </div>
            <TextField
              label="핵심 맥락 1줄"
              value={dataMap.P06.contextLine}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P06", { ...dataMap.P06, contextLine: v })
              }
            />
            <TextField
              label="보조 설명"
              value={dataMap.P06.detailLine}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P06", { ...dataMap.P06, detailLine: v })
              }
            />
            <TextField
              label="출처 각주"
              value={dataMap.P06.sourceFootnote}
              onChange={(v) =>
                onUpdatePresetData("P06", { ...dataMap.P06, sourceFootnote: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P06.footer}
              onChange={(v) =>
                onUpdatePresetData("P06", { ...dataMap.P06, footer: v })
              }
            />
          </>
        )}

        {presetId === "P07" && (
          <>
            <TextField
              label="상단 뱃지"
              value={dataMap.P07.badge}
              onChange={(v) =>
                onUpdatePresetData("P07", { ...dataMap.P07, badge: v })
              }
            />
            <TextField
              label="제목"
              value={dataMap.P07.title}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P07", { ...dataMap.P07, title: v })
              }
            />
            <div className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3">
              <div className="grid grid-cols-[110px_1fr] gap-2">
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={dataMap.P07.beforeLabel}
                  onChange={(e) =>
                    onUpdatePresetData("P07", {
                      ...dataMap.P07,
                      beforeLabel: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={dataMap.P07.beforeTitle}
                  onChange={(e) =>
                    onUpdatePresetData("P07", {
                      ...dataMap.P07,
                      beforeTitle: e.target.value,
                    })
                  }
                />
              </div>
              <textarea
                rows={3}
                className={INPUT_CLASS}
                value={dataMap.P07.beforeItems}
                onChange={(e) =>
                  onUpdatePresetData("P07", {
                    ...dataMap.P07,
                    beforeItems: e.target.value,
                  })
                }
              />
            </div>
            <div className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3">
              <div className="grid grid-cols-[110px_1fr] gap-2">
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={dataMap.P07.afterLabel}
                  onChange={(e) =>
                    onUpdatePresetData("P07", {
                      ...dataMap.P07,
                      afterLabel: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  className={INPUT_CLASS}
                  value={dataMap.P07.afterTitle}
                  onChange={(e) =>
                    onUpdatePresetData("P07", {
                      ...dataMap.P07,
                      afterTitle: e.target.value,
                    })
                  }
                />
              </div>
              <textarea
                rows={3}
                className={INPUT_CLASS}
                value={dataMap.P07.afterItems}
                onChange={(e) =>
                  onUpdatePresetData("P07", {
                    ...dataMap.P07,
                    afterItems: e.target.value,
                  })
                }
              />
            </div>
            <TextField
              label="하단 한 줄 요약"
              value={dataMap.P07.takeaway}
              onChange={(v) =>
                onUpdatePresetData("P07", { ...dataMap.P07, takeaway: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P07.footer}
              onChange={(v) =>
                onUpdatePresetData("P07", { ...dataMap.P07, footer: v })
              }
            />
          </>
        )}

        {presetId === "P08" && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="상단 라벨"
                value={dataMap.P08.metaLeft}
                onChange={(v) =>
                  onUpdatePresetData("P08", { ...dataMap.P08, metaLeft: v })
                }
              />
              <TextField
                label="날짜"
                value={dataMap.P08.date}
                onChange={(v) =>
                  onUpdatePresetData("P08", { ...dataMap.P08, date: v })
                }
              />
            </div>
            <TextField
              label="인용구 (줄바꿈 지원)"
              value={dataMap.P08.quote}
              multiline
              rows={3}
              onChange={(v) =>
                onUpdatePresetData("P08", { ...dataMap.P08, quote: v })
              }
            />
            <TextField
              label="짧은 단상"
              value={dataMap.P08.reflection}
              multiline
              rows={4}
              onChange={(v) =>
                onUpdatePresetData("P08", { ...dataMap.P08, reflection: v })
              }
            />
            <TextField
              label="작성자"
              value={dataMap.P08.author}
              onChange={(v) =>
                onUpdatePresetData("P08", { ...dataMap.P08, author: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P08.footer}
              onChange={(v) =>
                onUpdatePresetData("P08", { ...dataMap.P08, footer: v })
              }
            />
          </>
        )}

        {presetId === "P09" && (
          <>
            <TextField
              label="상단 뱃지"
              value={dataMap.P09.badge}
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, badge: v })
              }
            />
            <TextField
              label="질문 라벨"
              value={dataMap.P09.questionLabel}
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, questionLabel: v })
              }
            />
            <TextField
              label="질문 내용"
              value={dataMap.P09.question}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, question: v })
              }
            />
            <TextField
              label="답변 라벨"
              value={dataMap.P09.answerLabel}
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, answerLabel: v })
              }
            />
            <TextField
              label="답변 한 줄 제목"
              value={dataMap.P09.answerTitle}
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, answerTitle: v })
              }
            />
            <TextField
              label="답변 본문"
              value={dataMap.P09.answerBody}
              multiline
              rows={4}
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, answerBody: v })
              }
            />
            <TextField
              label="주의 메모"
              value={dataMap.P09.cautionNote}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, cautionNote: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P09.footer}
              onChange={(v) =>
                onUpdatePresetData("P09", { ...dataMap.P09, footer: v })
              }
            />
          </>
        )}

        {presetId === "P10" && (
          <>
            <TextField
              label="상단 뱃지"
              value={dataMap.P10.badge}
              onChange={(v) =>
                onUpdatePresetData("P10", { ...dataMap.P10, badge: v })
              }
            />
            <TextField
              label="제목"
              value={dataMap.P10.title}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P10", { ...dataMap.P10, title: v })
              }
            />
            <TextField
              label="부제목"
              value={dataMap.P10.subtitle}
              onChange={(v) =>
                onUpdatePresetData("P10", { ...dataMap.P10, subtitle: v })
              }
            />
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#D6D2C4]">
                타임라인 마일스톤 (3~4개)
              </p>
              {dataMap.P10.events.slice(0, 4).map((ev, idx) => (
                <div
                  key={`p10-ev-${idx}`}
                  className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3"
                >
                  <div className="grid grid-cols-[140px_1fr] gap-2">
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={ev.date}
                      onChange={(e) => {
                        const events = [...dataMap.P10.events];
                        events[idx] = { ...events[idx], date: e.target.value };
                        onUpdatePresetData("P10", { ...dataMap.P10, events });
                      }}
                    />
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={ev.title}
                      onChange={(e) => {
                        const events = [...dataMap.P10.events];
                        events[idx] = { ...events[idx], title: e.target.value };
                        onUpdatePresetData("P10", { ...dataMap.P10, events });
                      }}
                    />
                  </div>
                  <textarea
                    rows={2}
                    className={INPUT_CLASS}
                    value={ev.description}
                    onChange={(e) => {
                      const events = [...dataMap.P10.events];
                      events[idx] = {
                        ...events[idx],
                        description: e.target.value,
                      };
                      onUpdatePresetData("P10", { ...dataMap.P10, events });
                    }}
                  />
                </div>
              ))}
            </div>
            <TextField
              label="하단 푸터"
              value={dataMap.P10.footer}
              onChange={(v) =>
                onUpdatePresetData("P10", { ...dataMap.P10, footer: v })
              }
            />
          </>
        )}

        {presetId === "P11" && (
          <>
            <TextField
              label="상단 뱃지"
              value={dataMap.P11.badge}
              onChange={(v) =>
                onUpdatePresetData("P11", { ...dataMap.P11, badge: v })
              }
            />
            <TextField
              label="제목"
              value={dataMap.P11.title}
              multiline
              onChange={(v) =>
                onUpdatePresetData("P11", { ...dataMap.P11, title: v })
              }
            />
            <TextField
              label="부제목"
              value={dataMap.P11.subtitle}
              onChange={(v) =>
                onUpdatePresetData("P11", { ...dataMap.P11, subtitle: v })
              }
            />
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#D6D2C4]">
                2×2 카드 (4개)
              </p>
              {([0, 1, 2, 3] as const).map((idx) => (
                <div
                  key={`p11-c-${idx}`}
                  className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3"
                >
                  <div className="grid grid-cols-[110px_1fr] gap-2">
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={dataMap.P11.cards[idx].label}
                      onChange={(e) => {
                        const cards = [...dataMap.P11.cards] as typeof dataMap.P11.cards;
                        cards[idx] = { ...cards[idx], label: e.target.value };
                        onUpdatePresetData("P11", { ...dataMap.P11, cards });
                      }}
                    />
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={dataMap.P11.cards[idx].title}
                      onChange={(e) => {
                        const cards = [...dataMap.P11.cards] as typeof dataMap.P11.cards;
                        cards[idx] = { ...cards[idx], title: e.target.value };
                        onUpdatePresetData("P11", { ...dataMap.P11, cards });
                      }}
                    />
                  </div>
                  <textarea
                    rows={2}
                    className={INPUT_CLASS}
                    value={dataMap.P11.cards[idx].description}
                    onChange={(e) => {
                      const cards = [...dataMap.P11.cards] as typeof dataMap.P11.cards;
                      cards[idx] = {
                        ...cards[idx],
                        description: e.target.value,
                      };
                      onUpdatePresetData("P11", { ...dataMap.P11, cards });
                    }}
                  />
                </div>
              ))}
            </div>
            <TextField
              label="하단 푸터"
              value={dataMap.P11.footer}
              onChange={(v) =>
                onUpdatePresetData("P11", { ...dataMap.P11, footer: v })
              }
            />
          </>
        )}

        {presetId === "P12" && (
          <>
            <TextField
              label="상단 뱃지"
              value={dataMap.P12.badge}
              onChange={(v) =>
                onUpdatePresetData("P12", { ...dataMap.P12, badge: v })
              }
            />
            <TextField
              label="질문 제목"
              value={dataMap.P12.question}
              multiline
              rows={3}
              onChange={(v) =>
                onUpdatePresetData("P12", { ...dataMap.P12, question: v })
              }
            />
            <TextField
              label="부제목"
              value={dataMap.P12.subtitle}
              onChange={(v) =>
                onUpdatePresetData("P12", { ...dataMap.P12, subtitle: v })
              }
            />
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#D6D2C4]">
                선택 바 (2~3개)
              </p>
              {dataMap.P12.options.slice(0, 3).map((opt, idx) => (
                <div
                  key={`p12-o-${idx}`}
                  className="space-y-2 rounded-xl border border-[#282C22] bg-[#131510] p-3"
                >
                  <div className="grid grid-cols-[72px_100px_1fr] gap-2">
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={opt.percent}
                      onChange={(e) => {
                        const options = [...dataMap.P12.options];
                        options[idx] = {
                          ...options[idx],
                          percent: e.target.value,
                        };
                        onUpdatePresetData("P12", { ...dataMap.P12, options });
                      }}
                    />
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={opt.label}
                      onChange={(e) => {
                        const options = [...dataMap.P12.options];
                        options[idx] = {
                          ...options[idx],
                          label: e.target.value,
                        };
                        onUpdatePresetData("P12", { ...dataMap.P12, options });
                      }}
                    />
                    <input
                      type="text"
                      className={INPUT_CLASS}
                      value={opt.description}
                      onChange={(e) => {
                        const options = [...dataMap.P12.options];
                        options[idx] = {
                          ...options[idx],
                          description: e.target.value,
                        };
                        onUpdatePresetData("P12", { ...dataMap.P12, options });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <TextField
              label="하단 CTA 문구"
              value={dataMap.P12.ctaLine}
              onChange={(v) =>
                onUpdatePresetData("P12", { ...dataMap.P12, ctaLine: v })
              }
            />
            <TextField
              label="하단 푸터"
              value={dataMap.P12.footer}
              onChange={(v) =>
                onUpdatePresetData("P12", { ...dataMap.P12, footer: v })
              }
            />
          </>
        )}
      </div>
    </div>
  );
}
