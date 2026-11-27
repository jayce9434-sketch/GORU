// GORU — network-first so updates always win; cached copies are the offline fallback.
const C='goru-cache';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 e.respondWith((async()=>{try{const net=await fetch(req);try{const c=await caches.open(C);if(net&&net.status===200&&(net.type==='basic'||net.type==='cors'))c.put(req,net.clone())}catch(_){}
  return net}catch(_){const hit=await caches.match(req,{ignoreSearch:true});return hit||Response.error()}})())});
