/* Presentation only. gallery.js remains the sole owner of award state. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 const grid=$('album-grid'), equipment=$('collection-equipment'), level=$('collection-level'), state=$('collection-state');
 if(!grid||!equipment||!level||!state)return;
 const names={wedo2:'LEGO WeDo 2.0',spike:'LEGO SPIKE Prime'};
 const medals={1:'Bronze',2:'Silver',3:'Gold'};
 const homeEquipment=new Map();
 let scheduled=false;
 function put(parent,selector,className,text,before){
   let node=parent.querySelector(selector);
   if(!node){node=document.createElement('span');node.className=className;parent.insertBefore(node,before||null);}
   if(node.textContent!==text)node.textContent=text;
 }
 function update(){
   const slots=[...grid.querySelectorAll('.slot[data-project-id]')];let visible=0;
   for(const slot of slots){
     const id=slot.dataset.projectId;
     const image=slot.querySelector('.slot-art img[src]');
     const inferred=image?.getAttribute('src')?.match(/level([123])/i)?.[1];
     if(!slot.dataset.level&&inferred)slot.dataset.level=inferred;
     const eq=homeEquipment.get(id)||slot.dataset.equipment||'';
     if(eq&&slot.dataset.equipment!==eq)slot.dataset.equipment=eq;
     const lv=slot.dataset.level||'';
     const top=slot.querySelector('.slot-top');
     if(top)put(top,'.collection-level','collection-level',lv?`LEVEL ${lv}`:'ΥΠΟ ΣΧΕΔΙΑΣΜΟ',top.firstChild);
     const title=slot.querySelector('.slot-name');
     if(title)put(slot,'.collection-equipment','collection-equipment',names[eq]||'Εξοπλισμός υπό ενημέρωση',title.nextSibling);
     const status=slot.classList.contains('earned')?'earned':slot.classList.contains('slot-coming')?'coming':'locked';
     const show=(equipment.value==='all'||eq===equipment.value)&&(level.value==='all'||lv===level.value)&&(state.value==='all'||state.value===status);
     if(slot.hidden===show)slot.hidden=!show;
     if(show)visible++;
   }
   $('collection-visible').textContent=`${visible} / ${slots.length} θέσεις`;
   $('collection-empty').hidden=visible!==0;
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;update();});}}
 [equipment,level,state].forEach(el=>el.addEventListener('change',update));
 $('collection-reset').addEventListener('click',()=>{equipment.value=level.value=state.value='all';update();});
 // The existing gallery asynchronously adds/reorders projects and updates earned classes.
 new MutationObserver(schedule).observe(grid,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 window.addEventListener('pageshow',schedule);window.addEventListener('storage',schedule);
 update();
 // Match future projects to the catalog's own equipment metadata, never assume a new kit.
 fetch('../index.html',{cache:'no-store',credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('catalog');return r.text();}).then(html=>{
   const doc=new DOMParser().parseFromString(html,'text/html');
   doc.querySelectorAll('.workshop-card[data-id][data-equipment]').forEach(el=>{if(names[el.dataset.equipment])homeEquipment.set(el.dataset.id,el.dataset.equipment);});schedule();
 }).catch(()=>{});
})();
