/* EVAGELAK EDU LAB — local-only earned badge state; no personal data. */
(function () {
  'use strict';
  const KEY = 'evagelak-edulab-badges-v1';
  const META_KEY = 'evagelak-edulab-card-dates-v1';
  const scriptURL = document.currentScript && document.currentScript.src;
  const revealCatalog = {"dump-truck": {"name": "Φορτηγό Ανατροπής", "level": 2, "image": "assets/images/cards/dump-truck-level2.webp", "anchor": "dump-truck-card"}, "ping-pong-launcher": {"name": "Ping Pong Launcher", "level": 2, "image": "assets/images/cards/ping-pong-launcher-level2.webp", "anchor": "ping-pong-launcher-card"}, "christmas-tree": {"name": "Χριστουγεννιάτικο Δέντρο", "level": 2, "image": "assets/images/cards/christmas-tree-level2.webp", "anchor": "christmastree-card"}, "robotic-athlete": {"name": "Ρομποτικός Αθλητής", "level": 1, "image": "assets/images/cards/robotic-athlete-level1.webp", "anchor": "athlete-card"}, "t-rex": {"name": "Ρομποτικός T-Rex", "level": 3, "image": "assets/images/cards/t-rex-level3.webp", "anchor": "trex-card"}, "octopus": {"name": "Ρομποτικό Χταπόδι", "level": 1, "image": "assets/images/cards/octopus-level1.webp", "anchor": "octopus-card"}, "frisbee": {"name": "Ρομποτικός Στόχος Frisbee", "level": 2, "image": "assets/images/cards/frisbee-level2.webp", "anchor": "frisbee-card"}, "basket": {"name": "Ρομποτική Μπασκέτα", "level": 2, "image": "assets/images/cards/basket-level2.webp", "anchor": "basket-card"}, "electric-scooter": {"name": "Ηλεκτρικό Scooter", "level": 2, "image": "assets/images/cards/electric-scooter-level2.webp", "anchor": "electricscooter-card"}, "smart-bin": {"name": "Έξυπνος Κάδος", "level": 2, "image": "assets/images/cards/smart-bin-level2.webp", "anchor": "smartbin-card"}, "forklift": {"name": "Ανυψωτικό Μηχάνημα", "level": 2, "image": "assets/images/cards/forklift-level2.webp", "anchor": "forklift-card"}, "forklift-2": {"name": "Ανυψωτικό Μηχάνημα II", "level": 2, "image": "assets/images/cards/forklift-2-level2.webp", "anchor": "forklift2-card"}, "vintage-fighter": {"name": "Vintage Fighter Plane", "level": 2, "image": "assets/images/cards/vintage-fighter-level2.webp", "anchor": "vintagefighter-card"}, "robotic-launcher": {"name": "Ρομποτικός Εκτοξευτής", "level": 1, "image": "assets/images/cards/robotic-launcher-level1.webp", "anchor": "launcher-card"}, "robotic-turtle": {"name": "Ρομποτική Χελώνα", "level": 2, "image": "assets/images/cards/robotic-turtle-level2.webp", "anchor": "turtle-card"}, "crane": {"name": "Γερανός", "level": 3, "image": "assets/images/cards/crane-level3.webp", "anchor": "crane-card"}, "robotic-boxer": {"name": "Ρομποτικός Πυγμάχος", "level": 3, "image": "assets/images/cards/robotic-boxer-level3.webp", "anchor": "boxer-card"}, "robotic-helicopter": {"name": "Ρομποτικό Ελικόπτερο", "level": 2, "image": "assets/images/cards/robotic-helicopter-level2.webp", "anchor": "helicopter-card"}, "boxer": {"name": "Boxer", "level": 1, "image": "assets/images/cards/boxer-level1.webp", "anchor": "wedoboxer-card"}, "scorpion": {"name": "Ρομποτικός Σκορπιός", "level": 2, "image": "assets/images/cards/scorpion-level2.webp", "anchor": "scorpion-card"}, "jetfighter": {"name": "Jet Fighter", "level": 2, "image": "assets/images/cards/jet-fighter-level2.webp", "anchor": "jetfighter-card"}};
  let revealLoading;
  function celebrate(id){
    const item=revealCatalog[id]; if(!item||!scriptURL)return;
    if((id==='ping-pong-launcher'||id==='dump-truck') && location.protocol==='file:')return;
    try{
      const root=new URL('../../',scriptURL);
      if(!revealLoading){revealLoading=Promise.all([import(new URL('assets/js/collection-reveal.js?v=1',root).href),new Promise(resolve=>{const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('assets/css/collection-reveal.css?v=1',root).href;link.onload=resolve;link.onerror=resolve;document.head.append(link);})]).then(([module])=>module);}
      revealLoading.then(module=>module.showReward({...item,root:root.href})).catch(()=>{revealLoading=null;});
    }catch(_){}
  }
  const targets = Object.freeze({
    't-rex': 10, octopus: 6, basket: 8, jetfighter: 8, scorpion: 8, frisbee: 8, 'electric-scooter': 8, 'smart-bin': 8, forklift: 8, 'forklift-2': 8, 'vintage-fighter': 8, 'robotic-launcher': 6, 'robotic-turtle': 8, crane: 10, 'robotic-helicopter': 8, 'robotic-boxer': 10, 'boxer': 6, 'robotic-athlete': 6, 'christmas-tree': 8, 'ping-pong-launcher': 8, 'dump-truck': 8
  });

  // The target displayed in the quiz and retry screen uses the same rule as award().
  function requiredScore(id, total) { return Math.ceil(targets[id] * total / 10); }
  function tierName(id) { return targets[id] === 10 ? 'LEVEL 3 · GOLD' : targets[id] === 8 ? 'LEVEL 2 · SILVER' : 'LEVEL 1 · BRONZE'; }
  function targetText(id, total) {
    return 'Για να ξεκλειδώσεις τη συλλεκτική κάρτα χρειάζεσαι τουλάχιστον ' + requiredScore(id,total) + '/' + total + ' σωστές απαντήσεις.';
  }
  const quizRoutes = Object.freeze({
    '04-robotic-basket':'basket', '05-frisbee-target-challenge':'frisbee',
    '06-robotic-octopus':'octopus', '07-robotic-t-rex':'t-rex',
    '08-electric-scooter':'electric-scooter', '09-smart-bin':'smart-bin',
    '10-forklift':'forklift', '11-forklift-2':'forklift-2',
    '12-vintage-fighter-plane':'vintage-fighter', '13-robotic-launcher':'robotic-launcher',
    '14-robotic-turtle':'robotic-turtle', '15-crane':'crane'
  });
  function standardizeQuizIntro() {
    const path = new URL(document.baseURI).pathname.split('/');
    if (path[path.length-1] !== 'quiz.html') return;
    const id = quizRoutes[path[path.length-2]];
    if (!Object.prototype.hasOwnProperty.call(targets,id)) return;
    const heading = document.querySelector('main section.head h1');
    if (!heading) return;
    const questions = typeof QUESTIONS !== 'undefined' && Array.isArray(QUESTIONS) ? QUESTIONS : typeof QUIZ !== 'undefined' && Array.isArray(QUIZ) ? QUIZ : null;
    const total = questions && questions.length;
    if (!Number.isInteger(total) || total < 1) return;
    const intro = heading.parentElement;
    intro.querySelectorAll('p').forEach(p => {
      if (/^Στόχος για (?:την|τη) (?:χρυσή |ασημένια |μπρονζέ )?κάρτα:/u.test(p.textContent.trim()) || p.classList.contains('edulab-quiz-target')) p.remove();
    });
    const target = document.createElement('p');
    target.className = 'edulab-quiz-target';
    const tier = document.createElement('span'); tier.className = 'edulab-quiz-tier'; tier.textContent = tierName(id);
    const rule = document.createElement('strong'); rule.textContent = targetText(id,total);
    target.append(tier,rule); heading.after(target);
    const lead = intro.querySelector('.lead,.quiz-subtitle');
    if (lead) lead.textContent = 'Απάντησε στις ' + total + ' ερωτήσεις για το πραγματικό πρόγραμμα της κατασκευής. Μετά από κάθε απάντηση θα δεις την επεξήγηση.';
    document.body.classList.add('edulab-quiz-standard');
    document.body.dataset.awardTier = targets[id] === 10 ? 'gold' : targets[id] === 8 ? 'silver' : 'bronze';
    if (!document.getElementById('edulab-quiz-standard-style')) {
      const css = document.createElement('style'); css.id = 'edulab-quiz-standard-style';
      css.textContent = `
.edulab-quiz-standard .edulab-quiz-target{display:block;margin:12px 0 10px;padding:0 0 0 12px;border-left:3px solid #193e5b;color:#193e5b;line-height:1.55;font-size:15px;max-width:100%;overflow-wrap:break-word}
.edulab-quiz-standard .edulab-quiz-tier{display:block;font-size:11px;font-weight:850;letter-spacing:.07em;margin-bottom:3px;color:#526a7b}
.edulab-quiz-standard .edulab-quiz-target strong{font-weight:750}
body.edulab-quiz-standard :is(.quiz-head .back,.top .pill,.next,.btn,.award-retry,.frisbee-award-actions a,.crane-award-actions a){background:#193e5b!important;color:#fff!important;border-color:#193e5b!important;border-radius:12px!important;font-weight:800!important}
body.edulab-quiz-standard :is(.quiz-head .back,.top .pill,.next,.btn,.award-retry,.frisbee-award-actions a,.crane-award-actions a):not(:disabled):hover{background:#275674!important;border-color:#275674!important}
body.edulab-quiz-standard :is(.next,.btn):disabled{opacity:.5;cursor:not-allowed}
`;
      document.head.append(css);
    }
  }

  function qualifies(id, score, total) {
    // All three missions are required for these Challenges, independently of quiz thresholds.
    if (['dump-truck','ping-pong-launcher','robotic-athlete','christmas-tree','basket','jetfighter','scorpion'].includes(id)) return score === 3 && total === 3;
    return Object.prototype.hasOwnProperty.call(targets, id) && Number.isInteger(score) && Number.isInteger(total)
      && total > 0 && score <= total && score * 10 >= targets[id] * total;
  }
  function showRetry(root, id, score, total) {
    const result = document.createElement('div');
    result.className = 'result end';
    const message = document.createElement('h2');
    message.textContent = 'Σωστές απαντήσεις: ' + score + '/' + total;
    const target = document.createElement('p');
    target.textContent = targetText(id,total);
    const button = document.createElement('button');
    button.className = 'btn';
    button.textContent = 'Δοκίμασε ξανά';
    button.onclick = () => location.reload();
    result.append(message, target, button);
    root.replaceChildren(result);
  }
  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return {};
      const value = JSON.parse(raw);
      if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
      return value;
    } catch (_) { return {}; }
  }
  function unlocked(id) { return Object.prototype.hasOwnProperty.call(targets, id) && read()[id] === true; }
  function award(id, score, total) {
    if (!qualifies(id, score, total)) return false;
    const data = read();
    const first = data[id] !== true;
    data[id] = true;
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (_) { return false; }
    if(first){
      try{const parsed=JSON.parse(localStorage.getItem(META_KEY)||'{}');const meta=parsed&&typeof parsed==='object'&&!Array.isArray(parsed)?parsed:{};meta[id]=Date.now();localStorage.setItem(META_KEY,JSON.stringify(meta));}catch(_){}
      celebrate(id);
    }
    return true; // Still show the earned badge in the quiz.
  }
  window.EduLabBadges = Object.freeze({ unlocked, award, qualifies, showRetry });

  // Collectible-card artwork belongs in the album and quiz award screen,
  // not in the footer area of individual workshop pages.
  function removeWorkshopCardTeasers() {
    if (!document.body || !document.body.classList) return;
    document.querySelectorAll('main .ws-badge-teaser').forEach(section => section.remove());
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { removeWorkshopCardTeasers(); standardizeQuizIntro(); }, { once: true });
  } else {
    removeWorkshopCardTeasers();
    standardizeQuizIntro();
  }
})();
