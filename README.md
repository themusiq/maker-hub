# maker-hub

솔이숲농장 / `@thinker_farmer` 콘텐츠 제작 도구를 모아두는 모듈형 Next.js (App Router, TypeScript, Tailwind CSS) 허브입니다.

## 포함된 도구
- **`/cardnews` — 스레드 카드뉴스 메이커**: 실시간 편집 및 `1080×1350` PNG 저장 (`html2canvas`, `scale: 1`, 원본 비축소 오프스크린 DOM 캡처)
- **`/youtube` — 유튜브 / 쇼츠 메이커** (예정): 향후 별도 라우트 및 컴포넌트로 추가 가능

## 폴더 구조
```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx          # Pretendard CDN + Noto Serif KR (600, 700), 공통 헤더
│   ├── page.tsx            # 홈 대시보드
│   └── cardnews/
│       └── page.tsx        # 스레드 카드뉴스 메이커
├── components/
│   ├── layout/
│   │   └── SiteHeader.tsx  # 공통 상단 내비게이션
│   └── cardnews/
│       ├── Card01Dark.tsx
│       ├── Card02Light.tsx
│       ├── CardEditorForm.tsx
│       ├── ScaledCardPreview.tsx
│       ├── CardNewsStudio.tsx
│       └── captureCard.ts
├── lib/
│   ├── tools.ts            # 대시보드 도구 레지스트리
│   └── cardnewsDefaults.ts # 기본 문구 데이터
└── types/
    └── cardnews.ts         # 카드뉴스 공유 타입
```

## 로컬 실행
```bash
npm install
npm run dev
```
브라우저에서 `http://localhost:3000`으로 접속합니다.

## 빌드 검증
```bash
npm run typecheck
npm run build
```

## 새 제작 도구 추가 방법
1. `src/types/<tool>.ts`와 `src/lib/<tool>Defaults.ts`에 데이터 구조와 기본값 추가
2. `src/components/<tool>/`에 전용 UI 컴포넌트 작성
3. `src/app/<tool>/page.tsx` 라우트 추가
4. `src/lib/tools.ts`에 항목을 추가하면 홈 대시보드와 헤더에 쉽게 연결됩니다.
