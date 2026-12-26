const C='cine-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 e.respondWith(fetch(q).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(q,k));return r}).catch(()=>caches.match(q).then(r=>r||caches.match('./'))))});
