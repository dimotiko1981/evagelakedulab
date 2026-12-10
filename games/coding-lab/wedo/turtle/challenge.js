'use strict';
const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('[data-tab]')];
function show(id){tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.tab===id)));['build','simulate','debug'].forEach(k=>$(k).hidden=k!==id);}
tabs.forEach(t=>t.onclick=()=>show(t.dataset.tab));document.querySelectorAll('[data-go]').forEach(t=>t.onclick=()=>show(t.dataset.go));
const labels={power:'Ισχύς κινητήρα 5',first:'Motor This Way — αρχική φορά',approach:'Αναμονή μέχρι να μειωθεί η απόσταση',reverse:'Motor That Way — αντίθετη φορά',duration:'Λειτουργία κινητήρα για 4 δευτ.',pause:'Αναμονή 1 δευτ.'};
const correct=['power','first','approach','reverse','duration','pause'],shuffled=['reverse','pause','power','duration','approach','first'];let order=[];
function makeBlock(id,placed,i){const b=document.createElement('button');b.type='button';b.className='block-choice';b.dataset.block=id;b.setAttribute('aria-label',(placed?'Αφαίρεσε: ':'Πρόσθεσε: ')+labels[id]);if(placed){const n=document.createElement('span');n.className='step-number';n.textContent='Βήμα '+(i+1);b.append(n);}const v=document.createElement('span');v.className='block-viewport';const im=document.createElement('img');im.src='blocks/'+id+'.webp';im.alt='';v.append(im);b.append(v);const label=document.createElement('span');label.className='block-label';label.textContent=labels[id];b.append(label);b.onclick=()=>{order=placed?order.filter(k=>k!==id):[...order,id];renderBuild();};return b;}
function renderBuild(){$('pool').replaceChildren(...shuffled.filter(k=>!order.includes(k)).map(k=>makeBlock(k,false)));$('stack').replaceChildren(...order.map((k,i)=>makeBlock(k,true,i)));if(!order.length){const p=document.createElement('p');p.className='empty-stack';p.textContent='Πρόσθεσε την πρώτη εντολή.';$('stack').append(p);}$('count').textContent=order.length+'/6';$('check').disabled=order.length!==6;$('build-feedback').textContent='';$('to-sim').hidden=true;}
$('check').onclick=()=>{const good=order.join()===correct.join();$('build-feedback').dataset.correct=String(good);$('build-feedback').textContent=good?'Σωστά! Έφτιαξες την ακολουθία του πραγματικού προγράμματος.':'Η σειρά δεν είναι σωστή. Έλεγξε πότε ορίζεται η ισχύς, πότε περιμένει ο αισθητήρας και πότε αλλάζει η φορά.';$('to-sim').hidden=!good;if(good)completeMission('build');};$('reset-build').onclick=()=>{order=[];renderBuild();};$('to-sim').onclick=()=>show('simulate');$('zoom-blocks').onclick=()=>{const on=document.body.classList.toggle('block-zoom');$('zoom-blocks').setAttribute('aria-pressed',String(on));$('zoom-blocks').textContent=on?'Κανονικό μέγεθος blocks':'Μεγέθυνση blocks';};renderBuild();
// Guided, one-cycle simulation. Pause before revealing the reaction to make a prediction.
const simStates={
 idle:{step:0,title:'Ξεκίνα τη χελώνα',note:'Πάτησε Έναρξη για να ενεργοποιήσεις τον κινητήρα.',power:0,dir:'Στάση',sensor:'Ελεύθερη διαδρομή'},
 moving:{step:1,title:'Βάλε ένα εμπόδιο',note:'Ο κινητήρας λειτουργεί με ισχύ 5. Τώρα πλησίασε ένα αντικείμενο στον αισθητήρα.',power:5,dir:'Αρχική φορά',sensor:'Ελεύθερη διαδρομή'},
 predict:{step:2,title:'Τι θα κάνει τώρα η χελώνα;',note:'Ο αισθητήρας εντόπισε προσέγγιση. Πρόβλεψε την επόμενη εντολή του προγράμματος.',power:5,dir:'Αρχική φορά · πρόβλεψη',sensor:'Εντόπισε προσέγγιση'},
 reverse:{step:3,title:'Η χελώνα αλλάζει φορά!',note:'Παρατήρησε την αντίθετη φορά του κινητήρα για 4 δευτερόλεπτα.',power:5,dir:'Αντίθετη φορά',sensor:'Εντόπισε προσέγγιση'},
 pause:{step:3,title:'Αναμονή 1 δευτερολέπτου',note:'Η χρονισμένη λειτουργία ολοκληρώθηκε. Το πρόγραμμα περιμένει πριν επαναλάβει τον κύκλο.',power:0,dir:'Στάση',sensor:'Εμπόδιο στη διαδρομή'},
 done:{step:3,title:'Αποστολή ολοκληρώθηκε',note:'Έκανες τη σωστή πρόβλεψη και δοκίμασες έναν κύκλο του προγράμματος.',power:0,dir:'Τέλος προσομοίωσης',sensor:'Ο κύκλος ολοκληρώθηκε'}
};
let simPhase='idle',remaining=0,simTimer=null;
function cancelSim(){if(simTimer!==null){clearInterval(simTimer);simTimer=null;}}
function drawSim(){const s=simStates[simPhase];$('test-scene').dataset.phase=simPhase;$('phase').textContent=s.title;$('sim-note').textContent=s.note;$('motor-power').textContent=s.power+'/10';$('motor-dir').textContent=s.dir;$('test-sensor').textContent=s.sensor;$('timer').textContent=remaining?remaining+' δευτ. απομένουν':'';$('start-sim').hidden=simPhase!=='idle';$('test-place').hidden=simPhase!=='moving';$('test-predict').hidden=simPhase!=='predict';$('test-result').hidden=simPhase!=='done';$('restart').hidden=simPhase==='idle';document.querySelectorAll('[data-test-step]').forEach(x=>{const n=Number(x.dataset.testStep);x.classList.toggle('is-done',n<s.step||simPhase==='done');if(n===s.step)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');});}
function changeSim(next){cancelSim();simPhase=next;remaining=next==='reverse'?4:next==='pause'?1:0;drawSim();if(next==='done')completeMission('simulate');if(remaining){simTimer=setInterval(()=>{remaining--;if(remaining<=0){changeSim(simPhase==='reverse'?'pause':'done');}else drawSim();},1000);}}
let prediction=null;
const predictionButtons=[...document.querySelectorAll('[data-predict]')];
function resetPrediction(){prediction=null;predictionButtons.forEach(b=>{b.setAttribute('aria-pressed','false');delete b.dataset.result;});$('check-prediction').disabled=true;$('test-feedback').textContent='';delete $('test-feedback').dataset.correct;}
$('start-sim').onclick=()=>changeSim('moving');
$('test-place').onclick=()=>{resetPrediction();changeSim('predict');};
predictionButtons.forEach(b=>b.onclick=()=>{if(simPhase!=='predict')return;prediction=b.dataset.predict;predictionButtons.forEach(x=>{x.setAttribute('aria-pressed',String(x===b));delete x.dataset.result;});$('check-prediction').disabled=false;$('test-feedback').textContent='';delete $('test-feedback').dataset.correct;});
$('check-prediction').onclick=()=>{if(simPhase!=='predict'||!prediction)return;if(prediction!=='reverse'){predictionButtons.find(b=>b.dataset.predict===prediction).dataset.result='wrong';$('test-feedback').dataset.correct='false';$('test-feedback').textContent='Δοκίμασε ξανά! Μετά την αναμονή προσέγγισης ακολουθεί η εντολή για την αντίθετη φορά.';return;}changeSim('reverse');};
$('restart').onclick=()=>{resetPrediction();changeSim('idle');$('start-sim').focus();};drawSim();
let choice=null;const options=[...document.querySelectorAll('[data-choice]')];options.forEach(o=>o.onclick=()=>{choice=Number(o.dataset.choice);options.forEach(x=>{x.setAttribute('aria-pressed',String(x===o));delete x.dataset.result;});$('debug-feedback').textContent='';$('check-debug').disabled=false;});$('check-debug').onclick=()=>{if(choice===null)return;const good=choice===1;options.forEach(o=>{if(Number(o.dataset.choice)===choice)o.dataset.result=good?'correct':'wrong';});$('debug-feedback').dataset.correct=String(good);$('debug-feedback').textContent=good?'Σωστά! Η Μείωση απόστασης ενεργοποιεί την αλλαγή φοράς μόνο όταν πλησιάζει το αντικείμενο.':'Δοκίμασε ξανά. Θέλουμε μόνο προσέγγιση, όχι κάθε μεταβολή ή απομάκρυνση.';if(good)completeMission('debug');};$('retry-debug').onclick=()=>{choice=null;options.forEach(o=>{o.setAttribute('aria-pressed','false');delete o.dataset.result;});$('check-debug').disabled=true;$('debug-feedback').textContent='';};

// Mission progress is separate from the existing album ownership record.
const progressKey='evagelak-edulab-challenge-turtle-v1';
const missionIds=['build','simulate','debug'];
const missionNames={build:'Συνθέτω',simulate:'Δοκιμάζω',debug:'Βρες το λάθος'};
let missions=new Set();let progressSaved=true;let sessionAward=false;
try{const raw=JSON.parse(localStorage.getItem(progressKey)||'[]');if(Array.isArray(raw))missions=new Set(raw.filter(x=>missionIds.includes(x)));}catch(e){progressSaved=false;}
function albumOwns(){return Boolean(window.EduLabBadges?.unlocked('robotic-turtle'));}
function renderReward(){
 const count=missions.size, all=count===missionIds.length;
 if(all&&!albumOwns()&&window.EduLabBadges){window.EduLabBadges.award('robotic-turtle',count,missionIds.length);sessionAward=true;}
 const owned=albumOwns(), earned=owned||sessionAward||all;
 $('reward-count').textContent=count+'/3';$('reward-meter').value=count;
 document.querySelectorAll('[data-reward-step]').forEach(x=>{const done=missions.has(x.dataset.rewardStep);x.classList.toggle('done',done);x.textContent=(done?'✓ ':'○ ')+missionNames[x.dataset.rewardStep];});
 $('reward-status').textContent=earned?(owned?'Η συλλεκτική κάρτα βρίσκεται στο άλμπουμ σου!':'Η κάρτα ξεκλειδώθηκε για αυτή την επίσκεψη.'):'Η συλλεκτική κάρτα είναι κλειδωμένη.';
 if(!progressSaved)$('reward-status').textContent+=' Η πρόοδος δεν μπορεί να αποθηκευτεί σε αυτόν τον browser.';
 $('reward-jump').hidden=!earned;$('turtle-reward').hidden=!earned;
 if(earned){if(!$('reward-image').hasAttribute('src'))$('reward-image').src='../../../../assets/images/cards/robotic-turtle-level2.webp';$('reward-message').textContent=all?'Συγχαρητήρια! Ολοκλήρωσες και τις τρεις αποστολές της Χελώνας.':'Η κάρτα σου είχε ήδη κερδηθεί. Μπορείς να ολοκληρώσεις και το Challenge!';$('reward-storage-note').textContent=owned?'Η κάρτα είναι αποθηκευμένη στο συλλεκτικό άλμπουμ αυτού του browser.':'Δεν ήταν δυνατή η αποθήκευση στο άλμπουμ. Μπορείς να κατεβάσεις την κάρτα τώρα.';}
}
function completeMission(id){if(!missionIds.includes(id))return;const wasAll=missions.size===3;missions.add(id);try{const old=JSON.parse(localStorage.getItem(progressKey)||'[]');if(Array.isArray(old))old.filter(x=>missionIds.includes(x)).forEach(x=>missions.add(x));localStorage.setItem(progressKey,JSON.stringify([...missions]));progressSaved=true;}catch(e){progressSaved=false;}renderReward();if(!wasAll&&missions.size===3){$('turtle-reward').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}
renderReward();window.addEventListener('storage',e=>{if(e.key===progressKey){try{const raw=JSON.parse(e.newValue||'[]');if(Array.isArray(raw))raw.filter(x=>missionIds.includes(x)).forEach(x=>missions.add(x));}catch(_){}renderReward();}else if(e.key==='evagelak-edulab-badges-v1')renderReward();});
