(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const embedded = window.SCOOTER_ASSETS || {};
  const src = file => embedded[file] || file;
  const badge = 'electric-scooter', key = 'evagelak-edulab-challenge-electric-scooter-v1';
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
    if(earned && !window.SCOOTER_ASSETS && !window.EduLabBadges?.unlocked(badge) && !window.EduLabBadges?.award(badge,3,3)){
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
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=$('lab'),scene=window.ScooterScene(canvas,src);
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  let ready=false,visible=true,activeFrame=0,lastTime=null,tab='build',demo=0,demoPaused=motion.matches;
  let audio=null,sound=load(key+'-sound',true)!==false;
  function enableAudio(){
    if(!sound)return;
    try{
      const Speaker=window.AudioContext||window.webkitAudioContext;
      if(Speaker&&!audio)audio=new Speaker();
      if(audio?.state==='suspended')audio.resume().catch(()=>{});
    }catch(_){audio=null}
  }
  function tone(hz,len=.14,delay=0,level=.052,end=hz,type='sine'){
    if(!sound||!audio||audio.state!=='running')return;
    const g=audio.createGain(),o=audio.createOscillator(),t=audio.currentTime+delay;
    o.type=type;o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(end,t+len);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(level,t+.004);
    g.gain.exponentialRampToValueAtTime(.0001,t+len);
    o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+len+.01);
    o.onended=()=>{o.disconnect();g.disconnect()};
  }
  function soundUI(){
    $('sound').setAttribute('aria-pressed',String(sound));$('sound').title=sound?'Απενεργοποίηση ήχου':'Ενεργοποίηση ήχου';
  }
  $('sound').onclick=()=>{
    sound=!sound;save(key+'-sound',sound);soundUI();
    if(sound){enableAudio();audio?.resume().catch(()=>{});tone(740,.19)}else audio?.suspend().catch(()=>{});
  };

  // Phase 1. The two empty wait blocks are interchangeable.
  const sourceOrder=['power','this','waitA','off','waitB'];
  const names={power:'Ισχύς',this:'Φορά',off:'Στάση',wait:'Αναμονή'};
  const kind=id=>id.startsWith('wait')?'wait':id;
  const hints=['Πρώτα ρύθμισε την ισχύ του κινητήρα.','Μετά την ισχύ βάλε τη φορά περιστροφής.','Άφησε τον κινητήρα να δουλέψει όσο περιμένει η πρώτη κλεψύδρα.','Πριν από τη δεύτερη αναμονή πρέπει να σταματήσεις τον κινητήρα.','Τώρα άφησε τον κινητήρα σβηστό για λίγο.'];
  function piece(id){
    const type=kind(id),block=label('span',''),icon=label('span','');
    block.className='piece '+type;icon.className='symbol';
    const img=new Image();img.src=src('blocks/'+type+'.webp');img.alt='';img.draggable=false;icon.append(img);
    if(type==='power'||type==='wait')icon.append(label('b','?'));
    block.append(icon,label('span',names[type]));
    return block;
  }
  let sequence=[],fixed=false;
  const slots=sourceOrder.map((_,i)=>{
    const node=button('slot-btn',()=>remove(i));node.dataset.slot=i;$('slots').append(node);return node;
  });
  const clickSound=()=>{enableAudio();tone(529,.092,0,.026,718)};
  const nope=()=>{enableAudio();tone(288,.19,0,.044,172,'triangle')};
  function cheer(){enableAudio();[587,740,880].forEach((v,i)=>tone(v,.32,i*.09))}
  function refreshBuild(){
    all('#pool button').forEach(el=>{el.disabled=sequence.includes(el.dataset.block)});
    slots.forEach((s,i)=>{
      const id=sequence[i];
      s.className='slot-btn '+(id?(fixed?'filled good':'filled'):i===sequence.length?'current':'');
      s.replaceChildren(id?piece(id):label('span',String(i+1)));
      s.setAttribute('aria-label','Θέση '+(i+1)+(id?', '+names[kind(id)]+(fixed?'':', πάτησε για αφαίρεση'):', κενή'));
      s.disabled=!id||fixed;
    });
    $('amount').textContent=sequence.length+'/5';
    $('clear').disabled=!sequence.length;
    $('check').disabled=sequence.length!==5;$('check').hidden=fixed;
    $('try').hidden=!fixed;
  }
  function remove(i){
    if(fixed||!sequence[i])return;
    const [id]=sequence.splice(i,1);refreshBuild();clickSound();
    $('pool').querySelector('[data-block="'+id+'"]').focus({preventScroll:true});
    message('build','Το μπλοκ επέστρεψε στις εντολές. Διάλεξε το επόμενο.');
  }
  function setupBuild(){
    sequence=[];fixed=false;$('pool').replaceChildren();
    const pool=shuffle(sourceOrder);
    if(pool.every((id,i)=>kind(id)===kind(sourceOrder[i])))pool.unshift(pool.pop());
    for(const id of pool){
      const el=button('block-choice',()=>{
        if(sequence.includes(id)||fixed)return;
        clickSound();sequence.push(id);refreshBuild();
        message('build',sequence.length===5?'Πάτησε «Έλεγχος» για να δεις αν η σειρά είναι σωστή.':'Πάτησε ένα τοποθετημένο μπλοκ για να το αφαιρέσεις.');
        if(sequence.length===5)$('check').focus({preventScroll:true});
      });
      el.dataset.block=id;el.setAttribute('aria-label',names[kind(id)]);el.append(piece(id));$('pool').append(el);
    }
    message('build',hints[0]);refreshBuild();
  }
  $('check').onclick=()=>{
    if(sequence.length!==5)return;
    const bad=sourceOrder.findIndex((id,i)=>kind(id)!==kind(sequence[i]));
    if(bad!==-1){
      nope();slots.forEach((s,i)=>s.classList.toggle('bad',i===bad));
      message('build',hints[bad]+' Αφαίρεσε το κόκκινο μπλοκ.','bad');
      slots[bad].focus({preventScroll:true});return;
    }
    let n=0;
    labOrder=sequence.map(id=>kind(id)==='wait'?(n++===0?'waitA':'waitB'):id);
    fixed=true;refreshBuild();cheer();
    message('build','Σωστά! Η πρώτη αναμονή μπαίνει πριν από τη στάση και η δεύτερη μετά.','good');
    finish('build');$('try').textContent=done.size===3?'Δες την κάρτα':'Συνέχεια →';
    if(!$('prize').open)$('try').focus({preventScroll:true});
  };
  $('clear').onclick=setupBuild;$('try').onclick=next;
  // There is no sensor or timed input. Only wait consumes program time.
  // Power starts the motor, "this" selects the direction and off stops it.
  // Compile the actual sequence into intervals, recording motor state at
  // each wait. Re-entering the loop executes its first instructions at once.
  const reference={power:8,waitA:3,waitB:2};
  let labOrder=sourceOrder.slice(),offIndex=4;
  const fields={power:'',waitA:'',waitB:''};
  function compile(order,values){
    const intervals=[];
    let speed=0,running=false,direction=1,time=0,distance=0;
    for(const id of order){
      if(id==='power'){speed=Number(values.power);running=speed>0}
      else if(id==='this')direction=1;
      else if(id==='off')running=false;
      else {
        const duration=Number(values[id]);
        const rate=running?direction*speed/(reference.power*reference.waitA):0;
        intervals.push({id,duration,start:time,until:time+duration,running,rate,distance});
        time+=duration;distance+=duration*rate;
      }
    }
    return {intervals,time,distance,power:speed};
  }
  function sample(program,elapsed){
    const loops=Math.floor(elapsed/program.time),t=elapsed-loops*program.time;
    const section=program.intervals.find(s=>t<s.until)||program.intervals[0];
    const local=t-section.start;
    return {loops,t,section,local,left:section.duration-local,
      distance:loops*program.distance+section.distance+local*section.rate};
  }
  function meetsGoal(p){
    const [a,b]=p.intervals;
    return p.power===reference.power&&a.running&&!b.running&&a.duration===reference.waitA&&b.duration===reference.waitB;
  }
  const demoProgram=compile(sourceOrder,reference);
  let state='idle',clock=0,program=null,snapshot=null,completed=false,lastPaint=-1,fallback=false;
  const playing=()=>state==='running';
  const testing=()=>tab==='simulate'||tab==='debug';
  const orderNow=()=>{
    if(tab!=='debug')return labOrder;
    const items=sourceOrder.filter(id=>id!=='off');
    items.splice(offIndex,0,'off');return items;
  };
  const valuesNow=()=>tab==='debug'?reference:fields;
  const put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t};
  function note(title,body,style=''){
    $('feedback').dataset.tone=style;put('note-title',title);put('sim-note',body);
  }
  const inputs={power:'Ισχύς κινητήρα',waitA:'1η αναμονή σε δευτερόλεπτα',waitB:'2η αναμονή σε δευτερόλεπτα'};
  // The program strip uses the very same blocks as the workshop image.
  // Sprite coordinates are measured on the 730 × 243 reference view.
  const crop={start:[21,128],power:[149,91],this:[240,90],wait:[330,91],off:[421,91],repeat:[603,106]};
  const art=document.querySelector('#scroll-code img').src;
  function paintStrip(){
    const edit=tab==='simulate',ribbon=$('ribbon');
    ribbon.replaceChildren();
    for(const id of ['start',...orderNow(),'repeat']){
      const type=kind(id),[x,w]=crop[type],node=label('div',''),view=label('span',''),img=new Image();
      node.className='command';node.dataset.op=id;
      view.className='artwork';img.src=art;img.draggable=false;
      img.alt=type==='start'?'Έναρξη':type==='repeat'?'Επανάληψη':names[type];
      img.style.width=(730/w*100)+'%';img.style.left=(-x/w*100)+'%';img.style.top=(-39/120*100)+'%';
      view.append(img);node.append(view);
      if(inputs[id]){
        if(edit){
          const field=document.createElement('select');field.id='value-'+id;
          field.setAttribute('aria-label',inputs[id]);
          field.add(new Option('?',''));
          const max=id==='power'?10:5;
          for(let n=1;n<=max;n++)field.add(new Option(String(n),String(n)));
          field.value=fields[id];field.className='socket';
          field.onchange=()=>{
            fields[id]=field.value;field.classList.remove('invalid');clickSound();resetRun();
          };
          node.append(field);
        }else{
          const value=label('b',String(reference[id]));value.className='socket';
          value.setAttribute('aria-label',inputs[id]+' '+reference[id]);node.append(value);
        }
      }
      ribbon.append(node);
    }
    $('adjust').hidden=edit;document.querySelector('.param-labels').hidden=!edit;
    $('left').disabled=offIndex<=2;$('right').disabled=offIndex>=4;
    $('console').classList.toggle('debugging',!edit);
    put('listing',edit?'Το πρόγραμμά μου':'Βρες το λάθος');
  }
  function moveOff(delta){
    const pos=clamp(offIndex+delta,2,4);
    if(pos===offIndex)return;
    offIndex=pos;clickSound();paintStrip();resetRun();
    note('Δοκίμασε τη νέα σειρά','Πάτησε «Εκτέλεση» και δες πότε σταματούν οι ρόδες.');
    const focus=$(delta<0?'left':'right');(focus.disabled?$('pad'):focus).focus({preventScroll:true});
  }
  $('left').onclick=()=>moveOff(-1);$('right').onclick=()=>moveOff(1);
  function trace(){
    const a=Number(valuesNow().waitA),b=Number(valuesNow().waitB);
    $('trace').style.gridTemplateColumns=(a&&b?'minmax(75px,'+a+'fr) minmax(75px,'+b+'fr)':'1fr 1fr');
    for(let i=0;i<2;i++){
      const el=$(i?'trace-b':'trace-a'),step=program?.intervals[i];
      const time=i?b:a;
      el.dataset.running=step?String(step.running):'';
      el.querySelector('span').textContent=step?(step.running?'Κίνηση':'Στάση'):(i+1)+'η αναμονή';
      el.querySelector('b').textContent=time?time+'″':'?';
      el.style.setProperty('--progress',0);
    }
  }
  function ui(){
    if(!testing())return;
    $('pad').disabled=!ready;
    $('paused').hidden=state!=='paused';
    const run=playing(),s=snapshot?.section;
    put('pad',!ready?'Φόρτωση…':run?'Ⅱ Παύση':state==='paused'?'▶ Συνέχεια':'▶ Εκτέλεση');
    put('phase',!s?'Έτοιμο':s.running?'Κίνηση':'Στάση');
    $('dashboard').dataset.motor=!s?'idle':s.running?'on':'off';
    put('lap','Κύκλος '+((snapshot?.loops||0)+1));
    const reveal=completed&&$('proceed').hidden;
    $('proceed').hidden=!completed;
    put('proceed',done.size===3?'Δες την κάρτα →':tab==='simulate'&&!done.has('debug')?'Βρες το λάθος →':'Επόμενη αποστολή →');
    for(const el of all('.command')){
      const active=!!s&&el.dataset.op===s.id;
      el.classList.toggle('active',active);
      if(active)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
    }
    $('ribbon').dataset.motor=$('dashboard').dataset.motor;
    if(reveal&&!document.querySelector('dialog[open]'))$('proceed').scrollIntoView({block:'nearest',behavior:'instant'});
    if(!s){put('seconds','—');return}
    if(completed){
      note('Σωστά! Ο κύκλος κρατά 5 δευτ.','Μετά από 3″ κίνησης και 2″ στάσης ο κινητήρας ξεκίνησε ξανά.','good');
      return;
    }
    const [first,second]=program.intervals;
    if(snapshot.loops>0){
      if(!first.running)note('Ο κινητήρας σβήνει αμέσως','Η Στάση προηγείται και των δύο αναμονών. Μετακίνησέ τη δεξιά.','bad');
      else if(second.running)note('Οι ρόδες γυρίζουν και στις δύο αναμονές','Μετά τη Στάση ο κύκλος ξαναρχίζει αμέσως. Άφησε χρόνο για στάση.','bad');
      else if(program.power!==reference.power)note('Έλεγξε την ισχύ','Έβαλες ισχύ '+program.power+'. Ο στόχος είναι 8. Η ισχύς αλλάζει την ταχύτητα.','bad');
      else if(first.duration!==3)note('Έλεγξε την πρώτη αναμονή','Ο κινητήρας δουλεύει για '+first.duration+'″. Χρειάζεσαι 3″ κίνησης.','bad');
      else note('Έλεγξε τη δεύτερη αναμονή','Το Scooter μένει ακίνητο για '+second.duration+'″. Χρειάζεσαι 2″ στάσης.','bad');
      return;
    }
    const name=s.id==='waitA'?'1η αναμονή':'2η αναμονή';
    note(name+' · '+s.duration+' δευτ.',s.running?
      (s===first?'Ο κινητήρας δουλεύει με ισχύ '+program.power+'. Οι ρόδες γυρίζουν όσο περιμένει το πρόγραμμα.':'Η εντολή Στάση δεν έχει εκτελεστεί ακόμη. Οι ρόδες συνεχίζουν να γυρίζουν.'):
      (s===first?'Εκτελέστηκε ήδη η Στάση. Ο κινητήρας είναι σβηστός από την αρχή.':'Ο κινητήρας έχει σταματήσει. Η αναμονή τον κρατά σβηστό μέχρι να αρχίσει ο επόμενος κύκλος.'));
  }
  function resetRun(){
    state='idle';clock=0;program=null;snapshot=null;completed=false;lastTime=null;lastPaint=-1;
    trace();ui();paint();
    if(tab==='debug')note('Πότε εκτελείται η Στάση;','Τρέξε το πρόγραμμα και παρατήρησε τις ρόδες στη δεύτερη αναμονή.');
    else if(Object.values(fields).every(Boolean))note('Ώρα για δοκιμή','Πάτησε «Εκτέλεση». Παρατήρησε έναν ολόκληρο κύκλο μέχρι να ξαναρχίσει.');
    else note('Συμπλήρωσε τα τρία πεδία','Στο πράσινο μπλοκ βάλε την ισχύ και στις δύο κλεψύδρες τα δευτερόλεπτα.');
  }
  function pauseGame(){
    if(!playing())return;
    state='paused';lastTime=null;ui();
  }
  function toggle(){
    if(!ready||!testing())return;
    if(playing()){pauseGame();return}
    if(state==='idle'){
      const missing=all('#ribbon select').filter(el=>el.value==='');
      if(missing.length){
        missing.forEach(el=>el.classList.add('invalid'));nope();
        note('Λείπει τιμή','Διάλεξε έναν αριθμό σε κάθε πεδίο που έχει ερωτηματικό.','bad');
        missing[0].focus({preventScroll:true});return;
      }
      program=compile(orderNow(),valuesNow());
      clock=0;snapshot=sample(program,0);trace();
    }
    enableAudio();tone(622,.12,0,.034,788);
    state='running';lastTime=performance.now();lastPaint=-1;ui();meter();paint();kick();
  }
  function meter(){
    const {section,left,t}=snapshot;
    put('seconds',(Math.ceil(left*10)/10).toFixed(1).replace('.',',')+'″');
    for(const [i,s] of program.intervals.entries()){
      const elapsed=clamp((t-s.start)/s.duration,0,1);
      const track=$(i?'trace-b':'trace-a');
      track.classList.toggle('current',s===section);
      track.style.setProperty('--progress',elapsed.toFixed(3));
    }
  }
  function runTo(elapsed){
    const previous=snapshot;clock=elapsed;snapshot=sample(program,clock);
    if(previous.section!==snapshot.section||previous.loops!==snapshot.loops){
      if(!completed&&snapshot.loops>=1&&meetsGoal(program)){
        completed=true;cheer();finish(tab);
      }else if(!completed&&snapshot.loops===1&&!previous.loops)nope();
      else if(!completed)tone(snapshot.section.running?704:408,.13,0,.025);
      ui();
    }
    meter();
  }
  $('pad').onclick=toggle;
  $('restart').onclick=()=>{
    if(tab==='debug'){offIndex=4;paintStrip()}
    else {for(const id of Object.keys(fields))fields[id]='';paintStrip()}
    resetRun();
  };
  $('proceed').onclick=()=>tab==='simulate'&&!done.has('debug')?show('debug'):next();
  $('begin').onclick=()=>show(done.size&&firstMissing()?firstMissing():'simulate');
  document.addEventListener('keydown',e=>{
    if(!testing()||document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.code==='Escape'){pauseGame();return}
    if(e.code!=='Space'||e.target.closest?.('button,a,select,input'))return;
    e.preventDefault();if(!e.repeat)toggle();
  });
  function paint(){
    if(!ready||fallback)return;
    if(testing()){
      // No compensating slide to a marker. A slower motor really covers less
      // ground. Distance is frozen for the entire off interval.
      const moving=snapshot?.section.running||false;
      const distance=motion.matches&&moving?snapshot.distance-snapshot.local*snapshot.section.rate:snapshot?.distance||0;
      scene.draw(distance,clock,moving,motion.matches);
    }else{
      const s=sample(demoProgram,demo);
      scene.draw(s.distance,demo,s.section.running,motion.matches,s.section.running?0:s.local/s.section.duration);
      put('demo-phase',s.section.running?'Κίνηση · 3″':'Στάση · 2″');
    }
  }
  function frame(now){
    activeFrame=0;
    if(document.hidden||document.querySelector('dialog[open]')||(testing()?!playing():(!visible||demoPaused)))return;
    if(now-lastPaint>=24||lastPaint<0){
      const dt=lastTime===null?0:Math.max(0,(now-lastTime)/1000);
      lastPaint=now;lastTime=now;
      if(testing()){
        if(dt>1){pauseGame();return}
        runTo(clock+dt);
      }else demo+=Math.min(.15,dt);
      if(!motion.matches||!testing()||snapshot.local<.05)paint();
    }
    kick();
  }
  function kick(){
    if(activeFrame||document.hidden||document.querySelector('dialog[open]'))return;
    if(testing()?playing():visible&&!demoPaused&&ready&&!fallback)
      activeFrame=requestAnimationFrame(frame);
  }
  let scale=0;
  function fit(){
    if(!ready)return;
    const k=clamp(Math.ceil(Math.max(canvas.clientWidth,canvas.clientHeight*2)*(window.devicePixelRatio||1)/110)*.1,.9,1.9);
    if(k!==scale){scale=k;scene.resize(k)}
    paint();kick();
  }
  function show(id){
    if(!missions.includes(id))return;
    const change=tab!==id;
    if(change)pauseGame();
    tab=id;lastTime=null;
    for(const name of missions)$(name).hidden=name!==id;
    all('#missions button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===id)));
    $('scooter').classList.toggle('playing',testing());
    $('workbench').hidden=!testing();
    $(testing()?'scene':'showcase').prepend(canvas);
    if(testing()&&change){paintStrip();resetRun()}
    fit();kick();
    let top='mission-head';
    if(testing()){
      const bottom=$('console').getBoundingClientRect().bottom;
      if(bottom-$('mission-head').getBoundingClientRect().top+24>innerHeight)top=id;
      if(bottom-$(id).getBoundingClientRect().top+14>innerHeight)top='console';
    }
    $(top).scrollIntoView({block:'start',behavior:'instant'});
  }
  function openDialog(id){

    if(playing())pauseGame();
    if($(id).open)return;
    $(id).showModal();
    if(id==='guide'){$('scroll-code').scrollLeft=0;$('scale').setAttribute('aria-pressed','false');$('scale').textContent='Μεγέθυνση ＋';$('scroll-code').classList.remove('large');$('guide').scrollTop=0;$('scroll-code').scrollTop=0;$('scroll-code').scrollLeft=0}
    if(id==='prize'){
      // Remove remnants from an earlier award before playing a new single burst.
      $('prize-confetti-layer')?.replaceChildren();
      [523,659,784,1046].forEach((hz,i)=>tone(hz,.51,i*.13));
      if(!motion.matches&&Element.prototype.animate){
        for(let i=0;i<32;i++){
          const flake=document.createElement('i');flake.setAttribute('aria-hidden','true');
          flake.style.cssText='position:absolute;top:-1%;left:'+(i*31%100)+'%;width:7px;height:11px;pointer-events:none;background:'+['#c0d3eb','#43e7ff','#ffeeaa','#fff'][i%4];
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
  all('#scooter .close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
  // Resume the scene only after the overlay closes, including Escape and backdrop dismissal.
  all('#scooter dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    if(dialog.id==='prize')$('prize-confetti-layer')?.replaceChildren();
    lastTime=null;kick();
  }));
  $('reward').onclick=()=>openDialog(done.size===3?'prize':'road');
  $('scale').onclick=()=>{
    const large=$('scroll-code').classList.toggle('large');
    $('scale').setAttribute('aria-pressed',String(large));$('scale').textContent=large?'Σμίκρυνση −':'Μεγέθυνση ＋';
  };

  function motionLabel(){
    $('demo-motion').textContent=demoPaused?'▶':'Ⅱ';
    const text=demoPaused?'Αναπαραγωγή κίνησης':'Παύση κίνησης';
    $('demo-motion').title=text;$('demo-motion').setAttribute('aria-label',text);
  }
  $('demo-motion').onclick=()=>{demoPaused=!demoPaused;lastTime=null;motionLabel();kick()};
  motion.addEventListener?.('change',()=>{demoPaused=motion.matches;motionLabel();kick()});
  addEventListener('resize',fit);
  addEventListener('pageshow',()=>{lastTime=null;progress();fit()});
  document.addEventListener('visibilitychange',()=>{lastTime=null;if(document.hidden)pauseGame();else kick()});
  addEventListener('pagehide',pauseGame);
  if('ResizeObserver'in window)new ResizeObserver(fit).observe(canvas);
  if('IntersectionObserver'in window)new IntersectionObserver(items=>{
    visible=items[0].isIntersecting;lastTime=null;
    if(!visible&&playing())pauseGame();else kick()
  }).observe(canvas);
  scene.loaded.then(()=>{ready=true;fit();ui()},()=>{
    $('demo-motion').hidden=true;ready=true;fallback=true;ui();
    canvas.style.background='center / cover no-repeat url("'+src('art/preview.webp')+'")';
  });
  motionLabel();soundUI();setupBuild();progress();
  if(done.size>0&&done.size<3)show(firstMissing());
})();
