import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card11Data } from "@/types/cardnews";

interface P11GridSummaryProps {
  data: Card11Data;
}

/** P11: 2x2 요약 그리드형 (1080x1350) */
export const P11GridSummary = forwardRef<HTMLDivElement, P11GridSummaryProps>(
  function P11GridSummary({ data }, ref) {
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
              marginBottom: "38px",
            }}
          >
            {data.badge || "2×2 핵심 요약"}
          </span>
          <h2
            className="font-serif"
            style={{
              margin: 0,
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.24,
              letterSpacing: "-0.025em",
              whiteSpace: "pre-line",
              wordBreak: "keep-all",
            }}
          >
            {data.title}
          </h2>
          <p
            style={{
              marginTop: "22px",
              marginBottom: 0,
              fontSize: "27px",
              color: "#B5B2A5",
              wordBreak: "keep-all",
            }}
          >
            {data.subtitle}
          </p>
        </div>

        {/* 2x2 Rounded Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginTop: "48px",
            marginBottom: "auto",
          }}
        >
          {data.cards.map((card, idx) => {
            const isLightAccent = idx === 0 || idx === 3;
            return (
              <div
                key={`g-${idx}`}
                style={{
                  backgroundColor: isLightAccent ? "#F4F1E8" : "#1F221B",
                  color: isLightAccent ? "#161813" : "#F4F1E8",
                  border: isLightAccent
                    ? "1.5px solid #E2DDD0"
                    : "1.5px solid #343A2C",
                  borderRadius: "28px",
                  padding: "42px 36px",
                  minHeight: "300px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "21px",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: isLightAccent ? "#5C684D" : "#A8C18A",
                      marginBottom: "18px",
                    }}
                  >
                    {card.label}
                  </div>
                  <div
                    className="font-serif"
                    style={{
                      fontSize: "36px",
                      fontWeight: 700,
                      lineHeight: 1.25,
                      letterSpacing: "-0.02em",
                      marginBottom: "18px",
                      wordBreak: "keep-all",
                    }}
                  >
                    {card.title}
                  </div>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "25px",
                    lineHeight: 1.54,
                    color: isLightAccent ? "#3A3E33" : "#D5D2C6",
                    wordBreak: "keep-all",
                  }}
                >
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "26px",
            marginTop: "32px",
            borderTop: "1.5px solid #2A2E24",
            fontSize: "23px",
            color: "#A9A596",
          }}
        >
          <span>{data.footer}</span>
          <span style={{ fontWeight: 700, color: "#F4F1E8" }}>P11</span>
        </div>
      </div>
    );
  }
);
