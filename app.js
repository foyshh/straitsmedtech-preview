const TEL='6591448407',MAILTO='info@straitsmedtech.com',ROOT=document.documentElement.dataset.root,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=()=>innerWidth<=900;
const wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`,mail=(s,t)=>`mailto:${MAILTO}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(t)}`;

/* menu */
const bar=$('#bar'),burger=$('#burger'),nav=$('#nav');
const page=[$('main'),$('footer')];
function menu(on){const g=innerWidth-document.documentElement.clientWidth;document.body.classList.toggle('menu',on);document.body.style.paddingRight=bar.style.marginRight=on&&g?g+'px':'';burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?'Close menu':'Menu');if(!on)setTimeout(()=>$('#nall').open=false,450);page.forEach(e=>e.inert=on);if(on)peek('welcome')}
burger.onclick=()=>menu(!document.body.classList.contains('menu'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu')){menu(false);burger.focus()}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('pointerdown',e=>{if(document.body.classList.contains('menu')&&!e.target.closest('#nav,#bar'))menu(false)});
/* pointing at a range in the menu fades its picture in */
const npic=$('#npic');let seen='',turnp=-1;
function peek(n){if(n==='welcome'){/* another picture every time the menu opens */const l=[...nav.querySelectorAll('[data-pic]')].slice(1).map(a=>a.dataset.pic);turnp=turnp<0?Math.floor(Math.random()*l.length):(turnp+1)%l.length;n=l[turnp]}if(phone()||n===seen&&npic.children.length)return;seen=n;const i=new Image;i.alt='';i.src=ROOT+'img/'+n+'.webp';i.onload=()=>{if(seen!==n)return;npic.append(i);i.getBoundingClientRect();i.classList.add('on');setTimeout(()=>{while(npic.children.length>1&&npic.lastChild!==npic.firstChild&&npic.children.length>2)npic.firstChild.remove()},900)}}
nav.querySelectorAll('[data-pic]').forEach(a=>{a.onpointerenter=a.onfocus=()=>peek(a.dataset.pic)});
$('#find').onclick=e=>{const q=$('#q');if(q){e.preventDefault();scrollTo({top:0,behavior:calm?'auto':'smooth'});q.focus({preventScroll:true})}};
if(location.hash==='#search'&&$('#q'))$('#q').focus({preventScroll:true});
/* the logo is white over a dark picture and navy over a light one. The corner of the picture under it is measured */
const tones=new Map,cv=document.createElement('canvas');cv.width=8;cv.height=4;
function dark(m){if(!m)return false;const w=m.naturalWidth||m.videoWidth,h=m.naturalHeight||m.videoHeight,k=m.currentSrc+innerWidth;if(!w||m.complete===false||m.readyState<2)return bar.classList.contains('dark');if(!tones.has(k)){let d=true;try{const W=m.offsetWidth,H=m.offsetHeight,s=Math.max(W/w,H/h),c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(m,(w-W/s)/2,(h-H/s)/2,Math.min(260,W)/s,90/s,0,0,8,4);const p=c.getImageData(0,0,8,4).data;let l=0;for(let i=0;i<p.length;i+=4)l+=p[i]*.3+p[i+1]*.59+p[i+2]*.11;d=l/32<150}catch(e){}tones.set(k,d)}return tones.get(k)}
function tint(){const at=e=>{const r=e.getBoundingClientRect();return r.top<=45&&r.bottom>45};let d=false;
 for(const e of $$(phone()?'.story,.wide,.strip,.r-hero,.index-pics':'.story,.wide,.strip')){if(!at(e))continue;const next=e.nextElementSibling?.classList.contains('melt')&&e.nextElementSibling.nextElementSibling;if(next&&next.getBoundingClientRect().top<=45)continue;
  if(e.classList.contains('story')){const t=stories.find(s=>s.el===e),s=t?t.sc[t.now||0]:[...e.querySelectorAll('.sc')].find(at);d=!s||s.classList.contains('hero')||dark(s.querySelector('img'))}
  else if(e.classList.contains('strip'))d=dark((phone()?[...e.children].find(at):e.firstElementChild)?.querySelector('img'));
  else if(e.matches('.r-hero,.index-pics'))d=dark(e.querySelector('img.on')||e.querySelector('img'));
  else d=!e.classList.contains('ink')||dark(e.querySelector('img,video'))}
 bar.classList.toggle('dark',d)}
addEventListener('load',e=>{if(e.target.tagName==='IMG'&&e.target.closest('.story,.wide,.strip,.r-hero,.index-pics'))tint()},true);addEventListener('load',tint);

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

/* building: one room for each range. Scrolling takes the camera into the first room, then it slides from room to room, always to the one next door. A click zooms right into the room and then opens that range's own page */
const build=$('#building'),stage=$('#stage'),lerp=(v,a,b)=>Math.max(a,Math.min(b,v)),smooth=v=>v*v*(3-2*v);let open=null,reelTo=()=>{},roomAt=()=>null;
if(stage){const M=JSON.parse($('#rooms').textContent),scene=$('#scene'),pan=$('#pan'),side=$('.build .side'),rooms=$$('.room'),reel=$('#reel'),names=[...reel.querySelectorAll('a')],N=names.length,TAIL=.6,IN=.9,hop=$('#skip1'),n=N,ALL=n+IN+.7;/* away: 1 = the camera has pulled back to the whole building, whatever the scroll says */let away=0,goal=null,quick=0,past=false,lit=-2,cam=null,raf=0,pt=0,at=0,dip=0,g=0,box={},vel={};
 /* the pinned screen keeps one height, also when a phone hides its address bar */const hold=stage.closest('.hold'),run=r=>r.height-hold.offsetHeight*(1+TAIL);
 const size=()=>{const W=stage.offsetWidth,H=stage.offsetHeight,p=phone(),big=(p?.94:.56)*W/(M[0].w/100);/* the building is laid out at the size it has when the camera is inside a room, and made smaller for the view from outside: photos are never enlarged, so they stay sharp */scene.style.width=big+'px';box={row:names[0].parentNode.offsetHeight,sw:big,sh:big*.5625,x:scene.offsetLeft,y:scene.offsetTop,W,H,p,out:(p?1.28*W:Math.min(.76*W,(H-32)*1.72))/big}};size();
 /* where the camera should be: x and y are the point in the picture it looks at, s is how close. at = the room (2.5 is halfway from the third to the fourth), g = 0 outside, 1 inside */
 const aim=()=>{const{sw,sh,x,y,W,H,p}=box,o={x:50,y:50,s:box.out,px:x,py:y,a:at};if(calm)return o;if(open!==null){const m=M[open];return{x:m.x,y:m.y,s:Math.max(W/(sw*m.w/100),(p?.62:1)*H/(sw*m.w/100/1.95))*1.02,a:open,px:W/2,py:H/2}}const v=at,k=Math.min(n-1,Math.floor(v)),m=M[k],q=M[Math.min(n-1,k+1)],u=v-k,z=g,s=box.out,/* between two rooms the camera pulls back a little, moves across, and goes in again. Further for the long move to the next floor */back=dip*(Math.abs(q.x-m.x)>30?.44:.32)*z;
  return{x:50+(m.x+(q.x-m.x)*u-50)*z,y:50+(m.y+(q.y-m.y)*u-50)*z,s:Math.pow(s,1-z)*(1-back),a:at,px:x+((p?W*.5:W*.655)-x)*z,py:y+((p?H*.33:H*.5)-y)*z}};
 const put=c=>{const{sw,sh,x,y}=box;reel.style.transform=`translateY(${(-c.a*box.row).toFixed(2)}px)`;scene.style.transform=`translate(-50%,-50%) translate(${(c.px-x-(c.x/100-.5)*sw*c.s).toFixed(2)}px,${(c.py-y-(c.y/100-.5)*sh*c.s).toFixed(2)}px) scale(${c.s.toFixed(4)})`};
 const fly=t=>{raf=0;const dt=Math.min(.05,(t-pt)/1000),W=goal!=null||quick>t?12:7.5,ex=Math.exp(-W*dt);pt=t;const o=aim();let far=0;/* a soft spring: it speeds up and slows down gently, never jumps */for(const i in o){const d=cam[i]-o[i],v=vel[i]||0,j=(v+W*d)*dt,w=i==='x'||i==='y'?8:i==='s'||i==='a'?300:1;vel[i]=(v-W*j)*ex;cam[i]=o[i]+(d+j)*ex;far=Math.max(far,Math.abs(cam[i]-o[i])*w,Math.abs(vel[i])*w*.05)}if(far<.05)cam=o;put(cam);if(far>=.05)raf=requestAnimationFrame(fly)};
 const place=cut=>{if(!cam||calm||cut===true){vel={};cam=aim();return put(cam)}if(!raf){pt=performance.now()-16;raf=requestAnimationFrame(fly)}};
 const light=i=>{if(i===lit)return;lit=i;scene.classList.toggle('deep',i>=0&&!calm);rooms.forEach(e=>e.classList.toggle('on',+e.dataset.i===i));names.forEach((e,j)=>e.classList.toggle('on',j===(i<0?past?n-1:0:i)))};
 roomAt=()=>{const e=names[lit<0?past?n-1:0:lit];return open===null&&e?e.querySelector('b').getBoundingClientRect():null};
 const press=(i,v)=>{if(v.ctrlKey||v.metaKey||v.shiftKey||calm)return;v.preventDefault();if(open!==null)return;open=i;stage.classList.add('enter');side.classList.add('gone');hop.classList.remove('on');place();ask();
  const pic=rooms[i].querySelector('.fx,img');setTimeout(()=>{if(open!==i)return;pic.style.viewTransitionName='pic';named.push(pic);try{sessionStorage.pic=1;sessionStorage.room=i}catch(e){}location.href=M[i].u},760)};
 const goTo=i=>{const r=build.getBoundingClientRect();scrollTo({top:scrollY+r.top+run(r)*(i+.5+IN)/ALL,behavior:'instant'})};
 /* coming back: the camera is at the room you left, not at the front door */
 let left=null,moved=false;const back=()=>{open=null;stage.classList.remove('enter');side.classList.remove('gone');if(left!=null&&!moved){goTo(left);reelTo();place(true)}};
 const seek=()=>{try{const k=sessionStorage.room;delete sessionStorage.room;left=k==null?null:+k}catch(e){left=null}};['wheel','touchmove','keydown'].forEach(k=>addEventListener(k,()=>moved=true,{passive:true}));
 /* at once, and again when everything has loaded, unless the visitor has already moved on */
 const came=location.hash==='#building'||performance.getEntriesByType('navigation')[0]?.type==='back_forward';seek();if(!came)left=null;
 if(left!=null){setTimeout(back);addEventListener('load',()=>setTimeout(back))}addEventListener('pageshow',e=>{if(e.persisted){seek();moved=false;back()}});
 const warm=new Set;[...rooms,...names].forEach(e=>e.addEventListener('pointerenter',()=>{if(warm.has(e.href))return;warm.add(e.href);const l=document.createElement('link');l.rel='prefetch';l.href=e.href;document.head.append(l)}));
 rooms.forEach(e=>{e.onclick=v=>press(+e.dataset.i,v)});
 names.forEach((e,i)=>{e.onclick=v=>press(i,v);e.onfocus=()=>{if(open===null&&i!==lit&&e.matches(':focus-visible')){const r=build.getBoundingClientRect();scrollTo({top:scrollY+r.top+run(r)*(i+.5+IN)/ALL,behavior:'auto'})}}});
 hop.onclick=e=>{e.preventDefault();leap(()=>scrollY+world.getBoundingClientRect().top)};
 addEventListener('resize',()=>{size();place(true)});addEventListener('load',()=>{size();place(true)});
 reelTo=()=>{const h=hold.offsetHeight,r=build.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const q=-r.top;
  if(!calm){const p=smooth(cl(-q/(h*.95))),x=cl((q-run(r))/(h*TAIL)),e=x*x*(3-2*x);
   pan.style.transform=p||x?`scale(${((1+p*.9)*(1-e*.97)).toFixed(4)})`:'';pan.style.transformOrigin=phone()?'50% 46%':'63.5% 52%';pan.style.opacity=(1-cl((x-.72)/.28)).toFixed(3);side.style.opacity=x||away?((1-cl(x*2.4))*(1-cl(away*1.8))).toFixed(3):''}
  const w=q/run(r)*ALL-IN,f=lerp(w-.5,0,n-1),k=Math.floor(f),u=f-k,t=cl((u-.1)/.8),e=t*t*t*(t*(t*6-15)+10);at=k+e;dip=Math.pow(Math.sin(Math.PI*t),2);g=smooth(cl((w+.75)/.8))*(1-smooth(cl((w-n+.05)/.65)))*(1-away);
  hop.classList.toggle('on',q>-h*.2&&w<n-.4&&open===null&&!away);past=w>=n;light(calm?lerp(Math.floor(w),0,n-1):away>.2?-1:goal!=null?goal:w<-.3||past?-1:Math.min(n-1,Math.round(at)));if(open===null)place()};put(cam=aim());
 /* one small push, one room (27 Dec 2026, client). From the words before it, one scroll shows the whole building and goes into the first room. After that every small push of the wheel or trackpad is the next room, also while the last push is still fading out. A big fast scroll jumps past the whole building. Name and picture move together. Phones do the same with snap points in move.css */
 if(!calm){let run2=0,g0=0,gms=0,gk=0,free=true,way=1;const top=()=>build.getBoundingClientRect(),after=$('#world'),stops=r=>[0,...names.map((e,i)=>run(r)*(i+.5+IN)/ALL),after.getBoundingClientRect().top-r.top],snap=on=>document.documentElement.style.scrollSnapType=on?'':'none';
  const halt=()=>{if(run2)cancelAnimationFrame(run2);run2=0;goal=null;free=true;snap(true)};
  const glide=(k,S,q0)=>{halt();const h=innerHeight,y0=scrollY-q0,q1=S[k],enter=k===1&&q0<-h*.3,room=k>=1&&k<=n&&q0>=S[1]-4&&Math.abs(q1-q0)<(S[2]-S[1])*3.4,far=Math.abs(q1-q0)/(S[2]-S[1]),ms=enter?1750:k>n?1000:room?540+Math.max(0,far-1)*70:800,t0=performance.now();goal=k>=1&&k<=n&&!enter?k-1:null;free=false;g0=t0;gms=ms;gk=k;snap(false);
   /* into the building: up to the whole front, a short look, then the first room */const inn=p=>p<.5?q0*(1-smooth(p/.5)):p<.62?0:q1*smooth((p-.62)/.38);
   const go=t=>{const p=cl((t-t0)/ms),e=room?p<1?.1+.8*(1-Math.pow(1-p,1.35)):1:smooth(p);if(enter&&p>.62)goal=0;scrollTo({top:y0+(enter?inn(p):q0+(q1-q0)*e),behavior:'instant'});if(p<1)run2=requestAnimationFrame(go);else{run2=0;goal=null;free=true;snap(true);quick=t+600;reelTo()}};run2=requestAnimationFrame(go)};
  const quit=()=>open!==null||document.body.classList.contains('menu'),inside=(d,q,S,h)=>d>0?q>-h*1.02&&q<S[n+1]-4:q>4&&q<=S[n+1]+12;
  const step=d=>{const r=top(),q=-r.top,S=stops(r);if(quit()||!inside(d,q,S,innerHeight))return false;/* pushed again while a room is still arriving: count from that room */const k=!free&&gms<900?gk+d:d>0?q<S[1]-6?1:S.findIndex(s=>s>q+6):S.findLastIndex(s=>s<q-6);if(k<0||k>n+1)return false;glide(k,S,q);return true};
  /* past the building: the camera pulls back until the whole hospital is in view, then the page moves on to the globe. Going up it is the same film backwards, and it ends in front of the building. With the whole building in view, the first and the last scroll place look the same, so the page can change between them unseen */
  const past2=d=>{halt();swallow=true;own=false;pushes=[];flow=[];const r0=top(),q0=-r0.top,y0=scrollY-q0,end=run(r0),S=stops(r0),h=innerHeight,ground=q0>end,A=ground?0:q0<0?650:780,B=d>0?1050:ground?900:0,to=v=>scrollTo({top:y0+v,behavior:'instant'}),t0=performance.now(),from=away;free=false;g0=t0;gms=A+B+950;gk=d>0?n+1:0;hold=t0+A+B+250;snap(false);
   const done=()=>{run2=0;free=true;snap(true);const t1=performance.now(),fade=t=>{if(!free||!away)return void(away=0);away=1-cl((t-t1)/320);reelTo();if(away>0)requestAnimationFrame(fade);else away=0};requestAnimationFrame(fade)};
   const go=t=>{const u=t-t0;quick=t+400;if(u<A){const p=smooth(cl(u/A));if(q0<0)to(q0*(1-p));else away=Math.max(from,p)}else{away=1;const p=B?smooth(cl((u-A)/B)):1;to(d>0?(ground?q0:end)+(S[n+1]-(ground?q0:end))*p:B&&p<1?q0+(end-q0)*p:0);if(p>=1){reelTo();return done()}}reelTo();run2=requestAnimationFrame(go)};run2=requestAnimationFrame(go)};
  hop.onclick=e=>{e.preventDefault();if(open===null)past2(1)};
  /* the wheel. A push is one turn of a mouse wheel, or one stroke on a trackpad: the numbers rise, then fade. Only a new rise counts as a new push */
  let last=0,size0=0,peak=0,fell=false,swallow=false,hold=0,pushes=[],flow=[],own=false,rush=0;
  const turn=e=>{if(e.ctrlKey||e.shiftKey||quit()||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;const t=e.timeStamp,a=Math.abs(e.deltaY)*(e.deltaMode===1?33:e.deltaMode===2?innerHeight:1),d=e.deltaY>0?1:-1,gap=t-last,click=a>=60&&(a===size0||gap>140&&a%1===0),push=gap>140||d!==way||click&&a===size0||fell&&a>size0*1.5+4;
   last=t;size0=a;way=d;if(gap>140||push){peak=0;fell=false}peak=Math.max(peak,a);if(a<peak*.55)fell=true;if(push&&performance.now()>hold)swallow=false;
   const r=top(),h=innerHeight,q=-r.top,S=stops(r);if(swallow){if(e.cancelable)e.preventDefault();return}if(!inside(d,q,S,h)){pushes=[];flow=[];if(!free&&e.cancelable)e.preventDefault();return}
   if(!e.cancelable)return;const enter=d>0&&q<S[1]-6;if(!push&&free&&enter&&q<-h*.9)return;e.preventDefault();
   /* only two results (28 Dec 2026, Foyshal): a gentle swipe is the next room, anything harder leaves the building. So do two quick swipes, or three quick clicks of a mouse wheel. Only swipes that began here count. On the way in it takes more, so the building is not missed by accident */
   const going=q<-h*.05||!free&&gk===1&&gms>1000&&performance.now()-g0<gms*.55;if(push){own=true;if(going)rush=t;pushes.push([t,click])}
   if(own){flow.push([t,a]);pushes=pushes.filter(p=>t-p[0]<(click?520:650)&&p[1]===click);flow=flow.filter(p=>t-p[0]<650);const sum=m=>flow.reduce((s,p)=>s+(t-p[0]<m?p[1]:0),0);
    if(click?pushes.length>=3&&!going:going||rush&&t-rush<900?pushes.length>1&&sum(650)>1500||sum(420)>2600:sum(420)>560||pushes.length>1&&sum(650)>950){own=false;return past2(d)}}
   if(free?push||enter:push&&gms<900&&performance.now()-g0>gms*.35)step(d);if(gk>n||gk===0)swallow=!free};
  [$('.bore'),build,after].forEach(b=>b.addEventListener('wheel',turn,{passive:false}));
  /* phones: the same rule, one swipe is one room, short or long. A hard flick, or two quick ones, jumps past the building */let ty=0,tx=0,tt=0,tq=0,mine=null,moved=false,flick=0;const touched=[$('.bore'),build,after];
  touched.forEach(b=>{b.addEventListener('touchstart',e=>{const f=e.touches[0];ty=f.clientY;tx=f.clientX;tt=e.timeStamp;tq=-top().top;mine=e.touches.length>1||quit()?false:null;moved=false},{passive:true});
   b.addEventListener('touchmove',e=>{if(mine===false)return;const f=e.touches[0],m=ty-f.clientY,d=m>0?1:-1;if(mine===null){if(!m&&f.clientX===tx)return;mine=e.cancelable&&Math.abs(m)>=Math.abs(tx-f.clientX)&&(!free||inside(d,tq,stops(top()),innerHeight));if(!mine)return}if(e.cancelable)e.preventDefault();if(!moved&&Math.abs(m)>22&&(free||gms<900&&performance.now()-g0>gms*.6)){moved=true;way=d;step(d)}},{passive:false});
   b.addEventListener('touchend',e=>{if(!mine||quit())return;const m=ty-e.changedTouches[0].clientY,v=Math.abs(m)/Math.max(1,e.timeStamp-tt),d=m>0?1:-1,two=e.timeStamp-flick<420&&v>.6;if(tq<-innerHeight*.05){flick=0;return}flick=v>.6&&Math.abs(m)>60?e.timeStamp:0;if(two||v>1.8&&Math.abs(m)>innerHeight*.25){flick=0;past2(d)}},{passive:true})});
  addEventListener('keydown',e=>{const d={ArrowDown:1,PageDown:1,' ':e.shiftKey?-1:1,ArrowUp:-1,PageUp:-1}[e.key];if(!d||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,select,button,[contenteditable]'))return;if(!free||step(d))e.preventDefault()});
  /* stopped between two rooms, by the scroll bar for example: go to the nearest. Stopped at the front door on the way down: go in */
  addEventListener('scrollend',()=>{if(!free||matchMedia('(pointer:coarse)').matches)return;setTimeout(()=>{const r=top(),q=-r.top,S=stops(r),h=innerHeight;if(!free||quit()||q>S[n]+(S[2]-S[1])*.4)return;if(q<S[1]-6&&q>-h*.6&&way>0&&performance.now()-last<900)return glide(1,S,q);if(q<6)return;let k=0;S.forEach((s,i)=>{if(Math.abs(s-q)<Math.abs(S[k]-q))k=i});if(Math.abs(S[k]-q)>3)glide(k,S,q)},140)})}}
/* a jump past a long section: the page fades across instead of racing through it */
function leap(to){const go=()=>scrollTo({top:to(),behavior:'instant'});if(document.startViewTransition&&!calm)document.startViewTransition(()=>{go();return new Promise(r=>setTimeout(r,60))});else go()}
{const a=$('#skip0');if(a)a.onclick=e=>{e.preventDefault();leap(()=>scrollY+build.getBoundingClientRect().top)}}
{const a=$('#skip2'),b=$('#skipup');if(a){a.onclick=e=>{e.preventDefault();leap(()=>scrollY+$('#after').getBoundingClientRect().top-innerHeight*.25)};b.onclick=e=>{e.preventDefault();leap(()=>0)}}}

/* the globe: nothing but dots. They fly in and form the world, the camera pulls back from Singapore, routes run out as light. Drag it, or pick a region */
const world=$('#world');let sgAt=null,worldTo=()=>{};
if(world){const D=JSON.parse($('#globedata').textContent),c=$('#globe'),x=c.getContext('2d'),R=Math.PI/180,vec=(la,lo)=>[Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R),Math.cos(la*R)*Math.cos(lo*R)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],SG=vec(1.35,103.82),rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
 /* each dot: place on the sphere, distance from Singapore, picked region, two random numbers, land or sea */
 const raw=atob(D.b),P=[];for(let i=0;i<D.n;i++){const land=raw.charCodeAt(i>>3)>>(i&7)&1;if(!land&&i%9)continue;const y=1-(2*i+1)/D.n,r=Math.sqrt(1-y*y),t=i*Math.PI*(3-Math.sqrt(5)),v=[r*Math.sin(t),y,r*Math.cos(t)];P.push({x:v[0],y,z:v[2],d:Math.acos(lerp(dot(v,SG),-1,1)),on:0,a:rnd(i),b:rnd(i+.5),c:rnd(i+.25),land})}
 const regs=D.r.map(([n,cs])=>{const to=cs.map(([t,la,lo])=>{const v=vec(la,lo),w=Math.acos(dot(SG,v)),l=[];for(let i=0;i<=72;i++){const u=i/72,a=Math.sin((1-u)*w)/Math.sin(w),b=Math.sin(u*w)/Math.sin(w),h=1+(.05+w*.075)*Math.sin(Math.PI*u);l.push([0,1,2].map(k=>(SG[k]*a+v[k]*b)*h))}return{t,v,l,km:Math.round(w*637.1)*10}});
  const m=[0,1,2].map(k=>SG[k]*1.05+to.reduce((s,q)=>s+q.v[k],0)/to.length),q=Math.hypot(...m);const far={'North America':[-128,52],'South America':[-66,-10]}[n];return{n,to,lo:far?far[0]:Math.atan2(m[0],m[2])/R,la:far?far[1]:lerp(Math.asin(m[1]/q)/R,-26,30)}});
 const bs=[...world.querySelectorAll('.regions button')],ask=$('#wask');/* a phone that cannot keep up gets fewer dots, step by step */let keep=1,gap=16;let W=0,lo=104,la=4,tl=104,tla=4,on=-1,t0=0,seen=false,auto=!calm,next=0,drag=null,raf=0,prev=0,born=0,Z=1,mx=0,my=0;
 const size=()=>{const d=Math.min(devicePixelRatio||1,phone()?1.6:2);W=c.clientWidth;c.width=c.height=W*d;x.setTransform(d,0,0,d,0,0);if(calm)draw(9e9)};
 const pick=(i,go)=>{on=i;t0=performance.now();const r=regs[i];tl=lo+((r.lo-lo)%360+540)%360-180;tla=r.la;bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));P.forEach(p=>{p.on=p.land&&r.to.some(q=>q.v[0]*p.x+q.v[1]*p.y+q.v[2]*p.z>.972)?1:0});ask.textContent='Get a quote for '+(r.n==='Middle East'?'the ':'')+r.n;ask.href=wa('Hello Straits Medtech, I would like a quotation with delivery to '+(r.n==='Middle East'?'the ':'')+r.n+'. My country is ');if(calm){lo=tl;la=tla;draw(9e9)}};
 bs.forEach((b,i)=>b.onclick=()=>{auto=false;pick(i)});
 /* scrolling in pulls the camera back from Singapore */
 worldTo=()=>{const r=world.getBoundingClientRect(),h=innerHeight;Z=calm?1:1+2.6*(1-smooth(cl((h*.95-r.top)/(h*.95-bar.offsetHeight))))};
 const INK=['#1b2f5b','#28447f','#6f8abf','#7d9acb'],pile=Array.from({length:48},()=>[]);const put=(X,Y,s,col,al)=>{pile[INK.indexOf(col)*12+Math.min(11,al*10|0)].push(X,Y,s)},flush=()=>{for(let k=0;k<48;k++){const l=pile[k];if(!l.length)continue;x.fillStyle=INK[k/12|0];x.globalAlpha=Math.min(1,(k%12+.5)/10);for(let i=0;i<l.length;i+=3){const s=l[i+2];x.fillRect(l[i]-s/2,l[i+1]-s/2,s,s)}l.length=0}x.globalAlpha=1};
 function draw(T){const S=W/2,r=W*.375*Z,a=lo*R,b=la*R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),k=W/760,sec=T/1000,A=calm?99:(T-born)/1000,f=v=>{const X=v[0]*ca-v[2]*sa,Q=v[0]*sa+v[2]*ca;return[S+X*r,S-(v[1]*cb-Q*sb)*r,v[1]*sb+Q*cb]};
  x.clearRect(0,0,W,W);const edge=(X,Y)=>Z<1.02?1:cl((W*.5-Math.hypot(X-S,Y-S))/(W*.1)),zs=Math.sqrt(Z);
  const wave=calm?9:(sec%5.5)/5.5*3.8,scan=calm?9:1.15-((T-t0)/1500)*2.3;
  for(let i=0;i<P.length;i++){const p=P[i];if(p.c>keep)continue;let e=A>3?1:cl((A-p.a*.9)/1.5);if(!e)continue;e=1-Math.pow(1-e,3);const X=p.x*ca-p.z*sa,Q=p.x*sa+p.z*ca,z=p.y*sb+Q*cb,y=p.y*cb-Q*sb;
   if(z<0&&(p.b>.42||!p.land))continue;const g=wave-p.d,w=p.land&&g>0&&g<.42?(1-g/.42)*(1-wave/3.8):0,sc=p.land&&Math.abs(y-scan)<.05?1:0,m=(1+(1-e)*(.35+p.b*1.1)+w*.045)*r,px=S+X*m,py=S-y*m;if(px<0||py<0||px>W||py>W)continue;const v=edge(px,py)*e;if(v<.05)continue;
   if(z<0)put(px,py,1.3*k*zs+.4,'#7d9acb',.26*v);
   else if(!p.land)put(px,py,1.2*k*zs+.4,'#7d9acb',(.2+(1-z)*.45)*v);
   else put(px,py,Math.max(1.3,(1.5+z*1.1)*k)*zs+w*2*k+(p.on?.8*k:0)+sc*1.1,p.on||sc?'#1b2f5b':w>.1?'#28447f':'#6f8abf',(p.on||w>.1||sc?.95:.34+z*.6)*v)}
  /* rings of dots around it, like an instrument */
  const born2=smooth(cl((A-.9)/1.4)),spin=calm?.6:sec;if(born2){const rr=W*.375*Z;
   for(const[n,q,tilt,roll,sp]of[[150,1.13,.32,-.42,.16],[110,1.2,.2,.5,-.11]]){const cr=Math.cos(roll),sr=Math.sin(roll);for(let i=0;i<n*born2;i++){const g=i/n*6.2832+spin*sp,u=Math.cos(g)*q*rr,v=Math.sin(g)*q*tilt*rr,bk=Math.sin(g)<0,X=S+u*cr-v*sr,Y=S+u*sr+v*cr;if(bk&&Math.hypot(X-S,Y-S)<rr)continue;const hd=i%n<9?1-(i%n)/9:0;put(X,Y,(1.3+hd*2.6)*k+.4,hd>.3?'#1b2f5b':'#7d9acb',(bk?.25:.55+hd*.4)*edge(X,Y))}}
   for(let i=0;i<180*born2;i++){const g=i/180*6.2832-1.57,L=i%15?1:3,arc=((g+1.57+spin*.22)%2.0944+2.0944)%2.0944<.34;for(let j=0;j<L;j++){const q=(1.255+j*.017)*rr;const X=S+Math.cos(g)*q,Y=S+Math.sin(g)*q;put(X,Y,arc?2.3*k+.4:1.2*k+.3,arc?'#1b2f5b':'#7d9acb',(arc?.85:.5)*edge(X,Y))}}}
  const vis=p=>p[2]>0||Math.hypot(p[0]-S,p[1]-S)>r;
  regs.forEach((g,i)=>{if(i===on||A<1.6)return;g.to.forEach((q,j)=>{for(let m=2;m<72;m+=4){const p=f(q.l[(m+(calm?0:sec*5+j))%72|0]);if(vis(p))put(p[0],p[1],1.3*k+.4,'#7d9acb',.42*edge(p[0],p[1]))}})});
  const g=regs[on],show=[];if(g&&A>1){const e=calm?1:cl((T-t0-450)/1500),u=1-Math.pow(1-e,3);g.to.forEach((q,i)=>{const hd=calm?-9:((T-t0)/2100+i*.31)%1*90;for(let m=0;m<=72*u;m++){const p=f(q.l[m]);if(!vis(p))continue;const near=hd-m,w=near>=0&&near<16?1-near/16:0;put(p[0],p[1],(1.7+w*3.4)*k+.6,w>.2?'#1b2f5b':'#28447f',.6+w*.35)}
    const p=f(q.v);if(u>.86&&p[2]>-.05)show.push([p,q,cl((u-.86)/.14)])})}
  flush();
  const boxes=[],tag=(p,t,s,strong,left)=>{x.font=`500 ${phone()?12:14}px Figtree,sans-serif`;const w1=x.measureText(t).width,w=w1+(s?x.measureText(s).width+10:0)+18,h=phone()?24:28,e=Math.max(2,(W-innerWidth)/2+10);let X=lerp(left?p[0]-16-w:p[0]+16,e,W-w-e),Y=p[1]-h-10;while(boxes.some(o=>X<o[0]+o[2]+4&&X+w+4>o[0]&&Y<o[1]+h+4&&Y+h+4>o[1]))Y+=6;boxes.push([X,Y,w]);
   x.strokeStyle='#1b2f5b';x.lineWidth=1;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(left?X+w:X,Y+h/2);x.stroke();x.fillStyle=strong?'#1b2f5b':'rgba(255,255,255,.86)';x.fillRect(X,Y,w,h);
   if(!strong){const q=6;x.beginPath();[[X,Y,1,1],[X+w,Y,-1,1],[X,Y+h,1,-1],[X+w,Y+h,-1,-1]].forEach(([a,b,c,d])=>{x.moveTo(a+c*q,b);x.lineTo(a,b);x.lineTo(a,b+d*q)});x.stroke()}
   x.fillStyle=strong?'#fff':'#14213f';x.textBaseline='middle';x.fillText(t,X+9,Y+h/2+1);if(s){x.fillStyle='#4c5871';x.fillText(s,X+19+w1,Y+h/2+1)}};
  const sg=f(SG);sgAt=sg[2]>0?sg:null;if(sg[2]>0){x.strokeStyle='#1b2f5b';[0,.5].forEach(o=>{const u=calm?.3:(T/2600+o)%1;x.globalAlpha=(1-u)*.7;x.lineWidth=1;x.beginPath();x.arc(sg[0],sg[1],4+u*34*k,0,7);x.stroke()});x.globalAlpha=1}
  /* a target closes in on each city, and the distance counts up */
  show.forEach(([p,q,u])=>{const s=7+(1-u)*22,t=calm?0:sec*.7+(1-u)*2;x.save();x.translate(p[0],p[1]);x.rotate(t);x.globalAlpha=u;x.strokeStyle='#1b2f5b';x.lineWidth=1.5;for(let i=0;i<4;i++){x.beginPath();x.arc(0,0,s,i*1.5708+.3,i*1.5708+1.2);x.stroke()}x.fillStyle='#1b2f5b';x.beginPath();x.arc(0,0,2.6,0,7);x.fill();x.restore()});x.globalAlpha=1;
  if(sg[2]>-.05&&Z<1.6){x.fillStyle='#1b2f5b';x.beginPath();x.arc(sg[0],sg[1],5.500,0,7);x.fill();tag(sg,'Singapore','',true)}
  /* a label goes to the left when another city sits just right of its own */
  show.forEach(([p,q,u])=>{if(u>.3)tag(p,q.t,(Math.round(q.km*u/10)*10).toLocaleString('en')+' km',false,show.some(([o])=>o[0]>p[0]&&o[0]-p[0]<150&&Math.abs(o[1]-p[1])<60))})}
 function loop(T){raf=0;if(!seen)return;const d=Math.min(50,T-prev);gap+=((T-prev<200?T-prev:gap)-gap)*.12;prev=T;if(gap>42&&keep>.72&&phone()){keep-=.07;gap=24}if(!drag){const e=1-Math.exp(-d/480);lo+=(tl+mx*7-lo)*e;la+=(tla+my*5-la)*e}if(auto&&T>next&&T-born>1700){next=T+5600;pick((on+1)%regs.length)}draw(T);raf=requestAnimationFrame(loop)}
 c.onpointerdown=e=>{if(calm)return;drag=[e.clientX,e.clientY,lo,la];auto=false;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(drag){lo=tl=drag[2]-(e.clientX-drag[0])*.28;la=tla=lerp(drag[3]+(e.clientY-drag[1])*.28,-60,60)}};c.onpointerup=c.onpointercancel=()=>{drag=null};
 world.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}});
 size();addEventListener('resize',size);if(calm)pick(0);if(document.fonts)document.fonts.ready.then(()=>calm&&draw(9e9));
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!raf&&!calm){prev=performance.now();if(!born)born=prev;raf=requestAnimationFrame(loop)}},{threshold:.02}).observe(c)}

/* scroll */
const wideTop=$('.wide-media'),steps=$('.steps ol'),fill=$('#fill'),fab=$('#fab'),end=$('.end')||$('#quiz')||$('footer'),lens=$('#lens'),soft=$$('.split-pic img');let last=scrollY,words=[];
/* How an order works: the line draws itself once it is in view */
if(steps&&!calm){steps.classList.add('wait');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();steps.classList.remove('wait')}},{rootMargin:'0px 0px -22% 0px'}).observe(steps)}
if(fill){fill.innerHTML=fill.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');words=[...fill.children]}
let tick=false;
/* the round buttons on the right: WhatsApp, back to the top, sound. On the globe page the sound button is the one beside the globe */
const toup=$('#toup'),snd=$('#sound'),snd2=$('.world .sound');toup.onclick=()=>{if(scrollY>innerHeight*3||calm)leap(()=>0);else scrollTo({top:0,behavior:'smooth'})};
function dock(y,h){const down=bar.classList.contains('up'),low=$('footer').getBoundingClientRect().top<h*.6;toup.classList.toggle('on',y>h*.9&&(!phone()||!down||low));if(snd){snd.classList.toggle('high',down);const r=snd2.getBoundingClientRect();snd.classList.toggle('on',!(r.top>40&&r.bottom<h-10));snd.classList.toggle('lift',y>h*.9)}}
function frame(){tick=false;const y=scrollY,h=innerHeight;
 tell(h);tint();
 if(wideTop&&!calm&&y<h)wideTop.style.transform=`translateY(${(y*.22).toFixed(1)}px) scale(${(1+y/h*.06).toFixed(3)})`;
 if(!calm)soft.forEach(i=>{const r=i.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<h)i.style.transform=`translateY(${-10.7*lerp((h-r.top)/(h+r.height),0,1)}%) scale(1.02)`});
 reelTo();worldTo();
 if(fill){const f=fill.getBoundingClientRect(),p=(h*.86-f.top)/(f.height+h*.3);words.forEach((w,i)=>w.classList.toggle('lit',i/words.length<p))}
 if(y<40)bar.classList.remove('up');if(Math.abs(y-last)>6){bar.classList.toggle('up',y>last&&y>90&&!document.body.classList.contains('menu'));last=y}
 dock(y,h);
 const bd=build&&build.getBoundingClientRect();/* no WhatsApp button while the building is on screen */fab.classList.toggle('hide',y<h*.5||open!==null||bd&&bd.top<h*.6&&bd.bottom>h*.6||end.getBoundingClientRect().top<h)}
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
function put(o,n){const f=list.find(b=>b.n===o.n&&b.s===o.s);f?f.q=Math.min(999,f.q+n):list.push({...o,q:n});drawList();bag.showModal()}
function drawList(){try{localStorage.setItem('list',JSON.stringify(list))}catch(e){}
 const n=list.length,box=$('#baglist');$('#bagn').textContent=n;const bb=$('#bagbtn');bb.classList.toggle('has',n>0);$('#bagbtn').setAttribute('aria-label',`Your list, ${n} ${n===1?'item':'items'}`);box.textContent='';
 if(!n){const p=document.createElement('p');p.className='empty';p.textContent='Nothing here yet. Add products and send them to us in one message';box.append(p)}
 list.forEach((b,i)=>{const d=document.createElement('div');d.className='line';d.innerHTML=`<img src="${ROOT}img/${b.i}.webp" alt=""><div><span></span><small></small><button class="rm" data-rm="${i}">Remove</button></div><span class="qty"><button data-l="${i}" data-d="-1" aria-label="One less">&minus;</button><output>${+b.q}</output><button data-l="${i}" data-d="1" aria-label="One more">+</button></span>`;d.querySelector('div span').textContent=b.n;d.querySelector('small').textContent=(b.p?money(b.p):'Price on request')+(b.s?', size '+b.s:'');box.append(d)});
 const sum=list.reduce((a,b)=>a+b.p*b.q,0),some=list.some(b=>!b.p);$('#bagsum').innerHTML=sum?`<span>Total${some?' so far':''}</span><span>${money(sum)}</span>`:'';$('.bag-end').hidden=!n;
 const t='Hello Straits Medtech, please quote for:\n'+list.map(b=>`${b.q} x ${b.n}${b.s?', size '+b.s:''}`).join('\n')+(sum?`\nTotal${some?' so far':''}: ${money(sum)}`:'');$('#bagsend').href=wa(t);$('#bagmail').href=mail('Quotation request',t)}
$('#bagbtn').onclick=()=>{load();drawList();bag.showModal()};$('#bagx').onclick=()=>bag.close();
bag.onclick=e=>{if(e.target===bag)return bag.close();const t=e.target.closest('button');if(!t)return;if(t.dataset.rm){list.splice(+t.dataset.rm,1);drawList()}else if(t.dataset.l){const b=list[+t.dataset.l];b.q=Math.max(1,Math.min(999,b.q+ +t.dataset.d));drawList()}};
drawList();addEventListener('pageshow',e=>{if(e.persisted){load();drawList()}});

/* three questions about the buyer: writes the message for them */
const qz=$('#qz');
if(qz){const steps=[...qz.querySelectorAll('fieldset')],next=$('#qznext'),back=$('#qzback'),msg=$('#qzmsg'),and=l=>l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0];let at=0;
 const vals=k=>[...qz.querySelectorAll(`[name=${k}]:checked`)].map(i=>i.value).filter(Boolean);
 /* each answer is confirmed: the button wakes up only once something is chosen */
 const ready=()=>{next.disabled=at<3&&!steps[at].querySelector('input:checked')};
 const links=()=>{$('#qzwa').href=wa(msg.value)};
 const go=(i,move=true)=>{at=i;steps.forEach((s,j)=>s.hidden=j!==i);[...$('#dots').children].forEach((d,j)=>d.classList.toggle('on',j<=i));const last=i===3;next.hidden=last;ready();$('#qzwa').hidden=$('#qzform').hidden=!last;back.hidden=!i;
  if(last){const w=vals('who')[0],n=vals('need'),c=vals('care')[0];msg.value='Hello Straits Medtech, '+(w?(w==='home use'?'I am buying for home use':`I am buying for ${w}`):'I have an enquiry')+'.'+(n.length?` I would like a quotation for ${and(n)}.`:' I would like to know more about what you supply.')+(c?` Please tell me about ${c} first.`:'');links();
   const idx=$$('#reel a'),hit=[...qz.querySelectorAll('[name=need]:checked')].map(i=>i.nextElementSibling.textContent).map(t=>idx.find(a=>a.querySelector('b').textContent===t)).filter(Boolean).slice(0,4);$('#qzlook').innerHTML=hit.length?'<span>While you are here</span>'+hit.map(a=>`<a class="txt" href="${a.getAttribute('href')}">${a.querySelector('b').innerHTML}</a>`).join(''):''}
  if(move){const f=last?msg:steps[i].querySelector('input');f.focus({preventScroll:true});const t=qz.getBoundingClientRect().top;if(t<bar.offsetHeight)scrollBy({top:t-bar.offsetHeight-90,behavior:calm?'auto':'smooth'})}};
 next.onclick=()=>go(at+1);back.onclick=()=>go(at-1);msg.oninput=links;qz.onsubmit=e=>{e.preventDefault();if(at<3&&!next.disabled)go(at+1)};qz.addEventListener('change',ready);addEventListener('pageshow',ready);ready();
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
   done.textContent='Thank you. Your enquiry is with us, and a confirmation is on its way to your email';done.hidden=false;form.reset();b.textContent='Sent'}
  catch(x){b.disabled=false;b.textContent='Send enquiry';err.textContent='That did not go through. Please try again, or send it on WhatsApp'}}}

/* guides */
const gm=$('#gmore');if(gm)gm.onclick=()=>{const l=$$('[data-more]');l.forEach(x=>x.hidden=false);gm.remove();l[0].focus()};
const fun=$('#fun');if(fun){const f=[...fun.querySelectorAll('div')];let i=0;$('#funnext').onclick=()=>{f[i].hidden=true;i=(i+1)%f.length;f[i].hidden=false}}

/* music on Home: the first piece from the hero to the end of the building, then it fades and the second one rises with the globe and plays to the bottom. Soft on purpose (LOUD). It tries to start by itself; most browsers hold sound back until the first click, tap or key, so then it starts there. The button turns it off and that is remembered */
{const b=$('#sound'),bs=$$('.sound'),home=$('#home');if(b&&home&&world){let ac=null,want=true,now='';const g={},LOUD={hero:.13,world:.12};try{want=localStorage.sound!=='0'}catch(e){}
 const where=()=>world.getBoundingClientRect().top<innerHeight*.7?'world':'hero';
 const load=k=>{if(g[k])return;const v=ac.createGain();v.gain.value=0;v.connect(ac.destination);g[k]=v;fetch(ROOT+(k==='hero'?'img/music-hero.m4a':'img/music-world.m4a')).then(r=>r.arrayBuffer()).then(d=>ac.decodeAudioData(d)).then(d=>{const s=ac.createBufferSource(),L=+b.dataset[k];s.buffer=d;s.loop=true;s.loopStart=.1;s.loopEnd=.1+L;s.connect(v);v.src=s;mix()}).catch(()=>{delete g[k]})};
 const mix=()=>{now=where();const live=ac&&ac.state==='running'&&want&&!document.hidden;bs.forEach(e=>{e.classList.toggle('play',!!live);e.setAttribute('aria-pressed',!!live)});if(!ac)return;load('hero');if(live)load(now);if(live&&scrollY>innerHeight)load('world');
  for(const k in g){const v=g[k],to=live&&k===now?LOUD[k]:0;if(to&&v.src&&!v.went){v.went=1;v.src.start(0,.2)}if(v.to!==to){v.to=to;v.gain.cancelScheduledValues(ac.currentTime);v.gain.setTargetAtTime(to,ac.currentTime+(to&&Object.keys(g).some(o=>o!==k&&g[o].gain.value>.02)?1:0),to?.9:live?.7:.25)}}};
 const wake=()=>{if(!want)return;if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A;ac.onstatechange=mix}ac.resume().then(()=>{if(ac.state==='running')KEYS.forEach(k=>removeEventListener(k,first,true));mix()}).catch(()=>{})},KEYS=['pointerup','touchend','click','keydown'],first=e=>{if(!e.target.closest||!e.target.closest('.sound'))wake()};KEYS.forEach(k=>addEventListener(k,first,true));if(want)wake();
 bs.forEach(e=>e.onclick=()=>{const playing=ac&&ac.state==='running'&&want;want=!playing;try{localStorage.sound=want?'1':'0'}catch(e){}if(want)wake();mix()});
 document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():want&&ac.resume();mix()});addEventListener('scroll',()=>{if(where()!==now)mix()},{passive:true});mix()}}
/* the film at the top. It is shown only once it is really playing. If a browser holds it back, it is tried again at the first touch or scroll, and until then its first frame is shown */
const film=$('#film');if(film&&!calm&&!(phone()&&film.parentNode.querySelector('picture'))){let seen=true;film.muted=true;film.src=phone()&&film.dataset.small||film.dataset.src;
 const go=()=>{const on=seen&&!document.hidden;if(on&&film.paused)film.play().catch(()=>{});else if(!on&&!film.paused)film.pause()};
 film.addEventListener('playing',()=>{film.classList.add('on')});film.addEventListener('canplay',go);film.load();go();
 ['touchstart','touchend','pointerdown','keydown','scroll'].forEach(k=>addEventListener(k,go,{passive:true}));document.addEventListener('visibilitychange',go);new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(film);
}

/* the picture you click grows into the top of the next page */
var named=[];const plain=()=>{while(named.length)named.pop().style.viewTransitionName=''};
addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.ctrlKey||e.metaKey||a.target)return;plain();const i=a.closest('.hx-ring')||a.closest('.guide-items')?a.querySelector('img'):null;if(i&&/products\/[\w-]+\/$/.test(a.pathname)){i.style.viewTransitionName='pic';named.push(i);try{sessionStorage.pic=1}catch(e){}}});
addEventListener('pageshow',e=>{if(e.persisted)plain()});

{const o=new IntersectionObserver(e=>e.forEach(v=>{if(v.isIntersecting){v.target.querySelector('.wipe').classList.add('in');o.unobserve(v.target)}}),{threshold:.02});$$('.wipe').forEach(e=>o.observe(e.parentNode))}

/* suggested products: moves on by itself, one at a time, until someone touches it. Arrows, swipe and keys work too */
{const box=$('#also');if(box){const ul=box.querySelector('ul'),w=()=>ul.children[1].offsetLeft-ul.children[0].offsetLeft;let own=false,over=false,seen=false;
 const end=()=>ul.scrollLeft>ul.scrollWidth-ul.clientWidth-8,mv=n=>{const x=n>0&&end()?0:n<0&&ul.scrollLeft<8?ul.scrollWidth:ul.scrollLeft+n*w();ul.scrollTo({left:x,behavior:calm?'instant':'smooth'})};
 box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{own=true;mv(+b.dataset.go*(innerWidth>900?3:2))});['pointerdown','wheel','keydown'].forEach(t=>ul.addEventListener(t,e=>{if(t!=='wheel'||Math.abs(e.deltaX)>Math.abs(e.deltaY))own=true},{passive:true}));
 box.onpointerenter=()=>over=true;box.onpointerleave=()=>over=false;new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.4}).observe(box);
 if(!calm)setInterval(()=>{if(seen&&!own&&!over&&!document.hidden&&!box.contains(document.activeElement))mv(1)},3600)}}


/* ---------- 25 Dec 2026: the dots, the guide and the light. One set of dots runs through every page: each page turns the last page's figure into its own ---------- */
const fine=matchMedia('(pointer:fine)').matches,mem=(k,v)=>{try{if(v===undefined)return sessionStorage[k];sessionStorage[k]=v}catch(e){}};
const figs=[];let lastFig=mem('dots');
$$('.fig').forEach(el=>{const F=JSON.parse(el.querySelector('script').textContent),ids=Object.keys(F),c=el.querySelector('canvas'),x=c.getContext('2d'),over=el.classList.contains('over'),pin=el.dataset.at&&el.dataset.at.split(',').map(Number),hold=el.classList.contains('hold')||pin||over||ids.length<2;
 const read=s=>{const b=atob(s),n=b.length/3,o=new Float32Array(n*3);for(let i=0;i<n;i++){o[i*3]=b.charCodeAt(i*3)/255-.5;o[i*3+1]=b.charCodeAt(i*3+1)/255-.5;o[i*3+2]=b.charCodeAt(i*3+2)/255}return o};
 const T={};ids.forEach(i=>T[i]=read(F[i].d));const N=T[ids[0]].length/3,rn=i=>{const v=Math.sin(i*78.233+3.1)*43758.5453;return v-Math.floor(v)},dust=new Float32Array(N*3);for(let i=0;i<N;i++){const a=rn(i)*6.28,r=.35+rn(i+.3)*.75;dust[i*3]=Math.cos(a)*r;dust[i*3+1]=Math.sin(a)*r*.8;dust[i*3+2]=.3}
 let at=0,from=dust,to=T[ids[0]],t0=0,seen=false,raf=0,W=0,H=0,mx=0,my=0,tx=0,ty=0,poke=0,born=false,turn=0;const now=new Float32Array(N*3);
 const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);if(calm)draw(9e9)};
 const go=(id,t)=>{from=now.slice();to=T[id];t0=t||performance.now();at=ids.indexOf(id);lastFig=F[id].d;turn=t0+5200};
 el.show=id=>{if(T[id]&&T[id]!==to)go(id);el.held=true};
 function draw(t){x.clearRect(0,0,W,H);const p=(t-t0)/1000,box=F[ids[at]].b,S=over?Math.min(W,H)*box[2]:pin?Math.min(W*.9,H*1.22):Math.min(W*.9,H*.78),cx=over?W/2+(box[0]-.5)*Math.min(W,H):W/2,cy=over?H/2+(box[1]-.5)*Math.min(W,H):H*.46;
  tx+=(mx-tx)*.06;ty+=(my-ty)*.06;const a=over||calm?0:Math.sin(t/2600)*.2+tx*.9,b=over?0:ty*.25,ca=Math.cos(a),sa=Math.sin(a),scan=((t/1000)%6)/6*1.8-.9,A=[[],[],[]];
  for(let i=0;i<N;i++){const j=i*3,q=cl((p-i/N*.55-rn(i+.7)*.15)/1.15),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2,k=Math.sin(Math.PI*e)*.16*(rn(i+.1)-.3);
   const X=now[j]=from[j]+(to[j]-from[j])*e+k,Y=now[j+1]=from[j+1]+(to[j+1]-from[j+1])*e-k*.7,s=now[j+2]=from[j+2]+(to[j+2]-from[j+2])*e;
   const z=(.5-s)*.34*(over?0:1),sc=!over&&!calm&&Math.abs(Y-scan)<.022?1:0,pk=poke?Math.sin(Math.PI*cl((t-poke)/1100))*(.12+rn(i)*.28):0,m=1+pk;
   const px=cx+(X*m*ca+z*sa)*S,py=cy+(Y*m+z*b)*S,r=(.95+s*1.15)*Math.max(.85,Math.min(1.5,S/330))+sc*.9;A[s>.42||sc?0:s>.2?1:2].push(px,py,r)}
  ['#1b2f5b','#4a69a8','#7d9acb'].forEach((col,n)=>{x.fillStyle=col;x.globalAlpha=n?.9:1;x.beginPath();const l=A[n];for(let i=0;i<l.length;i+=3){x.moveTo(l[i]+l[i+2],l[i+1]);x.arc(l[i],l[i+1],l[i+2],0,6.283)}x.fill()});x.globalAlpha=1;
  /* the plate it stands on: the same ring of dots that goes round the globe */
  if(!over){const g=cl(p/1.2),R=S*.56,y0=cy+S*(pin?.37:.5)+H*.035;x.fillStyle='#4a69a8';for(let k=0;k<2;k++)for(let i=0;i<72*g;i++){const u=i/72*6.283+(k?-1:1)*t/5200,h=i<8?1-i/8:0,X=cx+Math.cos(u)*R*(1-k*.14),Y=y0+Math.sin(u)*R*.12*(1-k*.14);x.globalAlpha=(Math.sin(u)<0?.28:.6)+h*.4;x.fillRect(X-.8-h,Y-.8-h,1.6+h*2,1.6+h*2)}x.globalAlpha=1}
  if(pin&&p>1.4){const X=cx+(pin[0]-box[0])/box[2]*S*ca,Y=cy+(pin[1]-box[1])/box[2]*S;x.strokeStyle=x.fillStyle='#1b2f5b';for(let o=0;o<2;o++){const u=calm?.4:(t/2400+o*.5)%1;x.globalAlpha=1-u;x.beginPath();x.arc(X,Y,5+u*34,0,6.283);x.stroke()}x.globalAlpha=1;x.fillStyle='#fff';x.beginPath();x.arc(X,Y,8,0,6.283);x.fill();x.fillStyle='#1b2f5b';x.beginPath();x.arc(X,Y,5,0,6.283);x.fill();
   const w=(x.font=`400 ${W<420?13:15}px Figtree,sans-serif`,x.measureText('1 MacTaggart Road').width)+20,L=lerp(X-w/2,4,W-w-4);x.fillStyle='#1b2f5b';x.fillRect(L,Y-48,w,30);x.fillRect(X-.5,Y-18,1,10);x.fillStyle='#fff';x.textBaseline='middle';x.fillText('1 MacTaggart Road',L+10,Y-32)}
  if(poke&&t-poke>1100)poke=0}
 function loop(t){raf=0;if(!seen)return;draw(t);if(!hold&&!el.held&&t>turn)go(ids[(at+1)%ids.length],t);if(over&&t-t0>3200)return;raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);if(calm){t0=-9e9;draw(9e9);return}
 if(!over){addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}},{passive:true});c.addEventListener('click',()=>{if(ids.length>1&&!el.classList.contains('hold')&&!el.held)turn=0;else poke=performance.now()})}
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!raf){if(!born){born=true;const s=figs.first?null:mem('dots');figs.first=1;if(s&&s!==F[ids[0]].d&&s.length===F[ids[0]].d.length){from=read(s)}t0=performance.now()+(over?0:150);turn=t0+5200;lastFig=F[ids[0]].d}raf=requestAnimationFrame(loop)}},{threshold:.1}).observe(c)});
/* things arrive as you reach them, each kind of page in its own way (data-mv, see move.css) */
if(!calm){const o=new IntersectionObserver(es=>{let k=0;es.filter(e=>e.isIntersecting).forEach(e=>{const t=e.target;o.unobserve(t);t.style.animationDelay=Math.min(k++,7)*90+'ms';t.classList.add('in');t.addEventListener('animationend',()=>{t.classList.remove('pop','in');t.style.animationDelay=''},{once:true})})},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
 $$('.item,.range,.faq details,.q-topics a,.split dl div,.facts>div,.steps li,.ways>*,.contact .field,.prose>*,.tell li,.regions button,.st,.quiz-side p').forEach(e=>{e.classList.add('pop');o.observe(e)})}

/* scroll: the quiz opens like a door, article pictures open to full width, photos drift, the numbers in the wall of cards slide */
const door=$('.quiz'),wideRead=$('.read-pic'),cards=$('.start-in'),tiles=[];
function flow(){if(calm)return;const h=innerHeight;
 [door,wideRead].forEach(e=>{if(!e)return;const r=e.getBoundingClientRect();if(r.top>h||r.bottom<0)return;const k=1-smooth(cl((h-r.top)/(h*.75)));e.style.clipPath=k?`inset(${(k*5).toFixed(2)}% ${(k*7).toFixed(2)}% 0)`:''});
 if(cards&&phone())cards.querySelectorAll('img').forEach(i=>{const r=i.closest('.st').getBoundingClientRect();i.style.translate=((r.left-20)*-.12).toFixed(1)+'px 0'});
 if(phone())tiles.forEach(a=>{const r=a.getBoundingClientRect();if(r.bottom>0&&r.top<h)a.querySelector('img').style.translate=`0 ${((r.top/h-.4)*-34).toFixed(1)}px`})}
addEventListener('scroll',()=>requestAnimationFrame(flow),{passive:true});if(cards)cards.addEventListener('scroll',flow,{passive:true});flow();

/* the light behind the pages: four soft colours that drift and lean towards the mouse. The part that slides over a film carries its own copy */
const sky=$('#aura');if(sky){$$('.melt+*').forEach(e=>e.prepend(sky.cloneNode(true)));const L=[0,1,2,3].map(i=>$$(`.aura i:nth-child(${i+1})`));let ax=0,ay=0,gx=0,gy=0,sy=scrollY,pt=0;
 if(!calm){addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){gx=e.clientX/innerWidth-.5;gy=e.clientY/innerHeight-.5}},{passive:true});
  const run=t=>{requestAnimationFrame(run);if(document.hidden||t-pt<(fine?15:30))return;pt=t;ax+=(gx-ax)*.05;ay+=(gy-ay)*.05;sy+=(scrollY-sy)*.06;const w=innerWidth,h=innerHeight,s=t/1000,d=sy/h;
   [[.62,.5,.21,0],[-.5,.42,.17,2],[.38,-.55,.13,4],[-.34,-.4,.24,1]].forEach(([kx,ky,sp,ph],i)=>{const X=ax*w*kx+Math.sin(s*sp+ph+d*.9)*w*.11,Y=ay*h*ky+Math.cos(s*sp*1.2+ph+d*.7)*h*.13;L[i].forEach(e=>e.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0)`)})};requestAnimationFrame(run)}}

