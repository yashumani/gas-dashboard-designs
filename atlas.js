'use strict';
const one = selector => document.querySelector(selector);
const cards = one('#cards'), search = one('#search'), detail = one('#detail'), guide = one('#guide');
const categories = ['All templates','Dashboards','Workspaces','Forms'];
const sourceCache = new Map();
const offlineReady = location.protocol === 'file:' ? new Promise(resolve => {
  const script = document.createElement('script');
  script.src = 'offline-sources.js';
  script.onload = script.onerror = resolve;
  document.head.append(script);
}) : Promise.resolve();
let category = categories[0], selected = null, currentTab = 'preview', lastFocus = null, renderVersion = 0;
const setupSteps = '<ol><li>Open a Google Sheet and choose <b>Extensions → Apps Script</b>. Use a separate bound project for each template.</li><li>Copy <b>Code.gs</b> into the default script. Add an <b>HTML</b> file named <b>Index</b> and paste in <b>Index.html</b>. Save both files.</li><li>In the editor, select <b>setupTemplate</b> and click <b>Run</b>. Authorize it to create the sample worksheet in your spreadsheet.</li><li>Choose <b>Deploy → New deployment → Web app</b>. For a personal test, execute as yourself and select <b>Only myself</b> for access. Open the deployment URL.</li><li>Edit the sample worksheet and refresh the web app to see the changes.</li></ol>';
one('#guide-body').innerHTML = '<p>Choose a template and download its ZIP. Each one contains Code.gs, Index.html, and a README with its sheet columns and setup notes.</p>'+setupSteps+'<a href="https://developers.google.com/apps-script/guides/web" target="_blank" rel="noopener">Google’s web app deployment guide</a>';
const scaleObserver = new ResizeObserver(entries => {
  for (const entry of entries) {
    const frame = entry.target.querySelector('iframe');
    if (frame) frame.style.transform = 'scale(' + entry.contentRect.width / 760 + ')';
  }
});
function mountMini(container) {
  const frame = document.createElement('iframe');
  frame.src = 'templates/'+container.dataset.mini+'/Index.html';
  frame.title = 'Template thumbnail';
  frame.tabIndex = -1;
  frame.setAttribute('aria-hidden','true');
  frame.setAttribute('inert','');
  frame.setAttribute('scrolling','no');
  frame.setAttribute('loading',container.closest('.featured')?'eager':'lazy');
  container.append(frame);
  scaleObserver.observe(container);
}
function drawCards() {
  cards.querySelectorAll('.miniview').forEach(el => scaleObserver.unobserve(el));
  const query = search.value.trim().toLowerCase();
  const items = TEMPLATES.filter(t => (category===categories[0] || t.type===category) && [t.name,t.type,t.tag,t.desc].join(' ').toLowerCase().includes(query));
  cards.innerHTML = items.map(t => '<a class="card '+t.color+'" href="#template/'+t.id+'"><div class="thumb" aria-hidden="true"><div class="framewindow"><div class="windowbar"><span></span><span></span><span></span></div><div class="miniview" data-mini="'+t.id+'"></div></div></div><div class="card-body"><div class="cardmeta"><i></i>'+t.label+'<span>/</span>'+t.tag+'</div><h3>'+t.name+'</h3><p>'+t.desc+'</p></div></a>').join('');
  cards.querySelectorAll('.miniview').forEach(mountMini);
  one('#no-results').hidden = items.length>0;
  one('#results').textContent = items.length+' templates match.';
  document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed',b.textContent===category));
}
one('#total').textContent = String(TEMPLATES.length).padStart(2,'0');
categories.forEach(item => {
  const button=document.createElement('button');
  button.textContent=item;
  button.onclick=()=>{category=item;drawCards();};
  one('#filters').append(button);
});
search.oninput = drawCards;
one('#reset').onclick = ()=>{category=categories[0];search.value='';drawCards();search.focus();};
function showDialog(dialog, nameId) {
  dialog.setAttribute('aria-labelledby', nameId);
  if (!dialog.open) { lastFocus=document.activeElement;dialog.showModal(); }
}
document.querySelectorAll('[data-guide]').forEach(b => b.onclick=()=>{
  one('#guide h2').id='guide-title';
  showDialog(guide,'guide-title');
});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
for (const dialog of [detail,guide]) {
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog) return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close();
  });
  dialog.addEventListener('close',()=>{
    if(dialog===detail){
      renderVersion++;
      one('#detail-body').replaceChildren();
      if(location.hash.startsWith('#template/')) history.replaceState(null,'',location.pathname+location.search+'#collection');
      selected=null;
    }
    if(lastFocus && lastFocus.isConnected) lastFocus.focus({preventScroll:true});
  });
}
function route() {
  const id=location.hash.replace(/^#template\//,'');
  const item=TEMPLATES.find(t=>t.id===id);
  if(!item) { if(detail.open) detail.close(); return; }
  selected=item;
  one('#detail-kind').textContent=item.label.toUpperCase()+' / '+item.tag.toUpperCase();
  one('#detail-name').textContent=item.name;
  one('#detail-desc').textContent=item.desc;
  one('#download').href='downloads/'+item.id+'.zip';
  one('#download').download=item.id+'.zip';
  showDialog(detail,'detail-name');
  showTab('preview');
}
async function readSource(item, name) {
  const path='templates/'+item.id+'/'+name;
  if (location.protocol === 'file:') {
    await offlineReady;
    if (!window.ATLAS_OFFLINE_SOURCES?.[path]) throw Error('Offline copy missing.');
    return window.ATLAS_OFFLINE_SOURCES[path];
  }
  if(!sourceCache.has(path)) {
    const response=await fetch(path);
    if(!response.ok) throw Error('Unable to load source ('+response.status+').');
    sourceCache.set(path,await response.text());
  }
  return sourceCache.get(path);
}
function showTab(tab) {
  currentTab=tab;
  ++renderVersion;
  const item=selected, body=one('#detail-body');
  one('#tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
  if(tab==='preview') {
    const url='templates/'+item.id+'/Index.html';
    body.innerHTML='<a class="open-preview" target="_blank" rel="noopener" href="'+url+'">Open preview in a new tab</a><iframe class="full-preview" title="'+item.name+' interactive preview" src="'+url+'"></iframe>';
  } else if(tab==='setup') {
    body.innerHTML='<div class="instructions"><h3>Connect to Google Sheets</h3>'+setupSteps+'<p><b>Worksheet</b> · '+item.tab+'</p><p><b>Columns</b> · '+item.fields.join(' · ')+'</p></div>';
  } else {
    body.innerHTML='<div class="fileswitch"><select id="source-file" aria-label="Source file"><option>Code.gs</option><option>Index.html</option><option>README.md</option></select><button class="secondary" id="copy" disabled>Copy file</button><span class="copy-status" id="copy-state" role="status"></span></div><pre tabindex="0"><code id="source-code">Loading…</code></pre>';
    one('#source-file').onchange=()=>loadFile(item);
    one('#copy').onclick=async()=>{
      const file=one('#source-file').value, code=one('#source-code'), status=one('#copy-state');
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent='Copied '+file+'.';
      } catch {
        const selection=getSelection(),range=document.createRange();
        range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);
        status.textContent='Source selected. Press Ctrl+C or ⌘C to copy.';
      }
    };
    loadFile(item);
  }
}
async function loadFile(item) {
  const version=++renderVersion, file=one('#source-file').value;
  one('#copy').disabled=true;one('#copy-state').textContent='';one('#source-code').textContent='Loading…';
  try {
    const source=await readSource(item,file);
    if(version!==renderVersion) return;
    one('#source-code').textContent=source;one('#copy').disabled=false;
  } catch {
    if(version===renderVersion) one('#source-code').textContent='Source preview requires the hosted gallery or a local web server. Download the ZIP to open this file.';
  }
}
one('#tabs').onclick=e=>{if(e.target.dataset.tab) showTab(e.target.dataset.tab);};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!detail.open&&!guide.open&&!e.target.matches('input,textarea,select')){e.preventDefault();search.focus();}});
document.querySelector('.source-link').setAttribute('aria-label','Download template source files');
window.addEventListener('hashchange',route);
mountMini(one('.featured .miniview'));
drawCards();
route();
