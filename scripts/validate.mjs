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
const map=read('sitemap.xml'),home=read('index.html');
for(const p of D.projects){
  const file='projects/'+p.id+'.html', html=read(file);
  assert(home.includes('href="'+file+'"'));assert(map.includes('/'+file+'</loc>'));
  assert(html.includes('rel="canonical" href="https://bassimatte.github.io/digitakt-mod-index/'+file+'"'));
  for(const id of p.entries){assert.equal(D.byEntry[id],p.id);assert(html.includes('id="'+id+'"'))}
}
for(const f of D.features)for(const id of f.entries)assert(C.some(e=>e.id===id));
for(const u of D.updates)assert(C.some(e=>e.id===u.entry));
assert.equal(fs.readdirSync('projects').filter(f=>f.endsWith('.html')).length,D.projects.length);
console.log('PASS:',C.length,'catalog records,',D.projects.length,'project pages, generated manifests and sitemap.');
