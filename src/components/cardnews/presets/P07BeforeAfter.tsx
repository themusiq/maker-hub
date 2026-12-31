import { forwardRef } from "react";
import { ArrowDown } from "lucide-react";
import { CARD_HEIGHT, CARD_WIDTH, splitLines } from "@/lib/cardnewsDefaults";
import type { Card07Data } from "@/types/cardnews";

interface P07BeforeAfterProps {
  data: Card07Data;
}

/** P07: 전/후(Before -> After) 분할형 (1080x1350) */
export const P07BeforeAfter = forwardRef<HTMLDivElement, P07BeforeAfterProps>(
  function P07BeforeAfter({ data }, ref) {
    const beforeList = splitLines(data.beforeItems);
    const afterList = splitLines(data.afterItems);

    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#161813",
          color: "#F4F1E8",
          padding: "80px 80px 72px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "9999px",
              border: "1.5px solid #424B36",
              backgroundColor: "#20251A",
              color: "#C8DBA9",
              padding: "11px 26px",
              fontSize: "23px",
              fontWeight: 600,
              marginBottom: "34px",
            }}
          >
            {data.badge || "BEFORE → AFTER"}
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.24,
              letterSpacing: "-0.025em",
              margin: 0,
              whiteSpace: "pre-line",
              wordBreak: "keep-all",
            }}
          >
            {data.title}
          </h2>
        </div>

        {/* Vertical Before -> After Split */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            marginTop: "36px",
            marginBottom: "auto",
          }}
        >
          {/* BEFORE Box */}
          <div
            style={{
              backgroundColor: "#1F221B",
              border: "1.5px solid #353A2E",
              borderRadius: "24px",
              padding: "36px 40px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginBottom: "22px",
              }}
            >
              <span
                style={{
                  backgroundColor: "#35392F",
                  color: "#C8C5B8",
                  fontSize: "19px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  padding: "7px 18px",
                  borderRadius: "9999px",
                }}
              >
                {data.beforeLabel || "BEFORE"}
              </span>
              <span
                className="font-serif"
                style={{ fontSize: "34px", fontWeight: 700, color: "#E5E2D6" }}
              >
                {data.beforeTitle}
              </span>
            </div>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {beforeList.map((item, idx) => (
                <li
                  key={`b-${idx}`}
                  style={{
                    fontSize: "26px",
                    lineHeight: 1.45,
                    color: "#B9B6A8",
                    display: "flex",
                    gap: "14px",
                    wordBreak: "keep-all",
                  }}
                >
                  <span style={{ color: "#7B7E72", flexShrink: 0 }}>—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Arrow Connector */}
          <div
            aria-hidden="true"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "44px",
            }}
          >
            <span
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "9999px",
                backgroundColor: "#8BA870",
                color: "#0F100D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowDown size={26} strokeWidth={2.75} />
            </span>
          </div>

          {/* AFTER Box */}
          <div
            style={{
              backgroundColor: "#F4F1E8",
              border: "2px solid #8BA870",
              borderRadius: "24px",
              padding: "36px 40px",
              color: "#161813",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginBottom: "22px",
              }}
            >
              <span
                style={{
                  backgroundColor: "#161813",
                  color: "#B8D19A",
                  fontSize: "19px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  padding: "7px 18px",
                  borderRadius: "9999px",
                }}
              >
                {data.afterLabel || "AFTER"}
              </span>
              <span
                className="font-serif"
                style={{ fontSize: "34px", fontWeight: 700, color: "#161813" }}
              >
                {data.afterTitle}
              </span>
            </div>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {afterList.map((item, idx) => (
                <li
                  key={`a-${idx}`}
                  style={{
                    fontSize: "26px",
                    lineHeight: 1.45,
                    color: "#22251D",
                    fontWeight: 500,
                    display: "flex",
                    gap: "14px",
                    wordBreak: "keep-all",
                  }}
                >
                  <span style={{ color: "#4D6938", fontWeight: 700, flexShrink: 0 }}>
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Takeaway + Footer */}
        <div>
          {data.takeaway && (
            <div
              style={{
                fontSize: "26px",
                fontWeight: 600,
                color: "#D3E3BC",
                lineHeight: 1.48,
                marginBottom: "26px",
                wordBreak: "keep-all",
              }}
            >
              {data.takeaway}
            </div>
          )}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: "26px",
              borderTop: "1.5px solid #2A2E24",
              fontSize: "23px",
              color: "#A9A596",
            }}
          >
            <span>{data.footer}</span>
            <span style={{ fontWeight: 700, color: "#F4F1E8" }}>P07</span>
          </div>
        </div>
      </div>
    );
  }
);
