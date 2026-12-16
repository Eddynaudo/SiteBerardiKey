// Repetto — service worker: cache leggera + notifiche push
const C="bk-v23";
const CORE=["./","index.html","img/logo-repetto-light.png","img/mark-ar.png","img/ar-icon-192.png","admin/","admin/index.html","admin/supabase.js","privacy.html","fonts/fonts.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE).catch(()=>{})));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return; const u=new URL(r.url);
  if(u.origin!==location.origin)return; // Supabase, font, mappe: sempre dalla rete
  if(r.mode==="navigate"||u.pathname.endsWith(".html")||u.pathname.endsWith("/")){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r)));return;}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})));
});
self.addEventListener("push",e=>{
  let d={};try{d=e.data.json()}catch(_){d={title:"Repetto",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Repetto",{body:d.body||"",tag:d.tag,renotify:true,icon:"img/ar-icon-192.png",badge:"img/ar-icon-192.png",vibrate:[120,60,120],data:{url:d.url||"./"}}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const rel=(e.notification.data&&e.notification.data.url||"./").replace(/^\.\//,"");
  const target=new URL("admin/"+rel,self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{
    for(const w of ws){if(w.url.includes("/admin/")){w.focus();w.postMessage({go:rel});return}}
    return clients.openWindow(target);
  }));
});
