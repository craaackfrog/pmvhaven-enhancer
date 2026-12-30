  // ---------------------------------------------------------------------------
  // Shake to preview: wiggle the pointer on a video card to play the video in a small window
  // ---------------------------------------------------------------------------

  // A full video takes seconds to open in the middle, the site's 10 s clip well under one. So the clip
  // plays first, and the full video takes over at the same second once it is ready.
  const SHAKE_CLIP_SEC = 10;
  const SHAKE_HOLD_MS = 500;
  // A shake is a long path that ends near its start: path and net in px, within windowMs.
  const SHAKE_SENS = {
    low: { path: 140, net: 28, windowMs: 380 },
    normal: { path: 100, net: 36, windowMs: 320 },
    high: { path: 70, net: 44, windowMs: 280 },
  };

  // The preview lives in a shadow root, so its videos stay invisible to the code here and on the site
  // that looks for the player with document.querySelector('video') or listens for media events.
  const SHAKE_CSS = `
    :host { position: fixed; inset: 0; z-index: 99980; pointer-events: none; font-family: var(--ds-font); }
    :host([data-launch]) .layer { opacity: 0; }
    * { box-sizing: border-box; font-family: inherit; }
    .layer { position: absolute; inset: 0; background: rgba(6, 6, 8, .45); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
      opacity: 0; transition: opacity calc(280ms * var(--ds-mo)) var(--ds-ease); }
    .open .layer { opacity: 1; }
    .mini { position: absolute; overflow: hidden; pointer-events: auto; cursor: ew-resize; user-select: none; border-radius: 12px; background: var(--ds-bg-media);
      box-shadow: 0 0 0 1px var(--ds-line-glass-strong), 0 32px 80px rgba(0, 0, 0, .65);
      transition: left calc(280ms * var(--ds-mo)) var(--ds-ease), top calc(280ms * var(--ds-mo)) var(--ds-ease), width calc(280ms * var(--ds-mo)) var(--ds-ease),
        height calc(280ms * var(--ds-mo)) var(--ds-ease), border-radius calc(280ms * var(--ds-mo)) var(--ds-ease), transform calc(500ms * var(--ds-mo)) var(--ds-ease), opacity calc(200ms * var(--ds-mo)); }
    .open .mini { border-radius: 16px; }
    .mini.holding { transform: scale(.97); }
    :host([data-still]) * { transition: none !important; }
    img, video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
    .thumb { object-fit: cover; }
    video, .frame { opacity: 0; }
    video.on, .frame.on { opacity: 1; background: var(--ds-bg-media); }
    .foot { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: flex-end; gap: 12px; padding: 32px 14px 14px;
      background: linear-gradient(transparent, rgba(0, 0, 0, .72)); color: var(--ds-text-0); font-size: 13px; font-weight: 600; pointer-events: none; }
    .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .time { font-variant-numeric: tabular-nums; }
    .track { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--ds-veil-3); }
    .track i { display: block; height: 100%; width: 0; background: var(--ds-accent); }
    .btn { position: absolute; top: 10px; display: flex; align-items: center; justify-content: center; height: 28px; padding: 0; border-radius: 999px; cursor: pointer;
      border: 1px solid var(--ds-line-glass-strong); background: var(--ds-glass-btn); color: var(--ds-text-2); font-size: 12px; font-weight: 600; }
    .btn:hover { color: var(--ds-text-0); border-color: var(--ds-accent); }
    .btn[hidden] { display: none; }
    .close { right: 10px; width: 28px; }
    .unmute { left: 10px; padding: 0 12px; }
  `;

  /** The open preview, or null. */
  let shake = null;

  const shakeDetails = new Map(); // video id → Promise of the API's video object

  function shakeVideoDetails(id) {
    if (!shakeDetails.has(id)) {
      const p = fetchVideoById(id);
      p.catch(() => shakeDetails.delete(id));
      shakeDetails.set(id, p);
    }
    return shakeDetails.get(id);
  }

  /** The card under an element: a link to a video, with a thumbnail. */
  function shakeCardOf(target) {
    const card = target instanceof Element ? target.closest('a[href*="/video/"]') : null;
    if (!card || card.closest('#pmv-float-search, #pmv-xray')) return null;
    const img = card.querySelector('img, video');
    const m = /_([a-f0-9]{20,})(?:[?#]|$)/i.exec(card.getAttribute('href'));
    const id = card.dataset.videoId || (m && m[1]);
    return img && id ? { card, id, urlId: m ? m[1] : id } : null; // older videos have another id in the address
  }

  /** The second of the full video that the site's clip starts at; without the field, the site cuts it from the middle. */
  function shakeClipStart(v) {
    if (typeof v.previewClipStartTime === 'number') return v.previewClipStartTime;
    return Math.max(0, ((Number(v.durationSeconds) || 0) - SHAKE_CLIP_SEC) / 2);
  }

  /** The volume last set on the site's own player. */
  function shakeVolume() {
    const v = parseInt(localStorage.getItem('hlsPlayerVolume'), 10);
    return v >= 0 && v <= 100 ? v / 100 : 1;
  }

  function shakeTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60) % 60);
    const ss = String(s % 60).padStart(2, '0');
    return s >= 3600 ? Math.floor(s / 3600) + ':' + mm.padStart(2, '0') + ':' + ss : mm + ':' + ss;
  }

  function shakePlace(s, box) {
    for (const k of ['left', 'top', 'width', 'height']) s.mini.style[k] = box[k] + 'px';
  }

  /** The window for a video of this shape, centered on the card and kept on screen. */
  function shakeBox(s) {
    const pad = 16;
    let width = Math.min(640, innerWidth * 0.5);
    let height = width / s.ratio;
    const maxH = Math.min(640, innerHeight * 0.7);
    if (height > maxH) { height = maxH; width = height * s.ratio; }
    const fit = (center, size, room) => Math.max(pad, Math.min(center - size / 2, room - size - pad));
    return { left: fit(s.from.left + s.from.width / 2, width, innerWidth), top: fit(s.from.top + s.from.height / 2, height, innerHeight), width, height };
  }

  /** Current second in the full video, whichever of the two is showing. */
  function shakeNow(s) {
    if (s.on === s.full) return s.full.currentTime;
    return s.start + (s.on ? s.clip.currentTime : 0);
  }

  /** Plays with sound; when the browser refuses (no click on the page yet), plays muted and offers the sound. */
  function shakePlay(s, v) {
    v.play().catch((e) => {
      if (shake !== s || e.name !== 'NotAllowedError') return;
      s.muted = v.muted = true;
      s.unmute.hidden = false;
      v.play().catch(() => {});
    });
  }

  function shakeUnmute(s) {
    s.muted = false;
    s.unmute.hidden = true;
    if (s.on) s.on.muted = false;
  }

  function shakeShow(s, v) {
    if (s.on === v) return;
    if (s.on) { s.on.pause(); s.on.classList.remove('on'); }
    s.on = v;
    v.muted = s.muted;
    v.classList.add('on');
    if (!s.paused) shakePlay(s, v);
  }

  /** Reads the real shape of the video, which the card's thumbnail does not tell. */
  function shakeShape(s, v) {
    if (!v.videoWidth || s.launching || shake !== s) return;
    const ratio = v.videoWidth / v.videoHeight;
    if (Math.abs(ratio - s.ratio) < 0.01) return;
    s.ratio = ratio;
    shakePlace(s, shakeBox(s));
  }

  function shakeLoad(s, v) {
    s.data = v;
    s.duration = Number(v.durationSeconds) || 0;
    s.start = shakeClipStart(v);
    s.title.textContent = v.title || '';

    // The full video loads after the clip has started, so they don't fight for the connection.
    const loadFull = () => {
      if (shake !== s || s.full.src || !v.videoUrl) return;
      s.full.src = v.videoUrl + '#t=' + (s.want ?? shakeNow(s));
    };
    s.clip.addEventListener('playing', () => { shakeShape(s, s.clip); loadFull(); }, { once: true });
    s.clip.addEventListener('error', loadFull, { once: true });

    // Ready: jump to where the clip is now, and swap when that frame is there.
    s.full.addEventListener('canplay', () => {
      if (shake !== s) return;
      shakeShape(s, s.full);
      s.fullReady = true;
      s.duration = s.full.duration || s.duration;
      s.full.currentTime = s.want ?? (s.on ? shakeNow(s) + 0.1 : s.start);
    }, { once: true });
    s.full.addEventListener('seeked', () => {
      if (shake !== s || !s.fullReady) return;
      s.want = null;
      s.frame.classList.remove('on');
      shakeShow(s, s.full);
    });

    if (v.previewUrl) {
      s.clip.src = v.previewUrl;
      s.clip.addEventListener('loadeddata', () => { if (shake === s && !s.on) shakeShow(s, s.clip); }, { once: true });
    } else loadFull();
  }

  function shakeSeek(s, t) {
    if (!s.duration) return;
    s.want = Math.max(0, Math.min(t, s.duration - 0.5));
    if (s.fullReady) s.full.currentTime = s.want;
  }

  /** The still of the video closest to a second, shown while the real frame loads. */
  function shakeStill(s, t) {
    let best = null;
    for (const f of (s.data && s.data.timelineThumbnails) || []) {
      if (f && f.url && (!best || Math.abs(f.captureTime - t) < Math.abs(best.captureTime - t))) best = f;
    }
    if (!best) return;
    if (s.frame.src !== best.url) s.frame.src = best.url;
    s.frame.classList.add('on');
  }

  function shakeScrub(s, e) {
    if (s.launching || !s.duration) return;
    // The end of the shake itself must not count as scrubbing.
    if (!s.scrubbing) {
      if (performance.now() - s.openedAt < 450) { s.anchorX = e.clientX; return; }
      if (Math.abs(e.clientX - (s.anchorX ??= e.clientX)) < 24) return;
      s.scrubbing = true;
    }
    const r = s.mini.getBoundingClientRect();
    s.hoverT = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * s.duration;
    shakeStill(s, s.hoverT);
    clearTimeout(s.scrubTimer);
    s.scrubTimer = setTimeout(() => {
      if (shake !== s) return;
      shakeSeek(s, s.hoverT);
      s.hoverT = null;
    }, 120);
  }

  function shakeTick(s) {
    if (shake !== s) return;
    const t = s.hoverT ?? s.want ?? shakeNow(s);
    if (s.duration) {
      s.time.textContent = shakeTime(t) + ' / ' + shakeTime(s.duration);
      s.fill.style.width = (t / s.duration) * 100 + '%';
    }
    requestAnimationFrame(() => shakeTick(s));
  }

  function openShake({ card, id, urlId }) {
    if (shake || palIsOpen() || xrayIsOpen()) return;
    const img = card.querySelector('img');
    const from = (img || card).getBoundingClientRect();
    const host = document.createElement('div');
    host.id = 'pmv-shake';
    if (settings.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches) host.dataset.still = '';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${SHAKE_CSS}</style>
      <div class="wrap"><div class="layer"></div>
        <div class="mini" role="dialog" aria-label="Video preview">
          <img class="thumb" alt="" draggable="false">
          <video class="clip" playsinline loop preload="auto"></video>
          <video class="full" playsinline loop preload="auto"></video>
          <img class="frame" alt="" draggable="false">
          <div class="foot"><span class="title"></span><span class="time"></span></div>
          <div class="track"><i></i></div>
          <button type="button" class="btn unmute" hidden>Turn on sound</button>
          <button type="button" class="btn close" aria-label="Close preview">${palSvg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 14)}</button>
        </div></div>`;
    const $ = (sel) => root.querySelector(sel);
    const s = {
      id, urlId, card, from, host, wrap: $('.wrap'), mini: $('.mini'), clip: $('.clip'), full: $('.full'), frame: $('.frame'),
      title: $('.title'), time: $('.time'), fill: $('.track i'), unmute: $('.unmute'),
      ratio: 16 / 9, start: 0, duration: 0, on: null, want: null, hoverT: null, fullReady: false, muted: false, paused: false,
      openedAt: performance.now(), stopped: [],
    };
    shake = s;
    if (img) $('.thumb').src = img.currentSrc || img.src; else $('.thumb').remove();
    s.clip.volume = s.full.volume = shakeVolume();

    // One soundtrack at a time: whatever plays on the page waits until the preview closes.
    document.querySelectorAll('video').forEach((v) => { if (!v.paused) { v.pause(); s.stopped.push(v); } });

    shakePlace(s, from);
    document.documentElement.appendChild(host);
    void s.mini.offsetWidth; // start the growth from the card
    s.wrap.classList.add('open');
    shakePlace(s, shakeBox(s));
    sfx('viewerOpen');
    shakeTick(s);

    const endHold = () => { clearTimeout(s.holdTimer); s.mini.classList.remove('holding'); };
    s.mini.addEventListener('mousemove', (e) => shakeScrub(s, e));
    s.mini.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || e.target.closest('.btn')) return;
      e.preventDefault();
      s.mini.classList.add('holding');
      s.holdTimer = setTimeout(() => launchShake(s), SHAKE_HOLD_MS);
    });
    s.mini.addEventListener('mouseup', endHold);
    s.mini.addEventListener('mouseleave', endHold);
    s.unmute.addEventListener('click', () => shakeUnmute(s));
    $('.close').addEventListener('click', () => closeShake());

    shakeVideoDetails(id).then((v) => {
      if (shake !== s) return;
      if (!v) throw new Error('no video');
      shakeLoad(s, v);
    }).catch(() => {
      if (shake !== s) return;
      closeShake();
      showToast("Couldn't load the preview", 'alert');
    });
  }

  function closeShake(landed = false) {
    const s = shake;
    if (!s) return;
    shake = null;
    clearTimeout(s.holdTimer);
    clearTimeout(s.scrubTimer);
    clearInterval(s.launchTimer);
    for (const v of [s.clip, s.full]) { v.pause(); v.removeAttribute('src'); v.load(); }
    if (!s.launching) s.stopped.forEach((v) => { if (v.isConnected) v.play().catch(() => {}); });
    if (landed || 'still' in s.host.dataset) { s.host.remove(); return; }
    sfx('viewerClose');
    s.wrap.classList.remove('open');
    s.mini.style.pointerEvents = 'none';
    const img = s.card.isConnected && s.card.querySelector('img');
    if (img) shakePlace(s, img.getBoundingClientRect());
    else s.mini.style.opacity = '0';
    setTimeout(() => s.host.remove(), 300);
  }

  /** The site's player on the page of this video, once it can seek. */
  function shakePagePlayer(s) {
    if (!location.pathname.includes(s.urlId)) return null;
    return [...document.querySelectorAll('.video-player-container video, .hls-player-wrapper video')].find((v) => v.readyState >= 1 && v.duration > 0) || null;
  }

  /** Opens the video's page. The preview keeps playing and lands on the player when that one has reached the same second. */
  function launchShake(s) {
    if (shake !== s || s.launching) return;
    s.launching = true;
    clearTimeout(s.scrubTimer);
    s.hoverT = null;
    s.host.dataset.launch = '';
    s.mini.classList.remove('holding');
    s.mini.style.pointerEvents = 'none';
    sfx('viewerOpen');
    s.card.click();

    const since = performance.now();
    let player = null;
    s.launchTimer = setInterval(() => {
      if (shake !== s) return;
      if (performance.now() - since > 10000) { closeShake(true); return; }
      const v = shakePagePlayer(s);
      if (!v) return;
      const r = v.getBoundingClientRect();
      if (r.width) shakePlace(s, r);
      const now = s.want ?? shakeNow(s);
      if (v !== player || Math.abs(v.currentTime - now) > 2) {
        // Also corrects the site, which seeks to the last watched position when the page opens.
        if (v === player && v.seeking) return;
        player = v;
        v.currentTime = now;
        v.play().catch(() => {});
        return;
      }
      if (v.seeking || v.readyState < 3) return;
      closeShake(true);
    }, 100);
  }

  /** Keys while the preview is open. True when the key was used. */
  function shakeKey(key) {
    const s = shake;
    if (!s || s.launching) return false;
    if (key === 'escape') closeShake();
    else if (key === 'w') toggleWatchLater(s.data || s.id);
    else if (key === 'arrowleft' || key === 'arrowright') shakeSeek(s, (s.want ?? shakeNow(s)) + (key === 'arrowleft' ? -5 : 5));
    else if (key === ' ') {
      s.paused = !s.paused;
      if (s.on) { if (s.paused) s.on.pause(); else shakePlay(s, s.on); }
    } else return false;
    return true;
  }

  function initShake() {
    const pts = [];
    let hover = null;
    let warmTimer = null;

    document.addEventListener('mousemove', (e) => {
      if (!settings.shakePreview || shake || e.buttons) { pts.length = 0; return; }
      const hit = shakeCardOf(e.target);
      if (!hit || !hover || hit.card !== hover.card) {
        pts.length = 0;
        hover = hit;
        clearTimeout(warmTimer);
        // Fetched while the pointer rests on the card, so the clip's address is there when the shake ends.
        if (hit) warmTimer = setTimeout(() => shakeVideoDetails(hit.id).catch(() => {}), 120);
        if (!hit) return;
      }
      const now = performance.now();
      const sens = SHAKE_SENS[settings.shakeSensitivity] || SHAKE_SENS.normal;
      pts.push({ x: e.clientX, y: e.clientY, t: now });
      while (now - pts[0].t > sens.windowMs) pts.shift();
      if (pts.length < 4) return;
      let path = 0;
      for (let i = 1; i < pts.length; i++) path += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (path < sens.path || Math.hypot(e.clientX - pts[0].x, e.clientY - pts[0].y) > sens.net) return;
      pts.length = 0;
      openShake(hit);
    }, { passive: true });

    document.addEventListener('mousedown', (e) => {
      if (shake && !shake.launching && !e.composedPath().includes(shake.mini)) closeShake();
    }, true);
    window.addEventListener('scroll', () => { if (shake && !shake.launching) closeShake(); }, { capture: true, passive: true });
  }

