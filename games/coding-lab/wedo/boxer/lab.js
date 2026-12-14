/* Punch Rhythm • The six textures are locally rendered model parts and the arena.
   One crank drives both rods. The opposite pin is half a turn ahead. */
(function(){
'use strict';
const {sin,cos,PI,exp,max,min,atan2}=Math,turn=PI*2;
const clip=(x,l=0,h=1)=>max(l,min(x,h));
const frac=x=>x-Math.floor(x);
const pieces=['core','arm','guide','axle','tire','arena'];
const W=1100,H=550;
window.PunchScene=(canvas,url)=>{
 const c=canvas.getContext('2d',{alpha:false}),img={};
 let cache,quality=1;
 const loaded=Promise.all(pieces.map(k=>new Promise((yes,no)=>{
   const item=new Image();item.onload=()=>{img[k]=item;yes()};item.onerror=no;item.src=url('art/'+k+'.webp');
 })));
 function glow(p,x,y,rx,ry,col,opacity=1){
   p.save();p.translate(x,y);p.globalAlpha*=opacity;p.scale(rx,ry);
   const g=p.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,col);g.addColorStop(.4,col+'86');g.addColorStop(1,col+'00');
   p.fillStyle=g;p.fillRect(-1,-1,2,2);p.restore();
 }
 function resize(scale=1.6){
   quality=scale;canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
   c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   cache=document.createElement('canvas');cache.width=canvas.width;cache.height=canvas.height;
   const p=cache.getContext('2d');p.scale(cache.width/W,cache.height/H);
   p.drawImage(img.arena,0,0,W,H);p.translate(556,7);
   // Reflections of the two footplates on the floor, with a soft edge.
   p.save();p.translate(0,480);p.rotate(-.061);
   p.save();p.scale(1,-.60);p.globalAlpha=.16;p.drawImage(img.core,-280,-480,560,530);p.restore();
   glow(p,0,3,308,36,'#020719',.99);glow(p,-147,10,128,26,'#010618',.96);
   glow(p,133,2,99,19,'#010818',.99);p.restore();
 }
 function chain(ax,ay,bx,by){
   c.save();c.translate(ax,ay);c.rotate(-atan2(bx-ax,by-ay));
   let length=Math.hypot(by-ay,bx-ax);
   for(let j=0;j<14;j++){
    const y=length*(j+.5)/14,r=j%2?1.52:3.18;
    c.beginPath();c.ellipse(0,y,r,length/21,0,0,turn);
    c.strokeStyle='#030813';c.lineWidth=4.5;c.stroke();
    const g=c.createLinearGradient(-r-1,y-2,r+1,y+1);
    for(const [a,b] of [[0,'#ffd9a8'],[.17,'#697c90'],[.55,'#1b2438'],[.83,'#b1e6ff'],[1,'#5586a7']])g.addColorStop(a,b);
    c.strokeStyle=g;c.lineWidth=2.35;c.stroke();
   }
   c.restore()
 }
 // Screen projection of the motor, guide bush and shaft in the same camera as the model.
 function arm(near,phase){
   const side=near?1:-1, a=PI*(phase+(near?0:1));
   const x=166.62+side*24.5,y=268.9+side*9;
   const u=x-23*cos(a),v=y-25*sin(a)+1.55*cos(a);
   const gx=x-73,gy=y+4.85;
   const angle=atan2(v-gy,u-gx)+.066;
   c.save();c.translate(x,y);c.rotate(a-.06);c.drawImage(img.axle,-38,-17,58,34);c.restore();
   c.save();c.translate(u,v);c.rotate(angle);
   // The distant end sits behind the curved face of the bag.
   if(!near)c.scale(.87,.968);else c.scale(1.042,1);
   c.drawImage(img.arm,-203,-25,230,62);c.restore();
   c.save();if(!near){c.fillStyle='#8099ab';c.fillRect(gx,gy-6,32,12)}c.translate(gx,gy);c.rotate(angle);c.drawImage(img.guide,-13,-15,30,30);c.restore();
 }
 function flash(x,y,t,col){
   if(t<0||t>=.48)return;
   let a=t/.48;
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-a)**1.85;
   glow(c,x,y,48,54,col,.43);glow(c,x,y,13,16,'#fffedf',.9);
   for(let j=0;j<14;j++){
     let ang=turn*j/14+.37*sin(j*9);
     let d=11+(20+((j*37)%57))*(.1+Math.sqrt(a)),len=8+((j*39)%22);
     c.save();c.translate(x+cos(ang)*d,y+sin(ang)*d+48*a*a);c.rotate(ang);
     c.fillStyle=j%3===0?'#fffbd9':col;c.beginPath();c.moveTo(-len*.34,0);c.lineTo(0,-1.7);c.lineTo(len,0);c.lineTo(0,1.7);c.fill();c.restore();
   }
   c.restore();
 }
 // Impulse response of the chain and the bag. The bottom moves first,
 // the suspension follows. Releasing the drive lets both modes decay.
 function swing(t,stop){
    let chain=0,tilt=0;
    for(let n=min(stop,Math.floor(t));n>=Math.ceil(t-4);n--){
      if(n<0)break;
      const dt=t-n;
      chain+=.151*sin(5.1*dt)*exp(-2.2*dt);
      tilt+=.316*sin(9.1*dt)*exp(-3.75*dt);
    }
    return [chain,tilt];
 }
 function draw(beat,{hit=-99,active=true,stop=Infinity,low=false,atRest=false}={}){
   if(!cache)return;
   c.drawImage(cache,0,0,W,H);
   c.save();c.translate(556,7);
   let phase=min(stop,beat),last=beat-Math.floor(phase);
   const [q,r]=atRest?[0,0]:swing(beat,stop);
   let topX=-56-141*sin(q),topY=58+141*cos(q);
   const shine=active&&beat>=0 && last<.4?(1-last/.4)**2:0;
   const won=beat-hit>=0&&beat-hit<.6;
   if(!low){
     c.save();c.globalCompositeOperation='lighter';
     for(let k=0;k<33;k++){
      const x=frac(sin(147*k+13.4)*152.3)*990-495,y=frac(k*.619+1-beat*.019)*397;
      const s=.62+frac(k*.93)*1.17;
      glow(c,x,410-y,s*2,s*2,x>0?'#95ecff':'#ffb866',.31+.25*cos(k*17+beat*2.35));
     }
     if(shine>0){glow(c,-379,91,178,74,'#ffb240',shine*.39);glow(c,356,80,209,94,'#52dfff',shine*.36)}
     c.restore();
   }
   arm(false,phase);
   c.drawImage(img.core,-280,0,560,530);
   chain(-64,56,topX-10*cos(r),topY-10*sin(r));
   chain(-50,59,topX+10*cos(r),topY+10*sin(r));
   c.save();c.translate(topX,topY);c.rotate(r+q*.5);c.drawImage(img.tire,-60,-12,120,190);c.restore();
   arm(true,phase);
   c.save();c.globalCompositeOperation='lighter';glow(c,-119,458,22,22,'#1e83ff',.78+shine*.2);c.restore();
   if(active&&!low&&beat>=0){
     const isNear=Math.floor(phase)%2===0;
     flash(topX+(isNear?43:32)-sin(r+q*.5)*85,isNear?291:270,last,won?'#4bffca':'#ffb22f');
   }
   if(won&&!low){
     let f=clip((beat-hit)/.6);c.save();c.globalCompositeOperation='lighter';
     c.lineWidth=3.6*(1-f);c.globalAlpha=.8*(1-f);c.strokeStyle='#5dffd5';
     c.beginPath();c.arc(topX,276,51+f*72,0,turn);c.stroke();c.restore();
   }
   c.restore();
 }
 return {loaded,resize,draw};
};
})();
