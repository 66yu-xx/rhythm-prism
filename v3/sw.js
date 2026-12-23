const key='starfall-'+self.registration.scope+'-01'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.add('./index.html')).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.mode==='navigate' && [self.registration.scope,new URL('./index.html',self.registration.scope).href].includes(url.origin+url.pathname))
 e.respondWith(fetch(e.request).then(async r=>{
   if(r.ok)await (await caches.open(key)).put('./index.html',r.clone())
   return r
 }).catch(()=>caches.open(key).then(c=>c.match('./index.html'))))
})
