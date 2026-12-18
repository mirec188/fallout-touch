// Only our immutable launcher shell is cacheable. Local games never go here.
const prefix='wasteland-touch-shell-'
const name=prefix+"fdcf9bc06d52"
const assets=["NOTICE.txt","app-6c0f4b4fe562.js","app.css?v=1d4a29070ed2","dial.png","fallout-ce-408244b88788.wasm","fallout-ce-b798d94d92de.js","icon-192.png","icon-512.png","index.html","licenses.txt","manifest.webmanifest","fonts/dmsans-latin-ext.woff2","fonts/dmsans-latin.woff2","fonts/spacegrotesk-latin-ext.woff2","fonts/spacegrotesk-latin.woff2"].map(p=>new URL(p,self.registration.scope).href)
const index=new URL('index.html',self.registration.scope).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
})()))
// Activate after previous clients close, so a running game keeps its own engine version.
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith(prefix)&&old!==name)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url)
 const path=url.origin+url.pathname
 const key=path===self.registration.scope||path===index?index:req.url
 if(!assets.includes(key))return
 event.respondWith(caches.open(name).then(c=>c.match(key)).then(hit=>hit||fetch(req)))
})

