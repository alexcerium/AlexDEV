import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(process.env.AUDIT_MODULES ? `${process.env.AUDIT_MODULES}/package.json` : import.meta.url);
const { chromium } = require('playwright');
const { PNG } = require('pngjs');
const pixelmatch = (await import(require.resolve('pixelmatch'))).default;
const url = (process.env.TEST_URL || 'http://127.0.0.1:4321/').replace(/\/?$/, '/');
const output = resolve(process.env.AUDIT_OUTPUT || 'test-results/visual');
const baseline = process.env.BASELINE_DIR && resolve(process.env.BASELINE_DIR);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const viewports = { desktop: { width: 1440, height: 900 }, tablet: { width: 768, height: 1024 }, mobile: { width: 390, height: 844 }, landscape: { width: 844, height: 390 } };
const report = [];
async function settle(page, home) {
  await page.evaluate(() => document.fonts.ready);
  if (home) {
    await page.waitForFunction(() => document.querySelectorAll('.project-card').length > 0);
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 300) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise(resolve => setTimeout(resolve, 55));
      }
    });
    await page.waitForTimeout(19000);
  }
  await page.evaluate(async () => {
    await Promise.all([...document.images].filter(image => image.currentSrc).map(image => image.decode().catch(() => {})));
    for (const animation of document.getAnimations()) {
      if (animation.effect.getTiming().iterations === Infinity) { animation.pause(); animation.currentTime = 0; }
      else { try { animation.finish(); } catch {} }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(350);
}
async function capture(page, name) {
  const path = `${output}/${name}.png`;
  await page.screenshot({ path, fullPage: true, animations: 'disabled' });
  if (!baseline) return;
  const actual = PNG.sync.read(await readFile(path));
  const expected = PNG.sync.read(await readFile(`${baseline}/${name}.png`));
  if (actual.width !== expected.width || actual.height !== expected.height) {
    report.push({ name, dimensions: { actual: [actual.width, actual.height], expected: [expected.width, expected.height] }, pass: false }); return;
  }
  const diff = new PNG({ width: actual.width, height: actual.height });
  const changed = pixelmatch(expected.data, actual.data, diff.data, actual.width, actual.height, { threshold: 0.1 });
  const ratio = changed / (actual.width * actual.height);
  if (changed) await writeFile(`${output}/${name}-diff.png`, PNG.sync.write(diff));
  report.push({ name, changed, ratio, pass: ratio < 0.001 });
}
await Promise.all(Object.entries(viewports).map(async ([name, viewport]) => {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const errors = [], warnings = [], requests = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); if (m.type() === 'warning') warnings.push(m.text()); });
  page.on('requestfailed', r => requests.push({ url: r.url(), reason: r.failure()?.errorText }));
  page.on('response', r => { if (r.status() >= 400) requests.push({ url: r.url(), status: r.status() }); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await settle(page, true);
  await capture(page, `${name}-home`);
  await page.locator('.project-card').first().click();
  await page.waitForTimeout(700);
  await capture(page, `${name}-project`);
  await page.keyboard.press('Escape');
  if (viewport.width <= 768) {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.locator('.hamburger').click();
    await page.waitForTimeout(500);
    await capture(page, `${name}-menu`);
  }
  for (const route of ['privacy', 'terms']) {
    await page.goto(`${url}${route}/`, { waitUntil: 'networkidle' });
    await settle(page, false);
    await capture(page, `${name}-${route}`);
  }
  report.push({ viewport: name, errors, warnings, requests });
  await page.close();
}));
await browser.close();
await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (baseline && report.some(item => item.pass === false)) process.exitCode = 1;
