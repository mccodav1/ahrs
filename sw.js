// Keeps the AHRS page usable with no signal. Network first, saved copy when offline.
const NAME='ahrs-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>Promise.all([c.add('./'),c.add('places.csv').catch(()=>{})])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(NAME).then(c=>c.put(e.request,k)).catch(()=>{});return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
