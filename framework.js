(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const panel = byId('rsi-framework');
  if (!panel) return;
  const use = byId('round-use'), learn = byId('round-learn');
  const play = byId('rsi-play');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const icon = body => `<svg viewBox="0 0 200 96" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  // A single video contains aligned source frames. Each window shows one tile.
  const film = (tile,poster) => `<span class="ev-film"><img src="assets/round/${poster}" alt=""><canvas data-tile="${tile}"></canvas></span>`;
  const graph = icon(`
    <g stroke="var(--line)" stroke-width="1.6">
      <path d="M17 48C58 48 43 14 86 14 S135 14 181 14 M17 48C58 48 43 82 86 82 S135 82 181 82 M84 48C133 48 128 14 181 14 M84 48C133 48 128 82 181 82"/>
      <g fill="var(--paper-light)"><circle cx="86" cy="14" r="6"/><circle cx="86" cy="82" r="6"/><circle cx="181" cy="14" r="5"/><circle cx="181" cy="82" r="5"/></g>
    </g>
    <path d="M17 48H181" stroke="var(--blue-tint)" stroke-width="3"/>
    <path class="ev-trace" d="M17 48H181" pathLength="100" stroke-width="3.5"/>
    <circle cx="17" cy="48" r="10" fill="white"/><circle cx="17" cy="48" r="4" fill="currentColor"/>
    <circle class="ev-ring" cx="86" cy="48" r="17" fill="var(--sky)" fill-opacity=".12" stroke="var(--sky)"/>
    <circle cx="86" cy="48" r="10" fill="currentColor"/>
    <circle class="ev-traveller" cx="17" cy="48" r="4" stroke="white" fill="var(--sky)"/>
    <circle cx="181" cy="48" r="13" fill="var(--navy)"/><path class="ev-mark" d="M175 48l4 4 8-9" pathLength="100" stroke-width="3" stroke="white"/>`);
  const eggCode = {
    fps:24000/1001, offset:6,
    lines:[
      'BEFORE impact: whole egg',
      'AT impact: split shell',
      'FOR EACH shell fragment:',
      '  Set a resting point',
      '  Ease toward that point',
      '  Drop to ground quickly',
      '  Stop falling on contact',
      '  Record frame position'
    ],
    samples:[
      {frame:15,start:0,line:0,title:'Approach',note:'The intact egg is just above the surface in both videos. Its projected size is similar.'},
      {frame:18,start:16,line:1,title:'Fracture',note:'The reference still shows a rounded, fractured shell. The rendered pieces flatten and separate too early.'},
      {frame:60,start:34,line:6,title:'Settling',note:'Both show a raised left shell and a low right shell. The smaller pieces end up in different positions.'}
    ]
  };
  const checkLines = [
    'FOR EACH stored visual check:',
    '  IF its class was not matched: skip it',
    '  Validate the wording of all three cues:',
    '    When does the check apply?',
    '    What should the agent look for?',
    '    What might be hard to judge?',
    '  Add the cues to the review instructions'
  ];
  function pseudocodeLine(text,index) {
    const formatted=text.replace(/\b(BEFORE|AT|FOR EACH|IF)\b/g,'<span class="py-key">$1</span>');
    return `<span class="py-line" data-line="${index}"><span class="py-number" aria-hidden="true">${index+1}</span><code>${formatted}</code></span>`;
  }
  function snippet(scene) {
    return `<span class="py-mini"><span class="py-file"><i></i>Motion</span>
      ${scene.samples.map(sample=>`<span class="py-line" data-line="${sample.line}">${sample.title}</span>`).join('')}</span>`;
  }
  function inspector(scene) {
    return `<div class="py-inspector">
      <div class="py-editor">
        <div class="py-tabs" role="group" aria-label="Teaching pseudocode">
          <button type="button" data-source="scene" aria-pressed="true">Shell motion</button>
          <button type="button" data-source="checks" aria-pressed="false">CCSE checks</button>
        </div>
        <div data-listing="scene">
          <strong>Pseudocode · Shell motion</strong>
          ${scene.lines.map(pseudocodeLine).join('')}
        </div>
        <div data-listing="checks" hidden>
          <strong>Pseudocode · Select visual checks</strong>
          ${checkLines.map(pseudocodeLine).join('')}
        </div>
      </div>
      <div class="py-review">
        <p class="py-purpose"></p>
        <h4>Visual self-check</h4>
        <div class="py-times" role="group" aria-label="Inspect a recorded observation">
          ${scene.samples.map((s,i)=>`<button type="button" data-sample="${i}">${(s.frame/scene.fps+1e-8).toFixed(3)} s</button>`).join('')}
        </div>
        <p class="py-observation" aria-live="polite"></p>
        <small>The observations summarize the agent’s comparison with the original video. Highlights link visible events to teaching pseudocode, not an execution trace.</small>
      </div>
    </div>`;
  }
  let sceneCode, sampleIndex, miniClock, selectedStill;
  function chooseSource(name) {
    for (const tab of panel.querySelectorAll('[data-source]'))
      tab.setAttribute('aria-pressed',String(tab.dataset.source===name));
    for (const listing of panel.querySelectorAll('[data-listing]'))
      listing.hidden=listing.dataset.listing!==name;
    panel.querySelector('.py-purpose').textContent=name==='scene' ?
      'At impact, the shell breaks into pieces. Each piece drops quickly to the surface while its sideways motion gradually slows. It can keep sliding after it lands.' :
      'CCSE adds visual checks for the matched classes to the agent’s instructions. The agent compares the render with the reference and records what it sees.';
  }
  function showCodeFrame(frame) {
    const cues=sceneCode.samples;
    const cue=frame>=cues[2].start?2:frame>=cues[1].start?1:0;
    if (miniClock) miniClock.textContent=(frame/sceneCode.fps+1e-8).toFixed(3)+' s';
    if (sampleIndex===cue) return;
    sampleIndex=cue;
    const current=cues[cue];
    for (const line of panel.querySelectorAll('.py-mini .py-line, [data-listing="scene"] .py-line'))
      line.classList.toggle('py-active',Number(line.dataset.line)===current.line);
  }
  function showObservation(i) {
    const cue=sceneCode.samples[i];
    for (const btn of panel.querySelectorAll('[data-sample]'))
      btn.setAttribute('aria-pressed',String(+btn.dataset.sample===i));
    panel.querySelector('.py-observation').textContent=cue.title+' · '+cue.note;
    showCodeFrame(cue.frame);
    // Frame-accurate review works on static hosts that do not support Range requests.
    const still=new Image();
    selectedStill=still;
    still.onload=()=>{
      if (selectedStill===still) paintTiles(still);
    };
    still.onerror=()=>{
      if (selectedStill!==still) return;
      selectedStill=null;
      if (clip.readyState>=1) clip.currentTime=(cue.frame-sceneCode.offset+.1)/sceneCode.fps;
    };
    still.src='assets/round/checks/egg-'+cue.frame+'.jpg';
  }
  const attempts = `<span class="ev-attempts">${[1,2,3].map(i =>
    `<span class="ev-take" style="--delay:${(i-1)*.38}s">${film(i,'candidate-'+i+'.png')}<i></i><i></i></span>`).join('')}</span>`;
  const update = icon(`
    <g stroke="var(--line)"><path d="M34 48C76 48 70 15 106 15H163M34 48H106"/>
    <g fill="white"><circle cx="106" cy="15" r="6"/><circle cx="163" cy="15" r="6"/><circle cx="106" cy="48" r="7"/></g></g>
    <path class="ev-trace" pathLength="100" d="M34 48C76 48 70 81 111 81H154" stroke-width="3"/>
    <circle cx="34" cy="48" r="14" fill="var(--green-tint)"/><circle cx="34" cy="48" r="6" fill="currentColor"/>
    <g class="ev-new"><circle cx="163" cy="81" r="14" fill="var(--lime)"/><path d="M156 81h14m-7-7v14" stroke="var(--ink)" stroke-width="2.6"/></g>
    <circle class="ev-ring" cx="163" cy="81" r="15" stroke="var(--lime)"/>`);
  const replay = icon(`
    <path d="M20 48C52 48 55 13 94 13S135 48 170 48M20 48C52 48 55 83 94 83S135 48 170 48" stroke="var(--line)"/>
    <g stroke="var(--line)" stroke-width="2.4">
      <path class="ev-fork" pathLength="100" d="M20 48C52 48 55 13 94 13S135 48 170 48"/>
      <path class="ev-fork" pathLength="100" style="--delay:.45s" d="M20 48C52 48 55 83 94 83S135 48 170 48"/>
    </g>
    <path class="ev-trace" pathLength="100" d="M20 48H170" stroke-width="3"/>
    <g fill="white"><circle cx="20" cy="48" r="9"/><circle cx="94" cy="48" r="9"/><circle cx="94" cy="13" r="6"/><circle cx="94" cy="83" r="6"/></g>
    <circle class="ev-traveller" cx="20" cy="48" r="4.5" stroke="white" fill="currentColor"/>
    <circle cx="174" cy="48" r="16" fill="currentColor"/><path class="ev-mark" pathLength="100" d="M166 48l6 6 10-12" stroke="white" stroke-width="3"/>`);
  const freeze = icon(`
    ${[0,1,2].map((i)=>`<g class="ev-layer" style="--delay:${i*.39}s"><path transform="translate(0 ${(2-i)*16})" d="M37 28L94 7l57 21v7L94 56 37 35Z" fill="${['var(--lime)','var(--green-tint)','var(--method-green-ink)'][i]}"/></g>`).join('')}
    <path class="ev-mark" pathLength="100" d="M81 28l10 8 18-14" stroke="white" stroke-width="3"/>
    <g class="ev-new"><circle cx="146" cy="65" r="23" fill="white"/><path d="M140 63v-5a6 6 0 0 1 12 0v5"/>
    <rect x="136" y="63" width="20" height="14" rx="3" fill="currentColor"/><path d="M146 68v4" stroke="white"/></g>`);
  const trainSteps = [
    [graph, 'Observe the impact', 'The shell breaks on contact.',
      'The agent samples a single video. It starts task 11 with the policy and experience from the first ten training scenes.'],
    [graph, 'Retrieve · HEG', 'Track each piece after contact.',
      'A broad class can help even when no child class fits. For example, the agent can track shell fragments separately from the spreading liquid. It receives no past scores or evidence IDs.'],
    [snippet(eggCode), 'Refine · CCSE', 'Inspect shell motion ↗',
      'The agent writes and renders scene code. It uses inherited self-checks and visual feedback from the reference to refine candidates within this scene. A10 stays fixed.'],
    [film(1,'render.png'), 'Select a render', 'Choose one of three attempts.',
      'The search returns one reconstruction. Training retains the other attempts as evidence too, including what failed.']
  ];
  const updates = [
    [attempts, 'Pool the evidence', 'Three attempts, one task.',
      'The host groups traces, self-checks and measured outcomes by task. Each task contributes at most one decisive vote per direction. Uncertain or conflicting evidence stays separate.'],
    [update, 'Update · AEE', 'Add “Enclosure breakup”.',
      'The shell initially contains the liquid. In the main run, “Enclosure breakup” becomes a child of “Overlapping effects”. The host validates the graph and evidence. The revised extraction recipe takes effect on later tasks.'],
    [replay, 'Select a policy', 'Replay past training traces.',
      'The policy improver reads the updated class evidence. Replay compares proposals using training traces to select the search policy for later scenes.'],
    [freeze, 'Freeze A11', '11 → 12 experience classes.',
      'The snapshot contains 12 classes. The next checkpoint carries the graph, checks, extraction recipe, policy and history into the next scene. A10 remains unchanged.']
  ];
  const testSteps = [
    [graph, 'Observe the motion', 'Read a held-out observation.',
      'The agent receives a held-out reference video and the frozen A22 checkpoint. It cannot read test annotations or evaluation scores.'],
    [graph, 'Retrieve · HEG', 'Which motion cues apply?',
      'The router can choose a matching path, a broad class or no match. It reads only the reference and the frozen catalog. The questions here illustrate possible checks.'],
    [replay, 'Refine · CCSE', 'Check the candidate motion.',
      'The agent can compare candidate motion with the reference and refine the code within this task. Neither the graph nor the policy changes.'],
    [freeze, 'Return the result', 'One reconstruction from A22.',
      'The evaluator scores the selected reconstruction separately. The next test scene receives no experience from this one.']
  ];
  // Two nodes per phase. The timeline animates the explanation, never the scores.
  const trainPhases = [
    ['Retrieve','Read A10','Before the first attempt, the agent matches the egg video to a broader class. It inherits a cue to track each piece after impact.'],
    ['Refine','Check the render','The agent renders candidates, checks where the fragments settle and compares them with the video. It returns one reconstruction.'],
    ['Extract','Learn from all three','The shell held the liquid before it broke. The agent proposes “Enclosure breakup” and counts the three attempts as one task.'],
    ['Publish','Freeze A11','The host checks the update and replays policy proposals. The next scene inherits a graph with 12 classes, updated checks and the selected policy.']
  ];
  const testPhases = [
    ['Retrieve','Read A22','The agent sees a new held-out video. It can reuse matching experience from A22 before it builds its first candidate.'],
    ['Refine','Keep A22 fixed','The agent checks the motion and refines this reconstruction. Evaluation ends here. The next video starts from the same checkpoint.']
  ];
  const selector = panel.querySelector('.ev-select');
  const clip = document.createElement('video');
  clip.muted = true; clip.playsInline = true; clip.loop = true; clip.preload = 'metadata';
  const INTERVAL = 7600, RETURN_AT = 6600;
  let steps=[], phases=[], tabs=[], views=[], index=0, component=0, elapsed=0, last=0, raf=0;
  let wantsPlay=!motion.matches, visible=false, running=false, testing=false;
  let transition=null, returning=false, allItems=[];

  const body=document.createElement('div'); body.className='tour-body';
  const stage=document.createElement('article'); stage.className='tour-stage';
  stage.setAttribute('aria-labelledby','tour-title');
  stage.innerHTML=`<div class="tour-stage-head"><span id="tour-position"></span><span id="tour-state">Component detail</span></div>
    <div class="tour-visual"><div class="tour-art"></div></div>
    <div class="tour-copy"><h3 id="tour-title"></h3><p id="tour-description"></p></div>
    <div class="tour-navigation"><button type="button" id="tour-prev" aria-label="Previous component">← Previous</button><button type="button" id="tour-next" aria-label="Next component">Next →</button></div>`;
  const map=document.createElement('div'); map.className='tour-map';
  for(const node of [...panel.children].filter(n=>n.classList.contains('round-band')||n.classList.contains('round-stop')))map.append(node);
  body.append(map,stage);panel.querySelector('.ev-story').after(body);
  const details=document.createElement('details');details.className='tour-code-details';
  details.innerHTML='<summary>Explore the pseudocode and visual self-checks</summary><div id="tour-code-content"></div>';
  panel.append(details);
  const art=stage.querySelector('.tour-art');

  function row(target,items,offset){
    target.innerHTML=items.map(([graphic,title,note],i)=>`<li><button type="button" class="round-step" data-step="${i+offset}" aria-pressed="false"><span class="round-art" aria-hidden="true">${graphic}</span><span class="round-text"><strong><b>${i+offset+1}</b> ${title}</strong><span>${note}</span></span></button></li>`).join('');
  }
  function refreshViews(){
    views=[...panel.querySelectorAll('[data-tile]')].map(canvas=>{
      canvas.width=testing?316:384;canvas.height=testing?240:216;
      return {canvas,ctx:canvas.getContext('2d',{alpha:false}),tile:Number(canvas.dataset.tile)};
    });
  }
  function paintTiles(source){
    for(const {canvas,ctx,tile} of views){
      const {width:w,height:h}=canvas;
      ctx.drawImage(source,(tile-1)*w,0,w,h,0,0,w,h);
      canvas.classList.add('ev-ready');
    }
  }
  function draw(){
    if(testing||selectedStill||clip.readyState<2||clip.seeking||(clip.paused&&clip.currentTime===0))return;
    showCodeFrame(Math.floor(clip.currentTime*sceneCode.fps+.0001)+sceneCode.offset);
    paintTiles(clip);
  }
  clip.addEventListener('loadeddata',draw);clip.addEventListener('seeked',draw);

  function sourceTransform(){
    const source=steps[component]?.querySelector('.round-art').getBoundingClientRect();
    const target=art.getBoundingClientRect();
    if(!source?.width||!target.width)return 'none';
    return `translate(${source.left-target.left}px,${source.top-target.top}px) scale(${source.width/target.width},${source.height/target.height})`;
  }
  function moveArt(out=false){
    transition?.cancel();transition=null;
    if(motion.matches||!visible)return;
    const small=sourceTransform();
    transition=art.animate(out?[{transform:'none',opacity:1},{transform:small,opacity:.12}]:[{transform:small,opacity:.18},{transform:'none',opacity:1}],{duration:out?660:780,easing:'cubic-bezier(.22,.75,.2,1)',fill:'both'});
    if(!running)transition.pause();
  }
  function phase(n){
    index=n;panel.dataset.phase=String(n);panel.dataset.ink=n<2?'blue':'green';
    byId('ev-count').textContent='PHASE 0'+(n+1)+' / 0'+phases.length;
    byId('ev-name').textContent=phases[n][1];byId('ev-caption').textContent=phases[n][2];
    tabs.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===n)));
  }
  function focusComponent(n,animate=true){
    component=(n+steps.length)%steps.length;elapsed=0;last=0;returning=false;selectedStill=null;
    phase(Math.floor(component/2));
    steps.forEach((step,i)=>{step.classList.toggle('ev-hot',i===component);step.setAttribute('aria-pressed',String(i===component));});
    const [graphic,title,,detail]=allItems[component];
    art.innerHTML=component===2&&!testing?`<div class="py-mini tour-source"><span class="py-file"><i></i>Pseudocode<span class="py-time"></span></span>${sceneCode.lines.map(pseudocodeLine).join('')}</div>`:graphic;
    stage.dataset.component=String(component);stage.classList.toggle('ev-hot',true);
    byId('tour-title').textContent=title;byId('tour-description').textContent=detail;
    byId('tour-position').textContent=String(component+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0');
    byId('tour-state').textContent='Component detail';
    details.hidden=testing||component!==2;if(details.hidden)details.open=false;
    miniClock=art.querySelector('.py-time');sampleIndex=-1;
    refreshViews();draw();
    transition?.cancel();transition=null;
    if(animate)moveArt();
    progress();
  }
  function progress(){
    tabs.forEach((tab,i)=>tab.style.setProperty('--progress',i<index?'100%':i>index?'0%':((component%2*INTERVAL+elapsed)/(INTERVAL*2)*100).toFixed(2)+'%'));
    panel.style.setProperty('--component-progress',(elapsed/INTERVAL*100).toFixed(2)+'%');
  }
  function tick(now){
    raf=0;if(!running)return;
    if(last)elapsed+=Math.max(0,Math.min(160,now-last));last=now;
    if(elapsed>=INTERVAL)focusComponent(component+1);
    else if(elapsed>=RETURN_AT&&!returning){returning=true;byId('tour-state').textContent='Return to workflow';moveArt(true);}
    progress();draw();raf=requestAnimationFrame(tick);
  }
  function sync(){
    running=wantsPlay&&visible&&!document.hidden;
    panel.classList.toggle('ev-running',running);
    play.textContent=wantsPlay?'Ⅱ  Pause':'▶  Play';
    play.setAttribute('aria-label',wantsPlay?'Pause the method animation':'Play the method animation');
    cancelAnimationFrame(raf);raf=0;last=0;
    if(!running){clip.pause();transition?.pause();return;}
    transition?.play();if(!testing){clip.playbackRate=.56;clip.play().catch(()=>{});}
    raf=requestAnimationFrame(tick);
  }
  function inspect(n){
    wantsPlay=false;sync();focusComponent(n,false);
    if(n===2&&!testing)showObservation(1);
  }
  function mode(test){
    testing=test;sceneCode=eggCode;sampleIndex=-1;selectedStill=null;
    transition?.cancel();clip.pause();
    panel.dataset.mode=test?'test':'train';
    byId('rsi-train').setAttribute('aria-pressed',String(!test));byId('rsi-test').setAttribute('aria-pressed',String(test));
    byId('round-example').textContent=test?'Held-out scene · Frozen A22':'Egg impact · Train 11';
    byId('round-state').textContent=test?'Read A22':'Read A10';
    byId('round-source').textContent=test?'Illustrated frozen-test protocol. A22 remains fixed throughout each held-out scene.':'Egg-impact reconstructions. Components expand one at a time, then return to the workflow. Training history below follows A0–A22.';
    allItems=test?[...testSteps]:[...trainSteps,...updates];phases=test?testPhases:trainPhases;
    row(use,test?testSteps:trainSteps,0);row(learn,test?[]:updates,4);
    learn.parentElement.hidden=test;panel.querySelector('.round-stop').hidden=!test;
    steps=[...panel.querySelectorAll('.round-step')];
    byId('tour-code-content').innerHTML=inspector(sceneCode);chooseSource('scene');
    selector.innerHTML=phases.map(([name],i)=>`<button type="button" data-phase-id="${i}">${name}</button>`).join('');tabs=[...selector.children];
    if(test)clip.removeAttribute('src');else clip.src='assets/round/impact.mp4';clip.load();
    focusComponent(0,false);sync();
  }
  selector.addEventListener('click',e=>{const tab=e.target.closest('[data-phase-id]');if(tab)inspect(+tab.dataset.phaseId*2);});
  panel.addEventListener('click',e=>{
    const source=e.target.closest('[data-source]');if(source)return chooseSource(source.dataset.source);
    const cue=e.target.closest('[data-sample]');if(cue){wantsPlay=false;sync();return showObservation(+cue.dataset.sample);}
    const step=e.target.closest('.round-step');if(step)inspect(+step.dataset.step);
  });
  byId('tour-prev').addEventListener('click',()=>inspect((component-1+steps.length)%steps.length));
  byId('tour-next').addEventListener('click',()=>inspect((component+1)%steps.length));
  play.addEventListener('click',()=>{wantsPlay=!wantsPlay;if(wantsPlay&&returning)focusComponent(component);sync();});
  byId('ev-reset').addEventListener('click',()=>{wantsPlay=true;focusComponent(0);if(clip.readyState>=1)clip.currentTime=0;sync();});
  byId('rsi-train').addEventListener('click',()=>mode(false));byId('rsi-test').addEventListener('click',()=>mode(true));
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',()=>{wantsPlay=!motion.matches;transition?.cancel();sync();});
  new IntersectionObserver(([entry])=>{const wasVisible=visible;visible=entry.isIntersecting;sync();if(visible&&!wasVisible&&elapsed<50&&wantsPlay)moveArt();},{threshold:.1}).observe(panel);
  new ResizeObserver(()=>{transition?.cancel();transition=null;}).observe(body);
  mode(false);
  if(new URLSearchParams(location.search).get('step')==='refine')inspect(2);
})();
