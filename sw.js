let key,map,mem=new Map();
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const getKey=()=>new Promise((y,n)=>{const r=indexedDB.open('preview',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onerror=()=>n(r.error);r.onsuccess=()=>{const q=r.result.transaction('k').objectStore('k').get('key');q.onsuccess=()=>{r.result.close();y(q.result)};q.onerror=()=>n(q.error)}});
const base=new URL('./',self.location).href,VIEW=base+'view/';
async function get(u,opt){for(let i=0;;i++){try{const r=await fetch(u,opt);if(r.ok)return r;throw 0}catch(x){if(i>3)throw x;await new Promise(y=>setTimeout(y,250*2**i))}}}
async function open(n,opt){const r=await get(base+'data/'+n,opt);const b=await r.arrayBuffer();return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))}
async function serve(req){try{
 key=await getKey();if(!key)return Response.redirect(base,302);
 const nav=req.mode==='navigate';if(!map||nav)map=JSON.parse(new TextDecoder().decode(await open('m.bin',{cache:'no-store'})));
 let p=decodeURIComponent(new URL(req.url).pathname.slice(new URL(VIEW).pathname.length));if(!p||p.endsWith('/'))p+='index.html';const f=map[p];if(!f){if(nav&&map[p+'/index.html'])return Response.redirect(VIEW+p+'/',302);if(nav)return Response.redirect(VIEW,302);return new Response('',{status:404})}
 let b=mem.get(f[0]);if(!b){b=await open(f[0]);if(b.byteLength<4e6||p.endsWith('.mp4'))mem.set(f[0],b)}
 const h={'Content-Type':f[1],'Accept-Ranges':'bytes','Cache-Control':'no-store'},g=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');
 if(g){const s=g[1]?+g[1]:b.byteLength-+g[2],e=g[1]&&g[2]?Math.min(+g[2],b.byteLength-1):b.byteLength-1;return new Response(b.slice(s,e+1),{status:206,headers:{...h,'Content-Range':`bytes ${s}-${e}/${b.byteLength}`,'Content-Length':''+(e-s+1)}})}
 return new Response(b,{headers:h})}catch(x){if(req.mode==='navigate')map=null;return req.mode==='navigate'?Response.redirect(base,302):new Response('',{status:503})}}
self.addEventListener('fetch',e=>{if(e.request.url.startsWith(VIEW))e.respondWith(serve(e.request))});
