(()=>{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const S=window.SHOP;
$$('[data-cfg]').forEach(e=>e.textContent=S[e.dataset.cfg]);
$$('[data-tel]').forEach(a=>a.href='tel:+254'+S.phone.replace(/\D/g,'').replace(/^(254|0)/,''));
$$('a[href*="wa.me/"]').forEach(a=>a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+S.whatsapp));
$$('.yr').forEach(e=>e.textContent=new Date().getFullYear());

const burger=$('.burger'), nav=$('.nav nav');
const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>menu(!nav.classList.contains('open'));
$$('a',nav).forEach(a=>a.onclick=()=>menu(false));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -40px'});
$$('.reveal').forEach(e=>io.observe(e));

const top=$('.top');
addEventListener('scroll',()=>top.classList.toggle('show',scrollY>600),{passive:true});
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});

const hero=$('.hero');
if(hero){
  const slides=$$('.slide',hero), dots=$('.dots',hero); let i=0,t;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go=n=>{i=(n+slides.length)%slides.length;
    slides.forEach((s,k)=>{s.classList.toggle('on',k===i);s.inert=k!==i});
    $$('button',dots).forEach((d,k)=>d.setAttribute('aria-current',k===i));
    clearTimeout(t); if(!still&&!document.hidden)t=setTimeout(()=>go(i+1),6000)};
  slides.forEach((_,k)=>{const b=document.createElement('button');b.type='button';b.ariaLabel='Slide '+(k+1);b.onclick=()=>go(k);dots.append(b)});
  $('.prev',hero).onclick=()=>go(i-1); $('.next',hero).onclick=()=>go(i+1);
  let x=null; hero.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
  hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(i+(d<0?1:-1))});
  document.addEventListener('visibilitychange',()=>go(i));
  go(0);
}

const dlg=$('#quick');
document.addEventListener('click',e=>{
  const c=e.target.closest('.card'); if(!c||e.target.closest('a'))return;
  if(!e.target.closest('.ph'))return;
  const im=$('img',c);
  $('.qimg img',dlg).src=im.src; $('.qimg img',dlg).alt=im.alt;
  $('.qtxt',dlg).innerHTML=$('.info',c).innerHTML+'<small>Ref '+c.dataset.ref+' · Visit us to try it on.</small>';
  dlg.showModal();
});
$('.x',dlg).onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

const q=$('#q');
if(q){
  const cards=$$('.grid.all .card'), feat=$('#feat'), chips=$$('.chips button');
  const params=new URLSearchParams(location.search);
  let cat=params.get('cat')||'all';
  let limit=24;
  const run=()=>{
    const term=q.value.trim().toLowerCase(); let n=0;
    cards.forEach(c=>{
      const d=c.dataset;
      const hay=(d.name+' '+d.desc+' '+d.ref+' '+$('.sw',c).ariaLabel+' '+$('.cat',c).textContent).toLowerCase();
      const ok=(cat==='all'||(d.g+' '+d.c).split(' ').includes(cat))
        &&(!feat.value||d.f.split(' ').includes(feat.value))&&term.split(/\s+/).every(w=>hay.includes(w));
      c.hidden=!ok||n>=limit; if(ok){n++;c.classList.add('in')}
    });
    chips.forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===cat));
    $('#count').textContent=n+(n===1?' style':' styles'); $('#none').hidden=n>0; $('#more').hidden=n<=limit;
  };
  chips.forEach(b=>b.onclick=()=>{cat=b.dataset.cat;limit=24;run()});
  q.oninput=feat.onchange=()=>{limit=24;run()}; $('#more').onclick=()=>{limit+=24;run()}; run();
  if(params.has('cat'))$('#shop').scrollIntoView();
}

const f=$('#cform');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
  const m=`Hello TITAN OPTICS, my name is ${d.get('name')} (${d.get('phone')}). I am interested in: ${d.get('topic')}. ${d.get('msg')}`;
  open('https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(m),'_blank','noopener')};
})();
