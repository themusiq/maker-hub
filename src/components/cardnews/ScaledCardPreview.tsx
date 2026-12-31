"use client";

import { useEffect, useRef, useState } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { PreviewScaleMode } from "@/types/cardnews";

interface ScaledCardPreviewProps {
  label: string;
  scaleMode: PreviewScaleMode;
  children: React.ReactNode;
}

/**
 * Responsive preview frame that keeps the inner card DOM at exact 1080x1350
 * and scales it via transform: scale(...) with transform-origin: top left.
 * Outer height matches the scaled height so there is no dead blank space.
 */
export function ScaledCardPreview({
  label,
  scaleMode,
  children,
}: ScaledCardPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(540);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateWidth = () => {
      const nextWidth = node.getBoundingClientRect().width;
      if (nextWidth > 0) {
        setContainerWidth(nextWidth);
      }
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const fitScale = Math.min(1, containerWidth / CARD_WIDTH);
  const scale =
    scaleMode === "100" ? 1 : scaleMode === "50" ? 0.5 : fitScale;

  const scaledWidth = Math.round(CARD_WIDTH * scale);
  const scaledHeight = Math.round(CARD_HEIGHT * scale);
  const percentLabel = Math.round(scale * 100);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs text-[#A6A396]">
        <span className="font-medium text-[#E5E2D6]">{label}</span>
        <span>
          1080 × 1350 · 미리보기 {percentLabel}%
        </span>
      </div>

      <div
        ref={containerRef}
        className={`w-full rounded-2xl border border-[#2A2E24] bg-[#141611] p-0 ${
          scaleMode === "fit" ? "overflow-hidden" : "overflow-x-auto"
        }`}
      >
        <div
          className="mx-auto"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
            position: "relative",
          }}
        >
          <div
            style={{
              width: `${CARD_WIDTH}px`,
              height: `${CARD_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
