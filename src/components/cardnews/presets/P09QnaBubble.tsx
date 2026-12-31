import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card09Data } from "@/types/cardnews";

interface P09QnaBubbleProps {
  data: Card09Data;
}

/** P09: Q&A 말풍선 / 오해 바로잡기형 (1080x1350) */
export const P09QnaBubble = forwardRef<HTMLDivElement, P09QnaBubbleProps>(
  function P09QnaBubble({ data }, ref) {
    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#161813",
          color: "#F4F1E8",
          padding: "82px 80px 72px 80px",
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
              marginBottom: "48px",
            }}
          >
            {data.badge || "Q&A · 오해 바로잡기"}
          </span>

          {/* Top Question Bubble */}
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                backgroundColor: "#1F221B",
                border: "2px solid #3A4131",
                borderRadius: "30px 30px 30px 8px",
                padding: "44px 46px",
                maxWidth: "860px",
              }}
            >
              <div
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#A8C18A",
                  letterSpacing: "0.04em",
                  marginBottom: "18px",
                }}
              >
                {data.questionLabel || "Q. 자주 받는 질문"}
              </div>
              <h2
                className="font-serif"
                style={{
                  margin: 0,
                  fontSize: "48px",
                  fontWeight: 700,
                  lineHeight: 1.36,
                  letterSpacing: "-0.02em",
                  color: "#F4F1E8",
                  whiteSpace: "pre-line",
                  wordBreak: "keep-all",
                }}
              >
                {data.question}
              </h2>
            </div>
          </div>
        </div>

        {/* Bottom Crisp Answer Card */}
        <div style={{ display: "flex", justifyContent: "flex-end", margin: "36px 0 auto 0" }}>
          <div
            style={{
              backgroundColor: "#F4F1E8",
              color: "#161813",
              borderRadius: "30px 30px 8px 30px",
              padding: "48px 48px",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                backgroundColor: "#161813",
                color: "#B8D19A",
                fontSize: "21px",
                fontWeight: 700,
                padding: "8px 20px",
                borderRadius: "9999px",
                marginBottom: "24px",
              }}
            >
              {data.answerLabel || "A. 현장 답안"}
            </div>
            <div
              className="font-serif"
              style={{
                fontSize: "42px",
                fontWeight: 700,
                lineHeight: 1.34,
                letterSpacing: "-0.02em",
                marginBottom: "24px",
                wordBreak: "keep-all",
              }}
            >
              {data.answerTitle}
            </div>
            <p
              style={{
                margin: 0,
                fontSize: "28px",
                lineHeight: 1.62,
                color: "#2E3228",
                whiteSpace: "pre-line",
                wordBreak: "keep-all",
              }}
            >
              {data.answerBody}
            </p>
          </div>
        </div>

        {/* Caution Note + Footer */}
        <div>
          {data.cautionNote && (
            <div
              style={{
                backgroundColor: "rgba(214, 158, 46, 0.14)",
                border: "1.5px solid rgba(214, 158, 46, 0.45)",
                borderRadius: "16px",
                padding: "20px 26px",
                fontSize: "23px",
                lineHeight: 1.48,
                color: "#EED39B",
                marginBottom: "28px",
                wordBreak: "keep-all",
              }}
            >
              {data.cautionNote}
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
            <span style={{ fontWeight: 700, color: "#F4F1E8" }}>P09</span>
          </div>
        </div>
      </div>
    );
  }
);
