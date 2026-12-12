/* Display original SPIKE Word Blocks and Hub wiring; no changes to simulator mechanics. */
(()=>{'use strict';
 const dialog=document.getElementById('heli-program-dialog');
 const zoom=document.getElementById('heli-guide-zoom');
 const scroller=document.getElementById('heli-guide-code');
 if(!dialog||!zoom||!scroller)return;
 const reset=()=>{
  scroller.classList.remove('large');scroller.scrollTop=0;scroller.scrollLeft=0;
  zoom.setAttribute('aria-pressed','false');zoom.textContent='Μεγέθυνση ＋';
 };
 document.querySelectorAll('[data-heli-program]').forEach(button=>{
  button.addEventListener('click',()=>{
   reset();
   if(typeof dialog.showModal==='function')dialog.showModal();
   else dialog.setAttribute('open','');
   dialog.scrollTop=0;
  });
 });
 dialog.querySelector('.heli-guide-close')?.addEventListener('click',()=>dialog.close());
 zoom.addEventListener('click',()=>{
  const large=scroller.classList.toggle('large');
  zoom.setAttribute('aria-pressed',String(large));
  zoom.textContent=large?'Σμίκρυνση −':'Μεγέθυνση ＋';
  scroller.scrollTop=0;scroller.scrollLeft=0;
 });
 dialog.addEventListener('close',reset);
 dialog.addEventListener('click',event=>{
  const r=dialog.getBoundingClientRect();
  if(event.target===dialog && (event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))dialog.close();
 });
})();
