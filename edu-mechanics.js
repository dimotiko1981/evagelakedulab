/* EVAGELAK EDU LAB — locally drawn Technic parts. Units are chosen by each assembly. */
(() => {
 'use strict';
 const TAU=Math.PI*2;
 // From the key light to the unlit edge of each moulded piece.
 const coats={
  gold:['#fff9b4','#ffe05b','#ffc509','#ee8a00','#a74800'],
  sun:['#ffffbd','#fffc45','#ffdf00','#db8700','#945300'],
  white:['#ffffff','#fffefe','#eeeef2','#afb6c4','#586374'],
  steel:['#fafaff','#d6e0e8','#99aabe','#627082','#293546'],
  black:['#a4b9ce','#45556c','#172236','#0d1220','#030611'],
  pink:['#ffd4e9','#ff67aa','#eb0273','#ac0052','#530037'],
  blue:['#beffff','#48f4fa','#00b9d6','#007ba9','#003459'],
  sea:['#befeff','#42e9fb','#008dac','#034e79','#001e39'],
  lime:['#faff97','#e5fd46','#b7d800','#82a207','#385218'],
  green:['#a1f796','#3ed278','#00a455','#05703f','#00351e'],
  red:['#ffddac','#ff624d','#fa1714','#b00012','#620315']
 };
 const blend=(c,colors)=>{colors.forEach((v,i)=>c.addColorStop(i/(colors.length-1),v));return c};
 function create(canvas,w,h){
  const c=canvas.getContext('2d');
  const scale=canvas.width/w;
  c.setTransform(scale,0,0,canvas.height/h,0,0);
  c.lineCap=c.lineJoin='round';
  function grad(x,y,u,v,...colors){return blend(c.createLinearGradient(x,y,u,v),colors)}
  function halo(x,y,r,...colors){return blend(c.createRadialGradient(x,y,0,x,y,r),colors)}
  function fill(color,edge,size){
   if(color){c.fillStyle=color;c.fill()}
   if(edge){c.lineWidth=size;c.strokeStyle=edge;c.stroke()}
  }
  function disk(x,y,r,color,edge,size=.8,b=r){
   c.beginPath();c.ellipse(x,y,r,b,0,0,TAU);fill(color,edge,size);
  }
  function box(x,y,a,b,r,color,edge,size=.8){
   c.beginPath();c.roundRect(x,y,a,b,r);fill(color,edge,size);
  }
  function shape(pts,color,edge,size=.8){
   c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
   if(color)c.closePath();fill(color,edge,size);
  }
  function at(x,y,fn,angle=0,sx=1,sy=sx){
   c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);fn();c.restore();
  }
  function gloss(x,y,r,p){
   return grad(x-.6*r,y-r,x+.5*r,y+r,p[0],p[1],p[2],p[2],p[3]);
  }
  function stud(x,y,r,p){
   disk(x+.04*r,y+.27*r,r*1.04,p[4]+'aa');
   disk(x,y+.13*r,r,grad(x-r,y,x+r,y,p[3],p[2],p[4]));
   disk(x,y,r,gloss(x,y,r,p),p[0]+'c0',r*.065);
   disk(x-r*.32,y-r*.61,r*.29,'#ffffff8a',null,0,r*.095);
  }
  function hole(x,y,r,p){
   disk(x,y,r,grad(x,y-r,x,y+r,p[4],p[0]));
   disk(x,y,.84*r,grad(x,y-r,x,y+r,'#02091a',p[4],p[3]));
   disk(x+.09*r,y-.12*r,.64*r,'#060e1fd6');
  }
  // Store only the fixed hardware of the current assembly, once per surface.
  function layer(){
   const base=document.createElement('canvas');
   base.width=canvas.width;base.height=canvas.height;
   base.getContext('2d').drawImage(canvas,0,0);
   return ()=>{c.clearRect(0,0,w,h);c.drawImage(base,0,0,w,h)};
  }
  return {c,grad,halo,disk,box,shape,at,stud,hole,gloss,layer,coats};
 }
 window.EduMechanics={create};
})();
