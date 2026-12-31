/* Φορτηγό Ανατροπής — Tilt Control, SPIKE Prime */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const all=s=>Array.from(document.querySelectorAll(s));
  const scene=window.TiltScene;
  const id='dump-truck', key='evagelak-edulab-challenge-'+id+'-v1';
  const missions=['build','simulate','debug'];
  const localPreview=document.documentElement.hasAttribute('data-preview');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const text=(node,value)=>{if(node.textContent!==value)node.textContent=value};
  const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
  const warn=()=>{$('volatile').hidden=false};
  function read(k,initial){
    try{const raw=localStorage.getItem(k);return raw===null?initial:JSON.parse(raw)}
    catch(e){warn();return initial}
  }
  function save(k,val){
    try{localStorage.setItem(k,JSON.stringify(val))}
    catch(e){warn()}
  }
  function progress(){
    const a=read(key,[]);
    return missions.filter(name=>Array.isArray(a)&&a.includes(name))
  }
  const done=new Set(progress());
  const badges=window.EduLabBadges;
  function earned(){try{return !!(badges&&badges.unlocked(id))}catch(e){return false}}
  function refresh(){
    progress().forEach(m=>done.add(m));
    if(earned())missions.forEach(m=>done.add(m));
    missions.forEach(name=>{
      const tab=document.querySelector('[data-tab="'+name+'"]');
      const road=document.querySelector('#road [data-go="'+name+'"]');
      const ok=done.has(name);
      tab.classList.toggle('done',ok);road.classList.toggle('done',ok);
      text(road.querySelector('span'),ok?'✓':'');
      text(tab.querySelector('b'),ok?'✓':'0'+(missions.indexOf(name)+1));
      tab.setAttribute('aria-label',tab.querySelector('span').textContent+(ok?', ολοκληρώθηκε':''));
    });
    all('#meter i').forEach((el,i)=>el.classList.toggle('done',i<done.size));
    const won=done.size===3;
    $('reward').classList.toggle('earned',won);
    text($('reward-label'),won?'Ασημένια κάρτα':'Κάρτα LEVEL 2');
    text($('reward-count'),done.size+'/3');
    $('reward').setAttribute('aria-label',won?'Δες την ασημένια κάρτα':'Πρόοδος για την ασημένια κάρτα, '+done.size+' από 3');
    for(const next of all('[id$="-next"]'))text(next,won?'Δες την κάρτα':'Συνέχεια');
  }
  function message(node,content,kind=''){
    node.className='feedback '+kind;
    text(node,content)
  }
  function openDialog(dialog){
    pauseIfMoving();
    if(dialog.open)return;
    if(dialog.showModal)dialog.showModal();
    else dialog.setAttribute('open','');
    dialog.scrollTop=0
  }
  function closeDialog(el){
    if(el.close)el.close();else el.removeAttribute('open')
  }
  function prize(){
    const win=done.size===3;
    $('road').hidden=win;$('won').hidden=!win;
    $('album').hidden=localPreview||!earned();
    text($('prize-title'),win?'Κέρδισες την κάρτα!':'Η ασημένια κάρτα');
    openDialog($('prize'))
  }
  function finish(m){
    progress().forEach(name=>done.add(name));
    const wasWon=earned()||done.size===3;
    done.add(m);
    save(key,missions.filter(name=>done.has(name)));
    refresh();
    if(done.size<3||wasWon)return;
    let saved=false;
    try{saved=!!(badges&&badges.award(id,3,3))}catch(e){saved=false}
    if(!saved)warn();
    // In the deployed lab, badges.js opens the common silver-card reveal.
    // The local copy uses the same card with an offline download.
    if(!saved||localPreview||location.protocol==='file:'){
      prize();
    }else{
      setTimeout(()=>{
        if(!$('edl-collection-reveal')&&!document.querySelector('dialog[open]'))prize()
      },2600)
    }
  }
  function goNext(){
    const remaining=missions.find(m=>!done.has(m));
    if(remaining)go(remaining);else prize()
  }
  refresh();
  window.addEventListener('storage',e=>{if(e.key===key||e.key==='evagelak-edulab-badges-v1')refresh()});
  window.addEventListener('pageshow',refresh);
  all('[data-close]').forEach(button=>button.onclick=()=>closeDialog(button.closest('dialog')));
  all('#truck dialog').forEach(d=>d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(d)
  }));
  function viewGuide(view){
    all('[data-view]').forEach(b=>pressed(b,b.dataset.view===view));
    $('model').hidden=view!=='model';$('program').hidden=view!=='program'
  }
  all('[data-view]').forEach(b=>b.onclick=()=>viewGuide(b.dataset.view));
  all('[data-guide]').forEach(b=>b.onclick=()=>{viewGuide(b.dataset.guide||'model');openDialog($('guide'))});
  $('reward').onclick=prize;
  for(const next of all('[id$="-next"]'))next.onclick=goNext;

  // Three independent "if" branches from the project's Word Blocks.
  const cases=[
    ['Αριστερό πατημένο','left','cw','up','Στην άνοδο ο D γυρίζει όπως οι δείκτες του ρολογιού.'],
    ['Και τα δύο ελεύθερα','both','stop','cross','Με ελεύθερα και τα δύο κουμπιά ο κινητήρας μένει ακίνητος.'],
    ['Δεξί πατημένο','right','ccw','down','Στην κάθοδο ο κινητήρας γυρίζει αντίστροφα από την άνοδο.']
  ];
  const checked=new Set(), modes=all('[data-mode]'), choices=all('[data-cmd]'), slots=all('[data-slot]');
  let mode=0, selected=[[],[],[]];
  const cmdName=c=>choices.find(b=>b.dataset.cmd===c).textContent.trim();
  function showBranch(){
    const [label,cond]=cases[mode],row=selected[mode];
    text($('branch'),label);text($('placed'),checked.size+' / 3');
    $('condition').src='blocks/'+cond+'.svg';$('condition').alt=label;
    $('signal').hidden=mode===1;
    modes.forEach((b,i)=>{
      pressed(b,i===mode);b.classList.toggle('ok',checked.has(i));
      text(b.querySelector('i'),checked.has(i)?'✓':String(i+1));
    });
    choices.forEach(b=>pressed(b,row.includes(b.dataset.cmd)));
    slots.forEach((b,i)=>{
      const name=row[i],hint=i?'Ένδειξη στο Hub':'Κίνηση κινητήρα D';
      b.className=name?'filled':'';b.classList.toggle('right',checked.has(mode));
      b.textContent='';b.setAttribute('aria-label',name?cmdName(name)+' · Αφαίρεση':hint+' · Διάλεξε μπλοκ');
      if(!name){b.textContent=hint;return}
      const img=new Image();img.src='blocks/'+name+'.svg';img.alt=cmdName(name);b.append(img)
    });
    $('check').hidden=checked.size===3;
    $('build-next').hidden=checked.size!==3;
    $('clear').disabled=!selected.some(row=>row.some(Boolean))
  }
  function selectBranch(index){
    mode=index;showBranch();
    message($('build-msg'),checked.has(index)?'Σωστή αντιστοίχιση.':cases[index][4],checked.has(index)?'good':'')
  }
  function choose(i,name){
    checked.delete(mode);
    const row=selected[mode];
    row[i]=row[i]===name?null:name;
    showBranch();
    message($('build-msg'),row[0]&&row[1]?'Πάτησε «Έλεγχος» για να δοκιμάσεις τις εντολές.':!row[0]?'Διάλεξε την μπλε εντολή για τον D.':'Διάλεξε τη φωτεινή ένδειξη του Hub.')
  }
  modes.forEach((b,i)=>b.onclick=()=>selectBranch(i));
  choices.forEach(b=>b.onclick=()=>choose(['stop','cw','ccw'].includes(b.dataset.cmd)?0:1,b.dataset.cmd));
  slots.forEach((b,i)=>b.onclick=()=>{
    if(selected[mode][i])choose(i,null);
    else choices[i].focus()
  });
  $('clear').onclick=()=>{checked.clear();selected=[[],[],[]];selectBranch(0)};
  $('check').onclick=()=>{
    const row=selected[mode], expected=cases[mode];
    const errors=slots.map((b,i)=>row[i]!==expected[i+2]);
    slots.forEach((b,i)=>{b.classList.toggle('wrong',errors[i]);b.classList.toggle('right',!errors[i])});
    if(errors.some(Boolean)){
      const why=errors[0]?expected[4]:['Προς τα πού ανεβαίνει η καρότσα;','Στη στάση το Hub δείχνει ένα Χ.','Προς τα πού κινείται τώρα η καρότσα;'][mode];
      message($('build-msg'),(!row[0]||!row[1]?'Διάλεξε και τα δύο μπλοκ. ':'Δοκίμασε ξανά. ')+why,'hint');return
    }
    checked.add(mode);
    if(checked.size===3){
      showBranch();message($('build-msg'),'Πέτυχες και τις τρεις αντιστοιχίσεις! Ώρα να χειριστείς το φορτηγό.','good');finish('build')
    }else{
      selectBranch(cases.findIndex((_,i)=>!checked.has(i)));
      message($('build-msg'),'Σωστά! '+cases[mode][4],'good');
      if(window.innerWidth<=740)$('build').querySelector('.modes').scrollIntoView({block:'nearest'})
    }
  };
  if(done.has('build'))cases.forEach((a,i)=>{selected[i]=a.slice(2,4);checked.add(i)});
  selectBranch(0);

  $('enlarge').onclick=()=>{
    const b=$('enlarge'),zoomed=b.getAttribute('aria-pressed')==='true';
    pressed(b,!zoomed);b.setAttribute('aria-label',zoomed?'Μεγέθυνση προγράμματος':'Σμίκρυνση προγράμματος');
    $('program').scrollLeft=$('program').scrollTop=0
  };

  // Manual controls. The travel gauge and three targets exist only in the simulation.
  const bands=[[40,60,'Σταμάτησε στη μέση'],[85,100,'Άδειασε την καρότσα'],[0,8,'Επίστρεψε στη βάση']];
  const ledPatterns=['0090000900909090999000900','9000909090009000909090009','0090009990909090090000900'];
  const matrix=Array.from({length:25},()=>{const led=document.createElement('i');$('leds').append(led);return led});
  let active='',leg=0,position=0,direction=0,owner='',frame=0,last=0,travelTime=0;
  let drop=0,unloading=false,ac=null,sound=false,lastBeep=-1;
  const left=$('lift'),right=$('lower'),meter=$('simulate').querySelector('.rail');
  function chirp(){
    if(!sound||!ac)return;
    const source=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime;
    source.type='sine';source.frequency.value=523.251;
    source.connect(gain);gain.connect(ac.destination);gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.052,t+.01);gain.gain.setValueAtTime(.052,t+.18);
    gain.gain.linearRampToValueAtTime(0,t+.2);source.start(t);source.stop(t+.2)
  }
  $('audio').onclick=()=>{
    try{
      if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();
      if(ac.state==='suspended')ac.resume();
      sound=!sound;pressed($('audio'),sound);text($('audio'),sound?'Ήχος ανοιχτός':'Ήχος κλειστός');
      if(sound)chirp()
    }catch(_){sound=false;$('audio').disabled=true;text($('audio'),'Χωρίς ήχο')}
  };
  function showMotor(){
    const status=['Κάθοδος','Στάση','Άνοδος'][1+direction];
    pressed(left,direction===1);pressed(right,direction===-1);
    matrix.forEach((pixel,i)=>pixel.classList.toggle('lit',ledPatterns[1+direction][i]==='9'));
    $('leds').setAttribute('aria-label',status);
    text($('motor'),'D · '+status+(direction?' · 15%':''))
  }
  function inBand(){
    return leg<3&&Math.round(position)>=bands[leg][0]&&Math.round(position)<=bands[leg][1]
  }
  function paint(){
    const percent=Math.round(position)+'%';
    $('needle').style.left=$('travel').style.width=percent;
    $('needle').classList.toggle('on',inBand());
    meter.setAttribute('aria-valuenow',Math.round(position));text($('height'),percent);
    scene.draw($('yard'),position/100,drop,direction,false)
  }
  function showGoal(){
    const [lo,hi,label]=bands[Math.min(2,leg)];
    $('zone').style.left=lo+'%';$('zone').style.width=(hi-lo)+'%';
    text($('objective'),leg===3?'Η παράδοση ολοκληρώθηκε!':unloading?'Το φορτίο πέφτει στον κάδο':label);
    text($('band'),leg===3?'Έτοιμο':lo+'% – '+hi+'%');
    all('.legs span').forEach((el,i)=>{el.classList.toggle('passed',i<leg);el.classList.toggle('now',i===leg)});
    left.disabled=right.disabled=unloading||leg===3;
    $('simulate-next').hidden=leg!==3;
    showMotor();paint()
  }
  function move(dt){
    position=Math.min(100,Math.max(0,position+direction*dt/37));travelTime+=dt
  }
  function animate(now){
    frame=0;if(active!=='simulate'||document.hidden)return;
    const elapsed=Math.max(0,now-last);last=now;
    if(unloading){
      drop=Math.min(1,drop+elapsed/1420);
      if(drop>=1){
        leg=2;unloading=false;showGoal();
        message($('sim-msg'),'Το φορτίο έπεσε στον κάδο. Κράτησε το δεξί κουμπί μέχρι να φτάσεις στη βάση.','good');return
      }
    }else if(direction){
      move(Math.min(elapsed,200));
      if(now-lastBeep>=222){lastBeep=now;chirp()}
    }else return;
    paint();schedule()
  }
  function schedule(){if(!frame&&(direction||unloading)&&active==='simulate'&&!document.hidden)frame=requestAnimationFrame(animate)}
  function cancelFrame(){if(frame)cancelAnimationFrame(frame);frame=0}
  function begin(dir,token){
    if(active!=='simulate'||owner||unloading||leg===3||document.querySelector('#truck dialog[open]'))return false;
    owner=token;direction=dir;travelTime=0;last=performance.now();lastBeep=last;
    chirp();showMotor();schedule();return true
  }
  function release(token,commit=true){
    if(!owner||token!==owner)return;
    cancelFrame();
    if(commit&&travelTime<145)move(145-travelTime);
    owner='';direction=0;showMotor();
    if(!commit){paint();return}
    if(!inBand()){
      const above=Math.round(position)>bands[leg][1];
      message($('sim-msg'),above?'Βρίσκεσαι πάνω από τη ζώνη. Κατέβασε λίγο την καρότσα με το δεξί.':'Δεν έφτασες στη ζώνη. Ανέβασε λίγο την καρότσα με το αριστερό.','hint');
      paint();return
    }
    if(leg===0){
      leg=1;
      message($('sim-msg'),'Πέτυχες τη στάση! Συνέχισε με το αριστερό και άφησέ το ψηλά για να αδειάσεις το φορτίο.','good')
    }else if(leg===1){
      if(reduced){drop=1;leg=2;message($('sim-msg'),'Άδειασες το φορτίο! Τώρα πάτησε το δεξί για επιστροφή.','good')}
      else{unloading=true;drop=0;last=performance.now();message($('sim-msg'),'Η καρότσα έγειρε αρκετά. Παρατήρησε πού πέφτουν τα τουβλάκια.','good');schedule()}
    }else{
      leg=3;
      message($('sim-msg'),'Το φορτίο μπήκε στον κάδο και η καρότσα επέστρεψε στη βάση.','good')
    }
    showGoal();if(leg===3)finish('simulate')
  }
  function pauseIfMoving(){
    release(owner,false);cancelFrame();
    if(unloading){drop=1;unloading=false;leg=2;showGoal();message($('sim-msg'),'Τα τουβλάκια έπεσαν στον κάδο. Επίστρεψε στη βάση με το δεξί κουμπί.')}
  }
  function reset(){
    pauseIfMoving();leg=0;position=0;drop=0;unloading=false;
    message($('sim-msg'),'Ξεκίνα με το αριστερό κουμπί. Αν προσπεράσεις τη ζώνη, γύρισε με το δεξί.');showGoal()
  }
  $('restart').onclick=reset;
  [left,right].forEach((b,i)=>{
    const dir=i===0?1:-1;
    b.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary)return;
      if(begin(dir,'p'+e.pointerId)){
        try{b.setPointerCapture(e.pointerId)}catch(_){}
      }
    });
    b.addEventListener('contextmenu',e=>e.preventDefault());
    b.addEventListener('lostpointercapture',e=>release('p'+e.pointerId,false));
    b.onclick=e=>{if(e.detail===0&&begin(dir,'tap'))release('tap')}
  });
  window.addEventListener('pointerup',e=>release('p'+e.pointerId),true);
  window.addEventListener('pointercancel',e=>release('p'+e.pointerId,false),true);
  window.addEventListener('blur',pauseIfMoving);
  window.addEventListener('pagehide',pauseIfMoving);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseIfMoving()});
  window.addEventListener('keydown',e=>{
    if(active!=='simulate'||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();if(!e.repeat)begin(e.key==='ArrowLeft'?1:-1,e.key)
    }
  });
  window.addEventListener('keyup',e=>release(e.key));

  // Execute just the stop predicate. Other branches are independent if statements.
  let predicate='right';
  const options=all('[data-choice]'),results=all('.tests>div');
  options.forEach(b=>b.onclick=()=>{
    predicate=b.dataset.choice;
    options.forEach(el=>pressed(el,el===b));
    results.forEach(r=>{r.className='';text(r.querySelector('strong'),'—')});
    $('debug-next').hidden=true;
    message($('debug-msg'),'Πάτησε «Δοκιμή συνθήκης». Σταμάτησε ο D μόνο όταν άφησες και τα δύο κουμπιά;')
  });
  $('test').onclick=()=>{
    let valid=true;
    [[true,false],[false,true],[false,false]].forEach(([l,r],i)=>{
      const stop=predicate==='right'?!r:predicate==='left'?!l:!l&&!r;
      const correct=stop===(i===2);
      valid=valid&&correct;
      results[i].className=correct?'pass':'fail';
      text(results[i].querySelector('strong'),(stop?'Ναι':'Όχι')+(correct?' ✓':' ✕'))
    });
    if(valid){
      message($('debug-msg'),'Σωστά! Με το ΚΑΙ, η εντολή στάσης εκτελείται μόνο όταν και τα δύο κουμπιά είναι ελεύθερα.','good');
      $('debug-next').hidden=false;finish('debug')
    }else{
      message($('debug-msg'),predicate==='right'?'Όταν πατάς αριστερά, το δεξί είναι ελεύθερο. Έτσι δίνεις και εντολή στάσης. Τι άλλο πρέπει να ελέγξεις;':'Όταν πατάς δεξιά, το αριστερό είναι ελεύθερο. Η συνθήκη δίνει εντολή στάσης και τότε. Δοκίμασε να ελέγξεις και τα δύο.','hint')
    }
  };
  function go(m,scroll=true){
    if(!missions.includes(m))return;
    pauseIfMoving();
    all('#truck dialog[open]').forEach(closeDialog);
    active=m;missions.forEach(name=>$(name).hidden=name!==m);
    all('[data-tab]').forEach(b=>pressed(b,b.dataset.tab===m));
    if(active==='simulate')showGoal();
    if(scroll)$('mission-head').scrollIntoView({block:'start'})
  }
  all('[data-go],[data-tab]').forEach(b=>b.onclick=()=>go(b.dataset.go||b.dataset.tab));
  scene.draw($('poster'),.62,0,0,true);
  go(missions.find(m=>!done.has(m))||'simulate',false);
})();
