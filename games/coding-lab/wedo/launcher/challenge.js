(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const embedded = window.LAUNCHER_ASSETS || {};
  const src = file => embedded[file] || file;
  const badge = 'robotic-launcher', key = 'evagelak-edulab-challenge-launcher-v1';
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
    $('reward-label').textContent=earned?'Δες την κάρτα':'Κάρτα LEVEL 1';
    $('reward').classList.toggle('earned',earned);
    $('reward').setAttribute('aria-label',(earned?'Δες την μπρονζέ κάρτα':'Πρόοδος για την μπρονζέ κάρτα')+', '+done.size+' από 3');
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
  function button(className,fn){
    const b=document.createElement('button');b.type='button';b.className=className;
    b.addEventListener('click',fn);return b;
  }
  function label(name,value){const el=document.createElement(name);el.textContent=value;return el}
  function tone(hz,len=.2,delay=0){
    if(!sound||!engine)return;
    const ctx=engine.ctx,time=ctx.currentTime+delay, g=ctx.createGain(),o=ctx.createOscillator();
    o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,time);
    g.gain.exponentialRampToValueAtTime(.052,time+.009);g.gain.exponentialRampToValueAtTime(.0001,time+len);
    o.connect(g);g.connect(ctx.destination);o.start(time);o.stop(time+len+.01);
  }
  function live(){return tab==='simulate'&&!document.hidden&&!document.querySelector('dialog[open]')}
  const words={message:'Μήνυμα 1',light:'Φως',sound:'Ήχος',add:'Πρόσθεσε 1'};
  const order=['message','light','sound','add'];
  const hints=['Ξεκίνα με το μήνυμα 1.','Μόλις πάρεις το μήνυμα, άναψε το φως.',
    'Μετά το φως, παίξε έναν ήχο.','Στο τέλος, πρόσθεσε 1 στο σκορ.'];
  function block(name,n=1){
    const pic=document.createElement('img');pic.src=src('blocks/'+name+'.webp');pic.alt='';pic.draggable=false;
    const icon=label('span','');icon.className='motor';icon.append(pic);
    if(name==='add')pic.className='plus';
    if(name==='add'||name==='message')icon.append(label('b',String(n)));
    icon.setAttribute('aria-hidden','true');return icon;
  }
  const choices=[],cells=all('[data-slot]');
  let program,active,verified,dragging=null,wrong=-1;
  function paintBuild(){
    const n=program.filter(Boolean).length;
    $('clear').disabled=n===0;$('check').disabled=n<4;$('placed').textContent=n+'/4';
    $('check').hidden=verified;$('to-game').hidden=!verified;
    choices.forEach(b=>{b.disabled=verified||program.includes(b.dataset.code);b.draggable=!b.disabled});
    cells.forEach((b,i)=>{
      const name=program[i];b.disabled=verified;
      b.classList.toggle('filled',!!name);b.classList.toggle('problem',wrong===i);
      b.classList.toggle('active',active===i&&!name);
      b.setAttribute('aria-label','Θέση '+(i+1)+(name?' · '+words[name]+(verified?'':' · αφαίρεση'):' · κενή'));
      b.setAttribute('aria-pressed',String(active===i&&!name));
      b.replaceChildren(name?block(name):label('span',i+1));
    });
  }
  function insert(name,i){
    if(verified||!order.includes(name)||program.includes(name)||i<0||i>3)return;
    program[i]=name;wrong=-1;active=program.indexOf(null);paintBuild();
    message('build',active<0?'Γέμισες και τις τέσσερις θέσεις. Πάτησε «Έλεγχος».':
      'Συνέχισε στη θέση '+(active+1)+'. Για να αφαιρέσεις μια εντολή, πάτησέ τη στο πρόγραμμά σου.');
  }
  function setupBuild(){
    program=Array(4).fill(null);active=0;verified=false;wrong=-1;paintBuild();
    message('build','Πάτησε ή σύρε τις τέσσερις εντολές με τη σωστή σειρά.');
  }
  for(const name of shuffle(order)){
    const b=button('block-choice',()=>insert(name,active));
    b.dataset.code=name;b.setAttribute('aria-label',words[name]);b.append(block(name),label('span',words[name]));
    b.addEventListener('dragstart',e=>{dragging=name;e.dataTransfer.setData('text/plain',name);e.dataTransfer.effectAllowed='copy'});
    b.addEventListener('dragend',()=>{dragging=null;cells.forEach(cell=>cell.classList.remove('over'))});
    $('pool').append(b);choices.push(b);
  }
  cells.forEach((b,i)=>{
    b.onclick=()=>{
      if(verified)return;
      program[i]=null;wrong=-1;active=i;paintBuild();
      message('build','Διάλεξε εντολή για τη θέση '+(i+1)+'.');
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
      paintBuild();message('build','Θέση '+(wrong+1)+'. '+hints[wrong]+' Πάτησε τις εντολές που θέλεις να μετακινήσεις και βάλε τες ξανά.','bad');
      cells[wrong].focus({preventScroll:true});tone(220);return;
    }
    verified=true;paintBuild();tone(620);tone(830,.25,.13);
    message('build','Σωστά! Τώρα κάθε επιτυχία θα σου δίνει έναν πόντο.','good');
    finish('build');$('to-game').textContent=done.has('simulate')?(done.has('debug')?'Κάρτα →':'Βρες το λάθος →'):'Στη δοκιμή →';
  };
  $('to-game').onclick=()=>!done.has('simulate')?show('simulate'):next();
  const bugRows=all('[data-row]');let found=false,fixed=false;
  function setAmount(n){
    const row=bugRows[3];
    row.querySelector('.motor').replaceChildren(...Array.from(block('add',n).children));
    row.querySelector('.description').textContent='Πρόσθεσε '+n;
    row.setAttribute('aria-label','Πρόσθεσε '+n)
  }
  function repair(n,btn){
    if(!found||fixed)return;
    all('#options button').forEach(b=>b.classList.remove('bad'));
    if(n!==1){
      message('debug',n===0?'Με το 0 το σκορ θα μείνει για πάντα ίδιο. Δοκίμασε ξανά.':
        'Με το 2 παίρνεις διπλούς πόντους. Πόσο θέλουμε να ανεβαίνει το σκορ κάθε φορά;','bad');
      tone(220);btn.classList.add('bad');return;
    }
    fixed=true;setAmount(1);bugRows[3].classList.add('good');
    $('choose-title').textContent='Σωστά! Ένας πόντος κάθε φορά.';
    btn.classList.add('good');all('#options button').forEach(b=>b.disabled=true);
    message('debug','Τώρα το σκορ από το 0 θα πάει στο 1, στο 2 και μετά στο 3.','good');
    $('next').hidden=false;tone(680);tone(910,.22,.11);finish('debug');
    $('next').textContent=done.size===3?'Κάρτα →':!done.has('build')?'Σύνθεση →':'Στη δοκιμή →';
  }
  function setupDebug(){
    found=fixed=false;$('next').hidden=true;$('fix-panel').hidden=true;$('intro-fix').hidden=false;
    $('debug-label').textContent='Ποια εντολή θα άλλαζες;';
    $('choose-title').textContent='Τι θα βάλεις στη θέση του;';message('debug','');setAmount(2);
    bugRows.forEach((b,i)=>{
      b.disabled=false;b.classList.remove('good','bad','selected');
      b.onclick=()=>{
        if(found)return;
        bugRows.forEach(btn=>btn.classList.remove('bad'));
        if(i!==3){
          b.classList.add('bad');tone(225);
          message('debug',['Το μήνυμα ξεκινά τις εντολές. Ποια εντολή κάνει την πρόσθεση;',
            'Το φως δείχνει ότι πέτυχες τον στόχο. Ποιο μπλοκ αλλάζει τον αριθμό;',
            'Ο ήχος ακούγεται μόλις πετύχεις τον στόχο. Ψάξε το μπλοκ με το σύμβολο +.'][i],'bad');return;
        }
        found=true;tone(580);b.classList.add('selected');bugRows.forEach(btn=>btn.disabled=true);
        $('intro-fix').hidden=true;$('fix-panel').hidden=false;$('debug-label').textContent='Το λάθος είναι στην πρόσθεση';
        message('debug','Διάλεξε πόσους πόντους θα προσθέτει το μπλοκ.','good');
        $('options').firstElementChild?.focus({preventScroll:true});
        if(innerWidth<681)$('fix-panel').scrollIntoView({block:'nearest'});
      };
    });
    $('options').replaceChildren();
    for(const n of shuffle([0,1,2])){
      const b=button('fix-btn',()=>repair(n,b));b.dataset.option=String(n);
      b.append(block('add',n),label('span','Πρόσθεσε '+n));$('options').append(b);
    }
  }
  $('again').onclick=setupDebug;$('next').onclick=next;

  const canvas=$('lab'),scene=window.BullseyeScene(canvas,src);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const tripKey='evagelak-edulab-launcher-bullseye-v3';
  const checkpoint=load(tripKey,{});
  const resume=!done.has('simulate')&&[1,2].includes(checkpoint.score);
  let score=resume?checkpoint.score:0,round=score;
  let stage='idle',clock=null,tab='build',sound=false,engine=null,elapsed=0;
  let ready=false,visible=true,activeFrame=0,lastPaint=-Infinity,seen=0,demoTime=0,deadline,focus=false;
  const liveIcons=order.map(name=>block(name));
  const pad=$('hit');
  $('live-block').append(...liveIcons);
  canvas.style.background='center / contain no-repeat url("'+$('poster').href+'")';
  $('sound').onclick=()=>{
    try{
      if(!engine)engine={ctx:new (window.AudioContext||window.webkitAudioContext)()};
      if(engine.ctx.state==='suspended')engine.ctx.resume();
      sound=!sound;
      $('sound').setAttribute('aria-pressed',String(sound));$('sound').title=sound?'Σίγαση':'Ενεργοποίηση ήχου';
      if(sound)tone(690,.12);
    }catch(e){$('sound').disabled=true;$('sound').title='Ο ήχος δεν υποστηρίζεται εδώ.'}
  };
  function command(index){
    liveIcons.forEach((el,i)=>el.classList.toggle('lit',i===index));
    $('drive').textContent=index<0?'Τέλος':words[order[index]];
  }
  function prompt(title,line,ok=false){
    $('task').textContent=title;$('sim-note').textContent=line;
    $('direction').classList.toggle('good',ok);
  }
  const places=['στο κέντρο','αριστερά','δεξιά'];
  const prompts=['Πάτησε μέσα στον κύκλο','Τώρα αριστερά','Τελευταίος στόχος'];
  function syncUI(){
    const end=stage==='end',waiting=stage==='ready',hit=stage==='hit',flying=stage==='flight';
    $('count').textContent=score+' / 3';
    $('changes').textContent=end?'3/3 επιτυχίες':'Γύρος '+(round+1)+'/3';
    $('changes').classList.toggle('done',end);
    $('phase').textContent=end?'Τα κατάφερες!':hit?'Διάνα!':flying?'Πετάει!':stage==='miss'?'Ξαναδοκίμασε':'Πάτησε τον στόχο';
    $('scoreline').textContent=end?'Τρεις πόντοι!':hit?'Στο κέντρο!':flying?'Κοίτα το λαστιχάκι':stage==='miss'?'Το σκορ μένει ίδιο':prompts[round];
    $('dashboard').classList.toggle('moving',flying);
    $('dashboard').classList.toggle('on-target',hit||end);
    all('#track i').forEach((el,i)=>el.classList.toggle('detected',i<score));
    $('to-debug').hidden=!end;
    $('to-debug').textContent=done.has('debug')?(done.has('build')?'Κάρτα →':'Σύνθεση →'):'Βρες το λάθος →';
    const p=scene.layout(round),r=p.size*217;
    pad.style.left=(p.x-r)/13.6+'%';pad.style.top=(p.y-r)/6.8+'%';
    pad.style.width=2*r/13.6+'%';pad.style.height=2*r/6.8+'%';
    pad.setAttribute('aria-label','Στόχος '+places[round]);
    pad.setAttribute('aria-disabled',String(!waiting));
    canvas.setAttribute('aria-label','Κόκκινο λαστιχάκι και στρογγυλός στόχος '+places[round]+'. Σκορ '+score+' από 3.');
    $('restart').textContent=end?'↺ Παίξε ξανά':'↺ Από την αρχή';
  }
  function waitTurn(afterMiss=false){
    stage='ready';elapsed=0;round=score;command(0);
    if(afterMiss)prompt('Λίγο πιο δίπλα!','Πάτησε μέσα στον στόχο '+places[round]+'. Δοκίμασε όσες φορές θέλεις.');
    else if(!round)prompt('Το κόκκινο λαστιχάκι','Πάτησε τον στόχο για να πετάξει το λαστιχάκι στο κέντρο του.');
    else prompt(round===1?'Ένας πόντος!':'Άλλος ένας πόντος!',
      round===1?'Ο στόχος πήγε αριστερά. Πάτησέ τον για τη δεύτερη επιτυχία.':'Πάτησε τον στόχο δεξιά για να συμπληρώσεις τρεις πόντους.',true);
    syncUI()
  }
  function enterLab(){
    if(stage==='idle')waitTurn();else syncUI()
  }
  function send(ok){
    if(!live()||stage!=='ready')return;
    clock=performance.now();elapsed=0;
    stage=ok?'flight':'miss';
    if(ok){
      tone(410,.125);tone(585,.118,.089);
      prompt('Το λαστιχάκι πετάει!','Μόλις φτάσει στον στόχο, ο πίνακας θα πάρει το μήνυμα 1.');
    }else{
      prompt('Έξω από τον κύκλο','Το σκορ μένει ίδιο. Ξαναδοκίμασε!');
      tone(239,.15)
    }
    syncUI();updateDeadline();kick()
  }
  function reset(){
    score=0;round=0;elapsed=0;stage='idle';clock=null;
    clearTimeout(deadline);save(tripKey,{});
    if(live())waitTurn();else syncUI();
    kick()
  }
  $('restart').onclick=reset;
  $('to-debug').onclick=()=>!done.has('debug')?show('debug'):next();
  pad.onclick=()=>send(true);canvas.onclick=()=>send(false);
  pad.addEventListener('focus',()=>{focus=true;kick()});
  pad.addEventListener('blur',()=>{focus=false;kick()});
  document.addEventListener('keydown',e=>{
    if(!live()||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.target?.matches?.('input,textarea,select,[contenteditable]'))return;
    if(e.key!==' '&&!(e.key==='Enter'&&e.target===pad))return;
    if(e.target!==pad&&e.target?.closest?.('button,a')&&!e.target?.matches?.('[data-tab="simulate"],[data-go="simulate"],#restart,#to-game'))return;
    e.preventDefault();if(!e.repeat)send(true)
  });
  const busy=()=>['flight','hit','miss'].includes(stage);
  function events(){
    if(stage==='miss')return [motion.matches?180:420];
    const hit=motion.matches?64:scene.airborne;
    return [hit,hit+170,hit+355,hit+(motion.matches?570:scene.resetAt)]
  }
  function step(now){
    if(!live()){clock=null;return}
    const dt=clock===null?0:Math.max(0,now-clock);clock=now;
    seen+=dt;if(!busy())return;
    const before=elapsed;elapsed+=dt;
    const [hitAt,chimeAt,scoreAt,endAt]=events();
    if(stage==='miss'){
      if(elapsed>=hitAt)waitTurn(true);
      return
    }
    if(stage==='flight'&&elapsed>=hitAt){
      stage='hit';command(1);syncUI();
      prompt('Διάνα!','Το μήνυμα έφτασε. Δες ποια εντολή εκτελείται στον πίνακα.',true)
    }
    if(before<chimeAt&&elapsed>=chimeAt){command(2);tone(784+round*100,.27);tone(1046+round*100,.22,.102)}
    if(score===round&&elapsed>=scoreAt){
      score++;command(3);syncUI();
      if(score<3)save(tripKey,{score});
    }
    if(elapsed>=endAt){
      if(score<3)waitTurn();else{
        stage='end';command(-1);
        prompt('Τρεις στις τρεις!','Κάθε επιτυχία έδωσε έναν πόντο. Το σκορ ανέβηκε από το 0 στο 3.',true);
        save(tripKey,{});syncUI();
        if(done.has('simulate')||done.size!==2)[523,659,784,1046].forEach((hz,i)=>tone(hz,.29,.12*i));
        finish('simulate')
      }
    }
  }
  function updateDeadline(){
    clearTimeout(deadline);
    if(!live()||!busy())return;
    const due=events().find(t=>t>elapsed);
    if(due===undefined)return;
    deadline=setTimeout(()=>{if(!live())return;step(performance.now());updateDeadline();kick()},maxDelay(due-elapsed))
  }
  function maxDelay(ms){return Math.max(12,Math.ceil(ms))}
  function holdClock(){clock=live()?performance.now():null;updateDeadline();kick()}
  function request(){
    if(!activeFrame&&!document.hidden&&!document.querySelector('dialog[open]'))activeFrame=requestAnimationFrame(loop)
  }
  function kick(){lastPaint=-Infinity;request()}
  function fit(){if(ready)scene.resize();kick()}
  function loop(now){
    activeFrame=0;
    if(document.hidden||document.querySelector('dialog[open]'))return;
    if(tab==='simulate'){
      if(now-lastPaint>=(busy()?14:48)){
        step(performance.now());lastPaint=now;
        if(ready){
          const ms=stage==='end'?2000:stage==='hit'&&motion.matches?scene.airborne+175:busy()?elapsed:-1;
          scene.draw(seen,round,ms,focus&&stage==='ready',stage==='miss');
        }
      }
      if(busy()||visible&&!motion.matches)request();
    }else if(visible&&ready){
      if(now-lastPaint>=39){
        if(clock!==null)demoTime+=Math.max(0,now-clock);
        clock=now;lastPaint=now;scene.demo(demoTime)
      }
      if(!motion.matches)request()
    }
  }

  function show(id){
    if(!missions.includes(id))return;
    tab=id;
    if(id==='simulate')enterLab();
    for(const name of missions)$(name).hidden=name!==id;
    all('#missions button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===id)));
    $('launcher').classList.toggle('playing',id==='simulate');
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
          flake.style.cssText='position:absolute;top:-1%;left:'+(i*31%100)+'%;width:7px;height:11px;pointer-events:none;background:'+['#f2ac6b','#43e7ff','#ffeeaa','#fff'][i%4];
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
  all('#launcher .close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
  // Resume the scene only after the overlay closes, including Escape and backdrop dismissal.
  all('#launcher dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    if(dialog.id==='prize')$('prize-confetti-layer')?.replaceChildren();
    kick();
  }));
  $('reward').onclick=()=>openDialog(done.size===3?'prize':'road');
  $('scale').onclick=()=>{
    const large=$('scroll-code').classList.toggle('large');
    $('scale').setAttribute('aria-pressed',String(large));$('scale').textContent=large?'Σμίκρυνση −':'Μεγέθυνση ＋';
  };

  all('#launcher dialog').forEach(dialog=>dialog.addEventListener('close',holdClock));
  document.addEventListener('visibilitychange',holdClock);
  addEventListener('pagehide',()=>{clock=null;clearTimeout(deadline)});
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
    $('scene').classList.add('simple');
    canvas.style.background='#14244c';
  });
  setupBuild();setupDebug();progress();command(0);
  if(resume)show('simulate');
  else if(done.size>0&&done.size<3)show(firstMissing());
})();
