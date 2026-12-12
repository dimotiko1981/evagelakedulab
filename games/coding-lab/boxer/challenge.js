(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const embedded = window.BOXER_ASSETS || {};
  const src = file => embedded[file] || file;
  const badge = 'robotic-boxer', key = 'evagelak-edulab-challenge-boxer-v1';
  const missions = ['build','simulate','debug'];
  const shuffle = values => {
    const list=values.slice();
    for(let i=list.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    if(list.every((v,i)=>v===values[i])) list.push(list.shift());
    return list;
  };
  function load(k,def){
    try {const val=JSON.parse(localStorage.getItem(k));return val??def}
    catch(e){return def}
  }
  function save(k,val){
    try {localStorage.setItem(k,JSON.stringify(val));return true}
    catch(e){$('save-note').hidden=false;return false}
  }
  function saved(){
    if(window.EduLabBadges?.unlocked(badge))return missions;
    const steps=load(key,[]);
    return missions.filter(id=>Array.isArray(steps)&&steps.includes(id));
  }
  const done=new Set(saved());
  function progress(){
    const earned=done.size===3;
    all('#missions button').forEach((btn,i)=>{
      const ok=done.has(btn.dataset.tab);
      btn.classList.toggle('done',ok);
      btn.querySelector('b').textContent=ok?'✓':'0'+(i+1);
    });
    all('#road [data-go]').forEach(btn=>{
      const ok=done.has(btn.dataset.go);
      btn.classList.toggle('done',ok);
      btn.querySelector('span').textContent=ok?'✓':'→';
    });
    all('#meter i').forEach((el,i)=>el.classList.toggle('done',i<done.size));
    $('reward-count').textContent=done.size+'/3';
    $('reward-label').textContent=earned?'Δες την κάρτα':'Κάρτα LEVEL 3';
    $('reward').classList.toggle('earned',earned);
    $('reward').setAttribute('aria-label',(earned?'Δες τη χρυσή κάρτα':'Πρόοδος για τη χρυσή κάρτα')+', '+done.size+' από 3');
    if(earned && !window.EduLabBadges?.unlocked(badge) && !window.EduLabBadges?.award(badge,3,3)){
      $('save-note').hidden=false;$('album').hidden=true;
    }
  }
  function finish(id){
    const was=done.size;
    saved().forEach(step=>done.add(step));
    done.add(id); save(key,[...done]);progress();
    if(was<3 && done.size===3)openDialog('prize');
  }
  addEventListener('storage',e=>{
    if(e.key===key||e.key==='evagelak-edulab-badges-v1'){
      saved().forEach(id=>done.add(id));progress();
    }
  });
  const firstMissing = () => missions.find(id=>!done.has(id));
  function next(){const id=firstMissing();if(id)show(id);else openDialog('prize')}
  function message(name,text,status=''){
    const el=$(name+'-msg');el.textContent=text;el.className='message '+status;
  }
  const words={
    reset:'Μηδένισε το χρονόμετρο',start:'Στείλε το μήνυμα start',
    time:'Περίμενε μέχρι να περάσουν 30″',stacks:'Σταμάτησε τα άλλα σενάρια',
    stop:'Σταμάτησε τα μοτέρ D, C και E',wait:'Περίμενε 0,1 δευτερόλεπτα.',
    clear:'Περίμενε μέχρι ο F να πάψει να βλέπει μαύρο.'
  };
  function block(name){
    const img=document.createElement('img');img.src=src('blocks/'+name+'.svg');img.alt='';img.draggable=false;return img;
  }
  function button(className,fn){
    const el=document.createElement('button');el.className=className;el.type='button';
    el.addEventListener('click',fn);return el;
  }
  function label(name,value){const el=document.createElement(name);el.textContent=value;return el}
  // The five consecutive blocks between reset and motor stop in Boxer.llsp3.
  const order=['reset','start','time','stacks','stop'];
  const hints=[
    'Το χρονόμετρο ήδη τρέχει από την προετοιμασία. Τι πρέπει να κάνεις πριν μετρήσεις τα 30″;',
    'Πώς θα ειδοποιήσεις τα άλλα σενάρια ότι ξεκινά ο αγώνας;',
    'Πρέπει να μείνει χρόνος για παιχνίδι. Βρες τη συνθήκη με το χρονόμετρο.',
    'Σταμάτησε πρώτα τα σενάρια για να μη στείλουν νέα εντολή στα μοτέρ.',
    'Τα σενάρια σταμάτησαν. Μένει η εντολή για τα τρία μοτέρ.'
  ];
  let picked=[], solved=false;
  const choices={};
  // Reorder already placed program blocks without deleting them.
  // Arrows are keyboard/touch accessible; pointer drag is initiated only on the grip.
  function moveBlock(from, to, origin='up'){
    if(solved || from<0 || to<0 || from>=picked.length || to>=picked.length || from===to)return;
    const [item]=picked.splice(from,1);
    picked.splice(to,0,item);
    renderBuild();
    const target=$('slots').querySelectorAll('.slot-entry')[to];
    const newFocus=target?.querySelector(origin==='down'?'.move-down':origin==='drag'?'.slot-grip':'.move-up');
    if(newFocus) newFocus.focus({preventScroll:true});
    message('build','Η εντολή «'+words[item]+'» μετακινήθηκε στη θέση '+(to+1)+'.'+(picked.length===5?' Πάτησε «Έλεγχος» για να δοκιμάσεις το πρόγραμμα.':''));
  }
  function installDrag(grip,entry,id){
    let drag=null;
    const hit=(x,y)=>{
      const target=document.elementFromPoint(x,y)?.closest?.('#slots .slot-entry');
      return target?.dataset.block||null;
    };
    const highlight=id=>{
      all('#slots .slot-entry').forEach(el=>el.classList.toggle('drop-target',!!id&&el.dataset.block===id&&id!==drag?.id));
    };
    const cleanup=()=>{
      entry.classList.remove('dragging');
      all('#slots .slot-entry').forEach(el=>el.classList.remove('drop-target'));
      drag=null;
    };
    grip.addEventListener('pointerdown',e=>{
      if(solved||(e.pointerType==='mouse'&&e.button!==0))return;
      drag={id,pointerId:e.pointerId,to:id};
      entry.classList.add('dragging');
      grip.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
    grip.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.pointerId)return;
      const target=hit(e.clientX,e.clientY);
      if(target)drag.to=target;
      highlight(target);
    });
    grip.addEventListener('pointerup',e=>{
      if(!drag||e.pointerId!==drag.pointerId)return;
      const destination=hit(e.clientX,e.clientY)||drag.to;
      const from=picked.indexOf(id),to=picked.indexOf(destination);
      cleanup();
      if(from!==-1&&to!==-1&&from!==to)moveBlock(from,to,'drag');
      else grip.focus({preventScroll:true});
    });
    grip.addEventListener('pointercancel',cleanup);
    grip.addEventListener('lostpointercapture',()=>{if(drag)cleanup()});
  }
  function renderBuild(index=-1){
    order.forEach(id=>choices[id].disabled=picked.includes(id));
    $('slots').replaceChildren();
    order.forEach((_,i)=>{
      const id=picked[i];
      const entry=document.createElement('div');
      entry.className='slot-entry'+(solved?' solved':'');
      if(id)entry.dataset.block=id;
      const slot=button('slot-btn',()=>{
        if(!id||solved)return;
        picked.splice(i,1);renderBuild();choices[id].focus({preventScroll:true});
      });
      slot.append(label('b',String(i+1)));
      slot.disabled=!id||solved;
      if(id){
        slot.append(block(id),label('i',solved?'✓':'×'));slot.classList.add('filled');
        slot.setAttribute('aria-label','Βήμα '+(i+1)+'. '+words[id]+(solved?'':'. Αφαίρεση'));
      }else slot.append(label('span',i===picked.length?'Επόμενο block':'—'));
      if(i===index)slot.classList.add('problem');
      entry.append(slot);
      if(!solved){
        const actions=document.createElement('div');
        actions.className='slot-actions';
        if(id){
          const up=button('slot-move move-up',()=>moveBlock(picked.indexOf(id),picked.indexOf(id)-1,'up'));
          up.textContent='↑';up.title='Μετακίνηση πάνω';
          up.setAttribute('aria-label','Μετακίνησε την εντολή '+(i+1)+' μία θέση πάνω');
          up.disabled=i===0;
          const grip=button('slot-grip',()=>{});
          grip.textContent='⋮⋮';grip.title='Σύρε για αλλαγή σειράς';
          grip.setAttribute('aria-label','Σύρε την εντολή '+(i+1)+' για αλλαγή σειράς');
          installDrag(grip,entry,id);
          const down=button('slot-move move-down',()=>moveBlock(picked.indexOf(id),picked.indexOf(id)+1,'down'));
          down.textContent='↓';down.title='Μετακίνηση κάτω';
          down.setAttribute('aria-label','Μετακίνησε την εντολή '+(i+1)+' μία θέση κάτω');
          down.disabled=i===picked.length-1;
          actions.append(up,grip,down);
        }
        entry.append(actions);
      }
      $('slots').append(entry);
    });
    $('clear').disabled=!picked.length;
    $('placed').textContent=picked.length+'/5';
    $('check').disabled=picked.length!==5||solved;$('check').hidden=solved;$('to-game').hidden=!solved;
    if(!solved)message('build',picked.length===5?'Έτοιμο το πρόγραμμα. Μπορείς να αλλάξεις τη σειρά με ↑ ↓ ή ⋮⋮ και να πατήσεις «Έλεγχος».':'Πάτησε block για αφαίρεση ή χρησιμοποίησε ↑ ↓ και ⋮⋮ για μετακίνηση.');
  }
  function setupBuild(){
    picked=[];solved=false;$('pool').replaceChildren();
    for(const id of shuffle(order)){
      const btn=button('block-choice',()=>{
        if(picked.includes(id)||solved)return;
        picked.push(id);renderBuild();
        if(picked.length===5)$('check').focus({preventScroll:true});
      });
      btn.dataset.block=id;btn.append(block(id),label('span',words[id]));
      choices[id]=btn;$('pool').append(btn);
    }
    renderBuild();
  }
  $('clear').onclick=setupBuild;
  $('check').onclick=()=>{
    if(picked.length!==5)return;
    const i=order.findIndex((v,i)=>picked[i]!==v);
    if(i!==-1){
      renderBuild(i);message('build','Βήμα '+(i+1)+'. '+hints[i],'bad');return;
    }
    solved=true;renderBuild();
    message('build','Σωστά! Το start ξεκινά τα σενάρια. Μόλις περάσουν 30″, σταματούν πρώτα τα σενάρια και μετά τα μοτέρ.','good');
    finish('build');
  };
  function setupDebug(){
    $('options').replaceChildren();$('missing').textContent='+ Πρόσθεσε το block που λείπει';
    $('readings').classList.remove('fixed');$('points').classList.remove('fixed');
    $('points').textContent='3 πόντοι';$('readings').children[1].querySelector('b').textContent='+1';
    $('next').hidden=true;$('debug-replay').hidden=true;
    message('debug','Ρώτησε τον εαυτό σου πότε τελειώνει μια επαφή.');
    for(const id of shuffle(['clear','wait','time'])){
      const btn=button('fix-btn',()=>{
        all('#options button').forEach(b=>b.classList.remove('bad'));
        $('missing').replaceChildren(block(id));
        if(id!=='clear'){
          btn.classList.add('bad');
          message('debug',id==='wait'?'Η ίδια επαφή μπορεί να κρατήσει περισσότερο από 0,1″. Τι θα συμβεί αν ο F βλέπει ακόμη μαύρο;':'Έτσι ο F θα περιμένει μέχρι το τέλος του αγώνα. Πώς θα δεχτεί κι άλλες επαφές στον ίδιο γύρο;','bad');return;
        }
        btn.classList.add('good');all('#options button').forEach(b=>b.disabled=true);
        $('readings').classList.add('fixed');$('points').classList.add('fixed');
        $('readings').children[1].querySelector('b').textContent='0';$('points').textContent='2 πόντοι';
        message('debug','Το διόρθωσες! Η δεύτερη ένδειξη «μαύρο» ανήκει στην ίδια επαφή. Νέος πόντος μετρά μόνο αφού ο στόχος απομακρυνθεί και επιστρέψει.','good');
        $('debug-replay').hidden=false;$('next').hidden=false;finish('debug');
        $('next').textContent=firstMissing()?'Επόμενη αποστολή →':'Δες την κάρτα →';
      });
      btn.dataset.block=id;btn.append(block(id),label('span',words[id]));$('options').append(btn);
    }
  }
  $('debug-replay').onclick=setupDebug;$('next').onclick=next;
  // A single visible canvas is moved between the introduction and live play.
  const ring=window.BoxerRing($('ring'),src);
  let tab='build', mode='ready', artReady=false, beforePause='', epoch=0, frozen=0;
  let points=0,left=0,right=0,misses=0,best=Number(load(key+'-best',0))||0;
  let turns=[], turn=null, punch=null, count=0, effects='', anim=0, lastDraw=-Infinity;
  let audio, sound=load(key+'-sound',true)!==false;
  function enableAudio(){
    if(!sound)return;
    try{
      const AC=window.AudioContext||window.webkitAudioContext;
      if(AC&&!audio)audio=new AC();
      if(audio?.state==='suspended')audio.resume().catch(()=>{});
    }catch(_){}
  }
  function tone(hz,duration,delay=0,volume=.07){
    if(!sound||!audio)return;
    try{
      const t=audio.currentTime+delay, osc=audio.createOscillator(), gain=audio.createGain();
      osc.type='sine';osc.frequency.value=hz;
      gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.008);
      gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
      osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+duration+.01);
    }catch(_){}
  }
  function bell(){[802,1204,1917].forEach((hz,i)=>tone(hz,1.35-i*.26,0,.115/(i+1)))}
  function soundUI(){
    $('sound').setAttribute('aria-pressed',String(sound));$('sound').title=sound?'Σίγαση':'Ενεργοποίηση ήχου';
  }
  $('sound').onclick=()=>{
    sound=!sound;save(key+'-sound',sound);soundUI();
    if(sound){enableAudio();tone(860,.14)}else if(audio)audio.suspend().catch(()=>{});
  };
  const pad=n=>String(n).padStart(2,'0');
  function stats(){
    $('score').textContent=pad(points);$('record').textContent=pad(best);
    $('lcount').textContent=String(left);$('rcount').textContent=String(right);
  }
  function cue(value){
    if(effects!==value){$('cue').textContent=value;effects=value}
  }
  const twoHands=()=>left>0&&right>0;
  const lamps=all('#lamps i'), lampTimes=[500,1500,1000,2000];
  const roundLength=30000, preparation=5000, flight=265, reach=140;
  function lightUp(elapsed){
    lamps.forEach((lamp,i)=>lamp.classList.toggle('on',elapsed>=lampTimes[i]));
  }
  function schedule(){
    // Balanced samples and at most two repeats, so both hands can always score.
    const temp=[];
    while(temp.length<20){
      let pair=Math.random()<.5?[-1,1]:[1,-1];
      if(temp.length>=2&&temp.at(-1)===temp.at(-2)&&pair[0]===temp.at(-1))pair.reverse();
      temp.push(...pair);
    }
    return temp.map((side,i)=>({side,prev:temp[i-1]||0,at:i*1500,taken:false}));
  }
  function releaseKeys(){
    $('left').classList.remove('pressed');$('right').classList.remove('pressed');
  }
  function active(){return mode==='run'||mode==='count'}
  function controls(on){
    $('left').disabled=$('right').disabled=!on;
    if(!on)releaseKeys();
  }
  function fitGame(){
    const el=$('arena'), r=el.getBoundingClientRect();
    if(r.bottom>innerHeight-4||r.top<0)el.scrollIntoView({block:'center',behavior:'instant'});
  }
  function start(){
    if(!artReady||tab!=='simulate'||active())return;
    enableAudio();turns=schedule();turn=null;punch=null;
    points=left=right=misses=count=0;
    stats();cue('Ετοιμάσου');
    $('ready').hidden=true;$('screen').hidden=true;$('controls').hidden=false;
    $('pause').disabled=false;controls(false);
    epoch=performance.now();mode='count';update(epoch);
    $('arena').focus({preventScroll:true});fitGame();kick();
  }
  function strike(side){
    if(mode!=='run')return;
    const t=performance.now();update(t);
    if(mode!=='run')return;
    const time=t-epoch-preparation;
    if((punch&&time-punch.at<450)||!turn||turn.taken||time<turn.at+flight-40)return;
    punch={side,at:time,hit:false,resolved:false,aim:turn};
    $(side<0?'left':'right').classList.add('pressed');
  }
  function scoreHit(p){
    p.resolved=true;
    // One contact per target. The next swing clears F before another point.
    if(!p.aim.taken && p.side===p.aim.side && p.at+reach<roundLength){
      p.hit=true;p.aim.taken=true;points++;
      if(p.side<0)left++;else right++;
      stats();tone(2093,.2,0,.052);
      cue(points>=5&&twoHands()?'✓ Στόχος γύρου!':'+1 πόντος');
    }else{
      misses++;tone(170,.15);cue('Άλλο γάντι!');
    }
    releaseKeys();
  }
  function end(){
    mode='result';lightUp(-1);controls(false);$('pause').disabled=true;bell();
    best=Math.max(best,points);save(key+'-best',best);stats();
    const won=points>=5&&twoHands();
    const advice=won?'Πέτυχες τον στόχο και με τα δύο γάντια!':points<5?'Χρειάζεσαι 5 πόντους, με επιτυχία και από τις δύο πλευρές.':'Δοκίμασε ξανά με τουλάχιστον έναν πόντο από κάθε πλευρά.';
    $('round-title').textContent=won?'Τα κατάφερες!':'Τέλος γύρου';
    $('round-desc').textContent='Σκορ '+points+'   ·   Αριστερά '+left+'   ·   Δεξιά '+right+'\n'+advice;
    $('screen').hidden=false;$('continue').hidden=!won;$('retry').textContent='Νέος γύρος';
    $('continue').textContent=done.has('debug')?(done.has('build')?'Δες την κάρτα':'Σύνθεση →'):'Βρες το λάθος →';
    cue(misses===1?'1 αστοχία':misses+' αστοχίες');
    if(won)finish('simulate');
  }
  function update(now){
    if(!active())return;
    const t=now-epoch-preparation;
    if(t<0){
      lightUp(t+preparation);
      const n=Math.min(4,Math.ceil(-t/1000));
      if(n!==count){count=n;$('countdown').hidden=false;$('digits').textContent=n===4?'':n;$('countdown').classList.toggle('lighting',n===4);cue(n===4?'LED · A':'Ετοιμάσου');if(n<4)tone(1046,.15)}
      $('clock').textContent='0:30';$('timebar').style.transform='scaleX(1)';$('arena').classList.remove('urgent');
      return;
    }
    if(mode==='count'){lightUp(preparation);mode='run';$('countdown').hidden=true;controls(true);bell()}
    const remain=Math.max(0,roundLength-t), sec=Math.ceil(remain/1000);
    const clock='0:'+pad(sec);
    if($('clock').textContent!==clock)$('clock').textContent=clock;
    $('timebar').style.transform='scaleX('+(remain/roundLength)+')';
    $('arena').classList.toggle('urgent',sec<=5);
    if(punch&&!punch.resolved&&t>=punch.at+reach)scoreHit(punch);
    if(!remain){end();return}
    const current=turns[Math.floor(t/1500)];
    if(turn!==current){turn=current;cue('…')}
    if(!turn.taken&&t-turn.at>=flight-40&&(!punch||t-punch.at>=450)){
      cue(turn.side<0?'← Αριστερά':'Δεξιά →');
    }
  }
  function pause(){
    if(!active())return;
    const now=performance.now();update(now);
    if(!active())return;
    beforePause=mode;mode='pause';frozen=now-epoch;
    controls(false);$('pause').disabled=true;$('countdown').hidden=true;
    $('round-title').textContent='Παύση';$('round-desc').textContent='Ο χρόνος έχει σταματήσει.';
    $('continue').hidden=false;$('continue').textContent='Συνέχεια';$('retry').textContent='Από την αρχή';
    $('screen').hidden=false;
  }
  function resume(){
    if(mode==='result'){if(!done.has('debug'))show('debug');else next();return}
    if(mode!=='pause'||tab!=='simulate')return;
    enableAudio();epoch=performance.now()-frozen;mode=beforePause;
    $('screen').hidden=true;$('pause').disabled=false;$('countdown').hidden=mode!=='count';
    controls(mode==='run');$('arena').focus({preventScroll:true});fitGame();kick();
  }
  function render(now){
    if(tab!=='simulate'||mode==='ready'){ring.demo(now);return}
    const t=(mode==='pause'?frozen:now-epoch)-preparation;
    const age=punch?t-punch.at:-1;
    let angle=0, side=0;
    if(turn && t>=0){
      const f=Math.min(1,(t-turn.at)/flight);
      const blend=(1-Math.cos(Math.PI*f))/2;
      angle=(turn.prev===turn.side ? turn.side*(1-.59*Math.sin(f*Math.PI)) : turn.prev+(turn.side-turn.prev)*blend)*Math.PI/9;
      if(f>=.84)side=turn.side;
    }
    if(punch && age>=0 && age<reach && punch.aim!==turn)angle=punch.aim.side*Math.PI/9;
    ring.paint(now,angle,punch?.side||0,age,!!punch?.hit,mode==='run',side,!!turn?.taken,t<0?(count<4?count:undefined):points);
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true;
  function loop(now){
    anim=0;
    // Freeze the animated ring while a modal is open. Repainting a live canvas
    // underneath a blurred dialog backdrop can cause visible flicker/jitter.
    if(document.hidden||!artReady||document.querySelector('#boxer dialog[open]'))return;
    const playing=tab==='simulate'&&active();
    if(playing)update(now);
    if(now-lastDraw>=(playing?14:38) || !active()&&playing){
      render(now);lastDraw=now;
    }
    if((active()&&tab==='simulate')||(visible&&!motion.matches&&(tab!=='simulate'||mode==='ready')))anim=requestAnimationFrame(loop);
  }
  function kick(){
    if(!artReady)return;
    lastDraw=-Infinity;
    if(!anim)anim=requestAnimationFrame(loop);
  }
  function fit(){ring.resize();kick()}
  function show(id){
    if(!missions.includes(id))return;
    if(id!=='simulate')pause();
    tab=id;
    for(const name of missions)$(name).hidden=name!==id;
    all('#missions button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===id)));
    $('boxer').classList.toggle('playing',id==='simulate');
    $(id==='simulate'?'scene':'showcase').append($('ring'));fit();
    $('mission-head').scrollIntoView({block:'start',behavior:'instant'});
    if(id==='simulate')fitGame();
  }
  function openDialog(id){
    pause();
    if(anim){cancelAnimationFrame(anim);anim=0;}
    $(id).showModal();
    if(id==='guide'){$('guide').scrollTop=0;$('scroll-code').scrollTop=0;$('scroll-code').scrollLeft=0}
    if(id==='prize'){
      // Remove remnants from an earlier award before playing a new single burst.
      $('prize-confetti-layer')?.replaceChildren();
      [523,659,784,1046].forEach((hz,i)=>tone(hz,.51,i*.13));
      if(!motion.matches&&Element.prototype.animate){
        for(let i=0;i<32;i++){
          const flake=document.createElement('i');flake.setAttribute('aria-hidden','true');
          flake.style.cssText='position:absolute;top:-1%;left:'+(i*31%100)+'%;width:7px;height:11px;pointer-events:none;background:'+['#ffde55','#43e7ff','#ff67aa','#fff'][i%4];
          // Animate inside the clipped overlay, NOT the scrollable dialog.
          const layer=$('prize-confetti-layer');
          if(!layer)continue;
          layer.append(flake);
          const animation=flake.animate([
            {transform:'translate3d(0,0,0) rotate(0deg)',opacity:1},
            {transform:'translate3d(0,'+Math.max(240,layer.clientHeight+30)+'px,0) rotate(620deg)',opacity:0}
          ],{duration:1200+i%6*150,delay:i*21,fill:'forwards'});
          animation.onfinish=()=>flake.remove();
        }
      }
    }
  }
  all('#missions button').forEach(btn=>btn.onclick=()=>show(btn.dataset.tab));
  all('[data-go]').forEach(btn=>btn.onclick=()=>{btn.closest('dialog')?.close();show(btn.dataset.go)});
  all('[data-guide]').forEach(btn=>btn.onclick=()=>openDialog('guide'));
  all('#boxer .close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
  // Resume the ring only after the overlay closes, including Escape and backdrop dismissal.
  all('#boxer dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    if(dialog.id==='prize')$('prize-confetti-layer')?.replaceChildren();
    kick();
  }));
  $('reward').onclick=()=>openDialog(done.size===3?'prize':'road');
  $('scale').onclick=()=>{
    const large=$('scroll-code').classList.toggle('large');
    $('scale').setAttribute('aria-pressed',String(large));$('scale').textContent=large?'Σμίκρυνση −':'Μεγέθυνση ＋';
  };
  $('start').onclick=start;$('retry').onclick=start;$('pause').onclick=pause;$('continue').onclick=resume;
  for(const [id,side] of [['left',-1],['right',1]]){
    $(id).addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0)strike(side)});
    $(id).addEventListener('click',e=>{if(!e.detail)strike(side)});
  }
  addEventListener('keydown',e=>{
    if(tab!=='simulate'||document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey)return;
    if(active()&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();if(!e.repeat)strike(e.key==='ArrowLeft'?-1:1);
    }
    if(!e.repeat && (e.key==='Escape'||e.code==='KeyP')){
      if(active())pause();else if(mode==='pause')resume();
    }
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else kick()});
  addEventListener('pagehide',pause);addEventListener('pageshow',fit);
  addEventListener('resize',fit);
  if('ResizeObserver' in window)new ResizeObserver(fit).observe($('ring'));
  if('IntersectionObserver' in window)new IntersectionObserver(items=>{
    visible=items[0].isIntersecting;if(visible)kick();
  }).observe($('ring'));
  motion.addEventListener?.('change',kick);
  ring.loaded.then(()=>{
    artReady=true;$('start').disabled=false;$('start').textContent='Έναρξη αγώνα';fit();
  },()=>{
    $('ready-note').textContent='Τα γραφικά δεν φορτώθηκαν. Έλεγξε τον φάκελο art και ξαναφόρτωσε τη σελίδα.';
    $('start').textContent='Επαναφόρτωση';$('start').disabled=false;$('start').onclick=()=>location.reload();
  });
  setupBuild();setupDebug();stats();progress();soundUI();controls(false);
})();
