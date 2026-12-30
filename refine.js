(() => {
 'use strict';
 const $=id=>document.getElementById(id),all=(s,r=document)=>[...r.querySelectorAll(s)],ui=window.OMNI_UI;
 if(!ui)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rail=document.querySelector('.reading-rail'),links=all('[data-rail]');
 const scrub=document.createElement('input');scrub.id='rail-scrub';scrub.type='range';scrub.min='0';scrub.max='100';scrub.step='.1';scrub.className='rail-scrub';scrub.setAttribute('aria-label','Page reading position');rail.prepend(scrub);
 const railFill=$('rail-fill'),railPercent=$('rail-percent');
 let railMax=1,railHeight=innerHeight,railPositions=[],railDirty=true,railActive=-1,railRounded=-1;
 function updateRail(){
  const y=scrollY;
  if(railDirty){
   // Read geometry together; markers only move when the page layout changes.
   railHeight=innerHeight;railMax=Math.max(1,document.documentElement.scrollHeight-railHeight);
   railPositions=links.map((a,i)=>i===0?0:$(a.dataset.rail).getBoundingClientRect().top+y);
   links.forEach((a,i)=>a.style.top=Math.min(100,railPositions[i]/railMax*100)+'%');
   railDirty=false;
  }
  const p=Math.max(0,Math.min(100,y/railMax*100)),rounded=Math.round(p);
  railFill.style.transform='translateX(-.5px) scaleY('+p/100+')';
  if(rounded!==railRounded){railPercent.textContent=rounded+'%';railRounded=rounded}
  scrub.value=String(p);
  let active=0;railPositions.forEach((top,i)=>{if(top-y<railHeight*.33)active=i});
  if(active!==railActive){links.forEach((a,i)=>{a.classList.toggle('is-current',i===active);a.classList.toggle('is-past',i<active);if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});railActive=active}
 }
 let scheduled=false;function requestRail(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;updateRail()})}}
 function refreshRail(){railDirty=true;requestRail()}
 addEventListener('scroll',requestRail,{passive:true});addEventListener('resize',refreshRail);new ResizeObserver(refreshRail).observe(document.body);
 document.fonts?.ready.then(refreshRail);addEventListener('load',refreshRail,{once:true});
 scrub.addEventListener('input',()=>{scrollTo({top:Number(scrub.value)/100*railMax,behavior:'instant'});requestRail()});updateRail();

 function setBrowse(name){all('[data-browse]').forEach(b=>{const active=b.dataset.browse===name;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$('browse-'+b.dataset.browse).hidden=!active});refreshRail()}
 all('[data-browse]').forEach((b,i,tabs)=>{b.addEventListener('click',()=>setBrowse(b.dataset.browse));b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;setBrowse(tabs[n].dataset.browse);tabs[n].focus()})});
 addEventListener('omni:case',()=>{if(location.protocol==='file:')return;const url=new URL(location.href);url.searchParams.set('case',ui.selected.key);history.replaceState(null,'',url.pathname+url.search+url.hash)});
 $('case-prev').addEventListener('click',()=>{const list=ui.visibleCases(),i=list.indexOf(ui.selected);if(list.length)ui.select(list[(i+list.length-1)%list.length].key)});
 $('case-next').addEventListener('click',()=>{const list=ui.visibleCases(),i=list.indexOf(ui.selected);if(list.length)ui.select(list[(i+1)%list.length].key)});
 ui.setLoop(true);
 const theatre=$('theatre-dialog');let placeholder=null;
 $('theatre-open').addEventListener('click',()=>{ui.pause();placeholder=document.createComment('viewer position');$('case-viewer').before(placeholder);$('theatre-content').append($('case-viewer'));theatre.showModal();$('theatre-open').hidden=true});
 theatre.addEventListener('close',()=>{ui.pause();if(placeholder){placeholder.replaceWith($('case-viewer'));placeholder=null}$('theatre-open').hidden=false;requestRail()});

 const explain={
  video:['FVD','Video-distribution similarity, reported as improvement in FVD utility q = F₀ / (F₀ + FVD), with F₀ = 2155.4597. Raw FVD is lower-is-better; utility improvement is higher-is-better.'],
  motion:['Dynamic IoU','Frame-averaged mask overlap for dynamic objects. The chart shows the improvement at A22 over the shared A0 baseline.'],
  physics:['GeoPhys','Physical plausibility measured with GeoPhys DINOv3. The chart shows the improvement at A22 over the shared A0 baseline.']
 };
 let explainKey='video';
 function drawExplanation(){
  const [title,description]=explain[explainKey],results=window.OMNI_REPORTED_RESULTS;
  $('explain-title').textContent=title;$('explain-description').textContent=description;
  all('[data-explain]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.explain===explainKey)));
  const vals=[results[explainKey][2][0],results[explainKey][3][0]],min=Math.min(0,...vals)*1.15,max=Math.max(0,...vals)*1.15,span=max-min,zero=-min/span*100;
  $('explain-bars').innerHTML=vals.map((v,i)=>'<div class="explain-bar" data-method="'+(i?'eager':'dream')+'"><span>'+['Dream-RSI · A22','EAGER4D · A22'][i]+'</span><i style="--zero:'+zero+'%" aria-hidden="true"><b style="left:'+(Math.min(v,0)-min)/span*100+'%;width:'+Math.abs(v)/span*100+'%"></b></i><span>'+(v>=0?'+':'−')+Math.abs(v).toFixed(4)+'</span></div>').join('');
 }
 all('[data-explain]').forEach(b=>b.addEventListener('click',()=>{explainKey=b.dataset.explain;drawExplanation()}));
 $('explain-watch').addEventListener('click',()=>{document.querySelector('[data-metric="'+explainKey+'"]').click();$('results').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})});drawExplanation();

})();
