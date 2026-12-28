// 파일을 고치면 VERSION 숫자를 올릴 것
const VERSION = 'opener-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e =>
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))));
self.addEventListener('activate', e =>
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('opener-') && k !== VERSION).map(k => caches.delete(k))))));
self.addEventListener('fetch', e =>
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request))));
