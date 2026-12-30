// The site's top bar on a mock page: size, hiding, the top edge, and the names of its buttons. Run: npm test
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'pmvhaven-enhancer.user.js'), 'utf8');
let failed = 0; const ok = (pass, name) => { if (!pass) failed++; console.log((pass ? 'PASS ' : 'FAIL ') + name); };
const PAGE = `<!doctype html><title>PMVHaven</title><style>@layer theme { :root { --color-orange-500: orange } } .old { color: #f97316; background: rgba(249, 115, 22, .5) } .status-late { color: #f97316 } .new { color: var(--color-orange-500) } * { margin: 0; box-sizing: border-box } .h-16 { height: 64px } .header-glass { position: fixed; top: 0; left: 0; right: 0; z-index: 50 } .sidebar-container { position: fixed; top: 64px }</style>
<header class="header-glass"><div class="h-16"><div class="desktop-layout"><div></div><div><h1>Dashboard</h1></div><div class="z-10"><button class="search-trigger p-2">s</button><button class="p-2">g</button><div class="notification-container"><button class="notification-button p-2">n</button></div><div class="user-menu-container">me</div></div></div></div></header>
<div class="h-16"></div><aside class="sidebar-container"><div class="mobile-profile"><a href="/profile">me</a><button>Sign Out</button></div><nav><a href="/">Explore</a><div id="watch-videos-group"><a href="/browse"><span>Browse</span><i>Beta</i></a></div><a href="/events">Events</a></nav><a href="https://discord.gg/x">Discord</a><a href="/support">Support the Site</a><a href="/terms">Terms</a></aside><main class="main-content"><b class="old">a</b><b class="status-late">b</b><b class="new">c</b> <i class="h-16" id="avatar" style="display:block">a</i></main>`;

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
  const at = async () => { await page.waitForTimeout(500); return page.evaluate(() => { const top = (s) => Math.round(document.querySelector(s).getBoundingClientRect().top); return `${top('header')} ${top('main')}`; }); };

  ok(await at() === '0 60', 'the bar is 60px high and the page starts below it');
  const labels = await page.evaluate(() => [...document.querySelectorAll('header button')].map((b) => b.getAttribute('aria-label')).join());
  ok(labels === 'Search,Settings,Notifications,Favorites,Menu', 'its buttons have names: ' + labels);

  const css = (sel, prop) => page.evaluate(([a, b]) => getComputedStyle(document.querySelector(a))[b], [sel, prop]);
  await page.evaluate(() => document.documentElement.style.setProperty('--ds-accent', '#00ff00'));
  ok(await css('.old', 'color') === 'rgb(0, 255, 0)' && await css('.new', 'color') === 'rgb(0, 255, 0)', "the site's orange follows the accent color");
  ok(/0 1 0 \/ 0\.5/.test(await css('.old', 'backgroundColor')), 'also when it is see-through: ' + await css('.old', 'backgroundColor'));
  ok(await css('.status-late', 'color') === 'rgb(249, 115, 22)', 'orange that shows a state stays');
  ok(await css('.pmv-logo b', 'color') === 'rgb(0, 255, 0)' && await css('.pmv-logo', 'color') === 'rgb(255, 255, 255)', 'PMV is in the accent color, Haven in white');
  ok(await css('aside', 'display') === 'none' && await css('h1', 'visibility') === 'hidden', 'the sidebar and the placeholder page name are gone');
  const menu = () => page.evaluate(() => { const m = document.getElementById('pmv-menu'); return m.hidden ? 'closed' : [...m.children].map((n) => n.textContent).join(); });
  await page.click('#pmv-burger');
  ok(await menu() === 'Explore,Browse,Community,Events,You,Profile,Favorites,Sign out,About,Terms', 'the menu has the links of the sidebar, without Discord and Support: ' + await menu());
  await page.keyboard.press('Escape');
  ok(await menu() === 'closed', 'Escape closes it');
  await page.keyboard.press('s');
  ok(await menu() !== 'closed', 'S opens it');
  await page.mouse.click(900, 700);
  ok(await menu() === 'closed', 'a click outside closes it');
  await page.evaluate(() => document.querySelector('aside a[href="/browse"]').addEventListener('click', (e) => { e.preventDefault(); window.went = true; }));
  await page.click('#pmv-burger');
  await page.click('#pmv-menu a[href="/browse"]');
  ok(await page.evaluate(() => window.went) && await menu() === 'closed', "a row clicks the site's own link");
  await page.click('#pmv-header-favorites');
  await page.waitForTimeout(400);
  ok(await page.locator('#pmv-float-search-backdrop.open').count() === 1, 'the heart opens Favorites');
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  await page.evaluate(() => document.activeElement.blur());
  await page.mouse.move(700, 500);
  await page.keyboard.press('h');
  ok((await at()).startsWith('-60 '), 'H hides it');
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
