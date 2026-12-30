// The site's top bar on a mock page: size, hiding, the top edge, and the names of its buttons. Run: npm test
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'pmvhaven-enhancer.user.js'), 'utf8');
let failed = 0; const ok = (pass, name) => { if (!pass) failed++; console.log((pass ? 'PASS ' : 'FAIL ') + name); };
const PAGE = `<!doctype html><title>PMVHaven</title><style>* { margin: 0; box-sizing: border-box } .h-16 { height: 64px } .header-glass { position: fixed; top: 0; left: 0; right: 0; z-index: 50 } .sidebar-container { position: fixed; top: 64px }</style>
<header class="header-glass"><div class="h-16"><div class="desktop-layout"><div></div><div></div><div><button class="search-trigger p-2">s</button><button class="p-2">g</button><div class="notification-container"><button class="notification-button p-2">n</button></div></div></div></div></header>
<div class="h-16"></div><aside class="sidebar-container">menu</aside><main class="main-content">page <i class="h-16" id="avatar" style="display:block">a</i></main>`;

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await page.route('**/*', (r) => (r.request().resourceType() === 'document' ? r.fulfill({ contentType: 'text/html', body: PAGE }) : r.abort()));
  await page.addInitScript(() => {
    const S = {};
    Object.assign(window, {
      GM_getValue: (k, d) => (k in S ? S[k] : d), GM_setValue: (k, v) => { S[k] = v; }, GM_registerMenuCommand() {}, GM_addValueChangeListener() {}, GM_xmlhttpRequest() {},
      GM_addStyle: (css) => { const s = document.createElement('style'); s.textContent = css; document.documentElement.appendChild(s); },
    });
  });
  await page.goto('https://pmvhaven.com/');
  await page.evaluate((src) => new Function(src)(), SRC);
  await page.mouse.move(700, 500);
  const at = async () => { await page.waitForTimeout(500); return page.evaluate(() => { const top = (s) => Math.round(document.querySelector(s).getBoundingClientRect().top); return `${top('header')} ${top('aside')} ${top('main')}`; }); };

  ok(await at() === '0 60 60', 'the bar is 60px high and the page starts below it');
  const labels = await page.evaluate(() => [...document.querySelectorAll('header button')].map((b) => b.getAttribute('aria-label')).join());
  ok(labels === 'Search,Settings,Notifications', 'its buttons have names: ' + labels);
  await page.keyboard.press('h');
  ok((await at()).startsWith('-60 0 '), 'H hides it and the sidebar moves up');
  ok(await page.evaluate(() => document.getElementById('avatar').offsetHeight) === 64, 'other parts of the page with the same class stay');
  await page.mouse.move(700, 3);
  ok((await at()).startsWith('0 '), 'the top edge brings it back');
  await page.mouse.move(700, 40);
  ok((await at()).startsWith('0 '), 'it stays while the pointer is on it');
  await page.mouse.move(700, 500);
  ok((await at()).startsWith('-60 '), 'it leaves with the pointer');
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
