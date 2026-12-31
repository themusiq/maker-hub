# maker-hub (v2)

솔이숲농장 / `@thinker_farmer` 콘텐츠 제작 도구를 모아두는 모듈형 Next.js (App Router, TypeScript, Tailwind CSS) 허브입니다.

## v2 주요 기능 (`/cardnews`)
- **12종 4:5 (1080×1350) 프리셋 (`P01`–`P12`)**:
  - `P01` 다크 2열 비교 (사람은 vs AI는)
  - `P02` 라이트 3단계 흐름
  - `P03` 현장 사진 + 하단 그라데이션 자막 (로컬 이미지 업로드 → Data URL, CORS 오류 없음)
  - `P04` 체크리스트 저장형 (최대 5개)
  - `P05` 판정 스탬프형 (`된다? 안 된다?` + `진짜`/`조건부`/`과장`/`사기`)
  - `P06` 숫자·데이터 강조형 (빅 타이포 1장)
  - `P07` 전/후(Before → After) 분할형
  - `P08` 에디토리얼 인용·단상형
  - `P09` Q&A 말풍선 / 오해 바로잡기형
  - `P10` 타임라인 / 단계별 기록형
  - `P11` 2×2 요약 그리드형
  - `P12` 투표·질문 유도 CTA형
- **원클릭 JSON 붙여넣기 & 현재 JSON 복사**: `{ "preset": "P04", "data": { ... } }` 형태로 붙여넣으면 자동으로 프리셋이 전환되고 필드가 채워집니다.
- **고화질 PNG 저장**: 미리보기 배율(`화면 맞춤`/`50%`/`100%`)과 무관하게 숨겨진 비축소 `1080×1350` 원본 DOM을 `html2canvas`(`scale: 1`, `document.fonts.ready`)로 캡처합니다.

## 로컬 실행 및 검증
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## 프리셋 확장 방법 (`P13`~`P20`)
1. `src/types/cardnews.ts`에 `PresetId` 및 데이터 인터페이스 추가
2. `src/components/cardnews/presets/`에 `1080×1350` 컴포넌트 추가
3. `src/lib/cardnewsPresets.ts`의 `PRESET_REGISTRY`에 메타데이터·기본값 등록
4. `src/components/cardnews/PresetRenderer.tsx` 및 `PresetEditorForm.tsx`에 분기 추가
