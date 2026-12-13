/* Dock 06. All model coordinates use the same orthographic projection as the part renders. */
(function(){
 'use strict';
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,rad=pi/180;
 const yaw=18*rad, tilt=13*rad, Y=sin(yaw), X=cos(yaw), Z=cos(tilt), T=sin(tilt);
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
 function depot(w){
  const a=make(w,680),c=a.getContext('2d');let seed=39015;
  function rng(){seed=seed*16807%2147483647;return seed/2147483647}
  c.translate(w/2,0);
  const fill=(y,h,col)=>box(c,-w/2,y,w,h,col);
  fill(0,680,grad(c,0,0,0,510,'#08101d','#173551','#356580','#151e33'));
  for(let k=-4;k<=4;k++){
   const x=k*315-160;
   const sunny=k>0;
   // Backlit industrial windows and corrugated shutters.
   box(c,x+3,0,293,193,grad(c,0,20,0,214,...(sunny?['#25384a','#a45842','#fa9b57']:['#0b263e','#196594','#5adfff'])));
   for(let j=0;j<52;j++){
    box(c,x+6+j*5.5,0,1.3,188,'#040c2340');
    box(c,x+6+j*5.5,207,1.3,259,'#79ceed20');
   }
   for(let j=0;j<7;j++)box(c,x+2+j*48,0,5,193,'#0e2031');
   for(let j=1;j<5;j++)box(c,x,j*42,295,4,'#0c1826');
   box(c,x,186,310,16,'#071424');box(c,x,204,296,7,'#527385');
   box(c,x,215,296,268,grad(c,0,220,0,474,'#0c1525','#435469','#1d2c3c'));
   for(let j=1;j<20;j++){
    box(c,x,207+j*13,295,5,'#03071766');box(c,x,212+j*13,295,2,'#b6f1ff22')
   }
   box(c,x-21,0,29,499,grad(c,x-21,0,x+6,0,'#1c3954','#071626','#030714','#395a73'));
   stripe(c,x-18,378,23,88,13);
   box(c,x+94,199,112,5,sunny?'#fff5ce':'#c6fbff');
   glow(c,x+150,202,111,sunny?'#ff8d19b9':'#00e7ffad',.45);
   c.font='900 72px sans-serif';c.textAlign='center';c.fillStyle='#bad9ec7a';
   c.fillText('0'+(6+k),x+148,301);
  }
  for(const s of [-1,1]){
   const amber=s===1,lit=amber?'#ffb44d':'#62edff';
   c.save();c.scale(s,1);
   // Steel roof trusses, lamps and overhead crane rail.
   for(let j=0;j<8;j++){
    const dx=j*124-161;quad(c,'#081725',dx,0,dx+35,0,dx+237,184,dx+224,184);
    box(c,j*174-116,0,4,125,'#061b27');
   }
   box(c,0,58,w/2,29,'#050e1d');box(c,0,86,w/2,7,'#b56825');box(c,0,89,w/2,2,'#fa9b37');
   for(let j=0;j<4;j++){
    const x=230+j*284;
    box(c,x-3,0,6,115,'#030912');
    quad(c,'#0d1620',x-24,106,x+24,106,x+40,128,x-40,128);
    box(c,x-36,126,72,5,'#ffffff');
    glow(c,x,131,110,amber?'#ffc672df':'#8de6ffc9',.48);
    quad(c,grad(c,0,129,0,430,amber?'#ffdb8d3c':'#adfaff3b','#ffffff00'),x-36,130,x+36,130,x+174,438,x-174,438);
   }
   for(let j=0;j<4;j++){
    const x=391+j*164;
    // Pallet racks, side rails and cartons
    for(let i=0;i<3;i++){
     let y=484-i*117;
     box(c,x,y-97,160,91,'#0c1927');
     for(let k=0;k<2;k++){
      const W=60+rng()*15,H=51+32*rng(),bx=x+9+k*76;
      box(c,bx,y-H,W,H,grad(c,bx,0,bx+W,0,...(amber?['#66321f','#af7448','#754126']:['#112f40','#336080','#172d45'])));
      box(c,bx+W*.42,y-H,11,H,'#ffc87740');box(c,bx+5,y-H+7,17,10,'#dedacc66');
      for(let m=0;m<8;m++)box(c,bx+7+m*1.6,y-H+8,.9,5,'#0009');
     }
     box(c,x,y,168,12,amber?'#8f3e20':'#1c506b');box(c,x,y,168,2,lit);
     box(c,x,y+12,168,10,'#040d1d');
    }
    box(c,x,126,12,380,'#0e202e');box(c,x,132,3,368,'#42657f');
    for(let j=0;j<3;j++)box(c,x+13,221+j*118,4,30,lit);
   }
   glow(c,365,254,416,amber?'#fe841760':'#11caff4f');
   c.restore();
  }
  fill(485,195,grad(c,0,485,0,680,'#152438','#2f4d65','#172c3f','#091325'));
  for(let k=-5;k<=5;k++){
   const x=k*182+26;
   quad(c,'#091526a1',x,487,x+1,487,x*1.96+3,680,x*1.96,680);
   glow(c,x,520,129,k>0?'#ff962d75':'#12c5ff6e',1.45);
   for(let i=0;i<60;i++){
    box(c,x+80*(rng()-.5),485+172*rng(),4+rng()*36,1.3,k>0?'#ffb0412d':'#85e7ff24')
   }
  }
  for(let j of [488,503,538,606,671]){
   fill(j,1.3,'#050e1b99');fill(j+1.6,1.2,'#ffffff1c');
  }
  for(const s of [-1,1]){
   c.save();c.scale(s,1);
   quad(c,'#feb625cc',329,487,341,487,696,680,664,680);
   quad(c,'#fcd58899',359,487,362,487,745,680,739,680);
   for(let k=0;k<5;k++)quad(c,'#ffc64fba',612+k*41,640,637+k*41,640,603+k*41,656,575+k*41,656);
   c.restore()
  }
  for(let i=0;i<3600;i++)box(c,(rng()-.5)*w,488+rng()*196,1+rng()*12,rng()*1.7,rng()>.5?'#c5efff12':'#010a161a');
  fill(0,680,grad(c,0,0,0,680,'#00081399','#07162712','#02142b00','#0107144f'));
  const bg=make(w,680),p=bg.getContext('2d');p.filter='blur(3px)';p.drawImage(a,-5,-5,w+10,690);p.filter='none';
  glow(p,w/2-260,405,410,'#89e9ff35');glow(p,w/2+310,386,384,'#ffaa4c33');
  return bg;
 }
 function lift(h){
  const a=Math.asin(sin(62*rad)*h/100);
  return {a,x:-118-192*cos(a),y:439-192*Z*sin(a)};
 }
 function pointer(h){const {x,y}=lift(h);return project(x-236,y-21,91)}
 function wheel(c,x,y,rot){
  c.save();c.translate(x,y);c.transform(X,-T*Y,0,Z,0,0);c.rotate(rot);
  c.fillStyle='#192e3d';c.beginPath();c.arc(0,0,32,0,2*pi);c.fill();
  for(let i=0;i<16;i++){
   c.rotate(pi/8);box(c,-4,-36,8,10,'#4c6875');box(c,-3,-35,6,6,'#a4bbc8')
  }
  for(const [r,color] of [[30,'#d7e4ea'],[27,'#667d87'],[23,'#334557'],[14,'#adc7d0'],[9,'#061523']]){
   c.fillStyle=color;c.beginPath();c.arc(0,0,r,0,2*pi);c.fill();
  }
  for(let i=0;i<6;i++){c.rotate(pi/3);box(c,-3,-27,6,15,'#afc2c8')}
  box(c,-3,-30,6,14,'#ffd341');box(c,-6,-2,12,4,'#ced4d9');c.restore()
 }
 window.LoadScene=function(canvas,src){
  const c=canvas.getContext('2d'),img={};
  const loaded=Promise.all(['base','arm','cargo'].map(n=>new Promise((resolve,reject)=>{
    const pic=new Image();img[n]=pic;pic.onload=resolve;pic.onerror=()=>reject(n);
    pic.src=src('art/'+n+'.webp');
  })));
  let bg,w;
  function resize(){
   if(!canvas.clientHeight)return;
   w=Math.round(clamp(680*canvas.clientWidth/canvas.clientHeight,774,2048)/2)*2;
   if(!bg||bg.width!==w){canvas.width=w;canvas.height=680;bg=depot(w)}
  }
  // Each pair of parallel arms shares an exact endpoint at the moving fork.
  // Interpolate sub-frame angles in the projected x/z plane between renders.
  function arms(ctx,a,d){
   const i=Math.round(a/(2*rad)),r=a-i*2*rad;
   const ca=cos(r),sa=sin(r),k=-T*Y;
   for(const y of [439,311]){
    const [x0,y0]=project(-118,y,d);
    ctx.save();ctx.translate(x0,y0);
    ctx.transform(ca+sa*k/Z,sa*(Z+k*k/Z)/X,-X*sa/Z,ca-k*sa/Z,0,0);
    ctx.drawImage(img.arm,3+331*(i%8),3+318*Math.floor(i/8),325,312,-220,-200,260,250);
    ctx.restore()
   }
  }
  function robot(ctx,h){
   const {a,x,y}=lift(h),[u,v]=project(x,y,0);
   arms(ctx,a,-110);
   ctx.drawImage(img.base,-205,-45,670,640);
   ctx.drawImage(img.cargo,u-270,v-260,340,350);
   arms(ctx,a,110);
   const p=project(-91,381,95);
   wheel(ctx,p[0],p[1],h*pi/42);
  }
  function guide(h,goal){
   const [px,py]=pointer(h),gy1=pointer(goal.hi)[1],gy2=pointer(goal.lo)[1],gx=-653;
   const on=Math.round(h)>=goal.lo&&Math.round(h)<=goal.hi,teal=on?'#76ff9a':'#5affd4';
   const top=pointer(100)[1],bottom=pointer(0)[1];
   box(c,gx-17,top-18,69,bottom-top+36,'#041728d9');
   for(let p=0;p<=10;p++)box(c,gx+13,pointer(p*10)[1],p%5?16:30,2.4,'#aecadcbe');
   box(c,gx,top-3,6,bottom-top+6,'#4f6879');
   glow(c,gx+22,(gy1+gy2)/2,91,teal+'70',.68);
   box(c,gx-10,gy1,79,gy2-gy1,teal+'99');
   box(c,gx-10,gy1,116,3,teal);box(c,gx-10,gy2-3,116,3,teal);
   c.save();c.setLineDash([12,6]);c.beginPath();c.moveTo(gx+47,py);c.lineTo(px,py);
   c.strokeStyle=on?'#ffffff':'#ffd642';c.lineWidth=4;c.stroke();c.restore();
   quad(c,'#060f21',gx+23,py-16,gx+23,py+16,gx+53,py);
   quad(c,'#ffe156',gx+27,py-10,gx+27,py+10,gx+46,py);
   box(c,gx-11,py-4,38,8,'#ffe156');glow(c,px,py,33,'#ffb100ce');
   c.fillStyle='#fff9b7';c.beginPath();c.arc(px,py,5,0,pi*2);c.fill();
  }
  const mirror=make(553,285),mc=mirror.getContext('2d');
  function draw(t,h,dir,goal,demo=false){
   if(!bg)return;
   const u=reduced.matches?0:t/6000*2*pi;
   c.drawImage(bg,0,0);c.save();
   for(let j=0;j<42;j++){
    const x=(j*733)%w+14*cos(j*2.7+u),y=43+j*247%410+30*sin(u*2+j);
    glow(c,x,y,2+j%5,x>w/2?'#ffbf637a':'#bcf9ff87')
   }
   const s=Math.min(.947,(w-32)/(demo?1038:1110));
   c.translate(w/2+(demo?63:116)*s,599-558*s);
   c.scale(s,s);
   // Soft reflected silhouettes on the polished floor.
   mc.setTransform(.52,0,0,.52,301,-26);mc.clearRect(-578,50,1064,549);
   mc.imageSmoothingQuality='low';robot(mc,h);
   c.save();c.translate(0,1086);c.scale(1,-1);c.globalAlpha=.16;
   c.drawImage(mirror,-579,50,1064,548);c.restore();
   glow(c,40,526,528,'#010817de',.17);glow(c,171,548,276,'#030612ef',.121);
   const L=lift(h);glow(c,L.x-115,551,219,'#030916ac',.165);
   for(const x of [20,287])for(const d of [-103,103]){
    const [p,q]=project(x,547,d);glow(c,p,q,103,'#000210fd',.166)
   }
   c.imageSmoothingQuality='high';robot(c,h);
   const [x,y]=project(140,0,0);
   if(dir){glow(c,x,y,62,'#ffc51878');glow(c,x,y,76,'#ffc22e6b',.09)}
   const [ex,ey]=project(52,190,2);glow(c,ex,ey,35,dir?'#72ff7dc8':'#51ecff47',.55);
   if(goal)guide(h,goal);
   c.restore()
  }
  function demo(t){
   const a=reduced.matches?0:pi*2*t/6000;
   const f=clamp(sin(a+.36)*1.13,-1,1);
   draw(t,50+40*f,Math.abs(f)===1?0:cos(a+.36)>0?1:-1,null,true);
  }
  return {loaded,resize,demo,draw};
 };
})();
