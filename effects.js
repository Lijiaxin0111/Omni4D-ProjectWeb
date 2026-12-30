(() => {
 'use strict';
 // Highlight the table cell, its row and its metric column without adding controls.
 const selector='.result-table,.case-score-table,.evaluation-table';
 let table=null,cell=null;
 function clear(){if(table)table.querySelectorAll('.is-hover-cell,.is-hover-column,.is-hover-row').forEach(el=>el.classList.remove('is-hover-cell','is-hover-column','is-hover-row'));table=null;cell=null}
 function highlight(target){
  const next=target?.closest?.('td,th'),nextTable=next?.closest(selector);if(!next||!nextTable)return;
  if(next===cell)return;clear();cell=next;table=nextTable;
  next.classList.add('is-hover-cell');next.parentElement.classList.add('is-hover-row');
  const index=next.cellIndex;table.querySelectorAll('tr').forEach(row=>row.cells[index]?.classList.add('is-hover-column'));
 }
 document.addEventListener('pointerover',e=>highlight(e.target));
 document.addEventListener('pointerout',e=>{if(table&&!table.contains(e.relatedTarget))clear()});
 document.addEventListener('focusin',e=>highlight(e.target));
 document.addEventListener('focusout',e=>{if(table&&!table.contains(e.relatedTarget))clear()});
})();

(() => {
 'use strict';
 // Prepare blocks below the fold before observing, avoiding a visible-to-hidden flash.
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(motion.matches||!window.IntersectionObserver)return;
 const selector=[
  '.paper-credits','.section-heading','.abstract-copy',
  '.contributions','.research-context','.paper-teaser',
  '.explorer-tabs','#browse-cases>.explorer-toolbar','#case-grid',
  '.method-principles','#rsi-framework','.implementation-copy',
  '.experience-demo','.experience-links','.result-controls','#result-panel',
  '.result-reading','.results-secondary>div','.evaluation-browser',
  '.benchmark-copy','.annotation-figure','.protocol-layout>div',
  '.evolution-metrics','.closing-section>div:first-child',
  '.closing-section details','.citation-heading','#bibtex'
 ].join(',');
 // Reveal each block once; never multiply opacity on nested targets.
 const candidates=[...document.querySelectorAll(selector)];
 const targets=candidates.filter(el=>!candidates.some(parent=>parent!==el&&parent.contains(el)));
 const running=new Set();
 let observer;
 function finish(el){running.delete(el);el.dataset.scrollReveal='done';observer?.unobserve(el)}
 function show(el){
  if(el.dataset.scrollReveal!=='ready')return;
  observer.unobserve(el);
  if(motion.matches||document.hidden||el.contains(document.activeElement)){finish(el);return}
  running.add(el);el.dataset.scrollReveal='running';
 }
 observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting)show(entry.target)});
 },{threshold:.08,rootMargin:'0px 0px -40px 0px'});
 // Batch initial layout reads before changing styles.
 const bounds=targets.map(el=>el.getBoundingClientRect());
 targets.forEach((el,index)=>{
  const r=bounds[index];
  if(r.height&&r.top<innerHeight){el.dataset.scrollReveal='done';return}
  el.dataset.scrollReveal='ready';observer.observe(el);
 });
 document.addEventListener('transitionend',event=>{
  if(event.propertyName==='transform'&&running.has(event.target))finish(event.target);
 });
 function finishAll(){observer.disconnect();targets.forEach(finish)}
 motion.addEventListener('change',event=>{if(event.matches)finishAll()});
 addEventListener('beforeprint',finishAll);
 document.addEventListener('focusin',event=>{const el=event.target.closest?.('[data-scroll-reveal]');if(el)finish(el)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)[...running].forEach(finish)});
})();

(() => {
 'use strict';
 const section=document.querySelector('.benchmark-numbers');if(!section)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(motion.matches){section.dataset.countUp='reduced';return}
 const entries=[...section.children].map(card=>({card,number:card.querySelector('strong'),target:Number(card.querySelector('strong')?.textContent)})).filter(entry=>entry.number&&Number.isFinite(entry.target));
 if(!entries.length)return;
 let frame=0,start=0,started=false,observer;
 const animations=[],duration=1050,stagger=80;
 entries.forEach(({card,number,target})=>{
  // Keep the final factual value available to screen readers during the visual count.
  const accessible=document.createElement('span');accessible.className='sr-only';accessible.textContent=String(target)+' ';card.insertBefore(accessible,number);number.setAttribute('aria-hidden','true');number.textContent='0';
 });
 section.dataset.countUp='pending';
 function complete(){cancelAnimationFrame(frame);frame=0;entries.forEach(({number,target})=>number.textContent=String(target));animations.forEach(animation=>animation.cancel());section.dataset.countUp='complete';observer?.disconnect()}
 function tick(now){
  if(!start)start=now;
  entries.forEach(({number,target},index)=>{const progress=Math.max(0,Math.min(1,(now-start-index*stagger)/duration)),eased=1-Math.pow(1-progress,3);number.textContent=String(Math.round(target*eased))});
  if(now-start<duration+(entries.length-1)*stagger)frame=requestAnimationFrame(tick);else complete();
 }
 function reveal(){
  if(started)return;started=true;observer?.disconnect();
  if(motion.matches){complete();return}
  section.dataset.countUp='running';
  entries.forEach(({card},index)=>animations.push(card.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:index*stagger,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})));
  frame=requestAnimationFrame(tick);
 }
 motion.addEventListener('change',event=>{if(event.matches)complete()});
 if(!('IntersectionObserver' in window)){complete();return}
 observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))reveal()},{threshold:.2});observer.observe(section);
})();
