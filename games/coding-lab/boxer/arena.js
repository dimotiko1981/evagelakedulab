/* Pre-rendered articulated robot, with a cached stadium and real-time impact lighting. */
(function () {
  'use strict';
  const pi = Math.PI, rad = pi / 180;
  const cyan = '#27e1ff', pink = '#ff428c';
  const light = side => side < 0 ? cyan : pink;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.min(1, Math.max(0, x));
  const ease = x => (1 - Math.cos(clamp(x) * pi)) / 2;
  const sprites = ['mech','target'];
  for (const hand of ['left','right']) for (let i=0;i<9;i++) sprites.push(hand+i);
  function paintStadium(w) {
    const bg = document.createElement('canvas');
    bg.width = w; bg.height = 600;
    const c = bg.getContext('2d'), edge = w/2;
    c.translate(edge,0);
    let seed=38127;
    const rand = () => ((seed=seed*16807%2147483647)/2147483647);
    function ramp(x,y,X,Y,...colors) {
      const g = c.createLinearGradient(x,y,X,Y);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
      return g;
    }
    function box(x,y,a,b,color,r=0) {
      c.fillStyle=color;
      if(r && c.roundRect){ c.beginPath();c.roundRect(x,y,a,b,r);c.fill(); }
      else c.fillRect(x,y,a,b);
    }
    function stroke(x,y,X,Y,color,d=1){
      c.strokeStyle=color;c.lineWidth=d;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
    }
    function glow(x,y,r,color,squash=1) {
      c.save();c.translate(x,y);c.scale(1,squash);
      const g=c.createRadialGradient(0,0,0,0,0,r);
      g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
      box(-r,-r,r*2,r*2,g);c.restore();
    }
    function oval(y,a,b,col,d) {
      c.beginPath();c.ellipse(0,y,a,b,0,0,2*pi);
      if(d){c.lineWidth=d;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
    }
    box(-edge,0,w,600,ramp(0,0,0,590,'#050b20','#122345','#040e25','#0b2249','#071027'));
    glow(0,210,387,'#194e92b3');
    // Steel canopy and three curved audience tiers.
    for(let i=-21;i<=21;i++){
      stroke(i*112,0,i*41,251,'#070d26',8);
      stroke(i*112+5,0,i*41+5,251,'#87d8fa1e',1);
    }
    for (let i=0;i<4;i++){
      const y=188+61*i;
      oval(y-181,1230,195,'#090e25',31);
      oval(y-180,1230,195,ramp(-560,0,560,0,'#059fe1','#162f64','#b91e6f'),4);
      oval(y-176,1230,195,'#94dfff4f',1.5);
      for(let j=0;j<620;j++){
        const x=(rand()-.5)*Math.max(1450,w), Y=y-7-134*(x/1230)**2-rand()*40;
        const r=rand()**3*3+.6;
        c.globalAlpha=.16+rand()**3*.72;
        const col=rand()<.16?'#ffedcd':rand()<.14?'#f9ffff':x<0?'#62cafb':'#f875ad';
        if(r>2.65)glow(x,Y,r*4,col+'88');
        c.beginPath();c.arc(x,Y,r,0,2*pi);c.fillStyle=col;c.fill();
      }
      c.globalAlpha=1;
    }
    // Two banks of lamps, backlit haze and spotlights.
    for(const s of [-1,1]){
      const col=light(s);
      c.save();c.scale(s,1);
      glow(373,135,370,col+'69');
      for(const [x,y,angle] of [[420,58,14],[690,62,7],[191,13,16]]){
        c.save();c.translate(x,y);c.rotate(angle*rad);
        const scale=x===191?.55:1;
        c.scale(scale,scale);
        c.globalCompositeOperation='screen';
        for(let i=-1;i<2;i++){
          c.beginPath();c.moveTo(-44+i*39,0);c.lineTo(11+i*39,0);
          c.lineTo(130+i*48,510);c.lineTo(-280+i*48,510);c.closePath();
          c.fillStyle=ramp(0,0,0,480,'#e1ffff6f',col+'25',col+'00');c.fill();
        }
        c.globalCompositeOperation='source-over';
        box(-96,-34,192,68,'#02091e',11);box(-94,-31,188,61,'#1b3858',8);
        for(let j=-1;j<2;j++)for(let i=-3;i<4;i++){
          const a=i*25,b=j*17;
          box(a-11,b-7,22,14,'#030e25',3);
          box(a-9,b-5,18,10,col,3);box(a-7,b-4,14,8,'#fffeff',2);
        }
        c.globalCompositeOperation='screen';glow(0,0,160,col+'ce',.65);
        glow(0,1,93,'#cfffff7d',.32);glow(0,1,195,'#ffffff8f',.018);
        c.restore();
      }
      glow(380,280,320,col+'3b');
      c.restore();
    }
    box(-edge,394,w,206,ramp(0,394,0,600,'#112742','#164076','#132644','#08172f'));
    for(let i=-32;i<33;i++)stroke(i*32,394,i*132,620,'#91d3ff24',1.2);
    for(let i=1;i<=9;i++)stroke(-edge,394+i*i*2.7,edge,394+i*i*2.7,'#93b7f33a');
    for(const s of [-1,1]){
      const col=light(s);
      c.save();c.scale(s,1);
      glow(485,467,450,col+'78',.32);
      for(let i=0;i<95;i++)box(100+rand()*795,398+rand()*200,12+rand()**2*125,rand()*2.2,col+'14');
      c.restore();
    }
    // Ring apron, taut ropes, polished posts, straps and turnbuckles.
    for(const s of [-1,1]){
      const col=light(s);
      c.save();c.scale(s,1);
      for(let i=0;i<3;i++){
        const y=239+i*62;
        for(const outer of [true,false]){
          const x=outer?457:0, Y=outer?y+42:y;
          const X=outer?edge+480:457, end=outer?Y+(X-x)*.28:y+42;
          stroke(x,Y,X,end,'#020a1c',17);
          stroke(x,Y,X,end,i===1?'#51688e':s===-1?'#0084cb':'#b4195b',12);
          stroke(x,Y-2,X,end-2,i===1?'#97b3cd':col,7);
          stroke(x,Y-4,X,end-4,i===1?'#cae5fc':'#ffffffae',2);
          stroke(x,Y+6,X,end+6,'#223b57',1);
        }
      }
      box(444,238,44,213,ramp(444,0,488,0,'#0e203a','#507895','#091a2c','#14233b'),10);
      box(434,236,63,189,'#061329',16);
      box(436,236,60,182,ramp(436,0,495,0,col,'#18456c','#0b1831','#05152a'),12);
      box(444,255,40,148,'#09162e',10);
      for(let i=0;i<3;i++){
        const y=280+i*62;
        box(405,y-10,46,19,'#051028',5);
        box(409,y-9,24,16,ramp(0,y-9,0,y+7,'#2c415f','#859aad','#081429'),4);
        for(let t=0;t<3;t++)box(411+6*t,y-8,3,14,'#1d334a');
        box(426,y-21,31,42,ramp(426,0,457,0,col,'#1b3556','#0a203d'),8);
        for(let t=0;t<3;t++)stroke(462,y+1+8*t,477,y-7+8*t,col,4);
      }
      glow(463,444,118,'#02091eb7',.18);
      c.restore();
    }
    const split=ramp(-365,0,365,0,cyan,'#8bd3ff','#5275ae','#f3acea',pink);
    oval(529,397,87,'#070f26');oval(524,386,83,split,3);
    oval(521,374,81,ramp(0,438,0,596,'#0f2743','#183a62','#060f22'));
    oval(523,338,69,split,3);
    c.setLineDash([25,14]);oval(524,314,63,'#7cbbd55c',6);c.setLineDash([]);
    glow(0,519,290,'#49bbfc8c',.32);
    glow(0,554,316,'#02040eff',.16);glow(0,553,278,'#03081bff',.20);
    for(let i=0;i<13;i++)glow((i-6)*28,564,35,'#ffc4295c',.45);
    return bg;
  }

  window.BoxerRing = function (canvas, source) {
    const ctx=canvas.getContext('2d',{alpha:false}), pics={};
    const loaded=Promise.all(sprites.map(name=>new Promise((res,rej)=>{
      const pic=new Image();pics[name]=pic;
      pic.onload=res;pic.onerror=()=>rej(name);pic.src=source('art/'+name+'.webp');
    })));
    let bg, width=1280, ready=false;
    function resize(){
      if(!canvas.clientHeight)return;
      width=Math.round(Math.max(676,Math.min(2600,600*canvas.clientWidth/canvas.clientHeight))/2)*2;
      if(!bg||bg.width!==width){canvas.width=width;bg=paintStadium(width)}
    }
    loaded.then(()=>{ready=true;resize()},()=>{});
    const sparks=Array.from({length:35},(_,i)=>({a:i*2.4,r:65+(i*29%96),len:6+(i*7%25)}));
    // Five-by-five LED matrix on the Hub. Longer scores scroll across the display.
    const glyphs=['75557','26227','71747','71717','55711','74717','74757','71222','75757','75717'];
    function matrix(number,elapsed) {
      const text=String(number);
      const shift=text.length===1 ? 0 : Math.min(4,Math.floor(elapsed%1550/145));
      ctx.save();ctx.translate(0,410);
      ctx.fillStyle='#101b28';ctx.fillRect(-39,-38,78,76);
      for(let y=0;y<5;y++)for(let x=0;x<5;x++){
        const col=x+shift-1, digit=text[Math.floor(col/4)];
        const on=digit!==undefined && col%4!==3 && (Number(glyphs[digit][y]) & (4>>(col%4)));
        const X=(x-2)*14.5, Y=(y-2)*14.5;
        ctx.fillStyle=on?'#ffe593':'#345170';ctx.shadowColor='#ffbf33';ctx.shadowBlur=on?6:0;
        ctx.beginPath();
        if(ctx.roundRect)ctx.roundRect(X-5,Y-5,10,10,2.4);else ctx.rect(X-5,Y-5,10,10);
        ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=on?'#fff5ce':'#466984';
        ctx.fillRect(X-3,Y-3,6,3);
      }
      ctx.restore();
    }
    function paint(t,angle,hand,age,hit,live,side,taken,score){
      if(!ready||!bg)return;
      const c=ctx, impact=hit?age-139:-1, flash=impact>=0&&impact<510, s=hand;
      let frame=age<0?0:age<150?ease(age/150):age<250?1:1-ease((age-250)/190);
      if(reduced.matches)frame=age>=98&&age<280?1:0;
      const idx=Math.round(8*frame);
      if(flash&&!reduced.matches)angle+=s*.115*Math.sin(impact*.026)*Math.exp(-impact/144);
      c.drawImage(bg,0,0);
      c.save();c.translate(width/2,0);
      if(!reduced.matches){
        c.globalCompositeOperation='lighter';
        for(let i=1;i<=50;i++){
          const x=Math.sin(173*i)*522+Math.sin(.001*t+i)*11, y=484-((i*97+t*(.016+.00025*i))%470);
          c.fillStyle=light(x);c.globalAlpha=.18+.17*Math.sin(i+.003*t);
          c.fillRect(x,y,i%3+1,i%3+1);
        }
        c.globalAlpha=1;c.globalCompositeOperation='source-over';
      }
      c.save();c.translate(0,552);c.scale(1,-.38);c.globalAlpha=.13;
      c.drawImage(pics.mech,-224,-403,448,430);c.restore();
      c.drawImage(pics.mech,-224,153,448,430);
      if(score!==undefined)matrix(score,t);
      c.save();c.translate(0,-294);c.rotate(-angle);c.translate(0,424);
      if(live && side && !taken){
        c.save();c.strokeStyle=light(side);c.lineWidth=5;c.shadowBlur=14;c.shadowColor=c.strokeStyle;
        c.beginPath();c.arc(0,0,83+(!reduced.matches?Math.sin(t*.012)*2:0),0,2*pi);c.stroke();c.restore();
      }
      c.drawImage(pics.target,-88,-212,176,314);
      if(taken&&live){c.fillStyle='#06132a88';c.beginPath();c.arc(0,0,75,0,2*pi);c.fill()}
      c.restore();
      c.drawImage(pics['left'+(s===-1?idx:0)],-319,102,251,395);
      c.drawImage(pics['right'+(s===1?idx:0)],68,102,251,395);
      if(flash){
        const p=impact/510;
        c.translate(s*152,143);
        if(!reduced.matches){
          c.globalCompositeOperation='lighter';c.globalAlpha=(1-p)**2;
          c.lineWidth=6*(1-p);c.strokeStyle='#ffdc7f';c.beginPath();c.arc(0,0,41+127*p,0,2*pi);c.stroke();
          for(const [i,dot] of sparks.entries()){
            const r=24+dot.r*(1-(1-p)**3);
            c.save();c.rotate(dot.a);c.fillStyle=['#ffffff','#ffbf28',light(s)][i%3];
            c.fillRect(r,0,dot.len*(1-p),2+i%4);c.restore();
          }
          c.globalCompositeOperation='source-over';
        }
        c.globalAlpha=clamp((1-p)*3);c.font='italic 900 60px system-ui, sans-serif';c.textAlign='center';
        c.strokeStyle='#152743';c.fillStyle='#ffe459';c.lineWidth=9;c.lineJoin='round';
        const y=reduced.matches?-18:-9-59*ease(p);
        c.strokeText('+1',s*111,y);c.fillText('+1',s*111,y);
      }
      c.restore();
    }
    function demo(t){
      const fixed=reduced.matches, beat=Math.floor(t/2020), local=t%2020, s=beat%2?1:-1;
      const a=s*20*rad*(1-2*ease((local-1480)/540));
      paint(t,fixed?20*rad:a,fixed?1:s,fixed?180:local-624,!fixed,false,0,false);
    }
    return {loaded,resize,paint,demo};
  };
})();
