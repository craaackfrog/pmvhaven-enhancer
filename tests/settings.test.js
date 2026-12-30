// Settings in the palette, on an empty mock page: rows, controls, search, pages and previews. Run: npm test
// SHOTS=<folder> also saves pictures.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'pmvhaven-enhancer.user.js'), 'utf8');
let failed = 0; const ok = (pass, name) => { if (!pass) failed++; console.log((pass ? 'PASS ' : 'FAIL ') + name); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: process.env.SHOTS ? 2 : 1 }), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/*', (r) => (r.request().resourceType() === 'document' ? r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>PMVHaven</title><body style="background:#0f0f0f"><main></main>' }) : r.abort()));
  await page.addInitScript((src) => {
    window.S = { hideLeftSidebar: true };
    Object.assign(window, {
      GM_getValue: (k, d) => (k in S ? S[k] : d), GM_setValue: (k, v) => { S[k] = v; }, GM_registerMenuCommand() {}, GM_addValueChangeListener() {}, GM_xmlhttpRequest() {},
      GM_addStyle: (css) => { const s = document.createElement('style'); s.textContent = css; document.documentElement.appendChild(s); },
    });
    document.addEventListener('DOMContentLoaded', () => new Function(src)());
  }, SRC);
  await page.goto('https://pmvhaven.com/video/test_1');
  await page.waitForTimeout(300);

  const wait = (ms = 80) => page.waitForTimeout(ms);
  const shot = async (name) => { if (process.env.SHOTS) { await wait(450); await page.screenshot({ path: path.join(process.env.SHOTS, name + '.png') }); } };
  const press = async (...keys) => { for (const k of keys) await page.keyboard.press(k); await wait(); };
  const stored = (k) => page.evaluate((key) => S[key], k);
  const row = (name) => page.locator('.pmv-pal-row').filter({ has: page.getByText(name, { exact: true }) }).first();
  const titles = () => page.$$eval('.pmv-pal-row .pmv-pal-t', (all) => all.map((n) => n.textContent));
  const pane = () => page.locator('#pmv-pal-detail .pmv-pal-title').first().textContent();
  const chip = () => page.locator('#pmv-pal-chip').textContent();
  const type = async (text) => { await page.fill('#pmv-search-input', text); await wait(); };

  await press('Shift+Space');
  await wait(400);
  await page.keyboard.type('>');
  await wait();
  const all = await titles();
  ok(all[0] === 'Settings' && new Set(all).size === all.length && !all.includes('Trending'), `">" lists every command and setting once, without the links (${all.length} rows)`);
  await shot('commands');
  await press('Enter');
  ok(await chip() === 'Settings' && await pane() === 'Accent color', 'Settings opens as one page, on its first setting');
  const listed = await titles();
  ok(listed[0] === 'Back' && listed.at(-1) === 'PMVHaven Enhancer' && listed.slice(1).every((t) => all.includes(t)), 'the page ends with Info, and ">" has all of it');
  const cut = await page.$$eval('.pmv-pal-t, .pmv-pal-s', (texts) => texts.filter((n) => n.scrollWidth > n.clientWidth).map((n) => n.textContent));
  ok(!cut.length, 'no text is cut off ' + cut);

  await page.evaluate(() => { document.querySelector('main').innerHTML = '<img id="t-img"><video id="t-vid"></video>'; });
  const blurs = () => page.evaluate(() => ['t-img', 't-vid'].map((id) => getComputedStyle(document.getElementById(id)).filter).join());
  const debug = row('Debug blur').locator('[role=switch]');
  await debug.click();
  await wait();
  ok(await blurs() === 'blur(16px),blur(48px)' && await stored('debugBlur') === true, 'Debug blur covers images and videos: ' + await blurs());
  await shot('debug-blur');
  await debug.click();
  await wait();
  ok(await blurs() === 'none,none', 'and turns off again');
  const over = await page.$$eval('.ds-row-end', (ends) => ends.filter((n) => n.getBoundingClientRect().right > n.closest('.pmv-pal-list').getBoundingClientRect().right - 8 || n.offsetHeight > 56).length);
  ok(!over, 'every control fits in its row');
  await shot('settings');

  // Colors
  await page.locator('.ds-swatch[aria-label="Pink"]').click();
  await wait();
  ok(await stored('accentColor') === '#ff24af' && await page.locator('.ds-swatch[aria-label="Pink"]').getAttribute('aria-pressed') === 'true', 'a swatch sets the accent color');
  await press('ArrowRight');
  ok(await stored('accentColor') === '#22d3ee', 'the right arrow picks the next one');
  await page.locator('input[type=color]').evaluate((n) => { n.value = '#12ab34'; n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new Event('change', { bubbles: true })); });
  await wait();
  ok(await stored('accentColor') === '#12ab34', 'the color picker sets any color');
  await row('Save color as preset').click();
  await wait();
  ok((await stored('accentPresets')).includes('#12ab34') && await page.locator('.ds-swatch[aria-pressed="true"]').count() === 1, 'one click saves it as a preset');
  await page.evaluate(() => { S.accentPresets = Array.from({ length: 12 }, (_, i) => '#12ab' + (10 + i)); });
  await row('Reset accent color').click();
  await row('Sound effects').locator('.ds-switch').click();
  await wait();
  ok(await page.$eval('.pmv-pal-swatches', (n) => n.offsetHeight <= 56 && n.children.length === 12), 'twelve presets fit in the row');
  await row('Sound effects').locator('.ds-switch').click();

  // Slider: a real drag, then keys
  await type('>tempo');
  const slider = row('Tempo').locator('.ds-range');
  const box = await slider.boundingBox();
  await page.mouse.move(box.x + 30, box.y + 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 80, box.y + 20, { steps: 4 });
  const middle = await stored('metroBpm');
  await page.mouse.move(box.x + box.width + 5, box.y + 30, { steps: 4 });
  await page.mouse.up();
  await wait();
  ok(middle > 100 && middle < 200 && await stored('metroBpm') === 200 && await row('Tempo').locator('.ds-range-value').textContent() === '200 BPM', `a slider is dragged in its row: ${middle}, 200`);
  await type('');
  await row('Tempo').click();
  await press('ArrowLeft', 'ArrowLeft');
  ok(await stored('metroBpm') === 198 && await pane() === 'Tempo', 'the arrows change it from ">" and the row stays selected');
  await row('Tempo').click();
  await press('Enter');
  ok(await stored('metroBpm') === 198, 'a click on the row and Enter leave the value alone');
  await row('Hide header').click();
  await wait();
  ok(await stored('hideHeader') === true && await page.locator('#pmv-pal-detail .pmv-pv').count() === 1 && await page.locator('.pmv-pv .head').count() === 0, 'a click on a row flips its switch, and the preview follows');

  // Segment
  await type('>woodblock');
  await row('Click sound').getByText('Hi-hat').click();
  await wait(700);
  const [mark, button] = await page.evaluate(() => ['.ds-row-end .ds-seg > i', '.ds-row-end .ds-seg [aria-pressed="true"]'].map((s) => document.querySelector(s).getBoundingClientRect().x));
  ok(await stored('metroSound') === 'hat' && Math.abs(mark - button) < 2, 'a segment is picked in its row, and the highlight is on it');

  // The pointer selects, and the pane follows
  await type('>glow');
  await wait(300);
  const a = await row('Glow spread').boundingBox(), b = await row('Glow blur').boundingBox();
  await page.mouse.move(a.x + 60, a.y + 20);
  await page.mouse.move(b.x + 60, b.y + 20, { steps: 3 });
  await wait();
  ok(await pane() === 'Glow blur', 'hovering a row shows it in the pane');

  // API key
  await type('>api key');
  const key = row('ThePornDB API key').locator('input');
  await key.click();
  await page.keyboard.type(' secret-1 ');
  await press('Enter');
  ok(await stored('tpdbToken') === 'secret-1' && !(await page.locator('#pmv-toast').textContent()).includes('secret-1'), 'an API key saves with Enter, and the toast does not show it');
  ok(await key.getAttribute('type') === 'password' && await page.evaluate(() => document.activeElement.id) === 'pmv-search-input', 'it stays hidden, and the search field gets the focus back');
  await key.click();
  await page.keyboard.type('x');
  await press('Escape');
  ok(await stored('tpdbToken') === 'secret-1' && await key.inputValue() === 'secret-1', 'Escape drops the change');

  // Fonts, and one step back at a time
  await type('');
  await press('Enter');
  await row('Site font').click();
  await wait();
  ok(await chip() === 'Site font' && await pane() === 'System UI', 'the font row opens its page, on the font in use');
  await row('Georgia').click();
  await wait();
  ok(await stored('fontFamily') === 'Georgia' && await page.locator('.ds-preview.font b').evaluate((n) => getComputedStyle(n).fontFamily.includes('Georgia')), 'one click sets a font, and the sample uses it');
  await shot('font');
  await press('Escape');
  ok(await chip() === 'Settings' && await pane() === 'Site font', 'Escape goes back to the font row');
  await type('glow');
  await press('Escape');
  ok(await chip() === 'Settings' && await page.inputValue('#pmv-search-input') === '', 'Escape clears the text first');
  await press('Escape');
  ok(await chip() === 'Commands', 'then leaves the page');
  await press('Escape', 'Escape');
  await wait(350);
  ok(await page.locator('#pmv-float-search-backdrop.open').count() === 0, 'then closes the palette');

  // Search: every setting by its name, from ">" and from a plain search
  await press('Shift+Space');
  await wait(300);
  const lost = [];
  for (const name of all) {
    await page.fill('#pmv-search-input', name);
    if (!(await titles()).includes(name)) lost.push(name);
  }
  ok(!lost.length, 'a plain search finds every one by name ' + lost);
  await type('heartbeat');
  ok((await titles()).includes('Heartbeat sound') && await page.locator('.pmv-pal-row.sel', { hasText: 'Heartbeat' }).count() === 0, 'a plain search does not select a setting on its own');
  await press('Enter');
  ok(await stored('favSound') === undefined, 'so Enter cannot flip it');
  await press('ArrowDown');
  await press('Enter');
  ok(await stored('favSound') === false, 'the down arrow and Enter do');
  await type('settings');
  await row('Settings').click();
  await wait();
  ok(await chip() === 'Settings', 'the Settings page opens from a plain search');
  await type('trending');
  ok((await titles()).includes('Trending'), 'the links are found by name');

  await type('version');
  ok((await page.locator('#pmv-pal-detail').textContent()).includes('Version ') && await page.locator('.ds-info-keys .ds-kbd').count() > 15, 'Info shows the version and the shortcuts');
  await shot('info');
  for (const [text, name] of [['auto-hide action', 'goon'], ['glow spread', 'glow'], ['palette backdrop', 'blur'], ['grid columns', 'grid'], ['nationality', 'xray-card'], ['pill height', 'xray-pill'], ['hide left', 'page'], ['x-ray stats', 'stats'], ['page health', 'health']]) {
    await type(text);
    const d = await page.locator('#pmv-pal-detail').evaluate((n) => [n.children.length, n.querySelector('.ds-preview') ? n.querySelector('.ds-preview').offsetHeight : -1]);
    ok(d[0] > 2 && d[1] !== 0, 'the pane shows ' + name);
    await shot('pane-' + name);
  }
  ok(!errors.length, 'no page errors ' + errors.join(' | '));
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
