/* EVAGELAK EDU LAB — collectible album, synced with homepage projects.
   Uses the existing local-only card state. Adding a workshop card to
   the homepage automatically adds its slot to this album.
*/
(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const grid = $('album-grid');
  const progress = $('album-progress');
  const track = $('album-progress-track');

  const cards = [
    {
      id: 't-rex', prefix: 'trex', name: 'Ρομποτικός T-Rex',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα T-Rex LEVEL 3 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge για να κερδίσεις τη συλλεκτική κάρτα LEVEL 3.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/t-rex-level3.webp'
    },
    {
      id: 'octopus', prefix: 'octopus', name: 'Ρομποτικό Χταπόδι',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Ρομποτικό Χταπόδι LEVEL 1 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge του Χταποδιού για να κερδίσεις τη συλλεκτική κάρτα LEVEL 1.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/octopus-level1.webp'
    },
    {
      id: 'basket', prefix: 'basket', name: 'Ρομποτική Μπασκέτα',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Μπασκέτα LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Hoop Counter για να κερδίσεις την ασημένια κάρτα.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/basket-level2.webp?v=20261118'
    },
    {
      id: 'frisbee', prefix: 'frisbee', name: 'Ρομποτικός Στόχος Frisbee',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Frisbee LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge του Frisbee για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/frisbee-level2.webp?v=20261118'
    },
    {
      id: 'jetfighter', prefix: 'jetfighter', name: 'Jet Fighter',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Jet Fighter LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Flight Sequence για να κερδίσεις την ασημένια κάρτα.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/jet-fighter-level2.webp?v=20261118'
    },
    {
      id: 'scorpion', prefix: 'scorpion', name: 'Ρομποτικός Σκορπιός',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Ρομποτικός Σκορπιός LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Tail Control για να κερδίσεις την ασημένια κάρτα.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/scorpion-level2.webp?v=20261118b'
    },
    {
      id: 'electric-scooter', prefix: 'electricscooter', name: 'Ηλεκτρικό Scooter',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Ηλεκτρικό Scooter LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Παίξε ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/electric-scooter-level2.webp?v=20261118b'
    }
    ,{
      id: 'smart-bin', prefix: 'smartbin', name: 'Έξυπνος Κάδος',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Έξυπνος Κάδος LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Έξυπνου Κάδου για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Δοκίμασε ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/smart-bin-level2.webp'
    },
    {
      id: 'forklift', prefix: 'forklift', name: 'Ανυψωτικό Μηχάνημα',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Ανυψωτικό Μηχάνημα LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Ανυψωτικού Μηχανήματος για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Δοκίμασε ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/forklift-level2.webp'
    },
    {
      id: 'forklift-2', prefix: 'forklift2', name: 'Ανυψωτικό Μηχάνημα II',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Ανυψωτικό Μηχάνημα II LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Ανυψωτικού Μηχανήματος II για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Δοκίμασε ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/forklift-2-level2.webp?v=tires-20261125'
    },
    {
      id: 'vintage-fighter', prefix: 'vintagefighter', name: 'Vintage Fighter Plane',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Vintage Fighter LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Vintage Fighter Plane για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Δοκίμασε ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/vintage-fighter-level2.webp'
    },
    {
      id: 'robotic-launcher', prefix: 'launcher', name: 'Ρομποτικός Εκτοξευτής',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Εκτοξευτής LEVEL 1 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge για να κερδίσεις τη συλλεκτική κάρτα LEVEL 1.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/robotic-launcher-level1.webp'
    },
    {
      id: 'robotic-turtle', prefix: 'turtle', name: 'Ρομποτική Χελώνα',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Χελώνα LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge της Χελώνας για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/robotic-turtle-level2.webp'
    },
    {
      id: 'crane', prefix: 'crane', name: 'Γερανός',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Γερανός LEVEL 3 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge του Γερανού για να κερδίσεις τη συλλεκτική κάρτα LEVEL 3.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/crane-level3.webp?v=20261130c'
    },
    {
      id: 'dump-truck', prefix: 'dump-truck', name: 'Φορτηγό Ανατροπής',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Φορτηγό Ανατροπής LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Tilt Control για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/dump-truck-level2.webp'
    },
    {
      id: 'ping-pong-launcher', prefix: 'ping-pong-launcher', name: 'Ping Pong Launcher',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Ping Pong Launcher LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Target Rally για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/ping-pong-launcher-level2.webp'
    },
    {
      id: 'robotic-helicopter', prefix: 'helicopter', name: 'Ρομποτικό Ελικόπτερο',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Ελικόπτερο LEVEL 2 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Challenge του Ελικοπτέρου για να κερδίσεις τη συλλεκτική κάρτα LEVEL 2.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/robotic-helicopter-level2.webp'
    },
    {
      id: 'robotic-boxer', prefix: 'boxer', name: 'Ρομποτικός Πυγμάχος',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η συλλεκτική κάρτα Πυγμάχος LEVEL 3 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές για να κερδίσεις τη χρυσή κάρτα του Πυγμάχου.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/robotic-boxer-level3.webp'
    },
    {
      id: 'christmas-tree', prefix: 'christmastree', name: 'Χριστουγεννιάτικο Δέντρο',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Κέρδισες την ασημένια κάρτα του Χριστουγεννιάτικου Δέντρου (LEVEL 2)!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Christmas Lights για να κερδίσεις την ασημένια κάρτα.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/christmas-tree-level2.webp'
    },
    {
      id: 'boxer', prefix: 'wedoboxer', name: 'Boxer',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Η μπρονζέ κάρτα Boxer LEVEL 1 βρίσκεται στο άλμπουμ σου!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Punch Rhythm για να κερδίσεις την μπρονζέ κάρτα.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/boxer-level1.webp'
    },
    {
      id: 'robotic-athlete', prefix: 'athlete', name: 'Ρομποτικός Αθλητής',
      earnedLabel: 'ΚΕΡΔΙΣΜΕΝΗ', lockedLabel: 'ΚΛΕΙΔΩΜΕΝΗ',
      earnedDesc: 'Κέρδισες την μπρονζέ κάρτα του Αθλητή (LEVEL 1)!',
      lockedDesc: 'Ολοκλήρωσε τις 3 αποστολές του Push-Up Counter για να κερδίσεις την μπρονζέ κάρτα.',
      quizTextEarned: 'Challenge ξανά', quizTextLocked: 'Άνοιγμα Challenge',
      fallbackHref: '../assets/images/cards/robotic-athlete-level1.webp'
    }
  ];

  function sync(){
    let earnedCount = 0;
    cards.forEach(cfg => {
      const earned = Boolean(window.EduLabBadges && window.EduLabBadges.unlocked(cfg.id));
      if (earned) earnedCount += 1;
      const card = $(cfg.prefix + '-card');
      const visual = $(cfg.prefix + '-visual');
      const download = $(cfg.prefix + '-download');
      const view = $(cfg.prefix + '-view');
      const status = $(cfg.prefix + '-status');
      const stateLabel = $(cfg.prefix + '-state-label');
      const description = $(cfg.prefix + '-description');
      const quizLink = $(cfg.prefix + '-quiz-link');
      if (!card || !visual) return;
      card.classList.toggle('earned', earned);
      visual.classList.toggle('locked', !earned);
      const img = visual.querySelector('img[data-front]');
      if(img){const level=card.dataset.level; const src=img.dataset.front; if(img.getAttribute('src')!==src)img.setAttribute('src',src); img.alt=earned?'Συλλεκτική κάρτα '+cfg.name:'Κλειδωμένη κάρτα '+cfg.name+' LEVEL '+level;}
      if (status) status.textContent = earned ? cfg.earnedLabel : cfg.lockedLabel;
      const stateBadge = stateLabel || card.querySelector('.slot-state');
      if (stateBadge) {
        if(stateBadge.dataset.initialLabel==null) stateBadge.dataset.initialLabel=stateBadge.textContent;
        stateBadge.textContent = earned ? 'Αποκτήθηκε ✓' : (stateLabel ? cfg.lockedLabel : stateBadge.dataset.initialLabel);
      }
      if (description) description.textContent = earned ? cfg.earnedDesc : cfg.lockedDesc;
      if (download) download.hidden = !earned;
      if (view) view.hidden = !earned;
      if (quizLink) quizLink.textContent = earned ? cfg.quizTextEarned : cfg.quizTextLocked;
    });

    // Derive the collection target from the actual album slots, not the
    // fixed badge registry. New projects add slots automatically.
    // Count currently obtainable cards; future slots remain visible but are excluded.
    // Earned badges retain their existing local storage.
    const totalSlots = grid.querySelectorAll('.slot[data-project-id]:not(.slot-coming)').length;
    const collected = grid.querySelectorAll('.slot.earned[data-project-id]:not(.slot-coming)').length;
    $('collection-count').textContent = collected + ' / ' + totalSlots + ' κάρτες προς συλλογή';
    $('album-earned').textContent = String(collected);
    progress.style.width = (totalSlots ? collected / totalSlots * 100 : 0) + '%';
    track.setAttribute('aria-valuenow', String(collected));
    track.setAttribute('aria-valuemax', String(totalSlots));
    $('album-project-count').textContent=String(totalSlots);
    document.dispatchEvent(new Event('edulab:album-updated'));
  }

  const shield = '<svg class="placeholder-shield" aria-hidden="true" viewBox="0 0 128 154"><path d="M64 5 115 26 111 96 64 148 17 96 13 26Z"></path><path d="M64 15 105 32 102 93 64 136 26 93 23 32Z"></path><path d="M37 64h54m-27-26v52"></path></svg>';
  function newSlot(project){
    const item = document.createElement('article');
    item.className = 'slot slot-coming';
    item.dataset.projectId = project.id;
    item.setAttribute('aria-label', project.name + ' — σε προετοιμασία');
    item.innerHTML = '<div class="slot-top"><span class="slot-num"></span><span class="slot-state">ΣΥΝΤΟΜΑ</span></div>' +
      '<div class="slot-art slot-placeholder">' + shield + '</div>' +
      '<h3 class="slot-name"></h3>' +
      '<p class="slot-help">Η συλλεκτική κάρτα σχεδιάζεται</p>' +
      '<p class="status"><span class="dot" aria-hidden="true"></span>Σε προετοιμασία</p>';
    item.querySelector('.slot-name').textContent = project.name;
    return item;
  }

  function renumber(){
    const slots = Array.from(grid.querySelectorAll('.slot[data-project-id]'));
    const total = slots.length;
    slots.forEach((el,i)=> {
      const slotNum = el.querySelector('.slot-num');
      if (slotNum) slotNum.textContent = String(i+1).padStart(2,'0') + ' / ' + String(total).padStart(2,'0');
    });
    $('album-slot-count').textContent = String(total).padStart(2,'0');
  }

  async function syncProjects(){
    try {
      const response = await fetch('../index.html', {cache:'no-store'});
      if(!response.ok) throw new Error('Homepage unavailable');
      const html = new DOMParser().parseFromString(await response.text(), 'text/html');
      const cardsOnHome = Array.from(html.querySelectorAll('.workshop-card'));
      const seen = new Set(), projects = [];
      for(const element of cardsOnHome){
        const link = element.querySelector('a.workshop-action[href]');
        const href = link ? link.getAttribute('href') : '';
        if(!href || !/^workshops\/[^?#]+\/index\.html(?:[?#].*)?$/.test(href)) continue;
        const name = element.querySelector('h3')?.textContent.trim();
        const derivedId = href.split('/').slice(-2)[0];
        const id = (element.getAttribute('data-id') || derivedId || '').trim();
        if(!id || !name || seen.has(id)) continue;
        seen.add(id);
        projects.push({id,name});
      }
      if(!projects.length) throw new Error('No workshop cards found');
      const existing = new Map(Array.from(grid.querySelectorAll('.slot[data-project-id]')).map(el=>[el.dataset.projectId,el]));
      for(const p of projects){
        const el = existing.get(p.id) || newSlot(p);
        grid.appendChild(el);
        if(!el.id){
          const nameNode = el.querySelector('.slot-name');
          if (nameNode) nameNode.textContent = p.name;
          el.setAttribute('aria-label', p.name + ' — σε προετοιμασία');
        }
      }
      renumber();
      sync();
    } catch (error){
      renumber();
      sync();
    }
  }

  cards.forEach(cfg => {
    const view = $(cfg.prefix + '-view');
    const preview = $(cfg.prefix + '-preview');
    const close = $(cfg.prefix + '-preview-close');
    function openPreview(){
      if(!window.EduLabBadges || !window.EduLabBadges.unlocked(cfg.id)) return;
      if(preview && typeof preview.showModal === 'function') preview.showModal();
      else window.open(cfg.fallbackHref,'_blank','noopener,noreferrer');
    }
    if (view) view.addEventListener('click', openPreview);
    if (close && preview) close.addEventListener('click',()=>preview.close());
    if (preview) preview.addEventListener('click',event=>{if(event.target===preview)preview.close();});
  });

  window.addEventListener('pageshow',sync);
  window.addEventListener('storage',sync);
  sync();
  renumber();
  syncProjects();
})();
