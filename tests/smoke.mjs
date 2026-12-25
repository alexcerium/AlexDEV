import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import * as playwright from 'playwright';
const html = await readFile('dist/index.html', 'utf8');
const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
const base = new URL(canonical).pathname.replace(/\/$/, '');
const port = process.env.TEST_PORT || '4330';
const server = spawn(process.execPath, ['scripts/serve-static.mjs', 'dist', port, base], { stdio: ['ignore', 'pipe', 'inherit'] });
await once(server.stdout, 'data');
const url = `http://127.0.0.1:${port}${base}/`;
try {
 for (const name of (process.env.BROWSERS || 'chromium').split(',')) {
  const browser = await playwright[name].launch({timeout:30000});
  try {
   const page = await browser.newPage();
   const errors = [];
   page.on('pageerror', e => errors.push(e.message));
   let adjustedGlyphs = 0;
   page.on('console', message => {
     const type = message.type();
     const text = message.text();
     // Firefox corrects these glyph bounds while decoding the upstream font.
     if (name === 'firefox' && type === 'warning' &&
         text.includes('downloadable font: glyf: Glyph bbox was incorrect; adjusting') &&
         /https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome\/6\.4\.0\/webfonts\/fa-(brands-400|solid-900)\.woff2/.test(text)) {
       adjustedGlyphs++;
       return;
     }
     if (type === 'error' || type === 'warning') errors.push(text);
   });
   page.on('requestfailed', r => errors.push(r.url()));
   page.on('response', r => { if(r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
   await page.goto(url, { waitUntil: 'networkidle' });
   assert.equal(await page.locator('.project-card').count(), 5);
   assert.equal(await page.locator('h1').count(), 1);
   const projectData = await page.locator('#project-data').textContent();
   for (const project of JSON.parse(projectData)) for (const path of [project.preview, ...project.screenshots]) assert((await page.request.get(new URL(path, url).href)).ok(), path);
   const assets = await page.locator('[src],link[href],a[href]').evaluateAll(nodes => nodes.map(n => n.src || n.href).filter(Boolean));
   for(const asset of new Set(assets)) if(asset.startsWith('http://127.0.0.1')) {
     assert(new URL(asset).pathname.startsWith(`${base}/`), asset);
     assert((await page.request.get(asset)).ok(), asset);
   }
   await page.locator('[data-filter="websites"]').click();
   await page.locator('[data-filter="all"]').click();
   await page.waitForTimeout(500);
   assert.equal(await page.locator('.project-card:visible').count(), 5);
   await page.locator('.project-card').first().click();
   await page.waitForTimeout(500);
   await page.locator('.modal-slide img').first().click();
   assert.equal(await page.locator('#galleryModal').evaluate(n => n.style.display), 'block');
   await page.keyboard.press('ArrowRight');
   assert.equal(await page.locator('#currentImage').textContent(), '2');
   await page.keyboard.press('Escape');
   assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');
   await page.keyboard.press('Escape');
   assert.equal(await page.evaluate(() => document.body.style.overflow), '');
   const downloadPromise = page.waitForEvent('download');
   await page.locator('[data-action=download-resume]').click();
   assert.equal((await downloadPromise).suggestedFilename(), 'AlexMatkava.pdf');
   const faq = page.locator('.faq-question').first();
   await faq.click(); await faq.click(); await faq.click();
   await page.waitForTimeout(500);
   assert.equal(await faq.getAttribute('aria-expanded'), 'true');
   await page.locator('.diploma-card').first().click();
   assert.equal(await page.locator('.diploma-card').first().getAttribute('aria-pressed'), 'true');
   await page.setViewportSize({width:390,height:844});
   await page.evaluate(() => scrollTo({top:0,behavior:'instant'}));
   await page.locator('.hamburger').click();
   assert.equal(await page.locator('.hamburger').getAttribute('aria-expanded'),'true');
   await page.setViewportSize({width:844,height:390});
   await page.waitForTimeout(300);
   assert.equal(await page.locator('.nav-menu').evaluate(n=>n.inert),false);
   for (const route of ['privacy/','terms/']) {
     await page.goto(url+route,{waitUntil:'networkidle'});
     assert.equal(await page.locator('h1').count(),1);
     assert((await page.locator('link[rel=canonical]').getAttribute('href')).endsWith(route));
   }
   if (adjustedGlyphs) console.info(`Firefox reported ${adjustedGlyphs} Font Awesome glyph adjustments`);
   assert.deepEqual([...new Set(errors)], []);
   const nojs = await browser.newPage({javaScriptEnabled:false});
   await nojs.goto(url);
   assert((await nojs.locator('h1').textContent()).length > 20);
   assert.equal(await nojs.locator('.project-card').count(),5);
   await nojs.close();
   console.log(`${name}: routes, assets, filters, FAQ, dialogs, gallery, keyboard, resize, static content passed`);
  } finally { await browser.close(); }
 }
} finally { server.kill(); }
