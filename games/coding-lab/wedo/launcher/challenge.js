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
  const words={wait:'Αναμονή',light:'Φως',sound:'Ήχος',subtract:'Αφαίρεσε 1',
    closer:'Μόνο όταν πλησιάζει',away:'Μόνο όταν απομακρύνεται',any:'Κάθε αλλαγή απόστασης'};
  const order=['wait','light','sound','subtract'];
  const hints=['Πρώτα περίμενε να αλλάξει η απόσταση.','Μόλις αλλάξει η απόσταση, άναψε το φως.',
    'Μετά το φως, παίξε έναν ήχο.','Στο τέλος, αφαίρεσε 1 από τον μετρητή.'];
  function block(name){
    const pic=document.createElement('img');pic.src=src('blocks/'+name+'.webp');pic.alt='';pic.draggable=false;
    const icon=label('span','');icon.className='motor';icon.append(pic);
    if(name==='subtract')icon.append(label('b','1'));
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
    message('build','Σωστά! Με τρεις αλλαγές απόστασης ο μετρητής θα φτάσει στο 0.','good');
    finish('build');$('to-game').textContent=done.has('simulate')?(done.has('debug')?'Κάρτα →':'Βρες το λάθος →'):'Στη δοκιμή →';
  };
  $('to-game').onclick=()=>!done.has('simulate')?show('simulate'):next();
  const bugRows=all('[data-row]');let found=false,fixed=false;
  function condition(icon,text){
    const b=bugRows[0];
    b.querySelector('.motor').replaceChildren(...Array.from(block(icon).children));
    b.querySelector('.description').textContent=text;
    b.setAttribute('aria-label',text)
  }
  function repair(id,answer){
    if(!found||fixed)return;
    all('#options button').forEach(b=>b.classList.remove('bad'));
    if(id!=='any'){
      message('debug',id==='closer'?'Αυτό είναι το αρχικό μπλοκ. Δεν μετράει όταν ο κύβος απομακρύνεται.':
        'Έτσι ο μετρητής θα αγνοεί το πλησίασμα. Βρες το μπλοκ με τα δύο βέλη.','bad');
      tone(220);answer.classList.add('bad');return;
    }
    fixed=true;condition('wait','Περίμενε μια αλλαγή απόστασης');bugRows[0].classList.add('good');
    $('choose-title').textContent='Σωστά! Και στις δύο κατευθύνσεις.';
    answer.classList.add('good');all('#options button').forEach(b=>b.disabled=true);
    message('debug','Τώρα ο μετρητής αλλάζει και όταν ο κύβος πλησιάζει και όταν απομακρύνεται.','good');
    $('next').hidden=false;tone(680);tone(910,.22,.11);finish('debug');
    $('next').textContent=done.size===3?'Κάρτα →':!done.has('build')?'Σύνθεση →':'Στη δοκιμή →';
  }
  function setupDebug(){
    found=fixed=false;$('next').hidden=true;$('fix-panel').hidden=true;$('intro-fix').hidden=false;
    $('debug-label').textContent='Ποια εντολή θα άλλαζες;';
    $('choose-title').textContent='Τι πρέπει να ανιχνεύει ο αισθητήρας;';message('debug','');
    condition('closer','Περίμενε να πλησιάσει');
    bugRows.forEach((b,i)=>{
      b.disabled=false;b.classList.remove('good','bad','selected');
      b.onclick=()=>{
        if(found)return;
        bugRows.forEach(btn=>btn.classList.remove('bad'));
        if(i!==0){
          b.classList.add('bad');tone(225);
          message('debug',['','Το φως δεν ανάβει επειδή το πρόγραμμα περιμένει σε προηγούμενη εντολή.',
            'Ο ήχος έρχεται μετά το φως. Ποιο μπλοκ περιμένει το σήμα του αισθητήρα;',
            'Η αφαίρεση είναι σωστή. Ποια εντολή αποφασίζει πότε θα ξεκινήσει η μέτρηση;'][i],'bad');return;
        }
        found=true;tone(580);b.classList.add('selected');bugRows.forEach(btn=>btn.disabled=true);
        $('intro-fix').hidden=true;$('fix-panel').hidden=false;$('debug-label').textContent='Το λάθος είναι στην αναμονή';
        message('debug','Σωστά! Τώρα διάλεξε τι θα περιμένει το πρόγραμμα.','good');
        $('options').firstElementChild?.focus({preventScroll:true});
        if(innerWidth<681)$('fix-panel').scrollIntoView({block:'nearest'});
      };
    });
    $('options').replaceChildren();
    for(const id of shuffle(['closer','away','any'])){
      const b=button('fix-btn',()=>repair(id,b));b.dataset.option=id;b.append(block(id),label('span',words[id]));$('options').append(b);
    }
  }
  $('again').onclick=setupDebug;$('next').onclick=next;


  // Only the yellow cube on the virtual workbench moves. The photo stays still.
  const canvas=$('lab'),scene=window.ReactionScene(canvas,src,$('photo').src);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const commands=all('[data-command]'),tripKey='evagelak-edulab-launcher-lab-v2';
  // Each set has three changes in both directions plus one pause.
  const tracks=[[5,2,2,8,5],[5,2,8,8,5],[5,8,8,2,5],[5,8,2,2,5],
                [5,2,2,5,8],[5,2,5,5,2],[5,8,8,5,2],[5,8,5,5,8]];
  const checkpoint=load(tripKey,{});
  const resume=!done.has('simulate')&&Number.isInteger(checkpoint.path)&&!!tracks[checkpoint.path]&&
      Number.isInteger(checkpoint.round)&&checkpoint.round>0&&checkpoint.round<4;
  const newPath=()=>Math.floor(Math.random()*tracks.length);
  let path=resume?checkpoint.path:newPath(),round=resume?checkpoint.round:0;
  let count=3,stage='idle',clock=null,tab='build',sound=false,engine=null,elapsed=0;
  let ready=false,visible=true,activeFrame=0,lastPaint=-Infinity,seen=0,demoTime=0,deadline,errorChoice=null;
  const from=()=>tracks[path][round],to=()=>tracks[path][round+1],answer=()=>Math.sign(to()-from());
  const remaining=()=>3-tracks[path].slice(0,round).filter((v,i)=>v!==tracks[path][i+1]).length;
  const liveIcons=order.map(name=>block(name));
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
  function syncUI(){
    const watching=stage==='watch',asking=stage==='ask',solved=stage==='solved',end=stage==='end';
    const before=from(),after=to();
    $('count').textContent=count;
    $('changes').textContent=end?'4/4 σωστά':'Γύρος '+(round+1)+'/4';
    $('changes').classList.toggle('done',end);
    $('distance').textContent=before;
    $('reading').textContent=watching?'…':after;
    $('phase').textContent=end?'Τα κατάφερες!':watching?'Παρατήρησε':asking?'Διάλεξε':answer()?'Αλλαγή!':'Ίδια απόσταση';
    $('dashboard').classList.toggle('moving',watching);
    $('dashboard').classList.toggle('on-target',solved||end);
    all('#track i').forEach((el,i)=>el.classList.toggle('detected',i<3-count));
    commands.forEach(b=>{
      const v=Number(b.dataset.command);
      b.disabled=!asking;
      b.classList.toggle('sending',!watching&&!asking&&v===answer());
      b.classList.toggle('incorrect',asking&&v===errorChoice);
    });
    $('advance').hidden=!solved;$('replay').hidden=!asking&&!watching;$('replay').disabled=watching;
    $('to-debug').hidden=!end;
    $('to-debug').textContent=done.has('debug')?(done.has('build')?'Κάρτα →':'Σύνθεση →'):'Βρες το λάθος →';
    canvas.setAttribute('aria-label','Πάγκος δοκιμών με κίτρινο κύβο. Απόσταση πριν '+before+'. '+(watching?'Παρατήρησε.':'Απόσταση τώρα '+after+'. Μετρητής '+count+'.'));
  }
  function ask(){
    stage='ask';elapsed=0;command(0);
    prompt('Τι έκανε ο κύβος;','Σύγκρινε τις δύο ενδείξεις. Όσο μικραίνει ο αριθμός, ο κύβος πλησιάζει τον αισθητήρα.');
    syncUI()
  }
  function observe(){
    count=remaining();stage='watch';errorChoice=null;elapsed=0;clock=performance.now();
    command(0);prompt('Κοίτα τον κίτρινο κύβο','Παρατήρησε την απόστασή του από τον αισθητήρα στα αριστερά.');
    if(motion.matches)ask();else syncUI();
    updateDeadline();kick()
  }
  function enterLab(){
    if(stage==='idle')observe();else syncUI()
  }
  function send(delta){
    if(!live()||stage!=='ask'||![-1,0,1].includes(delta))return;
    if(delta!==answer()){
      errorChoice=delta;syncUI();
      prompt('Δοκίμασε ξανά',from()===to()?'Οι δύο ενδείξεις είναι ίδιες. Άλλαξε θέση ο κύβος;':
       'Πριν έδειχνε '+from()+', τώρα δείχνει '+to()+'. '+(answer()<0?'Η απόσταση μίκρυνε.':'Η απόσταση μεγάλωσε.'));
      return;
    }
    errorChoice=null;stage='confirm';elapsed=0;clock=performance.now();
    if(delta){
      command(1);
      prompt(delta<0?'Σωστά, πλησίασε!':'Σωστά, απομακρύνθηκε!',
          'Η απόσταση άλλαξε από '+from()+' σε '+to()+'. Ο μετρητής κατεβαίνει κατά 1.',true);
    }else{
      command(0);
      prompt('Σωστά, έμεινε ακίνητος!','Η απόσταση έμεινε ίδια. Το πρόγραμμα περιμένει και ο μετρητής μένει στο '+count+'.',true);
    }
    syncUI();updateDeadline();kick()
  }
  function commit(){
    if(stage!=='confirm')return;
    stage=round===3?'end':'solved';elapsed=0;
    count=remaining()-(answer()?1:0);
    if(stage==='end'){
      command(-1);
      prompt('Άναψες και τα τρία φώτα!','Βρήκες τρεις αλλαγές απόστασης και μία παύση. Μόνο οι αλλαγές μέτρησαν.',true);
      save(tripKey,{});[520,660,784].forEach((hz,i)=>tone(hz,.29,.12*i));
      syncUI();finish('simulate')
    }else{
      save(tripKey,{path,round:round+1});syncUI()
    }
  }
  function reset(){
    path=(path+1+Math.floor(Math.random()*(tracks.length-1)))%tracks.length;
    round=0;count=3;save(tripKey,{});stage='idle';
    if(live())observe();else syncUI()
  }
  $('restart').onclick=reset;
  $('replay').onclick=()=>{if(stage==='ask')observe()};
  $('advance').onclick=()=>{if(stage==='solved'){round++;observe()}};
  $('to-debug').onclick=()=>!done.has('debug')?show('debug'):next();
  commands.forEach(b=>b.onclick=()=>send(Number(b.dataset.command)));
  document.addEventListener('keydown',e=>{
    if(!live()||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.target?.matches?.('input,textarea,select,[contenteditable]'))return;
    const cmd=({'0':0,ArrowRight:1,ArrowLeft:-1})[e.key];
    if(!Number.isInteger(cmd))return;
    e.preventDefault();if(!e.repeat)send(cmd)
  });
  function step(now){
    if(!live()){clock=null;return}
    const dt=clock===null?0:Math.max(0,now-clock);clock=now;
    const last=elapsed;seen+=dt;elapsed+=dt;
    if(stage==='watch'&&(elapsed>=1250||motion.matches))ask();
    else if(stage==='confirm'){
      if(answer()&&last<295&&elapsed>=295){command(2);tone(660+(3-count)*88,.18)}
      if(answer()&&last<590&&elapsed>=590){command(3);count=remaining()-1;syncUI()}
      if(elapsed>=(answer()?945:330))commit()
    }
  }
  // Clocks pause behind overlays and in hidden tabs. Scoring never depends on frame rate.
  function updateDeadline(){
    clearTimeout(deadline);
    if(!live())return;
    const times=stage==='watch'?[1250]:stage==='confirm'?(answer()?[295,590,945]:[330]):[];
    const next=times.find(n=>n>elapsed);
    if(next===undefined)return;
    deadline=setTimeout(()=>{if(!live())return;step(performance.now());updateDeadline();kick()},Math.max(10,Math.ceil(next-elapsed)))
  }
  function holdClock(){clock=live()?performance.now():null;updateDeadline();kick()}
  function request(){
    if(!activeFrame&&!document.hidden&&!document.querySelector('dialog[open]'))activeFrame=requestAnimationFrame(loop);
  }
  function kick(){lastPaint=-Infinity;request()}
  function fit(){if(ready)scene.resize();kick()}
  function loop(now){
    activeFrame=0;
    if(document.hidden||document.querySelector('dialog[open]'))return;
    if(tab==='simulate'){
      if(now-lastPaint>=(stage==='watch'||stage==='confirm'?22:52)){
        step(performance.now());lastPaint=now;
        if(ready){
          const z=stage==='watch'?Math.max(0,Math.min(1,(elapsed-210)/860)):1;
          const pos=from()+(to()-from())*z*z*(3-2*z);
          const pulse=stage==='confirm'&&answer()?Math.min(1,(945-elapsed)/490):0;
          scene.draw(motion.matches?0:seen,pos,from(),count,pulse)
        }
      }
      if(stage==='watch'||stage==='confirm'||visible&&!motion.matches)request();
    }else if(visible&&ready){
      if(now-lastPaint>=42){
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
    canvas.setAttribute('aria-label','Χρησιμοποίησε τα κουμπιά και παρακολούθησε τον μετρητή.');
  });
  setupBuild();setupDebug();progress();command(0);
  if(resume)show('simulate');
  else if(done.size>0&&done.size<3)show(firstMissing());
})();
