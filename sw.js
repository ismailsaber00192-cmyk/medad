const V='1798164404';
const C='medad-'+V;
self.addEventListener('install',e=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('medad-')===0&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
// pages always come from the network first, so a deploy is visible on the next load
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  if(u.origin!==location.origin) return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{ if(r.ok) caches.open(C).then(c=>c.put(e.request,r.clone())); return r; })
      .catch(()=>caches.open(C).then(c=>c.match(e.request)).then(h=>h||new Response('offline',{status:503}))));
    return;
  }
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{ if(r.ok) c.put(e.request,r.clone()); return r; }).catch(()=>hit||new Response('offline',{status:503}));
    return hit || net;
  }));
});
