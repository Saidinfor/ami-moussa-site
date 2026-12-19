// Minimal service worker: lets the browser offer "Install app".
// It does not cache anything, so visitors always get the latest version of the site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
