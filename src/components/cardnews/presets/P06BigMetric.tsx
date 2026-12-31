import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card06Data } from "@/types/cardnews";

interface P06BigMetricProps {
  data: Card06Data;
}

/** P06: 숫자·데이터 강조형 (빅 타이포 1장, 1080x1350) */
export const P06BigMetric = forwardRef<HTMLDivElement, P06BigMetricProps>(
  function P06BigMetric({ data }, ref) {
    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#0F100D",
          color: "#F4F1E8",
          padding: "88px 82px 76px 82px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "240px",
            right: "-180px",
            width: "640px",
            height: "640px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(139,168,112,0.16) 0%, rgba(15,16,13,0) 70%)",
          }}
        />

        {/* Top Badge */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "9999px",
              border: "1.5px solid #424B36",
              backgroundColor: "#1B1F16",
              color: "#C8DBA9",
              padding: "12px 28px",
              fontSize: "24px",
              fontWeight: 600,
            }}
          >
            {data.badge || "작업 기록 데이터"}
          </span>
        </div>

        {/* Center Big Typography */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <span
              className="font-serif"
              style={{
                fontSize: "240px",
                fontWeight: 700,
                lineHeight: 0.96,
                letterSpacing: "-0.04em",
                color: "#F4F1E8",
              }}
            >
              {data.metricValue}
            </span>
            <span
              className="font-serif"
              style={{
                fontSize: "88px",
                fontWeight: 700,
                lineHeight: 1.1,
                color: "#B8D19A",
                letterSpacing: "-0.02em",
              }}
            >
              {data.metricUnit}
            </span>
          </div>

          <div
            style={{
              width: "120px",
              height: "5px",
              backgroundColor: "#8BA870",
              margin: "48px 0 38px 0",
            }}
          />

          <p
            style={{
              fontSize: "44px",
              fontWeight: 600,
              lineHeight: 1.38,
              color: "#F4F1E8",
              margin: 0,
              wordBreak: "keep-all",
              whiteSpace: "pre-line",
            }}
          >
            {data.contextLine}
          </p>

          <p
            style={{
              fontSize: "29px",
              lineHeight: 1.56,
              color: "#B5B2A5",
              margin: "24px 0 0 0",
              wordBreak: "keep-all",
              whiteSpace: "pre-line",
            }}
          >
            {data.detailLine}
          </p>
        </div>

        {/* Footnote + Footer */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              fontSize: "22px",
              color: "#8E9084",
              marginBottom: "26px",
              lineHeight: 1.45,
            }}
          >
            {data.sourceFootnote}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: "28px",
              borderTop: "1.5px solid #2A2E24",
              fontSize: "23px",
              color: "#A9A596",
            }}
          >
            <span>{data.footer}</span>
            <span style={{ fontWeight: 700, color: "#F4F1E8" }}>P06</span>
          </div>
        </div>
      </div>
    );
  }
);
