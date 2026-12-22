// Version 624abf2b
const C="sichem-624abf2b",F=["./","manifest.webmanifest","a/app-SQCKDWSG.js","a/c-EM3WQLQU.js","a/montserrat-VA4M73IZ.woff2","a/lato-400-W7754I4D.woff2","a/lato-700-2XVSBPG4.woff2","a/style-FHQCGZUI.css","img/logo.png","img/symbole.png","img/portefeuille-1.webp","img/portefeuille-2.webp","img/portefeuille-3.webp","icons/icon-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("sichem-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
if(r.mode==="navigate"){e.respondWith(new Promise(ok=>{const old=()=>caches.match("./");const t=setTimeout(()=>old().then(x=>x&&ok(x)),3500);fetch(r,{cache:"no-cache"}).then(x=>{clearTimeout(t);ok(x)},()=>{clearTimeout(t);old().then(x=>ok(x||Response.error()))})}));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
