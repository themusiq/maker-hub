import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH, splitLines } from "@/lib/cardnewsDefaults";
import type { Card01Data } from "@/types/cardnews";

interface Card01DarkProps {
  data: Card01Data;
}

/**
 * 01/02 Dark Card — fixed exact 1080x1350 DOM layout.
 * Uses explicit pixel measurements so html2canvas renders identical output at scale: 1.
 */
export const Card01Dark = forwardRef<HTMLDivElement, Card01DarkProps>(
  function Card01Dark({ data }, ref) {
    const leftList = splitLines(data.leftItems);
    const rightList = splitLines(data.rightItems);

    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#161813",
          color: "#F4F1E8",
          padding: "88px 80px 76px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top subtle accent glow */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-180px",
            right: "-160px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(139,168,112,0.12) 0%, rgba(22,24,19,0) 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Header + Title */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ marginBottom: "44px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: "9999px",
                border: "1.5px solid #424B36",
                backgroundColor: "#21261B",
                color: "#C8DBA9",
                padding: "12px 28px",
                fontSize: "24px",
                fontWeight: 600,
                letterSpacing: "0.02em",
                lineHeight: 1.2,
              }}
            >
              {data.badge || "AI 대전환시대"}
            </span>
          </div>

          <h2
            className="font-serif"
            style={{
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.24,
              letterSpacing: "-0.025em",
              color: "#F4F1E8",
              whiteSpace: "pre-line",
              margin: 0,
            }}
          >
            {data.title}
          </h2>

          <p
            style={{
              marginTop: "32px",
              marginBottom: 0,
              fontSize: "30px",
              fontWeight: 400,
              lineHeight: 1.55,
              color: "#B9B6A8",
              wordBreak: "keep-all",
              whiteSpace: "pre-line",
            }}
          >
            {data.subtitle}
          </p>
        </div>

        {/* 2-Column Comparison Box */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "28px",
            marginTop: "56px",
            marginBottom: "auto",
          }}
        >
          {/* Left Dark Box: 사람은 */}
          <div
            style={{
              backgroundColor: "#1F221B",
              border: "1.5px solid #303528",
              borderRadius: "28px",
              padding: "48px 40px",
              minHeight: "540px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "24px",
                marginBottom: "28px",
                borderBottom: "1.5px solid #33392B",
              }}
            >
              <span
                className="font-serif"
                style={{
                  fontSize: "40px",
                  fontWeight: 700,
                  color: "#F4F1E8",
                  letterSpacing: "-0.02em",
                }}
              >
                {data.leftTitle || "사람은"}
              </span>
              <span
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "9999px",
                  backgroundColor: "#8BA870",
                  display: "inline-block",
                }}
              />
            </div>

            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {leftList.map((item, idx) => (
                <li
                  key={`left-${idx}`}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    fontSize: "26px",
                    lineHeight: 1.48,
                    color: "#E4E0D4",
                    wordBreak: "keep-all",
                  }}
                >
                  <span
                    style={{
                      color: "#9BB87E",
                      fontWeight: 700,
                      fontSize: "22px",
                      lineHeight: 1.7,
                      flexShrink: 0,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Light Box: AI는 */}
          <div
            style={{
              backgroundColor: "#F4F1E8",
              border: "1.5px solid #E2DDD0",
              borderRadius: "28px",
              padding: "48px 40px",
              minHeight: "540px",
              display: "flex",
              flexDirection: "column",
              color: "#161813",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "24px",
                marginBottom: "28px",
                borderBottom: "1.5px solid #D5CFC0",
              }}
            >
              <span
                className="font-serif"
                style={{
                  fontSize: "40px",
                  fontWeight: 700,
                  color: "#161813",
                  letterSpacing: "-0.02em",
                }}
              >
                {data.rightTitle || "AI는"}
              </span>
              <span
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "9999px",
                  backgroundColor: "#161813",
                  display: "inline-block",
                }}
              />
            </div>

            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {rightList.map((item, idx) => (
                <li
                  key={`right-${idx}`}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    fontSize: "26px",
                    lineHeight: 1.48,
                    color: "#292D24",
                    wordBreak: "keep-all",
                  }}
                >
                  <span
                    style={{
                      color: "#5C684D",
                      fontWeight: 700,
                      fontSize: "22px",
                      lineHeight: 1.7,
                      flexShrink: 0,
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "32px",
            marginTop: "40px",
            borderTop: "1.5px solid #2A2E24",
            fontSize: "24px",
            color: "#A9A596",
            letterSpacing: "0.01em",
          }}
        >
          <span style={{ fontWeight: 500 }}>{data.footer}</span>
          <span
            style={{
              fontWeight: 700,
              color: "#F4F1E8",
              letterSpacing: "0.06em",
            }}
          >
            01 / 02
          </span>
        </div>
      </div>
    );
  }
);
