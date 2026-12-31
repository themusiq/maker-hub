import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card08Data } from "@/types/cardnews";

interface P08EditorialQuoteProps {
  data: Card08Data;
}

/** P08: 에디토리얼 인용·단상형 (1080x1350) */
export const P08EditorialQuote = forwardRef<
  HTMLDivElement,
  P08EditorialQuoteProps
>(function P08EditorialQuote({ data }, ref) {
  return (
    <div
      ref={ref}
      style={{
        width: `${CARD_WIDTH}px`,
        height: `${CARD_HEIGHT}px`,
        backgroundColor: "#EAE5D9",
        color: "#161813",
        padding: "92px 88px 80px 88px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      {/* Top Editorial Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: "24px",
          borderBottom: "2px solid #161813",
        }}
      >
        <span
          style={{
            fontSize: "21px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#3A3E33",
          }}
        >
          {data.metaLeft || "SOLI FIELD NOTE"}
        </span>
        <span
          style={{
            fontSize: "22px",
            fontWeight: 500,
            color: "#5C5F54",
            letterSpacing: "0.04em",
          }}
        >
          {data.date}
        </span>
      </div>

      {/* Main Quote Block */}
      <div style={{ marginTop: "auto", marginBottom: "auto", padding: "40px 0" }}>
        <div
          aria-hidden="true"
          className="font-serif"
          style={{
            fontSize: "136px",
            fontWeight: 700,
            lineHeight: 0.72,
            color: "#6E8A55",
            marginBottom: "24px",
          }}
        >
          “
        </div>

        <blockquote
          className="font-serif"
          style={{
            margin: 0,
            fontSize: "68px",
            fontWeight: 700,
            lineHeight: 1.36,
            letterSpacing: "-0.025em",
            color: "#161813",
            whiteSpace: "pre-line",
            wordBreak: "keep-all",
          }}
        >
          {data.quote}
        </blockquote>

        <div
          style={{
            width: "86px",
            height: "4px",
            backgroundColor: "#161813",
            margin: "52px 0 38px 0",
          }}
        />

        <p
          style={{
            margin: 0,
            fontSize: "30px",
            lineHeight: 1.66,
            color: "#3A3E33",
            whiteSpace: "pre-line",
            wordBreak: "keep-all",
          }}
        >
          {data.reflection}
        </p>
      </div>

      {/* Author & Footer */}
      <div>
        <div
          className="font-serif"
          style={{
            fontSize: "28px",
            fontWeight: 700,
            color: "#161813",
            marginBottom: "26px",
          }}
        >
          — {data.author}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1.5px solid #C5BFAF",
            fontSize: "23px",
            color: "#5C5F54",
          }}
        >
          <span>{data.footer}</span>
          <span style={{ fontWeight: 700, color: "#161813" }}>P08</span>
        </div>
      </div>
    </div>
  );
});
