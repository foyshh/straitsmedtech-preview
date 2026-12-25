self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.registration.unregister();for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(c.url.includes('/view/'))c.navigate(c.url.replace('/view/','/'))})()));
