# 오프라인 홀덤 (holdem-offline)

인터넷 없이도 즐기는 **텍사스 홀덤 PWA** — 서부 카지노 감성 · 가상 칩 전용 · 외부 CDN 없음.

- 라이브: https://holdem-offline.vercel.app/
- 구성: `index.html`, `sw.js` (offline cache `holdem-offline-v1`), `manifest.json`, `vercel.json`, `icons/`, `cards/` (트럼프 52장 + 뒷면 SVG 53개)
- 기능: 2~6인 테이블(기본 5인) · AI 4단계 난이도 자유 선택(하수·중수·고수·초고수) · PREFLOP/FLOP/TURN/RIVER 풀 베팅 라운드 · 사이드 팟·스플릿 팟 · 올인/빅핸드 이펙트 · Web Audio 효과음
