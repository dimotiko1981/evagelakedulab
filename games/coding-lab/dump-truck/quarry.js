/* Tilt Control • an articulated brick truck and a quarry at dusk.
   The box rotates about its rear hinge. Each load follows the bed, then a free arc. */
(() => {
 'use strict';
 const W=1120,H=600,PI=Math.PI,TAU=PI*2;
 let c,sky,truck;
 const clamp=x=>Math.min(1,Math.max(0,x));
 function colors(grad,stops){stops.forEach((v,i)=>grad.addColorStop(i/(stops.length-1),v));return grad}
 const grad=(y,h,...stops)=>colors(c.createLinearGradient(0,y,0,y+h),stops);
 const across=(x,w,...stops)=>colors(c.createLinearGradient(x,0,x+w,0),stops);
 function shape(fill,stroke,lw=1){
   if(fill){c.fillStyle=fill;c.fill()}
   if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
 }
 function box(x,y,w,h,r,fill,stroke,lw){
   r=Math.max(0,Math.min(w/2,h/2,r));c.beginPath();c.moveTo(x+r,y);
   c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
   c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();shape(fill,stroke,lw)
 }
 function poly(coords,fill,stroke,lw=1,close=true){
   c.beginPath();c.moveTo(coords[0],coords[1]);
   for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
   if(close)c.closePath();shape(fill,stroke,lw)
 }
 function wire(color,w,...p){poly(p,null,color,w,false)}
 function oval(x,y,rx,ry,fill,stroke,lw){
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);shape(fill,stroke,lw)
 }
 function orb(x,y,r,fill,stroke,lw){oval(x,y,r,r,fill,stroke,lw)}
 function glow(x,y,rx,ry,color){
   c.save();c.translate(x,y);c.scale(rx,ry);
   const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,'#00000000');
   orb(0,0,1,g);c.restore()
 }
 const cyan=['#83f5ff','#13d3fb','#009dd6','#046289','#023d55'];
 const pink=['#ff96d9','#ff209b','#cf006d','#820344','#49032d'];
 const gold=['#fff69c','#ffda22','#ffab06','#c66b00','#783802'];
 const coal=['#678097','#263544','#111c28','#061222','#020b14'];
 const silver=['#ffffff','#e1e9fa','#9baac0','#65788d','#213444'];
 function hole(x,y,r,p){
   orb(x,y+1,r+1,p[0]);orb(x,y-1,r+1,p[3]);
   orb(x,y,r,grad(y-r,r*2,p[4],'#071425',p[3]));orb(x+1,y-1,r*.65,'#081827')
 }
 function beam(x,y,n,p,vertical=false,d=24,pitch=24){
   c.save();c.translate(x,y);
   if(vertical)c.rotate(-PI/2);
   const w=d+(n-1)*pitch,l=vertical?-(n-1)*pitch-d/2:-d/2,t=-d/2;
   box(l+5,t-5,w,d+6,d*.46,p[3],p[4],1.3);
   box(l+1,t-5,w,d,d*.48,grad(t-4,d,p[0],p[2],p[4]));
   box(l,t,w,d,d*.45,grad(t,d,p[0],p[1],p[2],p[3]),p[3],1);
   wire(p[0],1.2,l+d/2,t+1,l+w-d/2,t+1);
   for(let i=0;i<n;i++)hole(l+d/2+i*pitch,0,d*.28,p);
   c.restore()
 }
 function pin(x,y,r=8){
   orb(x,y,r+2,'#0b1720');orb(x,y,r,grad(y-r,2*r,'white','#98b1c2','#435265'));
   orb(x,y,r*.75,'#1b2c43');wire('#99b6c8',2,x-r*.42,y,x+r*.42,y);wire('#99b6c8',2,x,y-r*.42,x,y+r*.42)
 }
 function gear(x,y,r,t,teeth=12){
   c.save();c.translate(x,y);c.rotate(t);
   for(let i=0;i<teeth;i++){
     box(-r*.103,-r,r*.206,r*.44,2,'#ceddec','#5e768f',1.3);
     c.rotate(TAU/teeth)
   }
   orb(0,0,r*.8,'#b8c5d3','#788c9a',1.3);orb(0,0,r*.65,'#435466');
   for(let i=0;i<6;i++){wire('#a4b9cc',r*.16,0,0,0,-r*.7);c.rotate(PI/3)}
   pin(0,0,r*.31);c.restore()
 }
 function tower(x,y,k){
   c.save();c.translate(x,y);c.scale(k,k);const ink='#193446';
   box(-8,0,16,334,1,ink);for(let i=0;i<10;i++)wire('#57727a',1.5,-7,i*29,7,15+i*29,-7,29+i*29);
   wire(ink,3,-97,0,0,-54,125,0,0,-54,259,0);
   wire(ink,7,0,-51,0,28);box(-110,-3,384,13,1,ink);box(-103,1,59,23,1,ink);
   for(let i=0;i<23;i++)wire('#536878',1,-100+i*16,-2,-92+i*16,9,-84+i*16,-2);
   box(6,7,30,22,2,ink);box(12,10,19,10,1,'#ffc079');
   wire(ink,1.6,200,9,200,88,209,9);box(196,87,9,11,0,ink);
   glow(0,-54,15,15,'#ff4328');orb(0,-54,2.4,'#ffbf6a');c.restore()
 }
 function background(){
   let s=2784;
   function rnd(){s=(s*48271)%2147483647;return s/2147483647}
   box(0,0,W,H,0,grad(0,397,'#06172e','#074064','#31788a','#f7a166','#ffb871'));
   glow(860,216,415,230,'#fdb053a6');glow(837,247,143,150,'#ffb070');
   orb(850,240,44,grad(197,89,'#fffbdd','#ffd393'));
   for(let i=0;i<68;i++){
     let x=rnd()*W,y=rnd()*185;
     orb(x,y,rnd()+.2,'#c3f6ff77')
   }
   for(let i=0;i<30;i++){
     let x=rnd()*W,y=125+rnd()*146;box(x,y,rnd()*160+40,rnd()*5+1,4,'#f6dfc822')
   }
   for(let i=0;i<3;i++){
     const a=[-3,420];
     for(let j=0;j<24;j++)a.push(j*50,215+i*51+Math.sin(j*.63+i)*23+40*rnd());
     a.push(1140,420);poly(a,['#4259689c','#255065cc','#10334d'][i])
   }
   c.globalAlpha=.72;tower(128,140,.72);tower(726,176,.44);c.globalAlpha=.96;tower(996,126,.79);c.globalAlpha=1;
   for(let i=0;i<72;i++){
     const x=rnd()*1140,w=rnd()*48+12,y=302+rnd()*78;
     box(x,y,w,414-y,0,'#0f2c42');
     for(let yy=y+9;yy<385;yy+=14)for(let xx=x+6;xx<x+w-4;xx+=9)if(rnd()>.8)box(xx,yy,5,4,0,rnd()>.55?'#ffba61':'#90e4f0')
   }
   for(const x of [68,914,1070]){
     wire('#0b2236',6,x,400,x,243,x-12,237);
     box(x-26,233,22,7,3,'#fff9e0');
     glow(x-16,236,48,36,'#ffcd77c4');
     poly([x-26,238,x-4,238,x+34,372,x-120,372],grad(238,130,'#ffdcac40','#f4f1cb00'))
   }
   box(0,383,W,217,0,grad(383,217,'#377082','#263d55','#0c2338','#081729'));
   for(let i=0;i<13;i++)wire('#b5dce612',1.5,550+(i-6)*100,382,540+(i-6)*297,602);
   for(const y of [413,474,566])wire('#08192f88',1,0,y,W,y);
   for(let i=0;i<1550;i++){
     const x=rnd()*W,y=383+rnd()*220;
     box(x,y,1+rnd()*8,rnd()*1.5,0,rnd()>.5?'#b8d7f315':'#03101a40')
   }
   for(let i=0;i<16;i++){
     const x=i*84;poly([x,371,x+75,371,x+81,400,x-6,400],'#183044','#2b4a57',2);
     poly([x+3,376,x+25,376,x+8,394,x-3,394],'#ffb945');
     poly([x+39,376,x+59,376,x+41,394,x+22,394],'#ffb945')
   }
   for(let i=0;i<8;i++){
     const x=i*180-84;poly([x,567,x+106,567,x+110,574,x-6,574],'#ffc45280')
   }
   glow(335,536,282,48,'#13bff07d');glow(759,527,236,62,'#00cbf26e');glow(923,498,206,64,'#ffad5288');
   glow(482,500,482,78,'#010918');oval(488,504,345,29,'#021221be')
 }
 function wheel(x,y,r){
   c.save();c.translate(x,y);c.scale(r/83,r/83);
   glow(6,83,115,13,'#000b13');glow(0,85,83,12,'#000000');glow(0,95,58,14,'#21e4ffaa');
   orb(18,-7,83,grad(-90,166,'#81f1ff','#00abd2','#00688b','#003e62','#04688a'),'#013348',2);
   orb(0,0,84,grad(-84,168,'#9bfbff','#24e3ff','#00b9e5','#06638b','#008bc0'),'#062936',2);
   orb(0,0,74,'#07111d','#19eaff',2.4);
   orb(0,0,65,grad(-60,130,'#32445b','#010916','#17283f'),'#35465c',2);
   orb(0,0,54,'#07111b');
   c.save();c.rotate(.32);
   for(let i=0;i<5;i++){
     poly([-13,-12,-12,-46,-22,-58,-13,-66,10,-66,12,-15],across(-20,36,'#354759','#18202b','#050c14'),'#465064',1.7);
     wire('#647081',1.3,-10,-15,-9,-50,-15,-55);
     hole(0,-45,6,coal);hole(0,-28,6,coal);c.rotate(TAU/5)
   }
   c.restore();orb(0,0,23,'#0c1826','#65768b',2);pin(0,0,14);
   c.beginPath();c.arc(-1,-1,80,3.54,5.55);shape(null,'#bdffff',2.6);
   c.restore()
 }
 function gearPost(){
   box(326,105,14,109,3,across(326,14,'#9b6001','#ffe000','#ffad00'));
   for(let j=0;j<2;j++){
     let y=102+j*22;
     oval(333,y+8,40,9,'#51617a');
     box(293,y-8,80,16,5,across(293,80,'#8e9ba8','#fcffff','#aab5c5','#4f5c69'));
     for(let i=0;i<14;i++){
       let x=296+i*5.7;wire('#35495e',2,x,y-6,x,y+7);wire('#dadee5',1,x+1,y-6,x+1,y+7)
     }
     oval(333,y-8,39,7,'#e1ebf3','#6b7b96');oval(333,y-8,18,4,'#657689')
   }
 }
 function chassis(){
   // Far side wheels, underside and the motor.
   for(const x of [301,702]){orb(x,423,75,'#071825','#005273',8);orb(x,423,53,'#0b2433')}
   box(177,356,593,80,13,grad(351,82,'#1c344b','#021527'));
   beam(169,390,25,coal);beam(222,423,6,pink);beam(604,415,6,pink);
   beam(146,351,26,cyan);beam(419,382,15,coal);
   box(459,388,122,53,7,grad(388,53,'#17d3ff','#0084af','#053652'));
   box(474,388,54,49,6,grad(388,49,'#fff','#b3c4d2'));
   for(let i=0;i<3;i++)wire('#93dbe6',1,536,399+8*i,569,399+8*i);
   c.beginPath();c.moveTo(348,376);c.bezierCurveTo(394,458,439,483,491,418);shape(null,'#a1aabc',10);
   c.beginPath();c.moveTo(348,375);c.bezierCurveTo(394,452,439,477,491,416);shape(null,'#fffdf3',5);
   beam(138,351,13,cyan);pin(162,351);pin(427,351);pin(755,382);
   // Cab. Transparent blue window, pink 5x7 frame and yellow upright hub.
   poly([166,213,225,164,407,164,405,325,331,362,157,353],grad(168,195,'#537489','#101f34','#0a1a29'));
   beam(215,195,7,coal,true);
   beam(190,186,8,pink);beam(325,194,7,coal,true);
   poly([174,218,285,218,285,334,174,334],grad(217,118,'#336c88','#074463','#0a1d30'));
   poly([175,220,267,220,175,300],'#9fe4f52c');
   wire('#b2f6ff65',2,260,226,194,292);
   box(391,152,82,185,10,'#e7ebef','#07192a',3);
   box(378,146,78,188,11,grad(151,184,'#ffef7a','#ffcb14','#dc8702'),'#955304',2);
   for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(Math.hypot(i-3,j-3)<3.35)orb(406+5*i,209+5*j,1.5,'#8a6218');
   beam(380,171,8,coal,true);beam(457,136,10,coal,true);
   gearPost();
   beam(194,183,11,cyan);beam(284,197,7,coal,true);
   beam(162,211,6,pink);beam(162,210,7,pink,true);beam(282,210,7,pink,true);beam(162,342,6,pink);
   beam(313,209,4,coal);beam(305,210,7,coal,true);
   beam(304,335,5,cyan);beam(330,206,6,coal,true);
   for(const x of [188,241]){box(x-10,174,22,24,4,across(x-10,22,'#8596a7','white','#889aaf'));oval(x+1,174,11,3,'#f4fcff')}
   box(295,226,56,17,7,grad(226,17,'white','#8796af'));oval(351,234,5,8,'#677a8a');
   box(289,215,16,23,5,'#1b7bd3');
   poly([121,333,151,319,173,334,296,344,299,381,178,400,137,384],grad(329,80,'#87f9ff','#14d7fa','#0096c5','#0075a4'),'#033e61',2);
   wire('#bdffff',3,122,333,153,345,291,356);wire('#063854',5,128,368,150,383,282,393);
   poly([151,383,284,390,274,408,176,410,158,400],'#061728');
   for(let i=0;i<3;i++){
     const x=132+14*i,y=351+3*i;
     orb(x,y,7,'#9ed0d8','#005973',2);orb(x-1,y-1,4,'white');glow(x,y,21,21,'#c6f7ff99')
   }
   box(146,391,31,10,3,'#ffdf31');
   gear(501,409,21,.14);
   beam(705,370,4,gold);
   wheel(263,458,83);wheel(668,458,83);
   box(771,355,21,27,6,grad(355,27,'#ffd3c6','#fe3128','#8e0b29'));glow(789,363,28,26,'#ff372a93')
 }

 const pivotX=796,pivotY=344,maxAngle=.592;
 function brick(x,y,angle,n){
   c.save();c.translate(x,y);c.rotate(angle);
   const p=n%3===1?['#ffdda0','#ff951a','#ea4a07','#933502','#611b09']:gold;
   for(const a of [-15,10]){
     box(a-7,-39,16,10,3,p[2],p[3]);oval(a+1,-39,8,2.5,p[0])
   }
   poly([-29,-28,-18,-34,36,-34,27,-28],p[0],p[3],1);
   poly([27,-28,36,-34,36,-7,27,0],p[3],p[4]);
   box(-29,-28,56,28,2,grad(-28,28,p[1],p[2]),p[3]);
   wire(p[0],2,-26,-26,24,-26);
   for(let j=0;j<2;j++)hole(-15+j*25,-14,5.6,p);
   c.restore()
 }
 function container(front){
   if(!front){
     glow(943,529,162,28,'#010613');box(847,405,201,112,3,'#0b1725','#364b5c',2);
     box(839,399,216,10,3,'#d7e8f7');box(839,408,216,7,0,'#42617c');
     poly([826,434,849,405,878,504,856,527],'#091728');return
   }
   poly([828,440,1037,440,1012,525,854,525],grad(440,87,'#235676','#123850','#0c1c38'),'#061326',3);
   poly([1036,441,1052,408,1034,504,1011,527],'#051b33','#193b54',2);
   for(let x=868;x<1010;x+=23){box(x,458,11,57,3,'#0b2537');wire('#337794',2,x+10,458,x+10,513)}
   box(819,431,226,17,5,grad(431,17,'#ffec8b','#ffb816','#a65708'),'#603511',1.5);
   for(let i=0;i<8;i++){const x=828+26*i;poly([x,434,x+12,434,x+3,445,x-9,445],'#132330')}
   box(850,518,165,11,5,grad(518,11,'#5196ad','#143145'));
   wire('#f1e2b9',3,911,472,932,488,953,472);wire('#f1e2b9',3,911,485,932,501,953,485)
 }
 function bed(level,progress){
   let a=maxAngle*level;
   // Single moving attachment point. A rack slides as the bed pivots.
   const ax=pivotX-243*Math.cos(a),ay=pivotY-243*Math.sin(a);
   const length=Math.hypot(ax-520,ay-370);
   c.save();c.translate(520,370);c.rotate(Math.atan2(ay-370,ax-520)); 
   box(-13,-12,length+30,24,7,grad(-12,24,'#64798c','#152131','#081420'),'#08101b',2);
   box(-5,-6,length+12,6,2,'#8299a9');
   for(let x=6;x<length-9;x+=8)box(x,10,5,7,1,'#172a38','#8092a1');
   c.restore();gear(520,374,19,level*TAU);
   c.save();c.translate(pivotX,pivotY);c.rotate(a);
   poly([-313,-33,-271,-71,26,-71,5,-36],grad(-78,50,'#edf6c9','#fac724','#6b490a'),'#1e2133');
   beam(-263,-76,13,cyan);
   beam(-314,-52,3,coal);box(-316,-61,23,53,4,'#102133');
   c.restore();
   for(let n=0;n<4;n++){
     const x=-55-n*65,y=-64;
     // All four bricks start together. The closest one reaches the edge first.
     const edge=-x, speed=1010, total=1.42*progress;
     const slideTime=Math.sqrt(2*edge/speed),t=Math.min(slideTime,total);
     const along=x+.5*speed*t*t;
     let px=pivotX+along*Math.cos(a)-y*Math.sin(a);
     let py=pivotY+along*Math.sin(a)+y*Math.cos(a);
     let spin=a;
     if(total>slideTime){
       const f=total-slideTime,fallTime=.49;
       const u=clamp(f/fallTime),v=(365-slideTime*160)*Math.sin(a);
       const dest=488-(n>1?39:0);
       px+=u*(101+(n%2===0?37:-24));
       py+=v*fallTime*u+(dest-py-v*fallTime)*u*u;
       spin+=u*PI*1.8;
       if(f>fallTime)py-=Math.sin(PI*clamp((f-fallTime)/.17))*10
     }
     brick(px,py,spin,n)
   }
   c.save();c.translate(pivotX,pivotY);c.rotate(a);
   box(-314,-37,327,43,9,grad(-37,43,'#fff291','#ffdb0b','#e89402','#925611'),'#09172a',2);
   beam(-299,-16,14,gold);
   box(-317,-70,329,46,9,grad(-70,46,'#48dfef','#026e92','#001c38'));
   beam(-299,-55,14,cyan,false,31,24);
   beam(-296,-52,4,coal);beam(-296,-29,4,coal);
   beam(2,-56,3,silver,true,23,22);
   pin(-243,-10);pin(1,-10);
   box(-315,1,326,10,4,grad(1,10,'#45627d','#0a1a2e'));
   c.restore();pin(pivotX,pivotY,12)
 }
 function make(fn,canvas){
   const el=document.createElement('canvas');el.width=canvas.width;el.height=canvas.height;
   c=el.getContext('2d');c.scale(el.width/W,el.height/H);c.lineJoin='round';c.lineCap='round';fn();return el
 }
 function draw(canvas,level,progress,dir,poster){
   if(!sky){sky=make(background,canvas);truck=make(chassis,canvas)}
   c=canvas.getContext('2d');c.save();c.drawImage(sky,0,0);
   c.scale(canvas.width/W,canvas.height/H);c.lineJoin='round';c.lineCap='round';
   if(poster){c.translate(15,-9);c.scale(1.026,1.026)}
   container(false);c.drawImage(truck,0,0,W,H);bed(level,progress);container(true);
   // Indicator at the rear of the cab.
   const color=dir?'#72ffd6':'#ffaf29';
   box(433,143,12,16,5,color);glow(439,150,29,25,color+'90');
   for(const [x,y] of [[133,351],[149,354],[163,357]])glow(x,y,44,31,'#adfaff35');
   c.restore()
 }
 window.TiltScene={draw};
})();
