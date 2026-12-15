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
  let ready=false,visible=true,activeFrame=0,lastTime=null,tab='build',demo=3.45,demoPaused=motion.matches;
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

  // Inside the same forever loop as the workshop program.
  const order=['power','this','wait3','off','wait2'];
  const names={power:'Ισχύς 8',this:'Φορά',off:'Στάση'};
  const description=id=>names[id]||('Αναμονή '+id.slice(4)+' δευτ.');
  const hints=['Πρώτα ρύθμισε την ισχύ του κινητήρα στο 8.','Διάλεξε τη φορά περιστροφής μετά την ισχύ.','Οι ρόδες πρέπει να γυρίζουν για 3 δευτερόλεπτα.','Μετά την κίνηση πρέπει να σταματήσεις τον κινητήρα.','Με τον κινητήρα σβηστό περίμενε για 2 δευτερόλεπτα.'];
  function piece(id){
    const type=id.startsWith('wait')?'wait':id;
    const block=label('span','');block.className='piece '+type;
    const icon=label('span','');icon.className='symbol';
    const img=new Image();img.src=src('blocks/'+type+'.webp');img.alt='';img.draggable=false;icon.append(img);
    if(type==='power'||type==='wait')icon.append(label('b',type==='power'?'8':id.slice(4)));
    block.append(icon,label('span',names[id]||id.slice(4)+' δευτ.'));
    return block;
  }
  let sequence=[],fixed=false;
  const slots=order.map((_,i)=>{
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
      s.setAttribute('aria-label','Θέση '+(i+1)+(id?', '+description(id)+(fixed?'':', πάτησε για αφαίρεση'):', κενή'));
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
    for(const id of shuffle(order)){
      const el=button('block-choice',()=>{
        if(sequence.includes(id)||fixed)return;
        clickSound();sequence.push(id);refreshBuild();
        message('build',sequence.length===5?'Πάτησε «Έλεγχος» για να δοκιμάσεις τη σειρά.':'Πάτησε ένα τοποθετημένο μπλοκ για να το αφαιρέσεις.');
        if(sequence.length===5)$('check').focus({preventScroll:true});
      });
      el.dataset.block=id;el.setAttribute('aria-label',description(id));el.append(piece(id));$('pool').append(el);
    }
    message('build',hints[0]);refreshBuild();
  }
  function nextText(){return done.size===3?'Δες την κάρτα':'Συνέχεια →'}
  $('check').onclick=()=>{
    if(sequence.length!==5)return;
    const bad=order.findIndex((id,i)=>sequence[i]!==id);
    if(bad!==-1){
      nope();slots.forEach((s,i)=>s.classList.toggle('bad',i===bad));
      message('build',hints[bad]+' Αφαίρεσε το κόκκινο μπλοκ.','bad');
      slots[bad].focus({preventScroll:true});return;
    }
    fixed=true;refreshBuild();cheer();
    message('build','Σωστά! Το Scooter κινείται για 3 δευτ., σταματά για 2 και ξεκινά ξανά.','good');
    finish('build');$('try').textContent=nextText();
    if(!$('prize').open)$('try').focus({preventScroll:true});
  };
  $('clear').onclick=setupBuild;$('try').onclick=next;
  // Debug the wait that happens when the motor is off.
  let found=false,corrected=false;
  function setupDebug(){
    found=corrected=false;
    $('review').replaceChildren();$('options').replaceChildren();
    $('intro-fix').hidden=false;$('fix-panel').hidden=true;$('finish').hidden=true;
    $('total').textContent='Ο κύκλος διαρκεί 7 δευτ.';
    $('cycle').lastElementChild.textContent='4″ στάση';$('cycle').classList.remove('correct');
    $('why').textContent='Ποια κλεψύδρα μετρά τον χρόνο μετά τη στάση του κινητήρα;';
    message('debug','Βρες την εντολή που μεγαλώνει τη στάση.');
    for(const [i,id] of ['power','this','wait3','off','wait4'].entries()){
      const el=button('bug-row',()=>{
        if(found)return;
        all('.bug-row').forEach(s=>s.classList.remove('bad'));
        if(i!==4){
          nope();el.classList.add('bad');
          message('debug',['Η ισχύς είναι σωστή. Έλεγξε τον χρόνο που μένει ακίνητο το Scooter.','Η φορά είναι σωστή. Έλεγξε τις δύο αναμονές.','Αυτή η αναμονή κρατά τις ρόδες σε κίνηση. Τι γίνεται μετά τη στάση;','Η εντολή σταματά τον κινητήρα. Ποιο μπλοκ καθορίζει για πόσο;'][i],'bad');
          return;
        }
        clickSound();found=true;el.classList.add('selected');
        $('intro-fix').hidden=true;$('fix-panel').hidden=false;
        message('debug','Σωστό μπλοκ! Πόσα δευτερόλεπτα λείπουν από τα 3 για να φτάσεις τα 5;','good');
        $('options').firstElementChild.focus({preventScroll:true});
      });
      el.dataset.item=id;el.setAttribute('aria-label',description(id));el.append(piece(id));$('review').append(el);
    }
    for(const time of [1,2,5]){
      const option=button('fix-btn',()=>{
        if(!found||corrected)return;
        all('#options button').forEach(v=>v.classList.remove('bad'));
        if(time!==2){
          nope();option.classList.add('bad');
          message('debug','Με αυτόν τον χρόνο ο κύκλος διαρκεί '+(time+3)+' δευτ. Ο στόχος είναι 5.','bad');return;
        }
        corrected=true;cheer();
        const el=$('review').lastElementChild;
        el.replaceChildren(piece('wait2'));el.className='bug-row good';
        el.setAttribute('aria-label',description('wait2'));el.dataset.item='wait2';
        all('.bug-row').forEach(s=>s.disabled=true);
        $('intro-fix').hidden=false;$('fix-panel').hidden=true;
        $('total').textContent='Ο κύκλος διαρκεί 5 δευτ.';$('cycle').lastElementChild.textContent='2″ στάση';
        $('cycle').classList.add('correct');$('why').textContent='Τώρα ο κύκλος επαναλαμβάνεται κάθε 5 δευτερόλεπτα.';
        message('debug','Το διόρθωσες! 3 δευτ. κίνηση + 2 δευτ. στάση = 5 δευτ.','good');
        $('finish').hidden=false;finish('debug');$('finish').textContent=nextText();
        if(!$('prize').open)$('finish').focus({preventScroll:true});
      });
      option.dataset.time=time;option.append(piece('wait'+time));$('options').append(option);
    }
  }
  $('again').onclick=setupDebug;$('finish').onclick=next;
  // Only game graphics go into a snapshot. No camera access or external requests.
  const stops=['Φάρος','Ιστιοφόρο','Ανεμόμυλος'];
  const places=['στον φάρο','στο ιστιοφόρο','στον ανεμόμυλο'];
  const snapButtons=all('#snaps button');
  let shots=[],state='idle',clock=0,leg=0,phaseTime=0,lastPaint=-1,notice='',until=0,fallback=false;
  const playing=()=>state==='ride';
  const collected=()=>shots.filter(Boolean).length;
  function gallery(){
    snapButtons.forEach((el,i)=>{
      const photo=shots[i],frame=el.firstElementChild;
      frame.replaceChildren();el.disabled=!photo;el.classList.toggle('taken',!!photo);
      el.setAttribute('aria-label',(photo?'Άνοιγμα φωτογραφίας. ':'Επόμενος στόχος. ')+stops[i]);
      if(photo){const shot=new Image();shot.src=photo;shot.alt='';frame.append(shot)}
      else frame.append(label('b','0'+(i+1)));
    })
  }
  snapButtons.forEach((el,i)=>el.onclick=()=>{
    if(!shots[i])return;
    $('picture-title').textContent=stops[i]+' · Ηλεκτρικό Scooter';
    $('photo-large').src=shots[i];$('save-photo').href=shots[i];
    $('save-photo').download='Sunset-Ride-'+(i+1)+(shots[i].startsWith('data:image/jpeg')?'.jpg':'.webp');
    openDialog('picture');
  });
  function reset(){
    state='idle';phaseTime=clock=leg=until=0;lastTime=null;lastPaint=-1;
    shots=[null,null,null];gallery();ui();paint();
  }
  function start(){
    if(!ready)return;
    enableAudio();tone(493,.19);tone(740,.19,.09);
    state='ride';lastTime=performance.now();lastPaint=-1;ui();paint();kick();
  }
  function pauseGame(){
    if(!playing())return;state='paused';lastTime=null;ui();
  }
  $('restart').onclick=reset;
  $('pause').onclick=()=>{if(playing())pauseGame();else if(state==='paused')start()};
  function put(id,str){const el=$(id);if(el.textContent!==str)el.textContent=str}
  function ui(){
    const n=leg%3,over=state==='complete',stop=phaseTime>=3,ride=playing(),got=!!shots[n];
    const canSnap=ride&&stop&&!got;
    $('console').dataset.mode=canSnap?'capture':state;
    $('paused').hidden=state!=='paused';
    $('pause').disabled=!ride&&state!=='paused';
    $('pad').disabled=!ready;
    put('pause',state==='paused'?'▶ Συνέχεια':'Ⅱ Παύση');
    put('count',collected()+' / 3');put('landmark',over?'Τέλος':stops[n]);
    snapButtons.forEach((b,i)=>b.classList.toggle('target',i===n&&!over));
    let title,action,note;
    if(state==='idle'){
      title='Ετοιμάσου';action=ready?'Ξεκίνα τη βόλτα':'Φόρτωση…';
      note='Περίμενε να σταματήσουν οι ρόδες και πάτησε για φωτογραφία.';
    }else if(over){
      title='Τα κατάφερες!';action=nextText();
      note='Τρεις στάσεις, τρεις φωτογραφίες! Πάτησε μια εικόνα για να τη δεις.';
    }else if(state==='paused'){
      title='Σε παύση';action='Συνέχισε τη βόλτα';note='Θα συνεχίσεις από το ίδιο σημείο.';
    }else if(stop){
      title=got?'Την έχεις!':'Στάση';action=got?'✓ Φωτογραφία':'Φωτογράφισε!';
      note=got?'Η φωτογραφία σου είναι στη συλλογή.':'Τώρα! Το Scooter σταμάτησε '+places[n]+'.';
    }else{
      title='Κίνηση';action='Περίμενε…';
      note=clock<until?notice:'Το Scooter πηγαίνει '+places[n]+'. Περίμενε να σταματήσει.';
    }
    put('phase',title);put('action',action);put('sim-note',note);
    timer();
  }
  function timer(){
    const t=phaseTime,stop=t>=3;
    const rest=(Math.ceil(((stop?5:3)-t)*10)/10).toFixed(1).replace('.',',');
    put('seconds',playing()?rest+'″':'');
    $('moving').style.setProperty('--elapsed',String(Math.min(1,t/3)));
    $('stationary').style.setProperty('--elapsed',String(Math.max(0,(t-3)/2)));
  }
  function advance(now){
    if(lastTime===null)lastTime=now;
    const elapsed=Math.max(0,(now-lastTime)/1000);lastTime=now;
    if(!playing()){if(!demoPaused)demo+=Math.min(.12,elapsed);return}
    if(elapsed>1){pauseGame();return}
    const was=phaseTime,hadNotice=clock<until;
    clock+=elapsed;phaseTime+=elapsed;
    if(phaseTime>=5){
      const missed=!shots[leg%3];phaseTime-=5;leg++;
      if(missed){notice='Χάθηκε η στάση. Θα την ξαναβρείς στον επόμενο γύρο.';until=clock+1.6}
      tone(325,.24,0,.032,562);ui();
    }else if(was<3&&phaseTime>=3){
      tone(880,.29);tone(1174,.29,.085);ui();
    }else if(hadNotice&&clock>=until)ui();
    else timer();
  }
  function tap(){
    if(!ready||tab!=='simulate'||document.querySelector('dialog[open]'))return;
    if(state==='complete'){next();return}
    if(!playing()){start();return}
    advance(performance.now());paint();
    if(!playing())return;
    const i=leg%3;
    if(phaseTime<3){
      if(clock<until&&notice.startsWith('Λίγο'))return;
      nope();notice='Λίγο νωρίς! Περίμενε να γράψει «Στάση».';until=clock+1.15;ui();return;
    }
    if(shots[i])return;
    try{shots[i]=fallback?src('art/preview.webp'):canvas.toDataURL('image/jpeg',.94)}
    catch(e){shots[i]=src('art/preview.webp')}
    if(!motion.matches)$('flash').animate?.([{opacity:.76},{opacity:0}],{duration:225});
    tone(1020,.061,0,.072,159,'triangle');tone(582,.068,.075,.05,129,'triangle');
    tone(880,.23,.12);tone(1320,.31,.2,.04);
    gallery();
    if(collected()===3){state='complete';lastTime=null;finish('simulate')}
    ui();
  }
  $('pad').onclick=tap;
  $('scene').onclick=()=>{if(playing()){$('pad').focus({preventScroll:true});tap()}};
  document.addEventListener('keydown',e=>{
    if(tab!=='simulate'||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.code==='Escape'){pauseGame();return}
    if(e.code!=='Space'||(e.target.closest?.('button,a')&&e.target!==$('pad')&&!$('pad').contains(e.target)))return;
    e.preventDefault();if(!e.repeat)tap();
  });
  function paint(){
    if(!ready||fallback)return;
    if(tab==='simulate')scene.draw(leg,phaseTime,clock,motion.matches);
    else scene.draw(Math.floor(demo/5),demo%5,demo,motion.matches);
  }
  function frame(now){
    activeFrame=0;
    if(document.hidden||document.querySelector('dialog[open]')||(tab==='simulate'?!playing():(!visible||demoPaused)))return;
    if(now-lastPaint>=24||lastPaint<0){
      lastPaint=now;
      const before=phaseTime;advance(now);
      if(!motion.matches||before<3&&phaseTime>=3||phaseTime<before)paint();
    }
    kick();
  }
  function kick(){
    if(activeFrame||document.hidden||document.querySelector('dialog[open]'))return;
    if(tab==='simulate'?playing():visible&&!demoPaused&&ready&&!fallback)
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
    $('scooter').classList.toggle('playing',id==='simulate');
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
  motionLabel();soundUI();setupBuild();setupDebug();progress();reset();
  if(done.size>0&&done.size<3)show(firstMissing());
})();
