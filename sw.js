const V='collector-v24';
const FILES=['./','index.html','teams.js','manifest.webmanifest','hockey.json','bball.json','hockey-box.webp','bball-box.webp','mvp.json','chromebb.json','ucc.json','marvelchrome.json','neon.json','dcannual.json','dcannual-box.webp','mvp-box.webp','chromebb-box.webp','ucc-box.webp','marvelchrome-box.webp','neon-box.webp','topps1.json','toppschromebb.json','bowman.json','topps1-box.webp','toppschromebb-box.webp','bowman-box.webp','stadium.json','stadium-box.webp','chromefb.json','chromefb-box.webp','deltareign.json','deltareign-box.webp','pk30.json','pk30-box.webp','trk.json','trk-box.webp','fra.json','fra-box.webp','op18.json','op18-box.webp','ygo.json','ygo-box.webp','lor.json','lor-box.webp','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return; // never cache Firebase/Google calls
 e.respondWith(fetch(e.request).then(r=>{ if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));} return r; }).catch(()=>caches.match(e.request)));
});
