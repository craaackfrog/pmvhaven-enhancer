  // ---- Settings in the palette ----------------------------------------------
  // Sections are data. Values are read from `settings` and written through save(),
  // the single write path shared by every setting.
  function palRangeOf(key) {
    for (const list of Object.values(SLIDERS)) {
      const e = list.find(x => x[0] === key);
      if (e) return { min: e[2], max: e[3], step: e[4] };
    }
    return { min: 0, max: 100, step: 1 };
  }

  /** Empties a stored map. Returns the function that puts it back. */
  function palWipe(key) {
    const old = GM_getValue(key, {});
    GM_setValue(key, {});
    return () => {
      GM_setValue(key, { ...old, ...GM_getValue(key, {}) });
      showToast('Restored', 'info');
      if (palIsOpen()) palRender(true);
    };
  }

  function palSettingSections() {
    const B = (k, label, desc) => ({ t: 'bool', k, label, desc });
    const R = (k, label, desc, u = '') => ({ t: 'range', k, label, desc, u, ...palRangeOf(k) });
    const E = (k, label, desc, options) => ({ t: 'enum', k, label, desc, options });
    const C = (k, label, desc) => ({ t: 'color', k, label, desc });
    const T = (k, label, desc) => ({ t: 'text', k, label, desc });
    const A = (label, desc, run) => ({ t: 'act', label, desc, run });
    const goonButtons = BTN_LABELS.map(([k, label]) => B(k, label + ' button', 'Shows the ' + label + ' button on the action bar.'));
    return [
      { id: 'layout', title: 'Layout', items: [
        B('hideLeftSidebar', 'Hide left sidebar', 'Hides the site menu on the left.'),
        B('hideRightColumn', 'Hide recommendations', 'Hides the suggested videos column.'),
        B('hideHeader', 'Hide header', 'Hides the top bar until the pointer touches the top edge.'),
        R('gridColumns', 'Grid columns', 'Cards per row. 0 keeps the site\'s own layout.', 'cols'),
        R('pageMargin', 'Side margins', 'Space on each side. Only applies when both sidebars are hidden.', 'px'),
        R('headerTopMargin', 'Space above content', 'Gap left at the top when the header is hidden.', 'px'),
        B('reducedMotion', 'Reduce motion', 'Turns off most animations in the panel, toasts and overlays.'),
        B('sounds', 'Sound effects', 'Soft tones for the palette, X-Ray, favorites, Watch Later, errors and achievements.'),
        B('perPageProfiles', 'Per-page settings', 'Videos and playlists each keep their own layout, Goon and queue settings.'),
      ]},
      { id: 'player', title: 'Player', items: [
        B('theaterMode', 'Theater mode', 'Widens the player and hides everything around it.'),
        B('goonMode', 'Goon mode', 'Full-screen player with the action bar. Works on video, playlist and random pages.'),
        B('autoPip', 'Picture-in-picture on tab switch', 'Switch tabs during playback and the video floats in a small window.'),
        B('shakePreview', 'Shake to preview', 'Wiggle the pointer on a video card to play it in a small window. Move sideways to scrub, press W for Watch Later, hold the mouse button to open the page at the same second.'),
        E('shakeSensitivity', 'Shake sensitivity', 'How little wiggle opens the preview.', [['low', 'Low'], ['normal', 'Normal'], ['high', 'High']]),
        R('goonVideoSize', 'Video size', 'How much of the screen the player fills in Goon mode.', '%'),
      ]},
      { id: 'goonbar', title: 'Goon action bar', items: [
        B('goonAutoHide', 'Auto-hide action bar', 'Hides the action bar after a few idle seconds. Move the mouse to bring it back.'),
        R('goonAutoHideDelay', 'Hide after', 'Idle seconds before the action bar hides.', 's'),
        R('goonActionsScale', 'Button size', 'Size of the action buttons.', '×'),
        R('toastGoonOffset', 'Message height', 'How far status messages sit above the action bar.', 'px'),
        ...goonButtons,
      ]},
      { id: 'look', title: 'Look & ambient', items: [
        C('accentColor', 'Accent color', 'Pick a color, or type a hex value. Default restores the original.'),
        A('Save this color as a preset', 'Adds the current accent color to your presets.', palSavePreset),
        A('Reset to default', 'Puts the accent color back to the original.', () => save('accentColor', DEFAULT_ACCENT)),
        E('fontFamily', 'Site font', 'Typeface for the enhancer\'s interface.', FONT_OPTIONS),
        B('ambientMode', 'Ambient lighting', 'Tints the page with colors from the video.'),
        R('ambientSpread', 'Glow spread', 'How far the glow reaches.', 'px'),
        R('ambientBlur', 'Glow blur', 'How soft the glow is.', 'px'),
        R('ambientBrightness', 'Glow brightness', 'How strong the glow is.', ''),
        R('ambientSaturate', 'Glow saturation', 'How vivid the glow is.', ''),
        R('ambientScale', 'Glow scale', 'How big the glow layer is.', ''),
        R('searchBgBlur', 'Search backdrop blur', 'How much the page behind search blurs.', 'px'),
      ]},
      { id: 'playlist', title: 'Playlist', items: [
        R('plWidth', 'Width', 'Playlist width, collapsed and expanded.', 'px'),
        R('plGoonOffset', 'Offset', 'How far the playlist sits above the action bar.', 'px'),
        B('plShowControls', 'Shuffle, loop and auto buttons', 'Shows the playback buttons above the queue.'),
      ]},
      { id: 'metro', title: 'Metronome & session', items: [
        R('metroBpm', 'Tempo', 'Beats per minute.', 'BPM'),
        R('metroVolume', 'Click volume', 'How loud the click is.', '%'),
        E('metroSound', 'Click sound', 'The sound on each beat.', METRO_SOUNDS),
        B('metroPulse', 'Edge flash on each beat', 'A soft accent flash around the player.'),
        B('metroAmbientPulse', 'Glow pulse', 'Brightens the ambient glow on each beat. Needs ambient lighting on.'),
        A('Start or stop metronome', 'Same as pressing M.', () => palHotkey('m')),
        A('Tap tempo', 'Same as pressing B.', () => palHotkey('b')),
        B('showSessionTimer', 'Session timer', 'A small clock at the top of the page. Press C to show or hide it. Click it to pause.'),
        R('sessionGoalMin', 'Session goal', 'Minutes to aim for. Set to 0 to turn it off. A toast and a coin mark when you reach it.', 'min'),
        A('Reset session timer', 'Starts the goal over from zero.', () => { resetSessionGoalProgress(); showToast('Session timer reset', 'clock'); }),
      ]},
      { id: 'favorites', title: 'Favorites', items: [
        B('favCue', 'Favorite cue', 'A card slides in when one of your favorites is in the video, before you pause.'),
        B('favSound', 'Heartbeat sound', 'A soft lub-dub that matches the cue\'s heartbeat.'),
        B('favFirst', 'Favorites first', 'Puts favorites at the front of the performer row.'),
        B('favOnly', 'Only open for favorites', 'The spotlight opens on pause only when a favorite is in the video.'),
        B('favBirthdays', 'Birthday chips', 'Shows a chip on a favorite with a birthday in the next 7 days.'),
      ]},
      { id: 'xray', title: 'X-Ray', items: [
        B('xrayEnabled', 'Show performers on pause', 'Shows performer photos and names when a video pauses.'),
        B('xrayAutoSpotlight', 'Open the card straight away', 'Skips the pill and opens the performer card as soon as the video pauses.'),
        B('xrayShowFlags', 'Nationality flags', 'Shows the performer\'s flag on the photo.'),
        B('xrayShowSeen', 'Other videos with this performer', 'Lists the other videos you watched with this performer.'),
        B('xrayHistory', 'Remember what you watch', 'Saves which performers appear in each video you watch.'),
        R('xrayMaxNames', 'Performers per video', 'The most names taken from one video.', ''),
        R('xrayConcurrency', 'Lookups at once', 'How many lookups run at the same time.', ''),
        R('xrayHitDays', 'Keep matches for', 'How long a found performer stays saved.', 'days'),
        R('xrayMissDays', 'Keep misses for', 'How long a name with no match stays saved.', 'days'),
        R('xrayCacheMax', 'Lookup cache size', 'Oldest lookups are dropped past this.', ''),
        R('xrayHistoryMax', 'Watch history size', 'Oldest watched videos are dropped past this.', ''),
        R('xrayPillBottom', 'Pill height', 'Distance of the performer pill above the bottom edge.', 'px'),
        { t: 'info', k: 'xray:stats', label: 'Stats', desc: 'What X-Ray has saved so far.', value: () => historyEntries().length + ' videos' },
      ]},
      { id: 'api', title: 'API keys', items: [
        T('tpdbToken', 'ThePornDB API key', 'Bring your own key for X-Ray performer lookups.'),
        T('pmvApiKey', 'PMVHaven API key', 'Optional. From pmvhaven.com/api-keys. Authenticates /user/* requests when a session cookie is not enough.'),
        A('Test ThePornDB key', 'Sends a quick test request and shows the result.', palTestKey),
        A('Test PMVHaven API key', 'Sends a quick test request and shows the result.', palTestPmvKey),
      ]},
      { id: 'data', title: 'Data', items: [
        A('Export lookups', 'Saves your lookups, watched history and picks to a file.', () => exportXrayData()),
        A('Clear lookup cache', 'Forgets saved lookups. The next pause looks them up again.', () => { const undo = palWipe(XRAY_CACHE_KEY); flagSet('xrayCacheCleared', 1); evaluateAchievements(); showToast('X-Ray lookup cache cleared', 'trash', { undo }); }),
        A('Forget picks', 'Forgets which match you chose for each name.', () => { const undo = palWipe(XRAY_PICKS_KEY); showToast('Picks forgotten', 'trash', { undo }); }),
        A('Clear watched history', 'Forgets which videos each performer appeared in.', () => { const undo = palWipe(XRAY_APPEAR_KEY); showToast('Watched history cleared', 'trash', { undo }); }),
      ]},
      { id: 'health', title: 'Page health', items: [
        ...HEALTH_CHECKS.map((c, i) => ({ t: 'info', k: 'health:' + i, label: c.label,
          desc: c.scope === 'video' ? 'Needs a video on the page.' : c.scope === 'goon' ? 'Needs Goon mode on a video.' : 'Checks this part of the page.',
          value: () => palHealthValue(c.label) })),
        { t: 'info', k: 'health:status', label: 'Status', desc: 'Result of the last check.', value: palHealthStatus },
        A('Check again', 'Looks for page elements the site may have renamed. Player and action-bar checks only run on pages with a video.', () => { runHealthCheck(); flagSet('healthRecheck', 1); evaluateAchievements(); palRender(true); }),
      ]},
    ];
  }

  /** Display text for a settings item's current value. */
  function palSetValueText(item) {
    if (item.t === 'info') return String(item.value());
    const v = settings[item.k];
    if (item.t === 'bool') return v ? 'On' : 'Off';
    if (item.t === 'enum') { const o = item.options.find(([val]) => val === v); return o ? o[1] : String(v); }
    if (item.t === 'color') return String(v || '');
    if (item.t === 'text') return v ? 'Saved' : 'Not set';
    if (item.t === 'range') {
      if (item.k === 'gridColumns') return v === 0 ? 'Auto' : String(v);
      if (item.k === 'sessionGoalMin') return v === 0 ? 'Off' : v + ' min';
      if (item.k === 'metroVolume') return Math.round(Number(v) * 100) + '%';
      const dec = (String(item.step).split('.')[1] || '').length;
      return Number(v).toFixed(dec) + (item.u ? (item.u.startsWith('%') || item.u === '×' ? '' : ' ') + item.u : '');
    }
    return '';
  }

  /** Step a range or enum item with ←/→. */
  function palNudge(r, dir) {
    const item = r.item;
    if (item.t === 'enum') {
      const i = item.options.findIndex(([val]) => val === settings[item.k]);
      const n = item.options.length;
      const next = item.options[(i + dir + n) % n][0];
      save(item.k, next, false);
    } else if (item.t === 'range') {
      const dec = (String(item.step).split('.')[1] || '').length;
      const raw = Number(settings[item.k]) + dir * item.step;
      const v = Math.min(item.max, Math.max(item.min, Number(raw.toFixed(dec))));
      if (v !== Number(settings[item.k])) save(item.k, v, false);
    }
    palRender(true);
  }

  function palSetRow(item, secId) {
    const row = { t: 'set', item, secId, label: item.label, sub: item.desc };
    if (item.t === 'bool') row.on = () => !!settings[item.k];
    return row;
  }

  /** Rows for the ">" mode: the section list, or search across every setting. */
  function palSettingsRootRows(q) {
    const sections = palSettingSections();
    if (!q) return sections.map(s => ({ t: 'sec', id: s.id, label: s.title, sub: s.items.length + ' settings' }));
    const hits = [];
    sections.forEach(s => s.items.forEach(item => {
      if (item.label.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)) hits.push(palSetRow(item, s.id));
    }));
    return hits.slice(0, 16);
  }


  /** X-Ray stats block in the palette, with a Refresh button. */
  function palXrayStats(d) {
    const now = Date.now();
    const cache = GM_getValue(XRAY_CACHE_KEY, {});
    const entries = Object.keys(cache).filter(k => cache[k] && typeof cache[k].ts === 'number');
    const hits = entries.filter(k => cache[k].data && now - cache[k].ts < settings.xrayHitDays * 86400000);
    const misses = entries.filter(k => !cache[k].data && now - cache[k].ts < settings.xrayMissDays * 86400000);
    const oldest = entries.reduce((m, k) => Math.min(m, cache[k].ts), Infinity);
    const kb = JSON.stringify(cache).length / 1024;
    const appear = GM_getValue(XRAY_APPEAR_KEY, {});
    const seen = new Map();
    Object.keys(appear).forEach(k => (appear[k].performers || []).forEach(n => {
      const key = nameKey(n);
      const row = seen.get(key) || { name: n, n: 0 };
      row.n += 1;
      seen.set(key, row);
    }));
    const top = [...seen.values()].sort((a, b) => b.n - a.n).slice(0, 5);
    const picks = Object.keys(GM_getValue(XRAY_PICKS_KEY, {})).length;
    let age = '—';
    if (entries.length && isFinite(oldest)) {
      const days = Math.floor((now - oldest) / 86400000);
      age = days < 1 ? 'today' : days + ' d ago';
    }
    const size = kb < 1024 ? kb.toFixed(1) + ' KB' : (kb / 1024).toFixed(2) + ' MB';

    const grid = palEl('div', 'pmv-pal-stats');
    [
      [hits.length, 'performers cached'],
      [misses.length, 'misses cached'],
      [size, 'cache size'],
      [age, 'oldest entry'],
      [historyEntries().length, 'videos recorded'],
      [picks, 'picks saved'],
    ].forEach(([v, l]) => {
      const c = palEl('div', 'pmv-pal-stat');
      c.append(palEl('b', '', String(v)), palEl('span', '', l));
      grid.appendChild(c);
    });
    d.appendChild(grid);
    if (top.length) {
      d.appendChild(palEl('div', 'pmv-pal-lbl', 'Most seen'));
      top.forEach(r => d.appendChild(palEl('div', 'pmv-pal-setval', r.name + '  ·  ' + r.n + '×')));
    }
    const acts = palEl('div', 'pmv-pal-acts-row');
    const b = palEl('button', 'pmv-pal-btn pmv-pal-btn-ghost', 'Refresh stats');
    b.type = 'button';
    b.addEventListener('click', e => { e.stopPropagation(); palDetail(PAL.rows[PAL.index]); });
    acts.appendChild(b);
    d.appendChild(acts);
  }

  /** Pane of one setting: its name, what it does and, unless the row has a switch, its control. */
  function palSettingDetail(d, item) {
    d.append(palEl('div', 'pmv-pal-title', item.label), palEl('div', 'pmv-pal-hint', item.desc));
    if (item.k === 'xray:stats') return palXrayStats(d);
    if (item.t === 'bool' || item.t === 'info') return;
    const box = palEl('div', 'pmv-pal-control');
    if (item.t === 'enum' && item.options.length <= 4) {
      box.appendChild(palSegment('detail:' + item.k, item.label, item.options, settings[item.k], v => save(item.k, v)));
    } else if (item.t === 'enum') {
      const sel = palEl('select', 'pmv-pal-select');
      sel.setAttribute('aria-label', item.label);
      item.options.forEach(([v, l]) => {
        const o = document.createElement('option');
        o.value = v; o.textContent = l; o.selected = v === settings[item.k];
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => save(item.k, sel.value));
      box.appendChild(sel);
    } else if (item.t === 'range') {
      box.appendChild(palRangeControl(item));
    } else if (item.t === 'text' || item.t === 'color') {
      box.appendChild(palTextControl(item));
    } else if (item.t === 'act') {
      const b = palEl('button', 'pmv-pal-btn pmv-pal-btn-ghost', 'Run');
      b.type = 'button';
      b.addEventListener('click', e => { e.stopPropagation(); item.run(); });
      box.appendChild(b);
    }
    d.appendChild(box);
  }

  /** Slider with its value. Drags and keys update the value and the list pill without redrawing the pane. */
  function palRangeControl(item) {
    const wrap = palEl('div', 'pmv-pal-rng');
    const inp = palEl('input', 'pmv-pal-range');
    inp.type = 'range';
    inp.setAttribute('aria-label', item.label);
    inp.min = String(item.min); inp.max = String(item.max); inp.step = String(item.step);
    inp.value = String(settings[item.k]);
    const val = palEl('span', 'pmv-pal-rval', palSetValueText(item));
    const paint = () => {
      const pct = ((Number(inp.value) - item.min) / (item.max - item.min)) * 100;
      inp.style.background = `linear-gradient(90deg, var(--pmv-accent) ${pct}%, var(--pmv-veil-3) ${pct}%)`;
    };
    paint();
    inp.addEventListener('pointerdown', () => { PAL.dragging = true; });
    inp.addEventListener('input', () => {
      const was = PAL.dragging;
      PAL.dragging = true;
      save(item.k, Number(inp.value), false);
      PAL.dragging = was;
      paint();
      val.textContent = palSetValueText(item);
      const lp = PAL.list && PAL.list.querySelector('.pmv-pal-row.sel .pmv-pal-state');
      if (lp) lp.textContent = palSetValueText(item);
    });
    inp.addEventListener('change', () => { PAL.dragging = false; });
    wrap.append(inp, val);
    return wrap;
  }

  /** Text and color fields with a Save button. Color also offers the presets. */
  function palTextControl(item) {
    const holder = document.createDocumentFragment();
    const wrap = palEl('div', 'pmv-pal-txtc');
    const inp = palEl('input', 'pmv-pal-edit-input');
    inp.type = item.t === 'text' ? 'password' : 'text';
    inp.value = String(settings[item.k] || '');
    inp.placeholder = item.t === 'text' ? 'Paste your key' : '#f97316';
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    const btn = palEl('button', 'pmv-pal-btn', 'Save');
    btn.type = 'button';
    const commit = () => {
      let v = inp.value.trim();
      if (item.t === 'color') {
        if (!HEX_RE.test(v)) { showToast('Use a hex color like #f97316', 'info'); return; }
        v = v.toLowerCase();
      }
      save(item.k, v);
    };
    inp.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter') { e.preventDefault(); commit(); }
      else if (e.key === 'Escape') { e.preventDefault(); PAL.input && PAL.input.focus(); }
    });
    btn.addEventListener('click', e => { e.stopPropagation(); commit(); });
    if (item.t === 'text') {
      const eye = palEl('button', 'pmv-pal-btn pmv-pal-btn-ghost', 'Show');
      eye.type = 'button';
      eye.addEventListener('click', e => {
        e.stopPropagation();
        inp.type = inp.type === 'password' ? 'text' : 'password';
        eye.textContent = inp.type === 'password' ? 'Show' : 'Hide';
      });
      wrap.append(inp, eye, btn);
    } else {
      wrap.append(inp, btn);
    }
    holder.appendChild(wrap);
    if (item.t === 'color') {
      const sw = palEl('div', 'pmv-pal-presets');
      getPresets().forEach(hex => {
        const b = palEl('button', 'pmv-pal-swatch' + (hex === String(settings.accentColor).toLowerCase() ? ' on' : ''));
        b.type = 'button';
        b.style.background = hex;
        b.setAttribute('aria-label', 'Use ' + hex);
        b.addEventListener('click', e => { e.stopPropagation(); save(item.k, hex); });
        sw.appendChild(b);
      });
      holder.appendChild(sw);
    }
    return holder;
  }

  /** Look: save the current accent color as a preset. */
  function palSavePreset() {
    const cur = String(settings.accentColor).toLowerCase();
    const list = getPresets();
    if (list.includes(cur)) return showToast('Color is already a preset', 'palette');
    if (list.length >= PRESET_MAX) return showToast(`Preset limit reached (${PRESET_MAX})`, 'alert');
    GM_setValue('accentPresets', [...list, cur]);
    showToast('Preset saved', 'palette');
    palRender(true);
  }

  /** Quick ThePornDB auth check. */
  async function palTestKey() {
    showToast('Testing ThePornDB key…', 'info');
    try {
      await tpdbFetch('/performers?q=a&per_page=1');
      sfx('ok');
      showToast('ThePornDB key OK', 'info');
    } catch (err) {
      const detail = err && err.message ? ': ' + err.message : '';
      showToast('ThePornDB key failed' + detail, 'alert');
    }
  }

  /** Quick PMVHaven auth check (API key and/or session cookie). */
  async function palTestPmvKey() {
    const hasKey = !!String(settings.pmvApiKey || '').trim();
    showToast('Testing PMVHaven API…', 'info');
    try {
      await siteApiFetch('/api/user/watch-later?page=1&limit=1');
      sfx('ok');
      showToast(hasKey ? 'PMVHaven API key OK' : 'PMVHaven session OK', 'info');
    } catch (err) {
      showToast(apiErrorMessage(err, hasKey), 'alert');
    }
  }

  function palPickSettingsFile() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'application/json,.json';
    inp.addEventListener('change', () => { if (inp.files && inp.files[0]) importSettings(inp.files[0]); });
    inp.click();
  }

  /** Health: value for one page check, from the last run. */
  function palHealthValue(label) {
    if (!healthState.checkedAt) return 'Not checked';
    const r = healthState.results.find(x => x.label === label);
    if (!r) return 'Not on this page';
    return r.ok ? 'Found' : 'Not found';
  }

  function palHealthStatus() {
    if (!healthState.checkedAt) return 'Not checked yet';
    return healthState.failing.length ? 'Not found: ' + healthState.failing.join(', ') + '. The site may have changed.' : 'Everything was found.';
  }

  /** Info & backup: its own view, not part of Settings. */
  function palInfoSection() {
    const A = (label, desc, run) => ({ t: 'act', label, desc, run });
    const I = (label, desc, value) => ({ t: 'info', k: 'info:' + label, label, desc, value });
    return { id: 'info', title: 'Info & backup', items: [
      I('Version', 'PMVHaven Enhancer adds performer lookups, a quick command palette and Goon mode controls to PMVHaven.', () => 'v' + VERSION),
      A('Save settings to a file', 'Downloads every setting as one JSON file.', exportSettings),
      A('Load settings from a file', 'Restores settings from a file you saved earlier.', palPickSettingsFile),
      A('Keyboard shortcuts', 'Shows every hotkey.', toggleHotkeyHelp),
    ]};
  }

  function palSectionById(id) {
    if (id === 'info') return palInfoSection();
    return palSettingSections().find(x => x.id === id) || null;
  }

  function palAchRow(a) {
    const hidden = a.hidden && !isUnlocked(a.id);
    return { t: 'ach', a, label: hidden ? 'Hidden achievement' : a.name, sub: hidden ? 'Keep exploring.' : a.desc };
  }

  /** Achievement row: name, description and progress are always visible. */
  function palAchCard(r, i) {
    const un = isUnlocked(r.a.id);
    let cur = 0;
    try { cur = Number(r.a.value()) || 0; } catch (_) { cur = 0; }
    const target = r.a.target || 1;
    const pct = un ? 100 : Math.max(0, Math.min(100, Math.round((cur / target) * 100)));
    const el = palEl('div', 'pmv-pal-row pmv-pal-ach' + (un ? ' unlocked' : '') + (i === PAL.index ? ' sel' : ''));
    el.dataset.i = String(i);
    const ico = palEl('div', 'pmv-pal-ach-ico');
    ico.appendChild(palIcon(TROPHY_ICON, 16));
    const txt = palEl('div', 'pmv-pal-ach-txt');
    txt.append(palEl('div', 'pmv-pal-ach-t', r.label), palEl('div', 'pmv-pal-ach-d', r.sub));
    const when = un && achStore.unlocked[r.a.id] ? 'Unlocked ' + new Date(achStore.unlocked[r.a.id]).toLocaleDateString() : '';
    const prog = palEl('div', 'pmv-pal-ach-p', un ? when : formatAchProgress(cur, target));
    const bar = palEl('div', 'pmv-pal-ach-bar');
    const fill = palEl('i');
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    txt.append(prog, bar);
    el.append(ico, txt);
    el.addEventListener('click', () => { PAL.touched = true; if (PAL.index === i) palActivate(); else palSelect(i, false); });
    return el;
  }

  /** One achievement tile for the grid: gold when unlocked, gray when locked. */
  function palAchTile(a) {
    const un = isUnlocked(a.id);
    const hidden = a.hidden && !un;
    let cur = 0;
    try { cur = Number(a.value()) || 0; } catch (_) { cur = 0; }
    const target = a.target || 1;
    const pct = un ? 100 : Math.max(0, Math.min(100, Math.round((cur / target) * 100)));
    const el = palEl('div', 'pmv-pal-ach-tile' + (un ? ' unlocked' : ''));
    const ico = palEl('div', 'pmv-pal-ach-ico');
    ico.appendChild(palIcon(TROPHY_ICON, 16));
    const when = un && achStore.unlocked[a.id] ? 'Unlocked ' + new Date(achStore.unlocked[a.id]).toLocaleDateString() : '';
    const bar = palEl('div', 'pmv-pal-ach-bar');
    const fill = palEl('i');
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    el.append(
      ico,
      palEl('div', 'pmv-pal-ach-t', hidden ? 'Hidden achievement' : a.name),
      palEl('div', 'pmv-pal-ach-d', hidden ? 'Keep exploring.' : a.desc),
      palEl('div', 'pmv-pal-ach-p', un ? when : formatAchProgress(cur, target)),
      bar
    );
    return el;
  }

  /** Achievements page in the detail pane: every achievement as a grid card, shown on selection. */
  function palAchGrid(d) {
    const n = ACHIEVEMENTS.filter(x => isUnlocked(x.id)).length;
    d.appendChild(palIcon(TROPHY_ICON, 26));
    d.appendChild(palEl('div', 'pmv-pal-title', 'Achievements'));
    d.appendChild(palEl('div', 'pmv-pal-setval', n + ' of ' + ACHIEVEMENTS.length + ' unlocked'));
    const grid = palEl('div', 'pmv-pal-agrid');
    ACHIEVEMENTS.forEach(a => grid.appendChild(palAchTile(a)));
    d.appendChild(grid);
  }

  /** Info & backup: one panel with version, backup and shortcuts. */
  function palInfoPanel(d) {
    d.appendChild(palIcon(TOAST_ICONS.info, 26));
    d.appendChild(palEl('div', 'pmv-pal-title', 'Info & backup'));
    d.appendChild(palEl('div', 'pmv-pal-setval', 'PMVHaven Enhancer v' + VERSION));
    d.appendChild(palEl('div', 'pmv-pal-hint', 'PMVHaven Enhancer adds performer lookups, a quick command palette and Goon mode controls to PMVHaven.'));
    d.appendChild(palEl('div', 'pmv-pal-lbl', 'Backup & shortcuts'));
    const acts = palEl('div', 'pmv-pal-acts-row');
    [
      ['Save settings to a file', exportSettings],
      ['Load settings from a file', palPickSettingsFile],
      ['Keyboard shortcuts', toggleHotkeyHelp],
    ].forEach(([label, run]) => {
      const b = palEl('button', 'pmv-pal-btn pmv-pal-btn-ghost', label);
      b.type = 'button';
      b.addEventListener('click', e => { e.stopPropagation(); run(); palRender(true); });
      acts.appendChild(b);
    });
    d.appendChild(acts);
  }

