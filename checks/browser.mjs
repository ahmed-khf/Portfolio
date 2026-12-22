import { chromium } from 'playwright-core';
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = 'http://127.0.0.1:4173/';
const browser = await chromium.launch({executablePath:execFileSync('which',['google-chrome']).toString().trim()});
const errors = [];
async function capture(page,name,fullPage=false) {
  const data = await page.screenshot({path:'reports/'+name+'.jpg',type:'jpeg', quality:77,fullPage});
  if (process.env.LOG_PREVIEWS === '1') {
    for (const line of data.toString('base64').match(/.{1,2000}/g)) console.log('SHOT-'+name+'='+line);
  }
}
async function dimensions(page,key) {
  const x = await page.evaluate(()=>({
      width:innerWidth, doc:document.documentElement.scrollWidth,
      hero:Math.round(document.querySelector('.proof')?.getBoundingClientRect().bottom || 0),
      overflow:[...document.querySelectorAll('h1,h2,p,summary,li,nav,fieldset,label,a')].filter(e=>
        e.getBoundingClientRect().right>innerWidth+1).map(e=>e.tagName+e.textContent.trim().slice(0,25))
    }));
  console.log('Layout',key,JSON.stringify(x));
  if(x.width+1<x.doc || x.overflow.length) errors.push('Overflow '+key);
}
try {
  for (const [width,height] of [[360,800],[1440,900],[390,844],[768,1024],[320,700],[1024,768]]) {
    const page = await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
    await page.goto(root);
    await page.evaluate(async()=>{await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))});
    await dimensions(page,'home');
    if (width===360||width===1440) {
      await capture(page,'screen'+width,true);
      const radios = page.getByRole('radio');
      await radios.last().focus();
      await page.keyboard.press('ArrowLeft');
      await page.waitForFunction(()=>document.querySelector('output').textContent.includes('2,441'));
      await page.keyboard.press('ArrowRight');
      await page.waitForFunction(()=>document.querySelector('output').textContent.includes('2,642'));
      for(const summary of await page.locator('summary').all()) {
        await summary.focus();
        await page.keyboard.press('Enter');
      }
      assert.equal(await page.locator('details[open]').count(),3);
      await dimensions(page,'expanded');
      if(width===1440) await capture(page,'expanded',true);
    }
    const broken = await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash));
    errors.push(...broken);
    await page.close();
  }
  const page = await browser.newPage({viewport:{width:360,height:800},javaScriptEnabled:false});
  for(const file of ['','plain.html','cv.html']) {
    const res=await page.goto(root+file);
    assert.equal(res.status(),200);
    await dimensions(page,file||'no-js');
    if(!file) for(const d of await page.locator('summary').all()) await d.click();
    const body=await page.locator('main').innerText();
    for (const token of ['89.65%','SIC Assembler','Digital Logic','0.210 ms','July 2028']) assert.ok(body.includes(token), token+' missing in '+file);
    const anchors=await page.locator('a').evaluateAll(links=>links.map(a=>a.href));
    for(const href of new Set(anchors)) {
      const link = new URL(href);
      if(link.origin===new URL(root).origin) {
        if(link.hash && await page.locator(link.hash).count()!==1) errors.push(href);
        const check=await page.request.get(href);
        if(!check.ok()) errors.push(href);
      } else console.log('External link:',href);
    }
    if(file==='cv.html') await page.pdf({path:'reports/Ahmed-Khaled-CV.pdf',preferCSSPageSize:true});
  }
  console.log('CHECK RESULTS',JSON.stringify(errors));
  writeFileSync('reports/checks.json',JSON.stringify(errors));
} finally { await browser.close() }
