/* Three WeDo programs, their original image tiles, the model simulator and a debugger. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const page=$('lab-page'),opts=page.dataset,{game,badge,key}=opts;
const api=window.WeDoStage,badges=window.EduLabBadges;
const labels=['build','simulate','debug'],reduced=matchMedia('(prefers-reduced-motion:reduce)');
const model={
 basket:{
  title:'Πέτυχε τρία καλάθια',task:'Περίμενε να έρθει το πράσινο καλάθι στη φωτεινή λωρίδα. Σούταρε και παρατήρησε την ένδειξη του αισθητήρα.',
  build:'Σύνθεσε τον βρόχο που μετρά τις επιτυχίες. Ο κινητήρας παίρνει πρώτα φορά και έπειτα ισχύ.',
  fixed:'Έναρξη και σκορ 0 πριν από τον βρόχο. Βάλε τις έξι εντολές μέσα στην επανάληψη.',
  plan:['turn','power','wait','sound','add','light'],pool:['add','wait','light','power','turn','sound'],
  height:153,tiles:{turn:[185,256,'Φορά'],power:[256,327,'Ισχύς 1'],wait:[327,398,'Αναμονή'],sound:[398,469,'Ήχος 12'],add:[469,539,'Πόντος'],light:[539,610,'Φως']},
  bug:'Μπαίνουν τρία καλάθια και η οθόνη γράφει συνέχεια 1. Μετακίνησε την εντολή μηδενισμού και δοκίμασε πάλι.'
 },
 scorpion:{
  title:'Σταμάτησε την ουρά στο σημάδι',task:'Πλησίασε το χέρι για να ξεκινήσει η ουρά. Απομάκρυνέ το όταν η άκρη της φτάσει στην πράσινη ζώνη.',
  build:'Φτιάξε τον κύκλο που ξεκινά και σταματά την ουρά με δύο αλλαγές απόστασης. Θα χρειαστείς δύο αναμονές.',
  fixed:'Η έναρξη και ο βρόχος είναι έτοιμα. Ο ήχος ακούγεται μόλις σταματήσει ο κινητήρας.',
  plan:['wait','power','turn','wait','stop','sound'],pool:['turn','stop','sound','wait','power'],
  height:156,tiles:{wait:[124,204,'Αναμονή'],power:[204,284,'Ισχύς 6'],turn:[284,364,'Φορά'],stop:[444,525,'Στοπ'],sound:[525,604,'Ήχος 20']},
  bug:'Η ουρά σταματά μόνη της ενώ το χέρι μένει ακίνητο. Ρύθμισε τη δεύτερη αναμονή ώστε να σταματά μόνο με νέα μεταβολή απόστασης.'
 },
 'jet-fighter':{
  title:'Οργάνωσε την απογείωση',task:'Ρύθμισε την ισχύ και τους κύκλους σύμφωνα με το πρόγραμμα. Πάτησε εκκίνηση και παρατήρησε πότε σταματά ο κινητήρας.',
  build:'Μετά το 3, 2, 1, άναψε τα χρώματα 6, 7, 9. Βάλε μια αναμονή ανάμεσα στα χρώματα και κλείσε τον κύκλο με τον ήχο.',
  fixed:'Ο κινητήρας και η αντίστροφη μέτρηση είναι έτοιμα. Συμπλήρωσε το υπόλοιπο του βρόχου.',
  plan:['six','wait','seven','wait','nine','sound'],pool:['sound','seven','wait','nine','six'],
  height:104,tiles:{six:[312,359,'Φως 6'],seven:[407,454,'Φως 7'],nine:[501,549,'Φως 9'],wait:[359,407,'Παύση 0,5″'],sound:[549,597,'Ήχος 20']},
  bug:'Ο κινητήρας σταματά μετά τον πρώτο κύκλο και τα φώτα συνεχίζουν. Μετακίνησε το μπλοκ «Στοπ» για να ολοκληρώσει και τους τρεις κύκλους.'
 }
}[game];
const done=new Set();let persistent=true;
function restore(){
 try{const values=JSON.parse(localStorage.getItem(key)||'[]');
 if(Array.isArray(values))values.filter(k=>labels.includes(k)).forEach(k=>done.add(k));}
 catch{persistent=false}
}
function display(){
 const has=badges?.unlocked(badge)||false;
 api.update(done,has||done.size===3,persistent);
 const line=$('storage-note');
 line.hidden=persistent&&(!has||done.size===3);
 line.textContent=persistent?'Η κάρτα είναι ήδη στο άλμπουμ σου. Μπορείς να δοκιμάσεις τις τρεις αποστολές.':'Η πρόοδος θα διατηρηθεί μόνο για αυτή την επίσκεψη.';
 for(const id of ['next','forward'])$(id).textContent=done.size===3?'Δες την κάρτα':'Συνέχεια';
}
function finish(id){
 restore();done.add(id);
 try{localStorage.setItem(key,JSON.stringify([...done]))}catch{persistent=false}
 if(done.size===3&&!badges?.unlocked(badge)&&!badges?.award(badge,3,3)){persistent=false;showLocalReward()}
 display();
}
function showLocalReward(){
 const box=$('progress-sheet');
 if(!box.querySelector('.local-card')){
  const link=document.createElement('a');
  link.href='../../../../assets/images/cards/'+game+'-level2.webp';
  link.download=game+'-level2.webp';link.className='local-card sheet-link';
  link.textContent='Λήψη κάρτας';
  const face=document.createElement('img');face.src=link.href;face.alt=model.title+' · LEVEL 2';face.style.marginBlock='12px';
  box.append(face,link);
 }
 box.querySelector('a[href*="badges/"]').hidden=true;
 if(!box.open)$('reward').click();
}
function advance(){
 const next=labels.find(k=>!done.has(k));
 if(next)api.go(next);
 else if(badges?.unlocked(badge))location.href=$('progress-sheet').querySelector('a').href;
 else showLocalReward();
}
function note(id,text,state=''){
 $(id).textContent=text;$(id).dataset.result=state;
}
window.addEventListener('storage',e=>{if(e.key===key||e.key==='evagelak-edulab-badges-v1'){restore();display()}});
window.addEventListener('pageshow',()=>{restore();display()});
$('forward').onclick=$('next').onclick=advance;
$('build-task').textContent=model.build;
$('fixed').textContent=model.fixed;
$('sim-title').textContent=model.title;
$('sim-task').textContent=model.task;
$('bug-task').textContent=model.bug;
let line=[],solved=false;
// viewBox coordinates are relative to the authentic workshop program scaled to 700 units.
function tile(code,position,available){
 const el=document.createElement('button');el.className='tile';el.type='button';
 if(code){
  const [x,x2,name]=model.tiles[code];
  const w=x2-x,top=game==='jet-fighter'?22:28;
  el.innerHTML=`<svg style="aspect-ratio:${w}/${model.height-top}" viewBox="${x} ${top} ${w} ${model.height-top}" aria-hidden="true" focusable="false"><image href="${opts.program}" width="700" height="${model.height}" preserveAspectRatio="none"/></svg><span>${name}</span>`;
  if(position===undefined){
   el.disabled=!available;el.dataset.block=code;
   el.setAttribute('aria-label',name+' · απομένουν '+available);
   if(available>1)el.insertAdjacentHTML('beforeend',`<span class="repeat-use">×${available}</span>`);
   el.onclick=()=>{line.push(code);renderLine();const next=$('parts').querySelector('button:not(:disabled)')||$('check');next.focus({preventScroll:true})};
  }else{
   el.insertAdjacentHTML('beforeend',`<span class="num">${position+1}</span>`);
   el.setAttribute('aria-label',`Αφαίρεση εντολής ${position+1}, ${name}`);
   el.onclick=()=>{line.splice(position,1);renderLine();$('parts').querySelector('[data-block="'+code+'"]').focus({preventScroll:true})};
  }
 }else{el.disabled=true;el.textContent=position+1}
 return el;
}
function renderLine(){
 solved=false;
 const left=k=>model.plan.filter(v=>v===k).length-line.filter(v=>v===k).length;
 $('parts').replaceChildren(...model.pool.map(code=>tile(code,undefined,left(code))));
 $('line').replaceChildren(...model.plan.map((_,i)=>tile(line[i],i)));
 $('capacity').textContent=line.length+' / '+model.plan.length;
 $('check').textContent='Έλεγχος';$('check').disabled=line.length<model.plan.length;
 note('build-note',line.length===model.plan.length?'Πάτησε «Έλεγχος» για να εκτελέσεις τη σειρά.':'');
}
$('clear').onclick=()=>{line=[];renderLine()};
$('check').onclick=()=>{
 if(solved)return advance();
 const wrong=model.plan.findIndex((k,i)=>line[i]!==k);
 if(wrong!==-1){
  $('line').children[wrong].classList.add('wrong');
  note('build-note',`Στη θέση ${wrong+1} χρειάζεται «${model.tiles[model.plan[wrong]][2]}». Έλεγξε τη σειρά από εκεί και μετά.`,'bad');return;
 }
 solved=true;finish('build');
 for(const el of $('line').children)el.classList.add('correct');
 note('build-note','Η σειρά είναι σωστή. Ο βρόχος ολοκληρώθηκε!','good');
 $('check').textContent=done.size===3?'Δες την κάρτα':'Συνέχεια';
};
renderLine();
const debug={
 basket:{label:'Μηδενισμός σκορ',choices:['Μέσα στον βρόχο','Πριν από τον βρόχο','Μετά από κάθε πόντο'],answer:1,explain:'Με τον μηδενισμό στην αρχή οι πόντοι προστίθενται στο προηγούμενο σκορ.',bad:'Το σκορ πρέπει να διατηρείται από το ένα καλάθι στο επόμενο.',trace:v=>[1,2,3].map(i=>['Καλάθι '+i,'Σκορ '+(v===1?i:v===2?0:1),v===2||v===0&&i>1])},
 scorpion:{label:'Δεύτερη αναμονή',choices:['Χρόνος 1″','Χρόνος 2″','Μεταβολή απόστασης'],answer:2,explain:'Η δεύτερη αναμονή διατηρεί την κίνηση μέχρι να αλλάξει ξανά η απόσταση.',bad:'Ο χρόνος περνά ακόμη και με ακίνητο χέρι. Χρειάζεσαι ένδειξη από τον αισθητήρα.',trace:v=>[['Πλησιάζω','Ισχύς 6',false],['Ακίνητο χέρι για 3″',v===2?'Κίνηση':'Σταμάτημα',v!==2],['Απομακρύνομαι',v===2?'Στοπ και ήχος 20':'Νέος κύκλος',v!==2]]},
 'jet-fighter':{label:'Θέση της εντολής «Στοπ»',choices:['Στο τέλος κάθε κύκλου','Μετά τον βρόχο','Πριν από τον βρόχο'],answer:1,explain:'Με το «Στοπ» έξω από τον βρόχο ο κινητήρας κινείται και στους τρεις κύκλους.',bad:'Η εκκίνηση του κινητήρα βρίσκεται πριν από τον βρόχο. Η διακοπή του πρέπει να εκτελεστεί μία φορά στο τέλος.',trace:v=>[1,2,3].map(i=>{const off=v===2||v===0&&i>1;return ['Κύκλος '+i,off?'Ακίνητος':i===3?'Κίνηση και στοπ':'Κίνηση',off]})}
}[game];
function choice(el,id,label,options){
 el.insertAdjacentHTML('beforeend',`<label class="input-row">${label}<select id="${id}">${options.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select></label>`);
 return $(id);
}
const fix=choice($('bug-control'),'patch',debug.label,debug.choices);
function trace(value){
 $('trace').innerHTML=debug.trace(value).map(([label,result,err])=>`<div class="${err?'bad':''}"><span>${label}</span><b>${result}</b></div>`).join('');
}
fix.onchange=()=>{note('debug-note','Δοκίμασε τη νέα ρύθμιση.');$('next').hidden=true};
trace(0);
$('test').onclick=()=>{
 const value=Number(fix.value),correct=value===debug.answer;
 trace(value);note('debug-note',correct?debug.explain:debug.bad,correct?'good':'bad');
 $('next').hidden=!correct;
 if(correct)finish('debug');
};


// The models below illustrate program states. The actual build and program stay available in the guide.
const basket=game==='basket',jet=game==='jet-fighter';
const svg=(body,name)=>`<svg role="img" aria-label="${name}" viewBox="0 0 640 325" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0a1e3d"/><stop offset="1" stop-color="#14556a"/></linearGradient>
 <linearGradient id="metal" x2=".35" y2="1"><stop stop-color="#f2fcff"/><stop offset=".6" stop-color="#cce9f5"/><stop offset="1" stop-color="#7da6bf"/></linearGradient>
 <linearGradient id="green" x2="0" y2="1"><stop stop-color="#d8ff50"/><stop offset="1" stop-color="#6fbe26"/></linearGradient>
 <radialGradient id="ballShine" cx=".28" cy=".2" r=".83"><stop stop-color="#ffc067"/><stop offset=".57" stop-color="#ff8324"/><stop offset="1" stop-color="#ba390a"/></radialGradient>
 <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#7eeaff" opacity=".14"/></pattern>
</defs><rect width="640" height="325" fill="url(#sky)"/><rect width="640" height="325" fill="url(#grid)"/>${body}</svg>`;
const marks=(n,body)=>Array.from({length:n},(_,i)=>body(i)).join('');
function court(){return svg(`
 <path d="M270 0H370V325H270Z" fill="#55ffe1" opacity=".12"/>
 <path d="M269 0V325M371 0V325" stroke="#6bfff1" opacity=".51" stroke-dasharray="6 7"/>
 <path d="M0 216H640M0 219H640V325H0Z" fill="#092543" stroke="#3b7283" stroke-width="2"/>
 <g fill="none" stroke="#438092" stroke-width="3"><path d="M190 219L123 325M450 219L517 325"/><ellipse cx="320" cy="275" rx="89" ry="31"/><path d="M0 277H640"/></g>
 <path d="M26 44H614" stroke="#03132e" stroke-width="15" stroke-linecap="round"/><path d="M28 42H612" stroke="#85a6b8" stroke-width="4" stroke-linecap="round"/>
 <g id="basket-model">
 <rect x="-16" y="46" width="32" height="53" fill="#5b8299"/><rect x="-32" y="34" width="64" height="21" rx="6" fill="url(#metal)"/>
 <rect x="-65" y="75" width="130" height="63" rx="24" fill="url(#green)" stroke="#cefa43" stroke-width="4"/>
 ${[-37,37].map(x=>`<circle cx="${x}" cy="76" r="20" fill="#acde2f"/><circle cx="${x}" cy="76" r="15" fill="white"/><circle cx="${x}" cy="80" r="9" fill="#102442"/><circle cx="${x-3}" cy="76" r="3" fill="white"/>`).join('')}
 <path d="M-21 99 Q0 118 21 99" stroke="#194f39" stroke-width="5" stroke-linecap="round" fill="none"/>
 <path d="M-49 140L-32 192H32L49 140 M-42 161H42M-38 176H38 M-33 140L-12 191M-12 140L12 191M12 140L-12 191M33 140L12 191" stroke="#cbf6fe" stroke-width="3" fill="none"/>
 <ellipse cx="0" cy="137" rx="53" ry="9" fill="#061b32" stroke="#ff9d35" stroke-width="8"/>
 <rect id="sensor" x="48" y="142" width="14" height="26" rx="3" fill="#6bcdf8"/></g>
 <ellipse cx="320" cy="298" rx="33" ry="6" fill="#041220" opacity=".8"/>
 <g id="ball"><circle r="23" fill="url(#ballShine)"/><path d="M-22 0H22M0 -22V22M-16 -16Q-2 0 -16 16M16 -16Q2 0 16 16" stroke="#682d18" stroke-width="2.7" fill="none"/></g>`,'Κινούμενο καλάθι με πράσινο στόχο. Η μπάλα ξεκινά από το κέντρο.')}
function tail(){return svg(`
 <path d="M111 221A213 213 0 0 1 529 221" stroke="#527b91" fill="none" stroke-width="9" stroke-linecap="round"/>
 <path d="M398 67A213 213 0 0 1 479 125" fill="none" stroke="#4fe09c" stroke-width="28" stroke-linecap="round"/>
 <path d="M398 67A213 213 0 0 1 479 125" fill="none" stroke="#c0ffdc" stroke-width="3" stroke-dasharray="6 5"/>
 <ellipse cx="320" cy="295" rx="147" ry="14" fill="#071d34"/>
 ${[-1,1].map(s=>`<g transform="translate(320 258) scale(${s} 1)" stroke-linejoin="round" stroke-linecap="round" fill="none">
 <path d="M32 10L78 3 98 32M47 4L91 -15 123 26" stroke="#9cc8d8" stroke-width="13"/>
 <path d="M53 -1L129 -34 147 -70" stroke="#11bad7" stroke-width="17"/><path d="M135 -42L174 -70 168 -95M135 -42L115 -80 126 -99" stroke="#badd29" stroke-width="13"/></g>`).join('')}
 <g id="tail"><path d="M320 260V179L306 115 320 60" fill="none" stroke="#334862" stroke-width="27" stroke-linejoin="round"/>
 ${[245,211,177,142,107,74].map((y,i)=>`<g transform="translate(${320-(i===3||i===4?11:0)} ${y})"><rect x="-17" y="-15" width="34" height="30" rx="8" fill="${i%2?'#19bad8':'url(#metal)'}"/><circle r="7" fill="#153d55"/></g>`).join('')}
 <path d="M306 60L312 38 320 25 334 60Z" fill="#ffb63e"/><circle cx="320" cy="47" r="10" fill="#ffe65f" stroke="#f59b2c" stroke-width="3"/></g>
 <rect x="260" y="226" width="120" height="62" rx="26" fill="url(#green)"/><path d="M287 233H353V251H287Z" fill="#256182"/>
 <circle cx="297" cy="261" r="13" fill="#fff"/><circle cx="343" cy="261" r="13" fill="#fff"/><circle cx="299" cy="263" r="7" fill="#071b32"/><circle cx="341" cy="263" r="7" fill="#071b32"/>`,'Κινούμενη ουρά και πράσινη ζώνη στα δεξιά του τόξου')}
function runway(){return svg(`
 <path d="M0 192L0 122 73 100 189 146 290 113 383 130 484 96 640 130V192Z" fill="#1c5269"/>
 <path d="M0 167H640V325H0Z" fill="#0b3145"/><path d="M262 167H378L540 325H100Z" fill="#14293b" stroke="#9fc5d3" stroke-width="3"/>
 ${marks(7,i=>`<path d="M${320-61-i*24} ${169+23*i}h-11 M${320+61+i*24} ${169+23*i}h11" stroke="#ffd971" stroke-width="5" stroke-linecap="round"/>`)}
 <path d="M320 169V325" stroke="white" opacity=".6" stroke-dasharray="15 18" stroke-width="4"/>
 <g id="airplane"><path d="M320 93L345 168 461 224 461 242 345 218 344 247 379 272 379 284 320 270 261 284 261 272 296 247 295 218 179 242 179 224 295 168Z" fill="url(#metal)" stroke="#2f7894" stroke-width="3" stroke-linejoin="round"/>
 <path d="M320 91Q355 183 334 265H306Q285 183 320 91" fill="#b4e33e"/>
 <path d="M320 129Q341 161 332 196L320 202 308 196Q299 161 320 129" fill="#0d6087" stroke="#55ebfb" stroke-width="3"/>
 <path d="M202 216V237M438 216V237" stroke="#ffab23" stroke-width="14"/>
 <rect x="306" y="253" width="28" height="18" rx="3" fill="#415774"/><path id="engine" d="M309 272L320 314 331 272" fill="#ffcf46" opacity="0"/></g>
 <g fill="#071932" stroke="#497fa3" stroke-width="2"><rect x="24" y="21" width="132" height="88" rx="13"/><rect x="484" y="21" width="132" height="88" rx="13"/></g>
 <g fill="#b9dae8" font-size="16" font-weight="700" text-anchor="middle"><text x="90" y="46">ΟΘΟΝΗ</text><text x="550" y="46">LED</text></g>
 <text x="90" y="94" fill="#ffe056" text-anchor="middle" id="countdown" font-weight="800" font-size="46">–</text>
 <circle cx="550" cy="77" r="20" id="lamp" fill="#335b72"/><text x="550" y="85" text-anchor="middle" id="lamp-digit" font-size="23" font-weight="900" fill="#08203c"></text>`,'Διάδρομος απογείωσης με αντίστροφη μέτρηση, κινητήρα και φωτισμό')}
$('picture').innerHTML=basket?court():jet?runway():tail();
let audio=null,sound=false;
$('mute').onclick=()=>{
 try{
  audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
  sound=!sound;
  $('mute').textContent=sound?'Ήχος ανοιχτός':'Ήχος κλειστός';
  $('mute').setAttribute('aria-pressed',String(sound));
 }catch{$('mute').hidden=true}
};
function beep(pitch){
 if(!audio||!sound)return;
 const tone=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
 tone.frequency.value=pitch;gain.gain.setValueAtTime(.055,now);gain.gain.exponentialRampToValueAtTime(.001,now+.22);
 tone.connect(gain);gain.connect(audio.destination);tone.start();tone.stop(now+.24);
}
function range(id,label,value,max){
 $('controls').insertAdjacentHTML('beforeend',`<label class="input-row">${label}<output id="${id}-number">${value}</output><input type="range" min="1" max="${max}" id="${id}" value="${value}"></label>`);
 $(id).oninput=()=>{$(id+'-number').textContent=$(id).value;restart()};
}
const act=$('act'),status=$('event'),out=$('readout');
const colors=['#d44cbb','#ae71f2','#51a7fa','#61e4fc','#30ceae','#58cf61','#f7dc43','#ff922b','#ff5555'];
function light(n){
 const c=colors[n-1]||'#45667e';
 $('light').style.background=c;$('light').style.boxShadow=n?'0 0 18px '+c:'';
 if(jet){$('lamp').setAttribute('fill',c);$('lamp-digit').textContent=n||''}
}
function action(text,disabled=false){act.disabled=disabled;act.textContent=text}
let raf=0,stamp=0,phase='idle',clock=0,shots=0,elapsed=0,stage=0,angle=-62,center=159,shotTime=-1,hit=false;
const manual=()=>!jet&&$('steps-mode').checked;
if(jet){range('power','Ισχύς κινητήρα',6,10);range('cycles','Κύκλοι φωτός',1,5)}
else{
 $('controls').innerHTML=`<label class="input-row">Βήμα βήμα<input type="checkbox" id="steps-mode"></label><button class="soft" type="button" id="step">Ένα βήμα</button>`;
 $('steps-mode').checked=reduced.matches;
 $('steps-mode').onchange=restart;
 $('step').onclick=()=>{
  if(phase!=='run')return;
  clock+=basket?400:480;position();
 };
}
function feedback(text,state){note('sim-note',text,state)}
function position(){
 if(basket){
  center=320-194*Math.cos(Math.PI*clock/3200);
  $('basket-model').setAttribute('transform','translate('+center+' 0)');
  status.textContent=Math.abs(center-320)<=50?'Στη λωρίδα · σούταρε!':center<320?'Καλάθι αριστερά':'Καλάθι δεξιά';
 }else{
  angle=-62*Math.cos(Math.PI*clock/2880);
  $('tail').setAttribute('transform','rotate('+angle+' 320 260)');
  status.textContent=angle>=22&&angle<=49?'Στην πράσινη ζώνη':angle<22?'Πριν από το σημάδι':'Μετά το σημάδι';
 }
}
function stop(){cancelAnimationFrame(raf);raf=0;stamp=0}
function start(){if(!raf&&!document.hidden&&!$('simulate').hidden&&phase==='run')raf=requestAnimationFrame(tick)}
function restart(){
 stop();phase='idle';stage=clock=shots=elapsed=0;shotTime=-1;hit=false;
 $('forward').hidden=true;light(0);feedback('');
 if(jet){
  out.textContent='0 κύκλοι';status.textContent='Ο κινητήρας είναι ακίνητος';
  $('countdown').textContent='–';$('engine').setAttribute('opacity','0');
  $('power').disabled=$('cycles').disabled=false;
  action('Εκκίνηση');
 }else{
  $('step').hidden=!manual();$('step').disabled=true;position();
  if(basket){
   $('ball').setAttribute('transform','translate(320 270)');$('sensor').setAttribute('fill','#6bcdf8');
   out.textContent='Σκορ 0 / 3';action('Έναρξη αγώνα');
  }else{
   status.textContent='Πρώτη αναμονή';out.textContent='Κινητήρας εκτός';action('Πλησίασε το χέρι');
  }
  feedback(manual()?'Μετά την έναρξη πάτησε «Ένα βήμα» για κάθε μετακίνηση.':'Μπορείς να επιλέξεις «Βήμα βήμα» για κίνηση χωρίς χρονικό όριο.');
 }
}
function end(success,message){
 phase='end';stop();
 if(!jet)$('step').disabled=true;
 else{$('power').disabled=$('cycles').disabled=false;$('engine').setAttribute('opacity','0')}
 action('Ξανά');feedback(message,success?'good':'bad');
 if(success){finish('simulate');$('forward').hidden=false}
}
function advanceJet(){
 const cycles=Number($('cycles').value),power=Number($('power').value);
 const index=Math.floor(elapsed/2400);
 if(index>=cycles){
  const success=cycles===3&&power===10;
  status.textContent='Τέλος βρόχου · Στοπ';
  out.textContent=cycles===1?'1 κύκλος':cycles+' κύκλοι';
  end(success,success?'Ισχύς 10, τρεις κύκλοι και μία διακοπή στο τέλος. Έτοιμο!':power!==10?'Δες την τιμή στο πράσινο μπλοκ με τον κινητήρα πριν από τον βρόχο.':'Δες τον αριθμό κάτω από το κίτρινο μπλοκ επανάληψης.');
  return;
 }
 const ms=elapsed%2400;
 const newStage=6*index+(ms<320?0:ms<640?1:ms<960?2:ms<1460?3:ms<1960?4:5);
 if(newStage===stage)return;
 stage=newStage;
 out.textContent='Κύκλος '+(index+1)+' / '+cycles;
 const i=stage%6;
 if(i<3){$('countdown').textContent=3-i;status.textContent='Ισχύς '+power+' · Μέτρηση '+(3-i)}
 else{
  const c=[6,7,9][i-3];
  light(c);status.textContent='Φως '+c+(i===5?' · Ήχος 20':' · Αναμονή 0,5″');
  if(i===5)beep(740);
 }
}
function tick(now){
 raf=0;
 const dt=stamp?Math.min(96,now-stamp):0;stamp=now;
 if(phase!=='run'||document.hidden||$('simulate').hidden)return;
 if(jet){elapsed+=dt;advanceJet()}
 else if(basket&&shotTime>=0){
  shotTime+=dt;
  const t=Math.min(1,shotTime/(reduced.matches?210:710));
  const y=270-550*t+440*t*t;
  $('ball').setAttribute('transform','translate(320 '+y+') rotate('+(t*270)+')');
  if(t===1){
   shotTime=-1;stamp=0;
   if(hit){
    shots++;light(shots);beep(520+shots*90);$('sensor').setAttribute('fill','#f9ff8a');
    out.textContent='Σκορ '+shots+' / 3';
    feedback('Ανίχνευση! Ήχος 12 και ένας πόντος.','good');
    if(shots>=3){status.textContent='Σκορ 3 · LED 3';end(true,'Μπράβο! Τρεις ανιχνεύσεις, τρεις πόντοι. Ο μετρητής ξεκίνησε μόνο μία φορά από το μηδέν.');return}
   }else feedback('Η μπάλα πέρασε δίπλα. Το σκορ μένει ίδιο. Δοκίμασε όταν το καλάθι μπει στη λωρίδα.','bad');
   $('ball').setAttribute('transform','translate(320 270)');action('Σούταρε');$('step').disabled=false;
   clock=shots%2?3200:0;position();
  }
 }else if(!manual()){clock+=dt;position()}
 if(jet||!manual()||shotTime>=0)start();
}
act.onclick=()=>{
 if(phase==='end')return restart();
 if(phase==='idle'){
  phase='run';
  if(jet){
   $('power').disabled=$('cycles').disabled=true;$('engine').setAttribute('opacity',Number($('power').value)/10);
   action('Σε λειτουργία',true);stage=-1;advanceJet();feedback('Παρακολούθησε τα τρία χρώματα στον πίνακα LED.');
  }else{
   $('step').disabled=false;position();action(basket?'Σούταρε':'Απομάκρυνε το χέρι');
   if(!basket)out.textContent='Ισχύς 6';
   feedback(manual()?'Προχώρησε με «Ένα βήμα» μέχρι το σημάδι.':basket?'Στόχευσε το κέντρο του διαδρόμου.':'Δεύτερη αναμονή. Ο κινητήρας συνεχίζει.');
  }
  if(jet||!manual())start();
 }else if(basket){
  if(shotTime>=0)return;
  hit=Math.abs(center-320)<=50;shotTime=0;
  action('Βολή…',true);$('step').disabled=true;
  $('sensor').setAttribute('fill','#6bcdf8');status.textContent='Έλεγχος βολής';start();
 }else if(!jet){
  const onMark=angle>=22&&angle<=49;out.textContent='Στοπ · Ήχος 20';beep(740);
  end(onMark,onMark?'Σωστά! Η πρώτη αλλαγή ξεκίνησε την κίνηση και η δεύτερη τη σταμάτησε.':'Ο κινητήρας σταμάτησε έξω από τη ζώνη. Για δοκιμή χωρίς χρονικό όριο επίλεξε «Βήμα βήμα».');
 }
};
$('again').onclick=restart;
page.addEventListener('wedo:mission',e=>{if(e.detail!=='simulate'&&phase==='run')restart()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});
window.addEventListener('pagehide',stop);
window.addEventListener('pageshow',start);
restart();restore();display();api.initial();
})();
