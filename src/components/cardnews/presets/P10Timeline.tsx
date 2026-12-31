import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card10Data } from "@/types/cardnews";

interface P10TimelineProps {
  data: Card10Data;
}

/** P10: 타임라인 / 단계별 기록형 (1080x1350, 3~4 milestones) */
export const P10Timeline = forwardRef<HTMLDivElement, P10TimelineProps>(
  function P10Timeline({ data }, ref) {
    const events = (data.events ?? []).slice(0, 4);

    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#F4F1E8",
          color: "#161813",
          padding: "82px 80px 72px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: "22px",
              borderBottom: "2px solid #161813",
              marginBottom: "42px",
            }}
          >
            <span style={{ fontSize: "23px", fontWeight: 700, color: "#161813" }}>
              {data.badge || "연간 기록 타임라인"}
            </span>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 600,
                color: "#5C684D",
                letterSpacing: "0.08em",
              }}
            >
              TIMELINE
            </span>
          </div>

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
              marginTop: "20px",
              marginBottom: 0,
              fontSize: "26px",
              color: "#4F5347",
              wordBreak: "keep-all",
            }}
          >
            {data.subtitle}
          </p>
        </div>

        {/* Vertical Timeline Bar */}
        <div
          style={{
            position: "relative",
            marginTop: "46px",
            marginBottom: "auto",
            paddingLeft: "56px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {/* Vertical Spine Line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "16px",
              top: "20px",
              bottom: "20px",
              width: "4px",
              backgroundColor: "#C5BFAF",
              borderRadius: "9999px",
            }}
          />

          {events.map((event, idx) => {
            const isLast = idx === events.length - 1;
            return (
              <div
                key={`tl-${idx}`}
                style={{
                  position: "relative",
                  backgroundColor: isLast ? "#161813" : "#EAE5D9",
                  color: isLast ? "#F4F1E8" : "#161813",
                  border: isLast
                    ? "2px solid #8BA870"
                    : "1.5px solid #D5CFC0",
                  borderRadius: "22px",
                  padding: "28px 34px",
                }}
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-50px",
                    top: "38px",
                    width: "24px",
                    height: "24px",
                    borderRadius: "9999px",
                    backgroundColor: isLast ? "#8BA870" : "#161813",
                    border: "4px solid #F4F1E8",
                    boxSizing: "border-box",
                  }}
                />

                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: isLast ? "#B8D19A" : "#5C684D",
                    marginBottom: "8px",
                  }}
                >
                  {event.date}
                </div>
                <div
                  className="font-serif"
                  style={{
                    fontSize: "32px",
                    fontWeight: 700,
                    marginBottom: "8px",
                    wordBreak: "keep-all",
                  }}
                >
                  {event.title}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "24px",
                    lineHeight: 1.48,
                    color: isLast ? "#DCD9CE" : "#44483D",
                    wordBreak: "keep-all",
                  }}
                >
                  {event.description}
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
            marginTop: "28px",
            borderTop: "1.5px solid #CFC9B9",
            fontSize: "23px",
            color: "#5C5F54",
          }}
        >
          <span>{data.footer}</span>
          <span style={{ fontWeight: 700, color: "#161813" }}>P10</span>
        </div>
      </div>
    );
  }
);
