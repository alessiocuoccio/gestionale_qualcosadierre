const C='banchetto-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
    if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
    e.respondWith(
        fetch(e.request).then(r=>{
            const x=r.clone();
            caches.open(C).then(c=>c.put(e.request,x));
            return r;
        }).catch(()=>caches.match(e.request))
    );
});