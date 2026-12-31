import { Fragment, forwardRef } from "react";
import { ArrowRight } from "lucide-react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card02Data } from "@/types/cardnews";

interface Card02LightProps {
  data: Card02Data;
}

/**
 * 02/02 Light Card — fixed exact 1080x1350 DOM layout.
 * Uses explicit pixel measurements and direct grid children (avoiding display: contents)
 * so html2canvas renders identical output at scale: 1.
 */
export const Card02Light = forwardRef<HTMLDivElement, Card02LightProps>(
  function Card02Light({ data }, ref) {
    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#F4F1E8",
          color: "#161813",
          padding: "82px 80px 74px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top Meta Bar + 2px Underline */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: "22px",
              borderBottom: "2px solid #161813",
              marginBottom: "48px",
            }}
          >
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#161813",
                letterSpacing: "0.02em",
              }}
            >
              {data.metaLeft || "AI 대전환시대"}
            </span>
            <span
              style={{
                fontSize: "21px",
                fontWeight: 600,
                color: "#55594D",
                letterSpacing: "0.1em",
              }}
            >
              {data.metaRight || "AI SEARCH NOTE"}
            </span>
          </div>

          <h2
            className="font-serif"
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.24,
              letterSpacing: "-0.025em",
              color: "#161813",
              whiteSpace: "pre-line",
              margin: 0,
            }}
          >
            {data.title}
          </h2>

          <p
            style={{
              marginTop: "26px",
              marginBottom: 0,
              fontSize: "28px",
              fontWeight: 400,
              lineHeight: 1.52,
              color: "#4A4E43",
              wordBreak: "keep-all",
              whiteSpace: "pre-line",
            }}
          >
            {data.subtitle}
          </p>
        </div>

        {/* #EAE5D9 Container with 3-Step Arrow Flow */}
        <div
          style={{
            backgroundColor: "#EAE5D9",
            borderRadius: "28px",
            padding: "40px 34px",
            marginTop: "42px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 32px 1fr 32px 1fr",
              alignItems: "stretch",
              gap: "8px",
            }}
          >
            {data.steps.map((step, index) => {
              const isHighlighted = index === 2;
              return (
                <Fragment key={`step-slot-${index}`}>
                  <div
                    style={{
                      backgroundColor: isHighlighted ? "#161813" : "#F8F6F0",
                      color: isHighlighted ? "#F4F1E8" : "#161813",
                      border: isHighlighted
                        ? "2.5px solid #6E8A55"
                        : "1.5px solid #D5CFC0",
                      borderRadius: "20px",
                      padding: "28px 22px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      minHeight: "238px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: "18px",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: isHighlighted ? "#B8D19A" : "#667058",
                          marginBottom: "14px",
                        }}
                      >
                        {step.label}
                      </div>
                      <div
                        className="font-serif"
                        style={{
                          fontSize: "30px",
                          fontWeight: 700,
                          lineHeight: 1.25,
                          letterSpacing: "-0.02em",
                          marginBottom: "14px",
                        }}
                      >
                        {step.title}
                      </div>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "21px",
                        lineHeight: 1.48,
                        color: isHighlighted ? "#DCD9CE" : "#4A4E43",
                        wordBreak: "keep-all",
                      }}
                    >
                      {step.description}
                    </p>
                  </div>

                  {index < 2 && (
                    <div
                      aria-hidden="true"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#5C684D",
                      }}
                    >
                      <ArrowRight size={24} strokeWidth={2.5} />
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>

        {/* Bottom 01~03 Numbered List */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            marginTop: "40px",
            marginBottom: "auto",
          }}
        >
          {data.notes.map((note, idx) => (
            <div
              key={`note-${idx}`}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "24px",
                paddingBottom: idx < 2 ? "22px" : 0,
                borderBottom: idx < 2 ? "1.5px solid #DDD7C9" : "none",
              }}
            >
              <span
                className="font-serif"
                style={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: "#5C684D",
                  lineHeight: 1.2,
                  width: "56px",
                  flexShrink: 0,
                }}
              >
                {note.number}
              </span>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "28px",
                    fontWeight: 700,
                    color: "#161813",
                    lineHeight: 1.3,
                    marginBottom: "8px",
                    wordBreak: "keep-all",
                  }}
                >
                  {note.title}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "24px",
                    lineHeight: 1.5,
                    color: "#4A4E43",
                    wordBreak: "keep-all",
                  }}
                >
                  {note.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            marginTop: "32px",
            borderTop: "1.5px solid #CFC9B9",
            fontSize: "24px",
            color: "#5C5F54",
            letterSpacing: "0.01em",
          }}
        >
          <span style={{ fontWeight: 500 }}>{data.footer}</span>
          <span
            style={{
              fontWeight: 700,
              color: "#161813",
              letterSpacing: "0.06em",
            }}
          >
            02 / 02
          </span>
        </div>
      </div>
    );
  }
);
