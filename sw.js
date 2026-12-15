// Wickstorm service worker: lets the game install as an app, open offline, and show reminders.
const C='ws-v1';
// install: cache the page plus every css/js file it links (read from index.html, so the list never goes stale)
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{const r=await fetch('./',{cache:'no-cache'});const t=await r.clone().text();await c.put('./',r);
 const fs=[...t.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)].map(m=>'./'+m[1]);await c.addAll(['./manifest.webmanifest','./icon-192.png',...fs])}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// network first, so every update is live at once; the cached copy is only used offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Wickstorm',body:e.data?e.data.text():''}}
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  if(cs.some(c=>c.visibilityState==='visible'))return;// already playing: no reminder
  return self.registration.showNotification(d.title||'Wickstorm',{body:d.body||'',tag:d.tag||'ws',icon:'icon-192.png',badge:'icon-192.png'})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs)if('focus' in c)return c.focus();return self.clients.openWindow('./')}))});
