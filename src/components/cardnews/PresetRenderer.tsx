import { forwardRef } from "react";
import type { PresetDataMap, PresetId } from "@/types/cardnews";
import { Card01Dark } from "./Card01Dark";
import { Card02Light } from "./Card02Light";
import { P03PhotoCaption } from "./presets/P03PhotoCaption";
import { P04Checklist } from "./presets/P04Checklist";
import { P05VerdictStamp } from "./presets/P05VerdictStamp";
import { P06BigMetric } from "./presets/P06BigMetric";
import { P07BeforeAfter } from "./presets/P07BeforeAfter";
import { P08EditorialQuote } from "./presets/P08EditorialQuote";
import { P09QnaBubble } from "./presets/P09QnaBubble";
import { P10Timeline } from "./presets/P10Timeline";
import { P11GridSummary } from "./presets/P11GridSummary";
import { P12PollCta } from "./presets/P12PollCta";

interface PresetRendererProps {
  presetId: PresetId;
  dataMap: PresetDataMap;
}

/**
 * Central renderer dispatcher mapping PresetId -> exact 1080x1350 component.
 * Add P13~P20 cases here as new presets are registered.
 */
export const PresetRenderer = forwardRef<HTMLDivElement, PresetRendererProps>(
  function PresetRenderer({ presetId, dataMap }, ref) {
    switch (presetId) {
      case "P01":
        return <Card01Dark ref={ref} data={dataMap.P01} />;
      case "P02":
        return <Card02Light ref={ref} data={dataMap.P02} />;
      case "P03":
        return <P03PhotoCaption ref={ref} data={dataMap.P03} />;
      case "P04":
        return <P04Checklist ref={ref} data={dataMap.P04} />;
      case "P05":
        return <P05VerdictStamp ref={ref} data={dataMap.P05} />;
      case "P06":
        return <P06BigMetric ref={ref} data={dataMap.P06} />;
      case "P07":
        return <P07BeforeAfter ref={ref} data={dataMap.P07} />;
      case "P08":
        return <P08EditorialQuote ref={ref} data={dataMap.P08} />;
      case "P09":
        return <P09QnaBubble ref={ref} data={dataMap.P09} />;
      case "P10":
        return <P10Timeline ref={ref} data={dataMap.P10} />;
      case "P11":
        return <P11GridSummary ref={ref} data={dataMap.P11} />;
      case "P12":
        return <P12PollCta ref={ref} data={dataMap.P12} />;
      default:
        return <Card01Dark ref={ref} data={dataMap.P01} />;
    }
  }
);
