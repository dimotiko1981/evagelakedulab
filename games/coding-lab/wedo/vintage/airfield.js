(function(){
 'use strict';
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,rad=pi/180;
 const yaw=39*rad, tilt=22*rad, Y=sin(yaw), X=cos(yaw), Z=cos(tilt), T=sin(tilt);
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
 function stroke(c,col,width,...v){
   c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(v[0],v[1]);
   for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.stroke();
 }
 function ellipse(c,x,y,rx,ry,col){
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);c.fill();
 }
 // A windswept airfield, built once at the size of the viewport.
 function coast(w){
   const b=make(w,680),c=b.getContext('2d');let seed=123;
   const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
   const strip=(y,h,col)=>box(c,-w/2,y,w,h,col);
   c.translate(w/2,0);
   strip(0,387,grad(c,0,0,0,342,'#102450','#225489','#638aac','#f59979','#ffd788'));
   const sunX=w*.254, sunY=206;
   glow(c,sunX,sunY,414,'#ffb45ad1');
   glow(c,sunX,sunY,173,'#ffab44f0');
   glow(c,sunX,sunY,103,'#ffdd87e0');
   ellipse(c,sunX,sunY,40,40,grad(c,0,175,0,248,'#ffffe8','#ffedb2'));
   for(let i=0;i<75;i++){
     const x=rand()*w-w/2,y=rand()*150;
     ellipse(c,x,y,1.3,1.2,'#d7f0ff52');
   }
   function cloud(x,y,size,a){
     c.save();c.translate(x,y);c.scale(size,size*.6);c.globalAlpha=a;
     const g=grad(c,0,-88,0,18,'#95a3d8','#6278a6','#a4879e','#fda791','#ffcc92');
     for(let i=0;i<36;i++){
       const x=rand()*360-180,r=(1-Math.abs(x)/190)*70;
       ellipse(c,x,-r*.25,16+rand()*74,5+r*rand(),g);
     }
     c.restore();
   }
   for(const [x,y,z,a] of [[-.48,120,1.2,.65],[-.27,99,.63,.52],[-.16,131,.32,.6],[.51,153,1.28,.8],[.31,141,.62,.7],[.3,122,.3,.6],[.19,254,.78,.62],[-.4,231,.73,.77]])cloud(x*w,y,z,a);
   for(let i=0;i<46;i++){
     const x=rand()*w-w/2,y=rand()*151+98;
     glow(c,x,y,30+rand()*145,'#ffd3be61',.016+rand()*.04)
   }
   // The distant hills, shoreline and hangars recede through the haze.
   for(let i=0;i<3;i++){
     c.beginPath();c.moveTo(-w/2,357);
     for(let x=-w/2;x<=w/2+12;x+=8){
       let y=276+i*30+sin(x*.013+i*12)*26+sin(x*.033+i*2)*8+6*sin(x*.057)+rand()*5;
       c.lineTo(x,y);
     }
     c.lineTo(w/2,361);c.fillStyle=['#a36f78','#605678','#32406b'][i];c.fill();
   }
   strip(347,28,grad(c,0,347,0,376,'#416a82','#295c85','#224670'));
   for(let i=0;i<520;i++){
     const x=rand()*w-w/2,d=rand()*10-5;
     box(c,x,349+rand()*25,rand()*37,rand()*1.7,Math.abs(sunX+d-x)<rand()*160?'#ffc9897e':'#ffce9691');
   }
   function hangar(x,y,l,h){
     box(c,x,y,l,h,grad(c,x,0,x+l,0,'#506777','#34496b','#203454'));
     quad(c,'#2d4566',x,y,x+l*.23,y-h*.26,x+l*.83,y-h*.26,x+l,y);
     box(c,x+3,y+1,l-6,5,'#ffac72');
     for(let f=0;f<6;f++){
       const xx=x+7+f*(l-10)/6;
       box(c,xx,y+10,l/6-7,h-8,'#192b49');
       box(c,xx,y+12,l/6-7,7,f%3?'#aabacd':'#ffc588');
     }
   }
   for(let i=0;i<15;i++)hangar((rand()-.5)*w,322+rand()*32,48+rand()*130,58);
   hangar(-w/2-70,292,253,90);hangar(w/2-127,305,224,70);
   const p=w*.385;
   c.save();c.translate(p,0);
   // Faceted glass and red beacons of the control tower.
   const wall=grad(c,-37,0,42,0,'#ffbe80','#937b7d','#595374','#303758','#182948');
   quad(c,wall,-29,362,-21,185,24,185,39,362);
   for(let i=0;i<5;i++){
     box(c,-13,249+i*23,28,9,'#122344');box(c,-12,251+i*23,12,4,'#ffb967');
   }
   for(let j=0;j<2;j++){
     const y=216+17*j;
     box(c,-50+j*10,y,106-20*j,7,'#102344');box(c,-50+j*10,y,100-20*j,2.1,'#ffb576');
   }
   box(c,-39,188,85,27,wall);
   quad(c,grad(c,-59,0,60,0,'#fff1c8','#f89044','#ffd38d','#275068','#14345b'),-56,151,62,151,48,193,-42,193);
   for(let i=-3;i<=3;i++)stroke(c,'#263653',5,4+19*i,154,4+15*i,195);
   box(c,-63,150,132,9,'#0e2244');box(c,-62,148,133,4,'#c7bac0');
   box(c,-49,194,105,6,'#162845');
   quad(c,'#1c3554',-47,148,-21,135,37,135,56,148);
   stroke(c,'#354162',4,-12,136,-12,78);stroke(c,'#172748',3,29,139,29,105);
   box(c,-24,113,26,4,'#152c47');box(c,-18,99,13,3,'#334060');
   for(const [x,y] of [[-12,78],[29,105],[61,147],[-55,147]]){
     ellipse(c,x,y,4.4,4.4,'#ffc689');glow(c,x,y,24,'#ff5837ee');
   }
   c.restore();
   strip(370,310,grad(c,0,370,0,681,'#2d3e60','#547789','#183449','#132032','#07192b'));
   strip(366,16,'#202e45'); strip(380,3,'#a94e37');
   for(const [x,s,col] of [[-.395,195,'#2ed2ed6e'],[.273,194,'#ffa2648b'],[.444,150,'#ff621c47']]){
     glow(c,w*x,454,s,col,1.8);
   }
   for(let lane=0;lane<7;lane++){
     let x=w*(lane-3)/7;
     stroke(c,'#162f46a1',3,x*.53,386,x*1.83,682);
     stroke(c,'#bebdc131',2,x*.53+1,386,x*1.83+2,682);
   }
   for(let i=0;i<13;i++)strip(387+i*i*2.7,rand()*4,i%2?'#a3afbf28':'#1c26374d');
   for(const sign of [-1,1]){
     for(let i=0;i<2;i++){
       const x0=w*(.12+i*.018)*sign,x1=w*(.5+i*.044)*sign;
       quad(c,i?'#f8aa46bd':'#fcdc67bb',x0,389,x0+sign*7,389,x1+sign*28,672,x1,672);
     }
   }
   for(let j=0;j<4200;j++){
     const x=rand()*w-w/2,y=370+rand()*310;
     box(c,x,y,rand()*36,.4+rand()*1.54,j%2?'#bbeaff12':'#131e3b1a');
   }
   for(let i=-16;i<=16;i++){
     const x=i*82+13,y=389,col=i%4?'#39dbff':'#ffba51';
     box(c,x-4,y-8,8,7,'#15203b');box(c,x-6,y-9,12,4,col);
     glow(c,x,y-6,23,col+'cb');glow(c,x,y+34,8,col+'97',6);
     ellipse(c,x,y-7,3,2,'#fffceb');
   }
   glow(c,sunX,230,314,'#ff92566b');
   const air=make(w,680),ctx=air.getContext('2d');
   ctx.filter='blur(2.4px)';ctx.drawImage(b,-5,-5,w+10,690);ctx.filter='none';
   ctx.fillStyle=grad(ctx,0,0,0,661,'#00234608','#0b1a3945','#00112225');ctx.fillRect(0,0,w,680);
   return air;
 }
 function windsock(c,x,t){
   c.save();c.translate(x,118);
   stroke(c,'#2b425f',6,0,253,0,-12);
   stroke(c,'#ffd6ae',1.8,2,252,2,-11);
   ellipse(c,0,-14,4,4,'#ffe9ae');glow(c,0,-14,14,'#ff422bd0');
   stroke(c,'#39405a',2,0,3,-23,10,-23,51,0,3);
   for(let i=0;i<8;i++){
     const depth=k=>31+k*1.79+3.1*sin(t*.0041-k*.7)+1.4*cos(t*.003-k);
     const X=i=>-22-13*i, r=i=>21-i*1.66;
     const y=depth(i),b=depth(i+1);
     quad(c,i%2?grad(c,0,y-r(i),0,y+r(i),'#ffeec7','#e7cabc','#797397'):
       grad(c,0,y-r(i),0,y+r(i),'#ffbc5f','#fe601d','#aa3732'),
       X(i),y-r(i),X(i+1),b-r(i+1),X(i+1),b+r(i+1),X(i)+1,y+r(i));
     if(!i)ellipse(c,X(i),y,6,r(i),'#8f292b');
   }
   c.restore();
 }
 function podium(c){
   glow(c,22,499,435,'#0c182dff',.31);
   ellipse(c,22,485,401,103,'#06162b');
   for(let i=0;i<3;i++){
     ellipse(c,22,474-i*7,399,102,grad(c,-350,0,420,0,'#18314f','#516883','#102334','#212d40','#765852','#13223a'));
     ellipse(c,22,472-i*7,398,102,i===1?'#68ebff':'#172942');
   }
   ellipse(c,22,461,397,101,grad(c,0,358,0,555,'#6d8c99','#304f6c','#1c324f','#375871'));
   ellipse(c,22,461,370,97,'#85c5d5');
   ellipse(c,22,461,366,95,grad(c,-310,400,310,500,'#2a5975','#193654','#29405c','#595364'));
   for(let j=0;j<90;j++){
     const a=j*4*rad;let l=j%5?7:13;
     stroke(c,j%5?'#b9d1da80':'#fbb351',j%5?2.3:5.5,22+382*cos(a),461+99*sin(a),22+(382-l)*cos(a),461+(.26*(382-l))*sin(a));
   }
   for(const a of [.46,1.4,2.24,2.61]){
     const x=22+399*cos(a),y=468+103*sin(a);
     glow(c,x,y,68,'#00cbff86',.28);glow(c,x,y,13,'#b3ffffa8',.8);
   }
 }
 const hub=project(-211,171,0);
 function dial(c){
   c.translate(...hub);c.transform(Y,T*X,0,Z,0,0);
 }
 function arc(c,r,lo,hi,width,color){
   c.lineWidth=width;c.strokeStyle=color;c.beginPath();c.arc(0,0,r,(lo-90)*rad,(hi-90)*rad);c.stroke();
 }
 function zone(c,g,hot,t){
   c.save();dial(c);
   arc(c,167,0,359.995,18,'#071a36a0');
   arc(c,167,0,359.995,1.9,'#b5e3ffd9');
   for(let i=0;i<36;i++)arc(c,167,i*10,i*10+1.35,i%3?7:14,'#dcf6ffcf');
   const {lo,hi}=g;
   arc(c,167,lo,hi,48,'#00242c');
   arc(c,167,lo,hi,41,hot?'#42ff97':'#0b9757');
   arc(c,184,lo,hi,6,'#a8ffd2');arc(c,150,lo,hi,5,'#9bffc9');
   for(const a of [lo,hi]){
     c.save();c.rotate(a*rad);
     stroke(c,'#082b30',13,0,-125,0,-198);stroke(c,'#aaffca',7,0,-125,0,-198);
     c.restore();
   }
   for(let i=-1;i<=1;i++){
     c.save();c.rotate(((lo+hi)*.5+i*11)*rad);c.scale(g.dir,1);
     stroke(c,hot?'#004329':'#d3ffda',5,-6,-177,6,-167,-6,-157);
     c.restore();
   }
   c.restore();
 }
 function indicator(c,t,a,dir,scored){
   c.save();dial(c);c.rotate(a*rad);
   if(dir){
     for(let j=0;j<11;j++){
       c.globalAlpha=(11-j)*.068;
       arc(c,167,dir>0?-4*(j+1):4*j,dir>0?-4*j:4*(j+1),14,'#ffb70b');
     }
     c.globalAlpha=1;
   }
   stroke(c,'#301b13',15,0,-124,0,-166);
   stroke(c,'#ffb404',10,0,-124,0,-166);
   c.restore();
   const x=hub[0]+Y*167*sin(a*rad),y=hub[1]+167*(T*X*sin(a*rad)-Z*cos(a*rad));
   glow(c,x,y,40,'#ffb60999');
   ellipse(c,x,y,17,17,'#0e1e30');
   ellipse(c,x,y,13.4,13.4,'#fffada');
   ellipse(c,x,y,10.6,10.6,scored?'#24ee79':'#ffb606');
   if(scored){stroke(c,'#072e2a',3,-7+x,y,-2+x,y+5,7+x,y-5)}
   else ellipse(c,x-2.6,y-3,3,3,'#ffffb3');
 }
 function socket(c,i,d){
   const [px,py]=project(228,279,30);
   c.save();c.translate(px,py);c.rotate(d*.20);c.translate(-px,-py);
   c.drawImage(i,160,137,68,124);c.restore();
   glow(c,px+13*d,py-66,26,'#ffae00a0');
 }
 window.VintageScene=function(canvas,src){
   const c=canvas.getContext('2d'),img={};
   const loaded=Promise.all(['body','rotor','lever'].map(n=>new Promise((res,rej)=>{
     const pic=new Image();img[n]=pic;pic.onload=res;pic.onerror=()=>rej(n);pic.src=src('art/'+n+'.webp');
   })));
   let bg,w,density=1,s,left,top,layer,previous;
   const frames=[];
   function prepare(){
     if(frames.length)return;
     for(let i=0;i<9;i++){
       const tile=make(440,644);
       tile.getContext('2d').drawImage(img.rotor,3+446*(i%3),3+650*Math.floor(i/3),440,644,0,0,440,644);
       frames.push(tile);
     }
     delete img.rotor;
   }
   function resize(){
     if(!canvas.clientHeight)return;
     let width=Math.round(clamp(680*canvas.clientWidth/canvas.clientHeight,718,2300)/2)*2;
     const resolution=clamp(Math.round(canvas.clientHeight*(window.devicePixelRatio||1)*1.24),392,680);
     if(bg&&width===w&&canvas.height===resolution)return;
     prepare();w=width;density=resolution/680;canvas.width=Math.ceil(w*density);canvas.height=resolution;
     s=Math.min(1.115,(w-5)/671);left=w*.5-5*s;top=643-560*s;
     bg=make(canvas.width,canvas.height);
     const ctx=bg.getContext('2d');
     ctx.drawImage(coast(w),0,0,bg.width,bg.height);
     ctx.setTransform(density,0,0,density,0,0);
     ctx.translate(left,top);ctx.scale(s,s);
     podium(ctx);
     ctx.save();
     ctx.beginPath();ctx.ellipse(22,461,362,94,0,0,2*pi);ctx.clip();
     ctx.globalAlpha=.22;ctx.translate(0,816);ctx.scale(1,-.72);ctx.drawImage(img.body,-250,0,590,540);
     ctx.restore();
     glow(ctx,25,458,323,'#040c1bfa',.23);
     for(const [x,y,k] of [[-72,490,141],[162,418,149]]){
       glow(ctx,x,y,k,'#030916ff',.30);glow(ctx,x,y,k,'#010613f7',.23)
     }
     ctx.drawImage(img.body,-250,0,590,540);
     layer=make(canvas.width,canvas.height);previous=null;
   }
   // The short interpolation between rendered blade poses is performed in
   // the physical rotor plane, then projected back to the tilted camera.
   function turn(a){
     const idx=Math.round(a/10);
     c.save();dial(c);c.rotate((a-idx*10)*rad);
     c.transform(1/Y,-T*X/(Y*Z),0,1/Z,0,0);c.translate(-hub[0],-hub[1]);
     c.drawImage(frames[(idx%9+9)%9],-275,58,220,322);c.restore();
   }
   function draw(t,a,d,g,win=false,demo=false){
     if(!bg)return;
     if(reduced.matches)t=0;
     const hot=g&&d===g.dir&&a>=g.lo&&a<=g.hi;
     const key=d+':'+(g?g.lo:0)+':'+!!hot;
     if(previous!==key){
       const lc=layer.getContext('2d');
       lc.setTransform(1,0,0,1,0,0);lc.drawImage(bg,0,0);
       lc.setTransform(density,0,0,density,0,0);
       lc.translate(left,top);lc.scale(s,s);
       socket(lc,img.lever,d);
       if(g)zone(lc,g,hot,t);
       previous=key;
     }
     c.setTransform(1,0,0,1,0,0);c.drawImage(layer,0,0);
     c.setTransform(density,0,0,density,0,0);
     const x=w*.5+w*.385;
     glow(c,x-12,78,28,'#ff633dd8',1+.43*sin(t*.004));
     if(w>1010)windsock(c,Math.min(w*.5-339*s,w*.145),t);
     c.translate(left,top);c.scale(s,s);
     turn(a);
     if(!demo)indicator(c,t,a,d,win);
     if(win){
       for(let j=0;j<20;j++){
         const u=(j*31+t*.056)%130/130,ang=j*2.39;
         c.globalAlpha=1-u;
         const x=hub[0]+(120+99*u)*cos(ang),y=hub[1]+(149+65*u)*sin(ang);
         box(c,x,y,6,6,j%2?'#ffcd2a':'#81ffe5');
       }
       c.globalAlpha=1;
     }
   }
   function demo(t){
     draw(t,reduced.matches?19:(t*.114+19)%360,0,null,false,true)
   }
   return {draw,resize,loaded,demo};
 };
})();
