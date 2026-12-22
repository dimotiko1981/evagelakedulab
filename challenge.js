/* Push-Up Counter — EVAGELAK EDU LAB, LEGO SPIKE Prime. No network calls or student data. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = $('athlete'), canvas = $('machine'), machine=PushUpLab.create(canvas);
  const {countIn,cycle,descend,wait,up,ease,lit,sample}=PushUpLab;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const tabs = Array.from(root.querySelectorAll('[data-go]'));
  const key = 'evagelak-edulab-challenge-athlete-v1', badge = 'robotic-athlete';
  const stages = ['build','simulate','debug'];
  const preview = document.body.hasAttribute('data-preview');
  const instructions = [
    ['Φτιάξε μία κάμψη','Ο κινητήρας A ξεκινά στις 290° με ταχύτητα 30%. Πάτησε τις 5 εντολές με τη σειρά που πρέπει να εκτελεστούν.'],
    ['Πότε μετράει η κάμψη;','Θα δεις 6 στάσεις. Στείλε το message1 μόνο όταν ο Αθλητής έχει επιστρέψει ψηλά. Ανάμεσα στις παύσεις μετράει το πρόγραμμα.'],
    ['Βρες το λάθος στο K','Ο Αθλητής έκανε 3 κάμψεις, αλλά το Hub έδειξε 6. Διόρθωσε το βήμα του μετρητή και δοκίμασέ το σε 10 κάμψεις.']
  ];
  // Questions refer to completed cycles and motor endpoints.
  const cues = [[0,false],[0,true],[3,false],[7,false],[7,true],[9,true]].map(([k,high])=>
    ({k,up:high,t:countIn+k*cycle+descend+(high?wait+up+.1:wait/2)}));
  const commands = [
    ['motor','Πήγαινε τον <em>A</em> στις <em>0°</em>'],
    ['wait','Περίμενε <em>0,1</em> δευτερόλεπτα'],
    ['motor','Πήγαινε τον <em>A</em> στις <em>290°</em>'],
    ['sound','Παίξε τον ήχο <em>beep</em>'],
    ['event','Στείλε <em>message1</em>']
  ];
  const guide = [
    'Ξεκίνα με την κάθοδο. Οι ροζ μοχλοί κινούν τους γαλάζιους βραχίονες.',
    'Ο Αθλητής έφτασε χαμηλά. Κράτησέ τον για λίγο σε αυτή τη θέση.',
    'Η σύντομη αναμονή τελείωσε. Γύρισε τον κινητήρα στην αρχική θέση.',
    'Ο Αθλητής ανέβηκε. Δώσε το ηχητικό σήμα πριν ενημερώσεις τον μετρητή.',
    'Ακούστηκε το beep. Ποια εντολή θα ξεκινήσει τη δεύτερη ροή;'
  ];
  const hints = [
    'Στις 290° είναι ήδη ψηλά. Για να κατέβει, ο A πρέπει να πάει στις 0°.',
    'Πριν από την άνοδο, το πρόγραμμα κάνει παύση 0,1 δευτερολέπτου.',
    'Η μισή κάμψη δεν μετράει. Επίστρεψε στις 290°.',
    'Η κίνηση ολοκληρώθηκε. Στο πρόγραμμα του Αθλητή πρώτα ακούγεται ένα beep.',
    'Το Hub περιμένει το μήνυμα που ξεκινά τη δεύτερη ροή.'
  ];
  const lamps = Array.from({length:25}, () => $('matrix').appendChild(document.createElement('i')));
  let mode = -1, done = 0, phase = 'idle', built = 0, point = 0, delta = 2;
  let raf=0,timer=0,speed=1,cursor=0,previous=0;
  let height=1,mark=0,lastPaint='',lastStage='',lastTone=-1;
  $('timeline').max=countIn+10*cycle;
  let progressSaved = true, badgeSaved = true, lastK = -1, lastCycle = -1;
  function notice() {
    const lines = [];
    if (preview) lines.push('Αυτόνομη έκδοση · Η πρόοδος εδώ είναι ξεχωριστή από το άλμπουμ του site.');
    if (!progressSaved || !badgeSaved) lines.push('Η πρόοδος δεν μπόρεσε να αποθηκευτεί σε αυτή τη συσκευή. Μπορείς να συνεχίσεις εδώ.');
    $('notice').textContent = lines.join(' ');
    $('notice').hidden = !lines.length;
  }
  function restore() {
    try {
      const prev = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(prev)) {
        let n = 0;
        while (n < 3 && prev.includes(stages[n])) n++;
        done = Math.max(done, n);
      }
    } catch { progressSaved = false; }
    if (window.EduLabBadges?.unlocked(badge)) done = 3;
  }
  function persist(n) {
    restore();
    done = Math.max(done,n);
    try {
      localStorage.setItem(key,JSON.stringify(stages.slice(0,done)));
      progressSaved = true;
    } catch { progressSaved = false; }
    if (done===3 && !preview) {
      badgeSaved = !!window.EduLabBadges?.award(badge,3,3);
      $('album').hidden=!badgeSaved;
      $('download').className='ath-button '+(badgeSaved?'outline':'yellow');
    }
    nav();
    notice();
  }
  function nav() {
    $('score').textContent = done + '/3';
    $('start').textContent = ['Ξεκίνα','Συνέχισε','Συνέχισε','Παίξε ξανά'][done];
    $('rewardLine').textContent = done===3 ? 'Κέρδισες την μπρονζέ κάρτα του Αθλητή' : 'Κέρδισε την μπρονζέ κάρτα του Αθλητή';
    tabs.forEach((b,i) => {
      b.disabled = i>done;
      b.classList.toggle('passed',i<done);
      b.classList.toggle('ready',i===done);
      if (i===mode) b.setAttribute('aria-current','step'); else b.removeAttribute('aria-current');
      b.querySelector('b').textContent = i<done ? '✓' : '0'+(i+1);
      b.setAttribute('aria-label','Αποστολή '+(i+1)+' · '+b.querySelector('span').firstChild.textContent+(i<done?' · ολοκληρώθηκε':i>done?' · κλειδωμένη':''));
      document.querySelectorAll('.meter i')[i].classList.toggle('done',i<done);
    });
  }
  function feedback(text='',cls='') {
    $('feedback').className=cls;
    $('feedback').textContent=text;
  }
  function scrollHere(id) {
    $(id).focus({preventScroll:true});
    const y = root.getBoundingClientRect().top + scrollY;
    window.scrollTo(0,mode===-1?0:Math.max(0,y-3));
  }
  function showResult() {
    const el = $('next').hidden ? $('feedback') : $('next');
    if (el.getBoundingClientRect().bottom > innerHeight - 8) el.scrollIntoView({block:'end'});
  }
  function render(q,k=mark){
    height=q;mark=k;
    const pose=q.toFixed(5)+'@'+k;
    if(lastPaint===pose)return;
    lastPaint=pose;
    machine(q,k);
    lamps.forEach((lamp,i)=>lamp.classList.toggle('on',lit(k,i)));
    canvas.setAttribute('aria-label','Ο Αθλητής '+(q===1?'ψηλά':q===0?'χαμηλά':'σε κίνηση')+' · κινητήρας A στις '+canvas.dataset.motor+'°');
  }
  function kDisplay(k,display=k){
    if(lastK!==k){lastK=k;$('k').textContent='K = '+k}
    render(height,display);
  }
  function stop(){
    cancelAnimationFrame(raf);
    clearTimeout(timer);
  }
  function screen(i) {
    stop();
    mode=i;
    phase='idle';
    root.classList.toggle('playing',i!==-1);
    root.dataset.mode=stages[i]||'';
    $('home').hidden=$('rewardStrip').hidden=i!==-1;
    $('toHome').hidden=i===-1;
    $('winner').hidden=i!==3;
    $('lab').hidden=i<0||i>2;
    stages.forEach((id,j) => $(id).hidden=i!==j);
    $('next').hidden=true;
    $('transport').hidden=true;
    $('poseInfo').hidden=i!==0;
    $('repInfo').hidden=i===0;
    $('timeline').value=0;
    feedback();
    nav();
    notice();
    if (i===3) return scrollHere('prize');
    if (i<0) return scrollHere('title');
    $('mission').textContent=instructions[i][0];
    $('brief').textContent=instructions[i][1];
    if (i===0) build();
    if (i===1) trial();
    if (i===2) debug();
    scrollHere('mission');
  }
  function pass(message) {
    stop();
    phase='complete';
    $('transport').hidden=true;
    feedback(message,'good');
    $('next').hidden=false;
    $('next').textContent=mode===0?'02 · Έλεγξε την κίνηση':'03 · Διόρθωσε τον μετρητή';
    persist(mode+1);
    showResult();
  }

  // Mission 1. Children pick one instruction at a time; the stack is executable top to bottom.
  function beep(freq=1046.5) {
    try {
      const ac = new AudioContext(), oscillator = ac.createOscillator(), gain = ac.createGain();
      oscillator.frequency.value=freq;
      gain.gain.setValueAtTime(.035, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, ac.currentTime+.2);
      oscillator.connect(gain); gain.connect(ac.destination);
      oscillator.onended = () => ac.close().catch(()=>{});
      oscillator.start(); oscillator.stop(ac.currentTime+.2);
    } catch {}
  }
  function build() {
    built=0;
    phase='select';
    $('blocks').replaceChildren();
    $('order').textContent='0 / 5';
    $('next').hidden=true;
    $('angle').textContent='290°';
    $('move').textContent='Αρχική θέση';
    stop();render(1,0);kDisplay(0);
    feedback(guide[0]);
    const pool=[3,2,4,0,1];
    for (const id of pool) {
      const button=document.createElement('button');
      button.type='button';
      button.className='code '+commands[id][0];
      button.dataset.command=String(id);
      button.innerHTML=commands[id][1];
      button.onclick=() => place(button,id);
      $('blocks').appendChild(button);
    }
  }
  function place(button,id) {
    if (phase!=='select'||button.disabled) return;
    $('blocks').querySelector('.wrong')?.classList.remove('wrong');
    if (id!==built) {
      button.classList.add('wrong');
      feedback(hints[built],'retry');
      showResult();
      return;
    }
    const keyboard=button.matches(':focus-visible');
    const blocks=$('blocks');
    button.disabled=true;
    button.classList.add('placed');
    const n=document.createElement('b');
    n.textContent=String(id+1);
    button.prepend(n);
    blocks.insertBefore(button,blocks.children[built]);
    built++;
    $('order').textContent=built+' / 5';
    if(id===0||id===1||id===2){
      const start=performance.now(),from=height,to=id===0||id===1?0:1;
      const duration=id===1?100:reduced.matches?0:490;
      phase='moving';
      const open=Array.from(blocks.querySelectorAll('button:enabled'));
      open.forEach(el=>el.disabled=true);
      $('move').textContent=['Κάθοδος','Παύση 0,1 s','Άνοδος'][id];
      function turn(now){
        const t=duration?Math.max(0,Math.min(1,(now-start)/duration)):1;
        render(from+(to-from)*ease(t));
        $('angle').textContent=canvas.dataset.motor+'°';
        if(t<1){raf=requestAnimationFrame(turn);return}
        phase='select';
        open.forEach(el=>el.disabled=false);
        $('move').textContent=['Χαμηλά','Παύση 0,1 s','Ψηλά'][id];
        feedback(guide[built]);
        if(keyboard)open[0]?.focus({preventScroll:true});
      }
      raf=requestAnimationFrame(turn);return;
    }
    if (id===3) beep();
    $('move').textContent=['Χαμηλά','Παύση 0,1 s','Ψηλά','Ήχος beep','Μήνυμα 1'][id];
    if (built===5) {
      kDisplay(1);
      pass('Μία ολόκληρη κάμψη! Το message1 ξεκίνησε τη δεύτερη ροή και το K έγινε 1.');
      if (keyboard) $('next').focus({preventScroll:true});
    } else {
      feedback(guide[built]);
      if (keyboard) blocks.querySelector(':enabled')?.focus({preventScroll:true});
    }
  }
  $('reset').onclick=build;


  // Both of the running missions execute the same sequence of motor states.
  function showSpeed() {
    $('speed').textContent='×'+String(speed).replace('.',',');
    $('speed').setAttribute('aria-label','Ταχύτητα προσομοίωσης επί '+speed+'. Πάτησε για αλλαγή.');
  }
  function playbackControls() {
    const running=phase==='running';
    $('pause').disabled=!running && phase!=='paused';
    $('pause').textContent=phase==='paused'?'Συνέχεια':'Παύση';
    $('review').hidden=mode!==1;
    $('review').disabled=phase!=='question' && phase!=='paused';
    $('transport').hidden=false;
    showSpeed();
  }
  function begin(t){
    stop();
    phase='running';
    cursor=t;
    previous=performance.now();
    lastStage='';
    lastTone=-1;
    playbackControls();
    tick(previous);
  }
  function tick(now){
    if(phase!=='running')return;
    const end=mode===1?cues[point].t:countIn+cycle*(delta===1?10:3);
    cursor=Math.min(end,cursor+Math.min(.1,Math.max(0,now-previous)/1000)*speed);
    previous=now;
    const state=sample(cursor);
    const n=state.n;
    $('timeline').value=cursor;
    if(state.stage!==lastStage||state.mark!==undefined){
      $('rigState').textContent=state.stage==='start'?(state.mark===11?'Εκκίνηση':'Αντίστροφη μέτρηση'):({low:'Παύση 0,1 s',down:'Κάθοδος',rise:'Άνοδος',high:'Ψηλά'})[state.stage];
      lastStage=state.stage;
    }
    const tone=state.mark!==undefined?-100+state.mark:state.stage==='high'&&n<10?n:null;
    if(tone!==null&&tone!==lastTone){
      lastTone=tone;
      beep(state.stage==='start'?(state.mark===11?831:659):1046.5);
    }
    const k=mode===1?Math.min(n,cues[point].k):n*delta;
    const q=reduced.matches?(state.q<.5?0:1):state.q;
    height=q;kDisplay(k,state.mark??k);
    if(mode===2&&n!==lastCycle){
      lastCycle=n;
      $('rep').textContent=n+' / 10';
    }
    if(cursor>=end){
      if(mode===1)return ask();
      if(delta!==1)return failDebug();
      stop();
      phase='finishing';playbackControls();$('rigState').textContent='Ολοκλήρωση';
      timer=setTimeout(win,600);return;
    }
    raf=requestAnimationFrame(tick);
  }
  function pause(){
    if(phase==='paused')return begin(cursor);
    if(phase!=='running')return;
    stop();phase='paused';playbackControls();
  }
  $('pause').onclick=pause;
  $('speed').onclick=()=>{
    speed=speed===1?2:speed===2?.5:1;
    showSpeed();
  };
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&phase==='running')pause();
  });

  // Mission 2. Intervene at the six decision points. Always allow unlimited replays.
  function trial() {
    point=0;
    phase='ready';
    speed=1;
    kDisplay(0);
    render(1);
    $('play').hidden=false;
    $('choices').hidden=true;
    $('repLabel').textContent='ΣΤΑΣΗ';
    $('signal').textContent='Πότε θα στείλεις το μήνυμα;';
    $('rigState').textContent='Εκκίνηση';
    checks();
    feedback('Κοίτα τους γαλάζιους βραχίονες. Στην κάθοδο λυγίζουν, στην άνοδο σηκώνουν τον Αθλητή.');
  }
  function checks() {
    $('check').textContent=point+' / 6';
    $('rep').textContent=Math.min(point+1,cues.length)+' / 6';
    root.querySelectorAll('.checkpoints i').forEach((el,i) => el.classList.toggle('done',i<point));
  }
  function segment(replay=false) {
    if (point>=cues.length) return;
    $('choices').hidden=false;
    $('hold').disabled=$('send').disabled=true;
    $('play').hidden=true;
    $('rigState').textContent='Κίνηση';
    $('signal').textContent='Παρατήρησε την κίνηση…';
    feedback('Στην επόμενη παύση αποφασίζεις εσύ.');
    const prev=point>0?cues[point-1].t:0;
    const startOfCycle=countIn+cues[point].k*cycle;
    const from=replay ? startOfCycle : (point&&cues[point-1].up?countIn+(cues[point-1].k+1)*cycle:prev);
    begin(from);
  }
  function ask() {
    stop();
    phase='question';
    const cue=cues[point];
    render(cue.up?1:0,cue.k);
    kDisplay(cue.k);
    $('timeline').value=cue.t;
    $('hold').disabled=$('send').disabled=false;
    $('rigState').textContent='Παύση';
    $('signal').textContent='Τελείωσε η κάμψη;';
    feedback('Αν έχει γυρίσει ψηλά, στείλε το μήνυμα. Αν είναι ακόμα χαμηλά, περίμενε.');
    playbackControls();
    $('signal').setAttribute('aria-live','polite');
  }
  function answer(send) {
    if (phase!=='question') return;
    const cue=cues[point];
    if (send!==cue.up) {
      feedback(send?'Κοίτα πόσο κοντά είναι το πρόσωπο στην κίτρινη βάση. Λείπει η άνοδος. Τι θα κάνεις;':'Οι βραχίονες σηκώθηκαν και η κάμψη τελείωσε. Πώς θα το μάθει ο μετρητής;','retry');
      showResult();
      return;
    }
    phase='between';
    $('hold').disabled=$('send').disabled=$('review').disabled=true;
    kDisplay(cue.k+(send?1:0));
    point++;
    checks();
    $('rigState').textContent=point<6?'Επόμενη στάση':'Τέλος';
    $('signal').textContent=send?'Σωστά! Το μήνυμα έφτασε.':'Σωστά! Λείπει η άνοδος.';
    feedback(send?'Το K έγινε '+(cue.k+1)+'.':'Το K μένει στο '+cue.k+'.','good');
    if (point===cues.length) {
      $('choices').hidden=true;
      $('signal').textContent='Ολοκλήρωσες και τις 6 δοκιμές!';
      $('rigState').textContent='Τέλος';
      return pass('Το Hub έφτασε στο 10. Κάθε μήνυμα αντιστοιχεί σε μία πλήρη κάμψη.');
    }
    timer=setTimeout(()=>segment(),900);
  }
  $('play').onclick=()=>segment();
  $('review').onclick=()=>segment(true);
  $('hold').onclick=()=>answer(false);
  $('send').onclick=()=>answer(true);

  // Mission 3. Each message advances K by the value chosen by the pupil.
  function debug() {
    phase='edit';
    speed=1;
    delta=2;
    render(1);
    $('repLabel').textContent='ΚΑΜΨΕΙΣ';
    $('rep').textContent='3 / 10';
    $('rigState').textContent='Λάθος στο K';
    kDisplay(6);
    updateDelta();
    feedback('Ο μετρητής ξεκινά από το 0. Με τα κουμπιά − και + άλλαξε πόσο προσθέτει σε κάθε μήνυμα.');
  }
  function updateDelta() {
    $('step').textContent=delta;
    $('minus').disabled=phase!=='edit'||delta===0;
    $('plus').disabled=phase!=='edit'||delta===3;
    $('run').disabled=phase!=='edit';
    $('run').textContent=phase==='edit'?'Δοκιμή 10 κάμψεων':'Η δοκιμή εκτελείται…';
  }
  function change(by) {
    if (phase!=='edit') return;
    delta=Math.max(0,Math.min(3,delta+by));
    updateDelta();
    kDisplay(0);
    $('rep').textContent='0 / 10';
    $('rigState').textContent='Έτοιμος';
    feedback('Με κάθε message1 το K θα αυξάνεται κατά '+delta+'. Δοκίμασε τον μετρητή σου.');
  }
  function failDebug() {
    stop();
    phase='edit';
    render(1);
    $('transport').hidden=true;
    $('rigState').textContent='Έλεγχος';
    updateDelta();
    const reason=delta===0?'Με βήμα 0 ο μετρητής δεν αλλάζει.':('Με βήμα '+delta+' οι 3 κάμψεις έγιναν '+3*delta+' στο Hub.');
    feedback(reason+' Άλλαξε το βήμα, ώστε το πρώτο μήνυμα να κάνει το 0 να γίνει 1.','retry');
    showResult();
  }
  function win() {
    stop();
    persist(3);
    screen(3);
  }
  $('minus').onclick=()=>change(-1);
  $('plus').onclick=()=>change(1);
  $('run').onclick=()=>{
    if (phase!=='edit') return;
    phase='running';
    lastCycle=-1;
    updateDelta();
    kDisplay(0);
    $('rep').textContent='0 / 10';
    $('rigState').textContent='Δοκιμή';
    feedback('Σύγκρινε τις κάμψεις με το K στη δική σου οθόνη. Οι δύο αριθμοί πρέπει να συμφωνούν.');
    begin(0);
  };
  $('next').onclick=()=>{if (phase==='complete') screen(mode+1);};
  $('start').onclick=()=>screen(done===3?0:done);
  $('restart').onclick=()=>screen(0);
  $('toHome').onclick=()=>screen(-1);
  tabs.forEach((b,i)=>b.onclick=()=>{if (i<=done&&i!==mode) screen(i);});

  const dialog=$('cinema');
  function watch() {
    PushUpLab.explore($('explore'));
    dialog.showModal();
  }
  $('watch').onclick=watch;
  $('close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{
    $('explore').replaceChildren();
    if(location.hash==='#video'||location.hash==='#motion'){
      try{history.replaceState(null,'',location.pathname+location.search)}catch{}
    }
  });
  if (preview) {
    $('album').hidden=true;
    $('download').className='ath-button yellow';
    document.querySelector('.ws-back').addEventListener('click',e=>{
      if (mode!==-1) {e.preventDefault();screen(-1);}
    });
  }
  function refresh() {restore();nav();notice();}
  window.addEventListener('pageshow',refresh);
  window.addEventListener('storage',refresh);
  refresh();
  if(['#video','#motion'].includes(location.hash)) watch();
})();
