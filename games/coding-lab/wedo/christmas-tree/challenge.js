/* EVAGELAK EDU LAB · WeDo 2.0 · Christmas Lights */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const listen = (id, fn) => $(id).addEventListener('click', fn);
  const preview = document.body.hasAttribute('data-preview');
  const storage = preview ? 'edulab-tree-offline-v1' : 'evagelak-edulab-challenge-wedo-christmas-tree-v1';
  const project = 'christmas-tree';
  const badges = !preview && window.EduLabBadges;
  const missions = ['build', 'simulate', 'debug'];
  const names = ['Συνθέτω', 'Δοκιμάζω', 'Βρες το λάθος'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const done = new Set();
  let active = 'build';
  const missing = () => missions.find(id => !done.has(id));
  function restore() {
    try {
      const saved = JSON.parse(localStorage.getItem(storage) || '[]');
      if (Array.isArray(saved)) missions.forEach(id => { if (saved.includes(id)) done.add(id); });
      if (badges?.unlocked?.(project)) missions.forEach(id => done.add(id));
    } catch { $('save-note').hidden = false; }
  }
  function note(id, text, tone = '') {
    const node = $(id + '-note');
    node.className = 'message ' + tone;
    node.textContent = text;
  }
  function progress() {
    $('reward-count').textContent = done.size + '/3';
    $('reward').setAttribute('aria-label', 'Ασημένια κάρτα LEVEL 2, ' + done.size + ' από 3 αποστολές');
    $('reward-label').textContent = missing() ? 'Κάρτα LEVEL 2' : 'Η κάρτα μου';
    $('start').querySelector('span').textContent = !done.size ? 'Παίξε τώρα' : missing() ? 'Συνέχισε' : 'Παίξε ξανά';
    all('#meter i').forEach((el, i) => el.classList.toggle('done', i < done.size));
    all('#missions button').forEach((el, i) => {
      const complete = done.has(el.dataset.tab);
      el.classList.toggle('done', complete);
      el.querySelector('b').textContent = complete ? '✓' : '0' + (i + 1);
      el.setAttribute('aria-label', names[i] + (complete ? ', ολοκληρώθηκε' : ''));
    });
    ['check', 'sim-next', 'test'].forEach(id => {
      if ($(id).hasAttribute('data-next')) $(id).textContent = missing() ? 'Συνέχεια' : 'Δες την κάρτα';
    });
  }
  function finish(id, action, msg) {
    const first = !done.has(id);
    done.add(id);
    try { localStorage.setItem(storage, JSON.stringify([...done])); }
    catch { $('save-note').hidden = false; }
    note(id, msg, 'good');
    $(action).disabled = false;
    $(action).hidden = false;
    $(action).dataset.next = 'yes';
    progress();
    if (missing()) return;
    if (badges && !badges.unlocked(project)) {
      if (badges.award(project, 3, 3)) return; // the site displays its shared silver reveal
      $('save-note').hidden = false;
    }
    if (first) showPrize();
  }
  function showPrize() {
    const locked = !!missing();
    $('prize').classList.toggle('locked', locked);
    $('prize-title').textContent = locked ? 'Ασημένια κάρτα · LEVEL 2' : 'Κέρδισες την ασημένια κάρτα!';
    $('prize-text').textContent = locked
      ? 'Ολοκλήρωσες ' + done.size + ' από 3 αποστολές. Συνέχισε με την αποστολή «' + names[missions.indexOf(missing())] + '».'
      : 'Χριστουγεννιάτικο Δέντρο · LEVEL 2';
    $('resume').hidden = !locked;
    $('download').hidden = locked;
    $('album').hidden = locked || !badges || !badges.unlocked(project);
    if (!locked) $('download').href = $('front').src;
    $('prize').showModal();
  }
  function advance() { if (missing()) visit(missing(), true); else showPrize(); }
  listen('reward', showPrize);
  listen('resume', () => { $('prize').close(); advance(); });
  function visit(id, scroll) {
    if (id !== active) { resetDemo(); cancelTrace(); }
    active = id;
    $('tree').classList.toggle('playing',id === 'simulate');
    motion();
    missions.forEach(key => { $(key).hidden = id !== key; });
    all('#missions button').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.tab === id)));
    if (scroll) {
      $('title-' + id).focus({preventScroll:true});
      $('mission-head').scrollIntoView({block:'start', behavior:reduced.matches ? 'instant' : 'smooth'});
    }
  }
  listen('start', () => {
    if (!missing()) {
      // Replay clears the board only. Keep the earned card, date and progress.
      $('reset').click();
      $('retry').click();
      $('idle').value = $('turn').value = '4';
      changeReading();
    }
    visit(done.size && missing() ? missing() : 'simulate', true);
  });
  all('[data-tab]').forEach(el => el.addEventListener('click', () => visit(el.dataset.tab, true)));

  // The cutouts are views into the supplied 1672 × 941 program, with no redrawn WeDo artwork.
  const art = {
    wait: [508,122,181,281,'Αναμονή','Αναμονή με τιμή απόστασης'],
    power:[692,123,181,280,'Ισχύς 5','Ισχύς κινητήρα 5'],
    turn: [877,123,180,183,'Στροφή','Αριστερόστροφη περιστροφή'],
    stop: [1246,123,181,183,'Στοπ','Σταμάτημα κινητήρα'],
    send: [264,122,184,281,'Στέλνει «a»','Στέλνει το μήνυμα a'],
    receive:[245,576,218,285,'Λαμβάνει','Λήψη μηνύματος'],
    9:[527,576,183,285,'LED 9','Φως 9'],
    7:[714,576,182,285,'LED 7','Φως 7'],
    5:[901,576,182,285,'LED 5','Φως 5']
  };
  const programArt = 'url("' + $('program').src + '")';
  function piece(key, letter) {
    const [x,y,w,h,caption] = art[key];
    const pic = document.createElement('span');
    pic.className = 'piece';
    pic.setAttribute('aria-hidden', 'true');
    const icon = document.createElement('i');
    const height = 100 * h * 185 / (w * 281);
    Object.assign(icon.style, {
      height: height + '%', top: Math.max(0, (100-height)/2) + '%',
      backgroundImage:programArt, backgroundSize:(1672/w*100)+'% '+(941/h*100)+'%',
      backgroundPosition:(100*x/(1672-w))+'% '+(100*y/(941-h))+'%'
    });
    pic.append(icon);
    if (letter) {
      const value = document.createElement('span');
      value.className = 'letter'; value.textContent = letter;
      icon.append(value);
    }
    const label = document.createElement('span');
    label.textContent = letter ? 'Λαμβάνει «' + letter + '»' : caption;
    return [pic, label];
  }
  // 01 · Reusable sensor wait. A click on a filled position removes just that block.
  const expected = ['wait','power','turn','wait','stop'];
  let seq = Array(5).fill(null), built = false;
  const choices = ['turn','stop','wait','power'];
  const counts = k => expected.filter(x => x === k).length - seq.filter(x => x === k).length;
  function paint() {
    const n = seq.filter(Boolean).length;
    $('count').textContent = n + ' / 5';
    $('check').disabled = n < 5;
    $('reset').disabled = !n;
    if (!built) { $('check').textContent = 'Έλεγχος'; delete $('check').dataset.next; }
    all('#bank button').forEach(b => {
      const k = b.dataset.block, left = counts(k);
      b.disabled = !left;
      b.setAttribute('aria-label', art[k][5] + ', διαθέσιμα ' + left);
      if (k === 'wait') b.querySelector('.qty').textContent = '×' + left;
    });
    all('#slots button').forEach((b,i) => {
      const k = seq[i];
      b.className = 'tile' + (!k ? ' empty' : '') + (i === seq.indexOf(null) ? ' next' : '');
      b.disabled = !k;
      b.setAttribute('aria-label', 'Θέση ' + (i+1) + (k ? ', αφαίρεση, ' + art[k][5] : ', κενή'));
      if (k) b.replaceChildren(...piece(k));
      else b.textContent = i+1;
    });
  }
  function edit() {
    built = false; paint();
    note('build', seq.includes(null) ? 'Πάτησε ένα μπλοκ μέσα στον βρόχο για να το αφαιρέσεις.' : 'Έτοιμος ο βρόχος για έλεγχο.');
  }
  choices.forEach(k => {
    const b = document.createElement('button');
    b.className = 'tile'; b.dataset.block = k; b.append(...piece(k));
    if (k === 'wait') {
      const qty = document.createElement('span'); qty.className='qty'; b.append(qty);
    }
    b.addEventListener('click', () => {
      const i = seq.indexOf(null);
      if (i < 0 || !counts(k)) return;
      const keyboard = b.matches(':focus-visible');
      seq[i] = k; edit();
      if (keyboard && b.disabled) ($('bank').querySelector('button:enabled') || $('check')).focus({preventScroll:true});
    });
    $('bank').append(b);
  });
  expected.forEach((k,i) => {
    const b = document.createElement('button');
    b.dataset.pos = i;
    b.addEventListener('click', () => {
      const removed = seq[i], keyboard = b.matches(':focus-visible');
      seq[i] = null; edit();
      if (keyboard) $('bank').querySelector('[data-block="' + removed + '"]').focus({preventScroll:true});
    });
    $('slots').append(b);
  });
  listen('reset', () => { seq.fill(null); edit(); note('build','Ξεκίνα με το μπλοκ που διαβάζει τον αισθητήρα.'); });
  listen('check', () => {
    if (built) return advance();
    const i = expected.findIndex((k,i) => k !== seq[i]);
    if (i >= 0) {
      const hints = ['Πριν ξεκινήσει ο κινητήρας, περιμένουμε μια πρώτη μέτρηση.','Ρύθμισε την ισχύ πριν δώσεις τη φορά.','Μετά την ισχύ δώσε τη φορά περιστροφής.','Άφησε τον κινητήρα να γυρίζει όσο διαρκεί η δεύτερη αναμονή.','Κλείσε τον κύκλο με τη διακοπή του κινητήρα.'];
      $('slots').children[i].classList.add('wrong');
      note('build','Θέση ' + (i+1) + '. ' + hints[i], 'bad');
    } else {
      built = true;
      finish('build','check','Σωστά! Η πρώτη αναμονή κρατά τον κινητήρα σταματημένο. Στη δεύτερη ο κινητήρας γυρίζει.');
    }
  });
  paint();


  // 02 · Two distance samples per cycle. The time scale is enlarged for observation.
  const led = all('.sequence b');
  const model = document.querySelector('.model');
  const wheel = model.querySelector('.rotor');
  const light = model.querySelector('.spark');
  const clock = document.querySelector('.clock i');
  wheel.style.backgroundImage = 'url("' + model.querySelector('img').src + '")';
  // The actual ornaments and LED were filmed together. Sample their areas
  // independently so that a motor stop never freezes the parallel light loop.
  const filmstrip = $('atlas'), view = $('mechanism'), ctx = view.getContext('2d');
  const sourceW = view.width, sourceH = view.height;
  let loaded = false, previousPos = -1, previousLed = -1;
  function sample(i) {
    ctx.drawImage(filmstrip, i%5*sourceW, Math.floor(i/5)*sourceH, sourceW, sourceH, 0,0,sourceW,sourceH);
  }
  function showDetail(index, code) {
    if (!loaded || previousPos === index && previousLed === code) return;
    previousPos = index; previousLed = code;
    sample(index);
    // The light and its reflections are below the two swinging decorations.
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 237, sourceW, sourceH - 237);
    ctx.clip();
    sample([7,15,18][code]);
    ctx.restore();
  }
  function ready() {
    if (!ctx || filmstrip.naturalWidth !== sourceW*5 || filmstrip.naturalHeight !== sourceH*4) return;
    loaded = true;
    showDetail(4,0);
    view.hidden = false;
    view.parentElement.classList.add('live');
  }
  if (filmstrip.complete) ready();
  else filmstrip.addEventListener('load',ready,{once:true});
  let running = false, frame = 0, mode = 'ready', assessed = false;
  function resetDemo() {
    cancelAnimationFrame(frame);
    running = false;
    mode = 'ready';
    $('run').textContent = 'Δοκιμή';
    $('phase').textContent = 'Έτοιμο';
    clock.style.transform = 'scaleX(0)';
    wheel.style.transform = 'rotate(0deg)';
    light.style.opacity = '0';
    showDetail(4,0);
    led.forEach(el => el.classList.remove('on'));
    if (!assessed && active === 'simulate') note('simulate','Πάτησε «Δοκιμή» και παρατήρησε τι κάνει το LED στην παύση.');
  }
  function changeReading() {
    resetDemo();
    assessed = false;
    $('sim-next').hidden = true;
    $('pause-num').value = $('idle').value;
    $('turn-num').value = $('turn').value;
    note('simulate','Πάτησε «Δοκιμή» για να ελέγξεις τις νέες τιμές.');
  }
  ['idle','turn'].forEach(id => $(id).addEventListener('input', changeReading));
  function runDemo() {
    if (running) { resetDemo(); return; }
    const a = Number($('idle').value), b = Number($('turn').value);
    const unit = 350, period = (a+b)*unit, start = performance.now();
    let n = -1;
    running = true; assessed = false;
    $('run').textContent = 'Διακοπή';
    note('simulate','Παρατήρησε τα δύο στολίδια. Όταν σταματούν, το φως συνεχίζει να αλλάζει.');
    function draw(now) {
      if (!running) return;
      const elapsed = Math.max(0, now - start);
      const loops = Math.floor(elapsed / period);
      const position = elapsed % period;
      const on = position >= a*unit;
      const elapsedPhase = on ? position - a*unit : position;
      const ratio = elapsedPhase / ((on ? b : a)*unit);
      const t = on ? 'turning' : 'waiting';
      if (mode !== t) {
        mode = t; $('phase').textContent = on ? 'Κίνηση · 5' : 'Παύση';
      }
      clock.style.transform = 'scaleX(' + ratio + ')';
      const movingTime = loops*b*unit + (on ? elapsedPhase : 0);
      if (!loaded && !reduced.matches) wheel.style.transform = 'rotate(' + (-movingTime*.29) + 'deg)';
      // The display traces the program values. The recorded clip shows the actual LED.
      const current = Math.floor(elapsed / (reduced.matches ? 1100 : 660)) % 3;
      showDetail(reduced.matches ? (on ? 0 : 7) : (4 + Math.floor(movingTime / 55)) % 15, current);
      if (current !== n) {
        n = current;
        led.forEach((el,i) => el.classList.toggle('on',i === n));
        light.style.setProperty('--lamp', ['#ff3223','#ffca28','#16efd4'][n]);
        light.style.opacity = '.96';
      }
      if (loops >= 1 && !assessed) {
        assessed = true;
        if (b === a*2) {
          finish('simulate','sim-next','Το πέτυχες! ' + a + ' × 2 = ' + b + '. Το φως αλλάζει ακόμα και όταν ο κινητήρας σταματά.');
        } else {
          const hint = a > 5 ? 'Δοκίμασε παύση έως 5 για να χωράει το διπλάσιο στην κλίμακα.' :
            'Κράτησε την παύση στο ' + a + ' και ' + (b < 2*a ? 'μεγάλωσε' : 'μίκρυνε') + ' τη δεύτερη τιμή. Πόσο κάνει ' + a + ' + ' + a + ';';
          note('simulate',hint,'bad');
        }
      }
      if (running) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }
  listen('run',runDemo);
  listen('sim-next',advance);

  // 03 · Both the event and the order of the three outputs must match.
  $('send').replaceChildren(...piece('send'));
  let received = 'b', pattern = [9,5,7], selected = -1, trace = 0, solved = false;
  function paintLights() {
    $('receive').replaceChildren(...piece('receive',received));
    $('receive').setAttribute('aria-label','Λαμβάνει «' + received + '». Πάτησε για αλλαγή γράμματος');
    $('receive').disabled = !!trace;
    all('#bulbs button').forEach((el,i) => {
      el.replaceChildren(...piece(pattern[i]));
      el.className = 'tile' + (i === selected ? ' chosen' : '');
      el.setAttribute('aria-pressed',String(i===selected));
      el.setAttribute('aria-label','Θέση '+(i+1)+', φωτισμός '+pattern[i]);
      el.disabled = !!trace;
    });
    $('test').disabled = !!trace;
    if (!solved) {
      delete $('test').dataset.next;
      $('test').textContent = trace ? 'Εκτέλεση…' : 'Εκτέλεση';
    }
  }
  function cancelTrace() {
    if (!trace) return;
    clearTimeout(trace); trace = 0; paintLights();
    note('debug','Πάτησε «Εκτέλεση» για να δοκιμάσεις το μοτίβο.');
  }
  listen('receive', () => {
    received = received === 'a' ? 'b' : 'a';
    selected = -1; solved = false;
    paintLights();
    note('debug','Η δεύτερη σειρά περιμένει τώρα το μήνυμα «'+received+'».');
  });
  pattern.forEach((key,i) => {
    const b = document.createElement('button'); b.dataset.light = i;
    b.addEventListener('click', () => {
      if (selected === -1) {
        selected = i;
        note('debug','Διάλεξε με ποιο μπλοκ θα αλλάξει θέση το '+pattern[i]+'.');
      } else {
        if (selected !== i) {
          [pattern[i],pattern[selected]]=[pattern[selected],pattern[i]];
          solved = false;
        }
        selected = -1;
        note('debug','Η σειρά είναι τώρα '+pattern.join(', ')+'. Πάτησε «Εκτέλεση».');
      }
      paintLights();
    });
    $('bulbs').append(b);
  });
  listen('retry', () => {
    cancelTrace();
    pattern = [9,5,7]; received = 'b'; selected = -1; solved = false;
    paintLights(); note('debug','Διόρθωσε το μήνυμα και το μοτίβο του φωτισμού.');
  });
  listen('test', () => {
    if (solved) return advance();
    selected = -1; paintLights();
    if (received !== 'a') {
      note('debug','Το «a» στάλθηκε, αλλά ο φάκελος περιμένει «b». Πάτησέ τον για να αλλάξεις το γράμμα.','bad');
      return;
    }
    let i = 0;
    function step() {
      if (i === pattern.length) {
        trace = 0; paintLights();
        if (pattern.join('') === '975') {
          solved = true;
          finish('debug','test','Το «a» έφτασε! Το LED επαναλαμβάνει τις τιμές 9, 7, 5 ανεξάρτητα από τον κινητήρα.');
        } else {
          const wrong = pattern.findIndex((k,i) => k !== [9,7,5][i]);
          $('bulbs').children[wrong].classList.add('wrong');
          note('debug','Το μήνυμα έφτασε. Στη θέση '+(wrong+1)+' χρειάζεται το '+[9,7,5][wrong]+'. Άλλαξε θέση σε δύο μπλοκ.','bad');
        }
        return;
      }
      trace = setTimeout(step,580); paintLights();
      $('bulbs').children[i].classList.add('lit');
      note('debug','Λήψη «a» · LED ' + pattern.slice(0,i+1).join(' → '));
      i++;
    }
    step();
  });
  paintLights();

  // Local guides and the user's own clip. Never leave a hidden film or simulation running.
  all('[data-guide]').forEach(el => el.addEventListener('click', () => {
    $('paper').classList.remove('large');
    $('zoom').setAttribute('aria-pressed','false');
    $('zoom').textContent = 'Μεγέθυνση';
    $('guide').showModal();
    $('paper').scrollTo(0,0);
  }));
  listen('zoom', () => {
    const zoom = $('paper').classList.toggle('large');
    $('zoom').setAttribute('aria-pressed',String(zoom));
    $('zoom').textContent = zoom ? 'Σμίκρυνση' : 'Μεγέθυνση';
  });
  all('[data-film]').forEach(el => el.addEventListener('click', () => {
    resetDemo();
    $('movie').showModal();
    const media = $('film');
    media.currentTime = 0;
    media.playbackRate = 0.65;
    media.play().catch(() => { /* Native controls and the YouTube alternative remain available. */ });
  }));
  $('movie').addEventListener('close', () => $('film').pause());
  all('#tree dialog').forEach(dialog => {
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
    });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { resetDemo(); $('film').pause(); cancelTrace(); }
  });
  window.addEventListener('pageshow', () => {restore(); progress();});
  window.addEventListener('storage', () => {restore(); progress();});
  // Keep the hero separate from the full-size clip. Only one may play.
  const reel=$('demo-video'),toggle=$('demo-motion'),stage=$('showcase');
  let automatic=!reduced.matches,visible=true;
  function motion(){
    if(!automatic||!visible||document.hidden||$('tree').classList.contains('playing')||document.querySelector('#tree dialog[open]')){
      reel.pause();return;
    }
    reel.muted=true;
    reel.play().catch(()=>{if(reel.paused)updateIcon();});
  }
  function updateIcon(){
    toggle.textContent=reel.paused?'▶':'Ⅱ';
    toggle.setAttribute('aria-label',reel.paused?'Αναπαραγωγή κίνησης':'Παύση κίνησης');
  }
  reel.addEventListener('playing',()=>{stage.classList.add('started');updateIcon()});
  reel.addEventListener('pause',updateIcon);
  reel.addEventListener('error',()=>{stage.classList.remove('started');toggle.hidden=true});
  toggle.addEventListener('click',()=>{automatic=reel.paused;motion()});
  if('IntersectionObserver' in window)new IntersectionObserver(items=>{visible=items[0].isIntersecting;motion()}).observe(stage);
  all('#tree dialog').forEach(d=>new MutationObserver(motion).observe(d,{attributes:true,attributeFilter:['open']}));
  document.addEventListener('visibilitychange',motion);
  window.addEventListener('pagehide',()=>reel.pause());
  window.addEventListener('pageshow',motion);

  restore(); progress(); visit(missing() || 'build',false);
  if (!missing() && badges && !badges.unlocked(project)) badges.award(project,3,3);
  if (location.hash === '#video') $('movie').showModal();
})();

