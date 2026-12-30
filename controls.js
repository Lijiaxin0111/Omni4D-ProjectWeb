(() => {
 'use strict';
 let opened=null;
 document.querySelectorAll('select').forEach(select=>{
  const name=select.getAttribute('aria-label')||[...select.labels].map(label=>label.childNodes[0]?.textContent.trim()).filter(Boolean).join(' ')||select.id;
  const labels=[...select.labels],wrapper=document.createElement('span'),trigger=document.createElement('button'),text=document.createElement('span'),menu=document.createElement('ul');
  wrapper.className='choice-control';wrapper.id=select.id+'-control';
  trigger.type='button';trigger.id=select.id+'-trigger';trigger.className='choice-trigger';trigger.setAttribute('role','combobox');trigger.setAttribute('aria-label',name);trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',select.id+'-options');
  menu.id=select.id+'-options';menu.className='choice-menu';menu.hidden=true;menu.setAttribute('role','listbox');menu.setAttribute('aria-label',name);
  trigger.append(text);select.before(wrapper);wrapper.append(select,trigger,menu);select.hidden=true;select.classList.add('choice-native');select.setAttribute('aria-hidden','true');select.tabIndex=-1;
  labels.forEach(label=>{label.htmlFor=trigger.id;if(label.contains(wrapper)){const field=document.createElement('span');field.className='choice-field';field.hidden=label.hidden;label.hidden=false;if(label.id){field.id=label.id;label.removeAttribute('id')}label.before(field);field.append(label,wrapper)}});
  let active=-1,options=[],search='',searchTime=0;
  function setActive(index){active=index;[...menu.children].forEach((item,i)=>item.classList.toggle('is-active',i===active));if(menu.hidden){trigger.removeAttribute('aria-activedescendant')}else if(menu.children[active]){const item=menu.children[active];trigger.setAttribute('aria-activedescendant',item.id);if(item.offsetTop<menu.scrollTop)menu.scrollTop=item.offsetTop;else if(item.offsetTop+item.offsetHeight>menu.scrollTop+menu.clientHeight)menu.scrollTop=item.offsetTop+item.offsetHeight-menu.clientHeight}}
  function close(){menu.hidden=true;wrapper.classList.remove('is-open');trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-activedescendant');if(opened===widget)opened=null}
  function render(){options=[...select.options];text.textContent=options[select.selectedIndex]?.label||'';trigger.disabled=select.disabled;menu.replaceChildren(...options.map((option,i)=>{const item=document.createElement('li');item.id=menu.id+'-'+i;item.setAttribute('role','option');item.setAttribute('aria-selected',String(i===select.selectedIndex));item.setAttribute('aria-disabled',String(option.disabled));item.textContent=option.label;item.addEventListener('pointermove',()=>{if(!option.disabled)setActive(i)});item.addEventListener('click',event=>{event.preventDefault();if(!option.disabled)commit(i)});return item}));setActive(select.selectedIndex)}
  function open(){if(select.disabled||!options.some(option=>!option.disabled))return;if(opened&&opened!==widget)opened.close();opened=widget;menu.hidden=false;wrapper.classList.add('is-open');trigger.setAttribute('aria-expanded','true');const rect=trigger.getBoundingClientRect(),below=innerHeight-rect.bottom-16,above=rect.top-16,up=below<Math.min(menu.scrollHeight,240)&&above>below;wrapper.classList.toggle('opens-up',up);menu.style.maxHeight=Math.max(70,Math.min(280,up?above:below))+'px';setActive(select.selectedIndex)}
  function commit(index){if(index<0||options[index]?.disabled)return;const previous=select.value;select.selectedIndex=index;if(select.value!==previous)select.dispatchEvent(new Event('change',{bubbles:true}));render();close();trigger.focus({preventScroll:true})}
  function move(step){let next=active;for(let i=0;i<options.length;i++){next=(next+step+options.length)%options.length;if(!options[next].disabled){setActive(next);break}}}
  const widget={close,wrapper};
  trigger.addEventListener('click',()=>menu.hidden?open():close());
  menu.addEventListener('pointerdown',event=>event.preventDefault());
  trigger.addEventListener('keydown',event=>{
   if(['ArrowDown','ArrowUp','Home','End','Enter',' ','Escape'].includes(event.key))event.preventDefault();
   if(event.key==='Escape'){close();return}
   if(event.key==='Tab'){close();return}
   if(event.key==='Enter'||event.key===' '){menu.hidden?open():commit(active);return}
   if(event.key==='ArrowDown'||event.key==='ArrowUp'){if(menu.hidden)open();else move(event.key==='ArrowDown'?1:-1);return}
   if(event.key==='Home'||event.key==='End'){if(menu.hidden)open();const enabled=options.map((option,i)=>option.disabled?-1:i).filter(i=>i>=0);setActive(event.key==='Home'?enabled[0]:enabled.at(-1));return}
   if(event.key.length===1&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();if(menu.hidden)open();const now=Date.now();search=now-searchTime>700?event.key:search+event.key;searchTime=now;const match=options.findIndex(option=>!option.disabled&&option.label.toLowerCase().startsWith(search.toLowerCase()));if(match>=0)setActive(match)}
  });
  wrapper.addEventListener('focusout',event=>{if(!wrapper.contains(event.relatedTarget))close()});
  select.addEventListener('change',render);
  new MutationObserver(render).observe(select,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['disabled','label','selected','value']});
  render();
 });
 document.addEventListener('pointerdown',event=>{if(opened&&!opened.wrapper.contains(event.target))opened.close()});
 addEventListener('resize',()=>opened?.close());
})();
