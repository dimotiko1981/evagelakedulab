'use strict';
const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('[data-tab]')];
function show(id){tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.tab===id)));['build','simulate','debug'].forEach(k=>$(k).hidden=k!==id);}
tabs.forEach(t=>t.onclick=()=>show(t.dataset.tab));document.querySelectorAll('[data-go]').forEach(t=>t.onclick=()=>show(t.dataset.go));
const labels={wait:'Αναμονή αισθητήρα',power:'Ρύθμιση ισχύος',direction:'Φορά κινητήρα',off:'Στάση κινητήρα'};
const correct=['wait','power','direction','off'],shuffled=['off','direction','wait','power'];let order=[];
function makeBlock(id,placed,i){const b=document.createElement('button');b.type='button';b.className='block-choice';b.dataset.block=id;b.setAttribute('aria-label',(placed?'Αφαίρεσε: ':'Πρόσθεσε: ')+labels[id]);if(placed){const n=document.createElement('span');n.className='step-number';n.textContent='Βήμα '+(i+1);b.append(n);}const v=document.createElement('span');v.className='block-viewport';const im=document.createElement('img');im.src='blocks/'+id+'.webp';im.alt='';v.append(im);b.append(v);const label=document.createElement('span');label.className='block-label';label.textContent=labels[id];b.append(label);b.onclick=()=>{order=placed?order.filter(k=>k!==id):[...order,id];renderBuild();};return b;}
function renderBuild(){$('pool').replaceChildren(...shuffled.filter(k=>!order.includes(k)).map(k=>makeBlock(k,false)));$('stack').replaceChildren(...order.map((k,i)=>makeBlock(k,true,i)));if(!order.length){const p=document.createElement('p');p.className='empty-stack';p.textContent='Πρόσθεσε την πρώτη εντολή.';$('stack').append(p);}$('count').textContent=order.length+'/4';$('check').disabled=order.length!==4;$('build-feedback').textContent='';$('to-sim').hidden=true;}
$('check').onclick=()=>{const good=order.join()===correct.join();$('build-feedback').dataset.correct=String(good);$('build-feedback').textContent=good?'Σωστά! Έφτιαξες την ακολουθία του πραγματικού προγράμματος.':'Η σειρά δεν είναι σωστή. Αναγνώρισε την αναμονή στην αρχή και τη στάση στο τέλος.';$('to-sim').hidden=!good;if(good)completeMission('build');};$('reset-build').onclick=()=>{order=[];renderBuild();};$('to-sim').onclick=()=>show('simulate');$('zoom-blocks').onclick=()=>{const on=document.body.classList.toggle('block-zoom');$('zoom-blocks').setAttribute('aria-pressed',String(on));$('zoom-blocks').textContent=on?'Κανονικό μέγεθος blocks':'Μεγέθυνση blocks';};renderBuild();

