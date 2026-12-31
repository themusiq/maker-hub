import type { Metadata } from "next";
import { CardNewsStudio } from "@/components/cardnews/CardNewsStudio";

export const metadata: Metadata = {
  title: "스레드 카드뉴스 메이커 — maker-hub",
  description:
    "다크(01/02) 및 라이트(02/02) 1080×1350 스레드 카드뉴스를 실시간 편집하고 원본 해상도 PNG로 저장합니다.",
};

export default function CardNewsPage() {
  return <CardNewsStudio />;
}
