const CACHE='cc-v18';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x))))));
// Network first, always checked with the server so old and new files never mix; the saved copy only if the network is slow or gone.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await Promise.race([fetch(e.request.url,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,4000))]);if(r.ok)c.put(e.request,r.clone());return r}catch(x){return (await c.match(e.request))||fetch(e.request)}})())});
