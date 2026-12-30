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
    // Records the frequency that each tone starts at
    window.tones = [];
    const set = AudioParam.prototype.setValueAtTime;
    AudioParam.prototype.setValueAtTime = function (v, t) { if (this.maxValue > 10000 && this.maxValue < 1e6) window.tones.push(Math.round(v)); return set.call(this, v, t); };
    Object.assign(window, {
      GM_getValue: (k, d) => (k in S ? S[k] : d), GM_setValue: (k, v) => { S[k] = v; }, GM_registerMenuCommand() {}, GM_addValueChangeListener() {}, GM_xmlhttpRequest() {},
      GM_addStyle: (css) => { const s = document.createElement('style'); s.textContent = css; document.documentElement.appendChild(s); },
    });
    const start = () => { if (!document.documentElement) return false; new Function(src)(); return true; };
    if (!start()) new MutationObserver((_, o) => { if (start()) o.disconnect(); }).observe(document, { childList: true });
  }, SRC);
  await page.goto('https://pmvhaven.com/');
  await page.waitForTimeout(300);

  const tones = () => page.evaluate(() => window.tones.splice(0).join());
  await page.keyboard.press('Shift+Space');
  await page.waitForTimeout(500);
  const opened = await tones();
  ok(opened.endsWith('420'), 'opening the palette plays its sound: ' + opened);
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
  ok(await page.locator('#pmv-pal-foot .ds-kbd').first().evaluate((n) => { const c = getComputedStyle(n); return c.height === '20px' && c.borderRadius === '6px'; }), 'the footer uses the shared key caps');

  ok(await page.evaluate(() => document.activeElement.id === 'pmv-search-input'), 'the search field has the focus after a click on a switch');
  await page.locator('#pmv-pal-detail').click({ position: { x: 5, y: 5 } });
  await page.evaluate(() => document.activeElement.blur());
  for (let i = 0; i < 2; i++) { await page.keyboard.press('Escape'); await page.waitForTimeout(100); }
  await page.waitForTimeout(400);
  ok(await page.locator('#pmv-float-search-backdrop.open').count() === 0, 'Escape closes the palette when the search field has no focus');

  ok((await tones()).endsWith('500'), 'closing it plays the other one');
  await page.keyboard.press('x');
  await page.waitForTimeout(100);
  ok(await tones() === '200', 'an error toast plays the error sound');
  await page.keyboard.press('Shift+Space');
  await page.waitForTimeout(400);
  await page.keyboard.type('>sound effects');
  await page.waitForTimeout(300);
  await tones();
  const sounds = page.locator('.pmv-pal-row', { hasText: 'Sound effects' }).locator('.pmv-pal-tog').first();
  await sounds.click();
  await page.waitForTimeout(200);
  ok(await sounds.getAttribute('aria-checked') === 'false', 'Sound effects turns off');
  for (let i = 0; i < 3; i++) { await page.keyboard.press('Escape'); await page.waitForTimeout(100); }
  await page.keyboard.press('x');
  await page.waitForTimeout(100);
  ok(await page.locator('#pmv-float-search-backdrop.open').count() === 0 && await page.locator('#pmv-toast.pmv-toast-error.show').count() === 1, 'an error shows on the page');
  ok(await tones() === '', 'then nothing plays');
  await page.waitForTimeout(400);

  // Settings: one row per setting, and the pane shows only the selected one
  await page.keyboard.press('Shift+Space');
  await page.waitForTimeout(300);
  await page.keyboard.type('>');
  await page.waitForTimeout(300);
  const row = (name) => page.locator('.pmv-pal-row', { hasText: name }).first(), pane = () => page.locator('#pmv-pal-detail .pmv-pal-title').textContent();
  const open = async (name) => { const r = row(name); await r.click(); if (await r.count() && await page.locator('.pmv-pal-row.sel', { hasText: name }).count()) await r.click(); await page.waitForTimeout(200); };
  await open('Metronome & session');
  ok(await page.locator('#pmv-pal-chip').textContent() === 'Metronome & session', 'the chip names the open section');
  ok(await pane() === 'Back', 'the section opens on Back');
  await row('Tempo').click();
  await page.waitForTimeout(150);
  ok(await pane() === 'Tempo' && await page.locator('#pmv-pal-detail input[type=range]').count() === 1, 'a setting shows its own slider and no other');
  const value = () => row('Tempo').locator('.pmv-pal-state').textContent(), before = await value();
  await page.keyboard.press('ArrowRight');
  const slider = await page.locator('#pmv-pal-detail input[type=range]').boundingBox(), stepped = await value();
  await page.mouse.click(slider.x + slider.width * 0.9, slider.y + slider.height / 2);
  await page.waitForTimeout(150);
  ok(before !== stepped && await value() !== stepped, `the keys and the mouse change it, also in the row: ${before}, ${stepped}, ${await value()}`);
  await row('Click sound').click();
  await page.locator('#pmv-pal-detail .pmv-pal-seg button', { hasText: 'Hi-hat' }).click();
  await page.waitForTimeout(200);
  ok(await row('Click sound').locator('.pmv-pal-state').textContent() === 'Hi-hat' && await pane() === 'Click sound', 'a choice in the pane changes the row and stays selected');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  ok(await page.locator('#pmv-pal-chip').textContent() === 'Commands', 'Escape goes back to the commands');
  for (let i = 0; i < 3; i++) { await page.keyboard.press('Escape'); await page.waitForTimeout(100); }
  await page.waitForTimeout(400);

  const tip = () => page.evaluate(() => { const t = document.querySelector('.ds-tip.show'); return t && getComputedStyle(t).visibility === 'visible' ? t.textContent : null; });
  await page.evaluate(() => { document.body.insertAdjacentHTML('beforeend', '<button data-tip="Hello" style="position:fixed;left:300px;top:300px">x</button>'); });
  await page.mouse.move(306, 306);
  await page.waitForTimeout(150);
  ok(await tip() === null, 'no tooltip before the delay');
  await page.waitForTimeout(500);
  ok(await tip() === 'Hello', 'a tooltip shows on hover');
  await page.mouse.move(600, 600);
  await page.waitForTimeout(100);
  ok(await tip() === null, 'the tooltip leaves with the pointer');

  // Player shade: follows the site's controls, not the pointer. The markup and classes are the site's.
  await page.evaluate(() => {
    document.body.insertAdjacentHTML('beforeend', `<style>.controls-hidden { opacity: 0 }</style>
      <div id="t-box" class="pmv-xr-box" style="position:fixed;left:100px;top:100px;width:600px;height:340px">
        <div class="hls-player-wrapper"><div class="controls-bar-wrapper controls-visible"><div></div><div class="bg-gradient-to-t">bar</div></div></div>
      </div>`);
  });
  const shade = async (cls, wrap = 'hls-player-wrapper') => {
    await page.evaluate(([c, w]) => { const b = document.querySelector('#t-box .controls-bar-wrapper'); b.className = 'controls-bar-wrapper ' + c; b.parentElement.className = w; }, [cls, wrap]);
    await page.waitForTimeout(450);
    return page.evaluate(() => [getComputedStyle(document.getElementById('t-box'), '::after').opacity, getComputedStyle(document.querySelector('#t-box .bg-gradient-to-t')).borderRadius].join(' / '));
  };
  await page.mouse.move(400, 250);
  ok(await shade('controls-visible') === '1 / 0px 0px 8px 8px', 'the shade shows with the controls, and the bar has the corners of the video');
  ok((await shade('controls-hidden')).startsWith('0 '), 'the shade leaves with the controls while the pointer stays on the video');
  ok((await shade('controls-visible', 'hls-player-wrapper hls-player-fullscreen')).endsWith('/ 0px'), 'the bar has square corners in fullscreen');
  await page.evaluate(() => document.getElementById('t-box').remove());

  // Undo: a removed favorite comes back whole
  const favorite = { name: 'Test Person', slug: null, birthday: null, image: null, images: [], note: 'my note', added: 5 };
  const stored = () => page.evaluate(() => JSON.stringify(GM_getValue('xrayFavorites', {})['test person'] || null));
  await page.evaluate((f) => GM_setValue('xrayFavorites', { 'test person': f }), favorite);
  await page.keyboard.press('Shift+Space');
  await page.waitForTimeout(300);
  await page.keyboard.type('@test');
  await page.waitForTimeout(500);
  await page.locator('.pmv-pal-row', { hasText: 'Test Person' }).first().click();
  await page.locator('.pmv-pal-mdl-heart').first().click();
  await page.waitForTimeout(300);
  ok(await stored() === 'null', 'the heart removes a favorite');
  await page.waitForTimeout(3500);
  await page.locator('#pmv-toast.show .pmv-toast-undo').click();
  await page.waitForTimeout(300);
  ok(await stored() === JSON.stringify(favorite), 'Undo brings it back with its note, also after 3 seconds');
  ok(await page.locator('.pmv-pal-mdl-heart.on').count() === 1 && await page.locator('.pmv-toast-undo').count() === 0, 'the heart is on again, and the next toast has no Undo');
  ok(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
