/* Κάρυστος · The moving beam, racks, pinions, hook and crate share one orthographic projection. */
(function(){
 'use strict';
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,rad=pi/180;
 const yaw=25*rad, tilt=15*rad, Y=sin(yaw), X=cos(yaw), Z=cos(tilt), T=sin(tilt);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 const project=(x,y,d)=>[x*X+d*Y,y+T*(X*d-Y*x)];
 const make=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
 function glow(c,x,y,r,col,ay=1){
  c.save();c.translate(x,y);c.scale(1,ay);
  const g=c.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore();
 }
 function quad(c,col,...v){
  c.fillStyle=col;c.beginPath();c.moveTo(v[0],v[1]);
  for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);
  c.closePath();c.fill();
 }
 function box(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function grad(c,x,y,a,b,...colors){
  const g=c.createLinearGradient(x,y,a,b);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
 }
 function stripe(c,x,y,w,h,ang=12){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();box(c,x,y,w,h,'#101722');
  for(let i=x-20;i<x+w;i+=ang*2)quad(c,'#fdb525',i,y,i+ang,y,i,y+h,i-ang,y+h);
  c.restore();
 }
 function stroke(c,col,width,...v){
   c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(v[0],v[1]);
   for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.stroke();
 }
 function ellipse(c,x,y,rx,ry,col){
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);c.fill();
 }
 function port(w){
   const b=make(w,680),c=b.getContext('2d');let seed=23;
   function rand(){seed=seed*16807%2147483647;return seed/2147483647}
   const strip=(y,h,col)=>box(c,-w/2,y,w,h,col);
   c.translate(w/2,0);
   strip(0,395,grad(c,0,0,0,365,'#041432','#12336a','#407da0','#ec9c78','#fbcd87'));
   glow(c,334,275,495,'#ff856a9f');glow(c,-412,179,486,'#009ddc5f');
   for(let i=0;i<165;i++){
    const x=(rand()-.5)*w,y=rand()*164;
    glow(c,x,y,rand()*2.5+.65,'#feffffa0');
   }
   for(let i=0;i<46;i++){
    const x=rand()*w-w/2,y=rand()*200+35,sz=rand()*210+30;
    for(let n=0;n<10;n++){
     let r=rand();ellipse(c,x+n*sz/10,y+rand()*(8+n*.9),sz/8+r*sz/9,1+r*5,y>165?'#f9b9a121':'#06204627')
    }
   }
   // Evening sun over the mountains and a lit coastal town.
   glow(c,353,241,167,'#ffaf5dca');glow(c,353,241,64,'#ffd164c8');
   ellipse(c,353,241,28,28,'#fff6c1');
   for(let k=0;k<3;k++){
    const color=['#585978ad','#324e6b','#142f4a'][k];
    c.beginPath();c.moveTo(-w/2,366);
    for(let j=-w/2;j<=w/2+8;j+=6){
     const y=275+24*k+sin(.019*j+2.7*k)*12+cos(.031*j+1.6*k)*9+cos(.006*j-2*k)*30;
     c.lineTo(j,Math.min(354,y+rand()*6));
    }
    c.lineTo(w/2,366);c.closePath();c.fillStyle=color;c.fill();
   }
   for(let i=0;i<460;i++){
    const x=w*(rand()-.5),y=365-rand()**2*(48+sin(x/36)*10),m=5+rand()*15;
    box(c,x,y,m,366-y,'#192b4b');box(c,x,y,m,2,'#41607c');
    for(let k=0;k<m;k+=5)box(c,x+k,y+4,2.1,1.8,rand()>.42?'#ffc271':'#8de6ed');
    if(i%6===1)glow(c,x,y+5,9,'#ff932289');
   }
   strip(365,133,grad(c,0,366,0,492,'#0e455b','#157298','#182e50','#102d44'));
   for(let i=0;i<3300;i++){
    let x=w*(rand()-.5),y=366+rand()*126;
    const sun=rand()*90>Math.abs(x-355);
    box(c,x,y,rand()*(y-330)*.24+2,.5+rand()*2,sun?'#ffc075a2':rand()>.45?'#061e434b':'#9ddbfd42')
   }
   function gantry(x,y,s,rev){
    const dark='#102445',lt='#50617b',deep='#142b47';
    c.save();c.translate(x,y);c.scale(s*rev,s);
    for(const xx of [-10,86]){
     stroke(c,dark,14,xx,0,33+xx*.36,-141);
     stroke(c,lt,2,xx+5,0,38+xx*.36,-141);
     box(c,xx-17,-14,44,16,deep);
    }
    box(c,-10,-137,106,14,dark);box(c,-17,-119,49,32,dark);
    box(c,-14,-115,40,9,'#ffc386');
    stroke(c,dark,8,7,-128,57,-236,87,-130);
    stroke(c,dark,3,-185,-164,58,-236,134,-126);
    stroke(c,dark,2,-86,-144,58,-226,124,-123);
    c.save();c.translate(37,-139);c.rotate(.13);
    for(let j=-219;j<105;j+=14)stroke(c,dark,2.6,j,0,j+7,-13,j+14,0);
    for(const y of [-12,0])box(c,-222,y,330,4,dark);
    box(c,80,-16,44,28,dark);box(c,-172,-7,31,16,deep);
    c.restore();
    for(const X of [-114,-104])box(c,X,-151,2.3,91,dark);
    box(c,-122,-65,30,8,dark);box(c,-134,-58,54,18,deep);
    for(const [x,y] of [[57,-237],[-183,-177],[133,-129],[-12,-136]]){
     glow(c,x,y,23,'#ff413e9b');ellipse(c,x,y,3,3,'#ffbd99')
    }
    c.restore();
   }
   gantry(-338,365,.65,-1);gantry(-484,376,1.27,-1);gantry(553,363,.82,1);gantry(710,373,1.43,1);
   // Cargo vessel and stacked containers on the far pier.
   function boat(x,y,sc){
    c.save();c.translate(x,y);c.scale(sc,sc);
    quad(c,'#0a1a33',0,0,-18,-34,253,-34,232,0);
    box(c,1,-7,234,7,'#c94d2b');
    for(let k=0;k<3;k++){
     for(let j=0;j<(k===2?3:5);j++){
      const n=7+j*36,a=-50-17*k;
      box(c,n,a,35,16,['#243d5b','#9c492c','#415970','#b26d37'][Math.floor(rand()*4)]);
      for(let i=0;i<7;i++)box(c,n+2+i*5,a,1.5,15,'#0312224b');
     }
    }
    box(c,185,-93,38,61,'#92a9b5');box(c,182,-96,45,17,'#bdcad1');box(c,184,-94,41,9,'#1c344b');
    for(let i=0;i<6;i++)box(c,185+i*7,-93,5,6,'#ffe19f');
    box(c,197,-130,3,38,'#183648');box(c,188,-112,21,3,'#183648');
    glow(c,198,-130,14,'#ff5252ef');ellipse(c,198,-130,2.6,2.6,'#ffd396');
    c.restore();
   }
   boat(-660,412,1.12);boat(315,390,.84);boat(-175,388,.65);
   for(const s of [-1,1]){
    c.save();c.scale(s,1);
    // High mast port floodlights.
    for(let i=0;i<2;i++){
     let x=417+230*i+40*s,y=107+77*i-27*s;
     box(c,x-4,y,8,490-y,'#061a32');box(c,x+3,y,2,490-y,'#607e9c');
     box(c,x-42,y-10,84,26,'#0a2037');
     for(let j=0;j<5;j++)box(c,x-39+16*j,y-6,13,16,'#fffbe0');
     glow(c,x,y,127,'#5ac7ff95');glow(c,x,y,61,'#e1fcffce',.48);
     quad(c,grad(c,x,y,x,454,'#fffde751','#9ef9ff00'),x-38,y,x+38,y,x+146,450,x-159,450);
    }
    c.restore();
   }
   strip(463,26,'#06182c');strip(463,3,'#66859b');
   for(let i=-950;i<1010;i+=73){box(c,i,465,9,24,'#1c3243');box(c,i,469,38,8,'#cc7b1a')}
   strip(486,194,grad(c,0,486,0,684,'#35596f','#16374d','#2b495d','#0d192f'));
   for(let x=-980;x<=980;x+=176){
    stroke(c,'#06172e83',2,x,491,x*1.72,680);
    const hue=x<0?'#29d4ff':'#ffb35a';
    glow(c,x,508,125,hue+'5c',1.25);
    for(let i=0;i<130;i++)box(c,x+(rand()-.5)*132,490+rand()*190,rand()*26+.5,1.5,hue+'33');
   }
   for(let y of [489,497,527,574,662]){
    strip(y,1.8,'#061833aa');strip(y+2,1.6,'#9bcee455')
   }
   for(let i=0;i<2700;i++)box(c,rand()*w-w/2,489+rand()*197,2+rand()*15,rand()*1.7,rand()>.5?'#c5efff12':'#010a161a');
   for(let s of [-1,1]){
    c.save();c.scale(s,1);quad(c,'#f3bb5aaf',307,494,320,494,625,680,600,680);
    quad(c,'#f3bb5aaf',337,494,339,494,657,680,652,680);
    for(let k=0;k<5;k++)quad(c,'#f5ba559a',358+k*38,644,372+k*38,644,355+k*38,635,341+k*38,635);
    c.restore();
   }
   const bg=make(w,680),p=bg.getContext('2d');
   p.filter='blur(2.1px)';p.drawImage(b,-4,-4,w+8,688);p.filter='none';
   box(p,0,0,w,680,grad(p,0,0,0,680,'#07132944','#00072122','#000a2875','#030b2812','#00061369'));
   return bg;
 }
 const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const lift=h=>{
   const a=Math.asin(sin(-4*rad)+(sin(28*rad)-sin(-4*rad))*clamp(h,0,100)/100);
   const pin=project(288-608*cos(a),319-608*Z*sin(a),0);
   return {a,px:pin[0],py:pin[1],x:288-188*cos(a),y:319-188*Z*sin(a)};
 };
 // A true rotation in the crane's vertical plane, conjugated by the camera projection.
 function turn(ctx,angle){
   const u=cos(angle),v=sin(angle),k=-T*Y;
   ctx.transform(u+v*k/Z,v*(Z+k*k/Z)/X,-v*X/Z,u-v*k/Z,0,0);
 }
 function dolly(ctx,x,y,travel,ok){
   const a=ctx;
   a.save();a.translate(x,y);
   glow(a,0,56,182,'#011023f0',.18);
   // Back axle and recessed chassis.
   for(const i of [-65,65])ellipse(a,i-44,22-i*.12,21,21,'#091625');
   const corner=(u,v,t)=>[X*u+Y*v,T*(X*v-Y*u)+t];
   const p=(u,v,t=0)=>corner(u,v,t);
   const surface=(clr,t,l,b)=>quad(a,clr,...p(-l,b,t),...p(l,b,t),...p(l,-b,t),...p(-l,-b,t));
   surface('#101830',22,94,116);
   quad(a,'#0e5c70',...p(-94,-116),...p(-94,-116,23),...p(-94,116,23),...p(-94,116));
   quad(a,'#112838',...p(-94,116),...p(94,116),...p(94,116,29),...p(-94,116,29));
   surface('#fbad18',1,95,118);
   surface('#274556',0,85,110);
   for(let j=-4;j<=4;j++)stroke(a,'#7995a6',5,...p(18*j,106),...p(18*j,-106));
   const col=ok?'#89ff78':'#72fce7';
   for(const sign of [-1,1]){
    stroke(a,col,4,...p(sign*83,100),...p(sign*83,-100));
    const [u,v]=p(64*sign,109,20);
    ellipse(a,u,v,21,22,'#06101a');ellipse(a,u,v,14,15,'#56657a');ellipse(a,u,v,10,11,'#172a3a');
    stroke(a,'#f7b300',5,u-7*cos(travel/18),v-7*sin(travel/18),u+7*cos(travel/18),v+7*sin(travel/18));
    for(let n=0;n<3;n++)stroke(a,'#ffb113',6,...p(27*sign+n*10,116,11),...p(19*sign+n*10,116,21));
    const spot=p(sign*83,118,10);glow(a,...spot,30,col+'d3');ellipse(a,...spot,5,4,col)
   }
   a.restore();
 }
 function guide(c,h,goal,anchor){
   const gy=n=>lift(n).py+222;
   const px=anchor.px-86,py=gy(h),high=gy(goal.hi),low=gy(goal.lo),gx=-541;
   const on=Math.round(h)>=goal.lo&&Math.round(h)<=goal.hi;
   const ink=on?'#76ff9a':'#5affd4',y1=gy(100),y2=gy(0);
   box(c,gx-17,y1-20,73,y2-y1+40,'#021126c9');
   for(let j=0;j<=10;j++)box(c,gx+15,gy(j*10),j%5?15:31,2.2,'#b1daeedd');
   box(c,gx+1,y1-3,6,y2-y1+6,'#68869b');
   glow(c,gx+23,(low+high)/2,80,ink+'94',.58);
   box(c,gx-8,high,66,low-high,ink+'90');
   for(const y of [high,low])box(c,gx-8,y,106,3.8,ink);
   c.save();c.setLineDash([12,7]);stroke(c,on?'#ffffff':'#ffce3c',4,gx+46,py,px,py);c.restore();
   quad(c,'#060f21',gx+21,py-16,gx+21,py+16,gx+52,py);
   quad(c,'#ffe156',gx+26,py-11,gx+26,py+11,gx+46,py);box(c,gx-10,py-4,38,8,'#ffe156');
   glow(c,px,py,28,'#ffb100ce');ellipse(c,px,py,6,6,'#fff6b8');
 }
 window.CraneScene=function(canvas,src){
   const c=canvas.getContext('2d',{alpha:false}),img={};
   const loaded=Promise.all(['base','hook','crate','track','gear','boom','lever'].map(n=>new Promise((res,rej)=>{
     const pic=new Image();img[n]=pic;pic.onload=res;pic.onerror=()=>rej(n);pic.src=src('art/'+n+'.webp');
   })));
   let bg,w,density=1,reflection=null;
   // Split the decoded atlas once. Bilinear sampling can then use a small,
   // independent bitmap per pose even on tablets with software rendering.
   const poses=[];
   function prepare(){
     if(poses.length)return;
     for(let i=0;i<9;i++){
       const tile=make(895,552);
       tile.getContext('2d').drawImage(img.boom,3+1013*(i%3),3+627*Math.floor(i/3),1007,621,0,0,895,552);
       poses.push(tile);
     }
     delete img.boom;
     reflection=make(450,275);
     const r=reflection.getContext('2d');
     r.setTransform(.62,0,0,.62,132,-117);
     r.drawImage(img.base,-212,190,648,436);
   }
   function resize(){
     if(!canvas.clientHeight)return;
     w=Math.round(clamp(680*canvas.clientWidth/canvas.clientHeight,767,2300)/2)*2;
     prepare();
     const resolution=clamp(Math.round(canvas.clientHeight*(window.devicePixelRatio||1)*1.17),360,680);
     if(!bg||bg.logicalWidth!==w||canvas.height!==resolution){
       density=resolution/680;canvas.width=Math.ceil(w*density);canvas.height=resolution;
       bg=port(w);
       // Cache a display-sized background so the hot loop only copies it.
       const scaled=make(canvas.width,canvas.height);
       scaled.getContext('2d').drawImage(bg,0,0,scaled.width,scaled.height);
       bg=scaled;bg.logicalWidth=w;
     }
   }
   function boom(ctx,a){
     const n=clamp(Math.round((a/rad+4)/4),0,8),[x,y]=project(288,319,0);
     ctx.save();ctx.translate(x,y);turn(ctx,a-(4*n-4)*rad);
     ctx.drawImage(poses[n],-639,-305,746,460);
     ctx.restore();
   }
   function rack(ctx,v,s){
     const {x,y}=v,dx=x+31,dy=(442-y)/Z,dist=Math.hypot(dx,dy);
     const angle=Math.atan2(dx,dy)-Math.asin(57/dist);
     ctx.save();ctx.translate(...project(-31,442,s*107));turn(ctx,angle);
     ctx.drawImage(img.track,-48,-362,104,412);ctx.restore();
     ctx.save();ctx.translate(...project(x,y,s*122));turn(ctx,-Math.sqrt(dist*dist-57*57)/35+angle);
     ctx.drawImage(img.gear,-53,-53,106,106);ctx.restore();
   }
   function vehicle(ctx,v,crate,tilt,shift){
     rack(ctx,v,-1);ctx.drawImage(img.base,-212,190,648,436);
     ctx.save();ctx.translate(crate.px+shift,crate.py);turn(ctx,shift?0:tilt);
     ctx.drawImage(img.crate,-143,41,260,239);ctx.restore();
     ctx.save();ctx.translate(v.px,v.py);turn(ctx,tilt);ctx.drawImage(img.hook,-66,-36,111,160);ctx.restore();
     boom(ctx,v.a);rack(ctx,v,1);ctx.drawImage(img.lever,201,238,178,204);
   }

   function draw(t,h,dir,goal,demo=false,ride=0,exit=0,tilt=0){
     if(!bg)return;
     const u=reduced.matches?0:t/8000*2*pi;
     c.drawImage(bg,0,0);c.save();c.scale(density,density);
     for(let j=0;j<21;j++){
       const x=75+j*217%(w-75),y=371+j*53%78;
       box(c,x+3*cos(j+u),y+sin(2*u+j),4+5*sin(j),1.6,'#ffd7a870');
     }
     if(!reduced.matches)for(let j=0;j<3;j++){
       const x=w*.72+35*j+28*sin(u),y=51+sin(j+u)*9+13*j,f=cos(4*u+j)*3;
       stroke(c,'#182c41',2.2,x-9,y-f-2,x,y,x+8,y-f-2)
     }
     const s=Math.min(.99,(w-30)/(demo?888:1020));
     c.translate(w/2+(demo?10:73)*s,606-588*s);c.scale(s,s);
     // A short transfer after a successful stop. The load stays put as the empty hook rises.
     const drop=18,slot=lift(drop),unloading=exit>0;
     const grip=unloading?h+(68-h)*smooth((exit-.18)/.5):h;
     const v=lift(grip),crate=unloading?lift(h+(drop-h)*smooth(exit/.18)):v;
     const travel=-(w/s*.62+350)*(ride<1?1-smooth(ride):smooth((exit-.52)/.48));
     const shift=unloading?travel:0;
     c.save();c.translate(0,1117);c.scale(1,-1);c.globalAlpha=.16;
     c.drawImage(reflection,-213,189,726,444);c.restore();
     glow(c,124,554,436,'#000717eb',.124);glow(c,100,563,355,'#000817e0',.112);
     glow(c,crate.px-15+shift,607,175,'#000d1fa6',.158);
     for(const x of [0,288])for(const d of [-133,133]){
       const [p,q]=project(x,564,d);glow(c,p,q,103,'#000210ff',.146)
     }
     if(ride>0)dolly(c,slot.px-16+travel,slot.py+223,travel,unloading);
     vehicle(c,v,crate,tilt,shift);
     const p=project(266,302,128);
     if(dir||unloading){
       glow(c,...p,70,'#ffc00e74');glow(c,...p,89,'#ffcc2270',.07);
       const e=project(-53,383,0);glow(c,...e,35,'#33fb9f94',.45)
     }
     if(goal){
       guide(c,h,goal,v);
       if(goal.lo>50&&h>=goal.lo-.5&&h<=goal.hi+.49){
         const x=v.px-121, y=v.py+170+33*sin(t*.009);
         box(c,x,y,218,3,'#bcfff8');glow(c,x+109,y,169,'#18ffe39e',.12);
       }
     }
     c.restore();
   }
   function demo(t){
     const a=reduced.matches?0:2*pi*t/8000;
     const f=clamp(sin(a+.52)*1.14,-1,1);
     draw(t,52+40*f,Math.abs(f)===1?0:cos(a+.52)>0?1:-1,null,true,0,0,.024*sin(2*a));
   }
   return {loaded,resize,demo,draw};
 };
})();
