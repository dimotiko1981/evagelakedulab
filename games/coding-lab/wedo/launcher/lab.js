(function(){
 'use strict';
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,rad=pi/180;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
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
 function panel(c,x,y,w,h,r,col,border,lw=2){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();
  if(border){c.strokeStyle=border;c.lineWidth=lw;c.stroke()}
 }
 function orbit(c,x,y,w,h,col,lw,a=0,b=2*pi){
  c.beginPath();c.ellipse(x,y,w,h,0,a,b);c.strokeStyle=col;c.lineWidth=lw;c.stroke()
 }
 function star(c,x,y,s,col){
   quad(c,col,x,y-s,x+s*.16,y-s*.17,x+s*.76,y,x+s*.16,y+s*.17,x,y+s,x-s*.16,y+s*.17,x-s*.76,y,x-s*.16,y-s*.17)
 }
 // A stationary exhibit with a separate tabletop distance experiment.
 const X=p=>248+p*112;
 function screw(c,x,y){
  ellipse(c,x,y,8,8,'#0c1820');
  ellipse(c,x,y-1,6,6,grad(c,x,y-7,x,y+5,'#c7e2ee','#2d4357','#517287'));
  stroke(c,'#041022',2.4,x-2,y+2,x+2,y-3)
 }
 function bench(cover){
  const g=make(1360,680),c=g.getContext('2d');
  box(c,0,0,1360,680,grad(c,0,0,0,680,'#071021','#1b3654','#061528'));
  glow(c,38,224,340,'#07d6fa56',1.8);
  glow(c,1340,222,340,'#ffb76544',1.8);
  for(let u of [0,1]){
    c.save();if(u){c.translate(1360,0);c.scale(-1,1)}
    for(let i=0;i<42;i++)for(let j=0;j<21;j++)ellipse(c,8+j*13+6*(i%2),6+i*11,3,3,'#030d1a8c');
    for(let x of [19,246]){
      panel(c,x,0,7,461,2,u?'#ffbf6388':'#5adcffc2');
      glow(c,x,224,63,u?'#ffb6595a':'#5bbfff62',6)
    }
    for(let y of [15,395]){
      panel(c,62,y,151,35,7,'#06101a','#37505c');
      for(let j=0;j<9;j++){
       let x=79+j*15;
       stroke(c,'#293a49',7,x-5,y+29,x+5,y+7);
       stroke(c,'#0e1e2e',3,x-5,y+29,x+5,y+7)
      }
    }
    c.restore()
  }
  // Photo supplied by the workshop, with no synthetic parts or movement.
  const metal=grad(c,0,0,0,442,'#46617a','#1e3347','#738ca1','#34465b','#182538','#6b7b90');
  panel(c,265,-10,830,468,29,metal,'#030817',4);
  panel(c,277,-4,806,454,23,'#0e141b','#030b14',5);
  c.save();c.beginPath();c.roundRect(281,0,798,448,18);c.clip();c.drawImage(cover,281,0,798,449);c.restore();
  for(let x of [272,1088])for(let y of [20,426])screw(c,x,y);
  panel(c,59,65,152,315,46,metal,'#09162a',5);
  panel(c,70,75,130,289,38,'#091723','#3c5a71',2);
  for(let y of [127,220,313]){
   ellipse(c,135,y+3,45,45,'#050b10');
   ellipse(c,135,y,44,44,grad(c,125,y-44,140,y+44,'#e1f3ff','#576f82','#0c1a28','#59728b'));
   ellipse(c,135,y,39,39,'#070d17');
  }
  panel(c,1124,76,198,294,31,metal,'#0b1421',4);
  panel(c,1135,89,176,265,24,'#061020','#556779');
  panel(c,1146,100,154,241,16,grad(c,0,100,0,341,'#152c40','#061323','#142238'));
  for(let i=0;i<3;i++){
   panel(c,1168+i*41,113,29,6,3,'#577182');
   panel(c,1168+i*41,319,29,6,3,'#577182');
  }
  for(let y of [90,356])for(let x of [1139,1306])screw(c,x,y);
  // A low polished rail with nine independent positions.
  box(c,0,447,1360,233,grad(c,0,446,0,680,'#162638','#34516c','#16273f','#111f32','#0e1d2b'));
  box(c,0,447,1360,16,grad(c,0,446,0,464,'#061224','#40748b','#1c3246','#07121a'));
  box(c,0,457,1360,2,'#aca7996b');
  glow(c,129,472,320,'#13beff4a',.77);glow(c,1242,481,270,'#ff9b4c37',.69);
  for(let i=0;i<27;i++)stroke(c,'#030e2077',1.5,35+i*50,465,35+i*50+(i-13)*17,665);
  for(let y=483;y<678;y+=26)box(c,0,y,1360,1.3,'#799db826');
  panel(c,25,552,1314,107,35,'#08101b','#567a92',3);
  panel(c,29,546,1306,82,28,grad(c,0,546,0,622,'#7797ae','#34485c','#29394a','#8ca2ba','#152532'),'#0b192a',3);
  panel(c,40,554,1284,61,24,grad(c,0,554,0,615,'#0a1a2e','#0f283f','#203c50','#1d3952'),'#04213b',2);
  panel(c,70,572,1200,22,10,'#071326','#436782');
  box(c,60,604,1230,2,'#9cc0cf66');
  for(let i=0;i<9;i++){
   const x=X(i+1);
   for(let j=-2;j<3;j++){
    box(c,x+j*22-1.6,608,3.2,j===0?13:7,j===0?'#d2dee4':'#9db4c5');
   }
   ellipse(c,x,583,13,7,'#46647b');
   panel(c,x-40,632,80,11,5,'#1c3349','#425773');
  }
  for(let x of [53,1308])screw(c,x,638);
  for(let i=0;i<7;i++)quad(c,i%2?'#101e2b':'#f7b348',79+i*20,632,94+i*20,632,84+i*20,648,69+i*20,648)
  return g;
 }
 function led(c,y,on,hot){
  const col=hot?'#ffbd42':'#47ffd1';
  const bulb=c.createRadialGradient(122,y-22,2,135,y,36);
  (on?['#ffffff',col,hot?'#f4a311':'#10d099',hot?'#8f4314':'#047257']:['#55737f','#395064','#1a2c41','#0c1a29']).forEach((a,i)=>bulb.addColorStop(i/3,a));
  ellipse(c,135,y,34.8,34.8,bulb);
  if(on){glow(c,135,y,87,col+'9a');orbit(c,135,y,34.8,34.8,col,2)}
  ellipse(c,129,y-21,16,6,'#ffffff45');
  orbit(c,135,y,30,30,'#d7ffff42',2,.52,1.97)
 }
 function counter(c,count,pulse,success){
  const ink=success?'#66ffcd':pulse>.05?'#ffe792':'#84efff';
  c.save();c.translate(1223,220);c.scale(1.34,1.34);
  const flags=['abcdef','bc','abdeg','abcdg'][count];
  glow(c,0,0,69,ink+'1a',1.28);
  for(const [a,x,y,q] of [['a',0,-57,0],['b',36,-29,1],['c',36,29,1],['d',0,57,0],['e',-36,29,1],['f',-36,-29,1],['g',0,0,0]]){
   const l=q?26:33;
   c.save();c.translate(x,y);c.rotate(q*pi/2);
   if(flags.includes(a))glow(c,0,0,49,ink+'5a',.53);
   quad(c,flags.includes(a)?ink:'#1a3043',-l,0,-l+8,-7,l-8,-7,l,0,l-8,7,-l+8,7);c.restore()
  }
  c.restore()
 }
 function pointer(c,x,y,col){
  quad(c,col,x-13,y,x+13,y,x,y+14)
 }
 function track(c,img,t,pos,from,pulse,done){
  const x=X(pos),origin=X(from),tx=x-82,col=done||pulse>.05?'#47ffd1':'#4cdeff';
  glow(c,x,596,145,'#080c1eaa',.29);
  glow(c,151,599,135,'#040817cf',.27);
  const gradient=grad(c,222,0,tx,0,col+'66',col+'19');
  quad(c,gradient,199,519,tx,484,tx,562,199,533);
  stroke(c,col+'95',2,199,523,tx,490);
  stroke(c,col+'95',2,199,528,tx,556);
  c.save();c.lineCap='round';
  for(let j=0;j<4;j++){
    const u=(t*.85+j*.25)%1,px=213+u*(tx-210);
    c.globalAlpha=sin(pi*u)*.85;orbit(c,px,525,8+u*10,19+19*u,col,4,-1.09,1.09);
  }c.restore();
  c.drawImage(img.reader,33,425,224,241);
  for(let u of [-1,1])glow(c,204+u*22,520-u*5,18+16*pulse,col+'81');
  for(let j=1;j<=9;j++){
   const dot=X(j);
   if(j<=Math.round(pos)){
     panel(c,dot-40,632,80,11,5,col);
     glow(c,dot,639,55,col+'60',.4)
   }
  }
  const motion=x-origin;
  if(Math.abs(motion)>65){
    c.save();c.setLineDash([9,8]);c.lineWidth=3;
    c.strokeStyle='#ddeffece';c.beginPath();c.roundRect(origin-67,479,134,115,12);c.stroke();c.restore();
    const dir=Math.sign(motion);
    for(let j=0;j<3;j++){
     const xx=(origin+x)/2+(j-1)*35*dir;
     c.save();c.globalAlpha=.72+.27*sin(t*4-j);
     c.lineCap='round';c.lineJoin='round';
     stroke(c,'#031523',13,xx-10*dir,531,xx+4*dir,544,xx-10*dir,557);
     stroke(c,'#ffe254',7,xx-10*dir,531,xx+4*dir,544,xx-10*dir,557);c.restore()
    }
  }
  const w=194,h=w*204/216;
  c.drawImage(img.cube,x-w/2,450,w,h);
  glow(c,x,602,101,col+'77',.12);
  pointer(c,x,613,'#ffcb34');
  if(done){
    for(let i=0;i<15;i++){
     let v=Math.max(.08,.5+.5*sin(t*3+i*8.9));
     const sx=136+(i*193)%1100,sy=445-23*cos(i*67+t);
     glow(c,sx,sy,19*v,'#65ffdcaf');star(c,sx,sy,13*v,i%2?'#ffea93':'#caffee')
    }
  }
 }
 window.ReactionScene=function(canvas,src,photo){
  const c=canvas.getContext('2d'),img={};
  let bg;
  const loaded=Promise.all(['reader','cube','cover'].map(key=>new Promise((yes,no)=>{
   const pic=new Image();pic.onload=()=>{img[key]=pic;yes()};pic.onerror=no;
   pic.src=key==='cover'?photo:src('art/'+key+'.webp')
  }))).then(()=>{bg=bench(img.cover)});
  function resize(){
   const w=Math.min(1360,Math.max(680,Math.round(canvas.clientWidth*(window.devicePixelRatio||1)/2)*2));
   if(canvas.width!==w){canvas.width=w;canvas.height=w/2}
  }
  function draw(ms,pos=5,from=5,count=3,pulse=0){
   const t=ms/1000;
   c.setTransform(canvas.width/1360,0,0,canvas.height/680,0,0);
   c.drawImage(bg,0,0);
   for(let i=0;i<3;i++)led(c,127+i*93,i<3-count||i===3-count&&pulse>.5,i===3-count&&pulse>.5);
   counter(c,count,pulse,count===0);
   track(c,img,t,pos,from,pulse,count===0)
  }
  function demo(ms){
    if(reduced.matches){draw(0,5,5,3);return}
    const d=ms%9000;
    const steps=[5,2,8,8,5];
    const idx=Math.floor(d/2250);
    const v=d%2250,u=clamp((v-275)/870,0,1);
    const from=steps[idx],end=steps[idx+1],pos=from+(end-from)*u*u*(3-2*u);
    const count=[3,2,1,1][idx]-(v>=1630&&from!==end?1:0);
    const pulse=from===end||v<1190?0:clamp((1920-v)/430,0,1);
    draw(ms,pos,from,count,pulse)
  }
  return {loaded,resize,draw,demo}
 }
})();
