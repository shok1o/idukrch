const C='shtab-1',F=['./','data.bin','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('shtab-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;const key=q.mode==='navigate'?'./':q;
e.respondWith((async()=>{const c=await caches.open(C),hit=()=>c.match(key,{ignoreSearch:true}),net=fetch(q).then(r=>{if(r.ok)c.put(key,r.clone());return r});net.catch(()=>{});const slow=new Promise(r=>setTimeout(r,5000));try{const r=await Promise.race([net,slow]);if(r)return r}catch(x){}return(await hit())||net})())});
