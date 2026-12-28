import {chromium,webkit,devices} from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'..');
const base='/digitakt-mod-index/';
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.json':'application/json','.xml':'application/xml','.txt':'text/plain;charset=utf-8'};
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost'),rel=decodeURIComponent(url.pathname.slice(base.length));
    if(!url.pathname.startsWith(base))throw Error('Not found');
    const file=path.resolve(root,!rel||rel.endsWith('/')?rel+'index.html':rel);
    if(!file.startsWith(root+'/'))throw Error('Not found');
    res.setHeader('content-type',mime[path.extname(file)]??'application/octet-stream');res.end(await fs.readFile(file));
  }catch{res.statusCode=404;res.end('Not found')}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const home='http://127.0.0.1:'+server.address().port+base;
const manifest=JSON.parse(await fs.readFile(path.join(root,'discovery.json'),'utf8'));
const stats=async p=>await p.evaluate(()=>({width:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth}));
async function noOverflow(p,label){
 const {width,scrollWidth}=await stats(p);
 if(scrollWidth>width+1){
  const offenders=await p.evaluate(()=>Array.from(document.querySelectorAll('body *')).map(el=>({tag:el.tagName,id:el.id,cls:String(el.className),right:Math.round(el.getBoundingClientRect().right+window.scrollX),width:Math.round(el.getBoundingClientRect().width),scroll:el.scrollWidth,client:el.clientWidth})).filter(x=>x.width&&(x.right>document.documentElement.clientWidth+1||x.scroll>x.client+2)).sort((a,b)=>b.right-a.right).slice(0,16));
  console.error(label,'overflow offenders',JSON.stringify(offenders));
 }
 assert(scrollWidth<=width+1,label+' horizontal overflow '+scrollWidth+' > '+width);
}
async function select(p,selector,value){await p.locator(selector).selectOption(value)}
async function click(p,selector){await p.locator(selector).click()}
async function check(p,selector){await p.locator(selector).check()}
async function exercise(browserType,options,label,desktop=false){
  const browser=await browserType.launch({headless:true});
  try{
    const ctx=await browser.newContext({...options,reducedMotion:'reduce'});
    // External thumbnails and documentation hosts are not part of this test.
    await ctx.route('**/*',route=>route.request().url().startsWith(home)?route.continue():route.abort());
    const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
    await p.goto(home);await p.locator('.project-card').first().waitFor();
    assert.equal(await p.locator('.project-card').count(),manifest.projects.length);
    await noOverflow(p,label+' home');
    if(!desktop){
      await click(p,'.nav-toggle');assert.equal(await p.locator('.nav-toggle').getAttribute('aria-expanded'),'true');
      await click(p,'#primary-nav a[href="#planner"]');assert.equal(await p.locator('.nav-toggle').getAttribute('aria-expanded'),'false');
    }
    await p.locator('button[data-cap="ambient"]').click();assert((await p.locator('.project-card').count())>0);
    assert.equal(await p.locator('#cap').inputValue(),'ambient');
    await click(p,'#filters button[type="reset"]');
    await p.locator('#q').fill('macro-mode');assert.equal(await p.locator('.project-card').count(),1);
    await click(p,'.project-expand > summary');await noOverflow(p,label+' open project card');await click(p,'.project-card .compare-button');
    assert.equal(await p.locator('#compare-count').textContent(),'1');
    await click(p,'.project-card .watch-button');
    assert((await p.locator('#saved-projects').innerText()).includes('macro-mode'));
    await p.locator('#compare-search').fill('advanced sequencer');await click(p,'#compare-suggestions button[data-compare="advanced-sequencer-0-2-6"]');
    assert.equal(await p.locator('#compare-count').textContent(),'2');
    if(desktop)assert(await p.locator('#compare-results').isVisible());
    else {assert(await p.locator('#compare-mobile').isVisible());assert(!(await p.locator('#compare-results').isVisible()));}
    await noOverflow(p,label+' comparison with two builds');
    await select(p,'#plan-model','Digitakt II');await select(p,'#plan-os','1.17');await check(p,'#plan-features input[value="macros"]');
    assert((await p.locator('#plan-results').innerText()).includes('macro-mode'));
    assert(await p.locator('#view-plan-results').isVisible());
    await click(p,'#view-plan-results');
    await check(p,'#plan-features input[value="granular"]');
    assert((await p.locator('#plan-results').innerText()).includes('No single-record match'));
    await click(p,'#share-plan');assert(await p.locator('#share-dialog').isVisible());const share=await p.locator('#share-url').inputValue();
    assert(share.includes('pf=macros%2Cgranular'));await click(p,'#share-dialog button[value="close"]');
    await click(p,'#share-compare');assert((await p.locator('#share-url').inputValue()).includes('compare=macro-mode%2Cadvanced-sequencer-0-2-6'));await click(p,'#share-dialog button[value="close"]');
    await p.reload();assert((await p.locator('#saved-projects').innerText()).includes('macro-mode'));assert(await p.locator('#plan-features input[value="macros"]').isChecked());assert.equal(await p.locator('#compare-count').textContent(),'2');
    await check(p,'#watch-caps input[value="ambient"]');assert(await p.locator('#watch-caps input[value="ambient"]').isChecked());
    assert((await p.locator('#update-feed article').count())>0);await p.locator('#ecosystem-map .map-node details summary').first().click();
    assert(await p.locator('#ecosystem-map .map-node details').first().getAttribute('open')!==null);
    await noOverflow(p,label+' planner and ecosystem');
    await p.goto(home+'projects/');assert.equal(await p.locator('.directory-list li').count(),manifest.projects.length);await noOverflow(p,label+' directory');
    for(const project of ['macro-mode','modwerk','digikit','advanced-sequencer']){
      const response=await p.goto(home+'projects/'+project+'.html');assert.equal(response.status(),200);
      assert(await p.locator('.build-detail').first().isVisible());await noOverflow(p,label+' '+project);
      assert(await p.locator('.build-detail a[href*="?compare="]').first().count());
    }
    assert.equal(errors.length,0,label+' JS errors: '+errors.join('; '));
    console.log('PASS',label,'search, categories, navigation, comparison, watchlist, planner, share links, project pages and document overflow');
    await ctx.close();
  }finally{await browser.close()}
}
try{
 const tests=await Promise.allSettled([
 exercise(chromium,{viewport:{width:320,height:740},isMobile:true,hasTouch:true,deviceScaleFactor:2},'320px touch Chromium'),
 exercise(chromium,{...devices['Pixel 7']},'Pixel 7 Chromium'),
 exercise(webkit,{...devices['iPhone 13']},'iPhone 13 WebKit'),
 exercise(chromium,{viewport:{width:1440,height:960}},'Desktop Chromium',true)
 ]);
 for (const [i,test] of tests.entries())if(test.status==='rejected')console.error('FAILED browser '+i,test.reason);
 assert(tests.every(t=>t.status==='fulfilled'),'One or more browser tests failed');
 // All sitemap entries must be served from the same public path.
 const sitemap=await fs.readFile(path.join(root,'sitemap.xml'),'utf8');
 for(const m of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)){const rel=m[1].split(base)[1],r=await fetch(home+rel);assert.equal(r.status,200,m[1]);const html=await r.text();assert(html.includes('rel="canonical" href="'+m[1]+'"'))}
 console.log('PASS all sitemap URLs return HTML with self-canonical links.');
}finally{await new Promise(r=>server.close(r))}
