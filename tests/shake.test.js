// Shake-to-preview on a mock page with cards shaped like the site's. Run: npm test
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'pmvhaven-enhancer.user.js'), 'utf8');
const media = (name) => fs.readFileSync(path.join(__dirname, 'fixtures', name));
const FILES = { 'full.mp4': media('full.mp4'), 'clip.mp4': media('clip.mp4') };
let failed = 0; const ok = (pass, name) => { if (!pass) failed++; console.log((pass ? 'PASS ' : 'FAIL ') + name); };

const ID = 'a'.repeat(24), ID2 = 'b'.repeat(24), HOST = 'https://media.test/';
const video = (id) => ({ _id: id, title: 'Test video', durationSeconds: 60, videoUrl: HOST + 'full.mp4', previewUrl: HOST + 'clip.mp4', timelineThumbnails: [{ url: HOST + 'still.png', captureTime: 30 }] });
const card = (id, left) => `<a class="group" href="/video/test_${id}?from=home" style="position:absolute;left:${left}px;top:120px;width:316px;height:300px;background:#222"><img alt="" style="display:block;width:316px;height:178px"><h3>Title</h3></a>`;
// Like the site: a click on a card changes the route, then the player appears and goes to the last watched position.
const PAGE = `<!doctype html><title>PMVHaven</title><body style="background:#111;height:3000px"><main>${card(ID, 300)}${card(ID2, 900)}</main>
  <video id="other" src="${HOST}full.mp4" muted loop style="position:absolute;left:0;top:600px;width:160px"></video>
  <script>document.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return; e.preventDefault();
    history.pushState({}, '', a.href);
    setTimeout(() => {
      document.querySelector('main').innerHTML = '<div class="video-player-container" style="position:absolute;left:100px;top:100px;width:800px;height:450px"><video style="width:100%;height:100%" src="${HOST}full.mp4"></video></div>';
      const v = document.querySelector('.video-player-container video');
      v.addEventListener('loadedmetadata', () => setTimeout(() => { v.currentTime = 5; }, 150));
    }, 300);
  });</script>`;

