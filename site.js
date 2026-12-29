// While PREVIEW is true nothing here can call, email or message anyone.
const PREVIEW = true;
const $$ = (s, r = document) => [...r.querySelectorAll(s)], D = document;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
D.documentElement.classList.add('js');
function toast(t){$$('.toast').forEach(x=>x.remove());const d=D.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;D.body.append(d);setTimeout(()=>d.remove(),3500)}
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href^="mailto:"]');if(a&&PREVIEW){e.preventDefault();toast(a.href.startsWith('tel:')?'Preview only. On the live site this calls 314.488.3557.':'Preview only. On the live site this opens an email.')}});
// menu
const mb=D.querySelector('.mb'),nav=D.querySelector('#nav');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.lastElementChild.textContent=o?'Close':'Menu'};
mb.onclick=()=>menu(!nav.classList.contains('open'));
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}});
D.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('header'))menu(false)});
// preview only: tag every photo that still has to be supplied
const nb=D.querySelector('.nb'),tags=o=>{D.documentElement.classList.toggle('needs',o);nb.setAttribute('aria-pressed',o);nb.textContent=o?'Hide photos needed':'Show photos needed';try{sessionStorage.needs=o?1:''}catch{}};
if(nb){nb.onclick=()=>tags(!D.documentElement.classList.contains('needs'));try{if(sessionStorage.needs)tags(true)}catch{}}
// images settle into place once, when they first come into view
if(!calm&&'IntersectionObserver' in window){const io=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.pic').forEach(p=>{if(!p.matches('.hero .pic,.h-air .pic,.evans-story .pic,.h-fin .pic,.h-con .pic,.h-faq .pic,.unit .pic'))p.classList.add('r');io.observe(p)});$$('.house').forEach(h=>io.observe(h))}
// request form
const f=D.querySelector('form'),need=D.querySelector('#need'),svc=v=>{if(need&&v&&[...need.options].some(o=>o.value===v))need.value=v};
if(f){f.noValidate=true;
const check=i=>{const v=i.value.trim(),no=!v||(i.id==='phone'&&v.replace(/\D/g,'').length<10)||(i.id==='zip'&&!/^\d{5}(-\d{4})?$/.test(v));i.setAttribute('aria-invalid',no);D.getElementById(i.id+'-e').textContent=no?i.dataset.msg:'';return !no};
$$('[required]',f).forEach(i=>i.addEventListener(i.tagName==='SELECT'?'change':'input',()=>{if(i.getAttribute('aria-invalid')==='true')check(i)}));
f.onsubmit=e=>{e.preventDefault();const bad=$$('[required]',f).filter(i=>!check(i)),ok=f.querySelector('.ok');ok.textContent='';if(bad[0])return bad[0].focus();if(PREVIEW)ok.textContent='Preview only. Your request was not sent to anyone.'}}
svc(new URLSearchParams(location.search).get('service'));
// single file version: a hash names either a page or a section inside a page
const pages=$$('.pg');
if(pages.length>1){
D.addEventListener('click',e=>{const a=e.target.closest('a[data-svc]');if(a)svc(a.dataset.svc)});
const show=()=>{const h=location.hash.slice(1);if(h==='main')return;const el=h&&D.getElementById(h),pg=pages.find(p=>p.dataset.p===h)||(el&&el.closest('.pg'))||pages[0];
pages.forEach(p=>p.hidden=p!==pg);D.title=pg.dataset.t;$$('#nav>a').forEach(a=>a.getAttribute('href')==='#'+pg.dataset.p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));menu(false);
if(el&&!el.classList.contains('pg'))requestAnimationFrame(()=>el.scrollIntoView({behavior:'instant'}));else scrollTo({top:0,behavior:'instant'})};
addEventListener('hashchange',show);
// a second press on the link of the current section still goes there
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash&&location.hash!=='#main'){e.preventDefault();show()}});show()}
else addEventListener('load',()=>{const el=location.hash.length>1&&D.getElementById(location.hash.slice(1));if(el)el.scrollIntoView({behavior:'instant'})});
