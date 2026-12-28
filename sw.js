/* Flitzer-Cup: offline support. The page itself comes fresh from the network when there is one, everything else from the cache. */
const V='flitzer-55b3fb04d3',FILES=['./','lib/three.min.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','fonts/bungee-latin-400-normal.woff2','fonts/chakra-petch-latin-500-normal.woff2','fonts/chakra-petch-latin-700-normal.woff2','assets/people.bin.gz','assets/palace.bin.gz','assets/shops.bin.gz','assets/marks.bin.gz','assets/sfx.bin.gz'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('flitzer-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  if(r.mode==='navigate'){const net=fetch(r).then(q=>{if(q.ok){const c=q.clone();e.waitUntil(caches.open(V).then(s=>s.put('./',c)));}return q;});
    const slow=new Promise(ok=>setTimeout(ok,4000)).then(()=>caches.match('./')).then(q=>q||net);
    e.respondWith(Promise.race([net,slow]).catch(()=>caches.match('./')));e.waitUntil(net.catch(()=>{}));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(q=>q||fetch(r)));});
