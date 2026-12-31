"use client";

import { useRef, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import {
  PRESET_LIST,
  PRESET_REGISTRY,
  createInitialPresetData,
} from "@/lib/cardnewsPresets";
import type {
  PresetDataMap,
  PresetId,
  PreviewScaleMode,
} from "@/types/cardnews";
import { JsonPanel } from "./JsonPanel";
import { PresetEditorForm } from "./PresetEditorForm";
import { PresetRenderer } from "./PresetRenderer";
import { ScaledCardPreview } from "./ScaledCardPreview";
import { exportCardAsPng } from "./captureCard";

const SCALE_OPTIONS: { value: PreviewScaleMode; label: string }[] = [
  { value: "fit", label: "화면 맞춤" },
  { value: "50", label: "50%" },
  { value: "100", label: "100%" },
];

export function CardNewsStudio() {
  const [activePreset, setActivePreset] = useState<PresetId>("P01");
  const [dataMap, setDataMap] = useState<PresetDataMap>(() =>
    createInitialPresetData()
  );
  const [scaleMode, setScaleMode] = useState<PreviewScaleMode>("fit");
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  // Dedicated unscaled 1080x1350 offscreen node for crisp html2canvas capture
  const exportNodeRef = useRef<HTMLDivElement>(null);

  const activeMeta = PRESET_REGISTRY[activePreset];

  const handleUpdatePresetData = <K extends PresetId>(
    id: K,
    next: PresetDataMap[K]
  ) => {
    setDataMap((prev) => ({ ...prev, [id]: next }));
  };

  const handleResetCurrent = () => {
    const fallback = structuredClone(PRESET_REGISTRY[activePreset].defaultData);
    setDataMap((prev) => ({ ...prev, [activePreset]: fallback }));
    setExportError(null);
  };

  const handleApplyJson = (
    preset: PresetId,
    data: PresetDataMap[PresetId]
  ) => {
    setDataMap((prev) => ({ ...prev, [preset]: data }));
    setActivePreset(preset);
    setExportError(null);
  };

  const handleExport = async () => {
    const node = exportNodeRef.current;
    if (!node || exporting) return;

    setExporting(true);
    setExportError(null);

    try {
      const filename = `soli-cardnews-${activePreset.toLowerCase()}-1080x1350.png`;
      await exportCardAsPng(node, filename);
    } catch (error) {
      console.error("Failed to export card PNG:", error);
      setExportError(
        "이미지 저장 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요."
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Studio Action Header Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#2A2E24] bg-[#161813] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-xl font-bold text-[#F4F1E8] sm:text-2xl">
              스레드 카드뉴스 메이커 v2
            </h1>
            <span className="rounded-full border border-[#3F4B31] bg-[#22281C] px-2.5 py-0.5 text-[11px] font-semibold text-[#B8D19A]">
              12 프리셋
            </span>
          </div>
          <p className="text-xs text-[#A6A396] sm:text-sm">
            프리셋 선택 또는 JSON 붙여넣기로 빠르게 작성하고, 원본 1080 × 1350 PNG로 저장합니다.
          </p>
        </div>

        <button
          type="button"
          disabled={exporting}
          onClick={handleExport}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F4F1E8] px-5 py-2.5 text-sm font-bold text-[#161813] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {exporting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          PNG 저장 ({activePreset} · 1080×1350)
        </button>
      </div>

      {/* Preset Selector Grid (mobile-friendly horizontal scroll / responsive wrap) */}
      <section aria-label="카드뉴스 프리셋 선택" className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#C9C6B9]">
            프리셋 선택 (P01–P12)
          </span>
          <span className="text-xs text-[#8E9185]">
            현재: {activeMeta.id} · {activeMeta.shortName}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {PRESET_LIST.map((preset) => {
            const isSelected = preset.id === activePreset;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActivePreset(preset.id)}
                className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? "border-[#8BA870] bg-[#242B1D] text-[#F4F1E8]"
                    : "border-[#2A2E24] bg-[#141611] text-[#BDB9AB] hover:border-[#444D38] hover:text-[#F4F1E8]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-xs font-bold ${
                      isSelected ? "text-[#C8DBA9]" : "text-[#8BA870]"
                    }`}
                  >
                    {preset.id}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      preset.theme === "light"
                        ? "bg-[#F4F1E8] ring-1 ring-[#6F7267]"
                        : "bg-[#2C3125] ring-1 ring-[#5A634D]"
                    }`}
                    title={preset.theme === "light" ? "라이트 톤" : "다크 톤"}
                  />
                </div>
                <span className="mt-1 line-clamp-1 text-xs font-medium">
                  {preset.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* JSON Auto-Fill & Copy Bar */}
      <JsonPanel
        activePreset={activePreset}
        activeData={dataMap[activePreset]}
        onApplyJson={handleApplyJson}
      />

      {exportError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-200"
        >
          {exportError}
        </div>
      )}

      {/* Main Responsive Workspace */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(360px,440px)_1fr]">
        {/* Left: Dynamic Preset Editor */}
        <PresetEditorForm
          presetId={activePreset}
          dataMap={dataMap}
          onUpdatePresetData={handleUpdatePresetData}
          onResetCurrent={handleResetCurrent}
        />

        {/* Right: Scale Controls + Live Scaled Preview */}
        <div className="min-w-0 space-y-4">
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

          <ScaledCardPreview
            label={`${activeMeta.id} · ${activeMeta.shortName}`}
            scaleMode={scaleMode}
          >
            <PresetRenderer presetId={activePreset} dataMap={dataMap} />
          </ScaledCardPreview>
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
        <PresetRenderer
          ref={exportNodeRef}
          presetId={activePreset}
          dataMap={dataMap}
        />
      </div>
    </div>
  );
}
