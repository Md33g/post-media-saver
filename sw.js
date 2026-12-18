const CACHE = 'post-media-saver-v1';
const SHELL = ['./post-media-saver.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

// Network first for the app's own files, with the cached copy as the offline fallback.
// ignoreSearch lets a share-target address (…html?url=…) match the cached page.
self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(fetch(request).catch(() => caches.match(request, { ignoreSearch: true })));
});
