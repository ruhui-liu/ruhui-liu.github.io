'use strict';
// Original, conceptual top view of a planar compute-in-memory die.

globalThis.Draw = (()=>{
 const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
 const r=(x,y,w,h,c,a="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${a}/>`;
 const c=(x,y,z,f,a="")=>`<circle cx="${x}" cy="${y}" r="${z}" fill="${f}" ${a}/>`;
 const p=(d,s,w=1,a="",f="none")=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${a}/>`;
 const g=(t,k,a="")=>`<g transform="${t}" ${a}>${k}</g>`;
 const use=(id,x=0,y=0,a='')=>`<use href="#${id}" x="${x}" y="${y}" ${a}/>`;
 const rot=(n,fn)=>rep(n,i=>g(`rotate(${i*360/n})`,fn(i)));
 const pat=(id,w,h,k)=>`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${k}</pattern>`;
 const sv=(box,data,cls="")=>`<svg class="${cls}" viewBox="${box}" xmlns="http://www.w3.org/2000/svg" width="100%" aria-hidden="true">${data}</svg>`;
 const m=(n,k)=>Number((Math.sin(n*97.387+204.1234*k)*404.57+500)%1);
 const serif=(s,x,y,color,fs=13,attr='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${fs}" ${attr}>${s}</text>`;
 
function plate(){
 const ink='#31291f',light='#71675c',warm='#a83d22',ochre='#d5976a',paper='#faf8f1',shade='#f0e8d9';
 const outline=(x,y,w,h,k=ink,t=1,fill=paper,st='')=>r(x,y,w,h,fill,`stroke="${k}" stroke-width="${t}" ${st}`);
 const rot4=(fn)=>rot(4,fn);
 const wires=(n,x,y,d,h,color,t=.78)=>rep(n,j=>p(`M${x+j*d} ${y}v${h}`,color,t));
 const pin=(x,y,rad=2.1,clr=ink)=>c(x,y,rad,paper,`stroke="${clr}" stroke-width="1.1"`);
 const part=(num,inner)=>`<g class="tier ${['one','two','three'][num-1]}" data-region="${num}">${inner}</g>`;
 const defs=pat('linefill',3.7,5,p('M.8 0V5',ink,.74)+p('M2 0V5',light,.22))+
  pat('fillgrid',6,6,r(0,0,6,6,'#f5f0e6')+p('M.6 0V6M3.6 0V6',ink,.9)+p('M0 2.5H6',ink,.52))+
  pat('thinred',3.5,5,p('M.9 0V5',warm,1.35))+
  pat('salt',5,5,c(1.8,1.8,.64,ink))+
  pat('diag',5,5,p('M-1 4L4 -1M0 8L8 0M3 7L7 3',ink,.78))+
  pat('pmetal',24,16,r(0,0,24,16,'#f6ebdb')+r(0,1,12,3,warm)+r(15,1,8,4,'url(#thinred)')+p('M1 6h12l2 2h8M2 14V9h10v5H8m6-3h9v4',warm,1)+c(5,12,1.4,warm))+
  `<g id="die-pad">${outline(-4.8,-4.8,9.6,9.6,ink,.82)}${outline(-3.3,-3.3,6.6,6.6,light,.46,'url(#diag)')}${r(-1,-1,2,2,ink)}</g>
  <g id="die-array">${outline(0,0,65,44,ink,1)}
   ${r(1.5,1.5,62,36,'url(#fillgrid)')}${r(1.5,39,62,3.5,'url(#linefill)')}
   ${rep(3,n=>p(`M1 ${10+n*9}h63`,light,.75))}${p('M32.5 1V38M1 38H64',ink,.85)}
  </g>
  <g id="cim-tile">${outline(0,0,67,28,warm,1.15)}
   ${rep(8,j=>outline(1.8+j*8,1.7,6.8,13.7,warm,.65,j%3?'url(#thinred)':warm))}
   ${r(1.7,16.5,63,9.7,'url(#pmetal)')}${p('M2 20H65',warm,.65)}
  </g>
  <g id="die-port">${outline(-1.5,-1.5,3,3,warm,.7,paper)}${c(0,0,.72,warm)}</g>
  <g id="mark-ref">${p('M-5 0H5M0 -5V5',light,.75)}</g>
  <clipPath id="lens"><circle r="72"/></clipPath>`;
 const braces=rot4(()=>p('M-215 -168v-47h47M-192 -211H192',light,.65,'stroke-dasharray="1.5 3"')+use('mark-ref',-215,-215)+use('mark-ref',0,-211)+use('mark-ref',215,0));
 const frame=outline(-202,-202,404,404,ink,1.55)+outline(-199,-199,398,398,ink,.86)+outline(-182,-182,364,364,ink,1.12,'url(#salt)')+outline(-178,-178,356,356,ink,1.24,paper)+
  rot4(()=>use('die-pad',-190,-190)+rep(30,j=>use('die-pad',-178.5+j*12.3,-190)));
 const pads=rot4(()=>rep(30,j=>{
  let a=-178.5+j*12.3,q=3+(j%4);
  return p(`M${a-2} -185v${q}l2 2v16M${a+2} -185v${q+2}l2 2v14`,ink,.61)
 })+p('M-178 -176H178M-178 -174H178',light,.6));
 const quadrant=(signx,signy,arr)=>g(`scale(${signx} ${signy})`,arr);
 const four=fn=>rep(4,j=>quadrant(j%2===0?1:-1,j<2?1:-1,fn(j)));
 const array=four(()=>outline(16,52,142,122,ink,1,shade)+
  rep(2,k=>rep(2,j=>use('die-array',19+69*k,59+47*j)))+
  outline(19,154,134,16,ink,.73,'url(#linefill)')+
  rep(11,j=>r(21+j*12,156,9,3,ink))+
  rep(8,j=>p(`M${19+j*17} 153v17`,ink,.65))+
  p('M19 164h134M19 157h134M19 56h135',ink,.7));
 const alu=four(()=>outline(16,14,142,36,warm,1.1,'#f5e7d7')+
  use('cim-tile',18,17)+use('cim-tile',88,17)+
  rep(17,j=>p(`M${22+j*8} 45v9`,warm,.65))+
  outline(160,14,13.6,160,warm,.9,'url(#pmetal)')+p('M160 51h14M160 105h14M160 151h14',paper,1.8));
 const buses=rot4(()=>wires(9,-9.2,13,2.3,162,ink,.78)+
  rep(4,k=>rep(2,i=>{let sign=i?1:-1;return p(`M${sign*(2+k*2)} 172V${154-k*14}l${sign*(9-k*2)} ${-9+2*k}h${sign*5}`,k%2?warm:ink,1)}))+
  rep(10,k=>p(`M${-9+2*k} 173V42`,k%3?ink:warm,.4))+
  rectbus())+outline(-12,-12,24,24,ink,1,'url(#diag)')+outline(-8,-8,16,16,warm,1.1,'url(#thinred)');
 function rectbus(){return outline(160,-9,13,18,ink,1,'url(#diag)')}
 const die=g('translate(257 239)',braces+frame+part(1,array)+part(2,alu)+part(3,pads+buses));
 const zoom=part(1,g('translate(558 105)',
   c(0,0,79,paper,`stroke="${ink}" stroke-width="1.35"`)+c(0,0,76,paper,`stroke="${ink}" stroke-width=".65"`)+
   `<g clip-path="url(#lens)">`+r(-78,-78,156,156,paper)+
    rep(7,j=>rep(7,k=>{
      let x=(j-3)*27,y=(k-3)*21,selected=j===3&&k===3;
      return outline(x-8.5,y-5.7,17,11.4,selected?warm:ink,1.1,selected?'#f4d6bb':'url(#salt)')+
       p(`M${x-12} ${y}h3.5m17 0h3.5M${x} ${y-6}v-4.5`,selected?warm:ink,.95);
    }))+
    rep(7,j=>{let x=(j-3)*27,y=(j-3)*21;return p(`M${x-12} -78v156M${x+12} -78v156`,j===3?warm:ink,j===3?1.9:1.1)+p(`M-76 ${y-10}h152`,j===3?warm:ink,j===3?1.85:1)})+
    outline(-8.5,-5.7,17,11.4,warm,1.45,warm)+r(-3.5,-2,7,4,paper)+use('die-port',-12,0)+use('die-port',12,0)+
    `</g>`+c(0,0,72,'none',`stroke="${ink}" stroke-width="1"`))+
    p('M368 113 521 35M369 135 535 180',warm,.95,'stroke-dasharray="4 3"')+
    c(363,124,13,'none',`stroke="${paper}" stroke-width="4"`)+c(363,124,13,'none',`stroke="${warm}" stroke-width="1.9"`)+c(363,124,2.6,warm));
 const note=(num,path,x,y,dx,dy,k)=>part(num,p(path,paper,3.6)+p(path,k,1.1)+c(x,y,3.4,k,`stroke="${paper}" stroke-width="1"`)+c(dx,dy,13.1,paper,`stroke="${k}" stroke-width="1.15"`)+serif('i'.repeat(num),dx,dy+5.5,k,17,'font-family="Georgia" font-style="italic" text-anchor="middle"'));
 const legends=note(1,'M559 185v21',559,185,559,218,ink)+
  note(2,'M363 269h121l46 46h29',363,269,559,315,warm)+
  note(3,'M257 340v24l65 65h237',257,340,559,429,ink);
 return sv('0 0 660 482',`<defs>${defs}</defs>`+die+zoom+legends,'plate');
}
return {plate};
})();
