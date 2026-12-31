import { forwardRef } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";
import type { Card03Data } from "@/types/cardnews";

interface P03PhotoCaptionProps {
  data: Card03Data;
}

/**
 * P03: 현장 사진 + 하단 그라데이션 자막형 (1080x1350)
 * Uses local Data URL for zero-CORS html2canvas capture, or dark olive fallback gradient.
 */
export const P03PhotoCaption = forwardRef<HTMLDivElement, P03PhotoCaptionProps>(
  function P03PhotoCaption({ data }, ref) {
    return (
      <div
        ref={ref}
        style={{
          width: `${CARD_WIDTH}px`,
          height: `${CARD_HEIGHT}px`,
          backgroundColor: "#161813",
          color: "#F4F1E8",
          position: "relative",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Photo or Dark Olive Fallback Gradient */}
        {data.photoDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={data.photoDataUrl}
            alt="현장 사진"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 25% 22%, #35412A 0%, #1F2419 42%, #0F100D 100%)",
            }}
          />
        )}

        {/* Placeholder visual texture when no photo is uploaded */}
        {!data.photoDataUrl && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "290px",
              left: "50%",
              transform: "translateX(-50%)",
              padding: "20px 36px",
              borderRadius: "20px",
              border: "2px dashed rgba(244, 241, 232, 0.25)",
              color: "rgba(244, 241, 232, 0.55)",
              fontSize: "26px",
              fontWeight: 500,
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
            }}
          >
            편집기에서 현장 사진을 업로드하세요
          </div>
        )}

        {/* Top subtle vignette */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "240px",
            background:
              "linear-gradient(180deg, rgba(15,16,13,0.68) 0%, rgba(15,16,13,0) 100%)",
          }}
        />

        {/* Bottom deep readability gradient */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "780px",
            background:
              "linear-gradient(180deg, rgba(15,16,13,0) 0%, rgba(15,16,13,0.72) 42%, rgba(15,16,13,0.94) 100%)",
          }}
        />

        {/* Content Layer */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            height: "100%",
            padding: "72px 76px 72px 76px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          {/* Top Tag & Date */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: "9999px",
                backgroundColor: "rgba(22, 24, 19, 0.82)",
                border: "1.5px solid rgba(184, 209, 154, 0.5)",
                color: "#D3E3BC",
                padding: "11px 26px",
                fontSize: "23px",
                fontWeight: 600,
              }}
            >
              {data.tag || "현장 기록"}
            </span>
            <span
              style={{
                fontSize: "23px",
                fontWeight: 500,
                color: "#ECE9DE",
                textShadow: "0 2px 10px rgba(0,0,0,0.45)",
              }}
            >
              {data.date}
            </span>
          </div>

          {/* Bottom Caption & Footer */}
          <div>
            <h2
              className="font-serif"
              style={{
                fontSize: "66px",
                fontWeight: 700,
                lineHeight: 1.24,
                letterSpacing: "-0.025em",
                color: "#F4F1E8",
                whiteSpace: "pre-line",
                margin: 0,
                wordBreak: "keep-all",
              }}
            >
              {data.title}
            </h2>

            <p
              style={{
                marginTop: "28px",
                marginBottom: 0,
                fontSize: "29px",
                lineHeight: 1.56,
                color: "#E4E0D4",
                whiteSpace: "pre-line",
                wordBreak: "keep-all",
              }}
            >
              {data.caption}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "48px",
                paddingTop: "26px",
                borderTop: "1.5px solid rgba(244, 241, 232, 0.25)",
                fontSize: "23px",
                color: "#C9C6B9",
              }}
            >
              <span>{data.footer}</span>
              <span style={{ fontWeight: 700, color: "#F4F1E8" }}>P03</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
