import type { Metadata } from "next";
import { CardNewsStudio } from "@/components/cardnews/CardNewsStudio";

export const metadata: Metadata = {
  title: "스레드 카드뉴스 메이커 v2 — maker-hub",
  description:
    "12종(P01–P12) 1080×1350 카드뉴스 프리셋과 원클릭 JSON 붙여넣기를 지원하는 스튜디오",
};

export default function CardNewsPage() {
  return <CardNewsStudio />;
}
