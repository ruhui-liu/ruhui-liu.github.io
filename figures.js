'use strict';
(function illustrations(){

  // Original, schematic illustrations. The layers are conceptual, not a physical floorplan.
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const box=(x,y,w,h,fill,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
  const pin=(x,y,r,f,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`;
  const line=(d,c,w=1,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const group=(transform,body,extra='')=>`<g transform="${transform}" ${extra}>${body}</g>`;
  const four=fn=>series(4,i=>group(`rotate(${90*i})`,fn(i)));
  const ramp=(id,a,b,c)=>`<linearGradient id="${id}" x2="0.8" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const pattern=(id,w,h,shape)=>`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${shape}</pattern>`;
  const defs=`
    ${ramp('surface','#f5fbff','#d4e8ff','#86b8ff')}
    ${ramp('substrate','#3054ad','#123d99','#022364')}
    ${ramp('memory','#518bff','#1852dc','#0b2a9e')}
    ${ramp('silicon','#81cbff','#3b85fc','#2251d7')}
    ${ramp('rim','#163494','#416dea','#0c2781')}
    ${ramp('pins','#eef9ff','#6da3f2','#b6e8ff')}
    ${pattern('grid',42,21,line('M0 0L42 21M0 21L42 0','#91b2ec',.55))}
    ${pattern('cells',4,4,box(.4,.4,3,3,'#306eff')+box(0,0,.4,4,'#eefaff')+box(0,0,4,.4,'#97d9ff'))}
    ${pattern('array',5,4,box(0,0,1.1,4,'#90d8ff')+box(2,0,.7,4,'#fff')+box(0,0,5,.3,'#bdd5ff'))}
    ${pattern('logic',17,14,line('M0 1h9v5h8M0 5h6v4h6v5M0 11h4v3M12 0v3h5','#7eccff',.65)+pin(9,1,1,'#b0e1ff')+pin(4,11,.85,'#fff'))}
    <radialGradient id="fade"><stop offset=".32" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="wash"><ellipse cx="333" cy="235" rx="360" ry="245" fill="url(#fade)"/></mask>
    <filter id="blur" x="-55%" y="-75%" width="210%" height="250%"><feGaussianBlur stdDeviation="13"/></filter>
    <filter id="soft" x="-30%" y="-35%" width="160%" height="170%"><feGaussianBlur stdDeviation="5"/></filter>`;
  function plane(y,r,h,top,left,right,skin,side){
    const b=2*r*.46,a=2*r*.845, face=(x,fill)=>`<path d="M0 ${y+b}l${x} -${b}v${h}l${-x} ${b}z" fill="${fill}"/>`;
    return group('translate(330 0)',face(-a,left)+face(a,right)+
      (side ? series(2,i=>group(`translate(0 ${y+b}) scale(${i?-1:1} 1) skewY(-28.57)`,series(36,j=>box(j*a/37+5,1.6,a/80,h-3.2,'url(#pins)')))):'')+
      group(`matrix(.845 .46 -.845 .46 0 ${y})`,box(-r,-r,2*r,2*r,top,'stroke="#366be0" stroke-width=".9"')+skin));
  }
  function chip(zh){
    const field=box(0,0,660,470,'url(#grid)','opacity=".52"')+
      group('matrix(.845 .46 -.845 .46 330 300)',four(k=>series(15,i=>{
        let x=(i-7)*14.5,y=166+7*(i%4),dx=(i<7?-1:1)*(10+i%5*6),dy=y+60+i%3*45;
        return line(`M${x} 114V${y}l${dx} ${Math.abs(dx)}V${dy}`,'#82aaff',i%6===0?1.8:.85)+pin(x+dx,dy,2.45,'#fff','stroke="#6799fb" stroke-width="1.3"');
      })));
    const pads=four(()=>series(29,i=>box(-110+7.77*i,-122,4.8,8.5,'url(#pins)','rx=".8"')+pin(-108+i*7.77,-110,1.3,'#a2daff')));
    const fan=four(()=>series(21,i=>{
      const x=(i-10)*10,dx=-.31*x;
      return line(`M${x} -106v7l${dx} ${Math.abs(dx)}V-53`,'#8ed9ff',.85)+pin(x,-106,1.45,'#ecfbff');
    }));
    const bottom=plane(288,126,16,'url(#substrate)','#173476','#071e5b',
      box(-109,-109,218,218,'url(#logic)','opacity=".42"')+pads+fan+box(-78,-78,156,156,'#2351ba','stroke="#9ae9ff"'),true);
    const guides=series(2,k=>group(`translate(330 0) scale(${k?1:-1} 1)`,
      line('M176 130V305M100 171V337M55 203V375','#558cf5',.9,'stroke-dasharray="3 5" opacity=".65"')));
    const compute=plane(211,111,10,'url(#memory)','#1848b8','#0a2c93',
      box(-108,-108,216,216,'url(#logic)','opacity=".72"')+
      four(k=>series(5,i=>box(-94+i*37,-98,30,28,i%2?'#2255cf':'#11389a','stroke="#97dcff"')+
        box(-91+i*37,-95,24,22,'url(#cells)','opacity=".8"'))+
        series(18,i=>line(`M${i*9.5-80} -69v9l${i%2?5:-5} 5v22`,'#a9deff',.8))+
        series(26,i=>box(-99+7.7*i,-108,3.3,4.2,'#d0eaff'))));
    const array=plane(126,99,9,'url(#surface)','#2456c6','#123896',
      box(-95,-95,190,190,'url(#silicon)')+
      four(k=>series(2,i=>series(2,j=>{
        const x=-90+i*42, y=-90+j*42;
        return box(x,y,40,39,'#122f9e','stroke="#d4f9ff" stroke-width="1"')+
          box(x+1.5,y+1.5,37,34,i===j?'url(#memory)':'url(#silicon)')+
          box(x+1.5,y+1.5,37,34,'url(#array)','opacity=".72"')+
          series(3,a=>line(`M${x+2} ${y+9+a*9}h36`,'#142b97',.8))+
          series(6,a=>box(x+2+a*6.1,y+36.5,4,1.5,'#83cdff'));
      }))+
      series(6,i=>line(`M${i*1.7-4.3} -95V-6`,'#c5faff',.9))+
      series(30,i=>box(-91+6*i,-98,3.6,1.8,'#467ff2')))+
      box(-6,-6,12,12,'#e9f7ff','stroke="#195ce2"')+box(-3,-3,6,6,'#174fda'),true);
    const call=(x,y,tx,ty,name,flipped=false)=>{
      const s=flipped?-1:1;
      return line(`M${x} ${y}L${x+s*Math.abs(ty-y)} ${ty}H${tx-s*10}`,'#3a66c2',1.1)+
        pin(x,y,4.8,'white','stroke="#225ade" stroke-width="1"')+pin(x,y,2.35,'#215dec')+
        `<text x="${tx}" y="${ty+4.8}" text-anchor="${flipped?'end':'start'}" class="die-caption">${name}</text>`;
    };
    const balls=series(2,k=>group(`translate(330 0) scale(${k?-1:1} 1)`,series(22,i=>pin(8+i*9.36,424-i*5.10,3.1,'url(#rim)'))));
    return `<svg class="die" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 466" role="img" aria-label="${zh?'存储阵列、计算逻辑和互连的分层示意图':'Exploded schematic of memory arrays, compute logic, and interconnects'}">
      <defs>${defs}</defs><g mask="url(#wash)">${field}</g>
      <path d="M109 313L330 202L551 313L330 439Z" opacity=".26" fill="#3260c8" filter="url(#blur)"/>
      ${balls+bottom+guides}
      <path d="M143 271L330 167L517 271L330 375Z" opacity=".36" fill="#021644" filter="url(#soft)"/>
      ${compute}
      <path d="M164 193L330 101L496 193L330 284Z" opacity=".27" fill="#001053" filter="url(#soft)"/>
      ${array}
      ${call(413,100,503,50,zh?'存储阵列':'Memory array')}
      ${call(188,218,109,162,zh?'计算逻辑':'CIM logic',true)}
      ${call(474,321,542,368,zh?'互连层':'Interconnect')}
      </svg>`;
  }


  const panels={
    anchor(){
      const dots=series(44,i=>{
        const x=i*6+46,val=Math.sin(i*.34)*8+Math.cos(i*.7)*6+Math.sin(i*.12)*11+(i===9?48:i===26?31:i===33?-36:0);
        const c=Math.abs(val)>27?'#1544c6':'#548bf6';
        return line(`M${x} 87v${-val}`,c,3.15)+pin(x,87-val,1.8,c);
      });
      const waves=series(10,k=>{
        let points=Array.from({length:161},(_,i)=>{
          const x=i*2.5,y=84+(k-4.5)*6+(18+Math.sin(i*.039)*12)*Math.sin(i*.105+k*.28)+Math.cos(i*.24+.09*k)*4;
          return (i?'L':'M')+x+','+y.toFixed(2);
        });
        return line(points.join(''),'#4383f5',.8,'opacity=".28"');
      });
      return waves+line('M18 87H342','#658fe3',.7)+dots+
      line('M40 64H94V30H106V67H197V49H209V83H239V125H251V109H320','#1c50c4',1.35,'stroke-dasharray="4 3"')+
      pin(100,30,4,'#fff','stroke="#164cda" stroke-width="2"')+pin(202,49,4,'#fff','stroke="#164cda" stroke-width="2"')+pin(244,125,4,'#fff','stroke="#164cda" stroke-width="2"');
    },
    blin(){
      const links=[],nodes=[];
      const grid=[4,6,5,3].map((n,i)=>Array.from({length:n},(_,j)=>[74+i*70,85+(j-(n-1)/2)*25]));
      grid.forEach((layer,i)=>layer.forEach(([x,y],j)=>{
        if(i<3)grid[i+1].forEach(([u,v],k)=>{
          const on=[2,2,1,1][i]===j&&[2,2,1,1][i+1]===k;
          links.push(line(`M${x} ${y}L${u} ${v}`,'#068785',on?2.4:.8,`opacity="${on?1:.37}"`));
        });
        const on=j===[2,2,1,1][i];
        nodes.push(pin(x,y,on?7:5.25,on?'#078783':'#e1fffb','stroke="#04817e" stroke-width="1.3"')+pin(x,y,2,on?'#fff':'#2ba99d'));
      }));
      const spikes=series(4,j=>line(`M-5 ${47.5+j*25}h${j*7+12}l3 -2l2 -14l4 22l3 -6h12l3 -3l3 -13l2 17h${45-j*7}`,'#118f85',1.1))+
        series(3,j=>line(`M290 ${60+j*25}h${j*8+9}l4 -2l3 -17l3 25l3 -6h9l4 -2l2 -14l3 17h40`,'#077d78',1.2));
      return spikes+links.join('')+nodes.join('');
    },
    edram(){
      const back=series(2,s=>group(`translate(180 0) scale(${s?-1:1} 1)`,series(9,i=>
        line(`M69 ${103-i*6}h${23+i*4}l18 -14h85`,'#9061d9',.85,'opacity=".54"')+pin(92+i*4,103-i*6,1.8,'#9160de'))));
      const grid=series(3,k=>{
        const bits=series(8,i=>series(8,j=>box(i*12-47.4,j*12-47.4,10.4,10.4,(i+j*3+k)%7==1?'#f7f2ff':i<4?'#ab8ded':'#7552c9')));
        const plane=box(-50,-50,100,100,'#f9f7ff','stroke="#6136b2" stroke-width="1.6"');
        return group(`translate(180 ${111-k*26})`,
          `<path d="M-87 0L0 38L87 0v6L0 44L-87 6Z" fill="#6141ae"/><path d="M-87 0L0 38v6L-87 6Z" fill="#9470df"/>`+
          group('matrix(.87 .38 -.87 .38 0 0)',plane+bits));
      });
      return back+grid;
    }
  };
  function thumb(id){
    return `<svg aria-hidden="true" viewBox="0 0 360 172" class="diagram" preserveAspectRatio="xMidYMid meet">${panels[id]()}</svg>`;
  }
  window.Illustrations={chip,thumb};

})();

