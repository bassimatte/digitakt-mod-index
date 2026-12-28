// Run after any edit to dist/catalog.js or the catalog date in dist/index.html.
import fs from 'node:fs';
import {families,categories,features,ecosystems} from './discovery-data.mjs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://bassimatte.github.io/digitakt-mod-index';
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const write = (name, value) => fs.writeFileSync(path.join(root, name), value);
const ctx = { window: {} };
vm.runInNewContext(read('catalog.js'), ctx);
const entries = ctx.window.catalog;
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const plain = s => String(s ?? '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '');
const link = (label, url) => /^https:\/\//.test(url) ? `<a href="${esc(url)}">${esc(label)}</a>` : esc(label);
const rich = s => {
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let out = '', cursor = 0;
  for (const match of String(s ?? '').matchAll(re)) {
    out += esc(s.slice(cursor, match.index));
    const [, label, url, bold, code] = match;
    out += label ? link(label, url) : bold ? `<strong>${esc(bold)}</strong>` : `<code>${esc(code)}</code>`;
    cursor = match.index + match[0].length;
  }
  return out + esc(String(s ?? '').slice(cursor));
};
const home = read('index.html');
const dateText = home.match(/Catalog updated · ([^<]+)/)?.[1];
if (!dateText || !Number.isFinite(Date.parse(dateText + ' UTC'))) throw new Error('Missing/invalid catalog update date');
const date = new Date(Date.parse(dateText + ' UTC')).toISOString().slice(0, 10);
if (!entries.length || new Set(entries.map(e => e.id)).size !== entries.length) throw new Error('Invalid catalog entries');
const sorted = [...entries].sort((a,b) => a.name.localeCompare(b.name, 'en', {sensitivity:'base',numeric:true}));
const models = ['Digitakt MK1', 'Digitakt II'];
const name = 'Digitakt Mod Index';
const title = 'Digitakt Mod Index – Elektron Digitakt & Digitakt II Firmware Mods';
const desc = 'Independent, searchable directory of Elektron Digitakt and Digitakt II firmware mods, custom machines, effects, sequencers, stock OS requirements, hardware test evidence and original project links.';
const structured = (id, label, description) => ({'@context':'https://schema.org','@type':'CollectionPage','@id':id,'url':id,'name':label,'description':description,'inLanguage':'en','dateModified':date,'isPartOf':{'@type':'WebSite','@id':origin+'/#website','url':origin+'/','name':name}});
const dataScript = obj => '<script type="application/ld+json">'+JSON.stringify(obj).replaceAll('<','\\u003c')+'</script>';
const metadata = (pageTitle, pageDesc, url, obj, type='website') => `<title>${esc(pageTitle)}</title>\n<meta name="description" content="${esc(pageDesc)}">\n<meta name="robots" content="index, follow, max-snippet:-1">\n<link rel="canonical" href="${url}">\n<meta property="og:type" content="${type}">\n<meta property="og:site_name" content="${name}">\n<meta property="og:title" content="${esc(pageTitle)}">\n<meta property="og:description" content="${esc(pageDesc)}">\n<meta property="og:url" content="${url}">\n<meta name="twitter:card" content="summary">\n<meta name="twitter:title" content="${esc(pageTitle)}">\n<meta name="twitter:description" content="${esc(pageDesc)}">\n<link rel="alternate" type="application/json" title="Firmware catalog data" href="${origin}/catalog.json">\n${dataScript(obj)}`;
const groups = new Map();
for (const e of entries) {
  const name = e.family || families[e.id] || e.name;
  if (!groups.has(name)) groups.set(name, []);
  groups.get(name).push(e);
}
const slug = v => v.toLowerCase().normalize('NFKD').replace(/\p{Diacritic}/gu,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const projects = [...groups].map(([name, list]) => ({
  name, id: list.length===1 && !list[0].family ? list[0].id : slug(name),
  entries:list.map(e=>e.id)
})).sort((a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base',numeric:true}));
if(new Set(projects.map(p=>p.id)).size!==projects.length) throw Error('Duplicate project slug');
const byEntry = Object.fromEntries(projects.flatMap(p=>p.entries.map(id=>[id,p.id])));
const tags = Object.fromEntries(entries.map(e=>[e.id,categories.filter(c=>new RegExp(c.pattern,'i').test(e.name+' '+e.feature) || c.id==='platform'&&['Tool','Research'].includes(e.kind)).map(c=>c.id)]));
const known = new Set(entries.map(e=>e.id));
for (const f of features) for(const id of f.entries) if(!known.has(id)) throw Error('Unknown feature entry '+id);
const updates = JSON.parse(read('updates.json')).sort((a,b)=>b.date.localeCompare(a.date));
for(const u of updates) if(!known.has(u.entry) || !/^\d{4}-\d{2}-\d{2}$/.test(u.date) || u.date>date) throw Error('Invalid update '+u.entry);
const manifest = {date,dateText,projects,byEntry,tags,categories:categories.map(({pattern,...r})=>r),features,ecosystems,updates};
write('discovery.js','window.discovery = '+JSON.stringify(manifest)+';\n');
write('discovery.json',JSON.stringify(manifest,null,2)+'\n');
const summary = `<p>${projects.length} projects · ${entries.length} builds, modules and tools, last updated ${esc(dateText)}. <a href="catalog.html">Read the full catalog with compatibility, evidence and links.</a> · <a href="projects/">Browse individual project pages.</a></p><ul class="static-projects">${projects.map(p=>`<li><a href="projects/${p.id}.html">${esc(p.name)}</a> · ${p.entries.length} record(s)</li>`).join('\n')}</ul>`;
const newHome = home.replace(/<!-- DISCOVERY METADATA START -->[\s\S]*?<!-- DISCOVERY METADATA END -->|<meta name="description"[^>]*>\s*<title>[^<]*<\/title>/, `<!-- DISCOVERY METADATA START -->\n${metadata(title, desc, origin+'/', structured(origin+'/',title,desc))}\n<!-- DISCOVERY METADATA END -->`)
  .replace(/<noscript>[\s\S]*?<\/noscript>\s*<div id="entries" aria-label="Firmware projects">[\s\S]*?<\/div>\s*<p id="empty"/, `<noscript><p>JavaScript enables filtering. The <a href="catalog.html">complete readable catalog</a> is available without it.</p></noscript>\n<div id="entries" aria-label="Firmware projects">\n<!-- STATIC CATALOG START -->\n${summary}\n<!-- STATIC CATALOG END -->\n</div>\n<p id="empty"`)
  .replace(/<p class="catalog-help">[\s\S]*?<\/p>/, '<p class="catalog-help">Expand a project to inspect its exact builds and test evidence. Select individual builds for comparison. <a href="catalog.html">Full readable catalog</a> · <a href="catalog.json">Catalog data (JSON)</a></p>');
if (!newHome.includes('DISCOVERY METADATA START') || !newHome.includes('STATIC CATALOG START')) throw new Error('Could not update homepage');
write('index.html',newHome.replace(/<strong id="project-count">[^<]*<\/strong>/,`<strong id="project-count">${projects.length}</strong>`).replace(/<strong id="entry-count">[^<]*<\/strong>/,`<strong id="entry-count">${entries.length}</strong>`));
const fullUrl = origin+'/catalog.html';
const fullTitle = 'Complete Digitakt & Digitakt II Firmware Mod Catalog | Digitakt Mod Index';
const fullDesc = 'Full readable list of Digitakt MK1 and Digitakt II firmware mods, including features, stock OS compatibility, hardware test evidence, original developers and project links.';
const article = e => `<article class="catalog-record" id="${esc(e.id)}">\n<h3>${esc(e.name)}</h3>\n<p class="meta">${esc(e.model)} · ${esc(e.kind)}${e.family?' · '+esc(e.family):''}${e.author?' · '+esc(e.author):''}</p>\n<dl><dt>Stock OS and requirements</dt><dd>${rich(e.os)}</dd><dt>Features</dt><dd>${rich(e.feature)}</dd><dt>Test evidence: ${esc(e.proof)}</dt><dd>${rich(e.evidence)}</dd><dt>Original project and references</dt><dd><ul><li>${link(e.source.label,e.source.url)}</li>${(e.links??[]).map(l=>`<li>${link(l.label,l.url)}</li>`).join('')}</ul></dd></dl>\n${(e.images??[]).length?`<details><summary>Project images</summary>${e.images.map(i=>`<p>${link(i.caption,i.url)}</p>`).join('')}</details>`:''}\n<p><a href="./#${esc(e.id)}">View in interactive index</a> · <a href="projects/${byEntry[e.id]}.html#${esc(e.id)}">Project details</a> · <a href="#top">Back to top</a></p>\n</article>`;
const fullData = {...structured(fullUrl,fullTitle,fullDesc), mainEntity:{'@type':'ItemList','numberOfItems':sorted.length,'itemListElement':sorted.map((e,i)=>({'@type':'ListItem','position':i+1,'name':e.name,'url':fullUrl+'#'+encodeURIComponent(e.id)}))}};
write('catalog.html',`<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n${metadata(fullTitle,fullDesc,fullUrl,fullData)}\n<link rel="stylesheet" href="style.css"><script defer src="navigation.js"></script></head><body id="top"><header class="top"><div class="wrap bar"><a class="brand" href="./"><span class="mark" aria-hidden="true">▦</span> Digitakt Mod Index</a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" hidden>Menu <span aria-hidden="true">☰</span></button><nav id="primary-nav" aria-label="Main navigation"><a href="./#catalog">Interactive catalog</a><a href="projects/">Project pages</a><a href="./#sources">Sources</a></nav></div></header>\n<main class="wrap catalog-readable"><section class="directory"><p class="eyebrow">Catalog updated · ${esc(dateText)}</p><h1>Firmware mod catalog</h1><p>${esc(fullDesc)} ${entries.length} records. Independent of Elektron. Test reports are build-specific and do not guarantee compatibility between mods.</p><p><a href="./#catalog">Search and filter the catalog</a> · <a href="catalog.json">Catalog data (JSON)</a> · <a href="llms.txt">Plain-text guide</a></p><nav aria-label="Device sections"><a href="#digitakt-mk1">Digitakt MK1</a><a href="#digitakt-ii">Digitakt II</a></nav></section>\n${models.map(model=>`<section class="directory" id="${model==='Digitakt MK1'?'digitakt-mk1':'digitakt-ii'}"><h2>${esc(model)} firmware mods</h2>\n${sorted.filter(e=>e.model===model).map(article).join('\n')}</section>`).join('\n')}\n</main><footer><div class="wrap bar"><span>Digitakt Mod Index · Independent of Elektron</span><a href="#top">Back to top ↑</a></div></footer></body></html>\n`);
write('catalog.json',JSON.stringify({name,description:desc,url:origin+'/',dateModified:date,entries},null,2)+'\n');
write('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
const urlFor = p=>origin+'/projects/'+p.id+'.html';
const directoryUrl=origin+'/projects/';
const breadcrumbs=(items)=>({'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':items.map(([name,item],i)=>({'@type':'ListItem','position':i+1,name,item}))});
const projectList=(items)=>({'@type':'ItemList','numberOfItems':items.length,'itemListElement':items.map((p,i)=>({'@type':'ListItem','position':i+1,'name':p.name,'url':urlFor(p)}))});
const page = (pageTitle,description,url,body,depth='',obj=structured(url,pageTitle,description))=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${metadata(pageTitle,description,url,obj)}<link rel="stylesheet" href="${depth}style.css"><script defer src="${depth}navigation.js"></script></head><body id="top"><header class="top"><div class="wrap bar"><a class="brand" href="${depth}./"><span class="mark" aria-hidden="true">▦</span> Digitakt Mod Index</a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" hidden>Menu <span aria-hidden="true">☰</span></button><nav id="primary-nav" aria-label="Primary navigation"><a href="${depth}./#catalog">Explore</a><a href="${depth}./#planner">Plan</a><a href="${depth}./#compare">Compare</a><a href="${depth}updates.html">Updates</a><a href="${depth}projects/">Project pages</a><a href="${depth}./#watchlist">Watchlist</a></nav></div></header><main class="wrap detail-main">${body}</main><footer><div class="wrap bar"><span>Independent of Elektron · Catalog audit ${esc(dateText)}</span><a href="#top">Back to top ↑</a></div></footer></body></html>\n`;
const record = id=>entries.find(e=>e.id===id);
const updateCard = (u,depth='')=>`<article class="update"><div class="update-date">${esc(u.date)}<span class="pill">${esc(u.type)}</span></div><div><h3><a href="${depth}projects/${byEntry[u.entry]}.html#${esc(u.entry)}">${esc(u.title)}</a></h3><p>${esc(u.description)}</p><p>${link(record(u.entry).source.label,record(u.entry).source.url)}</p></div></article>`;
fs.mkdirSync(path.join(root,'projects'),{recursive:true});
for(const p of projects){
 const list=p.entries.map(record), model=[...new Set(list.map(e=>e.model))].join(' / '), label=p.name+' — '+model+' firmware | Digitakt Mod Index';
 const description=(p.name+' — '+model+' firmware project. '+plain(list[0].feature)).slice(0,200);
 const capabilities=[...new Set(p.entries.flatMap(id=>tags[id]))];
 const related=projects.filter(other=>other.id!==p.id && other.entries.some(id=>record(id).model===list[0].model&&tags[id].some(c=>capabilities.includes(c)))).map(other=>({other,score:other.entries.reduce((n,id)=>n+tags[id].filter(c=>capabilities.includes(c)).length,0)})).sort((a,b)=>b.score-a.score).slice(0,6).map(x=>x.other);
 const recent=updates.filter(u=>p.entries.includes(u.entry));
 const health=list.map(e=>`<li><a href="#${esc(e.id)}">${esc(e.name)}</a> <span class="pill">${esc(e.proof)}</span></li>`).join('');
 const details=list.map(e=>{
   const all=[e.source,...(e.links??[])], guidance=all.filter(l=>/guide|install|builder|flasher|build requirements|documentation|readme|firmware page|web tools|transfer/i.test(l.label+' '+l.url));
   const media=all.filter(l=>/demo|video|youtu\.?be|vimeo/i.test(l.label+' '+l.url));
   const releases=all.filter(l=>/release|version|verification|commit|history|changelog|package/i.test(l.label+' '+l.url));
   const images=(e.images??[]).filter(i=>/^https:\/\//.test(i.url));
   return `<article class="panel build-detail" id="${esc(e.id)}"><div class="section-head"><div><p class="eyebrow">${esc(e.kind)} · ${esc(e.model)}</p><h2>${esc(e.name)}</h2></div><span class="pill proof">${esc(e.proof)}</span></div><p class="muted">${esc(e.author??'')}</p><dl><dt>Stock OS & prerequisites</dt><dd>${rich(e.os)}</dd><dt>Features</dt><dd>${rich(e.feature)}</dd><dt>Test evidence, limitations & status</dt><dd>${rich(e.evidence)}</dd></dl><div class="actions"><a class="button primary" href="../?compare=${encodeURIComponent(e.id)}#compare">Compare this build</a><a class="button" href="../?q=${encodeURIComponent(e.name)}#catalog">Find in interactive catalog</a></div><h3>Install & documentation</h3><p>Use the author's instructions; check exact prerequisites and backup/recovery steps first.</p><ul><li>${link(e.source.label,e.source.url)}</li>${guidance.filter(l=>l.url!==e.source.url).map(l=>`<li>${link(l.label,l.url)}</li>`).join('')}</ul>${media.length?`<h3>Videos & demos</h3><ul>${media.map(l=>`<li>${link(l.label,l.url)}</li>`).join('')}</ul>`:''}${images.length?`<h3>Images</h3><div class="image-grid">${images.map(i=>`<figure>${/^Project screenshot|^Project image|^Hardware/i.test(i.caption)?`<a href="${esc(i.url)}"><img loading="lazy" decoding="async" src="${esc(i.url)}" alt="${esc(i.caption)}"></a>`:''}<figcaption>${link(i.caption,i.url)}</figcaption></figure>`).join('')}</div>`:''}<h3>Release / verification references</h3>${releases.length?`<ul>${releases.map(l=>`<li>${link(l.label,l.url)}</li>`).join('')}</ul>`:'<p>See the original project for its release history; no separately indexed release links.</p>'}<details><summary>All original sources</summary><ul>${all.map(l=>`<li>${link(l.label,l.url)}</li>`).join('')}</ul></details></article>`;
 }).join('\n');
 const body=`<p class="breadcrumbs"><a href="../">Home</a> / <a href="./">Projects</a> / ${esc(p.name)}</p><section class="project-hero"><p class="eyebrow">${esc(model)} · ${list.length} catalog record(s)</p><h1>${esc(p.name)}</h1><p>${esc(model)} · ${list.length===1?'1 indexed build or project record':list.length+' indexed builds or project records'}. ${esc(plain(list[0].feature).split(/(?<=[.!?])\s+/)[0])}</p><p class="muted">Last catalog audit: ${esc(dateText)} · Not a developer maintenance-status claim.</p><div class="chips">${capabilities.map(c=>`<a class="pill" href="../?cap=${c}#catalog">${esc(categories.find(x=>x.id===c).name)}</a>`).join('')}</div><div class="actions"><a class="button primary" href="#builds">Explore builds</a><a class="button" href="../?watch=${encodeURIComponent(p.id)}#watchlist">Save to watchlist</a></div></section><section class="pane"><h2>Project overview</h2><dl class="overview-grid"><div><dt>Device</dt><dd>${esc(model)}</dd></div><div><dt>Listed stock OS</dt><dd>${esc([...new Set(list.flatMap(e=>e.versions??[]))].join(' · ')||'See build prerequisites')}</dd></div><div><dt>Catalog records</dt><dd>${list.length}</dd></div><div><dt>Primary source</dt><dd>${link(list[0].source.label,list[0].source.url)}</dd></div></dl><p class="muted small">Versions are listed from the catalog, not a claim that every build supports every OS. Check each record below.</p></section><section class="pane"><h2>Project health & evidence</h2><p>Evidence is scoped to the individual build; source activity is not a hardware test. Latest release and test history are documented below when available.</p><ul>${health}</ul></section><section class="pane" id="builds"><h2>Builds, modules & documentation</h2>${details}</section><section class="pane"><h2>Known release & audit history</h2>${recent.length?recent.map(u=>updateCard(u,'../')).join(''):'<p>No dated entries in the new update feed yet. Consult the release and verification references above.</p>'}</section><section class="pane"><h2>Related alternatives</h2><p>Other projects on the same device with overlapping catalog capabilities. Not confirmed combinations.</p><ul>${related.map(o=>`<li><a href="${o.id}.html">${esc(o.name)}</a></li>`).join('')}</ul></section>`;
 const projectData={...structured(urlFor(p),label,description),'@type':'WebPage',mainEntity:{'@type':'ItemList','numberOfItems':list.length,'itemListElement':list.map((e,i)=>({'@type':'ListItem','position':i+1,'name':e.name,'url':urlFor(p)+'#'+encodeURIComponent(e.id)}))}};
 write('projects/'+p.id+'.html',page(label,description,urlFor(p),body,'../',[projectData,breadcrumbs([[name,origin+'/'],['Projects',directoryUrl],[p.name,urlFor(p)]])]));
}
const directoryTitle='All Digitakt MK1 & Digitakt II firmware projects | Digitakt Mod Index';
const directoryDescription='Browse the independent directory of '+projects.length+' Digitakt firmware projects, modules and tools including device, stock OS requirements, features and original references.';
const directoryBody=`<p class="breadcrumbs"><a href="../">Home</a> / Projects</p><section class="project-hero"><p class="eyebrow">Project directory</p><h1>All firmware projects</h1><p>${projects.length} projects · ${entries.length} catalog records. Each link opens a dedicated project page with evidence, builds, sources and related alternatives.</p><div class="actions"><a class="button primary" href="../#catalog">Search and filter the catalog</a><a class="button" href="../#planner">Plan firmware</a></div></section><ul class="directory-list">${projects.map(p=>{const es=p.entries.map(record);const device=[...new Set(es.map(e=>e.model))].join(' / ');return `<li><h2><a href="${p.id}.html">${esc(p.name)}</a></h2><p class="muted">${esc(device)} · ${es.length} record${es.length===1?'':'s'}</p><p>${esc(plain(es[0].feature).slice(0,200))}${plain(es[0].feature).length>200?'…':''}</p></li>`;}).join('')}</ul>`;
write('projects/index.html',page(directoryTitle,directoryDescription,directoryUrl,directoryBody,'../',[{...structured(directoryUrl,directoryTitle,directoryDescription),mainEntity:projectList(projects)},breadcrumbs([[name,origin+'/'],['Projects',directoryUrl]])]));
const changesUrl=origin+'/updates.html';
write('updates.html',page('Release and audit history | Digitakt Mod Index','Chronological Digitakt firmware releases and catalog audit changes.',changesUrl,`<p class="breadcrumbs"><a href="./">Home</a> / Updates</p><h1>What’s new</h1><p>Dates are release dates when labeled Release, or catalog audit dates when labeled Catalog audit. <a href="updates.xml">Subscribe via Atom</a>.</p>${updates.map(u=>updateCard(u)).join('')}`));
write('updates.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>Digitakt Mod Index updates</title><id>${origin}/updates.xml</id><link href="${origin}/updates.xml" rel="self"/><link href="${changesUrl}"/><updated>${updates[0]?.date??date}T00:00:00Z</updated><author><name>Digitakt Mod Index</name></author>${updates.map(u=>`<entry><title>${esc(u.title)}</title><id>${origin}/updates.html#${esc(u.date+'-'+u.entry)}</id><updated>${u.date}T00:00:00Z</updated><link href="${origin}/projects/${byEntry[u.entry]}.html#${esc(u.entry)}"/><summary>${esc(u.description)}</summary></entry>`).join('')}</feed>\n`);
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[origin+'/',fullUrl,changesUrl,directoryUrl,...projects.map(urlFor)].map(url=>`  <url><loc>${url}</loc><lastmod>${date}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('llms.txt',`# ${name}\n\n> ${desc}\n\nIndependent of Elektron. Catalog audit ${date}: ${projects.length} projects, ${entries.length} records. Hardware evidence is build-specific; stock OS overlap is not combination compatibility.\n\n## Resources\n\n- [Interactive website](${origin}/)\n- [All project pages](${directoryUrl})\n- [Complete HTML catalog](${fullUrl})\n- [Machine-readable catalog](${origin}/catalog.json)\n- [Project groups, feature tags, update data](${origin}/discovery.json)\n- [Release and audit history](${changesUrl})\n- [Atom feed](${origin}/updates.xml)\n- [Sitemap](${origin}/sitemap.xml)\n\n## Individual projects\n\n${projects.map(p=>`- [${p.name}](${urlFor(p)}): ${p.entries.length} records`).join('\n')}\n`);
console.log(`Generated ${projects.length} project pages, ${entries.length} records, ${updates.length} dated updates; audit ${date}.`);
