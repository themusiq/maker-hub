import { forwardRef } from "react";
import { MessageCircle } from "lucide-react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card12Data } from "@/types/cardnews";

interface P12PollCtaProps {
  data: Card12Data;
}

/** P12: 투표·질문 유도 CTA형 (1080x1350) */
export const P12PollCta = forwardRef<HTMLDivElement, P12PollCtaProps>(
  function P12PollCta({ data }, ref) {
    const options = (data.options ?? []).slice(0, 3);

    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#0F100D",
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
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "-180px",
            left: "-120px",
            width: "580px",
            height: "580px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(139,168,112,0.14) 0%, rgba(15,16,13,0) 70%)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              borderRadius: "9999px",
              border: "1.5px solid #424B36",
              backgroundColor: "#1D2218",
              color: "#C8DBA9",
              padding: "12px 28px",
              fontSize: "24px",
              fontWeight: 600,
              marginBottom: "44px",
            }}
          >
            <MessageCircle size={24} strokeWidth={2.2} />
            {data.badge || "함께 이야기해요"}
          </span>

          <h2
            className="font-serif"
            style={{
              margin: 0,
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: "-0.025em",
              color: "#F4F1E8",
              whiteSpace: "pre-line",
              wordBreak: "keep-all",
            }}
          >
            {data.question}
          </h2>
          <p
            style={{
              marginTop: "26px",
              marginBottom: 0,
              fontSize: "28px",
              lineHeight: 1.5,
              color: "#B5B2A5",
              wordBreak: "keep-all",
            }}
          >
            {data.subtitle}
          </p>
        </div>

        {/* Option Bars */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            marginTop: "48px",
            marginBottom: "auto",
          }}
        >
          {options.map((opt, idx) => (
            <div
              key={`opt-${idx}`}
              style={{
                backgroundColor: idx === 0 ? "#F4F1E8" : "#1B1E17",
                color: idx === 0 ? "#161813" : "#F4F1E8",
                border: idx === 0 ? "2px solid #8BA870" : "1.5px solid #353B2D",
                borderRadius: "24px",
                padding: "32px 36px",
                display: "flex",
                alignItems: "center",
                gap: "26px",
              }}
            >
              <span
                className="font-serif"
                style={{
                  width: "68px",
                  height: "68px",
                  borderRadius: "18px",
                  backgroundColor: idx === 0 ? "#161813" : "#282E22",
                  color: "#B8D19A",
                  fontSize: "30px",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {opt.percent || `0${idx + 1}`}
              </span>
              <div>
                <div
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    color: idx === 0 ? "#5C684D" : "#A8C18A",
                    marginBottom: "6px",
                  }}
                >
                  {opt.label}
                </div>
                <div
                  style={{
                    fontSize: "32px",
                    fontWeight: 700,
                    lineHeight: 1.3,
                    wordBreak: "keep-all",
                  }}
                >
                  {opt.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA + Footer */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              backgroundColor: "#22281C",
              border: "1.5px solid #4A5A3A",
              borderRadius: "18px",
              padding: "24px 30px",
              fontSize: "27px",
              fontWeight: 600,
              color: "#E4ECD8",
              textAlign: "center",
              marginBottom: "30px",
              wordBreak: "keep-all",
            }}
          >
            {data.ctaLine}
          </div>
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
            <span style={{ fontWeight: 700, color: "#F4F1E8" }}>P12</span>
          </div>
        </div>
      </div>
    );
  }
);
