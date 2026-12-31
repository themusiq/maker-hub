import { forwardRef } from "react";
import { Check } from "lucide-react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card04Data } from "@/types/cardnews";

interface P04ChecklistProps {
  data: Card04Data;
}

/** P04: 체크리스트 저장형 (1080x1350, 최대 5개) */
export const P04Checklist = forwardRef<HTMLDivElement, P04ChecklistProps>(
  function P04Checklist({ data }, ref) {
    const visibleItems = (data.items ?? []).slice(0, 5);
    const doneCount = visibleItems.filter((item) => item.checked).length;

    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#F4F1E8",
          color: "#161813",
          padding: "80px 80px 72px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          {/* Top Numbered Panel */}
          <div
            style={{
              backgroundColor: "#161813",
              color: "#F4F1E8",
              borderRadius: "24px",
              padding: "32px 38px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "46px",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "21px",
                  fontWeight: 600,
                  color: "#B8D19A",
                  letterSpacing: "0.04em",
                  marginBottom: "6px",
                }}
              >
                {data.badge || "저장용 체크리스트"}
              </div>
              <div
                style={{
                  fontSize: "26px",
                  fontWeight: 500,
                  color: "#E4E0D4",
                }}
              >
                총 {visibleItems.length}개 점검 항목
              </div>
            </div>
            <div
              className="font-serif"
              style={{
                fontSize: "52px",
                fontWeight: 700,
                color: "#F4F1E8",
                letterSpacing: "-0.02em",
              }}
            >
              {doneCount} / {visibleItems.length}
            </div>
          </div>

          <h2
            className="font-serif"
            style={{
              fontSize: "66px",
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

          <p
            style={{
              marginTop: "22px",
              marginBottom: 0,
              fontSize: "27px",
              lineHeight: 1.5,
              color: "#4B4F43",
              wordBreak: "keep-all",
            }}
          >
            {data.subtitle}
          </p>
        </div>

        {/* Checklist Items */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginTop: "42px",
            marginBottom: "auto",
          }}
        >
          {visibleItems.map((item, idx) => (
            <div
              key={`chk-${idx}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                backgroundColor: item.checked ? "#EAE5D9" : "#FCFBF7",
                border: item.checked
                  ? "2px solid #8BA870"
                  : "1.5px solid #D5CFC0",
                borderRadius: "20px",
                padding: "26px 28px",
              }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  backgroundColor: item.checked ? "#161813" : "#FFFFFF",
                  border: item.checked
                    ? "2px solid #161813"
                    : "2px solid #9FA395",
                  color: "#B8D19A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.checked && <Check size={28} strokeWidth={3} />}
              </span>
              <span
                className="font-serif"
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#5C684D",
                  width: "42px",
                  flexShrink: 0,
                }}
              >
                0{idx + 1}
              </span>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#161813",
                  lineHeight: 1.35,
                  wordBreak: "keep-all",
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Tip + Footer */}
        <div>
          {data.tip && (
            <div
              style={{
                backgroundColor: "#EAE5D9",
                borderLeft: "6px solid #5C684D",
                borderRadius: "14px",
                padding: "22px 26px",
                fontSize: "24px",
                lineHeight: 1.5,
                color: "#2E3228",
                marginBottom: "30px",
                wordBreak: "keep-all",
              }}
            >
              {data.tip}
            </div>
          )}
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
            <span style={{ fontWeight: 700, color: "#161813" }}>P04</span>
          </div>
        </div>
      </div>
    );
  }
);
