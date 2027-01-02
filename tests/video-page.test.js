// The video page on a mock with the site's structure: what shows, what each button clicks, the details card, the lists, the phone. Run: npm test
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'pmvhaven-enhancer.user.js'), 'utf8');
let failed = 0; const ok = (pass, name) => { if (!pass) failed++; console.log((pass ? 'PASS ' : 'FAIL ') + name); };
const card = (i) => `<a href="/video/clip-${i}_id${i}" class="flex gap-2 p-2 group"><div class="w-40 relative"><img alt=""><div class="absolute bottom-1 right-1 bg-black/80">1:0${i}</div></div><div class="flex-1"><h4>Clip ${i}</h4><div>someone</div><div><span>1 view</span></div></div></a>`;
const more = (href, i) => `<a href="${href}${i}" class="group"><div class="relative"><img alt=""></div><div class="p-2"><h4>More ${i}</h4></div></a>`;
const row = (label, value) => `<div><span>${label}:</span><span>${value}</span></div>`;
const PAGE = `<!doctype html><meta name="viewport" content="width=device-width"><title>PMVHaven</title><style>* { margin: 0; box-sizing: border-box } .hidden { display: none } .controls-bar-wrapper { position: absolute; left: 0; right: 0; bottom: 0 } .relative { position: relative } .flex { display: flex } .overflow-x-hidden { overflow-x: hidden } video { display: block; width: 100%; aspect-ratio: 16 / 9 } .flex-1 { flex: 1 } .h-1 { height: 4px }</style>
<header class="header-glass"><div class="h-16"></div></header><div class="ads-container">ad</div>
<main class="main-content overflow-x-hidden"><div class="p-4"><div class="mx-auto"><div class="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6" id="g">
<div class="space-y-4 min-w-0">
  <div id="native-title"><div><h1>A title</h1></div><div><button aria-label="Toggle theater mode">t</button><a href="/videos/1/edit" title="Edit Video">e</a></div></div>
  <div class="w-full bg-black rounded-lg overflow-hidden relative"><div class="w-full video-player-container"><div class="hls-player-wrapper"><div class="hls-player-content relative"><video></video>
    <div class="controls-bar-wrapper controls-visible"><div class="px-4"><div class="relative cursor-pointer py-3"><div class="h-1"><div></div></div></div></div><div class="bg-gradient-to-t"><div class="flex items-center">
      <button title="Play/Pause (Space)"><svg></svg></button><button title="Skip back 15 seconds (J)">b</button><div><button aria-label="Toggle mute">m</button><div class="volume-wrapper"><input class="volume-slider" type="range"></div></div><div><span>0:00</span></div><div class="flex-1"></div><button id="full">f</button></div></div></div>
  </div></div></div></div>
  <a class="video-player-banner ad-link">ad</a>
  <div class="space-y-4"><div class="pb-4 border-b"><div><div><div class="whitespace-nowrap"><span>1.2K views</span></div><div class="whitespace-nowrap"><span>2026-11-15</span></div><div class="whitespace-nowrap"><span>1:40</span></div></div></div>
    <div class="flex items-center gap-2" id="bar">${['Unlike (45)', 'Dislike (5)', 'Remove from favorites', 'Save to watch later', 'Add to playlist', 'Repost to your profile', 'Download Options', 'Report Video'].map((t) => `<button title="${t}"><svg></svg></button>`).join('')}</div></div>
    <div class="pb-4 border-b"><a href="/users/1">S</a><div><a href="/users/1"><h3>someone <span>Uploader</span></h3></a><span>2 subscribers</span></div><button id="sub"><span>Subscribe</span></button></div></div>
  <div><button class="timeline-thumbnail-item"><img src="https://pmvhaven.com/a.png" alt="Thumbnail at 0:10"></button><button class="timeline-thumbnail-item"><img src="https://pmvhaven.com/b.png" alt="Thumbnail at 1:20"></button></div>
  <div class="space-y-4"><div><h3>Description</h3><p>${'Words and more words. '.repeat(30)}</p></div>
    <div class="rounded-xl p-4"><div><a href="/search?tags=One">#One</a></div><div><a href="/model/first">First</a></div><div><button title="Suggest and vote on tags">Vote on Tags</button></div></div>
    <div><h3>Video Details</h3><div>${row('Resolution', '1920x1080') + row('File Size', '10 MB') + row('Type', 'video/mp4') + row('Phash', 'abc')}</div></div>
    <div class="p-4" id="fun"><div><h3><span>Interactive Features</span><span>(2)</span></h3></div><input id="script-note"></div>
    <div class="flex flex-col gap-4"><div class="p-4"><div><h3>Playlists with this video</h3></div><div class="grid">${more('/playlists/', 1)}</div></div><div class="p-4"><div><h3>More from someone</h3></div><div class="grid">${more('/video/', 1) + more('/video/', 2)}</div></div>
      <div class="p-4" id="comments"><div><h3>Comments</h3></div></div></div></div>
</div><div class="space-y-3 hidden"><div><h3>Recommended</h3><div class="space-y-3">${card(1)}<a class="ad-link" href="/video/ad">ad</a>${card(2)}</div></div></div></div></div></div></main>`;

