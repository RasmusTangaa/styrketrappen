// Viser den gemte udgave med det samme og henter en ny i baggrunden til næste gang.
const C='styrketrappen-v1';
const F=['./','manifest.webmanifest','icons/192.png','icons/512.png','icons/180.png','fonts/barlow-latin-400-normal.woff2','fonts/barlow-latin-500-normal.woff2','fonts/barlow-latin-600-normal.woff2','fonts/barlow-semi-condensed-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('styrketrappen-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
  const key=r.mode=='navigate'?self.registration.scope:r;
  const net=caches.open(C).then(async c=>{const a=await fetch(r.mode=='navigate'?key:r,{cache:'no-cache'});if(a.ok)await c.put(key,a.clone());return a});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(h=>h||net));
});
