'use strict';
const C=window.catalog,D=window.discovery,$=id=>document.getElementById(id);
const byId=Object.fromEntries(C.map(e=>[e.id,e])), projects=Object.fromEntries(D.projects.map(p=>[p.id,p]));
const param=new URLSearchParams(location.search);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const plain=s=>String(s??'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|`/g,'');
const norm=s=>plain(s).normalize('NFKD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const opt=(v,l=v)=>`<option value="${esc(v)}">${esc(l)}</option>`;
const projectLink=(id,entry='')=>`projects/${encodeURIComponent(id)}.html${entry?'#'+encodeURIComponent(entry):''}`;
const proof=e=>`<span class="pill ${e.proof==='Hardware reported'?'hardware':e.proof==='Mixed or build-specific'?'mixed':''}">${esc(e.proof)}</span>`;
const safeLink=(label,url)=>/^https:\/\//.test(url)?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:esc(label);
const featureName=id=>D.features.find(f=>f.id===id)?.name??id;
const catName=id=>D.categories.find(c=>c.id===id)?.name??id;
const entries=p=>p.entries.map(id=>byId[id]);
const tags=e=>D.tags[e.id]??[];
const support=(e,model,os)=>e.model!==model?'Different device':!os?'OS not selected':!e.versions?.length?'Unknown OS':e.versions.includes(os)?'Listed OS':'OS not listed';
const covered=(e,features,os)=>features.filter(id=>D.features.find(f=>f.id===id)?.entries.includes(e.id)&&!(e.id==='d-j-vu-oneshot-zoom-v0-2-0-beta'&&id==='zoom'&&os==='1.16'));
const versions=model=>[...new Set(C.filter(e=>!model||e.model===model).flatMap(e=>e.versions??[]))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
let compare=[...new Set((param.get('compare')??'').split(',').filter(id=>byId[id]))].slice(0,4);
let storageOk=true;
function readLocal(key){try{return JSON.parse(localStorage.getItem(key)||'[]').filter(x=>typeof x==='string')}catch{storageOk=false;return []}}
const saved=new Set(readLocal('dmi-watch-projects-v2').filter(id=>projects[id])), caps=new Set(readLocal('dmi-watch-caps-v2').filter(id=>D.categories.some(c=>c.id===id)));
function saveLocal(){try{localStorage.setItem('dmi-watch-projects-v2',JSON.stringify([...saved]));localStorage.setItem('dmi-watch-caps-v2',JSON.stringify([...caps]))}catch{storageOk=false}}
let toastTimer;
function notify(msg){$('toast').hidden=false;$('toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3500)}
function updateUrl(values){const u=new URL(location.href);for(const [k,v] of Object.entries(values))v?u.searchParams.set(k,v):u.searchParams.delete(k);history.replaceState(null,'',u)}
const shareDialog=$('share-dialog'),shareUrl=$('share-url');
async function copyShare(){try{await navigator.clipboard.writeText(shareUrl.value);notify('Shareable link copied.');shareDialog.close()}catch{shareUrl.focus();shareUrl.select();shareUrl.setSelectionRange?.(0,shareUrl.value.length);notify('Link selected. Copy it using your browser.')}} 
$('copy-share-url').addEventListener('click',copyShare);
$('native-share').hidden=typeof navigator.share!=='function';
$('native-share').addEventListener('click',async()=>{try{await navigator.share({title:'Digitakt Mod Index',url:shareUrl.value});shareDialog.close()}catch(e){if(e.name!=='AbortError')notify('Sharing unavailable. Copy the link instead.')}});
function share(hash,values){const u=new URL(location.pathname,location.origin);for(const [k,v] of Object.entries(values))if(v)u.searchParams.set(k,v);u.hash=hash;shareUrl.value=u.href;shareDialog.showModal();}
function setOptions(el,values,placeholder){const prior=el.value;el.innerHTML=(placeholder===null?'':opt('',placeholder))+values.map(v=>opt(v)).join('');if([...el.options].some(o=>o.value===prior))el.value=prior;}
for(const k of ['model','kind','proof']){setOptions($(k),[...new Set(C.map(e=>e[k]))].sort(),$(k).options[0].textContent);$(k).value=param.get(k)||'';if($(k).selectedIndex<0)$(k).selectedIndex=0}
$('cap').insertAdjacentHTML('beforeend',D.categories.map(c=>opt(c.id,c.name)).join(''));
for(const k of ['q','cap','sort'])$(k).value=param.get(k)||'';
function updateOS(){setOptions($('os'),versions($('model').value),'Any OS')}
updateOS();$('os').value=param.get('os')||'';if($('os').selectedIndex<0)$('os').selectedIndex=0;
const filters=['q','model','os','cap','kind','proof','sort'];
const search=Object.fromEntries(C.map(e=>[e.id,norm([e.id,e.name,e.author,e.alias,projects[D.byEntry[e.id]].name,e.feature,e.evidence,e.os].join(' '))]));
const currentFilters=()=>Object.fromEntries(filters.map(k=>[k,$(k).value]));
function renderCategories(){ $('categories').innerHTML=D.categories.map(c=>{const n=D.projects.filter(p=>entries(p).some(e=>tags(e).includes(c.id))).length;return `<button class="category" data-cap="${c.id}"><span class="category-icon" aria-hidden="true">${esc(c.icon)}</span><strong>${esc(c.name)}</strong><span>${esc(c.description)}</span><small>${n} projects →</small></button>`}).join('')}
function watchButton(id){return `<button type="button" class="watch-button ${saved.has(id)?'active':''}" data-watch="${esc(id)}" aria-pressed="${saved.has(id)}">${saved.has(id)?'★ Saved':'☆ Watch'}</button>`}
function compareButton(id){return `<button type="button" class="compare-button ${compare.includes(id)?'active':''}" data-compare="${esc(id)}" aria-pressed="${compare.includes(id)}">${compare.includes(id)?'✓ Selected':'+ Compare'}</button>`}
function card(e){const p=D.byEntry[e.id];return `<article class="build-card" id="${esc(e.id)}"><div class="build-title"><div><h4><a href="${projectLink(p,e.id)}">${esc(e.name)}</a></h4><p class="muted small">${esc(e.model)} · ${esc(e.kind)} · ${esc(e.author??'')}</p></div>${proof(e)}</div><p class="os-line"><strong>OS:</strong> ${esc(plain(e.os))}</p><p>${esc(plain(e.feature))}</p><details class="evidence"><summary>Verification & limitations</summary><p>${esc(plain(e.evidence))}</p></details><div class="actions">${compareButton(e.id)}<a class="button" href="${projectLink(p,e.id)}">Details & media</a>${safeLink(e.source.label,e.source.url)}</div></article>`}
const opened=new Set();
function renderCatalog(sync=true){const f=currentFilters();if(sync)updateUrl(f);const terms=norm(f.q).trim().split(/\s+/).filter(Boolean);
const matches=C.filter(e=>(!f.model||e.model===f.model)&&(!f.os||e.versions?.includes(f.os))&&(!f.kind||e.kind===f.kind)&&(!f.proof||e.proof===f.proof)&&(!f.cap||tags(e).includes(f.cap))&&terms.every(t=>search[e.id].includes(t)));
const matched=new Set(matches.map(e=>e.id));let list=D.projects.map(p=>({p,rows:entries(p).filter(e=>matched.has(e.id))})).filter(x=>x.rows.length);
if(f.sort==='hardware')list.sort((a,b)=>Number(b.rows.some(e=>e.proof==='Hardware reported'))-Number(a.rows.some(e=>e.proof==='Hardware reported')));
if(f.sort==='recent'){const date=x=>D.updates.find(u=>x.p.entries.includes(u.entry))?.date??'';list.sort((a,b)=>date(b).localeCompare(date(a)))}
$('result').textContent=`${list.length} project${list.length===1?'':'s'} · ${matches.length} matching record${matches.length===1?'':'s'}`;$('empty').hidden=!!list.length;
let target='';try{target=decodeURIComponent(location.hash.slice(1))}catch{};$('entries').innerHTML=list.map(({p,rows})=>{const models=[...new Set(rows.map(e=>e.model))];const c=[...new Set(rows.flatMap(tags))].slice(0,4);let first=rows[0];return `<article class="project-card"><div class="project-heading"><div><h3><a href="${projectLink(p.id)}">${esc(p.name)}</a></h3><p class="small muted">${esc(models.join(' / '))} · ${rows.length}${rows.length!==p.entries.length?'/'+p.entries.length:''} record(s)</p></div>${watchButton(p.id)}</div><p class="project-preview">${esc(plain(first.feature).slice(0,240))}${plain(first.feature).length>240?'…':''}</p><div class="chips">${c.map(id=>`<span class="pill">${esc(catName(id))}</span>`).join('')}</div><details class="project-expand" data-project="${esc(p.id)}" ${opened.has(p.id)||rows.some(e=>e.id===target)?'open':''}><summary>Inspect ${rows.length} matching build${rows.length===1?'':'s'} · ${rows.filter(e=>e.proof==='Hardware reported').length} hardware reported</summary>${rows.map(card).join('')}</details></article>`}).join('');
document.querySelectorAll('.project-expand').forEach(el=>el.addEventListener('toggle',()=>el.open?opened.add(el.dataset.project):opened.delete(el.dataset.project)));
}
$('filters').addEventListener('submit',e=>e.preventDefault());
$('filters').addEventListener('input',e=>{if(e.target.id==='model')updateOS();renderCatalog()});
$('filters').addEventListener('reset',e=>{e.preventDefault();filters.forEach(k=>$(k).value='');updateOS();opened.clear();renderCatalog()});
const comparisonFields=[['Device',e=>esc(e.model)],['Stock OS & prerequisites',e=>esc(plain(e.os))],['Type',e=>esc(e.kind)],['Features',e=>esc(plain(e.feature))],['Evidence classification',proof],['Test scope & known limits',e=>esc(plain(e.evidence))],['Installation / source',e=>safeLink(e.source.label,e.source.url)],['Project & release references',e=>`<a href="${projectLink(D.byEntry[e.id],e.id)}">Project details →</a>`]];
function renderCompare(){
 $('compare-count').textContent=compare.length?String(compare.length):'';const rows=compare.map(id=>byId[id]);
 const buildLink=e=>`<a href="${projectLink(D.byEntry[e.id],e.id)}">${esc(e.name)}</a>`;
 const remove=e=>`<button data-compare="${esc(e.id)}" aria-label="Remove ${esc(e.name)} from comparison">Remove</button>`;
 $('compare-results').innerHTML=rows.length?`<table class="comparison"><thead><tr><th scope="col">Attribute</th>${rows.map(e=>`<th scope="col">${buildLink(e)}<div>${remove(e)}</div></th>`).join('')}</tr></thead><tbody>${comparisonFields.map(([label,fn])=>`<tr><th scope="row">${label}</th>${rows.map(e=>`<td>${fn(e)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'<div class="empty-note">Select builds in the catalog or use the selector above to begin.</div>';
 $('compare-mobile').innerHTML=rows.length?`<div class="compare-selected" aria-label="Selected builds">${rows.map(e=>`<div>${buildLink(e)}${remove(e)}</div>`).join('')}</div>${comparisonFields.map(([label,fn],i)=>`<section class="compare-attribute"><h3>${label}</h3>${rows.map(e=>`<div class="compare-value"><strong>${esc(e.name)}</strong><div>${fn(e)}</div></div>`).join('')}</section>`).join('')}`:'<div class="empty-note">Select builds in the catalog or use the selector above to begin.</div>';
 updateUrl({compare:compare.join(',')});
}
function renderCompareSuggestions(){
 const q=norm($('compare-search').value).trim().split(/\s+/).filter(Boolean);
 if(!q.length){$('compare-suggestions').innerHTML='';return}
 const matches=C.filter(e=>q.every(t=>norm([e.name,e.model,e.id,e.author??'',projects[D.byEntry[e.id]].name].join(' ')).includes(t)));
 $('compare-suggestions').innerHTML=matches.slice(0,8).map(e=>`<div class="compare-suggestion"><div><strong>${esc(e.name)}</strong><small>${esc(e.model)} · ${esc(e.kind)}</small></div>${compareButton(e.id)}</div>`).join('')+(matches.length>8?`<p class="muted small">${matches.length-8} more results. Narrow the search to find a specific build.</p>`:matches.length?'':'<p class="muted small">No builds match this search.</p>');
}
$('compare-search').addEventListener('input',renderCompareSuggestions);
function toggleCompare(id){if(!byId[id])return;if(compare.includes(id))compare=compare.filter(x=>x!==id);else if(compare.length<4)compare.push(id);else {notify('Compare up to four builds. Remove one first.');return}renderCompare();syncButtons()}

$('clear-compare').onclick=()=>{compare=[];renderCompare();syncButtons()};
$('share-compare').onclick=()=>share('compare',{compare:compare.join(',')});
$('plan-model').value=['Digitakt II','Digitakt MK1'].includes(param.get('pm'))?param.get('pm'):'Digitakt II';
function planOS(){setOptions($('plan-os'),versions($('plan-model').value),'Select OS')}
planOS();$('plan-os').value=param.get('po')||'';if($('plan-os').selectedIndex<0)$('plan-os').selectedIndex=0;
$('plan-proof').value=param.get('pe')==='all'?'all':'hardware';
const wanted=new Set((param.get('pf')??'').split(',').filter(id=>D.features.some(f=>f.id===id)));
$('plan-features').innerHTML=D.features.map(f=>`<label class="check"><input type="checkbox" value="${f.id}" ${wanted.has(f.id)?'checked':''}> ${esc(f.name)}</label>`).join('');
const planValues=()=>({pm:$('plan-model').value,po:$('plan-os').value,pe:$('plan-proof').value,pf:[...wanted].join(',')});
function renderPlan(sync=true){const v=planValues();if(sync)updateUrl(v);const model=v.pm,os=v.po,fs=[...wanted];
if(!os||!fs.length){$('view-plan-results').hidden=true;$('plan-summary').textContent='';$('plan-results').innerHTML='<h3>Your firmware matches</h3><p class="empty-note">Select your stock OS and at least one desired feature to see build-specific matches.</p>';return;}
const candidates=C.map(e=>({e,found:covered(e,fs,os),status:support(e,model,os)})).filter(x=>x.found.length);
const exact=candidates.filter(x=>x.status==='Listed OS'&&x.found.length===fs.length&&['Firmware','Module'].includes(x.e.kind));
const eligible=x=>v.pe==='all'||x.e.proof==='Hardware reported';
const row=x=>`<article class="plan-match"><div class="build-title"><h4><a href="${projectLink(D.byEntry[x.e.id],x.e.id)}">${esc(x.e.name)}</a></h4>${proof(x.e)}</div><p>${esc(x.status)} · ${x.found.length}/${fs.length} requested features · ${esc(x.e.kind)}</p><p class="muted small">${esc(plain(x.e.os))}</p><div class="chips">${x.found.map(id=>`<span class="pill">${esc(featureName(id))}</span>`).join('')}</div><p class="small">${esc(plain(x.e.evidence))}</p>${compareButton(x.e.id)}</article>`;
const full=exact.filter(eligible);const partial=candidates.filter(x=>x.status==='Listed OS'&&!full.includes(x)&&eligible(x)&&['Firmware','Module'].includes(x.e.kind)).sort((a,b)=>b.found.length-a.found.length);const uncertain=candidates.filter(x=>x.e.model===model&&(x.status==='Unknown OS'||!['Firmware','Module'].includes(x.e.kind)||!eligible(x))&&x.status!=='OS not listed');
const other=candidates.filter(x=>x.status==='Different device'||x.status==='OS not listed');$('view-plan-results').hidden=false;$('plan-summary').textContent=full.length+' full · '+partial.length+' partial matching records';
$('plan-results').innerHTML=`<h3>${full.length?full.length+' single-record match'+(full.length===1?'':'es'):'No single-record match'}</h3><p class="muted">Documented features for ${esc(model)} OS ${esc(os)}. Even a full feature match is not a guarantee of build-wide physical testing or simultaneous operation. Verify source requirements.</p>${full.map(row).join('')}${partial.length?'<h3>Partial matches · inspect alternatives</h3>'+partial.map(row).join(''):''}<div class="notice"><strong>Combination status: unverified.</strong> The planner never infers co-installability from OS overlap or matching tags. Use only combinations explicitly supported by the developer's documentation.</div>${uncertain.length?'<details><summary>Unverified / excluded evidence ('+uncertain.length+')</summary>'+uncertain.map(row).join('')+'</details>':''}${other.length?'<details><summary>Other device or OS not listed ('+other.length+')</summary>'+other.map(row).join('')+'</details>':''}`;}
$('plan-model').onchange=()=>{planOS();renderPlan()};$('plan-os').onchange=$('plan-proof').onchange=()=>renderPlan();
$('plan-features').onchange=e=>{if(e.target.type==='checkbox'){e.target.checked?wanted.add(e.target.value):wanted.delete(e.target.value);renderPlan()}};
$('clear-plan').onclick=()=>{wanted.clear();$('plan-features').querySelectorAll('input').forEach(i=>i.checked=false);renderPlan()};
$('share-plan').onclick=()=>share('planner',planValues());
function updateCard(u){return `<article class="update"><div class="update-date">${esc(u.date)}<span class="pill">${esc(u.type)}</span></div><div><h3><a href="${projectLink(D.byEntry[u.entry],u.entry)}">${esc(u.title)}</a></h3><p>${esc(u.description)}</p><p>${safeLink(byId[u.entry].source.label,byId[u.entry].source.url)}</p></div></article>`}
$('update-feed').innerHTML=D.updates.slice(0,8).map(updateCard).join('');
function renderMap(){const seen=new Set();$('ecosystem-map').innerHTML=D.ecosystems.map(g=>{const ps=D.projects.filter(p=>g.members.includes(p.name));ps.forEach(p=>seen.add(p.id));return `<article class="map-card"><div class="map-root"><span class="pill">${esc(g.role)}</span><h3>${esc(g.name)}</h3><p>${esc(g.note)}</p></div><div class="map-branches">${ps.map(p=>`<div class="map-node"><a href="${projectLink(p.id)}">${esc(p.name)}</a><span>${p.entries.length} records</span><details><summary>Show builds and modules</summary><ul>${entries(p).map(e=>`<li><a href="${projectLink(p.id,e.id)}">${esc(e.name)}</a></li>`).join('')}</ul></details></div>`).join('')}</div></article>`}).join('')+`<article class="map-card"><div class="map-root"><span class="pill">Standalone / other</span><h3>Other projects</h3><p>No architecture relationship inferred.</p></div><div class="map-branches"><details><summary>${D.projects.length-seen.size} additional project groups</summary><ul>${D.projects.filter(p=>!seen.has(p.id)).map(p=>`<li><a href="${projectLink(p.id)}">${esc(p.name)}</a></li>`).join('')}</ul></details></div></article>`}
function syncButtons(){document.querySelectorAll('[data-compare]').forEach(b=>{if(!b.classList.contains('compare-button'))return;const on=compare.includes(b.dataset.compare);b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'✓ Selected':'+ Compare'});document.querySelectorAll('[data-watch]').forEach(b=>{const on=saved.has(b.dataset.watch);b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));b.textContent=on?'★ Saved':'☆ Watch'})}
function renderWatch(){ $('watch-count').textContent=saved.size||caps.size?String(saved.size+caps.size):'';$('watch-caps').innerHTML=D.categories.map(c=>`<label class="check"><input type="checkbox" value="${c.id}" ${caps.has(c.id)?'checked':''}> ${esc(c.name)}</label>`).join('');$('saved-projects').innerHTML=(storageOk?'':'<p class="notice">Browser storage unavailable. Saves will last only for this session.</p>')+(saved.size?`<div class="saved-list">${[...saved].map(id=>`<div><a href="${projectLink(id)}">${esc(projects[id].name)}</a>${watchButton(id)}</div>`).join('')}</div>`:'<p class="empty-note">No saved projects. Tap Watch on a project card.</p>');const us=D.updates.filter(u=>saved.has(D.byEntry[u.entry])||tags(byId[u.entry]).some(t=>caps.has(t)));$('saved-updates').innerHTML=us.length?us.map(updateCard).join(''):'<p class="empty-note">No matching updates in the dated feed yet.</p>';syncButtons()}
$('watch-caps').onchange=e=>{if(e.target.type==='checkbox'){e.target.checked?caps.add(e.target.value):caps.delete(e.target.value);saveLocal();renderWatch()}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.compare)toggleCompare(b.dataset.compare);if(b.dataset.watch){const id=b.dataset.watch;saved.has(id)?saved.delete(id):saved.add(id);saveLocal();renderWatch();notify(saved.has(id)?'Project saved':'Project removed')}if(b.dataset.cap){$('cap').value=b.dataset.cap;renderCatalog();location.hash='catalog'}});
if(projects[param.get('watch')]){saved.add(param.get('watch'));saveLocal();updateUrl({watch:''})}
renderCategories();renderCatalog(false);renderCompare();renderPlan(false);renderMap();renderWatch();
function revealHash(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}let e=byId[id];if(!e&&id==='digikit-modules')e=byId.digikit;if(!e&&id==='digi2core-and-its-five-mods')e=byId['digi2core-2-6-1'];if(e){if(!$(e.id)){filters.forEach(k=>$(k).value='');updateOS();renderCatalog()}const el=$(e.id);el?.closest('details')?.setAttribute('open','');requestAnimationFrame(()=>el?.scrollIntoView({block:'start'}))}}
window.addEventListener('hashchange',revealHash);revealHash();
