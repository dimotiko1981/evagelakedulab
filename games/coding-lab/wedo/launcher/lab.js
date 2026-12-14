(function(){
 'use strict';
 const {PI,sin,cos,min,max,sqrt,exp}=Math, TAU=2*PI;
 const clip=(n,a=0,b=1)=>max(a,min(b,n)), mix=(a,b,k)=>a+(b-a)*k;
 const smooth=t=>{t=clip(t);return t*t*(3-2*t)};
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const sizes=[1,.94,.87], lanes=[680,376,973];
 const layout=i=>({x:lanes[i],y:537-282*sizes[i],size:sizes[i]});
 const tint=['#ffdc38','#ff4c61','#4cf3ed','#fff5d5','#ff8a2c','#a389ff'];
 const airborne=720, resetAt=900;
 function halo(c,x,y,r,color,h=1){
  c.save();c.translate(x,y);c.scale(1,h);
  const g=c.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore();
 }
 function orb(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()}
 function star(c,x,y,r,color,rot=0,n=4){
  c.save();c.translate(x,y);c.rotate(rot);
  c.beginPath();
  for(let i=0;i<2*n;i++){
   const k=i%2?r*(n===5?.49:.22):r,a=i*PI/n;
   c.lineTo(k*sin(a),-k*cos(a))
  }
  c.closePath();c.fillStyle=color;c.fill();c.restore()
 }
 function sign(c,pic,g,t,u,complete,focus){
  const x=g.x,y=g.y,s=g.size;
  const pop=motion.matches||u<0?0:sin(u*.029)*exp(-u/140);
  const glow=u<0?0:clip(1-u/710);
  halo(c,x,536,246*s,'#010621ee',.15);halo(c,x,534,181*s,'#00031edc',.09);
  c.save();c.translate(x,539);c.scale(s,-.39*s);c.globalAlpha=.128;
  c.drawImage(pic,-240,-522,480,540);c.restore();
  halo(c,x,543,181*s,'#38deffc4',.16);
  c.save();c.translate(x,y);c.scale(s,s);c.translate(0,278);
  c.scale(1-pop*.034,1-pop*.068);c.rotate(.025*pop);c.translate(0,-278);
  halo(c,0,0,326,complete?'#ffd054bb':'#38bcfe99');
  if(focus){
   c.beginPath();c.arc(0,0,225,0,TAU);c.lineWidth=7;c.strokeStyle='#ffef94';c.stroke()
  }
  c.drawImage(pic,-240,-240,480,540);
  c.globalCompositeOperation='screen';
  for(let i=0;i<32;i++){
   const a=TAU*i/32,xx=cos(a)*193,yy=sin(a)*193-1;
   let b=(.5+.5*cos(i*.785-t*.005))**3;
   c.globalAlpha=clip(.13+.72*b+glow*.92);
   halo(c,xx,yy,23+glow*18,complete?'#8bffccff':'#ffb920ff');
   if(b>.74||glow>.45)star(c,xx,yy,13*b+glow*14,'#fff3cc');
  }
  c.globalAlpha=1;
  halo(c,0,-1,56+glow*161,'#ffb432bd');
  if(glow)halo(c,0,0,120,'#fffba782');
  c.restore();
 }
 // A deformable loop projected from a tilted plane. The fast part of the hop
 // stretches the loop, then it springs back and wobbles on the star.
 function band(c,x,y,r,angle,tilt,stretch,wave,time,alpha=1){
  c.save();c.translate(x,y);c.rotate(angle);
  const q=[],n=76,d=r*.143;
  for(let i=0;i<n;i++){
   let a=TAU*i/n,k=1+wave*(.052*sin(3*a+time*.007)+.034*cos(2*a-time*.004));
   let u=cos(a)*k,v=sin(a)*k;
   const z=v*sin(tilt),persp=1/(1-z*.095);
   q.push([u*r*stretch*persp,(v*cos(tilt)+wave*.04*sin(3*a-time*.008))*r/stretch*persp])
  }
  function line(color,width,off){
   c.beginPath();c.moveTo(q[0][0],q[0][1]+off);
   for(let j=1;j<n;j++)c.lineTo(q[j][0],q[j][1]+off);
   c.closePath();c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  c.globalAlpha=alpha;c.lineJoin='round';
  line('#31051b4b',d*1.77,d*.53);
  line('#800320',d*1.38,d*.12);
  line('#bf031c',d*1.20,-d*.06);
  line('#fc0b28',d*.91,-d*.22);
  line('#ff4840',d*.47,-d*.36);
  const shine=c.createLinearGradient(-r,0,r,0);
  ['#ffd4b9','#fff6f4','#fff4dc55','#ff674c33','#ffede7','#ffe48833'].forEach((col,i)=>shine.addColorStop(i/5,col));
  line(shine,d*.129,-d*.47);
  c.restore()
 }
 function hop(t,end,ts){
  const v=clip(t/airborne), a=v*(1.55-.55*v),bend=4*v*(1-v);
  return {x:mix(506,end.x,a)-132*bend,y:mix(571+sin(ts*.004)*5,end.y-3,a)-153*bend,
   r:mix(143,64*end.size,a),tilt:1.215*(1-v)+PI*v,
   angle:-.24+.05*sin(ts*.0025)*(1-v)+PI*v,
   stretch:1+.38*bend,wave:.75*(1-v)}
 }
 function flight(c,t,ms,g){
  let p=hop(ms,g,t);
  const v=clip(ms/airborne);
  if(v>0&&v<1){
   c.save();c.globalAlpha=sin(v*PI)*.72;
   c.lineCap='round';
   for(let j=0;j<4;j++){
    c.beginPath();
    for(let i=12;i>=0;i--){
      const h=hop(ms-16*i,g,t);
      c.lineTo(h.x+[-.74,.1,.76,-.38][j]*h.r,h.y+i*6)
    }
    const a=hop(ms-192,g,t),trail=c.createLinearGradient(a.x,a.y+72,p.x,p.y);
    const color=['#ffe9a7','#ff4538','#ffad47','#fff5da'][j];
    trail.addColorStop(0,color+'00');trail.addColorStop(1,color+'d1');
    c.lineWidth=[6,17,5,3][j];c.strokeStyle=trail;c.stroke();
   }
   for(let i=0;i<16;i++){
    const a=(i*89+ms*.35)%161;
    const h=hop(ms-a,g,t);
    star(c,h.x+cos(i*42)*h.r*.77,h.y+a*.22,(1-a/161)*9,i%2?'#fff5b4':'#ff856d');
   }
   c.restore()
  }
  halo(c,p.x,636-109*v,211-v*64,'#06051eaa',.135);
  if(v<.2)halo(c,p.x,630,166,'#ff2b4354',.2);
  band(c,p.x,p.y,p.r,p.angle,p.tilt,p.stretch,p.wave,t)
 }
 function burst(c,g,u,final){
  const f=clip(u/1000);c.save();c.translate(g.x,g.y);
  if(f<.54){
   c.globalAlpha=(1-f/.54)**2;
   c.beginPath();c.arc(0,0,70+450*(1-(1-f)**2),0,TAU);c.lineWidth=14;c.strokeStyle='#ffe682';c.stroke()
  }
  c.globalAlpha=clip(1.65-1.9*f);
  const count=final?92:53;
  for(let i=0;i<count;i++){
   const a=i*2.39996,vel=245+((i*73)%658),w=vel*f*(1-.42*f);
   const x=cos(a)*w,y=sin(a)*w+491*f*f-224*f;
   c.save();c.translate(x,y);c.rotate(a+f*(3+i%15));
   c.fillStyle=tint[i%6];
   if(i%4===0)star(c,0,0,9+i%9,i%3?'#fff58d':'#fff',a,5);
   else c.fillRect(-11,-4,18,8*cos(f*21+a));
   c.restore()
  }
  c.restore()
 }

 window.BullseyeScene=function(canvas,src){
  const c=canvas.getContext('2d'),img={};
  const loaded=Promise.all(['fair','bullseye'].map(id=>new Promise((resolve,reject)=>{
    const pic=new Image();pic.onload=()=>{img[id]=pic;resolve()};pic.onerror=reject;pic.src=src('art/'+id+'.webp')
  })));
  function resize(){
   const w=clip(Math.round(canvas.clientWidth*max(1.45,window.devicePixelRatio||1)/2)*2,680,1632);
   if(canvas.width!==w){canvas.width=w;canvas.height=w/2}
  }
  function draw(t,round,ms=-1,focus=false,off=false,demo=false){
   const still=motion.matches;
   if(still)t=0;
   const hit=ms>=airborne&&!off,u=hit?ms-airborne:-1,last=round===2,finished=hit&&last&&!demo;
   const g=layout(round),next=layout((round+1)%3),v=finished||off?0:smooth((u-480)/420);
   const at={x:mix(g.x,next.x,v),y:mix(g.y,next.y,v),size:mix(g.size,next.size,v)};
   c.setTransform(canvas.width/1360,0,0,canvas.height/680,0,0);
   c.drawImage(img.fair,0,0,1360,680);
   for(let j=0;j<20;j++){
    const x=(91+j*503)%1380,y=177+137*cos(22.7*j)+11*sin(t*.001+j);
    const k=(.5+.5*cos(.003*t+j))**4;
    if(k>.2){halo(c,x,y,23*k,'#ffe9ba83');star(c,x,y,k*11,'#ffffcd')}
   }
   sign(c,img.bullseye,at,t,still?-1:u,finished,focus);
   if(!hit){
    if(off&&!still){
     const n=clip(ms/420);
     band(c,506-116*n,571-64*sin(n*PI)+160*n,143-22*n,-.24-.72*n,1.215,1,.6,t,1-n*.8)
    }else flight(c,t,still?0:ms,g)
   }else{
    const wobble=still?0:exp(-u/140)*sin(u*.039);
    const fade=finished?1:1-smooth((u-368)/228);
    if(fade>0)band(c,g.x,g.y-3+wobble*10,g.size*64,PI+.09*wobble,PI,1-.23*wobble,.15,t,fade);
    if(!still)burst(c,g,u,last);
    if(v>0)band(c,506,571+(1-v)*195+5*sin(t*.004),143,-.24,1.215,1,.75,t,v);
    if(finished)for(let i=0;i<14;i++){
      const a=i/14*TAU+t*.00017;
      star(c,at.x+231*cos(a),at.y+231*sin(a),14+6*sin(3*a+t*.005),'#fff8a4',a,5)
    }
   }
  }
  function demo(t){
   if(motion.matches)return draw(0,0);
   const i=Math.floor((t%7500)/2500),step=t%2500;
   draw(t,i,step-880,false,false,true)
  }
  return {loaded,resize,draw,demo,layout,airborne,resetAt}
 }
})();
