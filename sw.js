const C='hh16',F=['./','index.html','modules.js','config.js','manifest.json','icon.svg','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>0)))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// network first (always the newest files when online); if the network is missing or slower than 4 seconds the cached copy is used, so the app opens fully offline
self.addEventListener('fetch',e=>{const q=e.request,u=q.url;if(q.method!='GET'||/script\.google|googleusercontent|nominatim/.test(u))return;
 const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r&&(r.ok||r.type=='opaque')){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r});
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(m=>m?Promise.race([net.catch(()=>null),new Promise(r=>setTimeout(()=>r(null),4000))]).then(r=>r||m):net.catch(()=>q.mode=='navigate'?caches.match('index.html'):Response.error())))});
