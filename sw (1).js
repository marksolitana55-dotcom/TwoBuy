const C='twobuy-v3',L='https://cdnjs.cloudflare.com/ajax/libs/';
const F=['./','index.html','manifest.json','icon.svg',L+'sql.js/1.10.3/sql-wasm.js',L+'sql.js/1.10.3/sql-wasm.wasm',L+'html5-qrcode/2.3.8/html5-qrcode.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
