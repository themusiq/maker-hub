import html2canvas from "html2canvas";
import { CARD_HEIGHT, CARD_WIDTH } from "@/lib/cardnewsDefaults";

/**
 * Captures an unscaled 1080x1350 DOM node as a crisp PNG download.
 * Always waits for web fonts (Pretendard / Noto Serif KR) to settle before capture.
 */
export async function exportCardAsPng(
  element: HTMLElement,
  filename: string
): Promise<void> {
  if (typeof document !== "undefined" && "fonts" in document) {
    await document.fonts.ready;
  }

  // Allow one animation frame so layout and font metrics stabilize cleanly
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => resolve())
  );

  const canvas = await html2canvas(element, {
    scale: 1,
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    windowWidth: CARD_WIDTH,
    windowHeight: CARD_HEIGHT,
    backgroundColor: null,
    useCORS: true,
    allowTaint: false,
    logging: false,
    scrollX: 0,
    scrollY: 0,
  });

  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
