/* Home: a quiet list. Reader: one idea per screen, swipe or use the arrow keys. */
const list=(window.SURAHS||[]).slice().sort((a,b)=>a.n-b.n);
const byId=Object.fromEntries(list.map(s=>[s.id,s]));
const AUD={business:'Business',student:'Student',wisdom:'Wisdom',investing:'Investing'};
const app=document.getElementById('app');
const pad=n=>String(n).padStart(2,'0');
const store={get(){try{return JSON.parse(localStorage.getItem('ql-done')||'{}')}catch(e){return {}}},set(o){try{localStorage.setItem('ql-done',JSON.stringify(o))}catch(e){}}};
let cleanup=null;
/* GoatCounter: count.js loads async, so retry for a few seconds if it isn't ready yet. */
function track(path,title,event){let n=0;(function f(){if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'/quran-lessons'+path,title:title,event:!!event});else if(n++<20)setTimeout(f,300);})();}

const STAR='<svg class="st" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="32" cy="32" r="28"/><circle cx="32" cy="32" r="20" stroke-dasharray="2 3"/><path d="M32 6 40 24 58 32 40 40 32 58 24 40 6 32 24 24Z"/><path d="M32 14 36 28 50 32 36 36 32 50 28 36 14 32 28 28Z"/></svg>';
const cover=(s,cls='')=>`<a class="cover ${cls}" href="#${s.id}" style="--a:${s.a}" aria-label="${E(s.en)}: ${E(s.tag)}"><span class="cn">${pad(s.n)}</span><span class="cart" data-art="${s.id}"></span><span class="ca${s.ar.length>7?' lg':''}" lang="ar">${s.ar}</span><span class="ce">${E(s.en)}</span><span class="ct">${E(s.tag)}</span></a>`;
/* Drawings are filled in only when a cover scrolls near the screen, so the home page stays light. */
function fillArt(root){const put=el=>{if(el.dataset.done)return;el.dataset.done=1;const s=byId[el.dataset.art];if(s&&typeof makeArt==='function')el.innerHTML=makeArt(s);};const els=[...root.querySelectorAll('.cart[data-art]')];if(!('IntersectionObserver' in window)){els.forEach(put);return null;}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){put(e.target);io.unobserve(e.target);}}),{rootMargin:'300px 300px'});els.forEach(e=>io.observe(e));return io;}
const SHELVES=[['business','For business','Deals, hiring, honesty and teams'],['investing','For investing','Wealth, giving and what actually grows'],['student','For students','Learning, focus and effort'],['wisdom','For wisdom','Patience, character and perspective']];

function heroHTML(s){return `<div class="hx"><p class="eyebrow">Today</p><h1>${E(s.en)}</h1><p class="htag">${E(s.tag)}</p><p class="haud">${(s.for||[]).map(f=>AUD[f]).join(' &middot; ')}</p>
 <div class="hbtn"><a class="btn" href="#${s.id}">Read this lesson &rarr;</a><button type="button" class="btn ghost" id="another">Show me another</button></div></div><div class="hc"><a class="hart" href="#${s.id}" aria-label="Open ${E(s.en)}"><span class="cart" data-art="${s.id}"></span><span class="hcap" lang="ar">${s.ar}</span></a></div>`;}

