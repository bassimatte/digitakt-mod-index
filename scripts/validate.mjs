import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8');
const ctx={window:{}};vm.runInNewContext(read('catalog.js'),ctx);vm.runInNewContext(read('discovery.js'),ctx);
const C=ctx.window.catalog,D=ctx.window.discovery;
assert.equal(C.length,new Set(C.map(e=>e.id)).size);
assert.equal(C.length,D.projects.flatMap(p=>p.entries).length);
assert.equal(new Set(D.projects.flatMap(p=>p.entries)).size,C.length);
assert.equal(JSON.stringify(C),JSON.stringify(JSON.parse(read('catalog.json')).entries));
assert.equal(JSON.stringify(D),JSON.stringify(JSON.parse(read('discovery.json'))));
const origin='https://bassimatte.github.io/digitakt-mod-index/';
const map=read('sitemap.xml'),home=read('index.html'),directory=read('projects/index.html');
const titles=new Set(),descriptions=new Set(),canonicals=new Set();
const urls=[...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,D.projects.length+4);
assert.equal(new Set(urls).size,urls.length);
assert(urls.includes(origin+'projects/'));
assert(/User-agent: \*\nAllow: \//.test(read('robots.txt')));
for(const url of urls){
  assert(url.startsWith(origin));const path=url.slice(origin.length);const file=path.endsWith('/')||!path?path+'index.html':path;const html=read(file);
  assert(html.includes('name="viewport" content="width=device-width, initial-scale=1"'),file+' viewport');
  assert(html.includes('name="robots" content="index, follow, max-snippet:-1"'),file+' robots');
  const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];assert.equal(canonical,url,file+' canonical');
  const title=html.match(/<title>(.*?)<\/title>/)?.[1],desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title&&desc);assert(!titles.has(title),file+' duplicate title');assert(!descriptions.has(desc),file+' duplicate description');
  titles.add(title);descriptions.add(desc);canonicals.add(canonical);
  for(const data of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(data[1]);
  // Check every local hyperlink/asset and anchor fragment without fetching external sources.
  for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const ref=m[1].replaceAll('&amp;','&');
    if(/^(https?:|mailto:|data:|tel:)/i.test(ref)&&!ref.startsWith(origin))continue;
    const dest=new URL(ref,url);if(!dest.href.startsWith(origin))continue;
    const target=decodeURIComponent(dest.pathname.slice(new URL(origin).pathname.length));
    const local=target.endsWith('/')||!target?target+'index.html':target;
    assert(fs.existsSync(local),file+' → missing '+ref);
    if(dest.hash&&local.endsWith('.html')){const anchor=decodeURIComponent(dest.hash.slice(1));assert(read(local).includes('id="'+anchor+'"') || (local==='index.html'&&C.some(e=>e.id===anchor)),file+' → broken anchor '+ref);}
  }
}

for(const p of D.projects){
  const file='projects/'+p.id+'.html', html=read(file);
  assert(home.includes('href="'+file+'"'));assert(directory.includes('href="'+p.id+'.html"'));assert(map.includes('/'+file+'</loc>'));
  assert(html.includes('rel="canonical" href="https://bassimatte.github.io/digitakt-mod-index/'+file+'"'));
  for(const id of p.entries){assert.equal(D.byEntry[id],p.id);assert(html.includes('id="'+id+'"'))}
}
for(const f of D.features)for(const id of f.entries)assert(C.some(e=>e.id===id));
for(const u of D.updates)assert(C.some(e=>e.id===u.entry));
assert.equal(fs.readdirSync('projects').filter(f=>f.endsWith('.html')&&f!=='index.html').length,D.projects.length);
console.log('PASS:',C.length,'catalog records,',D.projects.length,'project pages, generated manifests, '+urls.length+' crawlable sitemap URLs and internal links.');
