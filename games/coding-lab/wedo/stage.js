/* One shared navigation and progress bar. Each game retains its own saved state. */
(()=>{
 'use strict';
 const by=id=>document.getElementById(id);
 const page=by('lab-page'),game=page.dataset.game;
 const buttons=Array.from(by('missions').querySelectorAll('button'));
 const names=buttons.map(b=>b.querySelector('span').textContent);
 const ids=buttons.map(b=>b.dataset.tab);
 const progress=by('progress-sheet');
 const motion=by('demo-motion'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const samples={
  'trex':['Κίνηση','Παύση 2″','Επανεκκίνηση'],
  'frisbee':['Στόχος','Ανίχνευση','Σκορ +1'],
  'smart-bin':['Ανίχνευση','Άνοιγμα','Κλείσιμο'],
  'forklift':['Εκκίνηση','Ανύψωση','Στάση'],
  'octopus':['Περιστροφή','Τυχαίο φως','Ήχος'],
  'basket':['Σκορ 0','Ανίχνευση','Σκορ +1'],
  'jet-fighter':['Ένδειξη 3','Ένδειξη 2','Ένδειξη 1'],
  'scorpion':['Ανίχνευση','Ισχύς 6','Σταμάτημα']
 };
 const demo=samples[game];
 let seen=true,auto=!reduced.matches,step=0,clock=0,complete=new Set();
 const paint=()=>{
  by('demo-step').textContent=demo[step];
  page.querySelectorAll('.demo-pulses i').forEach((el,i)=>el.classList.toggle('done',i<=step));
 };
 function run(){
  clearInterval(clock);
  motion.textContent=auto?'Ⅱ':'▶';
  motion.setAttribute('aria-label',auto?'Παύση κίνησης':'Αναπαραγωγή κίνησης');
  if(!seen||!auto||document.hidden||page.classList.contains('playing')||page.querySelector('dialog[open]'))return;
  clock=setInterval(()=>{step=(step+1)%3;paint()},1500);
 }
 paint();
 if(window.IntersectionObserver)new IntersectionObserver(items=>{seen=items[0].isIntersecting;run()}).observe(by('intro'));
 motion.onclick=()=>{auto=!auto;run()};
 document.addEventListener('visibilitychange',run);
 window.addEventListener('pagehide',()=>clearInterval(clock));
 window.addEventListener('pageshow',run);
 page.querySelectorAll('dialog.lab-sheet').forEach(dialog=>{
  dialog.querySelector('.sheet-close').onclick=()=>dialog.close();
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close()});
  dialog.addEventListener('close',run);
 });
 page.querySelectorAll('[data-manual]').forEach(btn=>btn.onclick=()=>{by('manual').showModal();run()});
 by('reward').onclick=()=>{progress.showModal();run()};
 function go(id,scroll=true){
  if(!ids.includes(id))return;
  buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.tab===id)));
  ids.forEach(section=>{by(section).hidden=id!==section});
  page.classList.toggle('playing',id==='simulate');
  run();
  if(scroll){
    const title=by(id).querySelector('h2');
    if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
    by('mission-head').scrollIntoView({block:'start',behavior:'instant'});
  }
  page.dispatchEvent(new CustomEvent('wedo:mission',{detail:id}));
 }
 function update(done,earned,saved=true){
  complete=new Set(ids.filter(id=>done.has(id)));
  const count=complete.size;
  by('reward').setAttribute('aria-label','Κάρτα LEVEL '+page.dataset.level+', '+count+' από 3 αποστολές');
  by('reward-label').textContent=earned?'Η κάρτα μου':'Κάρτα LEVEL '+page.dataset.level;
  by('reward-count').textContent=count+'/3';
  by('play').querySelector('span').textContent=count===3?'Παίξε ξανά':count?'Συνέχισε':'Παίξε τώρα';
  by('meter').querySelectorAll('i').forEach((el,i)=>el.classList.toggle('done',i<count));
  by('steps').replaceChildren();
  by('road-note').textContent=(!saved?'Η πρόοδος διατηρείται μόνο σε αυτή την επίσκεψη. ':'')+(earned?'Έχεις κερδίσει την κάρτα σου.':'Ολοκλήρωσε τις 3 αποστολές για να ξεκλειδώσεις την κάρτα.');
  buttons.forEach((b,i)=>{
   const id=ids[i],completed=complete.has(id);
   const label=completed?'✓':'0'+(i+1);
   b.querySelector('b').textContent=label;
   b.setAttribute('aria-label',names[i]+(completed?', ολοκληρώθηκε':''));
   b.classList.toggle('done',completed);
   const next=document.createElement('button');next.textContent=label+'   '+names[i];
   next.classList.toggle('done',completed);
   next.onclick=()=>{progress.close();go(id)};
   by('steps').append(next);
  });
 }
 function initial(){
  const target=location.hash.slice(1);
  if(ids.includes(target))go(target);
  else if(complete.size>0&&complete.size<3)go(ids.find(k=>!complete.has(k)),false);
  run();
 }
 buttons.forEach(btn=>btn.onclick=()=>go(btn.dataset.tab));
 by('play').onclick=()=>go(complete.size&&complete.size<3?ids.find(k=>!complete.has(k)):'simulate');
 window.WeDoStage=Object.freeze({go,update,initial});
})();