// Interactive distance scenario, deliberately separate from the original program.
let distance=50, running=false, movement='idle', closeDone=false, farDone=false;
function drawDistance(){
 const c=$('ls-console');c.dataset.phase=movement;c.dataset.running=String(running);
 $('ls-object').style.transform='translateX('+(-65+distance*.75)+'px)';
 $('ls-distance').value=distance;$('ls-distance-label').textContent=distance<35?'Κοντά':distance>65?'Μακριά':'Μέτρια';
 $('ls-distance').setAttribute('aria-valuetext',$('ls-distance-label').textContent);
 $('ls-closer').disabled=distance===0;$('ls-further').disabled=distance===100;
 $('ls-sensor').textContent=movement==='closer'?'Μείωση απόστασης':movement==='further'?'Αύξηση απόστασης':'Σταθερή απόσταση';
 $('ls-motor').textContent=running?'Περιστροφή':'Στάση';$('ls-note').textContent=running?'Ο άξονας περιστρέφεται':'Ο άξονας είναι ακίνητος';
 $('ls-live').textContent=running?'Κινητήρας ενεργός':movement==='idle'?'Έτοιμο για δοκιμή':'Κινητήρας σταματημένος';
 $('ls-question').textContent=movement==='idle'?'Μετακίνησε το αντικείμενο':running?'Ο κινητήρας περιστρέφεται':'Ο κινητήρας σταμάτησε';
 $('ls-instruction').textContent=movement==='idle'?'Δοκίμασε και τις δύο κινήσεις, παρατηρώντας τον κινητήρα.':running?'Η απόσταση μειώθηκε. Τώρα απομάκρυνε το αντικείμενο.':'Η απόσταση αυξήθηκε. Μπορείς να πλησιάσεις ξανά.';
 $('ls-goal-close').textContent=(closeDone?'✓ ':'○ ')+'Προσέγγιση — περιστροφή';$('ls-goal-close').classList.toggle('done',closeDone);
 $('ls-goal-far').textContent=(farDone?'✓ ':'○ ')+'Απομάκρυνση — στάση';$('ls-goal-far').classList.toggle('done',farDone);
 const current=movement==='idle'?0:movement==='closer'?1:2;
 document.querySelectorAll('[data-step]').forEach(e=>{const n=Number(e.dataset.step);e.classList.toggle('is-done',n===0&&movement!=='idle'||n===1&&closeDone||n===2&&farDone);if(n===current)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current');});
 $('to-debug').hidden=!(closeDone&&farDone);
}
function changeDistance(next){
 next=Math.max(0,Math.min(100,next));if(next===distance)return;
 movement=next<distance?'closer':'further';distance=next;running=movement==='closer';
 if(running)closeDone=true;else if(closeDone)farDone=true;
 drawDistance();
 if(closeDone&&farDone){$('ls-feedback').dataset.correct='true';$('ls-feedback').textContent='Σωστά! Δοκίμασες περιστροφή με μείωση απόστασης και στάση με αύξηση.';completeMission('simulate');}
}
$('ls-distance').oninput=e=>changeDistance(Number(e.target.value));
$('ls-closer').onclick=()=>changeDistance(distance-25);
$('ls-further').onclick=()=>changeDistance(distance+25);
$('ls-reset').onclick=()=>{distance=50;running=false;movement='idle';closeDone=false;farDone=false;$('ls-feedback').textContent='';delete $('ls-feedback').dataset.correct;drawDistance();};drawDistance();
let choice=null;const options=[...document.querySelectorAll('[data-choice]')];options.forEach(o=>o.onclick=()=>{choice=Number(o.dataset.choice);options.forEach(x=>{x.setAttribute('aria-pressed',String(x===o));delete x.dataset.result;});$('debug-feedback').textContent='';$('check-debug').disabled=false;});$('check-debug').onclick=()=>{if(choice===null)return;const good=choice===1;options.forEach(o=>{if(Number(o.dataset.choice)===choice)o.dataset.result=good?'correct':'wrong';});$('debug-feedback').dataset.correct=String(good);$('debug-feedback').textContent=good?'Σωστά! Η Οποιαδήποτε μεταβολή απόστασης ανιχνεύει προσέγγιση ή απομάκρυνση.':'Δοκίμασε ξανά. Θέλουμε και τις δύο μεταβολές, όχι μόνο μία.';if(good)completeMission('debug');};$('retry-debug').onclick=()=>{choice=null;options.forEach(o=>{o.setAttribute('aria-pressed','false');delete o.dataset.result;});$('check-debug').disabled=true;$('debug-feedback').textContent='';};

// Mission progress is separate from the existing album ownership record.
const progressKey='evagelak-edulab-challenge-launcher-v1';
const missionIds=['build','simulate','debug'];
const missionNames={build:'Συνθέτω',simulate:'Δοκιμάζω',debug:'Βρες το λάθος'};
let missions=new Set();let progressSaved=true;let sessionAward=false;
try{const raw=JSON.parse(localStorage.getItem(progressKey)||'[]');if(Array.isArray(raw))missions=new Set(raw.filter(x=>missionIds.includes(x)));}catch(e){progressSaved=false;}
function albumOwns(){return Boolean(window.EduLabBadges?.unlocked('robotic-launcher'));}
function renderReward(){
 const count=missions.size, all=count===missionIds.length;
 if(all&&!albumOwns()&&window.EduLabBadges){window.EduLabBadges.award('robotic-launcher',count,missionIds.length);sessionAward=true;}
 const owned=albumOwns(), earned=owned||sessionAward||all;
 $('reward-count').textContent=count+'/3';$('reward-meter').value=count;
 document.querySelectorAll('[data-reward-step]').forEach(x=>{const done=missions.has(x.dataset.rewardStep);x.classList.toggle('done',done);x.textContent=(done?'✓ ':'○ ')+missionNames[x.dataset.rewardStep];});
 $('reward-status').textContent=earned?(owned?'Η συλλεκτική κάρτα βρίσκεται στο άλμπουμ σου!':'Η κάρτα ξεκλειδώθηκε για αυτή την επίσκεψη.'):'Η συλλεκτική κάρτα είναι κλειδωμένη.';
 if(!progressSaved)$('reward-status').textContent+=' Η πρόοδος δεν μπορεί να αποθηκευτεί σε αυτόν τον browser.';
 $('reward-jump').hidden=!earned;$('launcher-reward').hidden=!earned;
 if(earned){if(!$('reward-image').hasAttribute('src'))$('reward-image').src='../../../../assets/images/cards/robotic-launcher-level1.webp';$('reward-message').textContent=all?'Συγχαρητήρια! Ολοκλήρωσες και τις τρεις αποστολές του Εκτοξευτή.':'Η κάρτα σου είχε ήδη κερδηθεί. Μπορείς να ολοκληρώσεις και το Challenge!';$('reward-storage-note').textContent=owned?'Η κάρτα είναι αποθηκευμένη στο συλλεκτικό άλμπουμ αυτού του browser.':'Δεν ήταν δυνατή η αποθήκευση στο άλμπουμ. Μπορείς να κατεβάσεις την κάρτα τώρα.';}
}
function completeMission(id){if(!missionIds.includes(id))return;const wasAll=missions.size===3;missions.add(id);try{const old=JSON.parse(localStorage.getItem(progressKey)||'[]');if(Array.isArray(old))old.filter(x=>missionIds.includes(x)).forEach(x=>missions.add(x));localStorage.setItem(progressKey,JSON.stringify([...missions]));progressSaved=true;}catch(e){progressSaved=false;}renderReward();if(!wasAll&&missions.size===3){$('launcher-reward').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}
renderReward();window.addEventListener('storage',e=>{if(e.key===progressKey){try{const raw=JSON.parse(e.newValue||'[]');if(Array.isArray(raw))raw.filter(x=>missionIds.includes(x)).forEach(x=>missions.add(x));}catch(_){}renderReward();}else if(e.key==='evagelak-edulab-badges-v1')renderReward();});
