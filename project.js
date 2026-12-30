(() => {
 'use strict';
 const $=id=>document.getElementById(id),all=(s,r=document)=>[...r.querySelectorAll(s)];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const data=window.OMNI_CASES||[],normals=window.OMNI_NORMALS||{};
 const autoStates=new WeakMap();
 const safePlay=v=>v.play().catch(()=>{});
 const autoObserver=new IntersectionObserver(entries=>entries.forEach(e=>{autoStates.set(e.target,e.isIntersecting);if(e.isIntersecting&&!reduced&&!document.hidden&&!e.target.dataset.paused)safePlay(e.target);else e.target.pause()}),{threshold:.15});
 all('.auto-video').forEach(v=>autoObserver.observe(v));
 let heroPaused=reduced;
 $('hero-play').setAttribute('aria-label',heroPaused?'Play hero videos':'Pause hero videos');
 $('hero-play').innerHTML=heroPaused?'▶':'Ⅱ';
 $('hero-play').addEventListener('click',()=>{heroPaused=!heroPaused;all('.hero video').forEach(v=>{v.dataset.paused=heroPaused?'yes':'';heroPaused?v.pause():safePlay(v)});$('hero-play').setAttribute('aria-label',heroPaused?'Play hero videos':'Pause hero videos');$('hero-play').textContent=heroPaused?'▶':'Ⅱ'});
 $('hero-world').addEventListener('timeupdate',()=>{const a=$('hero-world');if(a.paused)return;for(const b of all('.hero video:not(#hero-world)'))if(b.readyState>=1&&Math.abs(a.currentTime-b.currentTime)>.14)b.currentTime=a.currentTime});
 $('hero-normal')?.addEventListener('loadedmetadata',()=>{$('hero-normal').currentTime=$('hero-world').currentTime});
 $('menu-toggle').addEventListener('click',()=>{const open=$('main-nav').classList.toggle('is-open');$('menu-toggle').setAttribute('aria-expanded',String(open));$('menu-toggle').textContent=open?'Close −':'Menu +'});
 all('#main-nav a').forEach(a=>a.addEventListener('click',()=>{$('main-nav').classList.remove('is-open');$('menu-toggle').setAttribute('aria-expanded','false');$('menu-toggle').textContent='Menu +'}));
 let scrollScheduled=false;
 function onScroll(){scrollScheduled=false;const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.reading-progress').style.transform='scaleX('+(max>0?scrollY/max:0)+')';const sections=all('#main-nav a').map(a=>({a,target:document.querySelector(a.getAttribute('href'))}));let active=null;sections.forEach(s=>{if(s.target.getBoundingClientRect().top<innerHeight*.35)active=s.a});sections.forEach(s=>s.a.classList.toggle('active',s.a===active))}
 addEventListener('scroll',()=>{if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

 let selected=data.find(c=>c.key===(new URLSearchParams(location.search).get('case')||'tennis'))||data[0],filter='All',layout='side',baseIndex=0,videos=[],playing=false,generation=0,seekGeneration=0;
 let activeFocus=null,focusEnabled=false,detailExpanded=false,focusPinned=false;
 let extraFilter=()=>true,comparisonIndex=selected.methods.length-1,viewerLoop=true;
 let previewObserver,stopFrameSync=()=>{};
 const media=$('viewer-media'),timeControl=$('viewer-time');
 function baselineIndices(c=selected){return c.methods.map((m,i)=>m.kind==='baseline'?i:-1).filter(i=>i>=0)}
 function initialIndex(c=selected){return c.methods.findIndex(m=>m.kind==='baseline'&&/\bA0\b/.test(m.label))}
 function methodName(m){return m.kind==='normals'?'Rendered normals':m.kind==='ours'?'EAGER4D':/Dream-RSI/.test(m.label)?'Dream-RSI':'Astra'}
 function checkpoint(m){return m.label.match(/\bA\d+\b/)?.[0]||''}
 function visibleCases(){return data.filter(c=>(filter==='All'||c.category===filter)&&extraFilter(c))}
 function drawTiles(){
  if(previewObserver)previewObserver.disconnect();
  all('.case-tile video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()});
  $('case-grid').innerHTML=visibleCases().map(c=>{const last=c.methods.at(-1);return '<button type="button" class="case-tile" data-key="'+c.key+'" aria-pressed="'+(c===selected)+'" aria-label="View '+esc(c.title)+' at '+c.checkpoint+'"><div class="tile-media"><img src="'+last.poster+'" alt="'+esc(c.title)+' reconstruction" loading="lazy"><span class="tile-badge">'+c.checkpoint+'</span></div><span class="tile-title">'+esc(c.title)+'</span><span class="tile-category">'+c.category+'</span></button>'}).join('');
  $('case-count').textContent=visibleCases().length+' case'+(visibleCases().length===1?'':'s');
  const count=document.querySelector('[data-filter="All"] span');if(count)count.textContent=String(data.length);
  all('.case-tile').forEach(tile=>{
   tile.addEventListener('click',()=>{selectCase(tile.dataset.key);$('case-viewer').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})});
   if(!reduced&&matchMedia('(hover:hover)').matches){let hovered=false;
    tile.addEventListener('pointerenter',()=>{hovered=true;let v=tile.querySelector('video');if(!v){const c=data.find(c=>c.key===tile.dataset.key);v=document.createElement('video');v.poster=c.methods.at(-1).poster;v.muted=true;v.playsInline=true;v.loop=true;v.preload='metadata';v.className='tile-preview';v.setAttribute('aria-hidden','true');v.src=c.methods.at(-1).src;tile.querySelector('.tile-media').append(v)}const reveal=()=>{if(hovered&&tile.isConnected&&v.readyState>=2)v.classList.add('is-ready')};if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(reveal);else if(v.readyState>=2)reveal();else v.addEventListener('loadeddata',reveal,{once:true});safePlay(v)});
    tile.addEventListener('pointerleave',()=>{hovered=false;const v=tile.querySelector('video');if(v){v.classList.remove('is-ready');v.pause()}});
   }
  });
 }
 function setPlayButton(){$('viewer-play').textContent=playing?'Ⅱ':'▶';$('viewer-play').setAttribute('aria-label',playing?'Pause comparison':'Play comparison')}
 function pause(){playing=false;videos.forEach(v=>v.pause());setPlayButton()}
 function ready(v){if(v.readyState>=2)return Promise.resolve();return new Promise((resolve,reject)=>{let t;const events=['loadeddata','canplay','seeked'];function clear(){clearTimeout(t);events.forEach(name=>v.removeEventListener(name,ok));v.removeEventListener('error',bad)}function ok(){if(v.readyState<2)return;clear();resolve()}function bad(){clear();reject(new Error('Video unavailable'))}events.forEach(name=>v.addEventListener(name,ok));v.addEventListener('error',bad,{once:true});t=setTimeout(()=>v.readyState>=2?ok():bad(),12000)})}
 function currentTime(){return videos[0]?.currentTime||0}
 function updateClock(){const t=currentTime();timeControl.value=String(Math.min(t,selected.duration));$('viewer-clock').value=t.toFixed(2)+' / '+selected.duration.toFixed(2)+' s'}
 async function seek(target){const token=++seekGeneration,g=generation;pause();const t=Math.max(0,Math.min(target,selected.duration));timeControl.value=String(t);$('viewer-clock').value=t.toFixed(2)+' / '+selected.duration.toFixed(2)+' s';try{await Promise.all(videos.map(ready));if(token!==seekGeneration||g!==generation)return;videos.forEach(v=>{v.currentTime=Math.min(t,v.duration-.001)});updateFocusViews()}catch{if(token===seekGeneration&&g===generation)$('viewer-clock').value='Video unavailable'}}
 async function play(){const g=generation;try{await Promise.all(videos.map(ready));if(g!==generation)return;const start=currentTime()>=selected.duration-.05||videos[0].ended?0:currentTime();videos.forEach(v=>{v.currentTime=Math.min(start,v.duration-.001);v.playbackRate=Number($('viewer-speed').value)});playing=true;setPlayButton();await Promise.all(videos.map(v=>v.play()))}catch{if(g===generation){pause();$('viewer-clock').value='Could not load video'}}}
 function drawFocusControls(){
  const highlights=selected.highlights||[];$('focus-toggle').disabled=!highlights.length;$('focus-toggle').closest('.focus-switch').hidden=!highlights.length;$('event-heading').textContent=highlights.length?'Details to inspect':'Key moments';
  $('event-buttons').innerHTML=highlights.length?highlights.map((f,i)=>'<button type="button" data-focus="'+i+'" aria-pressed="'+(f===activeFocus&&focusEnabled)+'" aria-expanded="false">'+esc(f.label)+' <span>'+f.time.toFixed(2)+' s</span></button>').join(''):selected.events.map(t=>'<button type="button" data-event="'+t+'">'+t.toFixed(2)+' s</button>').join('');
  all('[data-focus]').forEach(b=>b.addEventListener('click',()=>showFocus(Number(b.dataset.focus))));all('[data-event]').forEach(b=>b.addEventListener('click',()=>seek(Number(b.dataset.event))));
 }
 function updateFocusUI(){
  const focus=activeFocus,enabled=focusEnabled&&!!focus;
  $('focus-toggle').checked=enabled;$('viewer-focus').hidden=!enabled||!detailExpanded;$('viewer-note').hidden=enabled&&detailExpanded;media.classList.toggle('focus-mode',enabled);media.classList.toggle('has-focus-detail',enabled&&detailExpanded);
  all('[data-focus]').forEach(b=>{const active=(selected.highlights||[])[Number(b.dataset.focus)]===focus&&enabled;b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-expanded',String(active&&detailExpanded))});
  all('.focus-detail',media).forEach(el=>el.hidden=!enabled||!detailExpanded);
  all('.focus-region',media).forEach(el=>el.setAttribute('aria-expanded',String(detailExpanded)));
  if(!enabled){all('.focus-region,.focus-detail,.focus-mask',media).forEach(el=>el.hidden=true);return}
  $('focus-title').textContent=focus.label;$('focus-description').textContent=focus.description;
  $('focus-tradeoff').textContent=selected.comparisonNote||'';$('focus-tradeoff').hidden=!selected.comparisonNote;
  $('focus-window').textContent='The box follows the target throughout the clip. Click a box to open or close its detail.';
  updateFocusViews();
 }
 function focusSample(v,focus=activeFocus){const track=window.OMNI_FOCUS_TRACKS?.cases?.[selected.key]?.[focus?.id]?.[v.dataset.focusSource];if(!track?.samples?.length)return null;const frame=Math.max(0,Math.min(track.samples.length-1,Math.round(v.currentTime*track.fps))),sample=track.samples[frame];return sample&&sample[4]>=.18&&sample[2]>.005&&sample[3]>.005?{sample,frame}:null}
 function matchFocusBaseline(){const preferred=selected.methods.findIndex(m=>m.kind==='baseline'&&m.label===activeFocus?.baseline);if(preferred<0||preferred===baseIndex||preferred===comparisonIndex)return false;baseIndex=preferred;return true}
 function followFocus(){
  if(focusPinned)return false;
  const visible=(selected.highlights||[]).filter(f=>videos.some(v=>focusSample(v,f)));
  const next=visible.sort((a,b)=>Math.abs(a.time-currentTime())-Math.abs(b.time-currentTime()))[0];
  if(!next||next===activeFocus)return false;activeFocus=next;return true;
 }
 function updateFocusViews(){
  if(!focusEnabled||!activeFocus)return;
  if(followFocus()){updateFocusUI();return}
  // Read figure geometry together before placing boxes and drawing optional crops.
  const frames=videos.map(v=>{if(v.dataset.mediaKind==='normals')return null;const figure=v.closest('figure'),box=figure.querySelector('.focus-region'),detail=figure.querySelector('.focus-detail'),mask=figure.querySelector('.focus-mask');if(!box||!detail||v.readyState<2||v.seeking)return null;return{v,figure,box,detail,mask,tracked:focusSample(v),vr:v.getBoundingClientRect(),fr:figure.getBoundingClientRect()}}).filter(Boolean);
  frames.forEach(({v,figure,box,detail,mask,tracked,vr,fr})=>{
   detail.hidden=!detailExpanded;
   if(!tracked){box.hidden=true;if(mask)mask.hidden=true;figure.dataset.tracking='unavailable';detail.querySelector('span').textContent='Target out of view / uncertain';const canvas=detail.querySelector('canvas');canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);return}
   const [x,y,w,h]=tracked.sample;figure.dataset.tracking='active';figure.dataset.trackFrame=String(tracked.frame);detail.querySelector('span').textContent='Tracked detail';
   const scale=Math.min(vr.width/v.videoWidth,vr.height/v.videoHeight),width=v.videoWidth*scale,height=v.videoHeight*scale;
   box.style.left=vr.left-fr.left+(vr.width-width)/2+x*width+'px';box.style.top=vr.top-fr.top+(vr.height-height)/2+y*height+'px';box.style.width=w*width+'px';box.style.height=h*height+'px';box.hidden=false;
   if(mask){mask.style.left=vr.left-fr.left+(vr.width-width)/2+'px';mask.style.top=vr.top-fr.top+(vr.height-height)/2+'px';mask.style.width=width+'px';mask.style.height=height+'px';mask.querySelector('path').setAttribute('d','M0 0H1V1H0Z M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z');mask.hidden=false}
   if(detailExpanded){const canvas=detail.querySelector('canvas'),cw=480,ch=270;if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}const ctx=canvas.getContext('2d'),sw=w*v.videoWidth,sh=h*v.videoHeight,zoom=Math.min(cw/sw,ch/sh);ctx.clearRect(0,0,cw,ch);ctx.drawImage(v,x*v.videoWidth,y*v.videoHeight,sw,sh,(cw-sw*zoom)/2,(ch-sh*zoom)/2,sw*zoom,sh*zoom)}
  });
 }
 function resetFocus(){focusEnabled=false;detailExpanded=false;focusPinned=false;updateFocusUI()}
 function showFocus(index){const focus=selected.highlights?.[index];if(!focus)return;activeFocus=focus;focusEnabled=true;detailExpanded=true;focusPinned=true;if(matchFocusBaseline()){updateReferenceOptions();renderMedia(currentTime())}else updateFocusUI();seek(focus.time)}
 $('focus-toggle').addEventListener('change',()=>{focusEnabled=$('focus-toggle').checked;detailExpanded=false;focusPinned=false;if(focusEnabled&&matchFocusBaseline()){const t=currentTime(),resume=playing;updateReferenceOptions();renderMedia();const g=generation;seek(t).then(()=>{if(resume&&g===generation)play()})}else updateFocusUI()});
 $('focus-clear').addEventListener('click',()=>{detailExpanded=false;focusPinned=false;updateFocusUI()});
 new ResizeObserver(updateFocusViews).observe(media);
 function updateReferenceOptions(){const indices=baselineIndices().filter(i=>i!==comparisonIndex);$('baseline-select').innerHTML=indices.map(i=>'<option value="'+i+'">'+esc(methodName(selected.methods[i]))+'</option>').join('');$('baseline-select').value=String(baseIndex);$('baseline-control').hidden=!indices.length}
 function renderMedia(start=0){
  stopFrameSync();generation++;seekGeneration++;pause();videos.forEach(v=>{v.removeAttribute('src');v.load()});
  const baseline=baselineIndices().filter(i=>i!==comparisonIndex),list=[...(baseline.includes(baseIndex)?[selected.methods[baseIndex]]:[]),selected.methods[comparisonIndex]];
  const normal=selected.group==='object'?normals[selected.key]:null;
  const paired=normal&&normal.rgb===selected.methods[comparisonIndex].src;
  const normalMethod=paired?{kind:'normals',label:'Rendered normals · '+normal.method,src:normal.src,poster:normal.poster}:null;
  media.className='viewer-media '+(list.length===1?'single-render':'two-up');
  const videoMarkup=m=>'<video muted playsinline preload="auto" poster="'+m.poster+'" src="'+m.src+'" data-media-kind="'+m.kind+'" data-focus-source="'+esc(m.src)+'" aria-label="'+esc(m.label+' · '+selected.title)+'"></video>';
  media.innerHTML=list.map((m,i)=>{
   const pair=paired&&i===list.length-1,canFocus=!!selected.highlights?.length;
   const focus=canFocus?'<button type="button" class="focus-region" aria-label="Open tracked detail: '+esc(methodName(m))+'" aria-expanded="false" hidden></button><div class="focus-detail" hidden><span>Tracked detail</span><canvas aria-label="'+esc('Magnified tracked detail · '+m.label)+'" role="img"></canvas></div>':'';
   const content=pair?'<div class="normal-stage" style="--normal-split:50%">'+videoMarkup(m)+videoMarkup(normalMethod)+'<span class="normal-side normal-rgb" aria-hidden="true">RGB</span><span class="normal-side normal-surface" aria-hidden="true">Normals</span><span class="normal-divider" aria-hidden="true"></span><input class="normal-wipe" type="range" min="0" max="100" step="1" value="50" aria-label="RGB and rendered normals comparison" aria-valuetext="50% RGB, 50% normals"></div>':videoMarkup(m);
   return '<figure data-kind="'+m.kind+'"'+(pair?' class="normal-pair"':'')+'><figcaption><span>'+esc(methodName(m))+(pair?' / Normals':'')+'</span>'+(checkpoint(m)?'<span class="checkpoint-label">'+checkpoint(m)+'</span>':'')+'</figcaption>'+content+focus+'</figure>';
  }).join('');
  all('.normal-wipe',media).forEach(input=>input.addEventListener('input',()=>{const stage=input.closest('.normal-stage'),value=Number(input.value);stage.style.setProperty('--normal-split',value+'%');stage.querySelector('.normal-rgb').hidden=value<12;stage.querySelector('.normal-surface').hidden=value>88;input.setAttribute('aria-valuetext',value+'% RGB, '+(100-value)+'% normals')}));
  if(normalMethod)list.push(normalMethod);
  all('.focus-region',media).forEach(b=>b.addEventListener('click',()=>{detailExpanded=!detailExpanded;focusPinned=detailExpanded;updateFocusUI()}));
  videos=all('video',media);videos.forEach(v=>{v.muted=true;v.loop=viewerLoop;v.playbackRate=Number($('viewer-speed').value);v.addEventListener('ended',pause);v.addEventListener('seeked',updateFocusViews);v.addEventListener('loadeddata',()=>{if(!playing&&v!==videos[0]&&Math.abs(v.currentTime-currentTime())>.05)v.currentTime=Math.min(currentTime(),v.duration-.001);updateFocusViews()})});
  const master=videos[0],renderGeneration=generation;
  const syncVideos=()=>{if(playing)videos.slice(1).forEach(v=>{if(v.readyState>=2&&!v.seeking&&Math.abs(v.currentTime-master.currentTime)>Math.max(.05,1.5/selected.fps))v.currentTime=Math.min(master.currentTime,v.duration-.001)});updateFocusViews()};
  master.addEventListener('timeupdate',()=>{updateClock();syncVideos()});
  if(master.requestVideoFrameCallback){let callback;const frame=()=>{if(renderGeneration!==generation)return;syncVideos();callback=master.requestVideoFrameCallback(frame)};callback=master.requestVideoFrameCallback(frame);stopFrameSync=()=>master.cancelVideoFrameCallback(callback)}else stopFrameSync=()=>{};
  timeControl.max=String(selected.duration);timeControl.step=String(1/selected.fps);timeControl.value='0';updateClock();if(start>0)seek(start);
  media.setAttribute('aria-label','Synchronized comparison: '+list.map(methodName).join(', '));updateFocusUI();window.dispatchEvent(new CustomEvent('omni:media',{detail:{case:selected,methods:list,layout}}));
 }
 function selectMethod(index){if(selected.methods[index]?.kind!=='ours')return;comparisonIndex=index;renderMedia(currentTime())}
 function selectCase(key){const c=data.find(c=>c.key===key);if(!c)return;selected=c;comparisonIndex=c.methods.findIndex(m=>m.kind==='ours');if(comparisonIndex<0)comparisonIndex=c.methods.length-1;
  baseIndex=c.methods.findIndex(m=>m.kind==='baseline'&&/Dream-RSI/.test(m.label));if(baseIndex<0)baseIndex=initialIndex(c);if(baseIndex<0)baseIndex=baselineIndices(c).find(i=>i!==comparisonIndex)??0;
  activeFocus=c.highlights?.[0]||null;focusEnabled=false;detailExpanded=false;focusPinned=false;
  all('.case-tile').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===key)));
  $('viewer-title').textContent=c.title;$('viewer-category').textContent=c.category.toUpperCase();$('viewer-version').textContent=c.checkpoint;
  $('viewer-note').textContent=c.split+' · '+c.note;
  updateReferenceOptions();drawFocusControls();
  renderMedia(0);window.dispatchEvent(new CustomEvent('omni:case',{detail:c}));
 }
 all('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawTiles();if(!visibleCases().includes(selected)&&visibleCases().length)selectCase(visibleCases()[0].key)}));
 $('viewer-play').addEventListener('click',()=>playing?pause():play());timeControl.addEventListener('input',()=>seek(Number(timeControl.value)));$('viewer-speed').addEventListener('change',()=>videos.forEach(v=>v.playbackRate=Number($('viewer-speed').value)));
 $('baseline-select').addEventListener('change',()=>{const t=currentTime();baseIndex=Number($('baseline-select').value);detailExpanded=false;focusPinned=false;renderMedia(t)});
 let dragging=false;function scrubAt(e){const r=e.target.closest('video')?.getBoundingClientRect();if(r)seek((e.clientX-r.left)/r.width*selected.duration)}
 media.addEventListener('pointerdown',e=>{if(!e.target.closest('video'))return;dragging=true;media.setPointerCapture(e.pointerId);scrubAt(e)});media.addEventListener('pointermove',e=>{if(dragging)scrubAt(e)});media.addEventListener('pointerup',()=>dragging=false);media.addEventListener('pointercancel',()=>dragging=false);
 new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)pause()}),{threshold:0}).observe($('case-viewer'));
 drawTiles();if(selected)selectCase(selected.key);


 // Connect retrieved experience to archived qualitative examples.
 all('[data-inspect]').forEach(b=>b.addEventListener('click',()=>{filter='All';all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter==='All')));selectCase(b.dataset.inspect);drawTiles();const time=Number(b.dataset.time),index=(selected.highlights||[]).findIndex(f=>Math.abs(f.time-time)<.08);if(index>=0&&selected.highlights[index]!==activeFocus)showFocus(index);else{if(index<0)resetFocus();seek(time)}$('case-viewer').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})}));

 // Exact reported values from Table 2. No checkpoint trajectories are invented.
 const methods=['A-Evolve','Evo-Harness','Dream-RSI','EAGER4D'];
 const results={
  video:[[.0237,.0259,.0112,-.0033],[.0057,.0174,.0121,-.0102],[.0102,.0270,.0138,-.0104],[.0393,.0344,.0183,-.0052]],
  motion:[[-.0059,-.0073,.0400,-.0420],[-.0186,-.0057,.0318,-.0380],[.0536,.0421,.0560,-.0381],[.0657,.0430,.0531,-.0312]],
  physics:[[-.0055,-.0070,.0247,-.0266],[-.0151,-.0120,.0179,-.0229],[-.0144,-.0043,.0202,-.0250],[.0045,.0020,.0217,-.0202]]
 };
 window.OMNI_REPORTED_RESULTS=results;
 const definitions={motion:'Dynamic IoU measures frame-averaged 2D mask overlap for dynamic objects.',video:'Video similarity uses I3D-400 FVD with 16 uniformly sampled frames per video. FVD is computed over all test videos and converted to bounded utility q = F₀ / (F₀ + FVD), with fixed F₀ = 2155.4597. For FVD, plasticity and stability are computed from changes in normalized cohort-level scores between evaluated checkpoints.',physics:'Motion and physical plausibility use Dynamic IoU and GeoPhys DINOv3, respectively.'};
 let metric='motion';const signed=v=>(v>=0?'+':'−')+Math.abs(v).toFixed(4);
 function renderResults(){const rows=results[metric],q=Number($('result-quantity').value),values=rows.map(r=>r[q]),min=Math.min(0,...values),max=Math.max(0,...values),span=max-min||1,zero=-min/span*100;
  $('result-chart').innerHTML=methods.map((m,i)=>{const v=values[i],left=v>=0?zero:(v-min)/span*100,width=Math.abs(v)/span*100;return '<div class="chart-row '+(i===3?'ours':'')+'"><span>'+m+'</span><div class="chart-track"><i class="chart-zero" style="left:'+zero+'%"></i><div class="chart-fill" style="left:'+left+'%;width:'+width+'%"></div></div><span>'+signed(v)+'</span></div>'}).join('');
  $('result-rows').innerHTML=methods.map((m,i)=>'<tr class="'+(i===3?'ours':'')+'"><th scope="row">'+m+'</th>'+rows[i].map((v,j)=>'<td class="'+(v===Math.max(...rows.map(r=>r[j]))?'best':'')+'">'+signed(v)+'</td>').join('')+'</tr>').join('');
  if(!reduced)all('.chart-fill').forEach((bar,i)=>{bar.style.transformOrigin=values[i]<0?'right':'left';bar.animate([{transform:'scaleX(0)',opacity:.3},{transform:'scaleX(1)',opacity:1}],{duration:550,easing:'cubic-bezier(.2,.7,.3,1)'})});
  $('metric-definition').textContent=definitions[metric]+' Higher is better for all four measures, including stability (≤ 0).';
  all('[data-metric]').forEach(b=>{const active=b.dataset.metric===metric;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1});$('result-panel').setAttribute('aria-labelledby','metric-'+metric);
 }
 all('[data-metric]').forEach((b,i,tabs)=>{b.addEventListener('click',()=>{metric=b.dataset.metric;renderResults()});b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const next=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;metric=tabs[next].dataset.metric;renderResults();tabs[next].focus()})});$('result-quantity').addEventListener('change',renderResults);
 const ablations={full:[.0393,.0657,.0045],heg:[.0069,.0002,-.0052],noaee:[.0266,.0274,-.0119],noccse:[.0188,.0331,-.0013],dream:[.0102,.0536,-.0144]};
 const ablationNotes={full:'HEG, AEE, and CCSE denote hierarchical experience graph, adaptive experience extraction, and class-conditioned self-evaluation, respectively.',heg:'HEG alone improves the GeoPhys terminal advantage over Dream-RSI but reduces the FVD and Dynamic IoU terminal advantages. Thus, structured experience organization alone does not guarantee effective self-improvement.',noaee:'Without adaptive extraction, class-conditioned evaluation produces slightly larger positive changes in GeoPhys, but these gains are outweighed by larger regressions, resulting in a lower terminal advantage.',noccse:'When AEE is enabled, CCSE improves both gain acquisition and retention. Class-specific feedback is more effective when the experience underlying it is continually refined.',dream:'Dream-RSI produces the strongest positive motion changes, but also incurs larger motion regressions than EAGER4D and loses physical plausibility quality.'};
 let ablation='full';
 function renderAblation(){$('ablation-values').innerHTML=ablations[ablation].map((v,i)=>'<div class="'+(v<0?'negative':'')+'"><strong>'+signed(v)+'</strong><span>'+['FVD utility','Dynamic IoU','GeoPhys'][i]+'</span></div>').join('');$('ablation-explanation').textContent=ablationNotes[ablation];all('[data-ablation]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ablation===ablation)))}
 all('[data-ablation]').forEach(b=>b.addEventListener('click',()=>{ablation=b.dataset.ablation;renderAblation()}));renderResults();renderAblation();

 all('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});d.addEventListener('close',()=>document.body.classList.remove('dialog-open'))});
 $('copy-citation').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('bibtex').textContent);$('copy-status').textContent='BibTeX copied.';$('copy-citation').textContent='Copied ✓'}catch{const range=document.createRange();range.selectNodeContents($('bibtex'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);$('copy-status').textContent='Citation selected. Press Ctrl+C to copy.'}});
 all('details').forEach(d=>d.addEventListener('toggle',()=>{const icon=d.querySelector('summary>span');if(icon)icon.textContent=d.open?'−':'+'}));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){all('video').forEach(v=>v.pause());pause()}else{all('.auto-video').forEach(v=>{if(autoStates.get(v)&&!reduced&&!v.dataset.paused)safePlay(v)})}});
 window.OMNI_UI={get selected(){return selected},get videos(){return videos.slice()},get playing(){return playing},get layout(){return layout},get methodIndex(){return comparisonIndex},select:selectCase,selectMethod,seek,play,pause,
  setLoop(value){viewerLoop=value;videos.forEach(v=>v.loop=value)},
  filter(predicate){extraFilter=predicate;drawTiles()},category(value){filter=value;all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===value)));drawTiles()},visibleCases};
})();
