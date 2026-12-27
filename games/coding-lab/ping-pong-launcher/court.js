/* Target Rally · The machine is drawn from individual beams, pins, axles,
   wheels, cables and the launch channel. All coordinates are local to the court. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const blue=['#b8ffff','#26deff','#00abed','#075f9e','#073d62'];
  const yellow=['#fff5a2','#ffdf32','#ffbc03','#e58104','#965406'];
  const pink=['#ffabe4','#ff42b7','#ee078b','#a8035d','#640846'];
  const ivory=['#fff','#f9fdff','#dce9f0','#93acc2','#496580'];
  const black=['#7190a7','#26445c','#0c1e30','#030e1c','#020a11'];
  let c;
  const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
  function path(points){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  }
  function poly(a,f){path(a);c.closePath();c.fillStyle=f;c.fill()}
  function line(a,s,w=1){path(a);c.strokeStyle=s;c.lineWidth=w;c.stroke()}
  function oval(x,y,rx,ry,f,s,w=1){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);
    if(f){c.fillStyle=f;c.fill()}
    if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
  }
  function rr(x,y,w,h,r,f,s,t=1){
    r=Math.min(w/2,h/2,r);c.beginPath();c.moveTo(x+r,y);
    c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
    if(f){c.fillStyle=f;c.fill()}
    if(s){c.strokeStyle=s;c.lineWidth=t;c.stroke()}
  }
  function stops(g,a){a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
  const grad=(x,y,X,Y,...a)=>stops(c.createLinearGradient(x,y,X,Y),a);
  const rad=(x,y,r,...a)=>stops(c.createRadialGradient(x,y,0,x,y,r),a);
  const v=(top,bottom,...a)=>grad(0,top,0,bottom,...a);
  function glow(x,y,w,h,color){
    c.save();c.translate(x,y);c.scale(1,h/w);
    rect(-w,-w,w*2,w*2,rad(0,0,w,color,color.slice(0,7)+'49',color.slice(0,7)+'00'));
    c.restore()
  }
  function label(msg,x,y,color,size,align='center',weight=750){
    c.font=weight+' '+size+'px system-ui, sans-serif';c.fillStyle=color;c.textAlign=align;
    c.textBaseline='middle';c.fillText(msg,x,y)
  }
  function pin(x,y,r,metal=false){
    oval(x,y,r,r,metal?'#98adba':'#082133',metal?'#edfaff':'#ffffff60',.8);
    oval(x,y-.6,r*.72,r*.72,metal?'#d7e2ea':'#01101d');
    if(metal){rect(x-r*.5,y-r*.14,r,r*.28,'#172a40');rect(x-r*.14,y-r*.5,r*.28,r,'#172a40')}
    else line([x-r*.47,y+r*.49,x,y+r*.6,x+r*.47,y+r*.49],'#5cd8ff65',.7)
  }
  function beam(x,y,len,h,p,holes=0,depth=4,r=4){
    rr(x-depth,y-depth,len,h,r,p[0]);
    rr(x-depth,y-depth+1.1,len,h,r,grad(x,y,x+len,y+h,p[1],p[0],p[2]));
    rr(x,y,len,h,r,v(y,y+h,p[0],p[1],p[2],p[2],p[3]),p[4],.6);
    line([x+r,y+1,x+len-r,y+1],'#ffffff75',1);
    for(let i=0;i<holes;i++)pin(x+len*(i+.5)/holes,y+h*.51,Math.min(h*.29,len/holes*.34))
  }
  function strut(x,y,X,Y,h,p,n){
    c.save();c.translate(x,y);c.rotate(Math.atan2(Y-y,X-x));
    beam(-h/2,-h/2,Math.hypot(X-x,Y-y)+h,h,p,n,3,h/2);c.restore();
  }
  function wire(x,y,a,b,d,e,X,Y) {
    c.beginPath();c.moveTo(x,y);c.bezierCurveTo(a,b,d,e,X,Y);
    for(const [color,w] of [['#233b4d88',8],['#fffbef',6],['#c4cbd3',1.5]]){
      c.strokeStyle=color;c.lineWidth=w;c.stroke()
    }
  }
  function wheel(x,y,r,angle){
    c.save();c.translate(x,y);
    oval(-7,-3,r,r,grad(-r,0,r,0,'#7efcff','#138dbe','#011b32'));
    oval(0,0,r,r,grad(-r,-r,r,r,'#ebffff','#19dbfa','#029ed5','#104060'),'#80eaff',1);
    oval(0,0,r*.86,r*.86,'#001321','#012337',2);
    oval(0,0,r*.74,r*.74,'#041220','#203549',2);
    c.rotate(angle);
    for(let i=0;i<8;i++){
      c.rotate(TAU/8);
      poly([-3,-7,-4,-r*.76,1,-r*.76,4,-7],'#112c42');
      line([-2,-10,-3,-r*.73],'#3e5b72',1.4);
      line([1,-r*.92,4,-r*.92],'#e1fdffaf',1.5)
    }
    oval(0,0,11,11,'#021221','#32485c',2);
    oval(2,1,6,6,'#ed9306','#ffe04c',1.2);
    rr(-1,-1,10,5,2,'#ffec53');rr(2,-4,4,11,1,'#ffdb1e');
    c.restore()
  }
  const assemblies=[];
  function chassis(lit){
    beam(20,-50,121,19,blue,7);beam(23,-34,82,13,pink,6);
    strut(205,-56,205,-18,18,blue,3);
    oval(204,-13,15,13,grad(193,-22,215,-6,'#b3ffff','#0dd3fb','#026897'));
    pin(204,-14,4,true);
    beam(9,-67,220,16,black,13,4);
    poly([-5,-92,209,-92,235,-79,15,-79],v(-92,-79,'#fff78c','#ffcc1e'));
    for(let i=0;i<13;i++){
      oval(5+i*16,-88,5.6,2.7,'#e69e01','#fff7a4',1);
      oval(15+i*16,-83,5.6,2.6,'#dd8e02','#ffe662',1)
    }
    beam(14,-80,221,16,yellow,14,2);
    // Hub with stud field, sockets, and status display
    beam(4,-126,109,42,yellow,0,7,9);
    for(let row=0;row<2;row++)for(let i=0;i<6;i++)pin(17+16.5*i,-109+row*15,4.7);
    beam(4,-134,112,20,ivory,0,6,7);
    for(let j=0;j<5;j++)for(let i=0;i<2;i++)rr(19+6*j,-130+i*6,4,4,1,lit?'#18e7bd':'#416177');
    rr(77,-129,26,10,5,'#182742');oval(94,-124,3,3,lit?'#ff3e80':'#52e3ca');
    strut(130,-92,135,-163,14,black,6);
    strut(183,-95,182,-190,16,black,7);
    beam(119,-95,28,16,pink,2);beam(174,-99,27,19,pink,2);
    wire(68,-129,81,-170,115,-92,215,-116);
    beam(191,-111,48,28,ivory,0,7,5);
    rr(198,-107,42,21,6,'#081728');
    for(let i=0;i<2;i++){
      oval(208+i*22,-96.5,8,9,'#254159','#657b8a',.9);
      oval(209+i*22,-96.5,6.5,7.5,'#03111b');
      oval(211+i*22,-99,2,1.3,'#49708a');
    }
    strut(119,-88,112,-164,13,black,6);
    beam(103,-108,28,12,pink,2);beam(103,-93,28,12,pink,2);
    pin(111,-102,5,true);pin(126,-87,5,true);
    wire(92,-128,113,-66,20,-68,55,-152);
    // The inclined launch channel and the visible D shaft.
    c.save();c.translate(27,-140);c.rotate(-.465);
    beam(8,-6,121,48,ivory,0,7,7);
    beam(-6,-32,241,16,blue,15,5,5);
    beam(-5,-17,238,18,yellow,0,4);
    beam(-1,-3,242,22,black,0,3);
    beam(0,7,99,15,blue,6,4);
    beam(91,5,140,23,black,8,3,6);
    beam(4,-28,103,13,blue,7,4,5);
    beam(80,-27,20,20,pink,1,2);
    beam(99,-28,135,31,blue,0,5,6);
    for(let i=0;i<8;i++)pin(108+i*16,-14,4.15);
    beam(107,-35,118,10,blue,8,2,4);
    beam(205,2,32,14,yellow,0,3);
    beam(229,-26,14,45,blue,0,3);
    for(let i=0;i<3;i++)pin(236,-18+i*14,4.5);
    strut(131,25,159,14,14,black,3);pin(152,12,5,true);
    strut(54,34,84,38,12,black,3);
    strut(84,38,99,14,12,black,3);
    beam(8,19,20,25,pink,0,3);pin(18,30,5);
    oval(63,20,16,16,'#203c55','#e9fbff',3);
    c.restore()
  }
  function model(x,y,scale,turns,drive,load,lit){
    c.save();c.translate(x,y);c.scale(scale,scale);
    c.lineJoin='round';c.lineCap='round';
    const rotation=turns*TAU;
    oval(104,-2,159,15,'#0221395c');
    oval(117,-3,119,10,'#010b19ad');
    wheel(26,-56,37,rotation);
    // Two cached assemblies keep the stud field and beams sharp on phones.
    const state=Number(lit);
    if(!assemblies[state]){
      const ctx=c,layer=document.createElement('canvas');
      layer.width=576;layer.height=624;
      c=layer.getContext('2d');c.scale(2,2);c.translate(24,302);
      c.lineJoin='round';c.lineCap='round';
      chassis(lit);
      assemblies[state]=layer;c=ctx
    }
    c.drawImage(assemblies[state],-24,-302,288,312);
    wheel(52,-40,40,rotation);
    c.save();c.translate(27,-140);c.rotate(-.465);
    c.save();c.translate(63,20);c.rotate(-drive*TAU);
    oval(0,0,10,10,lit?'#ffffa0':'#ffce17');
    line([0,-3,0,-13],'#fff',3.6);pin(0,0,5.6,true);
    c.restore();
    if(load)ball(250,-3,12.5);
    c.restore();c.restore();
  }
  function ball(x,y,r){
    c.save();
    c.shadowColor='#ff830b';c.shadowBlur=r*.9;
    oval(x,y,r,r,rad(x-r*.36,y-r*.4,r*1.52,'#fff9ce','#ffda64','#ff9524','#ea4804'),'#fff1c8',Math.max(1,r*.057));
    c.restore();
  }
  function stadium(w,h,y,hero){
    rect(0,0,w,h,v(0,h,'#051228','#073452','#09688a','#031931'));
    glow(w*.42,h*.32,w*.52,h*.72,'#0086a08b');
    glow(w*.9,h*.2,w*.4,h*.58,'#014b8d81');
    const horizon=y-h*.275;
    for(let side of [-1,1]){
      c.save();
      if(side===-1){c.translate(w,0);c.scale(-1,1)}
      for(let i=0;i<4;i++){
        const a=w*i*.093-w*.03;
        poly([a,-1,a+0.07*w,-1,a+w*.46,horizon,a+w*.16,horizon],v(0,horizon,'#50cafa15','#47bfff00'));
      }
      for(let k=0;k<2;k++){
        c.save();c.translate(w*(.1+k*.184),h*(.09+.105*k));c.rotate(.127);
        glow(0,5,128,63,'#46defea3');
        rr(-68,-13,136,28,4,'#0e476c5c','#7bd5ff35');
        for(let i=0;i<10;i++) for(let j=0;j<2;j++){
          rr(-62+i*12.7,-9+j*10,9,6.8,1.5,k===0?'#dffcffed':'#cbffff85')
        }
        line([-68,13,68,13],'#2ee2fa81',2);
        c.restore();
      }
      c.restore()
    }
    // Distant terraced stands with fixed lights. The background is cached.
    let seed=1209;
    function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
    for(let i=0;i<6;i++){
      let row=horizon-h*(.18-i*.03);
      poly([0,row-h*.11,w*.5,row,w,row-h*.11,w,horizon,0,horizon],'#071a35a5');
      for(let j=0;j<110;j++){
        const x=random()*w,Y=row-h*.22*Math.abs(x/w-.5)+random()*12;
        oval(x,Y,1.6+random()*2,1+random()*2,['#7dbff439','#5ebfef5c','#e4faff49','#248cbbaa','#ffe39360'][j%5])
      }
      if(i===1||i===5)line([0,row-h*.11,w*.45,row,w*.55,row,w,row-h*.11],'#49e9ff89',2)
    }
    rect(0,horizon,w,y-horizon,v(horizon,y,'#074c72','#092f54','#0b2249'));
    for(let i=0;i<w;i+=180){
      for(let j=0;j<4;j++)poly([i+j*24,horizon+6,i+j*24+12,horizon+6,i+j*24-8,horizon+29,i+j*24-20,horizon+29],'#6cdeff28');
    }
    // Blue tabletop, stripes and a luminous front edge.
    const back=y-h*.131,front=y+h*.066;
    rect(0,back,w,front-back,v(back,front,'#175a92','#218dc0','#087eba','#076fad'));
    glow(w*.41,y,w*.55,h*.2,'#31c9ee67');
    line([0,back,w,back],'#96f1ff',4);
    line([0,y-h*.043,w,y-h*.043],'#c2fffda3',2);
    line([w*.93,back,w*1.015,front],'#d0fbffdc',6);
    line([w*.1,back,0,front],'#d0fbffdc',6);
    rect(0,front,w,h-front,v(front,h,'#123b61','#03162e','#071930'));
    rect(0,front,w,5,'#bcf7ff');rect(0,front+6,w,3,'#178dc1');rect(0,front+16,w,2,'#2c638c');
    const netX=hero?655:678, top=hero?326:278;
    const finish=front-3;
    c.save();c.translate(netX,0);
    poly([-30,top-18,33,top+22,33,finish,-30,back+5],'#04122894');
    for(let i=0;i<=10;i++){
      let a=i/10;
      line([-30+a*63,top-18+40*a,-30+a*63,back+5+(finish-back-5)*a],'#82d6e894',1.3)
    }
    for(let i=0;i<13;i++){
      let a=i/13;
      line([-30,top-18+(back+5-top+18)*a,33,top+22+(finish-top-22)*a],'#7de0f282',1.4)
    }
    line([-31,top-18,34,top+22],'#d2f3ff',5);
    for(const [X,Y,Z] of [[-32,top-23,back+10],[32,top+15,finish+14]]){
      rr(X-6,Y,12,Z-Y,3,grad(X-6,0,X+6,0,'#4e91b6','#123f62','#051e38'));
      rr(X-7,Y,14,8,3,'#f8fdfd');rr(X-10,Z-10,20,13,2,'#10344f')
    }
    c.restore()
  }

  function target(x,y,size,hit,t){
    glow(x,y,size*1.65,size*.49,hit?'#47ffb788':'#01efff81');
    const base=hit?'#19ca79':'#eb3666';
    for(let i=0;i<5;i++){
      const r=size*(1-i*.2);
      oval(x,y,r,r*.325,i%2?'#ffffff':base,i===0?'#acf8ff':'',3)
    }
    if(hit){
      const k=Math.min(1,t/540);
      c.save();c.globalAlpha=1-k;
      oval(x,y,size*(1.15+k*.7),size*(.32+k*.16),null,'#67ffbd',6);
      for(let i=0;i<28;i++){
        const a=i/28*TAU;
        const dx=Math.cos(a)*k*(i%2?109:68),dy=Math.sin(a)*k*51-k*151+71*k*k;
        oval(x+dx,y+dy,4,4,['#fbf69f','#ff8734','#47ffdc','#fff'][i%4])
      }
      c.restore()
    }
  }
  const canvases={};
  function on(id,w,h,setup){
    const surface=document.getElementById(id);
    if(!canvases[id] && setup){
      const layer=document.createElement('canvas');
      layer.width=surface.width;layer.height=surface.height;
      c=layer.getContext('2d');c.scale(layer.width/w,layer.height/h);setup();
      canvases[id]=layer
    }
    c=surface.getContext('2d');
    c.setTransform(1,0,0,1,0,0);
    if(setup)c.drawImage(canvases[id],0,0);
    c.scale(surface.width/w,surface.height/h);
  }
  function trajectory(sx,sy,ex,ey,k){
    const v=(ex-sx)*.51;
    return [sx+(ex-sx)*k,sy-v*k+(ey-sy+v)*k*k]
  }
  function trace(at,start,end,hero){
    c.save();
    if(hero){
      for(let i=0;i<51;i++){
        let k=start+(end-start)*i/50;
        const a=at(k),b=at(k+.021);
        line([...a,...b],'#d2f8ff66',2)
      }
    }
    for(let i=0;i<=26;i++){
      const a=at(start+(end-start)*i/26);
      oval(a[0],a[1],hero?3.5:3,hero?3.5:3,hero?'#fffbd9':'#c6f7ffa6')
    }
    c.restore()
  }
  function comet(at,k,r){
    c.save();c.lineCap='round';
    for(let i=18;i>=1;i--){
      const end=k-(i-1)*.012;
      if(end<0)continue;
      c.globalAlpha=.73*(1-i/19);
      line([...at(Math.max(0,end-.014)),...at(end)],i<9?'#ffcd47':'#ff793b',r*1.44*(1-i/19))
    }
    c.restore();
    const [x,y]=at(k);
    ball(x,y,r)
  }
  function poster(){
    on('poster',1120,600);
    stadium(1120,600,492,true);
    const sx=141+222*1.48,sy=492-255*1.48;
    const at=k=>trajectory(sx,sy,936,480,k);
    target(936,492,113,false,0);
    trace(at,.045,.995,true);
    comet(at,.56,22);
    // rim highlights beneath the launcher
    glow(294,491,253,45,'#6be8ff5a');
    model(141,492,1.48,0,.2,false,true)
  }
  function play(frame){
    on('playfield',1200,500,()=>stadium(1200,500,410,false));
    const {turn,phase,flight,hit,drive,limit}=frame;
    const robotX=44+turn*80;
    const x0=robotX+222*1.02,y0=410-255*1.02;
    const x1=1000+(turn-2.5)*80;
    const at=k=>trajectory(x0,y0,x1,396,k);
    const landed=flight>=1;
    const after=(flight-1)*850;
    const dropped=phase==='back'||phase==='impact';
    const launched=phase==='flight'||dropped;
    const aiming=phase==='move'||phase==='ready'||phase==='hold';
    target(1000,410,80*limit+11,landed && hit,after);
    if(aiming){
      const aligned=Math.abs(turn-2.5)<=limit;
      oval(x1,410,13,6,null,aligned?'#80ffb6':'#fff',3);
      trace(at,.035,.985,false)
    }
    if(phase==='hold'||phase==='move'){
      const aligned=Math.abs(turn-2.5)<=limit;
      const X=244+52*1.02;
      rr(X-(limit*80+4),430,limit*160+8,6,3,'#40fbd4');
      poly([robotX+52*1.02-8,426,robotX+52*1.02+8,426,robotX+52*1.02,437],aligned?'#abffb0':'white')
    }
    model(robotX,410,1.02,turn,drive,!launched,phase==='flight'||phase==='hold');
    if(phase==='flight'&&!landed){
      comet(at,flight,14)
    }else if(dropped && after<830){
      // A smaller bounce after impact, followed by a roll off the table.
      const k=after/830;
      ball(x1+k*164,396-298*k+340*k*k,14)
    }
    if(landed && dropped && after<1180){
      const t=Math.min(1,after/200);
      c.save();c.globalAlpha=Math.min(t+.24,1);
      const h=321-t*40;
      rr(896,h-30,208,55,18,hit?'#63ffc8':'#ffdd9c');
      label(hit?'Στόχος!':(turn<2.5?'Νωρίς':'Αργά'),1000,h-4,'#0b263e',29);
      c.restore()
    }
  }
  function bench(pos,ready,ok){
    on('bench',840,414,()=>{
      rect(0,0,840,414,v(0,414,'#06172e','#094563','#06213a'));
      glow(328,140,461,258,'#0489b964');
      for(let x=14;x<840;x+=39)line([x,0,x,414],'#96f4ff11');
      for(let y=15;y<300;y+=39)line([0,y,840,y],'#96f4ff0c');
      rect(0,258,840,55,v(258,312,'#094565','#08759b'));
      line([0,258,840,258],'#61c4df',2);
      rect(0,313,840,101,'#09223c');
      for(let i=-3;i<=13;i++){
        const x=208+i*39;
        line([x,314,x,314+((i%2===0||i===5)?20:10)],'#9cc9df',2);
        if(i%2===0&&i!==4&&i!==6||i===5)
          label(i===5?'2,5':String(i/2),x,365,i===5?'#ffe163':i===0?'#75ffda':'#b0c9d6',26)
      }
      for(const [x,txt,col] of [[208,'Αφετηρία','#75ffda'],[403,'Βολή','#ffdc5a']]){
        label(txt,x,38,col,25);
        c.save();c.setLineDash([6,8]);line([x,61,x,306],col+'88',2);c.restore();
        rr(x-21,300,42,8,4,col)
      }
    });
    const X=208+pos*78,color=ok?'#69ffc5':ready?'#ffae79':'#fff';
    model(X-105*.73,286,.73,pos,1,false,false);
    poly([X-12,288,X+12,288,X,307],color);
    if(ready)line([208,316,X,316],color,4)
  }
  window.TargetCourt=Object.freeze({poster,play,bench});
})();

