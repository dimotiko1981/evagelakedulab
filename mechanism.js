/* SPIKE Prime — push-ups. Dimensions in stud pitches. The motor angle drives both linkages. */
(() => {
 'use strict';
 const {sin,cos,hypot,atan2,PI}=Math, rad=PI/180;
 const R=[13,3.8], F=[0,1.05], spine=15.15, lever=4, forearm=6;
 const digits=['0e1111110e','040c04040e','0e11020c1f','1e010e011e','02060a1f02','1f101e011e','0e101e110e','1f01020408','0e110e110e','0e110f010e','1715151517','04021f0204'];
 const lit=(k,i)=>!!(parseInt(digits[k].slice(Math.floor(i/5)*2,Math.floor(i/5)*2+2),16)&(16>>(i%5)));
 // A turns through the shortest arc, from 290° through 360° to 0°.
 // Close the four-bar linkage R -> motor -> elbow -> F. R and F stay pinned.
 function joints(q){
  const crank=(10-70*q)*rad;
  let lo=0,hi=.55,theta,A,E;
  for(let i=0;i<24;i++){
   theta=(lo+hi)/2;
   A=[R[0]-spine*cos(theta), R[1]+spine*sin(theta)];
   E=[A[0]+lever*cos(crank-theta),A[1]+lever*sin(crank-theta)];
   if(hypot(E[0]-F[0],E[1]-F[1])>forearm)hi=theta;else lo=theta;
  }
  return {A,E,theta,crank};
 }
 function create(canvas){
  const {c,grad,halo,disk,box,shape,at,stud,hole,gloss,layer,coats}=EduMechanics.create(canvas,900,570);
  const {gold:Y,sun:L,white:W,steel:S,black:K,blue:B,pink:M}=coats;
  const X=[28,6.7],Yaxis=[18.5,-10.3],Z=[0,-31.3];
  const P=(x,y,z)=>[416+28*x+18.5*y,467+6.7*x-10.3*y-31.3*z];
  const shift=(a,b,t=1)=>[a[0]+t*b[0],a[1]+t*b[1]];
  const vec=(y,z)=>[18.5*y,-10.3*y-31.3*z];
  
  function plane(o,u,v,f){
   c.save();c.transform(...u,...v,...o);f();c.restore();
  }
  function block(o,u,v,w,n,d,h,p,r=.075){
   const b=shift(o,u,n),top=shift(o,w,h);
   plane(b,v,w,()=>{
    box(0,0,d,h,r,grad(0,h,d,0,p[2],p[3],p[3],p[4]),p[4],.032);
   });
   plane(o,u,w,()=>{
    box(0,0,n,h,r,grad(0,h,n*.22,0,p[1],p[2],p[2],p[3]),p[3],.035);
    box(.045,h-.074,n-.09,.05,.024,p[0]+'dd');
   });
   plane(top,u,v,()=>{
    box(0,0,n,d,r,grad(0,0,n,d,p[1],p[0],p[1],p[2]),p[0],.045);
   });
  }
  function fixed(x,y,z,w,d,h,p,r){block(P(x,y,z),X,Yaxis,Z,w,d,h,p,r)}
  // Axles extruded toward the viewer along a specified axis.
  function pin(o,u,v,w,r,len,p,cap){
   const t=shift(o,w,len);
   const aa=[-w[1],w[0]],ll=hypot(...aa);
   const n=[aa[0]/ll,aa[1]/ll];
   const r1=n[0]*u[0]+n[1]*u[1],r2=n[0]*v[0]+n[1]*v[1];
   const k=r/hypot(r1,r2);
   const off=[k*(r1*u[0]+r2*v[0]),k*(r1*u[1]+r2*v[1])];
   const plus=shift(o,off),minus=shift(o,off,-1);
   const ends=grad(...minus,...plus,...(off[1]>0?[p[3],p[0],p[1],p[2],p[4]]:[p[4],p[2],p[1],p[0],p[3]]));
   plane(o,u,v,()=>disk(0,0,r,p[3],p[4],.022));
   shape([plus,shift(t,off),shift(t,off,-1),minus],ends);
   plane(t,u,v,()=>{
    disk(0,0,r,gloss(0,0,r,p),p[0]+'b5',.022);
    if(cap)cap();
   });
  }
  function axle(x,y,z,len,r,p,cap){
   pin(P(x,y,z),Yaxis,Z,X,r,len,p,cap);
  }
  function beam(x,a,b,g,len,p,depth=.9){
   const d=hypot(b[0]-a[0],b[1]-a[1]);
   const dy=(b[0]-a[0])/d,dz=(b[1]-a[1])/d;
   const o=P(x,...a),u=vec(dy,dz),v=vec(-dz,dy),t=shift(o,X,depth);
   // Rounded end barrels and the moulded edges on the longitudinal faces.
   for(const z of [a,b])axle(x,...z,depth,g,p);
   for(const side of [-1,1]){
    const corner=shift(o,v,g*side);
    plane(corner,u,X,()=>box(0,0,d,depth,.016,grad(0,0,0,depth,p[4],p[2],p[2],p[1]),p[3],.018));
   }
   plane(t,u,v,()=>{
    box(-g,-g,d+g*2,2*g,g,grad(0,-g,0,g,p[1],p[2],p[2],p[3]),p[0]+'cf',.028);
    for(let i=0;i<=len;i++)hole(d*i/len,0,g*.68,p);
   });
  }
  function shade(x,y,r,b,opacity){
   at(x,y,()=>disk(0,0,r,halo(0,0,r,'rgba(0,5,16,'+opacity+')','#00122200')),0,1,b/r);
  }
  // Petrol studio, perforated plate, Large Hub, rear pivot and fixed crossbar.
  box(0,0,900,570,0,grad(0,0,0,570,'#021825','#05394a','#052333','#06141c'));
  disk(405,150,575,halo(405,150,575,'#22879195','#00597236','#000c1c54'));
  box(0,322,900,250,0,grad(0,322,0,570,'#31556500','#3c5a70a8','#102e3b'));
  shade(493,433,467,146,.92);shade(205,391,182,52,.97);
  at(435,502,()=>disk(0,0,411,halo(0,0,411,'#e5a30155','#c6860600')),.16,1,.21);
  fixed(-6.5,-1,-.8,13,15,.8,Y);
  plane(P(-6.5,-1,-.8),X,Z,()=>{for(let i=1;i<13;i++)hole(i,.4,.276,Y)});
  plane(P(6.5,-1,-.8),Yaxis,Z,()=>{for(let i=1;i<15;i++)hole(i,.4,.276,Y)});
  plane(P(0,0,0),X,Yaxis,()=>{
   for(let j=13;j>=0;j--)for(let i=-6;i<=6;i++){
    disk(i,j,.43,'#ffb507','#fcda24',.043);
    disk(i,j,.32,grad(i,j-.3,i,j+.3,'#ffdb23','#e89700','#c56e00'),'#efaf0f',.026);
   }
   disk(0,5.5,6.5,halo(0,5.5,6.5,'#471600ab','#481c0014','#55200000'));
  });
  // Hub. Its face is kept separate so the matrix can display the actual value of K.
  fixed(-12.15,1,-.71,5.26,2.88,9.3,Y,.25);
  fixed(-12.15,.88,-.71,5.26,.68,9.28,W,.22);
  plane(P(-12.15,.82,8.57),X,[0,31.3],()=>{
   box(0,0,5.26,9.28,.32,grad(0,0,5,9,'#ffffff','#edf1f7','#c5ceda'),W[0],.04);
   for(const x of [.37,4.89]) for(const y of [.35,8.93])hole(x,y,.13,W);
   disk(4.22,1.01,.60,'#a5b1bd');disk(4.22,1.01,.515,'#2179ff');
   disk(4.22,1.01,.421,'#49e0ff');disk(4.22,1.01,.34,'#e0eaf2');
   for(const x of [.94,4.32])disk(x,6.82,.38,'#dbe1ea','#9aa6b2',.05);
   disk(2.63,7.94,.97,halo(2.63,7.94,.97,'#14fabf','#00ffc68a','#06fcdb00'));
   disk(2.63,7.94,.61,'#7efffa','#00e6c6',.06);disk(2.63,7.94,.49,gloss(2.63,7.94,.49,W));
  });
  plane(P(-6.89,1.65,-.71),Yaxis,Z,()=>{
   for(let j=0;j<3;j++)box(.1,2.3+j*1.6,.48,1.06,.08,'#162038','#7a7d80',.074);
   for(let j=0;j<8;j++)hole(1.47,.85+j*1.09,.31,Y);
  });
  fixed(-5.15,12.42,0,10.3,1.15,.98,K);
  for(const s of [-1,1]){
   beam(s*2.15-.45,[13,.54],R,.49,3,B);
   axle(s*2.15-.64,...R,1.4,.28,K,()=>hole(0,0,.2,S));
  }
  axle(-2.2,...R,4.65,.21,S);
  for(const x of [-5.64,5.64]){
   pin(P(x,0,0),X,Yaxis,Z,.27,1.05,S);
  }
  axle(-5.88,...F,11.76,.25,W,()=>hole(0,0,.19,S));
  axle(-3.1,...F,6.2,.23,L);
  for(const x of [-6.07,5.27])axle(x,...F,.8,.33,S,()=>hole(0,0,.204,K));
  const redraw=layer();
  function matrix(k){
   plane(P(-12.15,.82,8.57),X,[0,31.3],()=>{
    for(let i=0;i<25;i++){
     const x=.94+i%5*.84,y=2.24+Math.floor(i/5)*.84,hot=lit(k,i);
     if(hot)disk(x,y,.76,halo(x,y,.76,'#ffb117dc','#fda20000'));
     box(x-.276,y-.276,.552,.552,.12,hot?'#fffbd0':'#c6cfd8',hot?'#ffb822':'#d7e1eb',.043);
    }
   });
  }
  function draw(q,k=0){
   const {A,E,theta,crank}=joints(q);
   const ct=cos(theta),st=sin(theta),U=vec(ct,-st),V=vec(st,ct),front=U.map(v=>-v);
   const T=(x,y,z)=>P(x,A[0]+y*ct+z*st,A[1]-y*st+z*ct);
   const part=(x,y,z,w,d,h,p)=>block(T(x,y,z),X,U,V,w,d,h,p);
   redraw();matrix(k);
   canvas.dataset.motor=Math.round(360-q*70)%360;
   canvas.dataset.display=k;
   plane(P(0,0,.03),X,Yaxis,()=>{disk(0,4.7,5.6,halo(0,4.7,5.6,'#64280073','#80270000'),null,0,7.3)});
   // White cable running from the controller to the motor.
   for(const [color,width] of [['#838895',14],['#f5f2ea',10],['#ffffff',2.4]]){
    c.beginPath();c.moveTo(...P(-6.9,1.94,3.8));
    c.bezierCurveTo(...P(-5,7,3.6),...T(-4.3,8.5,-1),...T(-1,4,0));
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
   }
   function wheel(x){
    axle(x,...A,.54,1.25,K,()=>{
     disk(0,0,1.08,null,K[0],.024);
     at(0,0,()=>{
      for(let j=0;j<6;j++)hole(.77*cos(j*PI/3),.77*sin(j*PI/3),.235,K);
      disk(0,0,.43,K[4],K[2],.06);
     },crank-theta);
    });
   }
   function arms(s){
    const x=s*3.48-.43,m=s*2.52-.41;
    const wrist=()=>beam(x,F,E,.485,6,B,.86);
    const link=()=>beam(m,A,E,.48,4,M,.82);
    if(s<0){wrist();link();wheel(-2.01)}
    else{wheel(1.48);link();wrist()}
    axle(s>0?2.45:-3.96,...E,1.91,.249,S,()=>hole(0,0,.188,K));
    axle(x-.08,...F,1.01,.31,L);
   }
   arms(-1);
   // Rigid upper body travels about R with the motor and face assembly.
   for(const x of [-2.04,1.12]){
    beam(x,[A[0]+4*ct,A[1]-4*st],R,.475,11,K);
    beam(x,[A[0]+3*ct,A[1]-3*st],[A[0]+9*ct,A[1]-9*st],.53,6,B);
   }
   axle(1.95,...R,.82,.261,S,()=>hole(0,0,.19,K));
   part(-1.5,2,-1.23,3,4,2.38,B);
   part(-1.5,-1.52,-1.3,3,4.12,2.6,W);
   part(-1.49,-1.41,1.3,2.98,7.37,.28,S);
   for(const x of [-1.6,.65]){
    beam(x,[A[0]-1.07*ct+1.57*st,A[1]+1.07*st+1.57*ct],
         [A[0]+7.93*ct+1.57*st,A[1]-7.93*st+1.57*ct],.47,9,K);
   }
   part(-1.28,7.44,.05,2.63,.88,1.57,B);
   const teeth=24;
   pin(T(0,-1.48,1.08),X,V,front,1.47,.72,S,()=>{
    for(let i=0;i<teeth;i++)at(0,0,()=>{
     box(-.129,1.37,.258,.36,.038,grad(-.14,0,.13,0,S[4],S[1],S[2]),S[1],.021);
    },i*2*PI/teeth);
    disk(0,0,1.31,gloss(0,0,1.31,S),W[0],.032);
    for(let i=0;i<6;i++)hole(.97*cos(i*PI/3),.97*sin(i*PI/3),.259,S);
   });
   for(const x of [-.89,.89]){
    pin(T(x,-2.16,1.03),X,V,front,.885,.99,W,()=>{
     disk(0,0,.79,gloss(0,0,.79,W),W[0],.04);
     disk(0,-.074,.44,grad(0,.35,0,-.45,'#2b3341','#070913','#03040a'),'#22212b',.02);
     disk(-.13,.061,.118,'white');disk(.16,-.26,.044,'#c7e6ea');
    });
   }
   arms(1);
  }
  draw(1);
  return draw;
 }
 const descend=.49,wait=.10,up=.49,beep=.20,cycle=descend+wait+up+beep,countIn=2.3;
 const ease=t=>t*t*(3-2*t);
 function sample(t){
  if(t<countIn)return {q:1,n:0,mark:t<1.8?3-Math.floor(t/.6):11,stage:'start'};
  const n=Math.min(10,Math.floor((t-countIn+1e-8)/cycle)),r=Math.max(0,t-countIn-cycle*n);
  if(n===10||r>=descend+wait+up-1e-8)return {q:1,n,stage:'high'};
  if(r<descend-1e-8)return {q:1-ease(r/descend),n,stage:'down'};
  if(r<descend+wait)return {q:0,n,stage:'low'};
  return {q:ease((r-descend-wait)/up),n,stage:'rise'};
 }
 // A hands-on workshop demonstration. Moving the slider solves the linkage at any angle.
 function explore(node){
  const c=document.createElement('canvas');
  c.width=1350;c.height=855;c.setAttribute('role','img');
  c.setAttribute('aria-label','Ο Αθλητής με βραχίονες, μοχλούς και κινητήρα A');
  const label=document.createElement('label'),slider=document.createElement('input'),out=document.createElement('output');
  slider.type='range';slider.min=290;slider.max=360;slider.value=290;
  slider.setAttribute('aria-label','Γωνία κινητήρα A');
  label.append('Κινητήρας A',slider,out);
  const el=document.createElement('div');el.className='athlete-rig';el.append(c,label);node.replaceChildren(el);
  const draw=create(c);
  function turn(){
   const value=Number(slider.value);
   draw((360-value)/70);out.textContent=(value%360)+'°';slider.setAttribute('aria-valuetext',out.textContent);
  }
  slider.oninput=turn;turn();
 }
 window.PushUpLab={create,joints,lit,explore,sample,descend,wait,up,cycle,countIn,ease};
})();
