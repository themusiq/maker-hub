# 카드뉴스 JSON 양식 (P01–P12)

원문을 AI에게 보여주고 아래 양식의 JSON으로 정리받아 maker-hub 카드뉴스 앱에 붙여넣는다.
공통 형식은 `{ "preset": "P01", "data": { ... } }` 이다. 필드 정의 원본은 `src/types/cardnews.ts`.

## 프리셋 목록

- P01 다크 2열 비교: badge, title, subtitle, leftTitle, leftItems(줄바꿈 구분), rightTitle, rightItems(줄바꿈 구분), footer
- P02 라이트 3단계 흐름: metaLeft, metaRight, title, subtitle, steps[3]{label,title,description}, notes[3]{number,title,description}, footer
  - 주의: steps와 notes에 같은 내용을 반복하지 않는다. 둘 중 하나는 다른 각도(예: 주의점·숫자)로 채운다.
- P03 현장 사진 자막: photoDataUrl, tag, date, title, caption, footer
- P04 체크리스트: badge, title, subtitle, items[]{label,checked}, tip, footer
- P05 판정 스탬프: seriesLabel, claimTitle, claimSub, verdict(진짜|조건부|과장|사기), rationaleLine1, rationaleLine2, sourceNote, footer
- P06 숫자 강조: badge, metricValue, metricUnit, contextLine, detailLine, sourceFootnote, footer
- P07 전/후 분할: badge, title, beforeLabel, beforeTitle, beforeItems, afterLabel, afterTitle, afterItems, takeaway, footer
- P08 에디토리얼 인용: metaLeft, date, quote, reflection, author, footer
- P09 Q&A 말풍선: badge, questionLabel, question, answerLabel, answerTitle, answerBody, cautionNote, footer
- P10 타임라인: badge, title, subtitle, events[]{date,title,description}, footer
- P11 2x2 요약 그리드: badge, title, subtitle, cards[4]{label,title,description}, footer
- P12 투표 CTA: badge, question, subtitle, options[]{label,percent,description}, ctaLine, footer

## 작성 규칙

- 제목은 2줄 이내, 목록 항목은 한 줄로 읽히게 짧게 쓴다.
- 일반 농부·독자가 모르는 용어(llms.txt 등)는 사람 말로 바꾼다.
- footer 기본값은 `@thinker_farmer / soliforest.com` 이다.
