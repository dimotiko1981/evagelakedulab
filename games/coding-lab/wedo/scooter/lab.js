/* Sunset Ride. Each stop lasts two seconds. The turntable views and the
   wheel poses are renders of the same three-dimensional scooter. */
(function(){
'use strict';
const {sin,cos,PI,max,min,exp,floor,round}=Math;
const W=1100,H=550,turn=2*PI,travel=turn*32*5;
const mod=(n,x)=>((n%x)+x)%x;
const clamp=t=>max(0,min(1,t));
const ease=t=>t*t*(3-2*t);
const locations=['light','sail','mill'];
window.ScooterScene=(canvas,url)=>{
 const c=canvas.getContext('2d',{alpha:false}),img={};
 const wheelCanvas=document.createElement('canvas');
 wheelCanvas.width=988;wheelCanvas.height=942;
 const wc=wheelCanvas.getContext('2d');
 let oldFrame=-1,ready=false;
 function asset(k){
  return new Promise((resolve,reject)=>{
   const a=new Image();
   a.onload=()=>{img[k]=a;resolve()};
   a.onerror=reject;a.src=url('art/'+k+'.webp');
  })
 }
 const loaded=Promise.all(['sunset','road','scooter',...locations].map(asset)).then(()=>{ready=true});
 const additional=Promise.all(['rollers','leaves','view0','view1'].map(asset)).catch(()=>{});
 function resize(scale){
  canvas.width=round(W*scale);canvas.height=round(H*scale);
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 }
 function glow(x,y,w,h,center,rim,mid){
  c.save();c.translate(x,y);c.scale(w,h);
  const a=c.createRadialGradient(0,0,0,0,0,1);
  a.addColorStop(0,center);if(mid)a.addColorStop(.42,mid);a.addColorStop(1,rim);
  c.fillStyle=a;c.fillRect(-1,-1,2,2);c.restore();
 }
 function birds(time){
  for(let i=0;i<5;i++){
   let x=1010-mod(time*11+i*38+165,1340)+134,y=68+sin(i*4.2)*24+sin(time*.6+i)*7;
   let high=sin(time*3+i*1.7)*6;
   c.save();c.translate(x,y);c.scale(.7+.07*i,.7+.07*i);c.rotate(-.16);
   c.beginPath();c.moveTo(-14,-high);c.quadraticCurveTo(-6,-5-high*.72,0,1);
   c.quadraticCurveTo(6,-6-high*.72,14,-high);
   c.quadraticCurveTo(6,-2-high*.52,0,4);c.quadraticCurveTo(-6,-2-high*.52,-14,-high);
   c.fillStyle='#321e41d1';c.fill();c.restore();
  }
 }
 function reflections(time){
  for(let i=0;i<90;i++){
   const k=sin(i*73.9),v=sin(17.2*i+6),s=.5+.5*cos(time*3.5+i*1.24);
   const x=820+sin(i*.738)*k*(116+v*60)+5*sin(time*1.54+i),y=294+42*v;
   c.fillStyle='rgba(255,255,229,'+s*s*.92+')';
   c.fillRect(x,y,2+s*11,.5+s);
   if(s>.86&&i%7===0){glow(x,y,9,10,'#fffedbce','#ffd65200');c.fillRect(x,y-4,.86,9)}
  }
 }
 function coast(d,clock,leg,still){
  c.drawImage(img.sunset,0,0,W,390);
  reflections(clock);birds(clock);
  for(let j=-1;j<3;j++){
   const x=233+(d-j)*963,place=img[locations[mod(leg+j-1,3)]];
   if(x>1300||x< -180)continue;
   const near=place===img.sail,bob=near?1.8*sin(clock*1.9):0;
   const size=near?.86:.95;
   c.save();c.translate(x,near?310+bob:302);c.scale(size,size);
   if(near)c.rotate(.019*sin(clock*1.9));
   c.drawImage(place,-192,near?-208:-221,384,244);c.restore();
   if(x>595&&x<1035)glow(821,175,184,147,'#fff6a875','#ffac4400');
  }
  let x=mod((leg+d)*travel,1100);
  for(let px of [x-1100,x])c.drawImage(img.road,px,341,W+.25,209);
  glow(840,342,360,264,'#ffb942a0','#f4822800','#ff872d66');
  glow(833,340,132,203,'#fff09ebe','#ff924500');
  glow(86,491,470,235,'#2c509577','#28227600');
  glow(1090,472,320,174,'#38265687','#38265600');
  if(img.leaves){
   const b=still?0:sin(clock)*3;
   c.drawImage(img.leaves,-96,-70+b,444,250);
   c.save();c.translate(1100,0);c.scale(-1,1);
   c.drawImage(img.leaves,-18,-52-b,356,191);c.restore();
  }
 }
 function wheels(i){
  if(!i||!img.rollers)return img.scooter;
  if(i===oldFrame)return wheelCanvas;
  oldFrame=i;
  wc.clearRect(0,0,988,942);wc.drawImage(img.scooter,0,0,988,942);
  for(const [x,w,s] of [[52,112,0],[314,152,112]]){
   const l=round(x*1.9),r=round((x+w)*1.9);
   wc.clearRect(l,691,r-l,251);
   wc.drawImage(img.rollers,(i%3)*396+s*1.5,floor(i/3)*198,w*1.5,198,l,691,r-l,251);
  }
  return wheelCanvas;
 }
 function model(t,leg,d,still){
  const stopped=t>=3;
  const amplitude=[24,36,-22][mod(leg,3)];
  const arc=still?0:clamp((t-3)/2);
  let angle=42+2*round(amplitude*sin(PI*arc)**2/2);
  const sprite=floor((angle-20)/2),sheet=img['view'+floor(sprite/15)];
  if(!sheet)angle=42;
  const a=angle*PI/180,cs=cos(a),sn=sin(a);
  const X=555+(still?0:18*cos(d*turn)-18),Y=31+(stopped||still?0:.72*sin(d*75)*sin(PI*t/3));
  c.save();c.translate(X,Y);
  const project=(x,y,p)=>[x*cs+p*sn,y+5+.13917*(p*cs-x*sn)];
  const front=project(-191,455,0),rear=project(185,455,44);
  c.save();c.translate(0,459);c.rotate(-.117*sn);glow(-34,3,259,34,'#0e1020d9','#10082200','#180e29a9');c.restore();
  c.save();c.translate(...front);c.rotate(-.18);glow(-77,7,237,17,'#0f102752','#12102400');c.restore();
  for(let p of [front,rear,project(185,455,-44)]){
   glow(p[0],p[1]-1,44,8,'#0a0117ff','#10051b00','#0a041ac3');
  }
  if(angle===42)c.drawImage(wheels(stopped||still?0:mod(round(d*5*96),12)),-260,0,520,496);
  else {
   const n=sprite%15;
   c.drawImage(sheet,(n%5)*650,floor(n/5)*620,650,620,-260,0,520,496);
  }
  let lamp=project(-201,214,0);
  c.globalCompositeOperation='lighter';
  glow(...lamp,28,28,'#ffcd45bd','#ffca3400');
  glow(...lamp,76,2,'#fff1c078','#ffcd4400');
  glow(143,155,192,185,'#ff8e311e','#ffbd2500');
  c.restore();
 }
 function draw(leg,t,clock,still=false){
  if(!ready)return;
  // A short acceleration and coast keep tyre travel tied to the road.
  const k=.09,phase=clamp(t/3);
  let d=phase<k?phase*phase/(2*k):phase>1-k?1-k-(1-phase)**2/(2*k):phase-k/2;
  d=still?(phase>=1?1:0):clamp(d/(1-k));
  coast(d,still?0:clock,leg,still);
  model(t,leg,d,still);
 }
 return {loaded,additional,resize,draw};
};
})();
