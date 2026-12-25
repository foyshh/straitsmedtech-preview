const TEL='6591448407',MAILTO='info@straitsmedtech.com',ROOT=document.documentElement.dataset.root,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=900;
const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`,mail=(s,t)=>`mailto:${MAILTO}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(t)}`;

/* menu */
const bar=$('#bar'),burger=$('#burger'),nav=$('#nav');
const page=[$('main'),$('footer')];
function menu(on){const g=innerWidth-document.documentElement.clientWidth;document.body.classList.toggle('menu',on);document.body.style.paddingRight=bar.style.marginRight=on&&g?g+'px':'';burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?'Close menu':'Menu');page.forEach(e=>e.inert=on);if(on)peek('welcome');tint()}
burger.onclick=()=>menu(!document.body.classList.contains('menu'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu')){menu(false);burger.focus()}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
/* pointing at a range in the menu wipes its picture in */
const npic=$('#npic');let seen='';
function peek(n){if(n==='welcome')n=seen||nav.querySelector('[data-pic]').dataset.pic;if(phone()||n===seen&&npic.children.length)return;seen=n;const i=new Image;i.alt='';i.src=ROOT+'img/'+n+'.webp';i.onload=()=>{if(seen!==n)return;npic.append(i);i.getBoundingClientRect();i.classList.add('on');setTimeout(()=>{while(npic.children.length>1&&npic.lastChild!==npic.firstChild&&npic.children.length>2)npic.firstChild.remove()},900)}}
nav.querySelectorAll('[data-pic]').forEach(a=>{a.onpointerenter=a.onfocus=()=>peek(a.dataset.pic)});
$('#find').onclick=e=>{const q=$('#q');if(q){e.preventDefault();scrollTo({top:0,behavior:calm?'auto':'smooth'});q.focus({preventScroll:true})}};
if(location.hash==='#search'&&$('#q'))$('#q').focus({preventScroll:true});
/* the logo is white over a dark picture and navy over a light one. The corner of the picture under it is measured */
const tones=new Map,cv=document.createElement('canvas');cv.width=8;cv.height=4;
function dark(m){if(!m)return false;const w=m.naturalWidth||m.videoWidth,h=m.naturalHeight||m.videoHeight,k=m.currentSrc+innerWidth;if(!w)return true;if(!tones.has(k)){let d=true;try{const W=m.offsetWidth,H=m.offsetHeight,s=Math.max(W/w,H/h),c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(m,(w-W/s)/2,(h-H/s)/2,Math.min(260,W)/s,90/s,0,0,8,4);const p=c.getImageData(0,0,8,4).data;let l=0;for(let i=0;i<p.length;i+=4)l+=p[i]*.3+p[i+1]*.59+p[i+2]*.11;d=l/32<150}catch(e){}tones.set(k,d)}return tones.get(k)}
function tint(){const at=e=>{const r=e.getBoundingClientRect();return r.top<=45&&r.bottom>45};let d=false;
 for(const e of $$('.story,.wide,.strip')){if(!at(e))continue;const next=e.nextElementSibling?.classList.contains('melt')&&e.nextElementSibling.nextElementSibling;if(next&&next.getBoundingClientRect().top<=45)continue;
  if(e.classList.contains('story')){const t=stories.find(s=>s.el===e),s=t?t.sc[t.now||0]:[...e.querySelectorAll('.sc')].find(at);d=!s||s.classList.contains('hero')||dark(s.querySelector('img'))}
  else if(e.classList.contains('strip'))d=dark((phone()?[...e.children].find(at):e.firstElementChild)?.querySelector('img'));
  else d=!e.classList.contains('ink')||dark(e.querySelector('img,video'))}
 bar.classList.toggle('dark',d&&!document.body.classList.contains('menu'))}

/* stories: one pinned screen, each picture melts into the next as you scroll */
const stories=calm?[]:$$('.story').map(el=>({el,sc:[...el.querySelectorAll('.sc')],head:el.querySelector('.story-h')}));
stories.forEach(t=>{t.el.classList.add('on');t.pic=t.sc.map(s=>s.querySelector('.sc-pic,.hero-media'));t.txt=t.sc.map(s=>s.querySelector('.sc-copy,.hero-copy'))});
const ready=()=>stories.forEach(t=>t.el.classList.add('ready'));addEventListener('load',()=>setTimeout(ready,300));addEventListener('scroll',ready,{once:true,passive:true});
const cl=v=>v<0?0:v>1?1:v;
function tell(h){stories.forEach(t=>{const r=t.el.getBoundingClientRect();if(r.bottom<-h||r.top>h*2)return;const n=t.sc.length,q=-r.top/(h*(phone()?.8:.95)),ease=v=>v<.5?2*v*v:1-2*(1-v)*(1-v),m=i=>i?ease(cl((q-i+.66)/.66)):1,side=t.el.classList.contains('side-on');t.now=0;
 t.sc.forEach((s,i)=>{const a=m(i),b=i<n-1?m(i+1):0,see=a>0&&b<1;s.style.visibility=see?'':'hidden';if(!see)return;if(a>.93)t.now=i;
  s.classList.toggle('mv',a<1);s.style.setProperty('--m',a.toFixed(4));
  const move=((1-a)*32-b*22).toFixed(2);t.pic[i].style.transform=`${side?`translateX(${move}%)`:`translateY(${move}%)`} scale(${(1.06+(1-a)*.12).toFixed(4)})`;
  const o=(i?cl((a-.62)/.3):1)*(1-cl(b/.3)),w=t.txt[i];if(i||side)w.style.clipPath=o<1?`inset(${((1-o)*100).toFixed(1)}% 0 0 0)`:'';else{w.style.opacity=o.toFixed(3);w.style.transform=`translateY(${(-b*12).toFixed(2)}vh)`}w.style.pointerEvents=o>.5?'':'none'});
 if(t.head){t.head.style.opacity=cl((m(1)-.75)/.25)}})}

/* building: names scroll on the left, the building stands still, a click walks into the room */
const build=$('#building'),stage=$('#stage'),lerp=(v,a,b)=>Math.max(a,Math.min(b,v));let open=null,place=()=>{},reelTo=()=>{};
if(stage){const M=JSON.parse($('#rooms').textContent),scene=$('#scene'),panel=$('#panel'),close=$('#close'),rooms=$$('.room'),reel=$('#reel'),names=[...reel.querySelectorAll('a')],n=names.length;let now=-1,over=null,y0=0,box=null,lit=-1,last=scrollY;
 const light=i=>{if(i===lit)return;lit=i;scene.classList.toggle('hov',i!==null);rooms.forEach(e=>e.classList.toggle('on',+e.dataset.i===i));names.forEach((e,j)=>e.classList.toggle('on',j===i))};
 place=()=>{if(open===null||phone()){scene.style.transform='';return}
  const s0=box.style,l=parseFloat(s0.left),w=parseFloat(s0.width),t=parseFloat(s0.top),h=parseFloat(s0.height),sw=scene.offsetWidth,sh=scene.offsetHeight,W=stage.offsetWidth,H=stage.offsetHeight;
  const s=Math.min(H*.7/(sh*h/100),W*.44/(sw*w/100)),ax=scene.offsetLeft-W/2,ay=scene.offsetTop-H/2;
  scene.style.transform=`translate(-50%,-50%) translate(${(.5-(l+w/2)/100)*sw*s-W*.17-ax}px,${(.5-(t+h/2)/100)*sh*s-ay}px) scale(${s})`};
 const show=(i,el)=>{const m=M[i];open=i;box=el||rooms.find(r=>+r.dataset.i===i);y0=scrollY;panel.innerHTML=`<h3>${m.n}</h3><p>${m.t}</p><ul>${m.l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="acts"><a class="btn" href="${m.u}">${'See '+(m.c||m.n.toLowerCase())}</a><a class="txt" href="#quiz">Get a quote</a></div>`;
  $('#shot').innerHTML=`<img src="img/${m.img}.webp" alt="">`;stage.classList.add('open');close.hidden=false;place();setTimeout(()=>close.focus({preventScroll:true}),50)};
 const shut=f=>{const i=open;open=null;stage.classList.remove('open');close.hidden=true;place();if(f&&i!==null)names[i].focus({preventScroll:true})};
 const press=(e,v,el)=>{if(phone()||v.ctrlKey||v.metaKey)return;v.preventDefault();show(+e.dataset.i,el)};
 rooms.forEach(e=>{e.onclick=v=>press(e,v,e);e.onpointermove=v=>{if(v.pointerType==='mouse'&&open===null&&(v.movementX||v.movementY)){over=+e.dataset.i;light(over)}};e.onpointerleave=()=>{if(over!==null){over=null;light(now)}}});
 names.forEach((e,i)=>{e.onclick=v=>press(e,v);e.onfocus=()=>{if(!phone()&&open===null&&i!==now&&e.matches(':focus-visible')){const r=build.getBoundingClientRect(),run=r.height-innerHeight;scrollTo({top:scrollY+r.top-bar.offsetHeight+run*(i+.5)/n,behavior:'auto'})}}});
 close.onclick=()=>shut(true);panel.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))shut()});addEventListener('keydown',e=>{if(e.key==='Escape'&&open!==null)shut(true)});
 addEventListener('resize',place);
 reelTo=()=>{const h=innerHeight,r=build.getBoundingClientRect();if(r.bottom<0||r.top>h)return;
  if(!calm&&!phone()){const p=lerp((r.top-bar.offsetHeight)/(h*.9),0,1),pan=$('#pan');pan.style.transform=p?`scale(${1+p*.7})`:'';pan.style.transformOrigin='58% 46%'}if(open!==null&&Math.abs(scrollY-y0)>h*.22)shut();
  let i;if(phone()){const line=stage.getBoundingClientRect().bottom+h*.2;i=names.findIndex(e=>e.parentNode.getBoundingClientRect().bottom>line);if(i<0)i=n-1}
  else{const f=lerp(lerp((bar.offsetHeight-r.top)/(r.height-h),0,1)*n-.5,0,n-1);i=Math.round(f);
   const k=Math.floor(f),u=f-k,e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;reel.style.transform=`translateY(${-(k+e)*names[0].parentNode.offsetHeight}px)`}
    /* scrolling always wins: a mouse resting on a room must not hold the highlight */
  if(scrollY!==last){last=scrollY;over=null}now=i;if(over===null)light(i)}}

/* everything we supply: the photo follows the name */
const index=$('#index');if(index){const ps=[...index.querySelectorAll('.index-pics img')];index.querySelectorAll('li').forEach((l,i)=>{const go=()=>ps.forEach((p,j)=>p.classList.toggle('on',j===i));l.onpointerenter=go;l.addEventListener('focusin',go)});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!phone())ps.forEach(p=>p.loading='eager')}}).observe(index)}

/* the range wall: each row runs in a loop, and stops under the pointer */
if(!calm)$$('.belt').forEach(b=>{const run=b.firstElementChild,c=run.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(a=>a.tabIndex=-1);b.append(c);b.classList.add('go')});

/* the globe: land drawn as dots, routes from Singapore, a pulse that spreads from Singapore. Drag it, or pick a region */
const world=$('#world');
if(world){const D=JSON.parse($('#globedata').textContent),c=$('#globe'),x=c.getContext('2d'),R=Math.PI/180,vec=(la,lo)=>[Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R),Math.cos(la*R)*Math.cos(lo*R)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],SG=vec(1.35,103.82);
 const raw=atob(D.b),P=[];for(let i=0;i<D.n;i++)if(raw.charCodeAt(i>>3)>>(i&7)&1){const y=1-(2*i+1)/D.n,r=Math.sqrt(1-y*y),t=i*Math.PI*(3-Math.sqrt(5));const v=[r*Math.sin(t),y,r*Math.cos(t)];P.push([v,Math.acos(cl(dot(v,SG)*.5+.5)*2-1),0])}
 const grid=[];for(let lo=-180;lo<180;lo+=30){const l=[];for(let la=-90;la<=90;la+=6)l.push(vec(la,lo));grid.push(l)}for(let la=-60;la<=60;la+=30){const l=[];for(let lo=-180;lo<=180;lo+=6)l.push(vec(la,lo));grid.push(l)}
 const regs=D.r.map(([n,cs])=>{const to=cs.map(([t,la,lo])=>{const v=vec(la,lo),w=Math.acos(dot(SG,v)),l=[];for(let i=0;i<=60;i++){const u=i/60,a=Math.sin((1-u)*w)/Math.sin(w),b=Math.sin(u*w)/Math.sin(w),h=1+(.05+w*.058)*Math.sin(Math.PI*u);l.push([0,1,2].map(k=>(SG[k]*a+v[k]*b)*h))}return{t,v,l,km:Math.round(w*637.1)*10}});
  const m=[0,1,2].map(k=>SG[k]*1.05+to.reduce((s,q)=>s+q.v[k],0)/to.length),q=Math.hypot(...m);const far={'North America':[-128,52],'South America':[-66,-10]}[n];return{n,to,lo:far?far[0]:Math.atan2(m[0],m[2])/R,la:far?far[1]:lerp(Math.asin(m[1]/q)/R,-26,30)}});
 const bs=[...world.querySelectorAll('.regions button')],ask=$('#wask');let W=0,lo=60,la=12,tl=60,tla=12,on=-1,t0=0,seen=false,auto=!calm,next=0,drag=null,raf=0,prev=0;
 const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;c.width=c.height=W*d;x.setTransform(d,0,0,d,0,0);if(calm)draw(9e9)};
 const pick=(i,go)=>{on=i;t0=performance.now();const r=regs[i];tl=lo+((r.lo-lo)%360+540)%360-180;tla=r.la;bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));P.forEach(p=>{p[2]=r.to.some(q=>dot(q.v,p[0])>.972)?1:0});ask.textContent='Get a quote for '+(r.n==='Middle East'?'the ':'')+r.n;ask.href=wa('Hello Straits Medtech, I would like a quotation with delivery to '+(r.n==='Middle East'?'the ':'')+r.n+'. My country is ');if(calm){lo=tl;la=tla;draw(9e9)}};
 bs.forEach((b,i)=>b.onclick=()=>{auto=false;pick(i)});
 function draw(T){const S=W/2,r=W*.405,a=lo*R,b=la*R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),f=v=>{const X=v[0]*ca-v[2]*sa,Z=v[0]*sa+v[2]*ca;return[S+X*r,S-(v[1]*cb-Z*sb)*r,v[1]*sb+Z*cb]};
  x.clearRect(0,0,W,W);x.fillStyle='#fff';x.beginPath();x.arc(S,S,r,0,7);x.fill();
  x.lineWidth=1;x.strokeStyle='#e1e8f3';x.beginPath();for(const l of grid){let up=true;for(const v of l){const p=f(v);if(p[2]>0){up?x.moveTo(p[0],p[1]):x.lineTo(p[0],p[1]);up=false}else up=true}}x.stroke();
  const wave=calm?9:(T/1000%5)/5*3.6,k=W/760;
  for(const p of P){const q=f(p[0]);if(q[2]<.02)continue;const g=wave-p[1],w=g>0&&g<.5?(1-g/.5)*(1-wave/3.6):0,s=Math.max(1.3,(1.5+q[2]*.9)*k)+w*1.9*k+(p[2]?.7*k:0);x.globalAlpha=Math.min(1,.28+q[2]*.62);x.fillStyle=p[2]?'#1b2f5b':w>.12?'#28447f':'#7f97c4';x.fillRect(q[0]-s/2,q[1]-s/2,s,s)}
  x.globalAlpha=1;x.strokeStyle='#c3cfe2';x.beginPath();x.arc(S,S,r,0,7);x.stroke();
  const vis=(p,d)=>p[2]>0||Math.hypot(p[0]-S,p[1]-S)>r*(d||1),line=(l,m,n)=>{x.beginPath();let up=true;for(let i=m;i<=n;i++){const p=f(l[i]);if(vis(p)){up?x.moveTo(p[0],p[1]):x.lineTo(p[0],p[1]);up=false}else up=true}x.stroke()};
  x.lineCap='round';x.lineWidth=1;x.strokeStyle='rgba(125,154,203,.5)';regs.forEach((g,i)=>{if(i!==on)g.to.forEach(q=>line(q.l,0,60))});
  const boxes=[],tag=(p,t,s,strong,left)=>{x.font=`500 ${phone()?12:14}px Host,sans-serif`;const w1=x.measureText(t).width,w=w1+(s?x.measureText(s).width+10:0)+18,h=phone()?24:28;const e=Math.max(2,(W-innerWidth)/2+10);let X=lerp(left?p[0]-12-w:p[0]+12,e,W-w-e),Y=p[1]-h-8;while(boxes.some(o=>X<o[0]+o[2]+4&&X+w+4>o[0]&&Y<o[1]+h+4&&Y+h+4>o[1]))Y+=6;boxes.push([X,Y,w]);x.strokeStyle='#1b2f5b';x.lineWidth=1;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(left?X+w:X,Y+h/2);x.stroke();x.fillStyle=strong?'#1b2f5b':'#fff';x.fillRect(X,Y,w,h);if(!strong)x.strokeRect(X+.5,Y+.5,w-1,h-1);x.fillStyle=strong?'#fff':'#14213f';x.textBaseline='middle';x.fillText(t,X+9,Y+h/2+1);if(s){x.fillStyle='#4c5871';x.fillText(s,X+19+w1,Y+h/2+1)}};
  const g=regs[on],sg=f(SG);if(sg[2]>0){x.strokeStyle='#1b2f5b';[0,.5].forEach(o=>{const u=calm?.3:(T/2600+o)%1;x.globalAlpha=(1-u)*.7;x.beginPath();x.arc(sg[0],sg[1],4+u*30*k,0,7);x.stroke()});x.globalAlpha=1}
  const show=[];if(g){const e=calm?1:cl((T-t0-500)/1300),u=1-Math.pow(1-e,3);g.to.forEach((q,i)=>{x.lineWidth=2;x.strokeStyle='#1b2f5b';line(q.l,0,Math.round(u*60));const p=f(q.v);
    if(e===1&&!calm){const h=((T-t0)/2300+i*.31)%1*66|0;x.lineWidth=5;x.strokeStyle='#7d9acb';line(q.l,Math.max(0,h-7),Math.min(60,h))}
    if(u>.9&&p[2]>-.05){x.fillStyle='#fff';x.strokeStyle='#1b2f5b';x.lineWidth=2;x.beginPath();x.arc(p[0],p[1],4.5,0,7);x.fill();x.stroke();show.push([p,q])}})}
  if(sg[2]>-.05){x.fillStyle='#1b2f5b';x.beginPath();x.arc(sg[0],sg[1],6,0,7);x.fill();tag(sg,'Singapore','',true)}/* a label goes to the left when another city sits just right of its own */
  show.forEach(([p,q])=>tag(p,q.t,q.km.toLocaleString('en')+' km',false,show.some(([o])=>o[0]>p[0]&&o[0]-p[0]<150&&Math.abs(o[1]-p[1])<60)))}
 function loop(T){raf=0;if(!seen)return;const d=Math.min(50,T-prev);prev=T;if(!drag){const e=1-Math.exp(-d/420);lo+=(tl-lo)*e;la+=(tla-la)*e}if(auto&&T>next){next=T+5200;pick((on+1)%regs.length)}draw(T);raf=requestAnimationFrame(loop)}
 c.onpointerdown=e=>{if(calm)return;drag=[e.clientX,e.clientY,lo,la];auto=false;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(drag){lo=tl=drag[2]-(e.clientX-drag[0])*.28;la=tla=lerp(drag[3]+(e.clientY-drag[1])*.28,-60,60)}};c.onpointerup=c.onpointercancel=()=>{drag=null};
 size();addEventListener('resize',size);if(calm)pick(0);if(document.fonts)document.fonts.ready.then(()=>calm&&draw(9e9));
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!raf&&!calm){prev=performance.now();raf=requestAnimationFrame(loop)}},{threshold:.15}).observe(c)}

/* scroll */
const wideTop=$('.wide-media'),steps=$('.steps ol'),fill=$('#fill'),fab=$('#fab'),end=$('.end')||$('#quiz')||$('footer'),lens=$('#lens'),thread=$('#thread'),soft=$$('.split-pic img');let last=scrollY,words=[];
if(fill){fill.innerHTML=fill.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');words=[...fill.children]}
let tick=false;
function frame(){tick=false;const y=scrollY,h=innerHeight;
 tell(h);tint();
 if(wideTop&&!calm&&y<h)wideTop.style.transform=`translateY(${(y*.22).toFixed(1)}px) scale(${(1+y/h*.06).toFixed(3)})`;
 if(steps){const r=steps.getBoundingClientRect();if(!calm)steps.style.setProperty('--p',lerp((h*.88-r.top)/(h*.5),0,1))}
 if(thread){const all=document.documentElement.scrollHeight-h;thread.style.setProperty('--p',all>0?y/all:0);thread.classList.toggle('on',!stories.some(t=>{const r=t.el.getBoundingClientRect();return r.top<h*.5&&r.bottom>h*.9})&&y>h*.95&&all-y>40)}
 if(!calm)soft.forEach(i=>{const r=i.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<h)i.style.transform=`translateY(${-10.7*lerp((h-r.top)/(h+r.height),0,1)}%) scale(1.02)`});
 reelTo();
 if(fill){const f=fill.getBoundingClientRect(),p=(h*.86-f.top)/(f.height+h*.3);words.forEach((w,i)=>w.classList.toggle('lit',i/words.length<p))}
 if(Math.abs(y-last)>6){bar.classList.toggle('up',phone()&&y>last&&y>h*.8&&!document.body.classList.contains('menu'));last=y}
 fab.classList.toggle('hide',y<h*.5||open!==null&&phone()||end.getBoundingClientRect().top<h)}
const ask=()=>{if(!tick){tick=true;requestAnimationFrame(frame)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);frame();
const io=new IntersectionObserver(e=>e.forEach(v=>{if(v.isIntersecting){v.target.classList.add('in');io.unobserve(v.target)}}),{threshold:.3});$$('.rise').forEach(e=>io.observe(e));
if($('.hero h1'))setTimeout(()=>$('.hero h1').classList.add('in'),120);

/* product search */
const q=$('#q');
if(q){let data=null;const out=$('#results'),all=$('#ranges'),found=$('#found');
 const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const run=async()=>{const t=q.value.trim().toLowerCase();if(t.length<2){out.hidden=true;all.hidden=false;found.textContent='';return}
  try{data=data||await(await fetch('search.json')).json()}catch(e){found.textContent='Search is not loading. Please open a range below';return}
  if(q.value.trim().toLowerCase()!==t)return;const ws=t.split(/\s+/).map(w=>w.length>3?w.replace(/s$/,''):w),hit=s=>ws.every(w=>s.toLowerCase().includes(w));
  const rows=data.map(p=>({p,name:hit(p.n+' '+p.g),m:p.m.filter(x=>hit(x[0]+' '+x[1]))})).filter(x=>x.name||x.m.length).sort((a,b)=>b.name-a.name||b.m.length-a.m.length);
  all.hidden=true;out.hidden=false;found.textContent=rows.length?`${rows.length} ${rows.length===1?'group matches':'groups match'}`:'Nothing by that name. Message us and we will check for you';
  out.innerHTML=rows.map(({p,m})=>`<a href="${p.u}">${p.i?`<img src="${ROOT}img/${p.i}.webp" alt="" loading="lazy">`:'<i></i>'}<span><b>${esc(p.n)}</b><small>${m.length?esc(m.slice(0,3).map(x=>x[0]+' '+x[1]).join(', '))+(m.length>3?` and ${m.length-3} more`:''):esc(p.g)}</small></span></a>`).join('')};
 q.oninput=run;if(q.value)run()}

const money=v=>'S$'+v.toFixed(2);

/* the list */
const bag=$('#bag');let list=[];
const load=()=>{try{list=(JSON.parse(localStorage.getItem('list'))||[]).filter(b=>b&&typeof b.n==='string'&&/^[\w/-]+$/.test(b.i))}catch(e){list=[]}};load();
$$('[data-add]').forEach(b=>b.onclick=()=>put({i:b.dataset.img,n:b.dataset.add,s:'',p:0},1));
function put(o,n){const f=list.find(b=>b.n===o.n&&b.s===o.s);f?f.q=Math.min(999,f.q+n):list.push({...o,q:n});draw();bag.showModal()}
function draw(){try{localStorage.setItem('list',JSON.stringify(list))}catch(e){}
 const n=list.length,box=$('#baglist');$('#bagn').textContent=n;$('#bagbtn').classList.toggle('has',n>0);$('#bagbtn').setAttribute('aria-label',`Your list, ${n} ${n===1?'item':'items'}`);box.textContent='';
 if(!n){const p=document.createElement('p');p.className='empty';p.textContent='Nothing here yet. Add products and send them to us in one message';box.append(p)}
 list.forEach((b,i)=>{const d=document.createElement('div');d.className='line';d.innerHTML=`<img src="${ROOT}img/${b.i}.webp" alt=""><div><span></span><small></small><button class="rm" data-rm="${i}">Remove</button></div><span class="qty"><button data-l="${i}" data-d="-1" aria-label="One less">&minus;</button><output>${+b.q}</output><button data-l="${i}" data-d="1" aria-label="One more">+</button></span>`;d.querySelector('div span').textContent=b.n;d.querySelector('small').textContent=(b.p?money(b.p):'Price on request')+(b.s?', size '+b.s:'');box.append(d)});
 const sum=list.reduce((a,b)=>a+b.p*b.q,0),some=list.some(b=>!b.p);$('#bagsum').innerHTML=sum?`<span>Total${some?' so far':''}</span><span>${money(sum)}</span>`:'';$('.bag-end').hidden=!n;
 const t='Hello Straits Medtech, please quote for:\n'+list.map(b=>`${b.q} x ${b.n}${b.s?', size '+b.s:''}`).join('\n')+(sum?`\nTotal${some?' so far':''}: ${money(sum)}`:'');$('#bagsend').href=wa(t);$('#bagmail').href=mail('Quotation request',t)}
$('#bagbtn').onclick=()=>{load();draw();bag.showModal()};$('#bagx').onclick=()=>bag.close();
bag.onclick=e=>{if(e.target===bag)return bag.close();const t=e.target.closest('button');if(!t)return;if(t.dataset.rm){list.splice(+t.dataset.rm,1);draw()}else if(t.dataset.l){const b=list[+t.dataset.l];b.q=Math.max(1,Math.min(999,b.q+ +t.dataset.d));draw()}};
draw();addEventListener('pageshow',e=>{if(e.persisted){load();draw()}});

/* three questions about the buyer: writes the message for them */
const qz=$('#qz');
if(qz){const steps=[...qz.querySelectorAll('fieldset')],next=$('#qznext'),skip=$('#qzskip'),back=$('#qzback'),msg=$('#qzmsg'),and=l=>l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0];let at=0;
 const vals=k=>[...qz.querySelectorAll(`[name=${k}]:checked`)].map(i=>i.value).filter(Boolean);
 const links=()=>{$('#qzwa').href=wa(msg.value)};
 const go=(i,move=true)=>{at=i;steps.forEach((s,j)=>s.hidden=j!==i);[...$('#dots').children].forEach((d,j)=>d.classList.toggle('on',j<=i));const last=i===3;next.hidden=last;skip.hidden=last;$('#qzwa').hidden=$('#qzform').hidden=!last;back.hidden=!i;
  if(last){const w=vals('who')[0],n=vals('need'),c=vals('care')[0];msg.value='Hello Straits Medtech, '+(w?(w==='home use'?'I am buying for home use':`I am buying for ${w}`):'I have an enquiry')+'.'+(n.length?` I would like a quotation for ${and(n)}.`:' I would like to know more about what you supply.')+(c?` What matters most right now is ${c}.`:'');links();
   const idx=$$('#index li a'),hit=[...qz.querySelectorAll('[name=need]:checked')].map(i=>i.nextElementSibling.textContent).map(t=>idx.find(a=>a.querySelector('span').textContent===t)).filter(Boolean).slice(0,4);$('#qzlook').innerHTML=hit.length?'<span>While you are here</span>'+hit.map(a=>`<a class="txt" href="${a.getAttribute('href')}">${a.querySelector('span').innerHTML}</a>`).join(''):''}
  if(move){const f=last?msg:steps[i].querySelector('input');f.focus({preventScroll:true});const t=qz.getBoundingClientRect().top;if(t<bar.offsetHeight)scrollBy({top:t-bar.offsetHeight-90,behavior:calm?'auto':'smooth'})}};
 next.onclick=()=>go(at+1);skip.onclick=()=>{steps[at].querySelectorAll('input').forEach(i=>i.checked=false);go(at+1)};back.onclick=()=>go(at-1);msg.oninput=links;qz.onsubmit=e=>{e.preventDefault();if(at<3)go(at+1)};
 $('#qzform').onclick=()=>{try{sessionStorage.setItem('quiz',msg.value)}catch(e){}}}

/* contact form: sends to the enquiry sheet when it is connected, otherwise writes the message for the visitor to send */
const form=$('#form');
if(form){const need=new URLSearchParams(location.search).get('need');if(need){const c=[...form.need.options].find(c=>c.value===need);if(c)c.selected=true;else form.msg.value=`I would like a quotation for ${need.slice(0,120)}.`}
 else try{const s=sessionStorage.getItem('quiz');if(s){form.msg.value=s;sessionStorage.removeItem('quiz')}}catch(e){}
 form.onsubmit=async e=>{e.preventDefault();const v=n=>form[n].value.trim(),pick=form.need.value,err=$('#err'),by=e.submitter?e.submitter.value:'send',to=form.dataset.to;
  const bad=!v('name')?'name':by==='send'&&!/^\S+@\S+\.\S+$/.test(v('email'))?'email':!v('msg')&&!pick?'msg':'';['name','email','msg'].forEach(n=>form[n].setAttribute('aria-invalid',n===bad));
  if(bad){err.textContent={name:'Please add your name',email:'Please check your email address, so we can reply',msg:'Please choose a range or write a message'}[bad];form[bad].focus();return}err.textContent='';
  const t=[`Hello Straits Medtech, I am ${v('name')}${v('org')?' from '+v('org'):''}${v('country')?', '+v('country'):''}.`,pick?'I would like a quotation for '+pick+'.':'',v('msg')].filter(Boolean).join('\n\n');
  if(by==='wa'){window.open(wa(t),'_blank','noopener');return}
  if(!to){location.href=mail('Enquiry from '+v('name'),t);return}
  const b=e.submitter,done=$('#done');b.disabled=true;b.textContent='Sending';
  try{const r=await fetch(to,{method:'POST',body:new URLSearchParams({name:v('name'),org:v('org'),email:v('email'),country:v('country'),need:pick,msg:v('msg'),website:v('website'),page:location.pathname})});if(!(await r.json()).ok)throw 0;
   done.textContent='Thank you. Your enquiry is with us, and our catalogue is on its way to your email';done.hidden=false;form.reset();b.textContent='Sent'}
  catch(x){b.disabled=false;b.textContent='Send enquiry';err.textContent='That did not go through. Please try again, or send it on WhatsApp'}}}

/* guides */
const gm=$('#gmore');if(gm)gm.onclick=()=>{const l=$$('[data-more]');l.forEach(x=>x.hidden=false);gm.remove();l[0].focus()};
const fun=$('#fun');if(fun){const f=[...fun.querySelectorAll('div')];let i=0;$('#funnext').onclick=()=>{f[i].hidden=true;i=(i+1)%f.length;f[i].hidden=false}}

/* the film at the top. The names under it show which shot is playing, and a click jumps to it */
const film=$('#film');if(film&&!calm&&!(phone()&&film.parentNode.querySelector('picture'))){film.src=phone()&&film.dataset.small||film.dataset.src;film.oncanplay=()=>{film.play().then(()=>film.classList.add('on')).catch(()=>{})};film.load();
 const bs=$$('#shots button'),ts=bs.map(b=>+b.dataset.t);
 if(bs.length){bs.forEach((b,i)=>b.onclick=()=>{film.currentTime=ts[i]+(i?.9:0);film.play().catch(()=>{})});
  const step=()=>{if(scrollY<innerHeight){const t=film.currentTime,d=film.duration||1;let k=ts.length-1;while(k&&t<ts[k])k--;const e=k<ts.length-1?ts[k+1]:d;bs.forEach((b,i)=>{b.classList.toggle('on',i===k);b.lastElementChild.style.setProperty('--t',i===k?((t-ts[k])/(e-ts[k])).toFixed(3):i<k?1:0)})}requestAnimationFrame(step)};step()}
 const first=film.closest('.sc');let seen=true;const go=()=>{const on=seen&&!(first&&first.style.visibility==='hidden');if(on===film.paused)on?film.play().catch(()=>{}):film.pause()};new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(film);if(first)addEventListener('scroll',go,{passive:true})}
else if($('#shots'))$('#shots').hidden=true;

/* the picture you click grows into the top of the next page */
const named=[];const plain=()=>{while(named.length)named.pop().style.viewTransitionName=''};
addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.ctrlKey||e.metaKey||a.target)return;plain();const i=a.closest('.strip')||a.closest('.guide-items')?a.querySelector('img'):a.closest('#index')?$('.index-pics'):null;if(i){i.style.viewTransitionName='pic';named.push(i)}});
addEventListener('pageshow',e=>{if(e.persisted)plain()});

{const o=new IntersectionObserver(e=>e.forEach(v=>{if(v.isIntersecting){v.target.querySelector('.wipe').classList.add('in');o.unobserve(v.target)}}),{threshold:.22});$$('.wipe').forEach(e=>o.observe(e.parentNode))}
