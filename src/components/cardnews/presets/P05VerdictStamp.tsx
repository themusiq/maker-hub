import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card05Data, VerdictType } from "@/types/cardnews";

interface P05VerdictStampProps {
  data: Card05Data;
}

const STAMP_COLORS: Record<
  VerdictType,
  { border: string; text: string; bg: string }
> = {
  진짜: { border: "#3B6E3A", text: "#2C592B", bg: "rgba(59,110,58,0.1)" },
  조건부: { border: "#B7791F", text: "#975A16", bg: "rgba(214,158,46,0.14)" },
  과장: { border: "#C05621", text: "#9C4221", bg: "rgba(221,107,32,0.12)" },
  사기: { border: "#9B2C2C", text: "#822727", bg: "rgba(197,48,48,0.1)" },
};

/** P05: 판정 스탬프형 (된다? 안 된다? 시리즈, 1080x1350) */
export const P05VerdictStamp = forwardRef<
  HTMLDivElement,
  P05VerdictStampProps
>(function P05VerdictStamp({ data }, ref) {
  const stampStyle = STAMP_COLORS[data.verdict] ?? STAMP_COLORS["조건부"];

  return (
    <div
      ref={ref}
      style={{
        width: `${CARD_WIDTH}px`,
        height: `${CARD_HEIGHT}px`,
        backgroundColor: "#F4F1E8",
        color: "#161813",
        padding: "84px 80px 74px 80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Series Label Bar */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "22px",
            borderBottom: "2.5px solid #161813",
            marginBottom: "56px",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              backgroundColor: "#161813",
              color: "#F4F1E8",
              borderRadius: "9999px",
              padding: "10px 26px",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            {data.seriesLabel || "된다? 안 된다?"}
          </span>
          <span
            style={{
              fontSize: "21px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#5C5F54",
            }}
          >
            FACT CHECK
          </span>
        </div>

        {/* Claim Headline */}
        <h2
          className="font-serif"
          style={{
            fontSize: "66px",
            fontWeight: 700,
            lineHeight: 1.28,
            letterSpacing: "-0.025em",
            color: "#161813",
            margin: 0,
            whiteSpace: "pre-line",
            wordBreak: "keep-all",
          }}
        >
          {data.claimTitle}
        </h2>
        <p
          style={{
            marginTop: "24px",
            marginBottom: 0,
            fontSize: "27px",
            color: "#56594E",
          }}
        >
          {data.claimSub}
        </p>
      </div>

      {/* Tilted Stamp Box */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "48px 0",
        }}
      >
        <div
          style={{
            transform: "rotate(-7deg)",
            border: `9px solid ${stampStyle.border}`,
            backgroundColor: stampStyle.bg,
            color: stampStyle.text,
            borderRadius: "28px",
            padding: "28px 82px",
            boxShadow: "0 12px 30px rgba(22, 24, 19, 0.08)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              marginBottom: "6px",
            }}
          >
            판정 결과
          </div>
          <div
            className="font-serif"
            style={{
              fontSize: "108px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "0.02em",
            }}
          >
            {data.verdict}
          </div>
        </div>
      </div>

      {/* 2-line Rationale Box */}
      <div>
        <div
          style={{
            backgroundColor: "#EAE5D9",
            borderRadius: "24px",
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "18px",
              fontSize: "27px",
              lineHeight: 1.5,
              color: "#161813",
              wordBreak: "keep-all",
            }}
          >
            <span
              className="font-serif"
              style={{ color: "#5C684D", fontWeight: 700, flexShrink: 0 }}
            >
              01
            </span>
            <span>{data.rationaleLine1}</span>
          </div>
          <div
            style={{
              height: "1.5px",
              backgroundColor: "#D5CFC0",
            }}
          />
          <div
            style={{
              display: "flex",
              gap: "18px",
              fontSize: "27px",
              lineHeight: 1.5,
              color: "#161813",
              wordBreak: "keep-all",
            }}
          >
            <span
              className="font-serif"
              style={{ color: "#5C684D", fontWeight: 700, flexShrink: 0 }}
            >
              02
            </span>
            <span>{data.rationaleLine2}</span>
          </div>
        </div>

        <p
          style={{
            fontSize: "22px",
            color: "#626559",
            margin: "0 0 24px 0",
          }}
        >
          {data.sourceNote}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "26px",
            borderTop: "1.5px solid #CFC9B9",
            fontSize: "23px",
            color: "#5C5F54",
          }}
        >
          <span>{data.footer}</span>
          <span style={{ fontWeight: 700, color: "#161813" }}>P05</span>
        </div>
      </div>
    </div>
  );
});
