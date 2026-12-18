// Only our immutable launcher shell is cacheable. Local games never go here.
const prefix='wasteland-touch-shell-'
const name=prefix+"d84f07dba954"
const assets=["NOTICE.txt","app-ff2a4189a4b2.js","app.css?v=56a5b984ecb2","dial.png","fallout-ce-6bfef91aaf26.wasm","fallout-ce-efe450f46a51.js","icon-192.png","icon-512.png","index.html?v=69800d08ca6c","licenses.txt","manifest.webmanifest","fonts/dmsans-latin-ext.woff2","fonts/dmsans-latin.woff2","fonts/spacegrotesk-latin-ext.woff2","fonts/spacegrotesk-latin.woff2"].map(p=>new URL(p,self.registration.scope).href)
const index=new URL('index.html',self.registration.scope).href
const cachedIndex=assets.find(path=>path.startsWith(index+'?v='))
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
 const key=path===self.registration.scope||path===index?cachedIndex:req.url
 if(!assets.includes(key))return
 event.respondWith(caches.open(name).then(c=>c.match(key)).then(hit=>hit||fetch(req)))
})

