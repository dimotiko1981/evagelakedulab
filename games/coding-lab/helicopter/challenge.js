(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const embedded = window.HELICOPTER_ASSETS || {};
  const src = file => embedded[file] || file;
  const badge = 'robotic-helicopter', key = 'evagelak-edulab-challenge-helicopter-v1';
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
    $('variant').hidden=!done.has('debug');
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
  const words={
    green:'Περίμενε πράσινο στον F',
    'speed-a':'Όρισε ταχύτητα A 20%', 'speed-b':'Όρισε ταχύτητα B 30%',
    'start-a':'Ξεκίνα τον A δεξιόστροφα','start-b':'Ξεκίνα τον B δεξιόστροφα'
  };
  function block(name){
    const img=document.createElement('img');img.src=src('blocks/'+name+'.svg');img.alt='';img.draggable=false;return img;
  }
  function button(className,fn){
    const el=document.createElement('button');el.className=className;el.type='button';
    el.addEventListener('click',fn);return el;
  }
  function label(name,value){const el=document.createElement(name);el.textContent=value;return el}
  const order=['green','speed-a','speed-b','start-a','start-b'];
  const hints=[
    'Ποιο χρώμα πρέπει να δει ο F πριν κινηθεί το ελικόπτερο;',
    'Ρύθμισε πρώτα την ταχύτητα του κεντρικού έλικα στο 20%.',
    'Πριν ξεκινήσουν οι έλικες, ο κινητήρας B χρειάζεται τη δική του ταχύτητα.',
    'Ποιος κινητήρας ξεκινά πρώτος στο πρόγραμμα; Δες τον κεντρικό έλικα.',
    'Μένει η δεξιόστροφη εκκίνηση του πίσω έλικα.'
  ];
  $('zoom-blocks').onclick=()=>{
    const large=$('build').classList.toggle('enlarged');
    $('zoom-blocks').setAttribute('aria-pressed',String(large));
    $('zoom-blocks').textContent=large?'Κανονικό μέγεθος':'Μεγέθυνση blocks';
  };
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
    message('build','Σωστά! Πρώτα το πράσινο στον F, μετά οι ταχύτητες 20% και 30% και τέλος η δεξιόστροφη εκκίνηση του A και του B.','good');
    finish('build');
  };
  const orig='Η εντολή Stop Other Stacks τερματίζει την κύρια ροή που περιμένει πράσινο.';
  const reasons={
    stacks:orig,
    timer:'Η αναμονή των 3″ μπλοκάρει μόνιμα την ανάγνωση του πράσινου.',
    distance:'Για κάθε νέα εκκίνηση, ο D πρέπει πρώτα να μετρήσει πάνω από 20 cm.'
  };
  const hintsDebug={
    timer:'Η αναμονή διαρκεί μόνο 3″ και αφορά την πτήση. Ποια εντολή σταματά άλλα σενάρια;',
    distance:'Το πράσινο εκκινεί τους έλικες ακόμη και στα 5 cm. Τι συμβαίνει στη ροή που περιμένει το πράσινο;'
  };
  function setupDebug(){
    $('options').replaceChildren();$('comparison').hidden=true;
    $('next').hidden=true;$('debug-replay').hidden=true;
    message('debug','Σκέψου ποιο σενάριο περιμένει το επόμενο πράσινο.');
    shuffle(Object.keys(reasons)).forEach((id,i)=>{
      const btn=button('fix-btn',()=>{
        all('#options button').forEach(b=>b.classList.remove('bad'));
        if(id!=='stacks'){
          btn.classList.add('bad');message('debug',hintsDebug[id],'bad');return;
        }
        btn.classList.add('good');all('#options button').forEach(b=>b.disabled=true);
        message('debug','Σωστά! Το Stop Motor σταματά τα μοτέρ. Το Stop Other Stacks τερματίζει και τον βρόχο που διαβάζει το επόμενο πράσινο.','good');
        $('comparison').hidden=false;compare('reset');
        $('debug-replay').hidden=false;$('next').hidden=false;
        finish('debug');$('next').textContent=firstMissing()?'Επόμενη αποστολή →':'Δες την κάρτα →';
      });
      btn.dataset.choice=id;
      btn.append(label('b','ΑΒΓ'[i]),label('span',reasons[id]));$('options').append(btn);
    });
  }
  $('debug-replay').onclick=setupDebug;$('next').onclick=next;
  // A separate experiment, intentionally isolated from the uploaded program.
  let stopped=false;
  function compare(signal){
    if(signal==='red')stopped=true;
    if(signal==='reset')stopped=false;
    const running=signal!=='red';
    for(const [id,on] of [['old-state',!stopped],['new-state',running]]){
      $(id).textContent=on?'A 20% · B 30%':'A 0% · B 0%';
      $(id).classList.toggle('off',!on);
    }
    $('compare-note').textContent=!stopped?'Πάτησε κόκκινο και μετά πράσινο.':running?
      'Στη νέα εκδοχή το πράσινο ξεκίνησε ξανά τους έλικες. Στο αρχικό πρόγραμμα χρειάζεται επανεκκίνηση.':
      'Και τα δύο ελικόπτερα σταμάτησαν. Τώρα πάτησε πράσινο.';
  }
  $('try-red').onclick=()=>compare('red');$('try-green').onclick=()=>compare('green');$('try-again').onclick=()=>compare('reset');

  const canvas=$('flight');
  canvas.style.background='center / cover no-repeat url("'+$('poster').href+'")';
  const scene=window.FlightScene(canvas,src);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const flightKey='evagelak-edulab-challenge-helicopter-flight-v1';
  const required=['landed','emergency'];
  function priorTests(){
    const items=load(flightKey,[]);
    return required.filter(k=>Array.isArray(items)&&items.includes(k));
  }
  const tests=new Set(done.has('simulate')?required:priorTests());
  const states={
    wait:      ['Αναμονή',0,0,'9000909090009000909090009','#fe1b42'],
    start:     ['Εκκίνηση ελίκων',20,30,'0090009990909090090000900','#00d978'],
    flight:    ['Πτήση',100,100,'0090009990999990999000900','#00d978'],
    landing:   ['Κάθοδος',15,20,'0090000900909090999000900','#ffe360'],
    landed:    ['Προσγείωση',0,0,'0000000009000909090009000','#00aa65'],
    emergency: ['Έκτακτη διακοπή',0,0,'9000909090009000909090009','#fe1b42']
  };
  let tab='build',phase='wait',distance=5,remaining=0,clock=null,emergencyHint=false;
  let activeFrame=0,lastPaint=-Infinity,visible=true,ready=false;
  let engine=null,sound=false;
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
    const power=live()&&sound?states[phase][1]/100:0,t=ctx.currentTime;
    low.frequency.setTargetAtTime(47+power*43,t,.15);
    pulse.frequency.setTargetAtTime(6+power*18,t,.18);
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
  function goalUI(){
    for(const id of required)$('test-'+id).classList.toggle('done',tests.has(id));
    $('to-debug').hidden=tests.size!==2;
    $('to-debug').textContent=done.has('debug')?(done.has('build')?'Κάρτα →':'Σύνθεση →'):'Συνέχεια →';
  }
  function record(id){
    priorTests().forEach(x=>tests.add(x));tests.add(id);
    save(flightKey,[...tests]);
    if(tests.size===2&&!done.has('simulate'))finish('simulate');
    goalUI();
  }
  let color='clear',patched=false,restarted=false;
  function logEvent(text){
    const row=document.createElement('li');
    row.textContent=text;
    const list=$('events');list.prepend(row);
    if(list.children.length>8)list.lastElementChild.remove();
    $('last-event').textContent=text;
  }
  function phaseTo(k){
    if(phase===k)return;
    const prior=phase;phase=k;
    if(k!=='start')restarted=false;
    const [label,a,b]=states[k];
    logEvent(label+' · D '+distance+' cm · A '+a+'% · B '+b+'%');
    remaining=k==='flight'?3000:k==='landed'?1000:0;
    clock=live()&&remaining?performance.now():null;
    if(k==='landed'){record('landed');tone(720);tone(1040,.23,.15)}
    if(k==='emergency'){
      if(states[prior][1]>0)record('emergency');
      tone(330,.26);tone(210,.24,.14);
    }
    soundMix();
  }
  function advance(){
    if(phase==='start'&&distance>20)phaseTo('flight');
    if(phase==='flight'&&!remaining&&distance<20)phaseTo('landing');
    if(phase==='landing'&&distance<8)phaseTo('landed');
    if(phase==='landed'&&!remaining){
      phaseTo('wait');
      if(color==='green'){phaseTo('start');if(distance>20)phaseTo('flight')}
    }
  }
  function lesson(){
    if(phase==='emergency'){
      if(patched)return ['Οι έλικες σταμάτησαν','Ο F συνεχίζει να διαβάζει χρώματα. Δώσε πράσινο για να ξεκινήσουν ξανά οι έλικες.'];
      if(emergencyHint)return ['Το πράσινο δεν αρκεί','Πάτησε «Επανεκκίνηση» για να εκτελεστεί ξανά η κύρια ροή.'];
      if(tests.size===2)return ['Πέτυχες και τις δύο δοκιμές!','Δοκίμασε πράσινο μετά το κόκκινο. Τι παρατηρείς;'];
      return ['Σταμάτησαν οι έλικες',tests.has('emergency')?'Πάτησε «Επανεκκίνηση» για τη δοκιμή προσγείωσης.':'Ξεκίνα ξανά. Το κόκκινο μετρά στη δοκιμή όταν κινούνται οι έλικες.'];
    }
    if(phase==='landed')return ['Επιτυχής προσγείωση',color==='green'?'Το πράσινο παραμένει στον F. Σε 1″ οι έλικες θα ξεκινήσουν ξανά.':'Σε 1″ μπορείς να δώσεις νέο πράσινο.'];
    if(phase==='wait'){
      if(tests.size===2)return ['Πέτυχες και τις δύο δοκιμές!','Συνέχισε ή δώσε πράσινο για νέα πτήση.'];
      if(tests.has('landed'))return ['Δοκιμή κόκκινου','Πάτησε πράσινο και μετά κόκκινο ενώ κινούνται οι έλικες.'];
      return ['Δοκιμή πτήσης','Δώσε πράσινο στον F για να ξεκινήσουν οι δύο έλικες.'];
    }
    if(patched&&phase==='start'&&restarted)return ['Οι έλικες ξεκίνησαν ξανά!','Συνέχισε την πτήση ανεβάζοντας την απόσταση στα 30 cm.'];
    if(patched&&phase==='start')return ['Δοκίμασε τη διόρθωση','Πάτησε κόκκινο και μετά πράσινο ή βάλε 30 cm για απογείωση.'];
    if(tests.has('landed')&&!tests.has('emergency'))return ['Δοκιμή κόκκινου','Οι έλικες κινούνται. Δώσε κόκκινο στον F.'];
    if(phase==='start'&&color==='green'&&!tests.has('landed'))return ['Απογείωση','Πάτησε «Χωρίς κάρτα» για να μη γίνει νέα εκκίνηση μετά την προσγείωση. Μετά βάλε 30 cm.'];
    if(phase==='start')return ['Απογείωση',distance===20?'Στα 20 cm δεν αλλάζει φάση. Δοκίμασε 21 cm ή περισσότερο.':'Ανέβασε την απόσταση πάνω από 20 cm. Δοκίμασε τα 30 cm.'];
    if(phase==='flight')return remaining?['Πτήση με πλήρη ταχύτητα','Περίμενε 3″. Μετά το πρόγραμμα θα ελέγξει την απόσταση.']:
      ['Ξεκίνα την κάθοδο',distance===20?'Χρειάζεται τιμή κάτω από 20 cm. Δοκίμασε 19 cm.':'Μείωσε την απόσταση κάτω από 20 cm. Δοκίμασε τα 15 cm.'];
    return ['Πλησιάζεις στο έδαφος',distance===8?'Ακριβώς στα 8 cm οι έλικες συνεχίζουν. Κατέβα στα 7 cm.':'Μείωσε την απόσταση κάτω από 8 cm. Δοκίμασε τα 5 cm.'];
  }
  function report(){
    const [title,a,b,pattern,power]=states[phase];
    $('dashboard').dataset.phase=phase;$('phase').textContent=title;
    $('power').style.background=power;
    $('matrix').replaceChildren(...Array.from(pattern,n=>{const cell=document.createElement('i');if(n==='9')cell.className='on';return cell}));
    for(const [id,n] of [['a',a],['b',b]]){
      $('motor-'+id).textContent=n+'%';$('bar-'+id).style.width=n+'%';
    }
    $('gauge').textContent=$('distance-out').textContent=distance+' cm';
    $('distance').value=distance;$('distance').setAttribute('aria-valuetext',distance+' εκατοστά');
    all('[data-cm]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.cm)===distance)));
    const [task,note]=lesson();
    $('task').textContent=task;$('sim-note').textContent=note;
    $('restart').classList.toggle('call',phase==='emergency'&&!patched);
    $('direction').className=phase==='emergency'?'halt':(phase==='landed'||tests.size===2)?'success':'';
    const [file,text]={
      wait:['green','Πράσινο στον F για να ξεκινήσουν οι έλικες.'],
      start:['above','Ο D πρέπει να μετρήσει πάνω από 20 cm.'],
      flight:remaining?[null,'Πρώτα ολοκληρώνεται η αναμονή των 3 δευτερολέπτων.']:['below','Ο D πρέπει να μετρήσει κάτω από 20 cm.'],
      landing:['ground','Οι έλικες σταματούν κάτω από 8 cm.'],
      landed:[null,'Μετά από 1″ ο βρόχος περιμένει ξανά πράσινο.'],
      emergency:patched?['green','Η ροή συνεχίζεται και περιμένει πράσινο στον F.']:['stop-others','Το κόκκινο τερμάτισε την κύρια ροή. Χρειάζεται επανεκκίνηση.']
    }[phase];
    $('condition').textContent=text;$('condition-block').hidden=!file;
    if(file&&$('condition-block').dataset.key!==file){
      $('condition-block').src=src('blocks/'+file+'.svg');$('condition-block').alt=text;
      $('condition-block').dataset.key=file;
    }
    for(const k of ['green','red','neutral'])$(k).setAttribute('aria-pressed',String((k==='neutral'?'clear':k)===color));
    $('hold').hidden=!(phase==='flight'&&remaining);
    goalUI();countdown();kick();
  }
  function countdown(){
    if(phase!=='flight'||!remaining)return;
    const value=(Math.ceil(remaining/100)/10).toFixed(1).replace('.',',')+'″';
    if($('seconds').textContent!==value)$('seconds').textContent=value;
    $('elapsed').style.transform='scaleX('+(1-remaining/3000)+')';
  }
  function step(now){
    if(clock===null||!remaining)return;
    now=Math.max(now,clock);
    remaining=Math.max(0,remaining-(now-clock));clock=now;
    if(!remaining){clock=null;advance();report()}else countdown();
  }
  function holdClock(){
    step(performance.now());clock=live()&&remaining?performance.now():null;
    soundMix();kick();
  }
  function setDistance(value){
    step(performance.now());
    distance=Math.max(0,Math.min(50,Math.round(Number(value))));
    advance();report();
  }
  $('distance').oninput=e=>setDistance(e.target.value);
  all('[data-cm]').forEach(b=>b.onclick=()=>setDistance(b.dataset.cm));
  function signal(kind){
    step(performance.now());
    color=kind;
    if(color==='clear'){logEvent('Ο F δεν βλέπει κάρτα.');emergencyHint=false;report();return}
    if(color==='red'){
      emergencyHint=false;restarted=false;phaseTo('emergency');
    }else if(phase==='emergency'&&patched){
      restarted=true;phaseTo('start');tone(770,.16);
    }else if(phase==='emergency'){emergencyHint=true;logEvent('Πράσινο · η κύρια ροή έχει τερματιστεί.')}
    else if(phase==='wait'){phaseTo('start');tone(770,.16)}
    advance();report();
  }
  $('neutral').onclick=()=>signal('clear');
  $('green').onclick=()=>signal('green');$('red').onclick=()=>signal('red');
  function resetFlight(){
    color='clear';restarted=false;
    logEvent((patched?'Με διόρθωση':'Αρχικό')+' · επανεκκίνηση · D 5 cm');
    phase='wait';distance=5;remaining=0;clock=null;emergencyHint=false;
    soundMix();report();
  }
  $('restart').onclick=resetFlight;
  // The downloaded project always keeps its original stop-other-stacks behavior.
  function selectVersion(useFix,demonstrate=false){
    if(!done.has('debug')||(!demonstrate&&patched===useFix))return;
    patched=useFix;
    $('patched').setAttribute('aria-pressed',String(patched));
    $('original').setAttribute('aria-pressed',String(!patched));
    $('title-simulate').textContent=patched?'Πτήση με διόρθωση':'Έλεγχος πτήσης';
    $('flight-program').textContent=patched?'Δες το αρχικό πρόγραμμα ↗':'Δες το πρόγραμμα ↗';
    resetFlight();
    if(demonstrate){show('simulate');signal('green')}
  }
  $('original').onclick=()=>selectVersion(false);
  $('patched').onclick=()=>selectVersion(true);
  $('fly-patched').onclick=()=>selectVersion(true,true);
  function loop(now){
    activeFrame=0;
    if(document.hidden)return;
    if(live())step(now);
    let more=false;
    if(ready&&visible&&!document.querySelector('dialog[open]')){
      if(tab==='simulate'){
        more=scene.flight(now,distance,states[phase][1],states[phase][2]);
      }else{
        if(now-lastPaint>=32){scene.demo(now);lastPaint=now}
        more=!motion.matches;
      }
    }
    if(more||clock!==null)request();
  }
  function request(){if(!activeFrame&&!document.hidden)activeFrame=requestAnimationFrame(loop)}
  function kick(){lastPaint=-Infinity;request()}
  function fit(){if(ready)scene.resize();kick()}
  function show(id){
    if(!missions.includes(id))return;
    if(tab==='simulate')step(performance.now());
    tab=id;
    if(id==='simulate')goalUI();
    for(const name of missions)$(name).hidden=name!==id;
    all('#missions button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===id)));
    $('helicopter').classList.toggle('playing',id==='simulate');
    $(id==='simulate'?'scene':'showcase').append(canvas);
    holdClock();fit();
    const top=id==='simulate'&&$('console').getBoundingClientRect().bottom-$('mission-head').getBoundingClientRect().top+24>innerHeight?'simulate':'mission-head';
    $(top).scrollIntoView({block:'start',behavior:'instant'});
  }
  function openDialog(id){

    if(activeFrame){cancelAnimationFrame(activeFrame);activeFrame=0;}
    if($(id).open)return;
    $(id).showModal();holdClock();
    if(id==='guide'){$('scale').setAttribute('aria-pressed','false');$('scale').textContent='Μεγέθυνση ＋';$('scroll-code').classList.remove('large');$('guide').scrollTop=0;$('scroll-code').scrollTop=0;$('scroll-code').scrollLeft=0}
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
    openDialog('guide');
    if(btn.dataset.guide==='code')$('guide').scrollTop=Math.max(0,$('scale').parentElement.offsetTop-78);
  });
  all('#helicopter .close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
  // Resume the scene only after the overlay closes, including Escape and backdrop dismissal.
  all('#helicopter dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    if(dialog.id==='prize')$('prize-confetti-layer')?.replaceChildren();
    kick();
  }));
  $('reward').onclick=()=>openDialog(done.size===3?'prize':'road');
  $('scale').onclick=()=>{
    const large=$('scroll-code').classList.toggle('large');
    $('scale').setAttribute('aria-pressed',String(large));$('scale').textContent=large?'Σμίκρυνση −':'Μεγέθυνση ＋';
  };
  $('to-debug').onclick=()=>{if(!done.has('debug'))show('debug');else next()};
  for(const dialog of all('#helicopter dialog'))dialog.addEventListener('close',holdClock);
  document.addEventListener('visibilitychange',holdClock);
  addEventListener('pagehide',()=>{clock=null;if(engine)engine.out.gain.value=0});
  addEventListener('pageshow',()=>{holdClock();fit()});
  addEventListener('resize',fit);
  addEventListener('storage',e=>{
    if(e.key===flightKey||e.key===key){
      priorTests().forEach(k=>tests.add(k));
      if(done.has('simulate'))required.forEach(k=>tests.add(k));
      if(tests.size===2&&!done.has('simulate'))finish('simulate');
      report();
    }
  });
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(canvas);
  if('IntersectionObserver' in window)new IntersectionObserver(items=>{
    visible=items[0].isIntersecting;if(visible)kick();
  }).observe(canvas);
  motion.addEventListener?.('change',kick);
  scene.loaded.then(()=>{
    ready=true;fit();
  },()=>{
    canvas.style.background='center / contain no-repeat url("'+$('photo').src+'")';
    canvas.setAttribute('aria-label','Ελικόπτερο SPIKE Prime. Φωτογραφία κατασκευής.');
  });
  logEvent('Αναμονή πράσινου · D 5 cm');
  setupBuild();setupDebug();progress();
  if(tests.size===2&&!done.has('simulate'))finish('simulate');
  report();
})();
