{
const root=document.documentElement;
root.classList.add('js');
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const nl=(navigator.language||'es').toLowerCase().startsWith('es')?'es':'en';
root.dataset.lang=get('nl-lang')||nl;root.lang=root.dataset.lang;
document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>{const n=root.dataset.lang==='es'?'en':'es';root.dataset.lang=n;root.lang=n;set('nl-lang',n);requestAnimationFrame(measure)}));

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=document.querySelector('.nav'),ov=document.querySelector('.ov'),mb=document.querySelector('.nav .mb');

/* menú mobile */
let lenis=null;
const closeMenu=()=>{if(!ov)return;ov.classList.remove('on');mb&&mb.setAttribute('aria-expanded','false');lenis&&lenis.start()};
if(ov){ov.querySelectorAll('a').forEach((a,i)=>{a.style.transitionDelay=(.08+i*.05)+'s';a.addEventListener('click',closeMenu)})}
if(mb)mb.addEventListener('click',()=>{const o=ov.classList.toggle('on');mb.setAttribute('aria-expanded',o);if(lenis)o?lenis.stop():lenis.start()});

/* un solo loop para todo lo que depende del scroll:
   se mide el layout solo al cargar o cambiar el tamaño, y en cada frame solo se escriben transforms */
const subs=[],measures=[];
let vh=innerHeight,y=scrollY,lastY=y,navSolid=null,navHide=null,pend=false;
const onFrame=f=>{subs.push(f);f(y,vh)};
const onMeasure=f=>{measures.push(f);f()};

/* parallax */
const pars=[...document.querySelectorAll('[data-par]')].map(el=>({el,k:parseFloat(el.dataset.par)||.12,top:0,h:0,last:''}));
const docTop=el=>{let t=0;while(el){t+=el.offsetTop;el=el.offsetParent}return t};
function measure(){vh=innerHeight;for(const p of pars){const pe=p.el.parentElement;p.top=docTop(pe);p.h=pe.offsetHeight}measures.forEach(f=>f())}
if(!reduce)onFrame(()=>{for(const p of pars){const top=p.top-y;if(top+p.h<-100||top>vh+100)continue;const c=top+p.h/2-vh/2;const v=`translate3d(0,${(c*p.k).toFixed(1)}px,0) scale(${1+p.k})`;if(v!==p.last){p.el.style.transform=v;p.last=v}}});

function frame(){
  if(nav){const s=y>40,h=y>lastY&&y>400&&!(ov&&ov.classList.contains('on'));
    if(s!==navSolid){nav.classList.toggle('solid',s);navSolid=s}
    if(Math.abs(y-lastY)>2&&h!==navHide){nav.classList.toggle('hide',h);navHide=h}}
  for(const f of subs)f(y,vh);
  lastY=y;
}

/* scroll suave */
if(!reduce&&window.Lenis){
  lenis=new Lenis({duration:1.05,easing:t=>1-Math.pow(1-t,4),smoothWheel:true,syncTouch:false});
  lenis.on('scroll',e=>{y=e.scroll;frame()});
  const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&document.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}else if(id==='#'){e.preventDefault();lenis.scrollTo(0)}}));
}
addEventListener('scroll',()=>{if(lenis||pend)return;pend=true;requestAnimationFrame(()=>{pend=false;y=scrollY;frame()})},{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{measure();y=lenis?lenis.scroll:scrollY;frame()},120)});
addEventListener('load',()=>{measure();frame()});
if(document.fonts)document.fonts.ready.then(()=>{measure();frame()});
measure();frame();

/* aparición al entrar en pantalla */
const reveal=()=>{const els=document.querySelectorAll('[data-r]:not(.in)');
  if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
  setTimeout(()=>document.querySelectorAll('[data-r]:not(.in)').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')}),2500);
};

/* ejecuta algo solo mientras el elemento está en pantalla */
const whileVisible=(el,on,off,margin='200px')=>{if(!el)return;if(!('IntersectionObserver' in window)){on();return}
  new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?on():off()),{rootMargin:margin}).observe(el)};

window.SITE={closeMenu,reveal,lenis:()=>lenis,onFrame,onMeasure,whileVisible,velocity:()=>lenis?lenis.velocity:0};
document.addEventListener('DOMContentLoaded',reveal);
}
