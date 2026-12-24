const key='perruches-v8'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon.svg','./192.png','./512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('perruches-v1'),caches.delete('perruches-v2'),caches.delete('perruches-v3'),caches.delete('perruches-v4'),caches.delete('perruches-v5'),caches.delete('perruches-v6'),caches.delete('perruches-v7')]))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith((async()=>{let c=await caches.open(key);try{let r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await c.put(e.request,r.clone());return r}catch{return await c.match(e.request)||await c.match('./')}})())}