function home(){
  if(cleanup){cleanup();cleanup=null;}
  document.title='Quran lessons for work';
  app.removeAttribute('style');app.className='home';
  let cur=list[Math.floor(Date.now()/864e5)%list.length];
  app.innerHTML=`<header class="top2"><span class="mark">Quran lessons</span><span class="mini">${list.length} surahs and counting</span></header>
   <section class="hero" id="hero" style="--a:${cur.a}" aria-live="polite">${heroHTML(cur)}</section>
   ${SHELVES.map(([k,t,sub])=>{const items=list.filter(s=>(s.for||[]).includes(k));return `<section class="shelf" aria-label="${t}"><div class="sh"><div><h2>${t}</h2><p>${sub}</p></div><div class="sa"><button type="button" class="arrow" data-d="-1" aria-label="Scroll ${t} left">&lsaquo;</button><button type="button" class="arrow" data-d="1" aria-label="Scroll ${t} right">&rsaquo;</button></div></div><div class="rail" tabindex="0">${items.map(s=>cover(s)).join('')}</div></section>`;}).join('')}
   <section class="shelf"><button type="button" class="btn ghost" id="showall" aria-expanded="false">Show all ${list.length} surahs</button><div class="all" id="all" hidden>${list.map(s=>cover(s)).join('')}</div></section>
   <p class="note">Personal reflections, not tafsir, a fatwa or financial advice.</p>`;
  const hero=document.getElementById('hero');let io=fillArt(app);
  const wire=()=>{document.getElementById('another').onclick=()=>{let n;do{n=list[Math.floor(Math.random()*list.length)];}while(n===cur&&list.length>1);cur=n;hero.classList.add('swap');hero.style.setProperty('--a',n.a);setTimeout(()=>{hero.innerHTML=heroHTML(n);wire();if(io)io.disconnect();io=fillArt(app);hero.classList.remove('swap');},220);};};wire();
  app.querySelectorAll('.sa .arrow').forEach(b=>b.onclick=()=>{const r=b.closest('.shelf').querySelector('.rail');r.scrollBy({left:+b.dataset.d*r.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
  const sb=document.getElementById('showall'),al=document.getElementById('all');
  sb.onclick=()=>{const o=al.hidden;al.hidden=!o;if(o){if(io)io.disconnect();io=fillArt(app);}sb.setAttribute('aria-expanded',String(o));sb.textContent=o?'Hide the full list':'Show all '+list.length+' surahs';};
  window.scrollTo(0,0);
  track('/','Quran lessons: home');
}

function reader(s){
  if(cleanup){cleanup();cleanup=null;}
  document.title=s.en+' · Quran lessons';
  const i=list.indexOf(s),prev=list[i-1],next=list[i+1];
  const fig=typeof s.fig==='string'?s.fig:D[s.fig.type](s.fig,s.id);
  const done=store.get();
  const S=[];
  S.push(`<div class="art">${typeof makeArt==='function'?makeArt(s):''}</div><p class="eyebrow">Surah ${s.n} &middot; page ${s.pg}</p><h1 class="arh" lang="ar">${s.ar}</h1><h2>${E(s.en)}</h2><p class="tag">${E(s.tag)}</p><p class="aud">${(s.for||[]).map(f=>AUD[f]).join(' &middot; ')}</p>`);
  S.push(`<p class="intro">${E(s.intro)}</p><p class="kick">${E(s.figT)}</p><figure class="fig">${fig}</figure>`);
  s.L.forEach((l,k)=>S.push(`<p class="eyebrow">Lesson ${k+1} of ${s.L.length}</p><h2 class="lt">${E(l[0])}</h2><p class="txt">${E(l[1])}</p><p class="ayah" lang="ar">${l[3]}</p><p class="ref">${s.en} ${l[2]}</p>`));
  S.push(`<p class="eyebrow">Start today</p><ul class="todo">${s.todo.map((t,k)=>{const [txt,ar,rf]=Array.isArray(t)?t:[t];const id=s.id+'-'+k;return `<li><label><input type="checkbox" id="${id}" ${done[id]?'checked':''}><span>${E(txt)}${ar?`<span class="ayah sm" lang="ar">${ar}</span><span class="ref">${s.en} ${rf}</span>`:''}</span></label></li>`;}).join('')}</ul>`);
  S.push(`<p class="close">${E(s.close)}</p><div class="nav2">${next?`<a class="btn" href="#${next.id}">Next: ${E(next.en)} &rarr;</a>`:''}<a class="btn ghost" href="#">All surahs</a></div>`);
  const N=S.length;
  app.className='reader';app.style.setProperty('--a',s.a);
  app.innerHTML=`<div class="bar"><a class="back" href="#" aria-label="All surahs">&larr; All surahs</a><span class="cnt" id="cnt" aria-live="polite">1 / ${N}</span></div>
   <div class="scroller" id="sc" tabindex="0" aria-label="${E(s.en)} lessons">${S.map((h,k)=>`<section class="slide ${k===0?'opening':''}" role="group" aria-roledescription="slide" aria-label="${k+1} of ${N}">${h}</section>`).join('')}</div>
   <div class="foot"><button type="button" class="arrow" id="pv" aria-label="Previous">&lsaquo;</button><div class="seg" aria-hidden="true">${S.map(()=>'<i></i>').join('')}</div><button type="button" class="arrow" id="nx" aria-label="Next">&rsaquo;</button></div>`;
  const sc=document.getElementById('sc'),segs=[...app.querySelectorAll('.seg i')],cnt=document.getElementById('cnt'),pv=document.getElementById('pv'),nx=document.getElementById('nx');
  let idx=0,fin=false;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const go=k=>{k=Math.max(0,Math.min(N-1,k));sc.scrollTo({left:k*sc.clientWidth,behavior:rm?'auto':'smooth'});};
  const upd=()=>{idx=Math.round(sc.scrollLeft/Math.max(1,sc.clientWidth));segs.forEach((e,k)=>e.className=k<=idx?'on':'');cnt.textContent=(idx+1)+' / '+N;if(idx===N-1&&!fin){fin=true;track('/'+s.id+'/finished',s.en+' finished',true);}pv.disabled=idx===0;nx.disabled=idx===N-1;};
  sc.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});
  pv.onclick=()=>go(idx-1);nx.onclick=()=>go(idx+1);
  segs.forEach((e,k)=>{e.parentNode.onclick=null;});
  const key=e=>{if(e.target.closest('input'))return;if(e.key==='ArrowRight'){e.preventDefault();go(idx+1);}else if(e.key==='ArrowLeft'){e.preventDefault();go(idx-1);}else if(e.key==='Escape'){location.hash='';}};
  document.addEventListener('keydown',key);
  const rs=()=>sc.scrollTo({left:idx*sc.clientWidth,behavior:'auto'});addEventListener('resize',rs);
  app.querySelectorAll('.todo input').forEach(c=>c.addEventListener('change',()=>{const d=store.get();if(c.checked)d[c.id]=1;else delete d[c.id];store.set(d);}));
  cleanup=()=>{document.removeEventListener('keydown',key);removeEventListener('resize',rs);};
  upd();sc.focus({preventScroll:true});
  track('/'+s.id,s.en);
}

function missing(){app.className='home';app.innerHTML='<header class="hh"><h1>Files are missing</h1></header><p class="note">The page loaded but the surah data did not. In your repository, check that the <b>data</b> folder is at the top level and holds batch1.js, batch2.js, batch3.js and batch4.js, and that index.html, style.css, app.js and diagrams.js sit beside it.</p>';}
function route(){if(!list.length||typeof D==='undefined'){missing();return;}const s=byId[location.hash.slice(1)];if(s)reader(s);else home();}
addEventListener('hashchange',route);route();
