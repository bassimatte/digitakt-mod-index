// Run after any edit to dist/catalog.js or the catalog date in dist/index.html.
import fs from 'node:fs';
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
const summary = `<p>${entries.length} firmware builds, modules and tools, last updated ${esc(dateText)}. <a href="catalog.html">Read the full catalog with compatibility, evidence and links.</a></p>\n${models.map(model=>`<h3>${esc(model)} firmware mods</h3>\n<ul>${sorted.filter(e=>e.model===model).map(e=>`<li><a href="catalog.html#${esc(e.id)}">${esc(e.name)}</a> – ${esc(e.kind)}${e.family ? ' · '+esc(e.family) : ''}</li>`).join('\n')}</ul>`).join('\n')}`;
const newHome = home.replace(/<!-- DISCOVERY METADATA START -->[\s\S]*?<!-- DISCOVERY METADATA END -->|<meta name="description"[^>]*>\s*<title>[^<]*<\/title>/, `<!-- DISCOVERY METADATA START -->\n${metadata(title, desc, origin+'/', structured(origin+'/',title,desc))}\n<!-- DISCOVERY METADATA END -->`)
  .replace(/<noscript>[\s\S]*?<\/noscript>\s*<div id="entries" aria-label="Firmware projects">[\s\S]*?<\/div>\s*<p id="empty"/, `<noscript><p>JavaScript enables filtering. The <a href="catalog.html">complete readable catalog</a> is available without it.</p></noscript>\n<div id="entries" aria-label="Firmware projects">\n<!-- STATIC CATALOG START -->\n${summary}\n<!-- STATIC CATALOG END -->\n</div>\n<p id="empty"`)
  .replace(/<p class="catalog-help">[\s\S]*?<\/p>/, '<p class="catalog-help">Select a project to show its builds, modules, tools and test notes. <a href="catalog.html">Full readable catalog</a> · <a href="catalog.json">Catalog data (JSON)</a></p>');
if (!newHome.includes('DISCOVERY METADATA START') || !newHome.includes('STATIC CATALOG START')) throw new Error('Could not update homepage');
write('index.html',newHome);
const fullUrl = origin+'/catalog.html';
const fullTitle = 'Complete Digitakt & Digitakt II Firmware Mod Catalog | Digitakt Mod Index';
const fullDesc = 'Full readable list of Digitakt MK1 and Digitakt II firmware mods, including features, stock OS compatibility, hardware test evidence, original developers and project links.';
const article = e => `<article class="catalog-record" id="${esc(e.id)}">\n<h3>${esc(e.name)}</h3>\n<p class="meta">${esc(e.model)} · ${esc(e.kind)}${e.family?' · '+esc(e.family):''}${e.author?' · '+esc(e.author):''}</p>\n<dl><dt>Stock OS and requirements</dt><dd>${rich(e.os)}</dd><dt>Features</dt><dd>${rich(e.feature)}</dd><dt>Test evidence: ${esc(e.proof)}</dt><dd>${rich(e.evidence)}</dd><dt>Original project and references</dt><dd><ul><li>${link(e.source.label,e.source.url)}</li>${(e.links??[]).map(l=>`<li>${link(l.label,l.url)}</li>`).join('')}</ul></dd></dl>\n${(e.images??[]).length?`<details><summary>Project images</summary>${e.images.map(i=>`<p>${link(i.caption,i.url)}</p>`).join('')}</details>`:''}\n<p><a href="./#${esc(e.id)}">View in interactive index</a> · <a href="#top">Back to top</a></p>\n</article>`;
const fullData = {...structured(fullUrl,fullTitle,fullDesc), mainEntity:{'@type':'ItemList','numberOfItems':sorted.length,'itemListElement':sorted.map((e,i)=>({'@type':'ListItem','position':i+1,'name':e.name,'url':fullUrl+'#'+encodeURIComponent(e.id)}))}};
write('catalog.html',`<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n${metadata(fullTitle,fullDesc,fullUrl,fullData)}\n<link rel="stylesheet" href="style.css"></head><body id="top"><header class="top"><div class="wrap bar"><a class="brand" href="./"><span class="mark" aria-hidden="true">▦</span> Digitakt Mod Index</a><nav aria-label="Main navigation"><a href="./#catalog">Interactive catalog</a><a href="./#sources">Sources</a></nav></div></header>\n<main class="wrap catalog-readable"><section class="directory"><p class="eyebrow">Catalog updated · ${esc(dateText)}</p><h1>Firmware mod catalog</h1><p>${esc(fullDesc)} ${entries.length} records. Independent of Elektron. Test reports are build-specific and do not guarantee compatibility between mods.</p><p><a href="./#catalog">Search and filter the catalog</a> · <a href="catalog.json">Catalog data (JSON)</a> · <a href="llms.txt">Plain-text guide</a></p><nav aria-label="Device sections"><a href="#digitakt-mk1">Digitakt MK1</a><a href="#digitakt-ii">Digitakt II</a></nav></section>\n${models.map(model=>`<section class="directory" id="${model==='Digitakt MK1'?'digitakt-mk1':'digitakt-ii'}"><h2>${esc(model)} firmware mods</h2>\n${sorted.filter(e=>e.model===model).map(article).join('\n')}</section>`).join('\n')}\n</main><footer><div class="wrap bar"><span>Digitakt Mod Index · Independent of Elektron</span><a href="#top">Back to top ↑</a></div></footer></body></html>\n`);
write('catalog.json',JSON.stringify({name,description:desc,url:origin+'/',dateModified:date,entries},null,2)+'\n');
write('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc><lastmod>${date}</lastmod></url>\n  <url><loc>${fullUrl}</loc><lastmod>${date}</lastmod></url>\n</urlset>\n`);
write('llms.txt',`# ${name}\n\n> ${desc}\n\nIndependent of Elektron. Updated ${date}. Contains ${entries.length} catalog records. Hardware evidence is scoped to the exact reported build, and the same stock OS does not establish cross-mod compatibility.\n\n## Catalog\n\n- [Interactive website](${origin}/): search and filter the directory.\n- [Complete HTML catalog](${fullUrl}): all entries, features, requirements, evidence and original links without JavaScript.\n- [JSON data](${origin}/catalog.json): machine-readable catalog; cite the original project and hardware report where available.\n- [Sitemap](${origin}/sitemap.xml): crawlable page URLs.\n`);
console.log(`Generated crawler discovery files for ${entries.length} entries, updated ${date}.`);
