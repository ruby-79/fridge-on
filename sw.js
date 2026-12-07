self.addEventListener('install',e=>e.waitUntil(caches.open('fridge-v2.2').then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png']))));self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('fridge-v')&&k!=='fridge-v2.2').map(k=>caches.delete(k))))));
