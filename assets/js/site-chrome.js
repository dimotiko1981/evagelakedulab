/* Shared navigation only; no project, challenge, or reward state is modified. */
(()=>{'use strict';
 const header=document.querySelector('.edl-global-header');
 if(!header)return;
 document.querySelectorAll('[data-edl-year]').forEach(el=>{el.textContent=String(new Date().getFullYear());});
 // The home catalogue has its own established navigation event handlers.
 if(header.id==='top')return;
 const menu=header.querySelector('.edl-menu'),toggle=header.querySelector('.edl-toggle'),groups=[...header.querySelectorAll('.edl-choice')];
 const closeGroups=except=>groups.forEach(g=>{if(g!==except)g.open=false});
 const setOpen=open=>{toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Κλείσιμο μενού':'Άνοιγμα μενού');menu.classList.toggle('open',open);if(!open)closeGroups();};
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open)closeGroups(g)}));
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.edl-choice'))closeGroups();if(!header.contains(e.target))setOpen(false)});
 menu.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});
 document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const g=groups.find(g=>g.open);if(g){g.open=false;g.querySelector('summary').focus()}else if(toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus()}});
 window.addEventListener('pageshow',()=>setOpen(false));
 window.matchMedia('(max-width:1050px)').addEventListener('change',()=>setOpen(false));
})();
