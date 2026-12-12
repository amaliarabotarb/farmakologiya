const key='pharma397-'+self.registration.scope
const page=new URL('index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.add(page)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.mode!=='navigate'||![page,self.registration.scope].includes(url.origin+url.pathname))return
 e.respondWith((async()=>{const cache=await caches.open(key);try{const r=await fetch(e.request);if(r.ok){await cache.put(page,r.clone());return r}return await cache.match(page)||r}catch{return cache.match(page)}})())
})