async function open(browser, { fullDelay = 0, settings = {} } = {}) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  page.errors = []; page.calls = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  await page.route('**/*', async (r) => {
    const url = new URL(r.request().url());
    if (r.request().resourceType() === 'document') return r.fulfill({ contentType: 'text/html', body: PAGE });
    if (url.pathname.startsWith('/api/')) {
      page.calls.push(r.request().method() + ' ' + url.pathname);
      const m = /^\/api\/videos\/([ab]{24})$/.exec(url.pathname);
      return r.fulfill({ json: m ? { data: video(m[1]) } : {} });
    }
    const file = FILES[url.pathname.slice(1)];
    if (!file) return r.abort();
    if (url.pathname === '/full.mp4' && fullDelay) await new Promise((res) => setTimeout(res, fullDelay));
    const m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || 'bytes=0-');
    const from = +m[1], to = m[2] ? +m[2] : file.length - 1;
    return r.fulfill({ status: 206, headers: { 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-range': `bytes ${from}-${to}/${file.length}` }, body: file.subarray(from, to + 1) }).catch(() => {});
  });
  await page.addInitScript(({ src, settings }) => {
    const S = settings;
    Object.assign(window, {
      GM_getValue: (k, d) => (k in S ? S[k] : d), GM_setValue: (k, v) => { S[k] = v; }, GM_registerMenuCommand() {}, GM_addValueChangeListener() {}, GM_xmlhttpRequest() {},
      GM_addStyle: (css) => { const s = document.createElement('style'); s.textContent = css; document.documentElement.appendChild(s); },
    });
    const start = () => { if (!document.documentElement) return false; new Function(src)(); return true; };
    if (!start()) new MutationObserver((_, o) => { if (start()) o.disconnect(); }).observe(document, { childList: true });
  }, { src: SRC, settings });
  await page.goto('https://pmvhaven.com/');
  await page.mouse.click(1500, 900); // lets the page play sound
  await page.waitForTimeout(200);
  return page;
}

const shake = async (page, x = 458, y = 210) => {
  for (let i = 0; i < 14; i++) { await page.mouse.move(x + (i % 2 ? 15 : -15), y + (i % 3)); await page.waitForTimeout(16); }
};
const state = (page) => page.evaluate(() => {
  const h = document.getElementById('pmv-shake');
  if (!h) return null;
  const q = (s) => h.shadowRoot.querySelector(s), on = q('video.on'), b = q('.mini').getBoundingClientRect();
  return { on: on && on.classList[0], t: on && on.currentTime, playing: !!on && !on.paused, muted: !!on && on.muted, time: q('.time').textContent, box: { x: b.x, y: b.y, w: b.width, h: b.height } };
});
const until = async (page, fn, ms = 5000) => {
  for (const end = Date.now() + ms; Date.now() < end;) { const s = await state(page); if (fn(s)) return s; await page.waitForTimeout(50); }
  return state(page);
};

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  await Promise.all([
    (async () => {
      const page = await open(browser, { fullDelay: 1500 });
      await page.evaluate(() => document.getElementById('other').play());
      await page.mouse.move(300, 210, { steps: 5 });
      await page.mouse.move(610, 210, { steps: 25 });
      ok(await state(page) === null, 'a straight move over a card opens nothing');
      await shake(page);
      let s = await until(page, (x) => x && x.on);
      ok(s && s.on === 'clip' && s.playing && !s.muted, 'a shake plays the short clip first, with sound');
      ok(await page.evaluate(() => document.getElementById('other').paused), 'other videos on the page pause');
      const clipT = s.t; s = await until(page, (x) => x && x.on === 'full');
      ok(s.on === 'full' && s.t > 25 + clipT && s.t < 32, 'the full video takes over at the same second: ' + s.t.toFixed(1));
      ok(Math.abs(s.box.w / s.box.h - 16 / 9) < 0.05 && s.box.w > 316, 'the window is larger than the card, in the shape of the video');
      await page.waitForTimeout(300);
      const { box } = await state(page);
      await page.mouse.move(box.x + box.w * 0.5, box.y + 100);
      await page.mouse.move(box.x + box.w * 0.8, box.y + 100, { steps: 8 });
      s = await until(page, (x) => x.t > 45);
      ok(s.t > 46 && s.t < 50, 'moving the pointer sideways goes through the video: ' + s.t.toFixed(1));
      await page.keyboard.press('ArrowLeft');
      s = await until(page, (x) => x.t < 45);
      ok(s.t > 40 && s.t < 46, 'the left arrow goes back 5 s: ' + s.t.toFixed(1));
      await page.keyboard.press('Space');
      ok(!(await state(page)).playing, 'Space pauses');
      await page.keyboard.press('w');
      await page.waitForTimeout(200);
      ok(page.calls.includes('POST /api/user/watch-later/' + ID), 'W adds the video to Watch Later');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(450);
      ok(await state(page) === null, 'Escape closes it');
      ok(!await page.evaluate(() => document.getElementById('other').paused), 'and the other video plays again');
      await shake(page, 1058);
      await until(page, (x) => x && x.on);
      await page.mouse.click(1500, 900);
      await page.waitForTimeout(450);
      ok(await state(page) === null, 'a click outside closes it');
      ok(!page.errors.length, 'no page errors ' + page.errors.join(' | '));
    })(),
    (async () => {
      const page = await open(browser);
      await shake(page);
      const s = await until(page, (x) => x && x.on === 'full');
      await page.waitForTimeout(300);
      await page.mouse.down();
      await page.waitForTimeout(200);
      ok(!page.url().includes('/video/'), 'a short press opens nothing');
      const { t } = await state(page), t0 = Date.now();
      await page.waitForTimeout(450);
      await page.mouse.up();
      ok(s.on === 'full' && page.url().includes('/video/test_' + ID), 'holding the button opens the page of the video');
      await until(page, (x) => x === null, 9000);
      const v = await page.evaluate(() => { const p = document.querySelector('.video-player-container video'); return { t: p.currentTime, paused: p.paused }; });
      const due = t + (Date.now() - t0) / 1000;
      ok(await state(page) === null && !v.paused && Math.abs(v.t - due) < 2.5, `the page plays from the same second: ${v.t.toFixed(1)}, expected about ${due.toFixed(1)}`);
      ok(!page.errors.length, 'no page errors ' + page.errors.join(' | '));
    })(),
    (async () => {
      const page = await open(browser, { settings: { shakePreview: false } });
      await shake(page);
      await page.waitForTimeout(500);
      ok(await state(page) === null, 'the switch turns it off');
    })(),
  ]);
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
