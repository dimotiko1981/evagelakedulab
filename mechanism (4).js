/* WeDo 2.0 — Christmas Lights. The ornaments and the Hub have independent inputs. */
(() => {
 'use strict';
 const {PI,sin,cos,hypot}=Math;
 const colors={9:'#ff3125',7:'#36f08b',5:'#277aff'};
 function create(canvas){
  const {c,grad,halo,disk,box,shape,at,stud,hole,gloss,layer,coats}=EduMechanics.create(canvas,550,760);
  const {lime:L,sun:Y,gold:A,red:R,blue:B,green:G,black:K,white:W,steel:S,sea:T}=coats;
  const g=(x,y,w,h,p)=>grad(x,y,x+w,y+h,p[0],p[1],p[2],p[2],p[3]);
  function brick(x,y,w,h,p,bevel=2){
   box(x,y+3,w,h,bevel,p[4]);
   box(x,y,w,h,bevel,g(x,y,w*.55,h,p),p[3],.65);
   box(x+1.4,y+1,w-2.8,1.9,1,p[0]);
   shape([[x+w-1,y+1],[x+w-1,y+h-1],[x+2,y+h-1]],null,p[4]+'7a',1.8);
  }
  function column(y,rows,p){
   brick(-21,y,42,rows*20,p);
   for(let i=0;i<rows;i++){
    for(const s of [-1,1])stud(s*10,y+9+i*20,6.25,p);
    if(i===2||i===5||i===8)hole(0,y+i*20+17,4.7,p);
   }
  }
  function strut(x,y,a,b,count,width,p){
   const d=hypot(a-x,b-y);
   at(x,y,()=>{
    const r=width/2;
    box(-r+1,-r+4,width,d+width,r*.68,p[4]);
    box(-r,-r,width,d+width,r*.68,grad(-r,0,r,0,p[0],p[1],p[2],p[2],p[3]),p[0],1);
    for(let i=0;i<count;i++)hole(0,d*i/(count-1),width*.315,p);
   },Math.atan2(y-b,a-x)*-1-PI/2);
  }
  function bulb(x,y){
   at(x,y,()=>{
    brick(-9,-12,18,14,K);brick(-10,-34,20,23,W,4);
    brick(-11,-15,22,4,A);
    disk(0,-38,14,grad(-9,-48,5,-25,'#fffdb5','#ffdf13','#ffb400','#e88800'),'#fff97e',.9,12);
    disk(-5,-44,4,'#ffffe9',null,0,2.4);
   });
  }
  function cap(x,y){
   brick(x-10,y-15,20,17,R,4);disk(x,y-15,10.5,g(x-7,y-18,12,8,R),R[0],.7,4.2);
   disk(x,y-18,6.3,R[2],R[0],.7,3.8);
   box(x-8,y-13,2.1,10,1,'#ffb9ab');
  }
  function tree(){
   // Base, cable, sensor, Smart Hub and the two little shoots.
   at(0,683,()=>disk(0,0,232,halo(0,0,232,'#020817','#00051090','#00081700')),0,1,.136);
   at(0,698,()=>disk(0,0,171,halo(0,0,171,'#a9dc3144','#a5d91d00')),0,1,.25);
   shape([[-117,687],[-104,634],[-63,574],[63,574],[104,634],[117,687]],grad(-109,682,109,682,K[3],W[2],K[1],W[2],K[3]),K[1]);
   shape([[-115,683],[-96,630],[96,630],[115,683],[86,696],[-86,696]],grad(-121,664,119,656,L[3],L[0],L[2],L[0],L[2]),L[4],2);
   for(let s of [-1,1])for(let i=0;i<4;i++)at(s*(92+i*3),644+i*10,()=>stud(0,0,6.8,L),0,1,.44);
   brick(-66,609,132,52,A);
   brick(-43,575,86,108,W);
   brick(-44,653,88,31,W);
   for(let i=-6;i<=6;i++)brick(i*6.28-2,649,4,27,W,1);
   brick(-11,581,22,32,S);
   for(const s of [-1,1]){
    at(s*65,664,()=>{
     disk(0,5,21,W[3],W[3],1,10);disk(0,0,21,W[1],W[0],1,9);
     disk(0,-2,9,G[3],G[2],1,5);
     for(const [w,color,dx] of [[11,G[4],0],[8,G[2],0],[1.7,G[0],-2]]){
      c.beginPath();c.moveTo(dx,-4);c.quadraticCurveTo(dx,-62,dx-16,-51);c.quadraticCurveTo(dx-20,-41,dx-13,-45);
      c.moveTo(dx,-11);c.quadraticCurveTo(dx+5,-36,dx+13,-28);
      c.lineWidth=w;c.strokeStyle=color;c.stroke();
     }
    },0,s,1);
   }
   c.beginPath();c.moveTo(6,556);c.quadraticCurveTo(173,465,151,572);c.strokeStyle=K[3];c.lineWidth=7;c.stroke();
   brick(109,565,45,24,W,5);
   for(let i=0;i<2;i++)disk(122+i*19,577,7,K[4],S[4],2);
   disk(122,577,3.1,'#c89cf9');disk(141,575,1.8,S[0]);
   // Rear A-frame. The left and right rails are mirror assemblies.
   for(let s of [-1,1]){
    c.save();c.scale(s,1);
    strut(23,107,99,357,14,25,W);
    strut(87,252,123,355,7,24,L);
    strut(63,254,99,357,7,26,L);
    strut(59,365,128,543,10,29,W);
    strut(73,362,141,541,11,25,L);
    strut(77,359,110,349,3,22,L);
    strut(31,99,84,252,9,24,L);
    for(let i=0;i<8;i++)at(47+6.32*i,100+19*i,()=>stud(0,0,5.1,L),-.32,.52,1);
    strut(83,254,99,270,2,23,L);
    brick(26,546,63,34,L);
    c.restore();
   }
   // Motor behind the spine and studded centre column.
   brick(-35,366,70,115,W);brick(-44,393,88,45,W);
   column(109,10,A);column(302,6,G);column(429,7,G);
   brick(-76,244,152,19,L);
   for(let s of [-1,1]){
    stud(s*84,253,9,K);
    stud(s*84,253,4.3,K);
    brick(s*10.8-10.8,81,21.6,41,B);
   }
   brick(-23,52,46,31,T,5);
   for(let i=-2;i<=2;i++)brick(8*i-3,58,6,21,B);
   brick(-10,36,20,22,R,4);
   disk(0,28,10,gloss(0,28,10,Y),'#fffdf4',1.5);
   brick(-22,30,44,16,R,5);
   brick(-12,33,24,16,R,3);
   for(const s of [-1,1]){
    bulb(s*101,407);
    brick(s*101-13,425,26,18,K);
    at(0,0,()=>{
     const section=[[19,539],[71,537],[92,538],[116,543],[139,554],[156,554],[156,584],[134,584],[105,570],[90,566],[20,566]];
     shape(section,grad(60,536,70,584,L[0],L[1],L[2],L[3]),L[3]);
     shape(section.slice(0,6),null,'#f8ff79',3);
     cap(146,559);
    },0,s,1);
   }
   brick(-117,409,234,23,L,4);
   brick(-41,413,82,24,B,3);
   for(let i=-1;i<=1;i++)brick(i*20-10,437,20,12,W);
   brick(-31,565,17,28,L);
   brick(14,565,17,28,L);
   brick(-17,568,34,32,W);
   brick(-13,571,26,25,S);
  }
  at(275,19,tree);
  const redraw=layer();
  function pulley(y,r,angle){
   at(0,y,()=>{
    disk(0,3,r,T[4],'#032334',1);
    disk(0,0,r,gloss(0,0,r,T),B[0],1.3);
    disk(0,0,r*.82,T[3],B[1],1);
    at(0,0,()=>{
     for(let j=0;j<6;j++){
      const a=j*PI/3;
      hole(r*.64*cos(a),r*.64*sin(a),r*.182,T);
     }
     disk(0,0,8,T[2],T[1],1);
     box(-5,-1.7,10,3.4,.4,W[2]);
     box(-1.7,-5,3.4,10,.4,W[2]);
    },angle);
    disk(-9,-16,10,'#b5edff60',null,0,3.1);
   });
  }
  function ornament(x,a,s){
   // Pivot at the fixed axle. The two round plates swing as a linked pair.
   const tilt=.39*sin(a),yaw=.26*s-.46*sin(a);
   at(x,431,()=>{
    brick(-8,0,16,45,K);
    disk(0,50,42,'#01061659');
    const depth=10*sin(yaw);
    at(0,47,()=>{
     for(let i=3;i>0;i--)disk(depth*i/3,3,40,T[3],T[2],.8);
     disk(0,0,40,gloss(0,0,40,B),B[0],1.4);
     for(let i=0;i<8;i++){
      const t=PI/8+i*PI/4;
      stud(30*cos(t),30*sin(t),6.3,B);
     }
     disk(0,1.5,20.6,G[4]);disk(0,0,20,gloss(0,0,20,G),G[1],.8);
     for(const i of [-9,9])for(const j of [-9,9])stud(i,j,6,G);
     hole(0,0,3.4,G);
    },0,cos(yaw),.95);
   },-tilt);
  }
  let last='';
  function draw(angle=0,light=0){
   const key=angle.toFixed(5)+'@'+light;
   if(last===key)return;
   last=key;
   canvas.dataset.swing=Number(sin(angle).toFixed(4));
   canvas.dataset.led=light;
   redraw();
   at(275,19,()=>{
    pulley(464,29,-angle);pulley(548,30,-angle);
    ornament(-100,angle,-1);ornament(100,angle,1);
    const color=colors[light];
    box(-14,596,28,16,3,'#596776','#fff',1.8);
    if(!color)return;
    c.save();c.globalCompositeOperation='screen';
    disk(0,590,115,halo(0,590,115,color+'ed',color+'58',color+'00'));
    disk(0,552,39,halo(0,552,39,color+'aa',color+'00'));
    at(0,703,()=>disk(0,0,87,halo(0,0,87,color+'8e',color+'00')),0,1,.45);
    c.restore();
    c.shadowBlur=23;c.shadowColor=color;
    box(-14,595,28,17,3,color,color,2);
    box(-10,598,20,9,2,'#fffeef');
    c.shadowBlur=0;
   });
  }
  draw();
  return draw;
 }
 window.ChristmasLab={create};
})();
