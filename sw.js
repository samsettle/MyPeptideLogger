// Caches the app so it opens offline. No user data passes through here.
self.addEventListener('install',e=>e.waitUntil(caches.open('mylog-v1').then(c=>c.addAll(['./','index.html']))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
