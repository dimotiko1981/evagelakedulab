/* Workshop navigation, media and accessible enlargement. */
(()=>{
 'use strict';
 const nav=document.querySelector('.ws-project-nav');
 if(!nav)return;
 const links=[...nav.querySelectorAll('.ws-project-tabs a')];
 const targets=links.map(a=>document.getElementById(a.hash.slice(1)));
 const picker=document.createElement('label');
 picker.className='ws-picker';
 picker.innerHTML='<span>Ενότητες</span><select aria-label="Μετάβαση σε ενότητα"></select>';
 const select=picker.querySelector('select');
 links.forEach((a,i)=>select.add(new Option(a.textContent,i)));
 nav.prepend(picker);
 let pending=false;
 function active(index){
  links.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  select.selectedIndex=index;
 }
 function update(){
  pending=false;
  let index=0;
  const top=nav.getBoundingClientRect().height+58;
  targets.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<=top)index=i});
  const hashIndex=links.findIndex(a=>a.hash===location.hash);
  if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-4)index=links.length-1;
  if(hashIndex>=0&&targets[hashIndex]&&Math.abs(targets[hashIndex].getBoundingClientRect().top-78)<10)index=hashIndex;
  active(index);
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
 links.forEach((a,i)=>a.addEventListener('click',()=>active(i)));
 select.addEventListener('change',()=>{
   const i=select.selectedIndex,t=targets[i]; if(!t)return;
   if(location.hash!==links[i].hash)location.hash=links[i].hash;
   else t.scrollIntoView();
   t.tabIndex=-1;t.focus({preventScroll:true});
 });
 ['hashchange','scroll','resize','pageshow'].forEach(event=>window.addEventListener(event,schedule,{passive:true}));
 schedule();
 if(typeof HTMLDialogElement==='undefined')return;
 const trailer=document.querySelector('#project-trailer');
 if(trailer){
  const area=trailer.querySelector('.ws-short-player');
  const label=trailer.querySelector('h2');
  const external=document.createElement('a');
  external.target='_blank';external.rel='noopener noreferrer';external.className='ws-yt-source';
  external.textContent='Άνοιγμα στο YouTube ↗';trailer.append(external);
  document.querySelectorAll('[data-clip]').forEach(button=>button.addEventListener('click',event=>{
   if(button.tagName==='A'&&(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
   event.preventDefault();
   const clip=button.dataset.clip;
   const local=clip==='athlete';
   external.hidden=local;
   if(!local)external.href='https://www.youtube.com/shorts/'+encodeURIComponent(clip);
   const suffix=clip==='VysAuDzeqrk'?' · Τμήμα 2':clip==='Uxf0bTbDk84'?' · Τμήμα 1':'';
   label.textContent=document.querySelector('main h1').textContent+suffix;
   const media=document.createElement(local?'video':'iframe');
   media.title=label.textContent;
   if(local){
    media.src='../../../games/coding-lab/athlete/push-ups.mp4';
    media.playsInline=true;media.controls=true;media.autoplay=true;
   }else{
    media.referrerPolicy='strict-origin-when-cross-origin';
    media.allow='autoplay; encrypted-media; picture-in-picture; web-share';
    media.allowFullscreen=true;
    media.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(clip)+'?autoplay=1';
   }
   area.replaceChildren(media); trailer.showModal();
  }));
  trailer.querySelector('button').addEventListener('click',()=>trailer.close());
  trailer.addEventListener('close',()=>{area.querySelector('video')?.pause();area.replaceChildren()});
  trailer.addEventListener('click',e=>{if(e.target===trailer)trailer.close()});
 }
 const preview=document.querySelector('.ws-program-area img.ws-program');
 if(!preview)return;
 const viewer=document.createElement('dialog');
 viewer.className='ws-zoom'; viewer.setAttribute('aria-label','Προβολή προγράμματος');
 viewer.innerHTML='<div class="ws-tools"><button type="button" aria-pressed="false">Μεγέθυνση</button><a target="_blank" rel="noopener">Πρωτότυπο ↗</a><button type="button" autofocus>Κλείσιμο</button></div><div class="ws-viewport" tabindex="0" role="region" aria-label="Πρόγραμμα"></div>';
 document.body.append(viewer);
 const img=document.createElement('img'),screen=viewer.querySelector('.ws-viewport');
 const [zoom,close]=viewer.querySelectorAll('button');
 const source=viewer.querySelector('a');
 img.alt=preview.alt;
 function magnify(large){
  viewer.classList.toggle('is-large',large);zoom.setAttribute('aria-pressed',String(large));
  zoom.textContent=large?'Σμίκρυνση':'Μεγέθυνση';screen.scrollTop=screen.scrollLeft=0;
 }
 zoom.onclick=()=>magnify(!viewer.classList.contains('is-large'));
 img.onclick=zoom.onclick; close.onclick=()=>viewer.close();
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
 img.onerror=()=>{if(img.src!==preview.src)img.src=preview.src};
 document.querySelectorAll('.ws-program-area a[href],a.ws-program-link').forEach(link=>{
  if(!/\.(webp|svg|png|jpe?g)(\?|$)/i.test(link.href))return;
  link.setAttribute('aria-haspopup','dialog');
  link.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
   e.preventDefault();source.href=link.href;img.src=link.href;screen.replaceChildren(img);
   magnify(false);viewer.showModal();
  });
 });
})();
