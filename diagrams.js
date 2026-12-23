/* Renders every surah card from window.SURAHS (filled by data/*.js). */
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const X=(x,y,t,c='',extra='')=>`<text x="${x}" y="${y}" class="${c}" text-anchor="middle" ${extra}>${E(t)}</text>`;
const MK=id=>`<defs><marker id="m${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8" fill="none" stroke="#1d1b18" stroke-width="1.3"/></marker></defs>`;

/* Diagram templates. Each takes a short spec and returns an inline SVG. */
const D={
 flow(d,id){const n=d.steps.length,gap=34,w=(600-gap*(n-1))/n;let o=`<svg viewBox="0 0 640 170" role="img" aria-label="${E(d.steps.map(s=>s[0]).join(', then '))}">${MK(id)}`;
  d.steps.forEach((s,i)=>{const x=20+i*(w+gap),last=i===n-1;
   o+=`<rect x="${x}" y="36" width="${w}" height="60" rx="3" ${last?'fill="var(--a)"':'fill="none" stroke="var(--a)" stroke-width="1.6"'}/>`;
   o+=X(x+w/2,72,s[0],last?'t b w':'t');
   if(s[1])o+=X(x+w/2,120,s[1],'t s i');
   if(!last)o+=`<line x1="${x+w+3}" y1="66" x2="${x+w+gap-3}" y2="66" stroke="#1d1b18" stroke-width="1.3" marker-end="url(#m${id})"/>`;});
  return o+'</svg>';},
 steps(d){const n=d.steps.length,w=600/n;let o=`<svg viewBox="0 0 640 220" role="img" aria-label="${E(d.steps.map(s=>s[0]).join(', '))}"><line x1="20" y1="170" x2="620" y2="170" stroke="#1d1b18" stroke-width="1.5"/>`;
  d.steps.forEach((s,i)=>{const h=40+i*(100/Math.max(1,n-1)),x=20+i*w,op=(.25+.75*i/Math.max(1,n-1)).toFixed(2);
   o+=`<rect x="${x}" y="${170-h}" width="${w}" height="${h}" class="a" fill-opacity="${op}"/>`;
   o+=X(x+w/2,160,s[0],'t b'+(i>=n/2?' w':''));
   if(s[1])o+=X(x+w/2,196,s[1],'t s');});
  return o+'</svg>';},
 bars(d){return `<svg viewBox="0 0 640 230" role="img" aria-label="${E(d.l[1])} versus ${E(d.r[1])}"><line x1="40" y1="180" x2="600" y2="180" stroke="#1d1b18" stroke-width="1.5"/>
 <rect x="150" y="146" width="90" height="34" fill="none" stroke="var(--a)" stroke-width="1.6" stroke-dasharray="4 3"/><rect x="400" y="40" width="90" height="140" class="a"/>
 ${X(195,136,d.l[0],'t s')}${X(445,30,d.r[0],'t i')}${X(195,206,d.l[1],'t b')}${X(445,206,d.r[1],'t b')}${X(195,224,d.l[2]||'','t s')}${X(445,224,d.r[2]||'','t s')}</svg>`;},
 spectrum(d){const xs=[[20,170],[190,260],[450,170]];let o=`<svg viewBox="0 0 640 200" role="img" aria-label="${E(d.segs.map(s=>s[1]).join(', '))}">`;
  d.segs.forEach((s,i)=>{const [x,w]=xs[i];o+=`<rect x="${x}" y="70" width="${w}" height="26" ${i===1?'class="a"':'fill="none" stroke="var(--a)" stroke-width="1.6"'}/>`+X(x+w/2,62,s[0],'t i')+X(x+w/2,122,s[1],'t b')+X(x+w/2,142,s[2]||'','t s');});
  return o+X(320,176,d.ref||'','t s')+'</svg>';},
 curve(d){return `<svg viewBox="0 0 640 230" role="img" aria-label="${E(d.start)}, ${E(d.dip)}, ${E(d.end)}"><line x1="20" y1="190" x2="620" y2="190" stroke="#1d1b18" stroke-width="1.5"/>
 <path d="M30 110 C110 100 150 160 230 165 C330 170 430 90 610 40" fill="none" stroke="var(--a)" stroke-width="2.4"/>
 <circle cx="30" cy="110" r="5" class="a"/><circle cx="230" cy="165" r="5" fill="#f5f3ef" stroke="var(--a)" stroke-width="2"/><circle cx="610" cy="40" r="5" class="a"/>
 <text x="30" y="90" class="t s" text-anchor="start">${E(d.start)}</text>${X(230,214,d.dip,'t i')}<text x="610" y="24" class="t s" text-anchor="end">${E(d.end)}</text></svg>`;},
 pillars(d){const n=d.items.length,x0=120,x1=520,gap=n>1?(x1-x0)/(n-1):0;let o=`<svg viewBox="0 0 640 250" role="img" aria-label="${E(d.roof)}: ${E(d.items.join(', '))}"><polygon points="70,72 320,22 570,72" class="a"/>${X(320,62,d.roof,'t w i')}`;
  d.items.forEach((t,i)=>{const cx=n>1?x0+i*gap:320;o+=`<rect x="${cx-15}" y="80" width="30" height="104" fill="none" stroke="var(--a)" stroke-width="1.8"/>`+X(cx,208,t,'t b');});
  return o+`<line x1="50" y1="184" x2="590" y2="184" stroke="#1d1b18" stroke-width="1.5"/>${X(320,236,d.base||'','t s i')}</svg>`;},
 arc(d,id){const [a,b,c]=d.nodes;return `<svg viewBox="0 0 640 230" role="img" aria-label="${E(a[0])}, ${E(b[0])}, ${E(c[0])}">
 <defs><marker id="m${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8" fill="none" stroke="var(--a)" stroke-width="1.4"/></marker></defs>
 <line x1="40" y1="160" x2="600" y2="160" stroke="#1d1b18" stroke-width="1.5"/><circle cx="70" cy="160" r="8" class="a"/><circle cx="290" cy="160" r="8" class="a"/><circle cx="570" cy="160" r="8" class="a"/>
 <path d="M296 150 C360 40 480 40 560 148" fill="none" stroke="var(--a)" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#m${id})"/>
 ${X(70,190,a[0],'t b')}${X(290,190,b[0],'t b')}${X(570,190,c[0],'t b')}${X(70,209,a[1]||'','t s')}${X(290,209,b[1]||'','t s')}${X(570,209,c[1]||'','t s')}${X(430,52,d.arc,'t i a')}</svg>`;},
 venn(d){return `<svg viewBox="0 0 640 210" role="img" aria-label="${E(d.l)} and ${E(d.r)} meet in ${E(d.mid)}"><g stroke="var(--a)" stroke-width="1.6"><circle cx="270" cy="105" r="72" class="a" fill-opacity=".10"/><circle cx="370" cy="105" r="72" class="a" fill-opacity=".10"/></g>
 ${X(225,100,d.l,'t')}${X(415,100,d.r,'t')}<path d="M320 60 320 150" stroke="var(--a)" stroke-width="1.2" stroke-dasharray="3 4"/>${X(320,196,d.mid,'t i a')}
 ${X(60,95,d.sl[0],'t s')}${X(60,115,d.sl[1],'t s')}${X(580,95,d.sr[0],'t s')}${X(580,115,d.sr[1],'t s')}</svg>`;},
 compare(d,id){const p=(x,fill,s)=>`<rect x="${x}" y="30" width="270" height="130" rx="3" ${fill?'fill="var(--a)"':'fill="none" stroke="var(--a)" stroke-width="1.6"'}/>`+X(x+135,66,s[0],'t b'+(fill?' w':''))+X(x+135,104,s[1],'t'+(fill?' w':''))+X(x+135,132,s[2]||'','t'+(fill?' w':'')+' i');
  return `<svg viewBox="0 0 640 200" role="img" aria-label="${E(d.l[0])} versus ${E(d.r[0])}">${MK(id)}${p(20,false,d.l)}${p(350,true,d.r)}<line x1="296" y1="95" x2="344" y2="95" stroke="#1d1b18" stroke-width="1.3" marker-end="url(#m${id})"/>${X(320,188,d.ref||'','t s')}</svg>`;}
};

