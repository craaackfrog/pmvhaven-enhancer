// Smoke test on an empty mock page: the script starts, and the palette, modes, settings and toast work. Run: npm test
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'pmvhaven-enhancer.user.js'), 'utf8');
let failed = 0; const ok = (pass, name) => { if (!pass) failed++; console.log((pass ? 'PASS ' : 'FAIL ') + name); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } }), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/*', (r) => (r.request().resourceType() === 'document' ? r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>PMVHaven</title><main></main>' }) : r.abort()));
  await page.addInitScript((src) => {
    const S = {};
    Object.assign(window, {
      GM_getValue: (k, d) => (k in S ? S[k] : d), GM_setValue: (k, v) => { S[k] = v; }, GM_registerMenuCommand() {}, GM_addValueChangeListener() {}, GM_xmlhttpRequest() {},
      GM_addStyle: (css) => { const s = document.createElement('style'); s.textContent = css; document.documentElement.appendChild(s); },
    });
    const start = () => { if (!document.documentElement) return false; new Function(src)(); return true; };
    if (!start()) new MutationObserver((_, o) => { if (start()) o.disconnect(); }).observe(document, { childList: true });
  }, SRC);
  await page.goto('https://pmvhaven.com/');
  await page.waitForTimeout(300);

  await page.keyboard.press('Shift+Space');
  await page.waitForTimeout(500);
  ok(await page.locator('#pmv-float-search-backdrop.open').count() === 1, 'Shift+Space opens the palette');
  ok(await page.locator('.pmv-pal-row').count() > 0, 'the palette lists rows');
  await page.keyboard.type('>settings');
  await page.waitForTimeout(300);
  ok(await page.locator('#pmv-pal-chip').textContent() === 'Commands', '">" picks Commands');
  const toggle = page.locator('.pmv-pal-row .pmv-pal-tog').first();
  await toggle.click();
  await page.waitForTimeout(400);
  ok(await toggle.getAttribute('aria-checked') === 'true', 'a switch turns on');
  ok(await page.locator('#pmv-toast.show').count() === 1, 'a toast confirms it');
  await page.locator('#pmv-search-input').focus(); // a click on a switch takes the focus out of the field
  for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  ok(await page.locator('#pmv-float-search-backdrop.open').count() === 0, 'Escape closes the palette');
  ok(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
