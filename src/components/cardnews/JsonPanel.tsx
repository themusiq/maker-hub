"use client";

import { useState } from "react";
import { Check, ClipboardPaste, Copy, X } from "lucide-react";
import {
  parseCardNewsJson,
  SAMPLE_P04_JSON,
} from "@/lib/cardnewsPresets";
import type { PresetDataMap, PresetId } from "@/types/cardnews";

interface JsonPanelProps {
  activePreset: PresetId;
  activeData: PresetDataMap[PresetId];
  onApplyJson: (preset: PresetId, data: PresetDataMap[PresetId]) => void;
}

export function JsonPanel({
  activePreset,
  activeData,
  onApplyJson,
}: JsonPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rawJson, setRawJson] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [appliedMsg, setAppliedMsg] = useState<string | null>(null);

  const handleCopyCurrent = async () => {
    const payload = JSON.stringify(
      { preset: activePreset, data: activeData },
      null,
      2
    );
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("클립보드 복사에 실패했습니다. 브라우저 권한을 확인해 주세요.");
    }
  };

  const handleApply = () => {
    setError(null);
    setAppliedMsg(null);

    const result = parseCardNewsJson(rawJson);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    onApplyJson(result.preset, result.data);
    setAppliedMsg(`${result.preset} 프리셋에 JSON 데이터가 적용되었습니다.`);
    setTimeout(() => setAppliedMsg(null), 2600);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setError(null);
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            isOpen
              ? "border-[#8BA870] bg-[#242B1D] text-[#F4F1E8]"
              : "border-[#32382B] bg-[#1A1D16] text-[#DCD9CE] hover:border-[#556147]"
          }`}
        >
          <ClipboardPaste className="h-4 w-4 text-[#B8D19A]" />
          JSON 붙여넣기
        </button>

        <button
          type="button"
          onClick={handleCopyCurrent}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#32382B] bg-[#1A1D16] px-3.5 py-2 text-xs font-semibold text-[#DCD9CE] transition-colors hover:border-[#556147] sm:text-sm"
        >
          {copied ? (
            <Check className="h-4 w-4 text-[#B8D19A]" />
          ) : (
            <Copy className="h-4 w-4 text-[#A8C18A]" />
          )}
          {copied ? "복사됨" : "현재 JSON 복사"}
        </button>
      </div>

      {isOpen && (
        <div className="rounded-2xl border border-[#343B2C] bg-[#121410] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#DCD9CE]">
              JSON 자동 채우기 ({`{ "preset": "P04", "data": { ... } }`})
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setRawJson(SAMPLE_P04_JSON);
                  setError(null);
                }}
                className="text-xs text-[#A8C18A] underline-offset-2 hover:underline"
              >
                P04 예시 넣기
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="JSON 패널 닫기"
                className="rounded-lg p-1 text-[#8D9084] hover:bg-[#1F221B] hover:text-[#F4F1E8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <textarea
            rows={7}
            value={rawJson}
            onChange={(e) => setRawJson(e.target.value)}
            placeholder={`{\n  "preset": "P04",\n  "data": { ... }\n}`}
            className="w-full rounded-xl border border-[#2E3327] bg-[#0F100D] p-3 font-mono text-xs leading-relaxed text-[#E8E5DA] placeholder-[#5F6258] outline-none focus:border-[#8BA870]"
          />

          {error && (
            <p role="alert" className="text-xs font-medium text-red-300">
              {error}
            </p>
          )}
          {appliedMsg && (
            <p className="text-xs font-medium text-[#B8D19A]">{appliedMsg}</p>
          )}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setRawJson("");
                setError(null);
              }}
              className="rounded-lg border border-[#2B2F25] px-3 py-1.5 text-xs text-[#A6A396] hover:text-[#F4F1E8]"
            >
              지우기
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="rounded-lg bg-[#8BA870] px-4 py-1.5 text-xs font-bold text-[#0F100D] transition-opacity hover:opacity-90"
            >
              프리셋 적용하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
