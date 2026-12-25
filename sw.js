/* เปิดเว็บได้แม้ไม่มีเน็ต: มีเน็ตใช้ของใหม่เสมอ ไม่มีเน็ตใช้สำเนาในเครื่อง */
const V="nitisu-v27",BASE=new URL("./",self.location).pathname;
const FILES=["index.html","learn.html","cafe.html","manifest.webmanifest","data/plex.css","data/plex-thai-400.woff2","data/plex-latin-400.woff2","data/plex-thai-500.woff2","data/plex-latin-500.woff2","data/plex-thai-600.woff2","data/plex-latin-600.woff2","data/icon-192.png","data/icon-512.png","data/icon-180.png","data/sql-wasm.js","data/sql-wasm.wasm","data/qrcode.js","data/shipments.csv","data/customers.csv","data/parts.csv","data/shipments_full.csv","data/plan_wide.csv","data/prices.csv","data/transactions.csv","data/aum.csv","data/report_2026_01.csv","data/report_2026_02.csv","data/report_2026_03.csv","data/nitisu_textbook.xlsx"];
const key=u=>{let p=new URL(u).pathname;if(p===BASE)p+="index.html";return new URL(p,self.location).href};
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(BASE+f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("nitisu-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==self.location.origin||!u.pathname.startsWith(BASE))return;
 const k=key(r.url),page=r.mode==="navigate"||/\.html$/.test(new URL(k).pathname);
 const net=fetch(page?new Request(k,{cache:"no-cache"}):r).then(async x=>{if(x.ok&&x.type==="basic"){const c=await caches.open(V);await c.put(k,x.clone())}return x});
 const old=()=>caches.match(k);
 if(page){e.waitUntil(net.catch(()=>{}));e.respondWith((async()=>{const slow=new Promise(s=>setTimeout(s,3500));try{const x=await Promise.race([net,slow.then(()=>null)]);if(x&&x.ok)return x;return(await old())||x||await net}catch(_){return(await old())||Response.error()}})())}
 else{e.waitUntil(net.catch(()=>{}));e.respondWith(old().then(x=>x||net))}});