/* the guide: a soft bead of light, almost not there, that drifts ahead of you to the next thing worth looking at. It waits by the title, walks through the rooms, lands on Singapore, and ends at the button */
const gd=$('#guide');if(gd&&!calm){const ds=[...gd.children],n=ds.length,pos=ds.map(()=>[-40,innerHeight*.5]);let raf=0,pt=0,big=1,aim=null,held=null,since=0,vx=0,vy=0;
 try{const s=JSON.parse(mem('guide')||'0');if(s)pos.forEach(p=>{p[0]=s[0]*innerWidth;p[1]=s[1]*innerHeight})}catch(e){}
 const stops=$$('main h1,main h2:not(.sm),.quiz fieldset,.end .btn'),wd=$('#world');
 const goal=()=>{const h=innerHeight,w=innerWidth,b=document.body.classList;if(b.contains('menu')||bag.open)return null;const m=phone()?11:20;
  if(build){const r=build.getBoundingClientRect();if(r.top<h*.35&&r.bottom>h*1.02){const q=roomAt();if(q)return[q.left-m*.7,q.top+q.height/2,1]}
   if(wd){const v=wd.getBoundingClientRect(),c=$('#globe').getBoundingClientRect();if(sgAt&&v.top<h*.98&&v.bottom>h*.45&&c.top+sgAt[1]>0)return[c.left+sgAt[0],c.top+sgAt[1],1.1]}}
  const hx=$('#spiral');if(hx&&!phone()){const r=hx.getBoundingClientRect();if(r.top<h*.3&&r.bottom>h*.7){const e=hx.querySelector('.hx-l .on');if(e){const q=e.getBoundingClientRect();return[q.left-16,q.top+q.height/2,1]}}}
  let s=null;for(const e of stops){if(e.hidden)continue;const r=e.getBoundingClientRect();if(!r.width)continue;if(r.top<h*.7)s=[e,r]}
  if(!s)return[phone()?9:w*.02,h*.5,.8];const[e,r]=s,lh=e.tagName==='H1'||e.tagName==='H2'?Math.min(r.height,parseFloat(getComputedStyle(e).fontSize)*1.1):e.tagName==='FIELDSET'?34:r.height;
  if(r.top+lh/2<(phone()?70:96))return[phone()?8:Math.min(w*.022,r.left-14),h*.46,.8];return[Math.max(8,r.left-m),r.top+lh/2,1]};
 const run=t=>{raf=0;const d=Math.min(48,t-(pt||t-16));pt=t;let g=goal();/* wait a moment before leaving for a new place, so it never darts about */if(g){if(!aim||Math.hypot(g[0]-aim[0],g[1]-aim[1])>70){if(!held||Math.hypot(g[0]-held[0],g[1]-held[1])>70)since=t;held=g;if(aim&&t-since<420)g=aim;else aim=g}else{aim=g;held=null}}gd.classList.toggle('off',!g);let far=0;if(g){big+=(g[2]-big)*.1;const p=pos[0];/* a slow spring: it starts gently as well as stopping gently */for(let q=0;q<2;q++){const w=.0042,D=d/2;vx+=((g[0]-p[0])*w*w-vx*2*w)*D;vy+=((g[1]-p[1])*w*w-vy*2*w)*D;p[0]+=vx*D;p[1]+=vy*D}far=Math.abs(g[0]-p[0])+Math.abs(g[1]-p[1]);
   for(let i=1;i<n;i++){const a=pos[i-1],b=pos[i],k=1-Math.exp(-d/70);b[0]+=(a[0]-b[0])*k;b[1]+=(a[1]-b[1])*k}
   far+=Math.abs(pos[n-1][0]-pos[0][0])+Math.abs(pos[n-1][1]-pos[0][1]);ds.forEach((e,i)=>e.style.transform=`translate3d(${pos[i][0].toFixed(1)}px,${pos[i][1].toFixed(1)}px,0) scale(${i?1-i/n*.8:big})`)}
  gd.classList.toggle('rest',far<3);raf=requestAnimationFrame(run)};
 raf=requestAnimationFrame(run);addEventListener('pagehide',()=>mem('guide',JSON.stringify([pos[0][0]/innerWidth,pos[0][1]/innerHeight])))}
