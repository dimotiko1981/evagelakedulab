/* EVAGELAK EDU LAB — local-only earned badge state; no personal data. */
(function () {
  'use strict';
  const KEY = 'evagelak-edulab-badges-v1';
  const targets = Object.freeze({
    't-rex': 10, octopus: 6, basket: 8, frisbee: 8, 'electric-scooter': 8, 'smart-bin': 8, forklift: 8, 'forklift-2': 8, 'vintage-fighter': 8, 'robotic-launcher': 6, 'robotic-turtle': 8, crane: 10, 'robotic-helicopter': 8, 'robotic-boxer': 10, 'boxer': 6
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
    if (path.at(-1) !== 'quiz.html') return;
    const id = quizRoutes[path.at(-2)];
    if (!Object.hasOwn(targets,id)) return;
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
    return Object.hasOwn(targets, id) && Number.isInteger(score) && Number.isInteger(total)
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
  function unlocked(id) { return Object.hasOwn(targets, id) && read()[id] === true; }
  function award(id, score, total) {
    if (!qualifies(id, score, total)) return false;
    const data = read();
    data[id] = true;
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch (_) { return false; } // Still show the earned badge in the quiz.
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
