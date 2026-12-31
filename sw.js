const V='enma-7bb65b3d',F=['./','suncalc.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('enma-')&&x!==V&&x!=='enma-font').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('enma-font').then(async c=>await c.match(r)||fetch(r).then(q=>{if(q.ok||q.type==='opaque')c.put(r,q.clone());return q}).catch(()=>Response.error())));return}
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('./');const net=fetch(r).then(q=>{if(q.ok)c.put('./',q.clone());return q});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(y=>setTimeout(()=>y(old),3000))])})());return}
 e.respondWith(caches.open(V).then(async c=>await c.match(r)||fetch(r)))});
