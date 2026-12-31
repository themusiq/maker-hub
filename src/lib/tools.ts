export interface HubTool {
  id: string;
  name: string;
  navLabel: string;
  href: string;
  description: string;
  status: "active" | "coming-soon";
  badge: string;
  meta: string;
}

/**
 * Central registry for maker-hub tools.
 * Add future makers (e.g., YouTube/Shorts maker) here and create matching routes under src/app/.
 */
export const HUB_TOOLS: HubTool[] = [
  {
    id: "cardnews",
    name: "스레드 카드뉴스 메이커",
    navLabel: "카드뉴스",
    href: "/cardnews",
    description:
      "12종 4:5(1080×1350) 프리셋(P01–P12)과 원클릭 JSON 붙여넣기로 빠르게 편집하고 원본 해상도 PNG로 저장합니다.",
    status: "active",
    badge: "v2 · 사용 가능",
    meta: "1080 × 1350 PNG · 12 프리셋 · JSON 자동 채우기",
  },
  {
    id: "youtube",
    name: "유튜브 / 쇼츠 메이커",
    navLabel: "유튜브 (예정)",
    href: "/youtube",
    description:
      "롱폼 대본과 자막에서 썸네일 문구, 쇼츠 구간, 커뮤니티 포스트 초안을 뽑는 도구를 준비 중입니다.",
    status: "coming-soon",
    badge: "준비 중",
    meta: "향후 별도 라우트 추가 예정",
  },
];
