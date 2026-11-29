const CACHE="collab-ratio-v3";
const ASSETS=["./","./index.html","./sw.js","https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js"];

self.addEventListener("install",e=>e.waitUntil(
  caches.open(CACHE).then(async c=>{
    for(const url of ASSETS){try{await c.add(url)}catch(e){}}
  }).then(()=>self.skipWaiting())
));

self.addEventListener("activate",e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));

self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(
    caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{
      const copy=resp.clone();
      caches.open(CACHE).then(c=>{try{c.put(e.request,copy)}catch(e){}});
      return resp;
    }))
  );
});
