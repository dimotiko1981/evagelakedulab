(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const embedded = window.PUNCH_ASSETS || {};
  const src = file => embedded[file] || file;
  const badge = 'boxer', key = 'evagelak-edulab-challenge-wedo-boxer-v1';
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
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=$('lab'),scene=window.PunchScene(canvas,src);
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  let ready=false,visible=true,activeFrame=0,lastTime=null,tab='build',demo=4.03,demoPaused=motion.matches;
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
  function bell(end=false){
    for(const d of end?[0,.2]:[0]){
      [[748,1.42,.067],[1076,.96,.058],[1725,.88,.031],[2260,1.23,.019],[3221,.59,.017],[5052,.15,.008]].forEach(([f,l,a])=>tone(f,l,d,a,f*.999));
      tone(405,.088,d,.055,143,'triangle');
    }
  }
  function thud(){tone(167,.19,0,.165,44);tone(300,.09,0,.041,76,'triangle');tone(1023,.045,0,.018,271,'triangle')}
  function soundUI(){
    $('sound').setAttribute('aria-pressed',String(sound));$('sound').title=sound?'Απενεργοποίηση ήχου':'Ενεργοποίηση ήχου';
  }
  $('sound').onclick=()=>{
    sound=!sound;save(key+'-sound',sound);soundUI();
    if(sound){enableAudio();audio?.resume().catch(()=>{});tone(740,.19)}else audio?.suspend().catch(()=>{});
  };

  // The actual WeDo program wraps both motor instructions in the same loop.
  const pieces=['start','repeat','power','cw'],titles={start:'Έναρξη',repeat:'Επανάληψη',power:'Ισχύς',cw:'Δεξιόστροφα'};
  function piece(id,value=8){
    const block=label('span','');block.className='piece '+id;
    const icon=label('span','');icon.className='symbol';
    const img=new Image();img.src=src('blocks/'+id+'.webp');img.alt='';img.draggable=false;icon.append(img);
    if(id==='power')icon.append(label('b',String(value)));
    block.append(icon,label('span',titles[id]+(id==='power'?' '+value:'')));
    return block;
  }
  const slots=all('[data-slot]');
  let sequence=[],fixed=false;
  function refreshBuild(){
    const number=sequence.filter(Boolean).length,idx=sequence.indexOf(null);
    slots.forEach((s,i)=>{
      const item=sequence[i];
      s.className='slot-btn'+(item?' filled':'')+(idx===i?' current':'');
      s.replaceChildren(item?piece(item):label('span',String(i+1)));
      s.setAttribute('aria-label','Θέση '+(i+1)+(item?', '+titles[item]+(item==='power'?' 8':'')+', αφαίρεση':', κενή'));
      s.disabled=!item;
    });
    all('#pool button').forEach(b=>b.disabled=sequence.includes(b.dataset.piece));
    $('amount').textContent=number+'/4';$('clear').disabled=number===0;$('check').disabled=number!==4;
    $('check').hidden=false;$('try').hidden=true;
    message('build',number===0?'Ξεκίνα με το μπλοκ που έχει το πράσινο τρίγωνο.':
       number===4?'Έβαλες και τα τέσσερα μπλοκ. Πάτησε «Έλεγχος».':'Για να αφαιρέσεις ένα μπλοκ, πάτησέ το στο πρόγραμμά σου.');
  }
  function insert(id,i=sequence.indexOf(null)){
    if(!pieces.includes(id)||i<0||sequence.includes(id)||sequence[i])return;
    sequence[i]=id;refreshBuild();
  }
  function setupBuild(){
    sequence=[null,null,null,null];$('pool').replaceChildren();
    for(const id of shuffle(pieces)){
      const b=button('block-choice',()=>insert(id));b.dataset.piece=id;b.append(piece(id));
      b.draggable=true;b.ondragstart=e=>{if(b.disabled)return e.preventDefault();e.dataTransfer.setData('text/plain',id)};
      $('pool').append(b);
    }
    refreshBuild();
  }
  slots.forEach((s,i)=>{
    s.onclick=()=>{sequence[i]=null;refreshBuild()};
    s.ondragover=e=>{if(!sequence[i])e.preventDefault()};
    s.ondrop=e=>{e.preventDefault();insert(e.dataTransfer.getData('text/plain'),i)};
  });
  $('check').onclick=()=>{
    const error=pieces.findIndex((id,i)=>sequence[i]!==id);
    if(error!==-1){
      slots[error].classList.add('bad');
      message('build',['Πρώτα χρειαζόμαστε την Έναρξη. Βγάλε το πρώτο μπλοκ και ξαναδοκίμασε.','Βάλε την επανάληψη αμέσως μετά την Έναρξη.','Μέσα στην επανάληψη βάλε πρώτα την ισχύ 8.','Τελευταία μπαίνει η δεξιόστροφη περιστροφή.'][error],'bad');
      return;
    }
    for(const s of slots){s.classList.add('good');s.disabled=true}
    $('check').hidden=true;$('try').hidden=false;
    message('build','Σωστά! Με ισχύ 8 και σταθερή φορά, ο Boxer κινεί τα δύο γάντια εναλλάξ.','good');
    finish('build');
  };
  $('clear').onclick=setupBuild;$('try').onclick=next;
  function setupDebug(){
    fixed=false;$('intro-fix').hidden=false;$('fix-panel').hidden=true;$('next').hidden=true;
    $('review').replaceChildren();$('options').replaceChildren();
    message('debug','Κοίταξε προσεκτικά τα πράσινα μπλοκ.');
    const hints={start:'Η Έναρξη ξεκινά το πρόγραμμα. Ψάξε το μπλοκ με τον αριθμό.',repeat:'Η επανάληψη κρατά το πρόγραμμα σε λειτουργία. Ποιο μπλοκ ρυθμίζει την ισχύ;',cw:'Η φορά είναι ήδη σωστή. Ποια εντολή δίνει ισχύ στον κινητήρα;'};
    for(const id of pieces){
      const b=button('bug-row',()=>{
        if(fixed)return;
        all('#review button').forEach(el=>el.classList.remove('bad','selected'));
        if(id!=='power'){
          b.classList.add('bad');message('debug',hints[id],'bad');$('intro-fix').hidden=false;$('fix-panel').hidden=true;return;
        }
        b.classList.add('selected');$('intro-fix').hidden=true;$('fix-panel').hidden=false;
        message('debug','Βρήκες το μπλοκ της ισχύος. Άλλαξε το 2 για να ξαναβρεί ο Boxer τον ρυθμό του.');
      });b.dataset.row=id;b.append(piece(id,2));$('review').append(b);
    }
    for(const n of shuffle([4,8,10])){
      const b=button('fix-btn',()=>{
        if(fixed)return;
        if(n!==8){b.classList.add('bad');message('debug',n===4?'Η ισχύς 4 είναι ακόμα χαμηλή. Δοκίμασε μεγαλύτερο αριθμό.':'Η ισχύς 10 είναι πολύ υψηλή για αυτό το πρόγραμμα. Δοκίμασε μικρότερη τιμή.','bad');return}
        fixed=true;b.classList.add('good');
        for(const el of all('#debug .bug-row,#options button'))el.disabled=true;
        const row=document.querySelector('[data-row=power]');row.replaceChildren(piece('power'));row.classList.remove('selected');row.classList.add('good');
        message('debug','Μπράβο! Άλλαξες την ισχύ από 2 σε 8. Ο κινητήρας συνεχίζει να γυρίζει δεξιόστροφα.','good');
        $('next').hidden=false;finish('debug');$('next').textContent=done.size===3?'Δες την κάρτα →':'Συνέχεια →';
      });b.dataset.power=n;b.append(piece('power',n));$('options').append(b);
    }
  }
  $('again').onclick=setupDebug;$('next').onclick=next;

  // Timing uses the same phase for contact, input, sound and the moving dot.
  // Signed fractional beats centre on each impact. A beat accepts one attempt.
  const roundLength=10,target=6,early=.22,late=.32,endBeat=roundLength-1+.53;
  let speed=motion.matches?'slow':'normal',state='idle',beat=-3,hits=0,combo=0,mark=-99,previous=-4,feedbackUntil=-99;
  let results=[],rest=0,resumeCountdown=0;
  const ticks=Array.from({length:roundLength},()=>{const t=label('i','');$('ticks').append(t);return t});
  function playing(){return state==='running'||state==='resuming'}
  function interval(){return speed==='slow'?1240:840}
  function best(){return clamp(Number(load(key+'-record-'+speed,0))||0,0,10)}
  function stats(){
    $('count').textContent=String(hits);$('streak').textContent=String(combo);
    $('beat').textContent=clamp(Math.floor(beat)+1,0,roundLength)+' / '+roundLength;
    ticks.forEach((t,i)=>{
      t.className=results[i]===true?'ok':results[i]===false?'miss':Math.round(beat)===i&&playing()?'live':'';
      t.textContent=results[i]===true?'✓':results[i]===false?'×':String(i+1);
    });
  }
  function controls(){
    const live=playing(),paused=state==='paused',ended=state==='over';
    $('console').dataset.state=state;
    $('pad-text').textContent=live?'Ρυθμός':paused?'Συνέχισε':ended?'Παίξε ξανά':'Ξεκίνα';
    $('pause').disabled=!live;$('pause').hidden=ended||paused;
    $('restart').disabled=state==='idle';
    $('to-debug').hidden=!(ended&&hits>=target);
    $('to-debug').textContent=done.size===3?'Κάρτα →':'Συνέχεια →';
    all('[data-tempo]').forEach(b=>{b.disabled=live||paused;b.setAttribute('aria-pressed',String(speed===b.dataset.tempo))});
    $('best').querySelector('strong').textContent=best()+' / 10';
    $('scene').classList.toggle('tappable',live);
  }
  function announce(title,body){$('task').textContent=title;$('sim-note').textContent=body}
  function cue(s=''){$('cue').hidden=!s;$('cue').textContent=s}
  function reset(){
    state='idle';beat=-3;previous=-4;combo=hits=0;feedbackUntil=mark=-99;rest=0;
    results=Array(roundLength).fill(null);lastTime=null;cue();
    $('tap-mark').hidden=true;$('dot').style.left='0%';$('rhythm').className='';
    announce('Κοίτα την τελεία','Πάτησε «Ξεκίνα» και περίμενε να μπει στο πράσινο.');
    stats();controls();paint();
  }
  function begin(){
    enableAudio();
    const area=$('console').getBoundingClientRect();
    if(area.bottom>innerHeight||area.top<0)$('console').scrollIntoView({block:'start',behavior:'instant'});
    if(state==='paused'){
      resumeCountdown=1.6;state='resuming';cue('2');
      announce('Συνέχεια σε λίγο','Περίμενε την αντίστροφη μέτρηση.');
    }else{
      reset();state='running';cue('3');announce('Πάρε ρυθμό','Μόλις η τελεία μπει στο πράσινο, πάτησε το κουμπί.');
    }
    controls();lastTime=null;kick();
  }
  function pauseGame(){
    if(!playing())return;
    state='paused';lastTime=null;cue('Παύση');$('tap-mark').hidden=true;
    $('rhythm').className='';announce('Έκανες παύση','Πάτησε «Συνέχισε» όταν είσαι έτοιμος.');controls();
  }
  function finishGame(){
    state='over';cue();$('tap-mark').hidden=true;$('rhythm').className='';
    const won=hits>=target,record=best(),fresh=hits>record;
    if(fresh)save(key+'-record-'+speed,hits);
    announce(hits===10?'Τέλειος γύρος!':won?'Το πέτυχες!':'Δοκίμασε ξανά',hits+' στα 10. '+(won?(fresh?'Νέο ρεκόρ! ':'')+'Βρήκες τον ρυθμό.':speed==='normal'?'Δοκίμασε το «Αργά» για περισσότερο χρόνο.':'Περίμενε να μπει η τελεία στο πράσινο.'));
    bell(true);stats();controls();if(won)finish('simulate');
    $('to-debug').textContent=done.size===3?'Κάρτα →':'Συνέχεια →';
  }
  function register(i,ok,feedback){
    if(i<0||i>=roundLength||results[i]!==null)return;
    results[i]=ok;combo=ok?combo+1:0;
    if(ok){
      hits++;mark=beat;tone(580+Math.min(combo,5)*48,.19,0,.054);tone(915,.14,.04,.027);
    }
    const tag=$('tap-mark');tag.textContent=feedback;tag.className=ok?'valid':'late';tag.hidden=false;
    feedbackUntil=beat+.46;stats();
  }
  function tap(){
    if(state!=='running'||beat<-.5||beat>endBeat)return;
    const i=Math.round(beat),d=beat-i;
    if(i>=roundLength||results[i]!==null)return;
    const ok=d>=-early&&d<=late;
    register(i,ok,ok?(Math.abs(d)<.12?'Τέλεια! +1':'Μπράβο! +1'):d<0?'Νωρίς':'Αργά');
  }
  function clock(dt){
    if(state==='resuming'){
      resumeCountdown-=dt/1000;let n=Math.ceil(resumeCountdown);if(n>0){cue(String(n));return}
      state='running';cue();announce('Στον ρυθμό!','Ένα πάτημα για κάθε χτύπημα.');controls();return;
    }
    if(state==='over'){rest+=dt/interval();return}
    if(state!=='running')return;
    beat= Math.min(endBeat,beat+dt/interval());
    const i=Math.floor(beat);
    if(i!==previous){
      previous=i;stats();
      if(i===-3)bell();else if(i<0)tone(682,.11,0,.07);
      if(i>=0)thud();
      if(i===-1)announce('Στον ρυθμό!','Πάτησε μία φορά σε κάθε χτύπημα.');
    }
    if(beat<-.5)cue(String(Math.ceil(-beat)));else cue();
    if(beat>=feedbackUntil)$('tap-mark').hidden=true;
    const nearest=Math.round(beat),offset=beat-nearest;
    if(beat>=-.5&&nearest<roundLength){
      $('dot').style.left=(100*(offset+.5))+'%';
      const open=offset>=-early&&offset<=late&&results[nearest]===null;
      $('rhythm').className=open?'open':'';
      $('pad-text').textContent=open?'Τώρα!':'Ρυθμός';
      if(nearest>=0&&results[nearest]===null)ticks[nearest].className='live';
    }
    for(let n=0;n<roundLength&&n<beat-late;n++)if(results[n]===null)register(n,false,'Χάθηκε');
    if(beat>=endBeat)finishGame();
  }
  function trigger(){
    if(tab!=='simulate'||document.querySelector('dialog[open]'))return;
    if(playing())tap();else begin();
  }
  $('pad').onclick=trigger;
  $('scene').onclick=()=>{if(playing())tap()};
  $('pause').onclick=pauseGame;$('restart').onclick=reset;$('to-debug').onclick=next;
  all('[data-tempo]').forEach(b=>b.onclick=()=>{if(b.disabled)return;speed=b.dataset.tempo;reset()});
  document.addEventListener('keydown',e=>{
    if(tab!=='simulate'||e.code!=='Space'||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
    if(!playing()&&e.target.matches('button:not(#pad),a')&&e.target.matches(':focus-visible')&&!e.target.closest('#missions'))return;
    e.preventDefault();if(!e.repeat)trigger();
  });
  function paint(){
    if(!ready)return;
    if(tab!=='simulate'){scene.draw(demo,{low:motion.matches});return}
    if(state==='idle'){scene.draw(4.01,{active:false,atRest:true,low:true});return}
    const showBeat=Math.max(-.57,beat);
    scene.draw(showBeat+rest,{hit:mark,stop:endBeat,active:state!=='over',low:motion.matches});
  }
  function frame(t){
    activeFrame=0;if(document.hidden||document.querySelector('dialog[open]'))return;
    const dt=lastTime===null?0:Math.min(Math.max(0,t-lastTime),100);lastTime=t;
    if(tab==='simulate')clock(dt);else if(!demoPaused)demo+=dt/530;
    paint();kick();
  }
  function kick(){
    if(activeFrame||document.hidden||document.querySelector('dialog[open]'))return;
    if(tab==='simulate'?playing()||(state==='over'&&rest<2.8):visible&&!demoPaused&&ready)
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
    if(tab==='simulate'&&id!==tab)pauseGame();
    tab=id;lastTime=null;
    for(const name of missions)$(name).hidden=name!==id;
    all('#missions button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===id)));
    $('boxer').classList.toggle('playing',id==='simulate');
    $(id==='simulate'?'scene':'showcase').prepend(canvas);
    fit();kick();
    let top='mission-head';
    if(id==='simulate'){
      const bottom=$('console').getBoundingClientRect().bottom;
      if(bottom-$('mission-head').getBoundingClientRect().top+24>innerHeight)top='simulate';
      if(bottom-$('simulate').getBoundingClientRect().top+14>innerHeight)top='console';
    }
    $(top).scrollIntoView({block:'start',behavior:'instant'});
    if(tab==='simulate')$('pad').focus({preventScroll:true});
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
  all('#boxer .close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
  // Resume the scene only after the overlay closes, including Escape and backdrop dismissal.
  all('#boxer dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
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
  scene.loaded.then(()=>{ready=true;fit()},()=>{
    $('demo-motion').hidden=true;
    canvas.style.background='center / cover no-repeat url("'+src('art/preview.webp')+'")';
  });
  motionLabel();soundUI();setupBuild();setupDebug();progress();reset();
  if(done.size>0&&done.size<3)show(firstMissing());
})();
