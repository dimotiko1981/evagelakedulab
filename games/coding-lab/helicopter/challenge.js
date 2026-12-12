'use strict';
const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('[data-tab]')];
// Premium mission UI hooks are optional: the original simulator remains independently functional.

function show(id){tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.tab===id)));['build','simulate','debug'].forEach(k=>$(k).hidden=k!==id);window.flightTabChanged?.(id);}
tabs.forEach(t=>t.onclick=()=>show(t.dataset.tab));document.querySelectorAll('[data-go]').forEach(t=>t.onclick=()=>show(t.dataset.go));
const labels={'green':'Περίμενε πράσινο στο F','speed-a':'Ταχύτητα κινητήρα A: 20%','speed-b':'Ταχύτητα κινητήρα B: 30%','start-a':'Εκκίνηση A δεξιόστροφα','start-b':'Εκκίνηση B δεξιόστροφα'};
const correct=['green','speed-a','speed-b','start-a','start-b'];const shuffled=['start-b','speed-a','green','start-a','speed-b'];let order=[];
// Ordered program: the same blocks may be moved at any time before checking.
// Move controls work with keyboard, mouse, and tablets; the drag grip accepts pointer gestures.
function moveBlock(from,to){
 if(from<0||to<0||from>=order.length||to>=order.length||from===to)return;
 const [item]=order.splice(from,1);order.splice(to,0,item);
 renderBuild();
 const status=$('reorder-feedback');
 if(status)status.textContent=`Η εντολή «${labels[item]}» μετακινήθηκε στη θέση ${to+1}.`;
}
function makeBlock(id,placed,i){
 const b=document.createElement('button');b.type='button';b.className='block-choice';
 b.dataset.block=id;
 b.setAttribute('aria-label',(placed?'Αφαίρεσε: ':'Πρόσθεσε: ')+labels[id]);
 if(placed){const n=document.createElement('span');n.className='step-number';n.textContent='Εντολή '+(i+1);b.append(n);}
 const im=document.createElement('img');im.src='blocks/'+id+'.svg?v=5-readable';im.alt=labels[id];
 const view=document.createElement('div');view.className='block-viewport';view.append(im);b.append(view);
 const note=document.createElement('small');note.className='block-label';note.textContent=labels[id];b.append(note);
 b.onclick=()=>{order=placed?order.filter(k=>k!==id):[...order,id];renderBuild();};
 if(!placed)return b;
 const row=document.createElement('div');row.className='stack-entry';row.dataset.block=id;row.append(b);
 const actions=document.createElement('div');actions.className='stack-reorder-controls';actions.setAttribute('aria-label','Μετακίνηση της εντολής');
 const up=document.createElement('button');up.type='button';up.className='stack-move';up.textContent='↑';
 up.title='Μετακίνηση πάνω';up.setAttribute('aria-label',`Μετακίνησε την εντολή ${i+1} πάνω`);up.disabled=i===0;
 up.onclick=()=>moveBlock(order.indexOf(id),order.indexOf(id)-1);
 const grip=document.createElement('button');grip.type='button';grip.className='stack-grip';grip.textContent='⋮⋮';
 grip.title='Σύρε για αλλαγή σειράς';grip.setAttribute('aria-label',`Σύρε την εντολή ${i+1} για αλλαγή σειράς`);
 installDrag(grip,row,id);
 const down=document.createElement('button');down.type='button';down.className='stack-move';down.textContent='↓';
 down.title='Μετακίνηση κάτω';down.setAttribute('aria-label',`Μετακίνησε την εντολή ${i+1} κάτω`);down.disabled=i===order.length-1;
 down.onclick=()=>moveBlock(order.indexOf(id),order.indexOf(id)+1);
 actions.append(up,grip,down);row.append(actions);return row;
}
function installDrag(grip,row,id){
 let dragging=null;
 function findTarget(x,y){const el=document.elementFromPoint(x,y);const match=el?.closest?.('#stack .stack-entry');return match?.dataset.block||null;}
 function highlight(target){document.querySelectorAll('#stack .stack-entry').forEach(el=>el.classList.toggle('stack-drop-target',Boolean(target&&el.dataset.block===target&&target!==id)));}
 function cleanup(){row.classList.remove('stack-dragging');highlight(null);dragging=null;}
 grip.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  dragging={pointerId:e.pointerId,to:id};row.classList.add('stack-dragging');
  grip.setPointerCapture?.(e.pointerId);e.preventDefault();
 });
 grip.addEventListener('pointermove',e=>{
  if(!dragging||e.pointerId!==dragging.pointerId)return;
  const target=findTarget(e.clientX,e.clientY);if(target)dragging.to=target;
  highlight(target||null);
 });
 grip.addEventListener('pointerup',e=>{
  if(!dragging||e.pointerId!==dragging.pointerId)return;
  const to=findTarget(e.clientX,e.clientY)||dragging.to;
  const fromIndex=order.indexOf(id),toIndex=order.indexOf(to);
  cleanup();if(fromIndex>=0&&toIndex>=0&&fromIndex!==toIndex)moveBlock(fromIndex,toIndex);
  else grip.focus();
 });
 grip.addEventListener('pointercancel',cleanup);
 grip.addEventListener('lostpointercapture',()=>{if(dragging)cleanup();});
}
function renderBuild(){
 $('pool').replaceChildren(...shuffled.filter(k=>!order.includes(k)).map(k=>makeBlock(k,false)));
 $('stack').replaceChildren(...order.map((k,i)=>makeBlock(k,true,i)));
 if(!order.length){const p=document.createElement('p');p.className='empty-stack';p.textContent='Πρόσθεσε την πρώτη εντολή.';$('stack').append(p);}
 $('count').textContent=order.length+'/5';$('check').disabled=order.length!==5;
 $('build-feedback').textContent='';$('build-feedback').dataset.correct='';$('to-sim').hidden=true;
 if($('reorder-feedback'))$('reorder-feedback').textContent='';
}
$('check').onclick=()=>{let good=order.join()===correct.join();$('build-feedback').dataset.correct=String(good);$('build-feedback').textContent=good?'Σωστά! Αναπαρήγαγες την ακολουθία εκκίνησης του πραγματικού προγράμματος.':'Η σειρά διαφέρει από το πραγματικό πρόγραμμα. Ξεκίνα με την αναμονή πράσινου, μετά όρισε A και B και ενεργοποίησέ τα με τη σειρά.';$('to-sim').hidden=!good;if(good)completeMission('build');};$('reset-build').onclick=()=>{order=[];renderBuild();};$('to-sim').onclick=()=>show('simulate');renderBuild();
const states={wait:{title:'Αναμονή',a:0,b:0,m:'9000909090009000909090009',power:'#ff000c',note:'Περιμένει πράσινο χρώμα στη θύρα F.'},start:{title:'Εκκίνηση ελίκων',a:20,b:30,m:'0090009990909090090000900',power:'#00cb54',note:'Περιμένει απόσταση μεγαλύτερη από 20 cm.'},flight:{title:'Πτήση',a:100,b:100,m:'0090009990999990999000900',power:'#00cb54',note:'Αναμονή 3 δευτερολέπτων πριν τον έλεγχο προσγείωσης.'},landing:{title:'Προσγείωση',a:15,b:20,m:'0090000900909090999000900',power:'#ffe360',note:'Περιμένει απόσταση μικρότερη από 8 cm.'},landed:{title:'Τερματισμός ελίκων',a:0,b:0,m:'0000000009000909090009000',power:'#00a845',note:'Μετά από 1 δευτερόλεπτο, επιστρέφει στην αρχή του forever.'},emergency:{title:'Emergency Stop',a:0,b:0,m:'9000909090009000909090009',power:'#ff000c',note:'Η κύρια ακολουθία έχει διακοπεί. Το πράσινο δεν την επανεκκινεί. Χρειάζεται επανεκκίνηση.'}};
let phase='wait',distance=5,color='clear',ready=false,timer=null;
function cancel(){if(timer!==null){clearTimeout(timer);timer=null;}}
function setPhase(p){const previous=phase;cancel();phase=p;window.flightPhaseChanged?.(p,previous);if(p==='landed'||(p==='emergency'&&['start','flight','landing'].includes(previous)))recordFlightTest(p);if(p==='flight'){ready=false;timer=setTimeout(()=>{timer=null;ready=true;evaluate();},3000);}if(p==='landed'){timer=setTimeout(()=>{timer=null;setPhase('wait');evaluate();},1000);}}
function evaluate(){if(color==='red'&&phase!=='emergency'){setPhase('emergency');}else if(phase!=='emergency'){if(phase==='wait'&&color==='green')setPhase('start');if(phase==='start'&&distance>20)setPhase('flight');if(phase==='flight'&&ready&&distance<20)setPhase('landing');if(phase==='landing'&&distance<8)setPhase('landed');}render();}
function render(){const s=states[phase];const condition=({wait:'green',start:'above',flight:ready?'below':null,landing:'ground',emergency:'red'})[phase];$('condition-block').hidden=!condition;if(condition){$('condition-block').src='blocks/'+condition+'.svg?v=5-readable';$('condition-block').alt=s.note;}$('phase').textContent=s.title;$('motor-a').textContent=s.a+'%';$('motor-b').textContent=s.b+'%';$('bar-a').style.width=s.a+'%';$('bar-b').style.width=s.b+'%';$('power').style.background=s.power;$('distance-out').textContent=distance+' cm';const lift=Math.min(distance,50)*1.85;$('heli').setAttribute('transform',`translate(0 ${-lift})`);$('heli-scale-dot').setAttribute('cy',270-lift);$('heli-distance-beam').setAttribute('d',`M268 ${258-lift}V270`);$('heli-shadow').setAttribute('opacity',String(.72-distance*.009));$('rotor-a').style.setProperty('--spin-time',s.a>0?`${Math.max(.18,1.2-s.a*.01)}s`:'1s');$('rotor-b').style.setProperty('--spin-time',s.b>0?`${Math.max(.18,1.2-s.b*.01)}s`:'1s');document.querySelector('.flight-console').dataset.phase=phase;$('rotor-a').classList.toggle('running',s.a>0);$('rotor-b').classList.toggle('running',s.b>0);$('sim-note').textContent=phase==='flight'&&ready?'Περιμένει απόσταση μικρότερη από 20 cm.':s.note;$('matrix').replaceChildren(...Array.from(s.m,v=>{let i=document.createElement('i');if(v==='9')i.className='on';return i;}));['green','red','clear'].forEach(k=>$(k).setAttribute('aria-pressed',String(color===k)));window.flightVisualUpdate?.({phase,distance,color,ready,a:s.a,b:s.b});}
$('distance').oninput=e=>{distance=Number(e.target.value);evaluate();};['green','red','clear'].forEach(k=>$(k).onclick=()=>{color=k;evaluate();});$('restart').onclick=()=>{cancel();phase='wait';distance=5;color='clear';ready=false;$('distance').value=5;render();};render();
let choice=null;const options=[...document.querySelectorAll('[data-choice]')];options.forEach(o=>o.onclick=()=>{choice=Number(o.dataset.choice);options.forEach(x=>{x.setAttribute('aria-pressed',String(x===o));delete x.dataset.result;});$('debug-feedback').textContent='';$('check-debug').disabled=false;});$('check-debug').onclick=()=>{if(choice===null)return;let good=choice===1;options.forEach(o=>{if(Number(o.dataset.choice)===choice)o.dataset.result=good?'correct':'wrong';});$('debug-feedback').dataset.correct=String(good);$('debug-feedback').textContent=good?'Σωστά! Το Stop Other Stacks τερματίζει την κύρια ακολουθία και το A+B Stop Motor σταματά και τους δύο κινητήρες. Για επανεκκίνηση με πράσινο χρειάζεται διαφορετική λογική ελέγχου.':'Δοκίμασε ξανά. Παρατήρησε τι κάνει η εντολή Stop Other Stacks.';if(good)completeMission('debug');};$('retry-debug').onclick=()=>{choice=null;options.forEach(o=>{o.setAttribute('aria-pressed','false');delete o.dataset.result;});$('check-debug').disabled=true;$('debug-feedback').textContent='';};

