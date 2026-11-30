const V='app-v11';const F=['apple-touch-icon.png','./','index.html','pics.js','style.css','data.js','svg.js','app.js','Cairo.ttf','icon.svg','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const store=(q,res)=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(q,cp))}return res};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);const code=q.mode==='navigate'||/\.(html|js|css|json|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/');
 if(code){e.respondWith(fetch(q).then(r=>store(q,r)).catch(()=>caches.match(q).then(r=>r||caches.match('index.html'))))}
 else{e.respondWith(caches.match(q).then(r=>r||fetch(q).then(res=>store(q,res)).catch(()=>caches.match('index.html'))))}});
