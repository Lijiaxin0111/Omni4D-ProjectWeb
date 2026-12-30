(() => {
  'use strict';
  const {nodes,rounds}=window.EAGER4D_HISTORY;
  const $=name=>document.getElementById('hx-'+name);
  const end=rounds.length-1;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const requested=new URLSearchParams(location.search).get('round');
  const preset=requested!==null && /^\d+$/.test(requested) && +requested<=end;
  let current=preset?+requested:0,selected=null,playing=!preset&&!reduced.matches,visible=false,timer;
  const point=(r,a)=>[180+r*Math.cos(a*Math.PI/180),166+r*Math.sin(a*Math.PI/180)];
  // Stable angular positions keep parent and child identities fixed during scrubbing.
  const angles=[-49,-81,154,178,226,4,153,58,-23,-64,202,130,18,-120,-120,82,31,106];
  const xy=nodes.map((n,i)=>point(n.parent<0?96:141,angles[i]));
  const ring=Array.from({length:end},(_,i)=>{
    const p=point(65,i*360/end-90),q=point(65,(i+.86)*360/end-90);
    return `<path class="hx-tick" d="M${p} A65 65 0 0 1 ${q}"/>`;
  }).join('');
  $('graph').innerHTML=`
    <circle cx="180" cy="166" r="141" class="hx-orbit"/>
    <circle cx="180" cy="166" r="96" class="hx-orbit"/>
    <g id="hx-branches">${nodes.map((n,i)=>{
      if(n.parent<0) return '';
      const p=xy[n.parent],q=xy[i];
      return `<path id="hx-branch-${i}" d="M${p} Q${point(121,angles[i])} ${q}"/>`;
    }).join('')}</g>
    <circle id="hx-core" cx="180" cy="166" r="55"/>
    ${ring}
    <g class="hx-hand"><circle cx="180" cy="101" r="7" fill="var(--sky)" opacity=".22"/><circle cx="180" cy="101" r="4" fill="var(--sky)" stroke="white" stroke-width="1.3"/></g>
    <g text-anchor="middle" fill="var(--ink)">
      <text x="180" y="141" font-size="10" letter-spacing="2" fill="var(--navy)">ROUND</text>
      <text id="hx-num" x="180" y="180" font-size="40" font-weight="650"></text>
      <text id="hx-version" x="180" y="202" font-size="12" fill="var(--method-green-ink)"></text>
    </g>
    ${nodes.map((node,i)=>`<g role="button" class="hx-node" data-node="${i}" transform="translate(${xy[i]})">
       <title></title><circle r="20" fill="transparent"/><circle class="hx-wave" r="14"/>
       <circle class="hx-disk" r="13"/><text text-anchor="middle" y="4"></text></g>`).join('')}`;
  const dots=[...$('graph').querySelectorAll('.hx-node')];
  const totals=[['classes','Experience classes'],['shared','Classes used by 2+ scenes'],['records','Scene–class links']];
  $('totals').innerHTML=totals.map(([k,label])=>`<div><span>${label}</span><b id="hx-${k}"></b><div><i id="hx-fill-${k}"></i></div></div>`).join('');
  const shortcuts=[0,7,11,15,22];
  $('jump').innerHTML=shortcuts.map(i=>`<button type="button" data-jump="${i}">A${i}</button>`).join('');
  const linked=(r,i)=>r.created.includes(i)||r.attached.includes(i);
  function inspect(id) {
    selected=id;
    const r=rounds[current];
    dots.forEach((el,i)=>el.setAttribute('aria-pressed',String(id===i)));
    $('changes').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(id===Number(el.dataset.node))));
    const box=$('readout');
    const changed=r.revised[0]??r.attached[0];
    if(id===null && changed!==undefined){
      const earlier=rounds.findIndex(row=>row.created.includes(changed));
      box.innerHTML=`<b>${r.attempts} attempts across ${current} scenes</b><p>${nodes[changed].label} first appeared at A${earlier}. It now has evidence from ${r.counts[changed]} scenes.</p>`;
      return;
    }
    if(id===null) {
      box.innerHTML=`<b>${r.attempts} attempts across ${current} scenes</b><p>Select a node to trace its history. Each number counts distinct scenes.</p>`;
      return;
    }
    const n=nodes[id];
    const hits=rounds.map((row,i)=>i<=current&&linked(row,id)?i:0).filter(Boolean);
    box.innerHTML=`<b>${n.label}</b><p>${n.parent<0?'Top-level class':'Parent · '+nodes[n.parent].label} · Added at A${hits[0]}</p>
      <div class="hx-hits" aria-label="Rounds with evidence for this class">${hits.map(k=>`<button data-hit="${k}" type="button" aria-label="Go to round ${k}" title="A${k} · ${rounds[k].title}" aria-current="${k===current}">${k}</button>`).join('')}</div>`;
  }
  function pick(id) {
    if(!rounds[current].counts[id]) return;
    pause();inspect(selected===id?null:id);
  }
  $('graph').addEventListener('keydown',e=>{
    if(['Enter',' '].includes(e.key)&&e.target.hasAttribute('data-node')){
      e.preventDefault();pick(+e.target.dataset.node);
    }
  });
  $('graph').closest('.hx-board').addEventListener('click',e=>{
    const b=e.target.closest('[data-node],[data-jump],[data-hit]');
    if(!b)return;
    if(b.hasAttribute('data-node'))pick(+b.dataset.node);
    else if(b.hasAttribute('data-hit')){pause();render(+b.dataset.hit,selected)}
    else jump(+b.dataset.jump);
  });
  const chart=$('chart'),range=$('scrub');
  function drawChart(){
    const w=chart.clientWidth,h=chart.clientHeight;
    if(!w || !h)return;
    const l=28,r=w-17,b=h-25,top=12;
    const x=i=>l+(r-l)*i/end,y=n=>b-n/65*(b-top);
    const ticks=w<510?[0,4,7,11,15,18,22]:rounds.map((_,i)=>i);
    const cursor=x(current);
    chart.setAttribute('viewBox',`0 0 ${w} ${h}`);
    chart.innerHTML=`<defs>
      <linearGradient id="hx-grad" x2="0" y2="1"><stop stop-color="var(--sky)" stop-opacity=".16"/><stop offset="1" stop-color="var(--sky)" stop-opacity="0"/></linearGradient>
      <clipPath id="hx-past"><rect width="${cursor+.2}" height="${h}"/></clipPath></defs>
      ${[0,20,40,60].map(n=>`<path d="M${l} ${y(n)}H${r}" stroke="var(--line)"/><text x="1" y="${y(n)+4}">${n}</text>`).join('')}
      ${ticks.map(i=>`<text x="${x(i)}" y="${h-4}" text-anchor="middle" class="${current===i?'hx-highlight':''}">${i}</text>`).join('')}
      <path d="M${cursor} 5V${b+4}" stroke="var(--muted)" stroke-dasharray="3 3"/>
      ${['records','classes'].map((k,j)=>{
        const path=rounds.map((row,i)=>(i?'L':'M')+x(i)+' '+y(row[k])).join(' ');
        const color=j?'var(--lime)':'var(--sky)';
        return `<g stroke="${color}" fill="none">
          ${j?'':`<path d="${path}V${b}H${l}Z" fill="url(#hx-grad)" stroke="none" clip-path="url(#hx-past)"/>`}
          <path d="${path}" stroke-dasharray="3 4" opacity=".4" stroke-width="1.6"/>
          <path d="${path}" clip-path="url(#hx-past)" stroke-width="2.5"/>
          ${rounds.map((row,i)=>`<circle cx="${x(i)}" cy="${y(row[k])}" r="${i===current?5:w<510?1.7:2.7}" stroke-width="${i===current?3:1.4}" fill="${i<current?color:'white'}" opacity="${i>current?.35:1}"/>`).join('')}</g>`;
      }).join('')}`;
  }
  function changes(r){
    return r.scene?[...r.created,...r.attached].map(k=>{
      const fresh=r.created.includes(k),rev=r.revised.includes(k);
      return `<button type="button" data-node="${k}"><span class="${fresh?'hx-add':''}">${fresh?'New':rev?'Revised':'Linked'}</span>${nodes[k].label}</button>`;
    }).join(''):'<p>Each round starts from the previous checkpoint.</p>';
  }
  // Measure the longest training note at this width, so playback never shifts the chart.
  function reserveSpace(){
    const card=$('case');
    card.style.minHeight='';
    if(innerWidth>850)return;
    const probe=card.cloneNode(true);
    probe.style.cssText='position:absolute;visibility:hidden;pointer-events:none;width:'+card.clientWidth+'px';
    probe.setAttribute('inert','');
    card.after(probe);
    const parts=[...probe.children];
    let height=0;
    for(const row of rounds){
      parts[0].textContent='Train '+(row.scene||'')+'  ·  3 attempts';
      parts[1].textContent=row.title;
      parts[2].textContent=row.note;
      parts[3].innerHTML=changes(row);
      height=Math.max(height,probe.offsetHeight);
    }
    probe.remove();
    card.style.minHeight=height+'px';
  }
  function render(i,focus=null){
    current=i;
    const r=rounds[i];
    $('scene').textContent=i?'Train '+r.scene+'  ·  3 attempts':'Initial checkpoint';
    $('caption').textContent=r.title;
    $('note').textContent=r.note;
    $('num').textContent=String(i).padStart(2,'0');
    $('version').textContent=i?'A'+(i-1)+' → A'+i:'A0';
    $('graph').querySelectorAll('.hx-tick').forEach((p,k)=>p.classList.toggle('hx-past',k<i));
    dots.forEach((el,k)=>{
      const count=r.counts[k],branch=$('branch-'+k);
      const fresh=r.created.includes(k),active=linked(r,k);
      el.style.display=count?'':'none';
      el.setAttribute('tabindex',count?'0':'-1');
      el.setAttribute('aria-label',nodes[k].label+', '+count+' scenes');
      el.querySelector('title').textContent=nodes[k].label+' · '+count+(count===1?' scene':' scenes');
      el.querySelector('text').textContent=count;
      el.classList.toggle('hx-fresh',fresh);
      el.classList.toggle('hx-used',active&&!fresh);
      el.querySelector('.hx-disk').setAttribute('r',nodes[k].parent<0?16:13);
      if(branch){
        branch.style.display=count?'':'none';
        branch.classList.toggle('hx-new-edge',fresh);
      }
    });
    $('changes').innerHTML=changes(r);
    for(const [k] of totals){
      $(k).textContent=r[k];
      $('fill-'+k).style.width=100*r[k]/rounds[end][k]+'%';
    }
    inspect(focus);
    $('position').textContent='Round '+i+' / '+end;
    range.value=i;
    range.setAttribute('aria-valuetext','Round '+i+' · '+r.title);
    $('prev').disabled=!i;$('next').disabled=i===end;
    $('jump').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.jump===i)));
    drawChart();
    schedule();
  }
  function schedule(){
    clearTimeout(timer);
    const running=playing && visible && !document.hidden;
    $('play').textContent=playing?'Ⅱ  Pause':current===end?'↻  Replay':'▶  Play';
    $('play').setAttribute('aria-label',playing?'Pause rounds':current===end?'Replay all rounds':'Play rounds');
    $('graph').classList.toggle('hx-live',running);
    const hand=$('graph').querySelector('.hx-hand');
    hand.getAnimations().forEach(a=>a.cancel());
    hand.style.transform='rotate('+(360*current/end)+'deg)';
    if(running && !reduced.matches){
      hand.animate([{transform:'rotate('+(360*current/end)+'deg)'},{transform:'rotate('+(360*(current+1)/end)+'deg)'}],
        {duration:current===0?1400:4100,fill:'forwards'});
    }
    if(running)timer=setTimeout(()=>{
      if(current>=end-1)playing=false;
      render(Math.min(end,current+1));
    },current===0?1400:4100);
  }
  function pause(){playing=false;schedule()}
  function jump(i){playing=false;render(Math.max(0,Math.min(end,i)))}
  range.addEventListener('input',()=>jump(+range.value));
  range.addEventListener('pointerdown',pause);
  $('prev').addEventListener('click',()=>jump(current-1));
  $('next').addEventListener('click',()=>jump(current+1));
  $('play').addEventListener('click',()=>{
    if(playing)return pause();
    playing=true;
    if(current===end-1)playing=false;
    render(current===end?0:current+1);
  });
  new ResizeObserver(()=>{drawChart();reserveSpace()}).observe(chart);
  document.fonts.ready.then(reserveSpace);
  new IntersectionObserver(([e])=>{ visible=e.isIntersecting;schedule(); },{threshold:.22}).observe(document.getElementById('rounds'));
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',pause);
  render(current);
})();
