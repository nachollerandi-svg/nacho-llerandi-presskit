{
const root=document.documentElement;
root.classList.add('js');
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const nl=(navigator.language||'es').toLowerCase().startsWith('es')?'es':'en';
root.dataset.lang=get('nl-lang')||nl;root.lang=root.dataset.lang;
document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>{const n=root.dataset.lang==='es'?'en':'es';root.dataset.lang=n;root.lang=n;set('nl-lang',n)}));

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=document.querySelector('.nav'),ov=document.querySelector('.ov'),mb=document.querySelector('.nav .mb');

/* mobile menu */
const closeMenu=()=>{if(!ov)return;ov.classList.remove('on');mb&&mb.setAttribute('aria-expanded','false');lenis&&lenis.start()};
if(ov){ov.querySelectorAll('a').forEach((a,i)=>a.style.transitionDelay=(.08+i*.05)+'s');ov.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu))}
if(mb)mb.addEventListener('click',()=>{const o=ov.classList.toggle('on');mb.setAttribute('aria-expanded',o);if(lenis)o?lenis.stop():lenis.start()});

/* smooth scroll */
let lenis=null;
if(!reduce&&window.Lenis){lenis=new Lenis({duration:1.15,easing:t=>1-Math.pow(1-t,4),smoothWheel:true});
  const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&document.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}else if(id==='#'){e.preventDefault();lenis.scrollTo(0)}}));
}

/* nav state */
let lastY=0;
const onScroll=()=>{const y=scrollY;if(nav){nav.classList.toggle('solid',y>40);nav.classList.toggle('hide',y>lastY&&y>400&&!(ov&&ov.classList.contains('on')));}lastY=y;par()};
addEventListener('scroll',onScroll,{passive:true});

/* parallax */
const pars=[...document.querySelectorAll('[data-par]')];
function par(){if(reduce)return;const vh=innerHeight;for(const el of pars){const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;const k=parseFloat(el.dataset.par)||.12;const c=(r.top+r.height/2-vh/2);el.style.transform=`translate3d(0,${(c*k).toFixed(1)}px,0) scale(${1+k})`}}
par();

/* reveal */
const reveal=()=>{const els=document.querySelectorAll('[data-r]:not(.in)');
  if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
  setTimeout(()=>document.querySelectorAll('[data-r]:not(.in)').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')}),2500);
};
window.SITE={closeMenu,reveal,lenis:()=>lenis};
document.addEventListener('DOMContentLoaded',reveal);
}
