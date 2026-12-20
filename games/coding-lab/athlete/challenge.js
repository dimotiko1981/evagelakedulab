/* Push-Up Counter — EVAGELAK EDU LAB, LEGO SPIKE Prime. No network calls or student data. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = $('athlete'), film = $('film'), still = $('still');
  const tabs = Array.from(root.querySelectorAll('[data-go]'));
  const key = 'evagelak-edulab-challenge-athlete-v1', badge = 'robotic-athlete';
  const stages = ['build','simulate','debug'];
  const preview = document.body.hasAttribute('data-preview');
  const instructions = [
    ['Φτιάξε μία κάμψη','Ο κινητήρας A ξεκινά στις 290° με ταχύτητα 30%. Πάτησε τις 5 εντολές με τη σειρά που πρέπει να εκτελεστούν.'],
    ['Πότε μετράει η κάμψη;','Το βίντεο σταματά 6 φορές. Στείλε το message1 μόνο όταν ο Αθλητής έχει επιστρέψει ψηλά. Ανάμεσα στις παύσεις μετράει το πρόγραμμα.'],
    ['Βρες το λάθος στο K','Ο Αθλητής έκανε 3 κάμψεις, αλλά το Hub έδειξε 6. Διόρθωσε το βήμα του μετρητή και δοκίμασέ το σε 10 κάμψεις.']
  ];
  // Positions in the filmed set. Checkpoints use the corresponding frame for exact,
  // repeatable decisions even when the player drops frames on a slow phone.
  const cues = [
    {t:3.567, k:0, up:false}, {t:4.067, k:0, up:true},
    {t:6.933, k:3, up:false}, {t:11.233, k:7, up:false},
    {t:11.833, k:7, up:true}, {t:14.233, k:9, up:true}
  ];
  const rises = [3.97,5.10,6.19,7.32,8.44,9.56,10.66,11.78,12.87,14.02];
  const frames = cues.map(x => {
    const img = new Image();
    img.src = 'pose-' + x.t.toFixed(3) + '.webp?v=studio2';
    return img;
  });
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
  const glyphs = ['0e1111110e','040c04040e','0e11020c1f','1e010e011e','02060a1f02','1f101e011e','0e101e110e','1f01020408','0e110e110e','0e110f010e','1715151517'];
  const lamps = Array.from({length:25}, () => $('matrix').appendChild(document.createElement('i')));
  let mode = -1, done = 0, phase = 'idle', built = 0, point = 0, delta = 2;
  let raf = 0, timer = 0, guard = 0, token = 0, speed = 1, fallback = false, startedAt = 0;
  let progressSaved = true, badgeSaved = true, lastK = -1, lastCycle = -1;
  function notice() {
    const lines = [];
    if (preview) lines.push('Αυτόνομη έκδοση · Η πρόοδος εδώ είναι ξεχωριστή από το άλμπουμ του site.');
    if (!progressSaved || !badgeSaved) lines.push('Η πρόοδος δεν μπόρεσε να αποθηκευτεί σε αυτή τη συσκευή. Μπορείς να συνεχίσεις εδώ.');
    if (fallback) lines.push('Το βίντεο δεν φορτώθηκε. Η δοκιμή συνεχίζεται με καρέ από την κατασκευή.');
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
  function kDisplay(k) {
    if (lastK===k) return;
    lastK=k;
    $('k').textContent='K = '+k;
    lamps.forEach((lamp,i) => lamp.classList.toggle('on',!!(parseInt(glyphs[k].slice(Math.floor(i/5)*2,Math.floor(i/5)*2+2),16) & (16 >> (i%5)))));
  }
  function pose(i) {
    still.src=frames[i].src;
    still.alt = cues[i].up ? 'Ο Αθλητής έχει επιστρέψει ψηλά, με τους βραχίονες όρθιους.' : 'Ο Αθλητής βρίσκεται χαμηλά, με τους βραχίονες λυγισμένους.';
    still.hidden=false;
  }
  function stop() {
    token++;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    clearTimeout(guard);
    film.pause();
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
    $('next').textContent=mode===0?'02 · Δοκιμή στο βίντεο':'03 · Διόρθωσε τον μετρητή';
    persist(mode+1);
    showResult();
  }

  // Mission 1. Children pick one instruction at a time; the stack is executable top to bottom.
  function beep() {
    try {
      const ac = new AudioContext(), oscillator = ac.createOscillator(), gain = ac.createGain();
      oscillator.frequency.value=1046.5;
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
    pose(1); kDisplay(0);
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
    if (id===0) { pose(0); $('angle').textContent='0°'; }
    if (id===2) { pose(1); $('angle').textContent='290°'; }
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


  // Playback is tied to media time. Pauses, buffering and playback speed never add counts.
  let fallbackTime=0;
  function showSpeed() {
    $('speed').textContent='×'+String(speed).replace('.',',');
    $('speed').setAttribute('aria-label','Ταχύτητα βίντεο επί '+speed+'. Πάτησε για αλλαγή.');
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
  function frameFallback(t) {
    const low=[3.5,4.6,5.7,6.85,7.97,9.07,10.17,11.22,12.33,13.43].some(m=>t>m-.18 && t<m+.22);
    const i=low?2:4;
    if (still.hidden || still.src!==frames[i].src) pose(i);
  }
  function begin(t) {
    stop();
    phase='running';
    playbackControls();
    const epoch=token;
    fallbackTime=t;
    if (!fallback) {
      try {
        film.currentTime=t;
        film.playbackRate=speed;
        guard=setTimeout(() => noMedia(epoch),6000);
        film.play().then(() => {
          if (epoch!==token) return;
          clearTimeout(guard);
          still.hidden=true;
          tick();
        }).catch(() => noMedia(epoch));
        return;
      } catch {
        noMedia(epoch);
        return;
      }
    }
    startedAt=performance.now();
    tick();
  }
  function noMedia(epoch) {
    if (epoch!==token || phase!=='running') return;
    fallback=true;
    notice();
    begin(fallbackTime);
  }
  function clock() {
    return fallback ? fallbackTime + (performance.now()-startedAt)*speed/1000 : film.currentTime;
  }
  function tick() {
    if (phase!=='running') return;
    const t=clock();
    $('timeline').value=t;
    if (fallback) frameFallback(t);
    const cycles=rises.filter(x=>t>=x).length;
    if (mode===1) {
      const current=cues[point];
      kDisplay(Math.min(cycles,current.k));
      if (t>=current.t || (!fallback && film.ended)) return ask();
    } else if (mode===2) {
      const n=Math.min(cycles,delta===1?10:3);
      if (n!==lastCycle) {
        lastCycle=n;
        $('rep').textContent=n+' / 10';
        kDisplay(n*delta);
      }
      if (n===3 && delta!==1) return failDebug();
      if (n===10 && delta===1 && (t>=16.2 || (!fallback && film.ended))) return win();
    }
    raf=requestAnimationFrame(tick);
  }
  function pause() {
    if (phase==='paused') return begin(fallbackTime);
    if (phase!=='running') return;
    if (fallback || !film.seeking) fallbackTime=clock();
    stop();
    phase='paused';
    playbackControls();
  }
  $('pause').onclick=pause;
  $('speed').onclick=() => {
    const current=clock();
    speed=speed===1 ? 2 : speed===2 ? .5 : 1;
    if (fallback && phase==='running') {
      fallbackTime=current;
      startedAt=performance.now();
    }
    film.playbackRate=speed;
    showSpeed();
  };
  document.addEventListener('visibilitychange',() => {
    if (document.hidden && phase==='running') pause();
  });
  film.addEventListener('error',()=>{if (phase==='running') noMedia(token);});
  film.addEventListener('waiting',()=>{
    if (phase!=='running'||fallback) return;
    const epoch=token;
    clearTimeout(guard);
    guard=setTimeout(()=>{if(!film.seeking)fallbackTime=film.currentTime;noMedia(epoch);},7500);
  });
  film.addEventListener('playing',()=>clearTimeout(guard));
  film.addEventListener('pause',()=>{
    if (phase==='running'&&!fallback&&film.paused&&!film.ended&&!film.error) pause();
  });

  // Mission 2. Intervene at the six decision points. Always allow unlimited replays.
  function trial() {
    point=0;
    phase='ready';
    speed=1;
    kDisplay(0);
    pose(1);
    $('play').hidden=false;
    $('choices').hidden=true;
    $('repLabel').textContent='ΣΤΑΣΗ';
    $('signal').textContent='Πότε θα στείλεις το μήνυμα;';
    $('filmState').textContent='Εκκίνηση';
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
    $('filmState').textContent='Κίνηση';
    $('signal').textContent='Παρατήρησε την κίνηση…';
    feedback('Στην επόμενη παύση αποφασίζεις εσύ.');
    const prev=point>0?cues[point-1].t:0;
    const from=replay ? Math.max(0,cues[point].t-1.05) : prev;
    begin(from);
  }
  function ask() {
    stop();
    phase='question';
    const cue=cues[point];
    pose(point);
    kDisplay(cue.k);
    $('timeline').value=cue.t;
    $('hold').disabled=$('send').disabled=false;
    $('filmState').textContent='Παύση';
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
    $('filmState').textContent=point<6?'Επόμενη στάση':'Τέλος';
    $('signal').textContent=send?'Σωστά! Το μήνυμα έφτασε.':'Σωστά! Λείπει η άνοδος.';
    feedback(send?'Το K έγινε '+(cue.k+1)+'.':'Το K μένει στο '+cue.k+'.','good');
    if (point===cues.length) {
      $('choices').hidden=true;
      $('signal').textContent='Ολοκλήρωσες και τις 6 δοκιμές!';
      $('filmState').textContent='Τέλος';
      return pass('Το Hub έφτασε στο 10. Κάθε μήνυμα αντιστοιχεί σε μία πλήρη κάμψη.');
    }
    timer=setTimeout(()=>segment(),900);
  }
  $('play').onclick=()=>segment();
  $('review').onclick=()=>segment(true);
  $('hold').onclick=()=>answer(false);
  $('send').onclick=()=>answer(true);

  // Mission 3. Run a second virtual counter on the real ten-repetition set.
  function debug() {
    phase='edit';
    speed=1;
    delta=2;
    pose(1);
    $('repLabel').textContent='ΚΑΜΨΕΙΣ';
    $('rep').textContent='3 / 10';
    $('filmState').textContent='Λάθος στο K';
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
    $('filmState').textContent='Έτοιμος';
    feedback('Με κάθε message1 το K θα αυξάνεται κατά '+delta+'. Δοκίμασε τον μετρητή σου.');
  }
  function failDebug() {
    stop();
    phase='edit';
    pose(1);
    $('transport').hidden=true;
    $('filmState').textContent='Έλεγχος';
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
    $('filmState').textContent='Δοκιμή';
    feedback('Σύγκρινε τις κάμψεις με το K στη δική σου οθόνη. Οι δύο αριθμοί πρέπει να συμφωνούν.');
    begin(0);
  };
  $('next').onclick=()=>{if (phase==='complete') screen(mode+1);};
  $('start').onclick=()=>screen(done===3?0:done);
  $('restart').onclick=()=>screen(0);
  $('toHome').onclick=()=>screen(-1);
  tabs.forEach((b,i)=>b.onclick=()=>{if (i<=done&&i!==mode) screen(i);});

  const dialog=$('cinema'), reel=$('reel');
  function watch() {
    if (!reel.getAttribute('src')) reel.src=film.src;
    dialog.showModal();
    reel.currentTime=0;
    reel.play().catch(()=>{ /* Native controls remain available. */ });
  }
  $('watch').onclick=watch;
  $('close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
  dialog.addEventListener('close',()=>{
    reel.pause();
    if (location.hash==='#video') {
      try {history.replaceState(null,'',location.pathname+location.search);} catch {}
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
  if (location.hash==='#video') watch();
})();