async function open(browser, options, stored = {}) {
  const page = await browser.newPage(options), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/*', (r) => (r.request().resourceType() === 'document' ? r.fulfill({ contentType: 'text/html', body: PAGE }) : r.abort()));
  await page.addInitScript((S) => {
    Object.assign(window, {
      GM_getValue: (k, d) => (k in S ? S[k] : d), GM_setValue: (k, v) => { S[k] = v; }, GM_registerMenuCommand() {}, GM_addValueChangeListener() {}, GM_xmlhttpRequest() {},
      GM_addStyle: (css) => { const s = document.createElement('style'); s.textContent = css; document.documentElement.appendChild(s); },
    });
    Object.defineProperty(HTMLMediaElement.prototype, 'duration', { get: () => 100 });
    window.clicks = [];
    document.addEventListener('click', (e) => {
      const b = e.target.closest('#bar button, #sub, [title="Suggest and vote on tags"], [title="Edit Video"], .rounded-xl a');
      if (!b) return;
      e.preventDefault();
      window.clicks.push(b.title || b.textContent);
      if (b.id === 'sub') b.firstChild.textContent = b.textContent === 'Subscribe' ? 'Subscribed' : 'Subscribe';
      if (/favorites/.test(b.title)) b.title = /^Remove/.test(b.title) ? 'Add to favorites' : 'Remove from favorites';
    });
  }, stored);
  await page.goto('https://pmvhaven.com/video/a-title_1');
  await page.evaluate((src) => new Function(src)(), SRC);
  await page.waitForTimeout(300);
  return {
    page, errors,
    clicks: () => page.evaluate(() => window.clicks.splice(0).join()),
    shows: (sel) => page.locator(sel).first().isVisible(),
    box: (sel) => page.locator(sel).first().boundingBox().then((b) => b && Object.fromEntries(Object.entries(b).map(([k, v]) => [k, Math.round(v)]))),
    text: (sel) => page.locator(sel).allTextContents().then((t) => t.join()),
    names: (sel) => page.locator(sel).evaluateAll((all) => all.map((n) => n.getAttribute('aria-label')).join()),
  };
}

async function desktop(browser) {
  const { page, errors, clicks, shows, box, text } = await open(browser, { viewport: { width: 1400, height: 900 } });
  const own = (tip) => `.pmv-vp-acts [data-tip="${tip}"]`;
  ok(!await shows('#native-title') && !await shows('#bar') && !await shows('.video-player-banner') && !await shows('.ads-container'), "the site's title, buttons and ads are hidden");
  const stage = await box('#pmv-vp-stage'), wide = await box('video');
  const info = await box('#pmv-vp-info');
  ok(stage.height === 664 && ['x', 'width'].every((k) => Math.abs(wide[k] - info[k]) < 2 && Math.abs(wide[k] - stage[k]) < 2) && wide.height === 664, 'the video, the title and the grid share one width that fits the window: ' + JSON.stringify(wide));
  const light = await box('#pmv-ambient');
  ok(light.x <= 0 && light.x + light.width >= 1385 && light.y < 0 && light.y + light.height > info.y + 100, 'the ambient light covers the page, from the header to below the title: ' + JSON.stringify(light));
  ok(await text('#pmv-vp-info h1') === 'A title' && await text('.pmv-vp-stats') === '1.2K views \u00b7 Nov 15, 2026 \u00b7 90% liked' && await text('.pmv-vp-who strong') === 'someone', 'title, numbers and creator come from the page');

  ok(await page.getAttribute(own('Like'), 'aria-pressed') === 'true' && await page.getAttribute(own('Watch later'), 'aria-pressed') === 'false', 'buttons show their state');
  await page.click(own('Favorite'));
  ok(await clicks() === 'Remove from favorites', "a button clicks the site's own");
  await page.click('#pmv-toast .pmv-toast-undo');
  ok(await clicks() === 'Add to favorites', 'Undo puts a favorite back');
  await page.click('.pmv-vp-who .pmv-vp-btn');
  await page.waitForTimeout(100);
  ok(await clicks() === 'Subscribe' && await text('.pmv-vp-who .pmv-vp-btn') === 'Subscribed', 'Subscribe works and shows it');
  await page.click(own('More'));
  ok(await text('#pmv-vp-menu > *') === 'Repost,Download,Report,Edit Video', 'the menu has the rest: ' + await text('#pmv-vp-menu > *'));
  await page.click('#pmv-vp-menu >> text=Download');
  ok(await clicks() === 'Download Options' && !await shows('#pmv-vp-menu'), 'a row works and closes the menu');

  await page.keyboard.press('i');
  await page.waitForTimeout(700);
  const aside = await box('video'), side = await box('#pmv-vp-card'), still = await box('#pmv-vp-stage');
  ok(Math.abs(aside.x + aside.width + 16 - side.x) < 2 && Math.abs(aside.x + side.x + side.width - 1385) < 3 && side.x + side.width <= 1380 && still.height === stage.height, `I opens the details beside the video: ${aside.x}, ${aside.width}, ${side.x}`);
  ok(await text('.pmv-vp-body dt') === 'Resolution,Size,Type' && await text('.pmv-vp-body dd') === '1920x1080,10 MB,MP4', 'file facts, without Phash');
  await page.click('.pmv-vp-tag.model');
  await page.click('.pmv-vp-body >> text=Vote');
  ok(await clicks() === 'First,Suggest and vote on tags', "a model and Vote go to the site's own");
  const short = await box('.pmv-vp-desc');
  await page.click('.pmv-vp-link >> text=More');
  ok((await box('.pmv-vp-desc')).height > short.height, 'More shows the whole description');
  await page.click('.pmv-vp-body .ghost');
  ok(await shows('#script-note') && await text('.pmv-vp-line span') === '2 scripts', "FunScripts opens the site's own block");
  await page.keyboard.press('Escape');
  ok(!await shows('#script-note') && await shows('#pmv-vp-card'), 'Escape closes the top layer only');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(700);
  ok(!await shows('#pmv-vp-card') && (await box('video')).width === wide.width, 'then the details');

  const play = '[data-pmv="play"]', bar = await box('.controls-bar-wrapper .cursor-pointer');
  ok(await page.evaluate(() => { const c = getComputedStyle(document.querySelector('[data-pmv="play"]')); return [c.width, c.height, c.color, c.backgroundColor].join(); }) === '36px,36px,rgb(255, 255, 255),rgba(0, 0, 0, 0)' && await page.getAttribute(play, 'data-tip') === 'Play', 'the play button is a white outline with a name');
  await page.evaluate(() => { const v = document.querySelector('video'); Object.defineProperty(v, 'paused', { value: false }); v.dispatchEvent(new Event('play')); });
  ok(await page.getAttribute(play, 'data-tip') === 'Pause' && await page.getAttribute(play, 'data-state') === 'playing', 'while it plays it is Pause');
  await page.click('[data-tip="Speed"]');
  await page.waitForTimeout(100);
  ok(await page.evaluate(() => document.querySelector('video').playbackRate) === 1.25 && await text('[data-tip="Speed"]') === '1.25x', 'Speed changes the speed');
  await page.mouse.move(bar.x + 16 + (bar.width - 32) * 0.8, bar.y + bar.height / 2);
  ok(await page.evaluate(() => document.querySelector('.pmv-vp-peek.show img').src.endsWith('/b.png')) && /^1:(19|20|21)$/.test(await text('.pmv-vp-peek span')), 'the progress bar shows the picture and the time under the pointer');

  const clips = () => page.locator('[data-vp-list] > a:visible h4').allTextContents().then((t) => t.join());
  ok(await text('#pmv-vp-more .ds-seg button') === 'For you,Same creator,Playlists' && await clips() === 'Clip 1,Clip 2', 'Up next starts with the recommendations, without ads');
  await page.click('#pmv-vp-more >> text=Same creator');
  ok(await clips() === 'More 1,More 2', 'a tab shows the other list');
  await page.keyboard.press('r');
  const alone = await box('video');
  ok(await clips() === '' && !await shows('#pmv-vp-more') && !await shows('#comments') && alone.width === wide.width && alone.x === wide.x, 'R leaves the video and its title, and moves nothing');
  ok(/^Up next hidden/.test(await text('#pmv-toast')), 'the message names what it hid: ' + await text('#pmv-toast'));
  await page.keyboard.press('r');
  ok(await shows('#comments') && await clips() === 'More 1,More 2', 'R again brings them back');

  // The site draws its page again, for example when another video opens
  await page.evaluate(() => { const g = document.getElementById('g'), copy = g.cloneNode(true); copy.querySelectorAll('.pmv-vp-own').forEach((n) => n.remove()); copy.querySelector('h1').textContent = 'Another title'; g.replaceWith(copy); });
  await page.waitForTimeout(200);
  ok(await text('#pmv-vp-info h1') === 'Another title' && await page.locator('#pmv-vp-info').count() === 1 && (await box('#pmv-vp-stage')).height === 664, 'the layout follows a new page');
  await page.keyboard.press('g');
  await page.waitForTimeout(100);
  ok(!await page.evaluate(() => document.documentElement.classList.contains('pmv-vp')) && !await shows('#pmv-vp-info'), 'Goon mode gets the page of the site');
  ok(!errors.length, 'no page errors ' + errors.join(' | '));
}

async function phone(browser) {
  const { page, errors, shows, box } = await open(browser, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  ok((await box('video')).width === 390 && (await box('#pmv-vp-info')).y >= 54 + 219, 'phone: the video has the full width, with the title below it');
  await page.evaluate(() => window.scrollTo(0, 250));
  await page.waitForTimeout(100);
  ok((await box('video')).y === 54, 'phone: the video stays under the header');
  await page.evaluate(() => window.scrollTo(0, 0));
  const small = await page.locator('.pmv-vp-acts button:visible').evaluateAll((all) => all.filter((b) => b.offsetWidth < 44 || b.offsetHeight < 42).length);
  ok(!small && await page.evaluate(() => document.documentElement.scrollWidth) === 390, 'phone: buttons are big enough and nothing overflows');
  await page.tap('.pmv-vp-acts [data-tip="Details"]');
  await page.waitForTimeout(700);
  const sheet = await box('#pmv-vp-card');
  ok(sheet.y >= 272 && sheet.y <= 274 && sheet.y + sheet.height === 844, 'phone: the details are a sheet right under the video: ' + sheet.y);
  await page.tap('#pmv-vp-card [data-tip="Close"]');
  await page.waitForTimeout(700);
  ok(!await shows('#pmv-vp-card') && !errors.length, 'phone: it closes ' + errors.join(' | '));
}

async function off(browser) {
  const { shows } = await open(browser, { viewport: { width: 1400, height: 900 } }, { videoPage: false });
  ok(await shows('#native-title') && await shows('#bar') && !await shows('#pmv-vp-info'), 'the setting brings back the page of the site');
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  await Promise.all([desktop, phone, off].map((run) => run(browser)));
  await browser.close();
  process.exitCode = failed ? 1 : 0;
})();
