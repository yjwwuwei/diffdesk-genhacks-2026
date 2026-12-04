const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { join } = require('node:path');
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const p = await b.newPage({ viewport: { width: 390, height: 840 }, offline: true });
    const external = [], errors = [];
    p.on('request', r => { if (/^https?:/.test(r.url())) external.push(r.url()); });
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(pathToFileURL(join(__dirname, 'index.html')).href);
    await p.getByRole('button', { name: 'Load sample' }).click();
    const status = p.getByRole('status');
    assert.match(await status.innerText(), /1 added · 1 removed · 1 changed · 1 unchanged/);
    assert.equal(await p.locator('tbody tr').count(), 3);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await p.getByLabel('02 / After').fill('id,v\n01,a\n01,b');
    await p.getByRole('button', { name: 'Compare' }).click();
    assert.match(await status.innerText(), /Duplicate key/);
    assert.equal(await p.locator('table').isVisible(), false);
    await p.getByRole('button', { name: 'Clear' }).click();
    assert.equal(await p.getByLabel('01 / Before').inputValue(), '');
    assert.equal(await p.getByLabel('02 / After').inputValue(), '');
    assert.deepEqual(external, []);
    assert.deepEqual(errors, []);
    console.log('Offline Chromium, 390px: sample, layout, duplicate-key rejection, clear, no HTTP requests or JS errors.');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
