const V="faiz-v4";
const SHELL=["./","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  if(/^\/(admin(\.html)?|api\/)/i.test(u.pathname))return;
  if(/\.(pdf|mp3|mp4|m4a|webm|wav|ogg|apk)$/i.test(u.pathname))return;
  e.respondWith(fetch(r).then(res=>{
    if(res&&res.status===200){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||(r.mode==="navigate"?caches.match("./"):undefined))));
});
