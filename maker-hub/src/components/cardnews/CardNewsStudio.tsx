"use client";

import { useRef, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import {
  DEFAULT_CARD_01,
  DEFAULT_CARD_02,
} from "@/lib/cardnewsDefaults";
import type {
  Card01Data,
  Card02Data,
  PreviewScaleMode,
} from "@/types/cardnews";
import { Card01Dark } from "./Card01Dark";
import { Card02Light } from "./Card02Light";
import { CardEditorForm } from "./CardEditorForm";
import { ScaledCardPreview } from "./ScaledCardPreview";
import { exportCardAsPng } from "./captureCard";

const SCALE_OPTIONS: { value: PreviewScaleMode; label: string }[] = [
  { value: "fit", label: "화면 맞춤" },
  { value: "50", label: "50%" },
  { value: "100", label: "100%" },
];

export function CardNewsStudio() {
  const [card01, setCard01] = useState<Card01Data>(DEFAULT_CARD_01);
  const [card02, setCard02] = useState<Card02Data>(DEFAULT_CARD_02);
  const [scaleMode, setScaleMode] = useState<PreviewScaleMode>("fit");
  const [exporting, setExporting] = useState<"01" | "02" | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  // Dedicated unscaled 1080x1350 refs positioned offscreen for crisp html2canvas capture
  const exportCard01Ref = useRef<HTMLDivElement>(null);
  const exportCard02Ref = useRef<HTMLDivElement>(null);

  const handleExport = async (target: "01" | "02") => {
    const node =
      target === "01" ? exportCard01Ref.current : exportCard02Ref.current;
    if (!node || exporting) return;

    setExporting(target);
    setExportError(null);

    try {
      const filename =
        target === "01"
          ? "soli-cardnews-01-1080x1350.png"
          : "soli-cardnews-02-1080x1350.png";
      await exportCardAsPng(node, filename);
    } catch (error) {
      console.error("Failed to export card PNG:", error);
      setExportError(
        "이미지 저장 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요."
      );
    } finally {
      setExporting(null);
    }
  };

  const handleReset = () => {
    setCard01(DEFAULT_CARD_01);
    setCard02(DEFAULT_CARD_02);
    setExportError(null);
  };

  return (
    <div className="space-y-6">
      {/* Studio Action Header Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#2A2E24] bg-[#161813] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div className="space-y-1">
          <h1 className="font-serif text-xl font-bold text-[#F4F1E8] sm:text-2xl">
            스레드 카드뉴스 메이커
          </h1>
          <p className="text-xs text-[#A6A396] sm:text-sm">
            미리보기 배율과 관계없이 원본 1080 × 1350 PNG로 저장됩니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={exporting !== null}
            onClick={() => handleExport("01")}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#3B4231] bg-[#22271C] px-4 py-2 text-sm font-semibold text-[#F4F1E8] transition-colors hover:border-[#8BA870] hover:bg-[#2A3122] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {exporting === "01" ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#B8D19A]" />
            ) : (
              <Download className="h-4 w-4 text-[#B8D19A]" />
            )}
            01 저장
          </button>

          <button
            type="button"
            disabled={exporting !== null}
            onClick={() => handleExport("02")}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4F1E8] px-4 py-2 text-sm font-semibold text-[#161813] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {exporting === "02" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            02 저장
          </button>
        </div>
      </div>

      {exportError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-200"
        >
          {exportError}
        </div>
      )}

      {/* Main Responsive Workspace */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(360px,430px)_1fr]">
        {/* Left: Real-time Editor Form */}
        <CardEditorForm
          card01={card01}
          card02={card02}
          onChangeCard01={setCard01}
          onChangeCard02={setCard02}
          onReset={handleReset}
        />

        {/* Right: Scale Controls + Previews */}
        <div className="min-w-0 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#262A20] bg-[#141611] px-4 py-3">
            <span className="text-xs font-medium text-[#A6A396]">
              미리보기 배율
            </span>
            <div
              className="inline-flex rounded-lg border border-[#2B2F25] bg-[#0F100D] p-1"
              role="group"
              aria-label="미리보기 배율 선택"
            >
              {SCALE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setScaleMode(option.value)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    scaleMode === option.value
                      ? "bg-[#24291E] text-[#F4F1E8]"
                      : "text-[#8C8F83] hover:text-[#E5E2D6]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={
              scaleMode === "fit"
                ? "grid gap-6 xl:grid-cols-2"
                : "flex flex-col gap-8"
            }
          >
            <ScaledCardPreview label="01 / 02 다크 카드" scaleMode={scaleMode}>
              <Card01Dark data={card01} />
            </ScaledCardPreview>

            <ScaledCardPreview
              label="02 / 02 라이트 카드"
              scaleMode={scaleMode}
            >
              <Card02Light data={card02} />
            </ScaledCardPreview>
          </div>
        </div>
      </div>

      {/* Dedicated Offscreen Unscaled 1080x1350 Export Stage (zero transform) */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-10000px",
          top: 0,
          pointerEvents: "none",
          zIndex: -1,
        }}
      >
        <Card01Dark ref={exportCard01Ref} data={card01} />
        <Card02Light ref={exportCard02Ref} data={card02} />
      </div>
    </div>
  );
}
