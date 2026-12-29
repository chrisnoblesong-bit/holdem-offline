/* 오프라인 홀덤 — Service Worker (완전 오프라인 PWA)
 * install: 앱 셸 + 아이콘 + 트럼프 카드 52장 + 카드 뒷면을 전부 precache
 * fetch: cache-first, 오프라인 폴백 포함
 * activate: 구버전 캐시 정리
 * rev 2026-12-30 (v1.2): 베팅/액션마다 카드가 다시 그려지며 흔들리던 문제 수정(카드 DOM 캐시 + dealt/flip-in 일회성 애니메이션)
 */
const CACHE_NAME = 'holdem-offline-v1';
const PRECACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
  '/cards/back.svg',
  '/cards/2C.svg',
  '/cards/2D.svg',
  '/cards/2H.svg',
  '/cards/2S.svg',
  '/cards/3C.svg',
  '/cards/3D.svg',
  '/cards/3H.svg',
  '/cards/3S.svg',
  '/cards/4C.svg',
  '/cards/4D.svg',
  '/cards/4H.svg',
  '/cards/4S.svg',
  '/cards/5C.svg',
  '/cards/5D.svg',
  '/cards/5H.svg',
  '/cards/5S.svg',
  '/cards/6C.svg',
  '/cards/6D.svg',
  '/cards/6H.svg',
  '/cards/6S.svg',
  '/cards/7C.svg',
  '/cards/7D.svg',
  '/cards/7H.svg',
  '/cards/7S.svg',
  '/cards/8C.svg',
  '/cards/8D.svg',
  '/cards/8H.svg',
  '/cards/8S.svg',
  '/cards/9C.svg',
  '/cards/9D.svg',
  '/cards/9H.svg',
  '/cards/9S.svg',
  '/cards/10C.svg',
  '/cards/10D.svg',
  '/cards/10H.svg',
  '/cards/10S.svg',
  '/cards/AC.svg',
  '/cards/AD.svg',
  '/cards/AH.svg',
  '/cards/AS.svg',
  '/cards/JC.svg',
  '/cards/JD.svg',
  '/cards/JH.svg',
  '/cards/JS.svg',
  '/cards/KC.svg',
  '/cards/KD.svg',
  '/cards/KH.svg',
  '/cards/KS.svg',
  '/cards/QC.svg',
  '/cards/QD.svg',
  '/cards/QH.svg',
  '/cards/QS.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('holdem-offline-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok && res.type === 'basic') {
            cache.put(req, res.clone());
          }
          return res;
        }).catch(() => {
          if (req.mode === 'navigate') {
            return cache.match('/index.html').then((r) => r || cache.match('/'));
          }
          return new Response('오프라인 상태입니다.', {
            status: 503,
            statusText: 'Offline',
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        });
      })
    )
  );
});
