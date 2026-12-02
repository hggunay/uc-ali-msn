// Yalnız "yüklenebilir uygulama" olmak için. Önbellek YOK: her açılışta güncel sayfa gelir.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
