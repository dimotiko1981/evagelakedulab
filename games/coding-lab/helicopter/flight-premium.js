/* Helicopter Mission · cinematic, accessible controls only.
   Logic, scoring, sensor semantics and badge ownership remain in challenge.js. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const messages = {
    wait: ['STANDBY','Αναμονή πράσινης κάρτας','Αναμονή πράσινου στην F · κινητήρες εκτός','Χωρίς εντολή εκκίνησης'],
    start: ['TAKEOFF READY','Περίμενε > 20 cm','Πράσινη κάρτα · A 20% / B 30%','Κινητήρες σε λειτουργία'],
    flight: ['IN FLIGHT','Ενεργή φάση πτήσης','Ανέβηκε η απόσταση πάνω από 20 cm','Ελιγμός πτήσης'],
    landing: ['APPROACH','Προσέγγιση εδάφους','Κάτω από 20 cm · μειώνονται οι στροφές','Προσγείωση σε εξέλιξη'],
    landed: ['LANDED','Προσγείωση ολοκληρώθηκε','Κάτω από 8 cm · και οι δύο έλικες σταμάτησαν','Επιτυχής προσγείωση'],
    emergency: ['EMERGENCY','Απαιτείται επανεκκίνηση','Κόκκινη κάρτα · Stop Other Stacks','ΚΡΙΣΙΜΟ · το πράσινο δεν κάνει resume']
  };
  const audio = { on: false, context: null };
  let phase = 'wait', t0 = performance.now(), flightAt = 0, flightReady = false;
  let lastRange = 5, sequence = 1, interval = null;
  function beep(freq=520, duration=.11, type='sine', volume=.055) {
    if (!audio.on) return;
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      if (!audio.context) audio.context = new C();
      if (audio.context.state==='suspended') audio.context.resume().catch(()=>{});
      const now=audio.context.currentTime, osc=audio.context.createOscillator(), gain=audio.context.createGain();
      osc.type=type;osc.frequency.setValueAtTime(freq,now);
      gain.gain.setValueAtTime(.0001,now);
      gain.gain.exponentialRampToValueAtTime(volume,now+.015);
      gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
      osc.connect(gain);gain.connect(audio.context.destination);
      osc.start(now);osc.stop(now+duration+.01);
    } catch(_) { /* sound is entirely optional */ }
  }
  function resetClock() {t0=performance.now();sequence=0;$('flight-events').replaceChildren();}
  function log(text, kind='normal') {
    const item=document.createElement('li'), time=document.createElement('time'), msg=document.createElement('span');
    const seconds=Math.floor((performance.now()-t0)/1000);
    time.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
    msg.textContent=text;item.append(time,msg);
    if (kind==='danger') item.style.color='#ffafb9';
    if (kind==='success') item.style.color='#abffd2';
    $('flight-events').prepend(item);
    while($('flight-events').children.length>5)$('flight-events').lastElementChild.remove();
    $('flight-event-count').textContent=String(++sequence).padStart(3,'0');
  }
  const hub = $('hud-flight-mode');
  window.flightVisualUpdate = state => {
    phase=state.phase;lastRange=state.distance;flightReady=state.ready;
    $('hud-altitude').innerHTML=String(state.distance).padStart(2,'0')+' <small>CM</small>';
    $('hud-flight-mode').textContent=messages[phase][0];
    $('phase-sub').textContent=messages[phase][1];
    $('hud-hint').textContent=messages[phase][3];
    $('hud-link').textContent=state.a>0 || state.b>0?'ROTORS ONLINE':'ROTORS OFFLINE';
    $('hud-timer').textContent=state.phase==='flight'?(state.ready?'READY':'03.0'):'—:—';
    $('hud-altitude').style.color=state.distance<8?'#ffd27d':'#fff';
    $('flight-warning').setAttribute('aria-hidden',state.phase==='emergency'?'false':'true');
    if(phase==='flight'&&!state.ready)startCountdown(); else stopCountdown();
  };
  function stopCountdown(){ if(interval!==null){cancelAnimationFrame(interval);interval=null;} }
  function startCountdown(){
    if(!flightAt)flightAt=performance.now();
    if(interval!==null)return;
    const tick=()=>{
      if(phase!=='flight'||flightReady){interval=null;return;}
      const remaining=Math.max(0,3-(performance.now()-flightAt)/1000);
      $('hud-timer').textContent=remaining.toFixed(1)+'s';
      interval=requestAnimationFrame(tick);
    };
    interval=requestAnimationFrame(tick);
  }
  window.flightPhaseChanged = (next,old) => {
    if(next===old)return;
    flightAt=next==='flight'?performance.now():0;
    log(messages[next][2],next==='emergency'?'danger':next==='landed'?'success':'normal');
    if(next==='emergency'){beep(680,.17,'sawtooth',.045);setTimeout(()=>beep(460,.26,'sawtooth',.04),160);}
    else if(next==='landed'){beep(700,.13);setTimeout(()=>beep(940,.2),130);}
    else if(next==='flight'){beep(780,.13);}
    else beep(550,.065);
  };
  window.flightTabChanged = id => {
    // Buttons in the showcase and mission tabs both lead to the selected activity.
    const panel=$(id);
    if(panel)requestAnimationFrame(()=>panel.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  };
  window.flightRewardUpdate = (completed,earned) => {
    document.querySelectorAll('.flight-experience [data-tab]').forEach(btn=>{
      const marker=document.querySelector('[data-reward-step="'+btn.dataset.tab+'"]');
      btn.classList.toggle('is-done',Boolean(marker?.classList.contains('done')));
    });
    const pct=Math.min(100,completed/3*100);
    document.querySelector('.reward-progress')?.style.setProperty('--progress',pct+'%');
  };
  window.flightPrizeOpen = () => {
    const modal=$('flight-prize');
    if(modal&&!modal.open){try{modal.showModal();}catch(_){}}
    beep(750,.1);setTimeout(()=>beep(950,.12),110);setTimeout(()=>beep(1220,.22),240);
  };
  $('prize-close')?.addEventListener('click',()=>$('flight-prize').close());
  $('flight-prize')?.addEventListener('click',e=>{if(e.target===$('flight-prize'))$('flight-prize').close();});
  $('flight-sound')?.addEventListener('click',e=>{
    audio.on=!audio.on;
    e.currentTarget.setAttribute('aria-pressed',String(audio.on));
    e.currentTarget.textContent=audio.on?'♫ Ήχος: ON':'♫ Ήχος: OFF';
    if(audio.on)beep(650,.12);
  });
  $('restart')?.addEventListener('click',()=>{
    stopCountdown();flightAt=0;phase='wait';
    resetClock();log('Επανεκκίνηση του προγράμματος');
    beep(450,.11);
  });
  // Avoid the predictable "always option B" answer. The underlying data-choice stays intact.
  const options=$('debug-options');
  if(options){
    const list=[...options.children];
    for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
    // Protect against the original static order if random chance reproduces it.
    if(list.every((x,i)=>x.dataset.choice===String(i))) list.push(list.shift());
    options.replaceChildren(...list);
  }
  // The actual program and lesson remain accessible from the new challenge.
  const guide=document.createElement('a');guide.href='../../../workshops/2026-2027/16-robotic-helicopter/index.html';
  guide.textContent='Η πραγματική κατασκευή και το πρόγραμμα ↗';guide.className='flight-guide-link';
  const style=document.createElement('style');style.textContent='.flight-guide-link{display:inline-flex;margin:5px 0 0;color:#a1edf0;font-size:12px;font-weight:800;text-underline-offset:4px}.flight-guide-link:hover{color:#ffda8b}';
  document.head.append(style);
  document.querySelector('#build .mission-section-intro')?.insertAdjacentElement('afterend',guide);
  window.flightRewardUpdate(document.querySelectorAll('[data-reward-step].done').length, !$('helicopter-reward').hidden);
  // Initial values are read from the existing simulation; no duplicate state machine.
  window.flightVisualUpdate({phase:'wait',distance:5,color:'clear',ready:false,a:0,b:0});
})();
