/* Pencil-sketch art. makeArt(surah) returns an inline SVG; ART[id] holds each scene (400 x 300). */
const ART={};
const ELL=(cx,cy,rx,ry)=>`M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;

function makeArt(s){
  const scene=ART[s.id];if(!scene)return '';
  let seed=0;for(const c of s.id)seed=(seed*31+c.charCodeAt(0))%233280;
  const r=()=>(seed=(seed*9301+49297)%233280)/233280;
  const j=n=>(r()-.5)*2*n;
  const out=[],defs=[];let ci=0;
  const G='#2b2927',id=s.id;
  const stroke=(d,w,o)=>`<path d="${d}" fill="none" stroke="${G}" stroke-width="${w.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity="${o.toFixed(2)}" transform="translate(${j(.6).toFixed(2)} ${j(.6).toFixed(2)})"/>`;
  const a={
    p(d,w=1.2,o=.85){out.push(stroke(d,w,o));out.push(stroke(d,w*.55,o*.7));},
    l(x1,y1,x2,y2,w,o){a.p(`M${x1} ${y1}L${x2} ${y2}`,w,o);},
    tone(d,o=.25,blur=6){out.push(`<path d="${d}" fill="${G}" opacity="${o}" filter="url(#bl${id})"/>`);},
    fill(d,o=.8){out.push(`<path d="${d}" fill="${G}" opacity="${o}"/>`);},
    hatch(d,ang=-50,gap=5,w=.7,o=.5){const k='c'+id+(ci++);defs.push(`<clipPath id="${k}"><path d="${d}"/></clipPath>`);
      const rad=ang*Math.PI/180,dx=Math.cos(rad),dy=Math.sin(rad),nx=-dy,ny=dx,D=260;let q='';
      for(let t=-D;t<D;t+=gap){const tt=t+j(gap*.25),cx=200+nx*tt,cy=150+ny*tt,len=D*(.8+r()*.2);q+=`M${(cx-dx*len).toFixed(1)} ${(cy-dy*len).toFixed(1)}L${(cx+dx*len).toFixed(1)} ${(cy+dy*len).toFixed(1)}`;}
      out.push(`<g clip-path="url(#${k})"><path d="${q}" fill="none" stroke="${G}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/></g>`);},
    glow(cx,cy,rad,o=.35){o*=.8;out.push(`<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${s.a}" opacity="${o}" filter="url(#bg${id})"/>`);},
    stars(n,y0=10,y1=130){for(let i=0;i<n;i++){const x=10+r()*380,y=y0+r()*(y1-y0),z=.8+r()*2.2;out.push(`<path d="M${x-z} ${y}L${x+z} ${y}M${x} ${y-z}L${x} ${y+z}" stroke="${G}" stroke-width=".8" opacity="${(.4+r()*.5).toFixed(2)}" stroke-linecap="round"/>`);}},
    grass(x0,x1,y,n=40,h=9){let q='';for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),hh=h*(.4+r()*.8);q+=`M${x.toFixed(1)} ${y}q${j(2).toFixed(1)} ${-hh/2} ${j(3).toFixed(1)} ${-hh}`;}out.push(`<path d="${q}" fill="none" stroke="${G}" stroke-width=".9" opacity=".6" stroke-linecap="round"/>`);},
    rays(cx,cy,r1,r2,n,a0,a1,w=.8,o=.45){let q='';for(let i=0;i<n;i++){const t=(a0+(a1-a0)*i/Math.max(1,n-1))*Math.PI/180,rr=r1+j(4),r3=r2*(.75+r()*.25);q+=`M${(cx+Math.cos(t)*rr).toFixed(1)} ${(cy+Math.sin(t)*rr).toFixed(1)}L${(cx+Math.cos(t)*r3).toFixed(1)} ${(cy+Math.sin(t)*r3).toFixed(1)}`;}out.push(`<path d="${q}" fill="none" stroke="${G}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`);},
    moon(cx,cy,rad){const d=`M${cx} ${cy-rad}A${rad} ${rad} 0 1 0 ${cx} ${cy+rad}A${rad*.74} ${rad*.74} 0 1 1 ${cx} ${cy-rad}Z`;a.p(d,1.3,.9);a.tone(d,.2,3);},
    fig(x,y,h,o=.9){const d=`M${x-h*.17} ${y}L${x-h*.1} ${y-h*.6}Q${x} ${y-h*.7} ${x+h*.1} ${y-h*.6}L${x+h*.17} ${y}Z`;a.fill(d,o*.75);a.p(d,1,o);a.fill(ELL(x,y-h*.78,h*.085,h*.095),o);},
    tree(x,y,h,depth=4){const br=(x0,y0,len,ang,d,w)=>{if(d===0||len<4)return;const x1=x0+Math.cos(ang)*len,y1=y0+Math.sin(ang)*len;a.p(`M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`,w,.8);br(x1,y1,len*.72,ang-.45+j(.2),d-1,w*.7);br(x1,y1,len*.7,ang+.4+j(.2),d-1,w*.7);if(d>2&&r()>.5)br(x1,y1,len*.55,ang+j(.3),d-1,w*.6);};br(x,y,h*.34,-Math.PI/2,depth,2.2);},
    palm(x,y,h,lean=10){const tx=x+lean,ty=y-h;a.p(`M${x-3} ${y}Q${x+lean*.2} ${y-h*.5} ${tx-2} ${ty}`,1.4,.9);a.p(`M${x+3} ${y}Q${x+lean*.2+5} ${y-h*.5} ${tx+2} ${ty}`,1.4,.9);
      for(let i=0;i<7;i++){const t=-Math.PI+i*Math.PI/6,len=h*.42;const ex=tx+Math.cos(t)*len,ey=ty+Math.sin(t)*len*.55+len*.35;a.p(`M${tx} ${ty}Q${tx+Math.cos(t)*len*.6} ${ty-len*.3} ${ex.toFixed(1)} ${ey.toFixed(1)}`,1.2,.85);}},
    hex(cx,cy,rad){const q=[];for(let i=0;i<6;i++){const t=(i*60-30)*Math.PI/180;q.push(`${(cx+Math.cos(t)*rad).toFixed(1)} ${(cy+Math.sin(t)*rad).toFixed(1)}`);}return 'M'+q.join('L')+'Z';},
    camel(x,y,k){const body=ELL(x,y-30*k,26*k,11*k);a.fill(body,.55);a.p(body,1,.9);a.fill(ELL(x-4*k,y-43*k,7*k,6*k),.6);
      a.p(`M${x+20*k} ${y-34*k}Q${x+32*k} ${y-52*k} ${x+38*k} ${y-60*k}`,2*k+.6,.9);a.fill(ELL(x+43*k,y-61*k,8*k,3.6*k),.85);
      [[-18,0],[-9,3],[10,0],[19,3]].forEach(([dx,dz])=>a.l(x+dx*k,y-22*k,x+(dx+dz*.3)*k,y,1.4*k+.4,.85));a.p(`M${x-26*k} ${y-32*k}q${-6*k} ${10*k} ${-3*k} ${22*k}`,1,.8);},
  };
  scene(a);
  const svg=`<svg viewBox="0 0 400 300" role="img" aria-label="Pencil sketch for ${s.en}" class="pencil">
  <defs><filter id="pw${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="3.4" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.7 0 0 0 .02" result="ga"/><feComposite in="d" in2="ga" operator="in"/></filter>
  <filter id="bl${id}" filterUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="500"><feGaussianBlur stdDeviation="7"/></filter><filter id="bg${id}" filterUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="500"><feGaussianBlur stdDeviation="22"/></filter>
  <radialGradient id="vg${id}" cx="50%" cy="50%" r="62%"><stop offset="55%" stop-color="#fff"/><stop offset="100%" stop-color="#000"/></radialGradient><mask id="mk${id}"><rect width="400" height="300" fill="url(#vg${id})"/></mask>${defs.join('')}</defs>
  <g mask="url(#mk${id})"><g filter="url(#pw${id})">${out.join('')}</g></g></svg>`;
  return svg;
}
