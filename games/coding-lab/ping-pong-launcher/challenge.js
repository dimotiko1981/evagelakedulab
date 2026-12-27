/* Ping Pong Launcher — Target Rally, SPIKE Prime */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const all=s=>Array.from(document.querySelectorAll(s));
  const court=window.TargetCourt;
  const id='ping-pong-launcher', key='evagelak-edulab-challenge-'+id+'-v1';
  const missions=['build','simulate','debug'];
  const localPreview=document.documentElement.hasAttribute('data-preview');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt=n=>n.toFixed(1).replace('.',',');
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
  all('#launcher dialog').forEach(d=>d.addEventListener('click',e=>{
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

  // Mission 1. Only the seven commands below are movable, the start hat is pinned.
  const paths={
    up:'M12 21V3M4 11l8-8 8 8',
    down:'M12 3v18M4 13l8 8 8-8',
    remove:'M6 6l12 12M6 18 18 6'
  };
  function icon(key){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'
  }
  // The actual SPIKE Word Blocks and their arguments are exported from ping pong.llsp3.
  function commandImage(name){
    const img=document.createElement('img');
    img.src='blocks/'+name+'.svg';
    img.className='spike-word';
    img.alt=''; // The associated caption voices the same command in Greek.
    img.draggable=false;
    const art=document.createElement('span');
    art.className='word-art';art.appendChild(img);return art;
  }
  const blocks=[
    ['set-speed-d','Ταχύτητα D στο 100%','Ρύθμισε την ταχύτητα του D χωρίς να τον ξεκινήσεις.'],
    ['motors-bf','Κινητήρες κίνησης B + F','Ποιοι δύο κινητήρες κινούν τη βάση;'],
    ['forward','Μπροστά 2,5 περιστροφές','Η βάση πρέπει πρώτα να φτάσει στη θέση βολής.'],
    ['stop-moving','Σταμάτησε την κίνηση','Σταμάτησε τους τροχούς πριν αρχίσει η αναμονή.'],
    ['wait','Περίμενε 1 δευτερόλεπτο','Πριν από τη βολή χρειάζεται μία μικρή παύση.'],
    ['run-d','D αριστερόστροφα, 1 περιστροφή','Τώρα είναι η σειρά του κινητήρα εκτόξευσης.'],
    ['back','Πίσω 2,5 περιστροφές','Γύρισε τη βάση εκεί που ξεκίνησε.']
  ];
  const order=blocks.map((_,i)=>i);
  const pool=order.slice();
  function shuffle(){
    for(let i=pool.length-1;i>0;i--){
      const k=Math.floor(Math.random()*(i+1));[pool[i],pool[k]]=[pool[k],pool[i]]
    }
    if(pool.every((n,i)=>n===i))pool.reverse()
  }
  let sequence=done.has('build')?order.slice():[],verified=done.has('build');
  let drag=-1;
  function createPool(){
    shuffle();$('pool').textContent='';
    pool.forEach(n=>{
      const b=blocks[n],button=document.createElement('button');
      button.className='block';button.dataset.cmd=n;
      const caption=document.createElement('span');
      caption.className='caption';caption.textContent=b[1];
      button.append(commandImage(b[0]),caption);
      button.onclick=()=>{
        if(sequence.includes(n))return;
        sequence.push(n);edited();
        if(sequence.length===7&&innerWidth<=740)$('slots').scrollIntoView({block:'center'});
      };
      $('pool').appendChild(button)
    })
  }
  function shift(from,to){
    if(to<0||to>=sequence.length||from===to||from<0||from>=sequence.length)return;
    const n=sequence.splice(from,1)[0];sequence.splice(to,0,n);edited()
  }
  function renderSequence(){
    all('#pool button').forEach(b=>{
      const idx=sequence.indexOf(+b.dataset.cmd);
      b.disabled=idx>=0;
    });
    text($('available'),sequence.length?sequence.length+' / 7':'SPIKE Prime');
    text($('placed'),sequence.length+' / 7');
    $('slots').textContent='';
    order.forEach(i=>{
      const k=sequence[i],b=blocks[k];
      const row=document.createElement('li');
      row.className='command'+(b?' filled':'');
      row.innerHTML='<span class="seq">'+(i+1)+'</span><span class="caption">'+(b?b[1]:i===sequence.length?'Επόμενη εντολή':'')+'</span>';
      if(b){
        row.insertBefore(commandImage(b[0]),row.querySelector('.caption'));
        row.dataset.step=String(i);
        row.draggable=true;
        row.ondragstart=e=>{drag=i;e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='move'};
        row.ondragend=()=>{drag=-1;all('.dropover').forEach(el=>el.classList.remove('dropover'))};
        row.ondragover=e=>{if(drag>=0){e.preventDefault();row.classList.add('dropover')}};
        row.ondragleave=()=>row.classList.remove('dropover');
        row.ondrop=e=>{e.preventDefault();row.classList.remove('dropover');shift(drag,i);drag=-1};
        for(const [delta,title,shape] of [[-1,'Πιο πάνω','up'],[1,'Πιο κάτω','down'],[0,'Αφαίρεση','remove']]){
          const ctl=document.createElement('button');ctl.className='mini';
          ctl.innerHTML=icon(shape);ctl.title=title;ctl.setAttribute('aria-label',title+' · '+b[1]);
          ctl.disabled=i+delta<0||i+delta>=sequence.length;
          ctl.onclick=()=>{
            if(delta===0){sequence.splice(i,1);edited()}
            else shift(i,i+delta);
            const el=$('slots').children[i+delta];
            const next=el&&el.querySelector('button:not(:disabled)');
            if(next)next.focus({preventScroll:true})
          };
          row.appendChild(ctl)
        }
      }
      $('slots').appendChild(row)
    });
    $('clear').disabled=!sequence.length;
    $('check').hidden=verified;
    $('build-next').hidden=!verified
  }
  function edited(){
    verified=false;renderSequence();
    message($('build-msg'),sequence.length?'Μετακίνησε τις εντολές με τα βέλη ή αφαίρεσέ τες με το ×.':'Οι B και F κινούν τη βάση. Ο D εκτοξεύει το μπαλάκι.')
  }
  $('clear').onclick=()=>{sequence=[];createPool();edited();if(innerWidth<=740)$('pool').scrollIntoView({block:'center'})};
  $('check').onclick=()=>{
    const error=order.findIndex((k,i)=>sequence[i]!==k);
    if(error!==-1){
      all('#slots .wrong').forEach(el=>el.classList.remove('wrong'));
      $('slots').children[error].classList.add('wrong');
      message($('build-msg'),'Βήμα '+(error+1)+' · '+blocks[error][2],'hint');return
    }
    verified=true;renderSequence();
    message($('build-msg'),'Σωστά! Η βάση σταματά πριν από τη βολή και επιστρέφει μετά.','good');
    finish('build')
  };
  createPool();renderSequence();
  if(verified)message($('build-msg'),'Έβαλες και τις 7 εντολές στη σωστή σειρά.','good');


  // Mission 2. A serve is one finite cycle. The return unwinds the distance
  // travelled in practice, so a miss never changes the next starting point.
  const storedHits=read(key+'-hits',0);
  let hits=Number.isInteger(storedHits)&&storedHits>=0&&storedHits<=3?storedHits:0;
  let active='',paused=false,slow=reduced,last=0,raf=0;
  let phase='ready',age=0,turn=0,hit=false,stoppedAt=0,drive=0,flight=0;
  const limits=[.52,.40,.30];
  let limit=limits[Math.min(hits,2)];
  const action=$('action'),pause=$('pause');
  const simMsg=(t,k)=>message($('sim-msg'),t,k);
  function stage(p){phase=p;age=0}
  function running(){return phase!=='ready'&&phase!=='result'}
  function score(){
    text($('score'),hits+'/3');
    all('#balls i').forEach((el,i)=>el.classList.toggle('on',i<hits));
    $('sim-next').hidden=!(hits===3&&phase==='result');
  }
  function paint(){
    court.play({turn,phase,flight,hit,drive,limit});
    const moving=phase==='move',inZone=moving&&Math.abs(turn-2.5)<=limit;
    $('zone').style.left=((2.5-limit)*25)+'%';
    $('zone').style.width=limit*50+'%';
    $('needle').style.left=(turn*25)+'%';$('travel').style.width=(turn*25)+'%';
    $('needle').classList.toggle('on',inZone);
    const turns=turn.toFixed(1);
    $('gauge').setAttribute('aria-valuenow',turns);
    text($('turns'),fmt(turn));
    text($('phase'),paused?'Παύση':({
      ready:'Περιστροφές B + F',move:inZone?'Τώρα!':'Περιστροφές B + F',
      hold:'Στάση · Αναμονή 1 s',flight:'D · 100% · 1 περιστροφή',impact:hit?'Εύστοχη βολή':'Άστοχη βολή',back:'Επιστροφή B + F',result:'Στην αφετηρία'
    })[phase]);
    action.classList.toggle('stop',moving&&!paused);
    action.classList.toggle('on',inZone&&!paused);
    action.disabled=running()&&!moving&&!paused;
    pause.disabled=!running();
    text(action,paused?'Συνέχεια':({
      ready:'Εκκίνηση',move:'Στοπ',hold:fmt(Math.max(.1,(1000-age)/1000))+' s',
      flight:'Βολή!',impact:hit?'Μέσα!':'Έξω',back:'Επιστροφή',result:hits===3?'Ξανά από 0':hit?'Επόμενη βολή':'Νέα προσπάθεια'
    })[phase]);
    $('pace').disabled=running()&&!paused;
  }
  function startServe(){
    if(hits===3){hits=0;save(key+'-hits',hits)}
    turn=drive=flight=stoppedAt=0;hit=false;paused=false;
    limit=limits[hits];stage('move');score();
    simMsg('Πάτησε Στοπ μόλις ο λευκός δείκτης μπει στο πράσινο.');
    paint();schedule()
  }
  function stop(){
    hit=Math.abs(turn-2.5)<=limit;
    if(hit)turn=2.5;
    stoppedAt=turn;stage('hold');
    simMsg('Οι B και F σταμάτησαν στις '+fmt(turn)+' περιστροφές. Σε 1 δευτερόλεπτο ξεκινά ο D.');
    paint()
  }
  function updateServe(dt){
    age+=dt;
    switch(phase){
      case 'move':
        turn=Math.min(4,age/1000*[.93,1.10,1.24][hits]*(slow ? .53 : 1));
        if(turn>=4)stop();
        break;
      case 'hold':
        if(age>=1000){stage('flight');simMsg('Ο D κάνει μία αριστερόστροφη περιστροφή με ταχύτητα 100%.')}
        break;
      case 'flight':
        drive=Math.min(1,age/470);flight=Math.min(1,age/850);
        if(flight>=1){
          stage('impact');
          if(hit){
            hits=Math.min(3,hits+1);score();
            simMsg('Μέσα! '+hits+' στις 3 εύστοχες βολές.','good')
          }else{
            simMsg(stoppedAt<2.5?'Πολύ νωρίς. Άφησε τη βάση να προχωρήσει λίγο ακόμη.':'Πολύ αργά. Σταμάτησε τη βάση λίγο νωρίτερα.','hint')
          }
        }
        break;
      case 'impact':
        flight=1+age/850;
        if(age>=430)stage('back');
        break;
      case 'back':{
        flight=1+(430+age)/850;
        const t=Math.min(1,age/(600+stoppedAt*190));
        turn=stoppedAt*(1-t*t*(3-2*t));
        if(t===1){
          stage('result');turn=0;drive=0;flight=0;
          limit=limits[Math.min(hits,2)];
          save(key+'-hits',hits);score();
          if(hits===3){
            simMsg('Πέτυχες και τις 3 βολές! Η βάση επέστρεψε στο 0.','good');
            finish('simulate')
          }else if(hit)simMsg('Εύστοχη βολή! Στην επόμενη προσπάθεια η πράσινη ζώνη στενεύει.','good')
        }
        break;
      }
    }
    paint()
  }
  function setPause(value){
    if(!running())return;
    paused=value;
    pause.setAttribute('aria-label',paused?'Συνέχεια':'Παύση');
    pause.title=paused?'Συνέχεια':'Παύση';
    pause.querySelector('path').setAttribute('d',paused?'M6 3l15 9L6 21z':'M6 4h4v16H6zm8 0h4v16h-4z');
    if(paused)cancelFrame();
    paint();if(!paused)schedule()
  }
  function pauseIfMoving(){
    if(active==='simulate'&&running()&&!paused)setPause(true)
  }
  function command(){
    if(active!=='simulate'||document.querySelector('dialog[open]'))return;
    if(paused){setPause(false);return}
    if(!running())startServe();else if(phase==='move')stop()
  }
  action.onclick=command;
  pause.onclick=()=>setPause(!paused);
  pressed($('pace'),slow);
  $('pace').onclick=()=>{slow=!slow;pressed($('pace'),slow);action.focus({preventScroll:true})};
  document.addEventListener('keydown',e=>{
    if(e.code!=='Space'||active!=='simulate'||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
    if(e.target!==action&&e.target.closest('button,a,summary,input,textarea,select'))return;
    e.preventDefault();if(!e.repeat&&!action.disabled)command()
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){pauseIfMoving();cancelFrame()}else schedule()
  });
  if(hits===3&&done.has('simulate')){
    stage('result');hit=true;simMsg('Έχεις κερδίσει και τις 3 βολές. Μπορείς να παίξεις ξανά.','good')
  }else if(hits===3)hits=0;
  score();

  // Mission 3. Quantities are multiples of half a turn, so zero is exact.
  let dir=-1,qty=done.has('debug')?2.5:1.5,position=2.5-qty,testing=false,clock=0;
  const debugControls=all('#dir button, .stepper button, #test');
  const positionText=()=>text($('position'),(position>0?'+':'')+fmt(position));
  function displayDebug(final){
    all('[data-dir]').forEach(b=>pressed(b,+b.dataset.dir===dir));
    text($('quantity'),fmt(qty));
    debugControls.forEach(b=>b.disabled=testing);
    $('minus').disabled=testing||qty<=.5;$('plus').disabled=testing||qty>=4;
    text($('test'),testing?'Σε κίνηση…':'Δοκιμή επιστροφής');
    $('debug-next').hidden=!(final&&position===0);
    if(final)positionText();else text($('position'),'—');
    court.bench(position,final,final&&position===0)
  }
  function adjust(){
    position=2.5;displayDebug(false);
    message($('debug-msg'),'Η βάση είναι στη θέση βολής. Πάτησε «Δοκιμή επιστροφής» για να δεις πού θα σταματήσει.')
  }
  all('[data-dir]').forEach(b=>b.onclick=()=>{dir=+b.dataset.dir;adjust()});
  $('minus').onclick=()=>{qty=Math.max(.5,qty-.5);adjust()};
  $('plus').onclick=()=>{qty=Math.min(4,qty+.5);adjust()};
  $('test').onclick=()=>{
    if(testing)return;
    testing=true;clock=0;position=2.5;displayDebug(false);
    message($('debug-msg'),'Οι B και F κινούν τη βάση προς τα '+(dir<0?'πίσω.':'μπροστά.'));
    schedule()
  };
  function updateDebug(dt){
    clock+=dt;
    const t=Math.min(1,clock/(reduced?150:700+qty*220));
    position=2.5+dir*qty*(t*t*(3-2*t));
    if(t<1){court.bench(position,false,false);return}
    testing=false;
    displayDebug(true);
    if(position===0){
      message($('debug-msg'),'Ακριβώς στη βάση! 2,5 μπροστά και 2,5 πίσω δίνουν τελική θέση 0.','good');
      finish('debug')
    }else{
      const answer=dir>0?'Η βάση απομακρύνθηκε από το 0. Άλλαξε την κατεύθυνση.':position>0?'Η βάση σταμάτησε πριν από το 0. Αύξησε τις περιστροφές.':'Η βάση πέρασε το 0. Μείωσε τις περιστροφές.';
      message($('debug-msg'),'2,5 '+(dir===1?'+':'−')+' '+fmt(qty)+' = '+fmt(position)+'. '+answer,'hint')
    }
  }
  if(done.has('debug'))message($('debug-msg'),'Διόρθωσες την επιστροφή. Η βάση σταματά στο 0.','good');

  function needsFrame(){
    return !document.hidden&&((active==='simulate'&&running()&&!paused)||(active==='debug'&&testing))
  }
  function step(now){
    raf=0;if(!needsFrame())return;
    const dt=Math.max(0,Math.min(100,now-last));last=now;
    if(active==='simulate')updateServe(dt);else updateDebug(dt);
    if(needsFrame())raf=requestAnimationFrame(step)
  }
  function cancelFrame(){if(raf)cancelAnimationFrame(raf);raf=0}
  function schedule(){if(!raf&&needsFrame()){last=performance.now();raf=requestAnimationFrame(step)}}
  function go(m,scroll=true){
    if(!missions.includes(m))return;
    if(m!==active)pauseIfMoving();
    cancelFrame();
    all('#launcher dialog[open]').forEach(closeDialog);
    active=m;
    missions.forEach(name=>{$(name).hidden=name!==m});
    all('[data-tab]').forEach(b=>pressed(b,b.dataset.tab===m));
    if(m==='simulate')paint();
    if(m==='debug')displayDebug(!testing&&$('position').textContent!=='—');
    if(scroll){
      $('mission-head').scrollIntoView({block:'start'});
      if(m==='simulate')action.focus({preventScroll:true})
    }
    schedule()
  }
  all('[data-go],[data-tab]').forEach(b=>b.onclick=()=>go(b.dataset.go||b.dataset.tab));
  court.poster();
  go(missions.find(m=>!done.has(m))||'simulate',false);
})();

