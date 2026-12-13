(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const embedded = window.VINTAGE_ASSETS || {};
  const src = file => embedded[file] || file;
  const badge = 'vintage-fighter', key = 'evagelak-edulab-challenge-vintage-fighter-v1';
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
    $('reward-label').textContent=earned?'Δες την κάρτα':'Κάρτα LEVEL 2';
    $('reward').classList.toggle('earned',earned);
    $('reward').setAttribute('aria-label',(earned?'Δες την ασημένια κάρτα':'Πρόοδος για την ασημένια κάρτα')+', '+done.size+' από 3');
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
  const words={power:'Ισχύς 8',off:'Στάση',that:'Δεξιόστροφα',this:'Αριστερόστροφα'};
  const order=['power','off','off','that','this'];
  const slots=['Έναρξη, πρώτο βήμα','Έναρξη, δεύτερο βήμα','Μήνυμα 0','Μήνυμα 3','Μήνυμα 9'];
  const hints=['Με ποια εντολή ρυθμίζεις την ισχύ στο 8;','Αμέσως μετά τη ρύθμιση της ισχύος, σταμάτησε τον κινητήρα.',
    'Το μήνυμα 0 πρέπει να σταματά τον κινητήρα.','Για το 3 διάλεξε το βέλος που γυρίζει όπως οι δείκτες του ρολογιού.',
    'Το 9 πρέπει να δίνει αντίθετη φορά από το 3.'];
  function block(name){
    const pic=document.createElement('img');pic.src=src('blocks/'+name+'.webp');pic.alt='';pic.draggable=false;
    const icon=label('span','');icon.className='motor';icon.append(pic);
    if(name==='power')icon.append(label('b','8'));
    icon.setAttribute('aria-hidden','true');return icon;
  }
  function button(className,fn){
    const b=document.createElement('button');b.type='button';b.className=className;
    b.addEventListener('click',fn);return b;
  }
  function label(name,value){const el=document.createElement(name);el.textContent=value;return el}
  function putIcon(container,id){container.replaceChildren(...Array.from(block(id).children))}
  const choices=[],cells=all('[data-slot]');
  let program,active,verified,dragging=null,wrong=-1;
  function paintBuild(){
    const n=program.filter(Boolean).length;
    $('clear').disabled=n===0;$('check').disabled=n<5;$('placed').textContent=n+'/5';
    $('check').hidden=verified;$('to-game').hidden=!verified;
    choices.forEach(b=>{b.disabled=verified||n===5;b.draggable=!b.disabled});
    cells.forEach((b,i)=>{
      const name=program[i];b.disabled=verified;
      b.classList.toggle('filled',!!name);b.classList.toggle('problem',wrong===i);
      b.classList.toggle('active',active===i&&!name);
      b.setAttribute('aria-label',slots[i]+(name?' · '+words[name]+(verified?'':' · αφαίρεση'):' · κενή θέση '+(i+1)));
      b.setAttribute('aria-pressed',String(active===i&&!name));
      b.replaceChildren(name?block(name):label('span',i+1));
    });
  }
  function insert(name,i){
    if(verified||!Object.hasOwn(words,name)||i<0||i>4)return;
    program[i]=name;wrong=-1;active=program.indexOf(null);paintBuild();
    message('build',active<0?'Γέμισες και τις πέντε θέσεις. Πάτησε «Έλεγχος».':
      active===1?'Τώρα σταμάτησε τον κινητήρα πριν αρχίσουν τα μηνύματα.':
      'Επόμενη θέση — '+slots[active]+'. Πάτησε μια εντολή στο πρόγραμμά σου για να την αφαιρέσεις.');
  }
  function setupBuild(){
    program=Array(5).fill(null);active=0;verified=false;wrong=-1;paintBuild();
    message('build','Ξεκίνα με ισχύ 8. Μετά σταμάτησε τον κινητήρα.');
  }
  for(const name of ['this','power','that','off']){
    const b=button('block-choice',()=>insert(name,active));
    b.setAttribute('aria-label',words[name]);b.append(block(name),label('span',words[name]));
    b.addEventListener('dragstart',e=>{dragging=name;e.dataTransfer.setData('text/plain',name);e.dataTransfer.effectAllowed='copy'});
    b.addEventListener('dragend',()=>{dragging=null;cells.forEach(cell=>cell.classList.remove('over'))});
    $('pool').append(b);choices.push(b);
  }
  cells.forEach((b,i)=>{
    b.onclick=()=>{
      if(verified)return;
      program[i]=null;wrong=-1;active=i;paintBuild();
      message('build',slots[i]+' — διάλεξε μια εντολή από την εργαλειοθήκη.');
    };
    b.addEventListener('dragover',e=>{if(dragging&&!verified){e.preventDefault();b.classList.add('over')}});
    b.addEventListener('dragleave',()=>b.classList.remove('over'));
    b.addEventListener('drop',e=>{e.preventDefault();b.classList.remove('over');if(dragging)insert(dragging,i)});
  });
  $('clear').onclick=setupBuild;
  $('check').onclick=()=>{
    if(verified||program.includes(null))return;
    wrong=order.findIndex((k,i)=>program[i]!==k);
    if(wrong!==-1){
      paintBuild();message('build',slots[wrong]+'. '+hints[wrong]+' Πάτησε το πλαίσιο με το κόκκινο περίγραμμα για να το αλλάξεις.','bad');
      cells[wrong].focus({preventScroll:true});tone(220);return;
    }
    verified=true;paintBuild();tone(620);tone(830,.25,.13);
    message('build','Σωστά! Το 0 σταματά τον κινητήρα. Τα 3 και 9 δίνουν αντίθετες φορές.','good');
    finish('build');$('to-game').textContent=done.has('simulate')?(done.has('debug')?'Κάρτα →':'Βρες το λάθος →'):'Στη δοκιμή →';
  };
  $('to-game').onclick=()=>!done.has('simulate')?show('simulate'):next();
  const bugRows=all('[data-row]');let found=false,fixed=false;
  function rowName(b,id){
    putIcon(b.querySelector('.motor'),id);
    b.querySelector('.description').textContent=words[id];
    b.setAttribute('aria-label','Μήνυμα '+b.dataset.row+' · '+words[id]);
  }
  function repair(id,answer){
    if(!found||fixed)return;
    all('#options button').forEach(b=>b.classList.remove('bad'));
    if(id!=='that'){
      message('debug',id==='off'?'Με τη στάση η έλικα μένει ακίνητη. Διάλεξε ένα βέλος.':
        'Αυτή τη φορά τη δίνει το 9. Ποιο βέλος γυρίζει όπως οι δείκτες του ρολογιού;','bad');
      tone(220);answer.classList.add('bad');return;
    }
    fixed=true;rowName(bugRows[1],'that');bugRows[1].classList.add('good');
    $('choose-title').textContent='Η έλικα ξεκινά!';
    answer.classList.add('good');all('#options button').forEach(b=>b.disabled=true);
    message('debug','Μπράβο! Το 3 γυρίζει την έλικα δεξιόστροφα, το 9 αριστερόστροφα και το 0 τη σταματά.','good');
    $('next').hidden=false;tone(680);tone(910,.22,.11);finish('debug');
    $('next').textContent=done.size===3?'Κάρτα →':!done.has('build')?'Σύνθεση →':'Στη δοκιμή →';
  }
  function setupDebug(){
    found=fixed=false;$('next').hidden=true;$('fix-panel').hidden=true;$('intro-fix').hidden=false;
    $('debug-label').textContent='Ποια σειρά θέλει διόρθωση;';
    $('choose-title').textContent='Ποια εντολή χρειάζεται το 3;';message('debug','');
    bugRows.forEach((b,i)=>{
      b.disabled=false;b.classList.remove('good','bad','selected');rowName(b,i===2?'this':'off');
      b.onclick=()=>{
        if(found)return;
        bugRows.forEach(btn=>btn.classList.remove('bad'));
        if(i!==1){
          b.classList.add('bad');tone(225);
          message('debug',i===0?'Το 0 πρέπει να σταματά τον κινητήρα. Ποια άλλη σειρά κάνει το ίδιο;':
          'Το 9 γυρίζει την έλικα αριστερόστροφα όπως θέλουμε. Βρες τη σειρά που πρέπει να τη γυρίζει δεξιόστροφα.','bad');return;
        }
        found=true;tone(580);b.classList.add('selected');bugRows.forEach(btn=>btn.disabled=true);
        $('intro-fix').hidden=true;$('fix-panel').hidden=false;$('debug-label').textContent='Το λάθος είναι στο 3';
        message('debug','Σωστά! Τώρα αντικατάστησε τη στάση με το κατάλληλο βέλος.','good');
        $('options').firstElementChild?.focus({preventScroll:true});
      };
    });
    $('options').replaceChildren();
    for(const id of shuffle(['this','that','off'])){
      const b=button('fix-btn',()=>repair(id,b));b.append(block(id),label('span',words[id]));$('options').append(b);
    }
  }
  $('again').onclick=setupDebug;$('next').onclick=next;
  // Angles are measured clockwise, from the top of the propeller.
  const canvas=$('plane'),scene=window.VintageScene(canvas,src),motion=matchMedia('(prefers-reduced-motion: reduce)');
  const commands=all('[data-command]'),targets=[{lo:248,hi:344,dir:1},{lo:157,hi:239,dir:-1}];
  const tripKey='evagelak-edulab-vintage-stop-v1';
  const checkpoint=load(tripKey,0);
  let stop=(!done.has('simulate')&&Number.isInteger(checkpoint)&&checkpoint>=248&&checkpoint<=344)?1:0;
  let angle=stop?checkpoint:112,direction=0,clock=null,tab='build',sound=false,engine=null;
  let ready=false,visible=true,activeFrame=0,lastPaint=-Infinity,burstEnd=0;
  const initial='Πάτησε 3. Μόλις η κίτρινη κουκκίδα μπει στο πράσινο, πάτησε 0.';
  canvas.style.background='center / cover no-repeat url("'+$('poster').href+'")';
  function tone(hz,len=.2,delay=0){
    if(!sound||!engine)return;
    const ctx=engine.ctx,time=ctx.currentTime+delay, g=ctx.createGain(),o=ctx.createOscillator();
    o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,time);
    g.gain.exponentialRampToValueAtTime(.052,time+.009);g.gain.exponentialRampToValueAtTime(.0001,time+len);
    o.connect(g);g.connect(ctx.destination);o.start(time);o.stop(time+len+.01);
  }
  function live(){return tab==='simulate'&&!document.hidden&&!document.querySelector('dialog[open]')}
  function soundMix(){
    if(!engine)return;
    const {ctx,out,low,pulse}=engine;
    const power=live()&&sound?Math.abs(direction)*.8:0,t=ctx.currentTime;
    low.frequency.setTargetAtTime(70+power*88+direction*15,t,.15);
    pulse.frequency.setTargetAtTime(17+power*27,t,.18);
    out.gain.setTargetAtTime(power ? .044+.047*power:0,t,power ? .12:.025);
  }
  $('sound').onclick=()=>{
    try{
      if(!engine){
        const AC=window.AudioContext||window.webkitAudioContext,ctx=new AC();
        const low=ctx.createOscillator(),pulse=ctx.createOscillator(),level=ctx.createGain(),v=ctx.createGain(),out=ctx.createGain();
        low.type='triangle';level.gain.value=.58;v.gain.value=.42;out.gain.value=0;
        pulse.connect(v);v.connect(level.gain);low.connect(level);level.connect(out);out.connect(ctx.destination);
        engine={ctx,low,pulse,out};low.start();pulse.start();
      }
      sound=!sound;
      if(sound){engine.ctx.resume().catch(()=>{});tone(720,.13)}
      $('sound').setAttribute('aria-pressed',String(sound));$('sound').title=sound?'Σίγαση':'Ενεργοποίηση ήχου';soundMix();
    }catch(_){$('sound').hidden=true}
  };
  const reading=$('live-block'),envelope=document.querySelector('.reading .event-icon strong');
  const inside=()=>stop<2&&angle>=targets[stop].lo&&angle<=targets[stop].hi;
  const onTarget=()=>inside()&&direction===targets[stop].dir;
  const say=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v};
  function prompt(line,ok=false){
    $('direction').classList.toggle('good',ok);
    say('task',stop===0?'Πρώτη δοκιμή':stop===1?'Δεύτερη δοκιμή':'Δύο σωστές στάσεις!');
    say('sim-note',line);
  }
  function meter(){
    const n=Math.floor(angle);
    // Keep the degree readout and the sampled win condition in agreement at the edges.
    const shown=stop<2&&angle>targets[stop].hi&&n===targets[stop].hi?n+1:n;
    say('angle',shown+'°');$('track').setAttribute('aria-valuenow',String(shown));
    $('needle').style.left=angle/3.6+'%';
    $('dashboard').classList.toggle('on-target',onTarget());
    say('phase',stop===2?'Δοκιμή επιτυχής':onTarget()?'Τώρα, πάτησε 0!':direction===1?'Δεξιόστροφα':direction===-1?'Αριστερόστροφα':'Σε στάση');
  }
  function feedback(){
    const msg=direction>0?3:direction<0?9:0;
    const drive=msg===0?'off':msg===3?'that':'this';
    say('drive',words[drive]);envelope.textContent=String(msg);
    putIcon(reading,drive);
    $('dashboard').classList.toggle('moving',!!direction);
    commands.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.command===String(msg))));
    meter();soundMix();kick();
  }
  function goalUI(){
    ['up','down'].forEach((id,i)=>{
      const el=$('test-'+id);
      el.classList.toggle('done',stop>i);el.classList.toggle('active',stop===i);
      el.textContent=(stop>i?'✓':(i+1)+' ·')+(i===0?' Δεξιόστροφα':' Αριστερόστροφα');
    });
    const target=targets[stop];
    $('goal').hidden=!target;
    if(target){
      $('goal').style.left=target.lo/3.6+'%';$('goal').style.width=(target.hi-target.lo)/3.6+'%';
      say('range',target.lo+'°–'+target.hi+'°');
    }else say('range','✓ 2/2');
    commands.forEach(b=>b.disabled=stop===2);
    $('restart').textContent=stop===2?'↺ Παίξε ξανά':'↺ Από την αρχή';
    $('to-debug').hidden=stop!==2;
    $('to-debug').textContent=!done.has('debug')?'Συνέχεια →':!done.has('build')?'Σύνθεση →':'Κάρτα →';
  }
  const hint=()=>stop?'Πάτησε 9 για αριστερόστροφη κίνηση και μετά 0 στο πράσινο.':'Πάτησε 3 για δεξιόστροφη κίνηση και μετά 0 στο πράσινο.';
  function direct(){
    if(direction!==targets[stop].dir)return prompt('Άλλαξε φορά! '+hint());
    if(inside())return prompt('Τώρα! Πάτησε 0 για να σταματήσεις μέσα στο πράσινο.',true);
    prompt('Περίμενε να μπει η κίτρινη κουκκίδα στο πράσινο. Μετά πάτησε 0.');
  }
  function step(now){
    if(!live()||!direction){clock=null;return}
    if(clock===null){clock=now;return}
    if(now<=clock)return;
    const was=onTarget(),elapsed=Math.min(100,now-clock);
    clock=now;
    angle=(360+angle+direction*elapsed*(motion.matches ? .043 : .066))%360;
    meter();
    if(was!==onTarget()){
      if(!was){tone(860,.14);direct()}
      else prompt('Η ζώνη πέρασε. Περίμενε την επόμενη περιστροφή και πάτησε 0 στο πράσινο.');
    }
  }
  function send(msg){
    if(!live()||stop===2||![0,3,9].includes(msg))return;
    if(msg===0){
      // A press stops the exact pose the player last saw, even on a slow device.
      const good=onTarget(),prev=direction;direction=0;clock=null;
      if(good){
        stop++;save(tripKey,stop===1?Math.round(angle):0);
        tone(660,.25);tone(880,.3,.1);
        if(stop===1)prompt('Πέτυχες την πρώτη στάση! Πάτησε 9 και μετά 0 στη νέα πράσινη ζώνη.',true);
        else {
          burstEnd=performance.now()+1400;
          prompt('Πέτυχες τον στόχο και στις δύο κατευθύνσεις. Μπράβο!',true);
        }
        if(stop===2)finish('simulate');
        goalUI();feedback();return;
      }
      if(!prev)prompt('Η έλικα είναι ήδη σταματημένη. '+hint());
      else if(prev!==targets[stop].dir)prompt('Η έλικα γύριζε ανάποδα. '+hint());
      else prompt('Σταμάτησες έξω από τη ζώνη. '+hint());
      tone(280,.13);
    }else{
      direction=msg===3?1:-1;clock=performance.now();
      tone(msg===3?485:390,.1);direct();
    }
    feedback();
  }
  function reset(){
    direction=0;clock=null;stop=0;angle=112;save(tripKey,0);burstEnd=0;
    prompt(initial);feedback();goalUI();
  }
  $('restart').onclick=reset;
  $('to-debug').onclick=()=>!done.has('debug')?show('debug'):next();
  commands.forEach(b=>b.onclick=()=>send(Number(b.dataset.command)));
  document.addEventListener('keydown',e=>{
    if(stop===2||!live()||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.target?.matches?.('input,textarea,select,[contenteditable]'))return;
    let cmd=({'3':3,'9':9,'0':0,ArrowRight:3,ArrowLeft:9})[e.key];
    if(e.key===' '&&!e.target?.closest?.('button,a,summary'))cmd=0;
    if(!Number.isInteger(cmd))return;
    e.preventDefault();if(!e.repeat)send(cmd)
  });
  function holdClock(){
    clock=null;
    if(!live()&&direction){
      direction=0;feedback();prompt('Παύση. '+hint());
    }
    soundMix();kick();
  }
  function request(){
    if(!activeFrame&&!document.hidden&&!document.querySelector('dialog[open]'))activeFrame=requestAnimationFrame(loop);
  }
  function kick(){lastPaint=-Infinity;request()}
  function fit(){if(ready)scene.resize();kick()}
  function loop(now){
    activeFrame=0;
    if(document.hidden||document.querySelector('dialog[open]'))return;
    if(tab==='simulate'){
      if(now-lastPaint>=24){
        step(now);lastPaint=now;
        if(ready)scene.draw(now,angle,direction,targets[stop],stop===2);
      }
      if(direction||(stop===2&&now<burstEnd&&!motion.matches))request();
    }else if(visible&&ready){
      if(now-lastPaint>=38){lastPaint=now;scene.demo(now)}
      if(!motion.matches)request();
    }
  }
  function show(id){
    if(!missions.includes(id))return;
    tab=id;
    if(id==='simulate')goalUI();
    for(const name of missions)$(name).hidden=name!==id;
    all('#missions button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===id)));
    $('vintage').classList.toggle('playing',id==='simulate');
    $(id==='simulate'?'scene':'showcase').append(canvas);
    holdClock();fit();
    const top=id==='simulate'&&$('console').getBoundingClientRect().bottom-$('mission-head').getBoundingClientRect().top+24>innerHeight?'simulate':'mission-head';
    $(top).scrollIntoView({block:'start',behavior:'instant'});
  }
  function openDialog(id){

    if(activeFrame){cancelAnimationFrame(activeFrame);activeFrame=0;}
    if($(id).open)return;
    $(id).showModal();holdClock();
    if(id==='guide'){$('scroll-code').scrollLeft=0;$('scale').setAttribute('aria-pressed','false');$('scale').textContent='Μεγέθυνση ＋';$('scroll-code').classList.remove('large');$('guide').scrollTop=0;$('scroll-code').scrollTop=0;$('scroll-code').scrollLeft=0}
    if(id==='prize'){
      // Remove remnants from an earlier award before playing a new single burst.
      $('prize-confetti-layer')?.replaceChildren();
      [523,659,784,1046].forEach((hz,i)=>tone(hz,.51,i*.13));
      if(!motion.matches&&Element.prototype.animate){
        for(let i=0;i<32;i++){
          const flake=document.createElement('i');flake.setAttribute('aria-hidden','true');
          flake.style.cssText='position:absolute;top:-1%;left:'+(i*31%100)+'%;width:7px;height:11px;pointer-events:none;background:'+['#eff6ff','#43e7ff','#a8c1de','#fff'][i%4];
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
  all('[data-guide]').forEach(btn=>btn.onclick=()=>{
    $('guide').classList.toggle('just-code',btn.dataset.guide==='code');
    openDialog('guide');
  });
  all('#vintage .close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
  // Resume the scene only after the overlay closes, including Escape and backdrop dismissal.
  all('#vintage dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    if(dialog.id==='prize')$('prize-confetti-layer')?.replaceChildren();
    kick();
  }));
  $('reward').onclick=()=>openDialog(done.size===3?'prize':'road');
  $('scale').onclick=()=>{
    const large=$('scroll-code').classList.toggle('large');
    $('scale').setAttribute('aria-pressed',String(large));$('scale').textContent=large?'Σμίκρυνση −':'Μεγέθυνση ＋';
  };

  all('#vintage dialog').forEach(dialog=>dialog.addEventListener('close',holdClock));
  document.addEventListener('visibilitychange',holdClock);
  addEventListener('pagehide',()=>{clock=null;if(engine)engine.out.gain.value=0});
  addEventListener('pageshow',()=>{holdClock();fit()});
  addEventListener('resize',fit);
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(canvas);
  if('IntersectionObserver' in window)new IntersectionObserver(items=>{
    visible=items[0].isIntersecting;if(visible)kick();
  }).observe(canvas);
  motion.addEventListener?.('change',kick);
  scene.loaded.then(()=>{
    ready=true;fit();
  },()=>{
    canvas.style.background='center / contain no-repeat url("'+$('photo').src+'")';
    canvas.setAttribute('aria-label','Vintage Fighter Plane. Φωτογραφία κατασκευής.');
  });
  setupBuild();setupDebug();progress();goalUI();feedback();
  prompt(stop===1?'Η πρώτη στάση πέτυχε. Πάτησε 9 και μετά 0 στη νέα ζώνη.':initial,stop===1);
  if(done.size>0&&done.size<3)show(firstMissing());
})();
