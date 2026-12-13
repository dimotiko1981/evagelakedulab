/* Aegean heliport. The background is cached, both shafts use independent
   angular velocities and the three-dimensional blades have 3:2 symmetry. */
(function(){
  'use strict';
  const pi=Math.PI, clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const palette=['#ffd585','#fff9c6','#b0eaff','#fc7847'];
  const waterline=392;
  function haze(c,x,y,r,color,ratio=1){
    const g=c.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
    c.save();c.translate(x,y);c.scale(1,ratio);c.fillStyle=g;
    c.fillRect(-r,-r,r*2,r*2);c.restore();
  }
  function background(w){
    const bg=document.createElement('canvas');bg.width=w;bg.height=680;
    const c=bg.getContext('2d'), edge=w/2;
    let seed=1489;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    function ramp(x,y,X,Y,...colors){
      const gr=c.createLinearGradient(x,y,X,Y);
      colors.forEach((v,i)=>gr.addColorStop(i/(colors.length-1),v));return gr;
    }
    function box(x,y,a,b,col){c.fillStyle=col;c.fillRect(x,y,a,b)}
    function line(x,y,X,Y,col,width=1){
      c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
    }
    function disc(x,y,a,b,color,width=0){
      c.beginPath();c.ellipse(x,y,a,b,0,0,pi*2);
      if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}else{c.fillStyle=color;c.fill()}
    }
    function polygon(points,col){
      c.fillStyle=col;c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fill();
    }
    c.translate(edge,0);
    const sun=Math.min(edge*.78,467);
    box(-edge,0,w,400,ramp(0,0,0,400,'#0c2850','#246ea1','#5bafc7','#faaca0','#ffdd8d'));
    haze(c,sun,289,490,'#ffb779cc',.94);
    haze(c,-340,180,360,'#69dfef58',.85);
    for(let i=0;i<140;i++){
      const x=rand()*w-edge,y=rand()*115;
      disc(x,y,.6+rand(),.6+rand(),'#f6fcffd0');
    }
    // Long cloud banks lit at their lower edges.
    for(let g=0;g<21;g++){
      const x=rand()*(w+280)-edge-140, y=46+rand()*243, len=36+rand()*146;
      c.save();c.translate(x,y);c.rotate(-.08);c.globalAlpha=.35+rand()*.28;
      for(let j=0;j<20;j++){
        const X=(rand()-.5)*len*2.7,Y=(rand()-.5)*13,r=rand()*len*.88;
        disc(X,Y+3,r,1+rand()*3,'#ffd3ab6b');
        disc(X,Y,r,1+rand()*4,y>174?'#fc937b82':'#70b3d350');
      }
      c.restore();
    }
    for(let g=0;g<25;g++){
      c.save();c.translate(sun,307);c.rotate(1.05+rand()*4.1);
      const gradient=ramp(0,0,390,0,'#fff1c211','#fff1c200');
      polygon([[0,0],[420,-4-rand()*14],[420,20]],gradient);c.restore();
    }
    haze(c,sun,299,215,'#ff8b38ec');haze(c,sun,299,115,'#ffe890eb');
    disc(sun,299,46,46,'#fffad7');haze(c,sun,299,187,'#ffffd873',.09);
    // Receding ridgelines and a sheltered coastal town.
    function ridge(base,amp,phase,color,low){
      const peak=x=>base+amp*(.38*Math.sin(x*.012+phase)+.17*Math.sin(x*.034+phase)+.11*Math.sin(x*.072)+.53*Math.sin(x*.005+phase))+.5*Math.sin(.28*x);
      const points=[[-edge,low]];
      for(let x=-edge;x<=edge+3;x+=3)points.push([x,peak(x)+rand()*2.2]);
      points.push([edge+3,low]);polygon(points,color);
    }
    ridge(324,41,2.1,ramp(-edge,0,edge,0,'#344e82','#9a7a95','#da817c'),398);
    ridge(360,46,3.8,ramp(-edge,0,edge,0,'#1b436b','#494f7a','#aa676e'),400);
    box(-edge,waterline,w,198,ramp(0,waterline,0,573,'#ffb88d','#5390ad','#1b536f','#09243e'));
    haze(c,sun,412,230,'#ffd487b2',.69);
    for(let j=0;j<1540;j++){
      const x=rand()*w-edge,y=394+rand()*154,r=rand();
      box(x,y,2+Math.pow(r,3)*59,rand()*1.7,y<442?'#ffe9c452':'#d5faff33');
    }
    for(let i=0;i<290;i++){
      const y=rand()*131,x=sun+(rand()+rand()-1)*(49+y*.84);
      box(x,392+y,rand()*40,1+rand()*1.8,palette[i%2]+'97');
    }
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      const coast=s<0?-36:edge*.65;
      const hill=x=>425-98*Math.min(1,(x-coast)/440)-13*Math.sin(x*.024)-Math.sin(x*.051)*6;
      const points=[[coast,426]];
      for(let x=coast;x<=edge+8;x+=4)points.push([x,hill(x)-rand()*3]);
      points.push([edge+8,430]);
      polygon(points,ramp(0,320,0,420,'#112953','#223962','#112844'));
      for(let j=0;j<220;j++){
        const x=coast+40+rand()*(edge-coast),y=427-rand()**2*(428-hill(x)-5);
        box(x,y,3+rand()*13,4+rand()*8,'#14344d');box(x,y,5,1.8,'#354e6e');
        const col=palette[j%4];box(x+1,y+2,1.6+rand()*2,1.7,col);
        if(j%4===0)haze(c,x,y+2,9,col+'81');
        if(y>413)haze(c,x,438,3,col+'4d',6);
      }
      c.restore();
    }
    // Raised flight deck with layered rails and recessed runway markers.
    box(-edge,512,w,168,ramp(0,512,0,680,'#122c47','#23415c','#06182c'));
    for(let i=-16;i<=16;i++)line(i*45,512,i*118,680,'#7ba7ce42',1.5);
    for(let i=0;i<5;i++)line(-edge,512+i*i*10,edge,512+i*i*10,'#7ba7ce45');
    for(let s of [-1,1]){
      c.save();c.scale(s,1);
      const x=Math.min(491,edge-35);
      for(let n=0;n<3;n++)line(270,467+15*n,edge,467+15*n,'#11263c',4);
      for(let n=280;n<edge;n+=62)line(n,461,n,512,'#0c1a34',8);
      box(x-11,387,22,125,'#0f203a');
      box(x-4,390,4,117,'#345e76');box(x-12,382,24,17,'#193550');
      box(x-8,380,16,6,'#ffe476');haze(c,x,382,28,'#ff9b27b0');
      for(let i=0;i<6;i++)box(x-7,400+i*9,13,4,'#47dfff');
      c.restore();
    }
    const steel=ramp(-475,0,475,0,'#061329','#396786','#10223d','#345478','#111c39','#315579','#091731');
    disc(-30,592,486,104,'#051324');
    disc(-30,585,480,100,steel);disc(-30,577,480,98,'#081833');
    disc(-30,573,479,94,'#76a3c6',3);
    disc(-30,573,466,91,ramp(0,487,0,652,'#0e2d4d','#335b7a','#0d2b4a'));
    disc(-30,573,449,88,'#0b2238',8);
    c.setLineDash([23,13]);disc(-30,573,450,88,'#ffc237',6);c.setLineDash([]);
    for(let i=0;i<36;i++){
      const a=i/18*pi;
      line(-30+320*Math.cos(a),573+63*Math.sin(a),-30+438*Math.cos(a),573+84*Math.sin(a),'#8edbff4a',2);
    }
    disc(-30,573,376,73,'#041831',7);disc(-30,573,377,73,'#58eeff',2.4);
    disc(-30,573,365,71,'#14d2ff54',8);
    disc(-30,573,304,58,'#bde3ed',4);
    box(-135,538,44,74,'#c7e4ea');box(33,538,44,74,'#c7e4ea');box(-117,568,163,14,'#c7e4ea');
    for(let i=0;i<18;i++){
      const a=pi*i/9,x=-30+417*Math.cos(a),y=573+81*Math.sin(a);
      disc(x,y,12,4,'#061222');disc(x,y-2,7,3,'#d7ffff');
      haze(c,x,y-3,26,'#1df4ffcc',.65);
    }
    return bg;
  }

  window.FlightScene=function(canvas,src){
    const c=canvas.getContext('2d'),img={};
    const names=['body','main','tail'];
    // Columns, cell stride and source size. Transparent gutters keep adjacent
    // rotor frames separate when scaling the sprite sheets on smaller screens.
    const sheets={main:[3,884,234,879,229],tail:[4,274,278,270,273]};
    const loaded=Promise.all(names.map(n=>new Promise((resolve,reject)=>{
      const pic=new Image();img[n]=pic;pic.onload=resolve;pic.onerror=()=>reject(n);
      pic.src=src('art/'+n+'.webp');
    })));
    let bg,w=1350,ok=false,alpha=1,beta=14,alt=0,vel=0,last=0;
    function resize(){
      if(!canvas.clientHeight)return;
      w=Math.round(clamp(680*canvas.clientWidth/canvas.clientHeight,825,2200)/2)*2;
      if(!bg||bg.width!==w){canvas.width=w;canvas.height=680;bg=background(w)}
    }
    loaded.then(()=>{ok=true;resize()},()=>{});
    function render(t,H,A,B,I,J,demo=false){
      if(!ok||!bg)return;
      const motion=!reduced.matches, running=A+B>0, calc=motion?H:(demo?62:H);
      const s=demo?Math.min(1.09,(w-54)/812):Math.min(.975,(w-42)/824);
      const wiggle=motion&&running?Math.min(1,calc/32):0;
      const bob=(3.1*Math.sin(t*.00314)+2*Math.cos(t*.00628))*wiggle;
      const y=590-calc+bob;
      c.drawImage(bg,0,0);c.save();c.translate(w/2,0);
      const dx=-40*s+wiggle*6*Math.sin(t*.00314);
      haze(c,dx-26,565,330*s,'#010717c9',.169);
      c.globalAlpha=clamp(1-calc/199,.25,1);
      haze(c,dx-46,587,288*s,'#000513f9',.077);
      haze(c,dx-70,553,220*s,'#030815cd',.079);
      c.globalAlpha=1;
      if(running){
        const x=dx-132*s;
        c.save();c.globalCompositeOperation='screen';
        const beam=c.createLinearGradient(0,y-76,0,586);
        beam.addColorStop(0,'#73f8ff54');beam.addColorStop(1,'#64f8ff02');
        c.fillStyle=beam;c.beginPath();c.moveTo(x-15,y-78*s);c.lineTo(x+18,y-78*s);
        c.lineTo(x+97,573);c.lineTo(x-98,573);c.fill();
        haze(c,x,573,122,'#22cfff91',.17);
        if(motion)for(let i=0;i<24;i++){
          const p=(t*.001+i*.735)%1,r=(p*235+85)*(i%2?1:-1);
          c.globalAlpha=Math.sin(p*pi)*.47;
          c.fillStyle='#bdedff';c.fillRect(dx+r,579+(i%7)*4-p*31,7+14*p,1.8);
        }
        c.restore();
      }
      c.translate(dx,y);c.scale(s,s);
      c.rotate(wiggle*.012*Math.sin(t*.00314));c.translate(0,-489);
      c.drawImage(img.body,-330,94,732,423);
      const rotor=(id,i,total,box,speed)=>{
        const n=((Math.floor(i)%total)+total)%total;
        const [cols,sx,sy,width,height]=sheets[id];
        const frame=k=>c.drawImage(img[id],(k%cols)*sx+2,Math.floor(k/cols)*sy+2,width,height,...box);
        if(speed>60&&motion){
          c.globalAlpha=.15;frame((n+total-2)%total);
          c.globalAlpha=.28;frame((n+total-1)%total);
          c.globalAlpha=1;
        }
        frame(n);
      };
      rotor('tail',J,24,[240,142,190,192],B);
      rotor('main',I,30,[-405,33,698,182],A);
      if(running){
        c.globalCompositeOperation='screen';
        const f=motion?Math.pow(.5+.5*Math.cos(t*.00628),10):.3;
        haze(c,326,126,36,'#ff2445dc');
        c.globalAlpha=f;haze(c,326,126,61,'#ff2037ea');
        haze(c,326,126,82,'#ffb757ee',.06);
        c.globalAlpha=.78;haze(c,-190,344,43,'#46f8ff9f');
        haze(c,-310,375,33,'#38dfff7b');
      }
      c.restore();
    }
    function flight(t,d,a,b){
      const dt=Math.max(0,Math.min(.05,(t-last)/1000));last=t;
      const target=a||b?clamp((d-5)*3.36,0,151):0;
      if(reduced.matches){alt=target;vel=0}
      else{
        const q=11,delta=alt-target, damp=Math.exp(-q*dt),k=vel+q*delta;
        alt=target+(delta+k*dt)*damp;vel=(vel-k*q*dt)*damp;
        alpha=(alpha+dt*1.52*a)%30;beta=(beta+dt*1.96*b)%24;
      }
      render(t,alt,a,b,alpha,beta);
      return !reduced.matches&&(a>0||b>0||Math.abs(alt-target)>.1);
    }
    function demo(t){
      const u=reduced.matches?0:t%4000;
      render(u,59+12*Math.sin(pi*u/2000),66,76,2+u*.0825,15+u*.126,true);
    }
    return {loaded,resize,demo,flight};
  };
})();
