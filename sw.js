const BASE=new URL('./',self.location.href);
const PREFIX='mindmatch-'+BASE.pathname+'-';
const CACHE=PREFIX+'v1.0.0-rc.6';
const ASSETS=['./','index.html','arcade.css?v=0.5.0','feedback.js?v=0.5.0','ai.js?v=0.7.0','online.js?v=1.0.0-rc.3','electric.css?v=1.0.0-rc.3','theme.js?v=0.9.1','pwa.js?v=1.0.0-rc.1','manifest.webmanifest','icon.svg','icon-maskable.svg'];
const URLS=new Set(ASSETS.map(x=>new URL(x,BASE).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(x=>new Request(new URL(x,BASE),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if((k.startsWith(PREFIX)||/^mindmatch-v\d+\.\d+\.\d+(?:-rc\.\d+)?$/.test(k))&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data?.type==='APPLY_UPDATE')self.skipWaiting()});
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==BASE.origin)return;
if(req.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL('index.html',BASE).pathname)){e.respondWith(caches.open(CACHE).then(async c=>await c.match(new URL('index.html',BASE))||fetch(req)));return}
if(URLS.has(u.href))e.respondWith(caches.open(CACHE).then(async c=>await c.match(req)||fetch(req)));
});