$('zoom-blocks').onclick=()=>{const on=document.body.classList.toggle('block-zoom');$('zoom-blocks').setAttribute('aria-pressed',String(on));$('zoom-blocks').textContent=on?'Κανονική προβολή blocks':'Μεγέθυνση blocks';};

// Mission progress is separate from the existing album ownership record.
const progressKey='evagelak-edulab-challenge-helicopter-v1';
const missionIds=['build','simulate','debug'];
const missionNames={build:'Συνθέτω',simulate:'Δοκιμάζω',debug:'Βρες το λάθος'};
let missions=new Set();let progressSaved=true;let sessionAward=false;let rewardPanelOpen=false;
try{const raw=JSON.parse(localStorage.getItem(progressKey)||'[]');if(Array.isArray(raw))missions=new Set(raw.filter(x=>missionIds.includes(x)));}catch(e){progressSaved=false;}
function albumOwns(){return Boolean(window.EduLabBadges?.unlocked('robotic-helicopter'));}
function setRewardPanel(open,{focusClose=false,scrollIntoView=false}={}){
 rewardPanelOpen=Boolean(open);
 const earned=albumOwns()||sessionAward||missions.size===missionIds.length;
 $('helicopter-reward').hidden=!(earned&&rewardPanelOpen);
 const shell=$('reward-shell');
 shell?.setAttribute('aria-expanded',String(earned&&rewardPanelOpen));
 const close=$('reward-close');
 if(close)close.setAttribute('aria-expanded',String(earned&&rewardPanelOpen));
 if(earned&&rewardPanelOpen&&scrollIntoView){$('helicopter-reward').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
 if(earned&&rewardPanelOpen&&focusClose){setTimeout(()=>close?.focus({preventScroll:true}),40);}
}
function bindRewardToggle(){
 const shell=$('reward-shell');
 if(!shell||shell.dataset.bound==='1')return;
 shell.dataset.bound='1';
 const activate=()=>{const earned=shell.getAttribute('aria-disabled')!=='true';if(!earned)return;setRewardPanel(!rewardPanelOpen,{focusClose:rewardPanelOpen?false:true,scrollIntoView:true});};
 shell.addEventListener('click',activate);
 shell.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});
 $('reward-close')?.addEventListener('click',()=>{setRewardPanel(false);shell.focus({preventScroll:true});});
}
function renderReward(){
 const count=missions.size, all=count===missionIds.length;
 if(all&&!albumOwns()&&window.EduLabBadges){window.EduLabBadges.award('robotic-helicopter',count,missionIds.length);sessionAward=true;}
 const owned=albumOwns(), earned=owned||sessionAward||all;
 const shell=$('reward-shell');
 $('reward-count').textContent=count+'/3';$('reward-meter').value=count;
 document.querySelectorAll('[data-reward-step]').forEach(x=>{const done=missions.has(x.dataset.rewardStep);x.classList.toggle('done',done);x.textContent=(done?'✓ ':'○ ')+missionNames[x.dataset.rewardStep];});
 $('reward-status').textContent=earned?(owned?'Η συλλεκτική κάρτα βρίσκεται στο άλμπουμ σου!':'Η κάρτα ξεκλειδώθηκε για αυτή την επίσκεψη.'):'Η συλλεκτική κάρτα είναι κλειδωμένη.';
 if(!progressSaved)$('reward-status').textContent+=' Η πρόοδος δεν μπορεί να αποθηκευτεί σε αυτόν τον browser.';
 $('reward-jump').hidden=!earned;
 if(shell){
   shell.classList.toggle('earned',earned);
   shell.classList.toggle('locked',!earned);
   shell.setAttribute('aria-disabled',String(!earned));
   shell.setAttribute('title',earned?'Πάτησε για να δεις / κρύψεις τη συλλεκτική κάρτα.':'Ολοκλήρωσε τις 3 αποστολές για να δεις την κάρτα.');
 }
 const rewardTitle=$('reward-progress-title');
 if(rewardTitle)rewardTitle.textContent=earned?'Δες την κάρτα':'Κάρτα LEVEL 2';
 window.flightRewardUpdate?.(missions.size,earned);
 if(earned){
   if(!$('reward-image').hasAttribute('src'))$('reward-image').src='../../../assets/images/cards/robotic-helicopter-level2.webp';
   $('reward-message').textContent=all?'Συγχαρητήρια! Ολοκλήρωσες και τις τρεις αποστολές του Ελικοπτέρου.':'Η κάρτα σου είχε ήδη κερδηθεί. Μπορείς να ολοκληρώσεις και το Challenge!';
   $('reward-storage-note').textContent=owned?'Η κάρτα είναι αποθηκευμένη στο συλλεκτικό άλμπουμ αυτού του browser.':'Δεν ήταν δυνατή η αποθήκευση στο άλμπουμ. Μπορείς να κατεβάσεις την κάρτα τώρα.';
 }
 if(!earned)rewardPanelOpen=false;
 setRewardPanel(rewardPanelOpen);
 bindRewardToggle();
}
function completeMission(id){if(!missionIds.includes(id))return;const wasAll=missions.size===3;missions.add(id);try{const old=JSON.parse(localStorage.getItem(progressKey)||'[]');if(Array.isArray(old))old.filter(x=>missionIds.includes(x)).forEach(x=>missions.add(x));localStorage.setItem(progressKey,JSON.stringify([...missions]));progressSaved=true;}catch(e){progressSaved=false;}renderReward();if(!wasAll&&missions.size===3){window.flightPrizeOpen?.();setRewardPanel(false);$('reward-shell')?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}
renderReward();window.addEventListener('storage',e=>{if(e.key===progressKey){try{const raw=JSON.parse(e.newValue||'[]');if(Array.isArray(raw))raw.filter(x=>missionIds.includes(x)).forEach(x=>missions.add(x));}catch(_){}renderReward();}else if(e.key==='evagelak-edulab-badges-v1')renderReward();});

const flightKey='evagelak-edulab-challenge-helicopter-flight-v1';
let flightTests=new Set();
try{const raw=JSON.parse(localStorage.getItem(flightKey)||'[]');if(Array.isArray(raw))flightTests=new Set(raw.filter(x=>['landed','emergency'].includes(x)));}catch(_){}
function renderFlightTests(){for(const [id,test,label] of [['flight-cycle-check','landed','Πλήρης κύκλος πτήσης και προσγείωσης'],['flight-stop-check','emergency','Emergency Stop με ενεργούς έλικες']]){const done=flightTests.has(test);$(id).classList.toggle('done',done);$(id).textContent=(done?'✓ ':'○ ')+label;} $('flight-goal-note').textContent=flightTests.size===2?'Ολοκλήρωσες και τις δύο δοκιμές!': 'Ολοκλήρωσε και τις δύο δοκιμές. Για το Emergency Stop, ξεκίνησε τους έλικες και δείξε κόκκινο. Η επανεκκίνηση δεν σβήνει την πρόοδό σου.';}
function recordFlightTest(test){flightTests.add(test);try{const raw=JSON.parse(localStorage.getItem(flightKey)||'[]');if(Array.isArray(raw))raw.filter(x=>['landed','emergency'].includes(x)).forEach(x=>flightTests.add(x));localStorage.setItem(flightKey,JSON.stringify([...flightTests]));}catch(_){}renderFlightTests();if(flightTests.size===2)completeMission('simulate');}
renderFlightTests();if(flightTests.size===2)completeMission('simulate');