addEventListener('pagehide',()=>{if(lastFig)mem('dots',lastFig)});

/* ---------- 25 Dec 2026, late: real product photos that break into coloured dots or tiles and close again as the next photo.
   <div class="pix" data-k="dots|tiles"><img ...><canvas><script>[{i,n,u}]</script></div>. No WebGL or reduced motion: the plain photo stays ---------- */
const PIXV='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const PIXF=`precision highp float;varying vec2 v;uniform sampler2D A,B;uniform float p,born,n,round_,lens,asp,spin;uniform vec2 m;
float h(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
vec3 at(sampler2D t,vec2 u){return min(texture2D(t,clamp(u,.002,.998)).rgb*1.025,1.);}
vec3 rich(vec3 c,vec2 u){float l=dot(c,vec3(.3,.59,.11)),s=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
 vec3 hue=mix(mix(vec3(.16,.42,.95),vec3(.10,.70,.78),smoothstep(.1,.9,u.y)),vec3(.47,.40,.95),smoothstep(.35,1.,u.x)*.8);
 vec3 tone=l<.5?mix(vec3(.07,.13,.30),hue,l*2.):mix(hue,vec3(1.),smoothstep(.5,1.,l)*.92);
 vec3 sat=clamp(mix(vec3(l),c,1.5),0.,1.);return mix(mix(tone,sat,smoothstep(.10,.34,s)),vec3(1.),smoothstep(.955,.992,l));}
void main(){float en=spin*sin(3.14159*p),R=length(v-.5);vec2 w=v;
 if(spin>.5){float g=smoothstep(.10,.92,p)*6.28319+en*en*(.55-R)*3.2,co=cos(g),si=sin(g);vec2 z=v-.5;w=vec2(co*z.x-si*z.y,si*z.x+co*z.y)/(1.+en*en*.62)+.5;}
 vec2 c=floor(w*n),u=(c+.5)/n,f=fract(w*n)-.5;float r=h(c);
 float order=(u.x*.55+(1.-u.y)*.45)*.72+r*.28,q=spin>.5?clamp(p*1.22-order*.22,0.,1.):clamp((p*1.75-order*.75),0.,1.);
 float k=smoothstep(0.,mix(.30,.16,spin),q)*(1.-smoothstep(mix(.70,.80,spin),1.,q));
 vec2 d=u-m;float L=lens*(1.-smoothstep(.10,.24,length(d)+(r-.5)*.05));k=max(k,L*.9);
 float side=smoothstep(.44,.56,q);vec3 sharp=q<.5?at(A,w):at(B,w),cell=rich(mix(at(A,u),at(B,u),side),u);
 float l=dot(cell,vec3(.3,.59,.11)),grow=mix(.80,mix(.47,.33,l),smoothstep(.15,.8,k));
 grow*=smoothstep(0.,1.,clamp(born*2.-r-(1.-u.y)*.4,0.,1.));
 if(spin>.5){vec2 o=abs(w-.5);grow*=1.-step(.5,max(o.x,o.y));grow*=1.-smoothstep(.43,.5,R)*en;}
 float e=1.2*n/asp,dist=mix(max(abs(f.x),abs(f.y))+.03,length(f),round_),mask=1.-smoothstep(grow-e,grow+e,dist);
 vec3 dots=mix(vec3(1.),cell,mask);gl_FragColor=vec4(mix(sharp,dots,smoothstep(0.,.22,k)),1.);if(spin>.5&&max(abs(w.x-.5),abs(w.y-.5))>.5)gl_FragColor=vec4(1.);}`;
$$('.pix').forEach(el=>{const S=JSON.parse(el.querySelector('script').textContent),cv=el.querySelector('canvas'),cap=el.querySelector('.pix-n'),im0=el.querySelector('img'),root=im0.getAttribute('src').replace(/img\/.*$/,'');
 const g=!calm&&cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g){el.classList.add('plain');el.show=i=>{im0.src=root+'img/'+S[i].i+'.webp'};return}
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},P=g.createProgram();
 g.attachShader(P,sh(g.VERTEX_SHADER,PIXV));g.attachShader(P,sh(g.FRAGMENT_SHADER,PIXF));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){el.classList.add('plain');return}g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 const U={};['A','B','p','born','n','round_','lens','asp','spin','m'].forEach(k=>U[k]=g.getUniformLocation(P,k));g.uniform1i(U.A,0);g.uniform1i(U.B,1);
 const spin='spin' in el.dataset,quick='quick' in el.dataset;g.uniform1f(U.spin,spin?1:0);const T={},dots=el.dataset.k==='dots',D=quick?1150:spin?3300:dots?2900:2300,rest=dots?4200:3600;
 const load=i=>T[i]||(T[i]=new Promise((ok,no)=>{const m=new Image;m.onload=()=>{const t=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(q=>g.texParameteri(g.TEXTURE_2D,...q));ok(t)};m.onerror=no;m.src=root+'img/'+S[i].i+'.webp'}));
 let at=0,A=null,B=null,t0=0,busy=false,first=true,seen=false,raf=0,next=0,want=-1,lens=0,goal=0,mx=.5,my=.5,gx=.5,gy=.5;
 const size=()=>{const w=Math.round(Math.min(cv.clientWidth*Math.min(devicePixelRatio||1,2),1200));if(w&&cv.width!==w){cv.width=cv.height=w;g.viewport(0,0,w,w)}g.uniform1f(U.asp,w||1);g.uniform1f(U.n,dots?(phone()?54:66):(phone()?38:46));kick()};
 const bind=()=>{g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,A);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B)};
 const name=()=>{if(cap){cap.textContent=S[at].n;if(el.href!==undefined&&S[at].u)el.href=S[at].u}};
 async function go(i){if(busy){want=i;return}busy=true;try{const t=await load(i);A=B||t;B=t;at=i;t0=performance.now();bind();name();kick();if(S.length>1)load((i+1)%S.length).catch(()=>{})}catch(e){busy=false}}
 function draw(t){raf=0;if(!B||!seen)return;let p=1,born=1;if(busy){const x=cl((t-t0)/D);p=first?.5+x*.5:x;born=first?cl(x*2.2):1;if(x>=1){busy=false;first=false;next=t+rest;if(want>=0){const w=want;want=-1;if(w!==at)go(w)}}}
  lens+=(goal-lens)*.07;mx+=(gx-mx)*.12;my+=(gy-my)*.12;g.uniform1f(U.p,p);g.uniform1f(U.born,born);g.uniform1f(U.round_,dots?1:0);g.uniform1f(U.lens,lens);g.uniform2f(U.m,mx,my);g.drawArrays(g.TRIANGLES,0,3);
  if(!el.classList.contains('live'))el.classList.add('live');if(busy||goal||lens>.004)kick()}
 function kick(){if(!raf&&seen)raf=requestAnimationFrame(draw)}
 el.show=i=>{el.held=true;if(i!==at||want>=0)go(i)};
 const put=e=>{const r=cv.getBoundingClientRect();gx=(e.clientX-r.left)/r.width;gy=(e.clientY-r.top)/r.height;if(lens<.02){mx=gx;my=gy}};
 el.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){put(e);goal=1;kick()}});el.addEventListener('pointerleave',()=>goal=0);
 el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){put(e);goal=1;kick();setTimeout(()=>goal=0,900)}});
 addEventListener('resize',size);cv.addEventListener('webglcontextlost',()=>{el.classList.add('plain');el.classList.remove('live')});
 new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen){size();if(!B&&!busy)go(0);kick()}},{threshold:.15}).observe(cv);
 if(S.length>1)setInterval(()=>{if(seen&&!busy&&!el.held&&!document.hidden&&goal<.5&&performance.now()>next)go((at+1)%S.length)},400)});

/* the equipment viewer on the wholesale page */
{const d=$('#deck');if(d){const f=d.querySelector('.pix'),bs=[...d.querySelectorAll('.deck-l button')],say=$('#decksay'),add=$('#deckadd'),see=$('#decksee');let at=0,held=false,vis=false;
 const go=i=>{at=i;const b=bs[i];f.show(i);bs.forEach((o,j)=>o.setAttribute('aria-pressed',j===i));say.textContent=b.dataset.d;add.dataset.add=b.textContent;add.dataset.img=b.dataset.f;see.href=b.dataset.u;if(phone())b.parentNode.scrollTo({left:b.offsetLeft-20,behavior:'smooth'})};f.held=true;
 bs.forEach((b,i)=>b.onclick=()=>{held=true;go(i)});if(!calm)setInterval(()=>{if(vis&&!held&&!document.hidden)go((at+1)%bs.length)},3800);new IntersectionObserver(e=>vis=e[0].isIntersecting,{threshold:.4}).observe(d)}}

/* the ranges as a spiral. Scrolling turns it and lifts it: each card comes round from below, faces you, and climbs away */
{const s=$('#spiral');if(s&&!calm){const ring=s.querySelector('.hx-ring'),cs=[...ring.children],ls=[...s.querySelectorAll('.hx-l a')],n=cs.length;s.classList.add('on');let now=0,to=0,raf=0,on=-1,R=0,DY=0,tilt=0,near=false;
 const place=()=>{const small=phone(),st=(small?64:58)*Math.PI/180;cs.forEach((c,i)=>{const d=i-now,far=Math.abs(d),vis=far<(small?2.2:2.6);if(c._v!==vis){c._v=vis;c.style.visibility=vis?'':'hidden'}if(!vis)return;const a=d*st,sa=Math.sin(a);
   c.style.zIndex=20-Math.round(far*4);c.style.transform=`perspective(1500px) translate3d(${(sa*R).toFixed(1)}px,${(d*DY).toFixed(1)}px,${((Math.cos(a)-1)*R*.9).toFixed(1)}px) rotateY(${(sa*tilt).toFixed(2)}deg)`;c.style.opacity=(d<0?cl((small?1.05:1.5)+d)*(small?1.6:2):cl((small?2.1:2.5)-far)).toFixed(3)});
  const k=Math.max(0,Math.min(n-1,Math.round(now)));if(k!==on){on=k;cs.forEach((c,i)=>c.classList.toggle('on',i===k));ls.forEach((l,i)=>l.classList.toggle('on',i===k));$('#hxn').textContent=`${k+1} / ${n}`}};
 const size=()=>{const w=ring.offsetWidth,h=ring.offsetHeight;R=w*(phone()?.7:.86);DY=h*(phone()?.66:.56);tilt=phone()?0:9;place()};
 const step=()=>{raf=0;now+=(to-now)*.11;if(Math.abs(to-now)<.001)now=to;place();if(now!==to&&near)raf=requestAnimationFrame(step)};
 const read=()=>{const r=s.getBoundingClientRect();if(r.bottom<-innerHeight||r.top>innerHeight*2)return;const x=cl(-r.top/(r.height-innerHeight))*(n-1),w=Math.floor(x);/* each card rests a moment facing you */to=w+smooth(cl((x-w-.18)/.64));if(!raf)raf=requestAnimationFrame(step)};
 const jump=(i,b)=>{const r=s.getBoundingClientRect();scrollTo({top:r.top+scrollY+(r.height-innerHeight)*i/(n-1)+1,behavior:b||'smooth'})};
 ls.forEach((l,i)=>l.onclick=e=>{e.preventDefault();jump(i)});cs.forEach((c,i)=>c.addEventListener('focus',()=>{if(c.matches(':focus-visible'))jump(i,'instant')}));
 new IntersectionObserver(e=>{near=e[0].isIntersecting;if(near){cs.forEach(c=>c.querySelector('img').loading='eager');read()}},{rootMargin:'60% 0px'}).observe(s);
 addEventListener('scroll',read,{passive:true});addEventListener('resize',()=>{size();read()});size();read()}}

/* questions: pick a topic, or search them all. Every question is in the page, so it reads fine without this script */
{const w=$('#qall');if(w){const tp=$('#qtopics'),v=$('#qview'),cats=[...v.querySelectorAll('.faq')],q=$('#qq'),bk=$('#qback'),no=$('#qnone');v.hidden=true;tp.hidden=false;bk.hidden=false;
 const home=()=>{v.hidden=true;tp.hidden=false};
 const open=(id,push)=>{const c=cats.find(x=>x.id===id);if(!c)return home();cats.forEach(x=>{x.hidden=x!==c;x.querySelectorAll('details').forEach(d=>{d.hidden=false;d.open=false})});no.hidden=true;tp.hidden=true;v.hidden=false;if(push){history.pushState(null,'','#'+id);const y=w.getBoundingClientRect().top;if(y<70)scrollTo({top:y+scrollY-110,behavior:'instant'});bk.focus({preventScroll:true})}};
 const read=()=>location.hash?open(location.hash.slice(1)):home();
 tp.onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();q.value='';open(a.hash.slice(1),true)};
 bk.onclick=()=>{q.value='';history.pushState(null,'',location.pathname);home()};addEventListener('popstate',read);
 q.oninput=()=>{const t=q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!t.length)return read();let k=0;cats.forEach(c=>{let m=0;c.querySelectorAll('details').forEach(d=>{const hit=t.every(x=>d.textContent.toLowerCase().includes(x));d.hidden=!hit;d.open=false;m+=hit});c.hidden=!m;k+=m});no.hidden=!!k;tp.hidden=true;v.hidden=false};read()}}
/* ---------- the scanner on laptops: a real 3D model with light, shadow and ink outlines, drawn live (WebGL 2, no library). home.js moves the camera. If a browser has no WebGL 2, home.js draws the plain line version ---------- */
const model3d=cv=>{const g=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true});if(!g)return null;
 const VS=`#version 300 es
 in vec3 p;in vec3 n;uniform float rot,mir,hull;uniform vec3 off;uniform vec4 C;uniform vec3 D;uniform vec2 R;out vec3 P,N,L;
 void main(){L=p;float a=cos(rot),b=sin(rot);vec3 q=vec3(p.x*a-p.y*b,p.x*b+p.y*a,p.z)+off;vec3 m=vec3(n.x*a-n.y*b,n.x*b+n.y*a,n.z);P=q;N=m;if(mir>.5){q.y=-5.5-q.y;m.y=-m.y;}
 float z=q.z-1.,X=q.x*C.x+z*C.y,Z=z*C.x-q.x*C.y+1.-D.z;vec4 c=vec4((D.x/R.x*2.-1.)*Z+2.*C.w*X/R.x,(1.-2.*D.y/R.y)*Z+2.*C.w*(q.y-C.z)/R.y,(Z*40.05-4.)/39.95,Z);
 if(hull>0.){vec2 e=vec2(m.x*C.x+m.z*C.y,m.y);c.xy+=e/max(length(e),.25)*hull*2./R*max(Z,.0);}gl_Position=c;}`;
 const FS=`#version 300 es
 precision highp float;in vec3 P,N,L;uniform int k;uniform float t,born,fade,mir;uniform vec4 col;uniform vec4 C;uniform vec3 D;out vec4 o;
 float ln(float d,float w){float f=fwidth(d);return 1.-smoothstep(w*f,(w+1.)*f,abs(d));}
 float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
 void main(){vec3 ink=vec3(.106,.184,.357),cy=vec3(0.,.67,.86);
 if(k==3){o=vec4(col.rgb*col.a,col.a)*fade;return;}
 if(k==5){float e=smoothstep(.24,.42,born*1.5-(P.y+2.75)/5.6*.9);float a=.88*e*(mir>.5?.0:1.);o=vec4(ink*a,a)*fade;return;}
 if(k==4){vec2 q=P.xz;float s=.42*exp(-pow(max(0.,box(q-vec2(0.,1.2),vec2(2.5,1.15),.3)),1.)*1.7)+.34*exp(-max(0.,box(q-vec2(0.,-2.9),vec2(.42,1.05),.2))*3.2)+.13*exp(-max(0.,box(q-vec2(.5,-2.),vec2(.6,2.4),.3))*1.6);
  vec2 c=abs(fract(q/.9)-.5)*.9;float dd=length(q/.9-floor(q/.9)-.5)*.9,f=fwidth(dd),dt=(1.-smoothstep(.022,.022+f*1.4,dd))*.42*smoothstep(11.,3.,length(q-vec2(0.,-1.)));
  float a=s*.62*born;vec3 h=vec3(.36,.46,.68);o=(vec4(h*a,a)+vec4(vec3(.15,.41,1.)*dt,dt)*born*(1.-a))*fade;return;}
 vec3 n=normalize(N);float ca=C.x,sa=C.y;vec3 eye=vec3(-(D.z-1.)*sa,C.z,(D.z-1.)*ca+1.);vec3 v=normalize(eye-P);
 float r=length(P.xy);bool gan=k==0,tun=gan&&r<1.03&&P.z>.4;
 vec3 key=normalize(vec3(-.62,.78,-.72)),fil=normalize(vec3(.9,.15,-.5));float d=max(dot(n,key),0.),wr=max((dot(n,key)+.35)/1.35,0.),fl=max(dot(n,fil),0.),up=n.y*.5+.5;
 vec3 alb=k==2?vec3(.36,.47,.68):vec3(.97,.98,1.);
 /* soft shade where parts meet: under the table on the front, along the floor, inside the funnel */
 float ao=1.;if(gan){float u=smoothstep(.95,.35,abs(P.x+.16))*smoothstep(-.55,-.8,P.y)*smoothstep(-2.9,-1.,P.y);ao*=1.-.3*u*step(.99,r);ao*=1.-.24*smoothstep(1.5,1.02,r)*step(P.z,.8);ao*=mix(.8,1.,smoothstep(-2.75,-2.1,P.y));}
 else{ao*=mix(.62,1.,smoothstep(-2.75,-1.9,P.y));if(P.y<-.8)ao*=mix(.7,1.,smoothstep(.0,.55,-.8-P.y));ao*=mix(1.,.8,smoothstep(-.6,.6,P.z));}
 float sh=(.5+.2*up+.52*wr*(.45+.55*d)+.12*fl)*ao;vec3 c=alb*mix(vec3(.50,.60,.80),vec3(1.02,1.02,1.02),clamp(sh*1.02-.12,0.,1.));
 vec3 hf=normalize(key+v);c+=pow(max(dot(n,hf),0.),k==2?26.:58.)*(k==2?.14:.36)*ao;float fr=pow(1.-max(dot(n,v),0.),3.);c=mix(c,vec3(.62,.8,1.),fr*.42);
 float lines=0.;vec3 em=vec3(0.);float ea=0.;
 if(tun){float g=smoothstep(.4,4.,P.z);c=mix(c,vec3(.90,.97,1.),.35+.6*g);float w=fract((P.z+t*.35)*1.2)-.5;lines=.22*ln(fract(P.z*2.4)-.5,.6);ea=.75*ln(w/1.2,1.2)*(1.-g*.5);}
 else if(gan){float an=atan(P.y,P.x);if(n.z<-.25){lines=max(.5*ln(r-1.53,.5),.38*ln(r-2.32,.4)*step(-1.9,P.y));
   float th=an*60./3.14159265;if(r>2.33&&r<2.41&&P.y>-1.9)lines=max(lines,.4*ln(fract(th)-.5,.4));
   ea=.9*(1.-smoothstep(.022,.03,abs(r-1.44)));
   for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 q=P.xy-vec2(s*1.99,-1.28);float b=box(q,vec2(.3,.21),.05);if(b<0.){float sc=box(q-vec2(0.,.04),vec2(.25,.12),.025);c=mix(c*.93,vec3(.10,.19,.38),1.-smoothstep(0.,.008,sc));if(sc<0.){float x=q.x/.25,y=0.,u=fract(x*1.1+t*.45);y=.06*exp(-pow((u-.5)*26.,2.))-.03*exp(-pow((u-.57)*30.,2.));ea=max(ea,ln(q.y-.03-y,.9)*step(abs(x),.9));}
     for(int j=0;j<4;j++){float l=length(q-vec2(-.15+.1*float(j),-.145));if(l<.022)ea=max(ea,.7);}}lines=max(lines,.7*ln(b,.5));}
   lines=max(lines,.35*ln(P.y+2.05,.4)*step(1.0,abs(P.x)));}
  else if(abs(n.x)>.5||n.y>.4){lines=max(lines,.42*ln(P.z-1.28,.5));for(int j=0;j<7;j++)if(n.x*n.x>.6)lines=max(lines,.5*ln(P.y+1.6+.09*float(j),.5)*step(1.5,P.z)*step(P.z,2.));}}
 else if(k==1){lines=max(lines,.3*ln(fract((P.y+1.2)*5.)-.5,.4)*step(P.y,-1.25)*step(-2.45,P.y));}
 else if(k==2){lines=max(lines,.35*ln(abs(P.x)-.33,.4)*step(.5,n.y));float sw=-4.2+(sin(t*.8)*.5+.5)*3.9;ea=max(ea,smoothstep(.035,.012,abs(P.z-sw)));}
 /* pencil strokes in the shaded parts: they stay on the machine when it turns */
 float ht=dot(P,vec3(.78,1.,.62))*15.,hv=ln(fract(ht)-.5,.35)*smoothstep(.66,.34,sh)*(tun?0.:1.);lines=max(lines,hv*.3);
 c=mix(c,ink,lines);c=mix(c,cy*1.12,ea);
 /* it arrives as a drawing, from the floor up, and the light follows */
 float h=(P.y+2.75)/5.6,front=born*1.5-h*.9,body=smoothstep(.2,.42,front),pen=smoothstep(0.,.12,front),edge=smoothstep(.09,.0,abs(front-.3))*step(born,.995);
 float a=max(body,max(lines,ea)*pen);c=mix(mix(ink,cy,ea),c,body);c=mix(c,cy,edge*.55);if(mir>.5){a*=.17*smoothstep(1.5,0.,P.y+2.75);}
 o=vec4(c*a,a)*fade;}`;
 const sh=(ty,s)=>{const x=g.createShader(ty);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS)&&!g.isContextLost())console.warn('scanner',g.getShaderInfoLog(x));return x},pr=g.createProgram();
 g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.bindAttribLocation(pr,0,'p');g.bindAttribLocation(pr,1,'n');g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;g.useProgram(pr);
 const U={};for(const n of['rot','mir','hull','off','C','D','R','k','t','born','fade','col'])U[n]=g.getUniformLocation(pr,n);
 const mesh=(v,ix)=>{const a=g.createVertexArray();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.FLOAT,false,24,12);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),g.STATIC_DRAW);return{a,n:ix.length}};
 /* a skin over a grid of points. Normals come from the neighbours */
 const skin=(f,nu,nv,wrap,flip)=>{const v=[],ix=[],e=1e-3;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,w=j/nv,p=f(u,w),a=f(u+(wrap||u<1-e?e:0),w),a0=f(u-(wrap||u>e?e:0),w),b=f(u,Math.min(1,w+e)),b0=f(u,Math.max(0,w-e)),x=a.map((q,k)=>q-a0[k]),y=b.map((q,k)=>q-b0[k]);let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l*(flip?-1:1));v.push(...p,...n)}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;flip?ix.push(a,a+1,b,b,a+1,b+1):ix.push(a,b,a+1,b,b+1,a+1)}return mesh(v,ix)};
 const T=Math.PI*2,outer=a=>{const c=Math.abs(Math.cos(a)),s=Math.sin(a);return s>=0?2.6:1/Math.pow(Math.pow(c/2.6,14)+Math.pow(-s/2.75,14),1/14)};
 /* the cabinet: one skin from inside the tunnel, over the rounded front, round the side to the back */
 const cut=R=>{const q=[];for(let i=0;i<=6;i++)q.push([1,4.4-i/6*3.6]);for(let i=1;i<=10;i++){const a=i/10*Math.PI/2;q.push([1.46-.46*Math.cos(a),.8-.78*Math.sin(a)])}for(let i=1;i<=10;i++){const s=i/10;q.push([1.46+(R-.32-1.46)*s,.02+.2*s*s])}for(let i=1;i<=10;i++){const a=i/10*Math.PI/2;q.push([R-.32+.32*Math.sin(a),.62-.4*Math.cos(a)])}for(let i=1;i<=4;i++)q.push([R,.62+i/4*1.35]);for(let i=1;i<=7;i++){const a=i/7*Math.PI/2;q.push([R-.3+.3*Math.cos(a),1.97+.33*Math.sin(a)])}q.push([1.02,2.3]);return q};
 const NP=cut(2.6).length-1,cab=skin((u,w)=>{const a=u*T-Math.PI/2,q=cut(outer(a)),x=Math.min(NP-1e-6,w*NP),i=Math.floor(x),m=x-i,r=q[i][0]+(q[i+1][0]-q[i][0])*m;return[Math.cos(a)*r,Math.sin(a)*r,q[i][1]+(q[i+1][1]-q[i][1])*m]},220,NP,true,false);
 /* a box with round edges */
 const rbox=(c,h,r,n=12)=>{const v=[],ix=[];for(let f=0;f<6;f++){const ax=f>>1,s=f&1?1:-1,b=v.length/6;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const e=(t,H)=>{/* points gather at the round corners */const q=t/n,k=.36;return q<k?-H+r*(1-Math.cos(q/k*Math.PI/2)):q>1-k?H-r*(1-Math.cos((1-q)/k*Math.PI/2)):-H+r+(2*H-2*r)*(q-k)/(1-2*k)},p=[0,0,0];p[ax]=s*h[ax];p[(ax+1)%3]=e(i,h[(ax+1)%3]);p[(ax+2)%3]=e(j,h[(ax+2)%3]);const q=p.map((x,k)=>Math.max(-h[k]+r,Math.min(h[k]-r,x)));let d=p.map((x,k)=>x-q[k]);const l=Math.hypot(...d)||1;d=d.map(x=>x/l);v.push(...q.map((x,k)=>x+d[k]*r+c[k]),...d)}
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=b+i*(n+1)+j,d=a+n+1;s>0?ix.push(a,d,a+1,d,d+1,a+1):ix.push(a,a+1,d,d,a+1,d+1)}}return mesh(v,ix)};
 const bodies=[[rbox([0,-.69,-1.25],[.5,.09,3.5],.085,16),1],[rbox([0,-.575,-1.2],[.42,.05,3.36],.05,16),2],[rbox([0,-.5,-.35],[.27,.07,.26],.069,14),2],[rbox([0,-.96,-2.9],[.46,.19,1.55],.12,14),1],[rbox([0,-1.86,-2.9],[.33,.78,1.02],.14,14),1],[rbox([0,-2.66,-2.9],[.5,.1,1.3],.09,14),1]];
 const flat=(L)=>{const v=[],ix=[];for(const[a,b,c,d]of L){const i=v.length/6;for(const p of[a,b,c,d])v.push(p[0],p[1],p[2]||0,0,0,-1);ix.push(i,i+1,i+2,i,i+2,i+3)}return mesh(v,ix)},pt=(r,a)=>[Math.cos(a)*r,Math.sin(a)*r];
 const band=(r0,r1,a,b,n=60)=>[...Array(n)].map((e,i)=>{const x=a+(b-a)*i/n,y=a+(b-a)*(i+1)/n;return[pt(r0,x),pt(r1,x),pt(r1,y),pt(r0,y)]}),tick=(r0,r1,w,a,b,n)=>[...Array(n+1)].map((e,i)=>{const x=a+(b-a)*i/n;return[pt(r0,x-w/r0),pt(r1,x-w/r1),pt(r1,x+w/r1),pt(r0,x+w/r0)]});
 const PI=Math.PI,det=[flat([...band(1.985,2.015,PI-.82,PI+.82),...band(2.2,2.212,PI-.82,PI+.82)]),flat(tick(2.015,2.2,.004,PI-.82,PI+.82,40)),flat(band(2.015,2.2,PI-.82,PI+.82))],fan=flat([...Array(24)].map((e,i)=>{const a=PI-.82+1.64*i/24,b=PI-.82+1.64*(i+1)/24;return[[1.84,0],pt(1.985,a),pt(1.985,b),[1.84,0]]})),rays=flat([...Array(13)].map((e,i)=>{const a=pt(1.985,PI-.82+1.64*i/12),dx=a[0]-1.84,dy=a[1],l=Math.hypot(dx,dy),nx=-dy/l*.0035,ny=dx/l*.0035;return[[1.84-nx,-ny],[a[0]-nx,a[1]-ny],[a[0]+nx,a[1]+ny],[1.84+nx,ny]]})),tube=rbox([2.03,0,0],[.19,.27,.09],.07,12);
 const side=(...a)=>[0,PI].flatMap(o=>a.flatMap(f=>f(o))),hud=[flat(side(o=>band(3.0,3.022,o-.42,o+.34))),flat(side(o=>band(3.15,3.158,o-.2,o+.52),o=>tick(3.3,3.4,.006,o-.5,o+.5,14))),flat(side(o=>band(3.66,3.673,o-.3,o+.12)))],floor=mesh([-14,-2.75,-9,0,1,0,14,-2.75,-9,0,1,0,14,-2.75,9,0,1,0,-14,-2.75,9,0,1,0],[0,1,2,0,2,3]);
 g.frontFace(g.CW);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);let W=0,H=0,K=1,dead=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true});
 const put=(m,k)=>{g.uniform1i(U.k,k);g.bindVertexArray(m.a);g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_INT,0)},lit=(m,r,z,c,a)=>{g.uniform1f(U.rot,r);g.uniform3f(U.off,0,0,z);g.uniform4f(U.col,...c,a);put(m,3)};
 let less=1;return{ok:()=>!dead,/* too slow on this computer: first fewer pixels, then the plain line drawing */ease(){if(less===1){less=.55;this.size(W,H,K)}else{dead=true;cv.style.display='none'}},size(w,h,q){W=w;H=h;K=q;const k=q*less;cv.width=W*k;cv.height=H*k;cv.style.width=W+'px';cv.style.height=H+'px'},
  draw(cam,t,turn,born,fade){if(dead)return;g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);if(fade<=0)return;
   g.uniform4f(U.C,cam.c,cam.s,cam.h,cam.f);g.uniform3f(U.D,cam.x,cam.y,cam.z);g.uniform2f(U.R,W,H);g.uniform1f(U.t,t);g.uniform1f(U.born,born);g.uniform1f(U.fade,fade);g.uniform1f(U.hull,0);g.uniform1f(U.rot,0);g.uniform3f(U.off,0,0,0);
   const all=()=>{put(cab,0);bodies.forEach(([m,k])=>put(m,k))};
   /* the shine on the floor, then the floor with its shadows, then the machine */
   g.enable(g.DEPTH_TEST);g.depthMask(true);if(cam.z<-3){g.uniform1f(U.mir,1);all();g.uniform1f(U.mir,0);g.clear(g.DEPTH_BUFFER_BIT)}g.uniform1f(U.mir,0);g.disable(g.DEPTH_TEST);put(floor,4);g.enable(g.DEPTH_TEST);
   /* ink outline: the same shapes a little bigger, seen from behind */
   g.enable(g.CULL_FACE);g.cullFace(g.FRONT);g.uniform1f(U.hull,1.5);put(cab,5);bodies.forEach(([m])=>put(m,5));g.uniform1f(U.hull,0);g.disable(g.CULL_FACE);all();
   /* the turning tube, detector and beam, floating just in front, and the open arcs at the sides */
   const a=smooth(cl((born-.55)/.4)),B=[.15,.41,1],Y=[0,.67,.84],I=[.106,.184,.357];g.depthMask(false);
   lit(fan,turn,-.1,Y,.13*a);lit(rays,turn,-.1,Y,.34*a);lit(det[2],turn,-.12,B,.14*a);lit(det[1],turn,-.12,B,.6*a);lit(det[0],turn,-.12,B,1*a);
   g.depthMask(true);g.uniform1f(U.rot,turn);g.uniform3f(U.off,0,0,-.12);if(a>.5){g.enable(g.CULL_FACE);g.uniform1f(U.hull,1.5);put(tube,5);g.uniform1f(U.hull,0);g.disable(g.CULL_FACE);put(tube,2)}g.depthMask(false);
   const s1=Math.sin(t*.35)*.16,s2=Math.sin(t*.27+1)*.2;lit(hud[0],s1,-.2,B,.8*a);lit(hud[1],-s2,-.5,I,.4*a);lit(hud[2],s2,-1.1,Y,.7*a);g.depthMask(true)}}};
/* ---------- 25 Dec 2026, joined last: the scanner you fly through, the airport board beside the globe, and the wall of products on About ---------- */
/* the drawn scanner: a CT scanner in live 3D lines. The tube and the detector really face each other and turn, as they do inside the machine. On phones the same lines turn on top of the picture */
const scanner=(cv,label,gl)=>{const c=cv.getContext('2d'),T=Math.PI*2,INK='27,47,91',BLU='38,104,255',CY='0,170,214',dots=[...Array(110)].map((e,i)=>[i*2.39996,(i*.6180339)%1,.94+(i%5)*.012]);
 let W=0,H=0,k=1,cam={},flat=null;
 const at=(x,y,z)=>{if(flat)return[flat.x+x*flat.r,flat.y-y*flat.r,1];const q=z-1,X=x*cam.c+q*cam.s,Z=q*cam.c-x*cam.s+1-cam.z;return Z<.07?null:[cam.x+X*cam.f/Z,cam.y-(y-cam.h)*cam.f/Z,Z]};
 const path=(p,shut)=>{let on=false;for(const v of p){const q=at(...v);if(!q){on=false;continue}on?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);on=true}if(shut&&on)c.closePath()};
 const ink=(p,col,a,w=1,shut)=>{c.beginPath();path(p,shut);c.strokeStyle=`rgba(${col},${a})`;c.lineWidth=w;c.stroke()};
 /* many short lines of one colour in one go: much lighter than one by one */const many=(l,col,a,w=1)=>{c.beginPath();for(const p of l)path(p);c.strokeStyle=`rgba(${col},${a})`;c.lineWidth=w;c.stroke()};
 const glow=(p,col,a,w=1.6)=>{ink(p,col,a*.14,w*6);ink(p,col,a,w)};
 const arc=(r,z,a=0,b=T,n=64)=>[...Array(n+1)].map((e,i)=>{const t=a+(b-a)*i/n;return[Math.cos(t)*r,Math.sin(t)*r,z]});
 const body=z=>[...arc(2.6,z,0,Math.PI,80),[-2.6,-2.6,z],[-2.46,-2.75,z],[2.46,-2.75,z],[2.6,-2.6,z]];
 const fill=(p,col,hole)=>{if(p.some(v=>!at(...v)))return;c.beginPath();path(p,true);if(hole)path(hole,true);c.fillStyle=col;c.fill('evenodd')};
 const ticks=(r,l,z,n,off,col,a,every=10)=>{c.beginPath();for(let i=0;i<n;i++){const t=i/n*T+off,m=i%every?l:l*2,p=at(Math.cos(t)*r,Math.sin(t)*r,z),q=at(Math.cos(t)*(r+m),Math.sin(t)*(r+m),z);if(p&&q){c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}}c.strokeStyle=`rgba(${col},${a})`;c.lineWidth=1;c.stroke()};
 /* the turning part: tube on one side, detector on the other, the fan of x-rays between them */
 const gear=(t,z,a)=>{const g=Math.PI,tx=[Math.cos(t)*1.86,Math.sin(t)*1.86,z],det=arc(1.98,z,t+g-.82,t+g+.82,40);
  fill([tx,...det],`rgba(${CY},${.075*a})`);many(det.filter((e,i)=>i%4===0).map(d=>[tx,d]),CY,.2*a);
  glow(det,BLU,.95*a,2.2);ink(arc(2.2,z,t+g-.82,t+g+.82,40),BLU,.7*a,1.2);c.beginPath();for(let i=0;i<=40;i++){const v=t+g-.82+1.64*i/40,p=at(Math.cos(v)*1.98,Math.sin(v)*1.98,z),q=at(Math.cos(v)*2.2,Math.sin(v)*2.2,z);if(p&&q){c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}}c.strokeStyle=`rgba(${BLU},${.55*a})`;c.lineWidth=1;c.stroke();
  const n=[-Math.sin(t),Math.cos(t)],o=[Math.cos(t),Math.sin(t)],b=[[1.84,-.13],[1.84,.13],[2.0,.3],[2.24,.3],[2.24,-.3],[2.0,-.3]].map(([r,s])=>[o[0]*r+n[0]*s,o[1]*r+n[1]*s,z]);fill(b,`rgba(${BLU},${.16*a})`);c.beginPath();path(b,true);c.strokeStyle=`rgba(${BLU},${.95*a})`;c.lineWidth=1.6;c.stroke();return[tx,det[0][1]>det[40][1]?det[2]:det[38]]};
 const tag=(p,x,y,s,right,a)=>{if(!p||a<=0)return;c.strokeStyle=`rgba(${INK},${.5*a})`;c.lineWidth=1;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(x+(right?-34:34),y);c.lineTo(x,y);c.stroke();c.beginPath();c.arc(p[0],p[1],3.2,0,T);c.fillStyle=`rgba(${BLU},${a})`;c.fill();c.fillStyle=`rgba(20,33,63,${a})`;c.font='400 16px Figtree,sans-serif';c.textAlign=right?'left':'right';c.textBaseline='middle';c.fillText(s,x+(right?9:-9),y)};
 return{size(w,h){W=w;H=h;k=Math.min(devicePixelRatio||1,w>900?1.5:2);cv.width=W*k;cv.height=H*k;cv.style.width=W+'px';cv.style.height=H+'px';if(gl)gl.size(W,H,k)},
  hole:()=>({x:W/2,y:H*.61}),
  /* e: 0 outside, 1 through the opening. t: seconds. tilt: a small turn that follows the mouse. born: 0 to 1 while it draws itself */
  draw(e,t,tilt,born,over){c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,H);flat=over;const a=smooth(cl(born*1.6)),turn=t*.62+e*3;c.lineCap='round';c.lineJoin='round';
   if(over){const f=over.a;ticks(2.42,.045,0,120,-t*.05,INK,.34*f);gear(turn,0,.85*f);glow(arc(1.1,0,-t*.9,-t*.9+1.5,40),CY,.9*f,2);glow(arc(1.1,0,-t*.9+g180,-t*.9+g180+.7,30),CY,.6*f,2);return}
   const z=-9+10.6*e,yaw=tilt*(1-e);cam={z,c:Math.cos(yaw),s:Math.sin(yaw),f:H*1.14,h:.62*(1-e)+.12*e,x:W/2};cam.y=H*(.61-.11*smooth(cl(e*1.6)))-(cam.h)*cam.f/Math.max(2.4,-z)*(z<-2.4?1:Math.max(0,1-(z+2.4)/2.4));c.globalAlpha=1-smooth(cl((e-.74)/.2));
   if(gl&&gl.ok()){/* the model. It starts turned to the side so its depth shows, then faces you and you fly through */const face=1-smooth(cl(e/.42)),h=.95*(1-e)+.1*e,yw=(.56+tilt*1.3)*face;cam={z,c:Math.cos(yw),s:Math.sin(yw),f:H*1.17,h,x:W/2+H*.05*face};cam.y=H*(.585-.085*smooth(cl(e*1.6)))-h*cam.f/Math.max(3,1-z)*(z<-2?1:Math.max(0,1-(z+2)/2));const fd=1-smooth(cl((e-.76)/.2));gl.draw(cam,t,turn,born,fd);
    if(label){const la=smooth(cl((born-.8)*5))*(1-cl(e*7)),R=H*.62,X=W/2,p=at(Math.cos(turn+Math.PI+.7)*2.1,Math.sin(turn+Math.PI+.7)*2.1,-.12),q=at(Math.cos(turn)*2.03,Math.sin(turn)*2.03,-.2),l=p&&q&&p[0]<q[0];c.globalAlpha=1;tag(l?p:q,X-R,H*.42,l?'Detector':'X-ray tube',false,la);tag(l?q:p,X+R,H*.42,l?'X-ray tube':'Detector',true,la);tag(at(-.42,-.55,-3.9),X-R,H*.64,'Patient table',false,la)}return}
   /* floor */for(let i=-12;i<=12;i++)for(let j=-5;j<=8;j++){const p=at(i*.9,-2.75,j*.9);if(!p)continue;const v=(1-Math.abs(i)/13)*(1-Math.abs(j-1)/9)*.5*a;if(v<.03||p[1]>H||p[0]<0||p[0]>W)continue;c.fillStyle=`rgba(${BLU},${v})`;c.fillRect(p[0]-1.1,p[1]-1.1,2.2,2.2)}
   /* cabinet */const back=body(2.4),front=body(0);fill(back,'rgba(235,243,255,.55)');ink(back,INK,.22*a,1,true);many(back.map((v,i)=>[v,front[i]]).filter((e,i)=>i%5===0),INK,.13*a);fill(front,'rgba(255,255,255,.8)',arc(1,0));
   const N=Math.ceil(81*smooth(cl(born*1.15)));ink(front.slice(0,N+1),INK,.75,1.7);if(born>.8)ink([...front.slice(80),front[0]],INK,.75*cl((born-.8)*6),1.7);
   ink(arc(2.46,0),INK,.2*a);ink(arc(1.36,0),INK,.4*a,1.2);ink(arc(1.62,0),INK,.14*a);many([...Array(24)].map((e,i)=>{const v=i/24*T;return[[Math.cos(v)*1.36,Math.sin(v)*1.36,0],[Math.cos(v),Math.sin(v),.5]]}),INK,.16*a);
   ticks(2.46,.055,0,120,0,INK,.42*a);
   /* tunnel, with dots streaming out of it */for(let i=9;i>=0;i--){const zz=.5+i*.42,pulse=.5+.5*Math.sin(t*2.6+i*.7);ink(arc(1,zz),i%3?INK:CY,(.16+.4*pulse*(i%3?.35:1))*a,i%3?1:1.5)}
   for(const[v,s,r]of dots){const zz=5-((s*5+t*.75)%5),p=at(Math.cos(v+t*.12)*r,Math.sin(v+t*.12)*r,zz);if(!p)continue;const q=Math.min(3.2,1.1+5/p[2]);c.fillStyle=`rgba(${CY},${(.25+.6*(1-zz/5))*a})`;c.beginPath();c.arc(p[0],p[1],q/1.6,0,T);c.fill()}
   glow(arc(1,.02),CY,.95*a,2.4);
   const[tube,det]=gear(turn,-.02,a);
   /* table */const y=-.56,A=-4.7,B=2.3,w=.5,top=[[-w,y,B],[w,y,B],[w,y,A+.35],[w*.8,y,A],[-w*.8,y,A],[-w,y,A+.35]],near=z>A-.2;
   if(!near){const leg=[[-.34,y-.2,A+1],[.34,y-.2,A+1],[.46,-2.75,A+.8],[-.46,-2.75,A+.8]];fill(leg,'rgba(244,249,255,.92)');ink(leg,INK,.5*a,1.2,true);ink([[-.38,-1.5,A+.95],[.38,-1.5,A+.95]],INK,.25*a);
    const edge=[[-w,y,A+.35],[-w*.8,y,A],[w*.8,y,A],[w,y,A+.35],[w,y-.22,A+.4],[w*.78,y-.24,A+.06],[-w*.78,y-.24,A+.06],[-w,y-.22,A+.4]];fill(top,'rgba(250,253,255,.92)');fill(edge,'rgba(232,240,253,.95)');ink(edge,INK,.55*a,1.3,true)}
   ink([[-w,y,B],[-w,y,A+.35],[-w*.8,y,A],[w*.8,y,A],[w,y,A+.35],[w,y,B]],INK,.7*a,1.5);ink([[-w*.72,y,B],[-w*.72,y,A+.4],[w*.72,y,A+.4],[w*.72,y,B]],INK,.25*a);many([...Array(26)].map((e,i)=>{const zz=A+.6+(i>>1)*.5,o=i&1?1:-1;return[[o*w*.72,y,zz],[o*w*.6,y,zz]]}),INK,.3*a);
   const sw=A+.5+(Math.sin(t*.8)*.5+.5)*4.4;if(!near)glow([[-w,y+.01,sw],[w,y+.01,sw]],CY,.9*a,2);
   /* open arcs on both sides, at three depths, turning slowly against each other */const s1=Math.sin(t*.35)*.16,s2=Math.sin(t*.27+1)*.2;for(const o of[0,Math.PI]){glow(arc(2.98,-.4,o-.42+s1,o+.34+s1,40),BLU,.75*a,1.8);ink(arc(3.12,-.4,o-.2-s2,o+.52-s2,40),INK,.35*a);for(let i=0;i<14;i++){const v=o-.5+i*.075-s2;ink([[Math.cos(v)*3.3,Math.sin(v)*3.3,-.8],[Math.cos(v)*3.42,Math.sin(v)*3.42,-.8]],i%4?INK:CY,(i%4?.35:.95)*a,1.4)}ink(arc(3.62,-1.2,o-.3+s2,o+.12+s2,30),CY,.6*a,1.4)}
   if(label){const la=smooth(cl((born-.75)*4))*(1-cl(e*7)),R=H*.5,X=W/2,p=at(...det),q=at(...tube),lft=p&&q&&p[0]<q[0];tag(lft?p:q,X-R,H*(lft?.4:.4),lft?'Detector':'X-ray tube',false,la);tag(lft?q:p,X+R,H*.4,lft?'X-ray tube':'Detector',true,la);tag(at(w*.86,y,A+1.1),X+R*.62,H*.9,'Patient table',true,la)}}}};
const g180=Math.PI;
/* the scanner: scrolling carries you into the bore, and you come out in the light where the words are */
{const s=$('.bore');if(s&&!calm){const cv=$('#scan'),gl3=phone()?null:model3d($('#scan3')),sc=scanner(cv,innerWidth>1100,gl3);let lag=0,seen=false,tk=0,born=0,t0=0,mx=0,tl=0,E=0,K=1;s.classList.add('on');const pic=$('#bore'),inn=pic.querySelector('.bore-in'),say=s.querySelector('.bore-say'),p0=$('#boresay'),head=s.querySelector('.bore-h'),hint=s.querySelector('.hint');p0.setAttribute('aria-label',p0.textContent);p0.innerHTML=p0.textContent.split(' ').map(w=>`<span aria-hidden="true">${w}</span>`).join(' ');const ws=[...p0.children];
 let G=null,now=0,to=0,raf=0;const size=()=>{const m=phone(),W=innerWidth,H=s.firstElementChild.offsetHeight,C=[.4985,.5085,.118,.295,1300/2302],w=Math.max(W,H*C[4]),h=w/C[4],x=Math.max(W-w,Math.min(0,W/2-C[0]*w)),y=Math.max(H-h,Math.min(0,H/2-C[1]*h));
  Object.assign(pic.style,{width:w+'px',height:h+'px',left:x+'px',top:y+'px',transformOrigin:`${C[0]*100}% ${C[1]*100}%`});Object.assign(inn.style,{width:C[3]*100+'%',left:(C[0]-C[3]/2)*100+'%',top:(C[1]*h-C[3]*w/2)/h*100+'%'});
  sc.size(W,H);const o=sc.hole(),bx=m?x+C[0]*w:o.x,by=m?y+C[1]*h:o.y;G={m,bx,by,r:C[2]*w,dx:W/2-bx,dy:H/2-by,S:Math.hypot(W,H)/2/(C[2]*w)*1.18};draw()};
 const draw=()=>{const p=now,z=cl((p-.1)/.52),e=z*z*(1.6-.6*z),k=Math.pow(G.S,e),c=smooth(cl(z*1.5));pic.style.transform=`translate3d(${(G.dx*c).toFixed(1)}px,${(G.dy*c).toFixed(1)}px,0) scale(${k.toFixed(4)})`;pic.style.visibility=z>=1||!G.m?'hidden':'';E=G.m?c:z*z*(3-2*z);K=k;cv.style.visibility=z>=1?'hidden':'';$('#scan3').style.visibility=z>=1||G.m?'hidden':'';inn.style.opacity=(1-cl((z-.12)/.3)).toFixed(3);
  head.style.opacity=(1-cl((p-.1)/.12)).toFixed(3);hint.style.opacity=(1-cl((p-.02)/.1)).toFixed(3);head.style.transform=`translateY(${(-cl((p-.08)/.2)*40).toFixed(1)}px)`;const a=smooth(cl((z-.45)/.55));say.style.opacity=a.toFixed(3);say.style.transform=`scale(${(.55+.45*a).toFixed(4)})`;say.style.pointerEvents=a>.8?'':'none';
  const l=cl((p-.5)/.32)*(ws.length+3);ws.forEach((w,i)=>w.style.opacity=(.16+.84*cl((l-i)/3)).toFixed(2))};
 const step=()=>{raf=0;now+=(to-now)*.13;if(Math.abs(to-now)<.0004)now=to;draw();if(now!==to)raf=requestAnimationFrame(step)};
 const read=()=>{const r=s.getBoundingClientRect();if(r.bottom<-innerHeight||r.top>innerHeight*1.5)return;to=cl(-r.top/(r.height-innerHeight));if(to!==now&&!raf)raf=requestAnimationFrame(step)};
 /* the drawing keeps moving while it is on screen, and rests when it is not */
 const live=t=>{tk=0;if(!seen||document.hidden||cv.style.visibility==='hidden'){t0=0;return}if(gl3&&gl3.ok()&&t0){lag=t-t0>42?lag+(t-t0>150?3:1):Math.max(0,lag-.5);if(lag>=8){lag=0;gl3.ease()}}const dt=t0?Math.min(.15,(t-t0)/1000):0;t0=t;born=Math.min(1,born+dt/1.7);clock+=dt;tl+=(mx-tl)*Math.min(1,dt*3);
  if(G.m)sc.draw(0,clock,0,born,{x:G.bx+G.dx*E,y:G.by+G.dy*E,r:G.r*K,a:born*(1-cl((K-1.6)/2.4))});else sc.draw(E,clock,tl+Math.sin(clock*.4)*.035,born,null);tk=requestAnimationFrame(live)};let clock=0;
 const wake=()=>{if(!tk&&seen)tk=requestAnimationFrame(live)};new IntersectionObserver(v=>{seen=v[0].isIntersecting;wake()},{threshold:.01}).observe(s.firstElementChild);document.addEventListener('visibilitychange',wake);addEventListener('scroll',wake,{passive:true});addEventListener('pointermove',v=>{if(v.pointerType==='mouse')mx=(v.clientX/innerWidth-.5)*-.34},{passive:true});
 size();read();addEventListener('resize',()=>{size();read()});addEventListener('scroll',read,{passive:true})}}

/* the board: every letter is a card that flips through the alphabet until it lands, like departures at an airport */
{const w=$('#world');if(w&&!calm){const AB='abcdefghijklmnopqrstuvwxyz',bs=[...w.querySelectorAll('.regions button')],cells=[];let timer=0,seen=false;
 const turn=(e,c)=>{e.textContent=c;e.animate([{transform:'perspective(120px) rotateX(-84deg)',opacity:.35},{transform:'none',opacity:1}],{duration:86,easing:'ease-out'})};
 const spin=(q,wait,n)=>{q.wait=wait;q.left=n;if(!timer)timer=setInterval(tick,68)};
 const tick=()=>{let busy=false;cells.forEach(q=>{if(q.left===undefined||q.left<0)return;busy=true;if(q.wait-->0)return;turn(q.e,q.left--?(q.up?AB[Math.random()*26|0].toUpperCase():AB[Math.random()*26|0]):q.c)});if(!busy){clearInterval(timer);timer=0}};
 bs.forEach((b,r)=>{const t=b.querySelector('b'),c=b.querySelector('span'),name=t.textContent,cities=c.textContent.split(', ');b.setAttribute('aria-label',b.dataset.n+': '+c.textContent.toLowerCase());t.textContent='';b.cs=[];[...name].forEach((ch,i)=>{const s=document.createElement('i'),e=document.createElement('em');s.append(e);t.append(s);if(ch===' '){s.className='gap';return}e.textContent=ch;const q={e,c:ch,up:ch!==ch.toLowerCase()};cells.push(q);b.cs.push([q,i])});
  c.innerHTML=`<em>${cities[0]}</em>`;const e=c.firstChild;let k=0;setInterval(()=>{if(!seen||document.hidden||b.getAttribute('aria-pressed')!=='true'||cities.length<2)return;k=(k+1)%cities.length;e.animate([{transform:'perspective(260px) rotateX(0)'},{transform:'perspective(260px) rotateX(88deg)'}],{duration:190,easing:'ease-in'}).onfinish=()=>{e.textContent=cities[k];e.animate([{transform:'perspective(260px) rotateX(-88deg)'},{transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.9,.3,1.3)'})}},1500);
  new MutationObserver(()=>{if(seen&&b.getAttribute('aria-pressed')==='true'){b.cs.forEach(([q,i])=>spin(q,i>>1,3));e.animate([{transform:'perspective(260px) rotateX(-88deg)'},{transform:'none'}],{duration:420,easing:'ease-out'})}}).observe(b,{attributes:true,attributeFilter:['aria-pressed']})});
 new IntersectionObserver(e=>{const on=e[0].isIntersecting;if(on&&!seen)bs.forEach((b,r)=>b.cs.forEach(([q,i])=>spin(q,r*2+(i>>1),5+(i*7+r*3)%5)));seen=on},{threshold:.35}).observe(w.querySelector('.regions'))}}

/* About: you fly through the products while the numbers change */
{const s=$('#fly');if(s&&!calm){s.classList.add('on');const im=[...s.querySelectorAll('.fly-p img')].slice(0,phone()?26:36),n=im.length,fs=[...s.querySelectorAll('.fly-f>div')],GAP=250,DEEP=1500;s.querySelectorAll('.fly-p img').forEach((e,i)=>{if(i>=n)e.remove()});let now=0,to=0,raf=0,W=0,H=0,cnt=0,pt=0,go=false;const hint=s.querySelector('.hint');
 const rn=i=>{const v=Math.sin(i*91.7+4.1)*43758.5453;return v-Math.floor(v)},at=im.map((e,i)=>{const a=i*2.39996+.5;return[Math.cos(a),Math.sin(a),.98+rn(i)*.55]});
 const nums=fs.map(f=>{const t=f.querySelector('dt'),v=parseInt(t.textContent),x=t.textContent.replace(/\d/g,'');t.setAttribute('aria-label',t.textContent);return{f,t,v,x,shown:''}});
 const draw=()=>{const z=(now*.7+cnt/50*.3)*(n*GAP+DEEP*.2)-DEEP*.35;hint.style.opacity=(1-cl((now-.55)/.25)).toFixed(3);im.forEach((e,i)=>{const d=i*GAP-z,on=d>-20&&d<DEEP*1.9;if(e._o!==on){e._o=on;e.style.visibility=on?'':'hidden'}if(!on)return;const k=560/(d+560),[x,y,r]=at[i],m=phone();e.style.transform=`translate3d(${(x*r*W*(m?.6:.56)*k).toFixed(1)}px,${(y*r*H*.56*k).toFixed(1)}px,0) scale(${(k*1.25).toFixed(4)})`;e.style.zIndex=Math.round(2000-d/2);e.style.opacity=(cl((DEEP*1.9-d)/700)*cl((d+20)/130)).toFixed(3)});
  nums.forEach((q,i)=>{const L=nums.length,u=now*L-i,a=(i?smooth(cl((u+.12)/.24)):1)*(i<L-1?1-smooth(cl((u-.88)/.24)):1);q.f.style.opacity=a.toFixed(3);q.f.style.transform=`scale(${(.82+.18*Math.min(1,a+(u>.5?1:0))+Math.max(0,u-.6)*.22).toFixed(4)})`;const c=Math.round(q.v-50+cnt)+q.x;if(c!==q.shown){q.shown=c;q.t.textContent=c}})};/* once it is in view the number climbs from 650+ to 700+ by itself in about five seconds, and scrolling makes it go faster */
 const step=t=>{raf=0;const dt=Math.min(.15,(t-pt)/1000);pt=t;const was=now;now+=(to-now)*(1-Math.exp(-dt*6.3));if(Math.abs(to-now)<.0004)now=to;if(go)cnt=Math.min(50,cnt+dt*10+Math.max(0,now-was)*75);draw();if(now!==to||go&&cnt<50)raf=requestAnimationFrame(step)};
 const read=()=>{const r=s.getBoundingClientRect(),h=innerHeight;if(r.bottom<-h||r.top>h*1.5)return;if(r.top<h*.45)go=true;to=cl(-r.top/(r.height-h));if(!raf){pt=performance.now()-16;raf=requestAnimationFrame(step)}};
 const size=()=>{W=innerWidth;H=innerHeight;read();draw()};size();addEventListener('resize',size);addEventListener('scroll',read,{passive:true});new IntersectionObserver(e=>{if(e[0].isIntersecting)im.forEach(i=>i.loading='eager')},{rootMargin:'80% 0px'}).observe(s)}}

/* About: the heartbeat. Scrolling moves the years past, and the line is drawn up to the dot */
{const s=$('#ages');if(s){const tr=s.querySelector('.ages-t'),wr=s.querySelector('.ages-w'),line=s.querySelector('.ages-line'),svg=line.querySelector('svg'),pa=svg.querySelector('path'),dot=s.querySelector('.ages-dot'),li=[...s.querySelectorAll('li')],skip=$('#skip3');skip.onclick=e=>{e.preventDefault();leap(()=>scrollY+$('#expect').getBoundingClientRect().top)};
 if(!calm){s.classList.add('on');let now=0,to=0,raf=0,pt=0,span=0,W=0,P=[],mid=0;/* one beat: small bump, sharp spike, soft wave. x and height, in units of the beat */
 const beat=[[0,0],[.1,.1],[.17,.12],[.24,0],[.33,0],[.37,-.14],[.44,1],[.52,-.42],[.57,0],[.7,0],[.8,.2],[.88,.2],[1,0]];
 const size=()=>{W=wr.offsetWidth;const h=wr.offsetHeight,w=tr.scrollWidth,m=phone(),A=h*(m?.13:.17),B=m?90:150;mid=li[0].querySelector('b').offsetTop+li[0].querySelector('b').offsetHeight+(m?16:22);span=w-W;P=[[0,mid]];li.forEach((e,i)=>{const x0=e.offsetLeft+e.querySelector('b').offsetWidth+(m?14:44);beat.forEach(([a,b])=>P.push([x0+a*B,mid-b*A]))});P.push([w+200,mid]);svg.setAttribute('width',w+200);svg.setAttribute('height',h);pa.setAttribute('d','M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L'));read(true)};
 const y=x=>{let i=1;while(i<P.length-1&&P[i][0]<x)i++;const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*cl((x-a[0])/(b[0]-a[0]||1))};
 /* each year stops in view while the line passes it, then the next one moves in */const draw=()=>{const N=li.length,f=Math.min(N-.001,now*(N-.12)),k=Math.floor(f),u=f-k,a=li[k],b=li[k+1],o=li[0].offsetLeft,x=a.offsetLeft-o+(b?(b.offsetLeft-a.offsetLeft)*smooth(cl((u-.6)/.4)):0),X=a.offsetLeft+u*a.offsetWidth*(b?1:1.12),tip=X-x;tr.style.transform=`translate3d(${(-x).toFixed(1)}px,0,0)`;line.style.width=X.toFixed(1)+'px';dot.style.transform=`translate3d(${tip.toFixed(1)}px,${y(X).toFixed(1)}px,0)`;li.forEach(e=>e.classList.toggle('in',X>e.offsetLeft-W*.24))};
 const step=t=>{raf=0;const dt=Math.min(.05,(t-pt)/1000);pt=t;now+=(to-now)*(1-Math.exp(-dt*7));if(Math.abs(to-now)<.0003)now=to;draw();if(now!==to)raf=requestAnimationFrame(step)};
 const read=f=>{const r=s.getBoundingClientRect(),h=innerHeight;if(f!==true&&(r.bottom<-h||r.top>h*1.5))return;to=cl((-r.top+h*.12)/(r.height-h+h*.04));if(f===true){now=to;draw()}else if(!raf&&to!==now){pt=performance.now()-16;raf=requestAnimationFrame(step)}};
 size();addEventListener('resize',size);addEventListener('load',size);document.fonts&&document.fonts.ready.then(size);addEventListener('scroll',read,{passive:true})}}}
/* About: one line open at a time, with its room beside it */
{const s=$('#expect');if(s){const d=[...s.querySelectorAll('.expect-l>div')],p=[...s.querySelectorAll('.expect-p img')];d.forEach((e,i)=>{const b=e.querySelector('button'),go=()=>{d.forEach((x,j)=>{x.classList.toggle('on',j===i);x.querySelector('button').setAttribute('aria-expanded',j===i)});p.forEach((x,j)=>x.classList.toggle('on',j===i))};b.onclick=go;e.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse')go()})})}}
