  // ---- Settings in the palette ----------------------------------------------
  // Sections are data. Values are read from `settings` and written through save(),
  // the single write path shared by every setting. Each item has one control, drawn in its row.
  function palRangeOf(key) {
    const e = Object.values(SLIDERS).flat().find(x => x[0] === key);
    return { min: e[2], max: e[3], step: e[4] };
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

  /** `more` can hold: sub (second line of the row), words (extra search words) and preview (a name in PAL_PREVIEWS). */
  function palSettingSections() {
    const B = (k, label, desc, more) => ({ t: 'bool', k, label, desc, ...more });
    const R = (k, label, desc, u = '', more) => ({ t: 'range', k, label, desc, u, ...palRangeOf(k), ...more });
    const E = (k, label, desc, options, more) => ({ t: 'enum', k, label, desc, options, ...more });
    const T = (k, label, desc, more) => ({ t: 'text', icon: TOAST_ICONS.key, k, label, desc, ...more });
    const A = (label, desc, icon, run, more) => ({ t: 'act', label, desc, icon, run, ...more });
    const I = TOAST_ICONS;
    const page = { preview: 'page' }, goon = { preview: 'goon' }, glow = { preview: 'glow' }, xray = { preview: 'xray' };
    return [
      { title: 'Appearance', items: [
        { t: 'color', k: 'accentColor', label: 'Accent color', desc: 'The color of buttons, selection and links.', options: getPresets().map(hex => [hex, PRESET_NAMES[hex] || hex]), words: 'theme colour preset', preview: 'accent' },
        { t: 'custom', k: 'accentColor', id: 'accentCustom', label: 'Custom color', desc: 'Any color you like. Save it as a preset to keep it in the row above.', words: 'accent colour hex picker', preview: 'accent' },
        A('Save color as preset', 'Adds the current accent color to your presets.', I.palette, palSavePreset, { words: 'accent' }),
        A('Reset accent color', 'Puts the accent color back to the original.', I.palette, () => save('accentColor', DEFAULT_ACCENT), { words: 'default' }),
        { t: 'page', k: 'fontFamily', label: 'Site font', sub: palFontName(settings.fontFamily), desc: 'The typeface of the site and the enhancer.', view: 'font', words: 'typeface typography ' + FONT_OPTIONS.map(f => f[1]).join(' '), preview: 'font' },
        { t: 'page', k: 'logoFont', label: 'Logo font', sub: logoFont(settings.logoFont)[0], desc: 'The typeface of the name in the header.', view: 'logo', words: 'typeface typography title name header ' + Object.values(LOGO_FONTS).map(f => f[0]).join(' '), preview: 'logo' },
        R('searchBgBlur', 'Palette backdrop blur', 'How much the page behind the palette blurs.', 'px', { words: 'search background', preview: 'blur' }),
        B('reducedMotion', 'Reduce motion', 'Turns off most animations in the panel, toasts and overlays.', { words: 'reduced animation' }),
        B('sounds', 'Sound effects', 'Soft tones for the palette, X-Ray, favorites, Watch Later, errors and achievements.', { words: 'audio mute' }),
      ]},
      { title: 'Layout', items: [
        B('hideRightColumn', 'Hide recommendations', 'Hides the suggested videos column. On the new video page, hides everything below the title.', { ...page, words: 'up next comments cinema right column sidebar' }),
        B('hideHeader', 'Hide header', 'Hides the top bar until the pointer touches the top edge.', page),
        R('headerTopMargin', 'Top space', 'The gap left at the top when the header is hidden.', 'px', { ...page, sub: 'With no header', words: 'margin above content' }),
        R('pageMargin', 'Side margins', 'Space on each side. Needs recommendations hidden, except on the new video page.', 'px', { ...page, sub: 'With no recommendations', words: 'page' }),
        R('gridColumns', 'Grid columns', 'Video cards per row. Auto keeps the site\'s own layout.', '', { sub: 'Cards per row', preview: 'grid' }),
        B('perPageProfiles', 'Per-page settings', 'Videos and playlists each keep their own layout, Goon and queue settings.', { words: 'profiles' }),
      ]},
      { title: 'Player', items: [
        B('videoPage', 'New video page', 'Full-width player, details in a card (I), and more videos in a grid. Off brings back the page of the site.', { words: 'layout redesign' }),
        B('theaterMode', 'Theater mode', 'Widens the player and hides everything around it.', page),
        B('goonMode', 'Goon mode', 'Full-screen player with the action bar. Works on video, playlist and random pages.', goon),
        R('goonVideoSize', 'Video size', 'How much of the screen the player fills in Goon mode.', '%', { ...goon, sub: 'In Goon mode' }),
        B('autoPip', 'Picture-in-picture on tab switch', 'Switch tabs during playback and the video floats in a small window.', { words: 'auto pip' }),
        B('shakePreview', 'Shake to preview', 'Wiggle the pointer on a video card to play it in a small window. Move sideways to scrub, press W for Watch Later, hold the mouse button to open the page at the same second.'),
        E('shakeSensitivity', 'Shake sensitivity', 'How little wiggle opens the preview.', [['low', 'Low'], ['normal', 'Normal'], ['high', 'High']]),
      ]},
      { title: 'Goon action bar', items: [
        B('goonAutoHide', 'Auto-hide action bar', 'Hides the action bar after a few idle seconds. Move the mouse to bring it back.', goon),
        R('goonAutoHideDelay', 'Hide after', 'Idle seconds before the action bar hides.', 's', { sub: 'Idle time' }),
        R('goonActionsScale', 'Button size', 'Size of the action buttons.', '×', { ...goon, words: 'scale' }),
        R('toastGoonOffset', 'Message height', 'How far status messages sit above the bottom edge in Goon mode.', 'px', { ...goon, words: 'toast' }),
        ...BTN_LABELS.map(([k, label]) => B(k, label + ' button', 'Shows the ' + label + ' button on the action bar.', goon)),
      ]},
      { title: 'Ambient lighting', items: [
        B('ambientMode', 'Ambient lighting', 'Tints the page with colors from the video.', { ...glow, words: 'glow' }),
        R('ambientSpread', 'Glow spread', 'How far the glow reaches.', '%', glow),
        R('ambientBlur', 'Glow blur', 'How soft the glow is.', 'px', glow),
        R('ambientBrightness', 'Glow brightness', 'How strong the glow is.', '', glow),
        R('ambientSaturate', 'Glow saturation', 'How vivid the glow is.', '', glow),
        R('ambientScale', 'Glow scale', 'How big the glow layer is.', '', glow),
      ]},
      { title: 'Playlist', items: [
        B('plHidden', 'Hide queue', 'Hides the queue on playlist pages.', { words: 'playlist panel' }),
        R('plWidth', 'Queue width', 'Width of the queue, collapsed and expanded.', 'px', { ...goon, words: 'playlist panel' }),
        R('plGoonOffset', 'Queue height', 'How far the queue sits above the bottom edge in Goon mode.', 'px', { ...goon, sub: 'In Goon mode', words: 'playlist panel offset' }),
        B('plShowControls', 'Shuffle, loop and auto buttons', 'Shows the playback buttons above the queue.', goon),
      ]},
      { title: 'Metronome & session', items: [
        A('Start or stop metronome', 'Same as pressing M.', I.metro, () => palHotkey('m'), { words: 'toggle' }),
        A('Tap tempo', 'Press Enter on each beat, or B outside the palette.', I.metro, () => palHotkey('b'), { words: 'bpm' }),
        R('metroBpm', 'Tempo', 'Beats per minute.', 'BPM'),
        R('metroVolume', 'Click volume', 'How loud the click is.', '%'),
        E('metroSound', 'Click sound', 'The sound on each beat.', METRO_SOUNDS, { words: 'woodblock' }),
        B('metroPulse', 'Edge flash on each beat', 'A soft accent flash around the player.', { words: 'pulse' }),
        B('metroAmbientPulse', 'Glow pulse', 'Brightens the ambient glow on each beat. Needs ambient lighting on.'),
        B('showSessionTimer', 'Session timer', 'A small clock at the top of the page. Press C to show or hide it. Click it to pause.', { ...page, icon: I.clock, words: 'clock' }),
        R('sessionGoalMin', 'Session goal', 'Minutes to aim for. A toast and a coin mark when you reach it.', 'min'),
        A('Reset session timer', 'Starts the goal over from zero.', I.clock, () => { resetSessionGoalProgress(); showToast('Session timer reset', 'clock'); }),
      ]},
      { title: 'Favorites', items: [
        B('favCue', 'Favorite cue', 'A card slides in when one of your favorites is in the video, before you pause.'),
        B('favSound', 'Heartbeat sound', 'A soft lub-dub that matches the cue\'s heartbeat.'),
        B('favFirst', 'Favorites first', 'Puts favorites at the front of the performer row.'),
        B('favOnly', 'Only open for favorites', 'The spotlight opens on pause only when a favorite is in the video.'),
        B('favBirthdays', 'Birthday chips', 'Shows a chip on a favorite with a birthday in the next 7 days.'),
      ]},
      { title: 'X-Ray', items: [
        B('xrayEnabled', 'Show performers on pause', 'Shows performer photos and names when a video pauses.', xray),
        B('xrayAutoSpotlight', 'Open the card straight away', 'Skips the pill and opens the performer card as soon as the video pauses.', { ...xray, words: 'auto spotlight' }),
        B('xrayShowFlags', 'Nationality flags', 'Shows the performer\'s flag on the photo.', { ...xray, words: 'country' }),
        R('xrayPillBottom', 'Pill height', 'Distance of the performer pill above the bottom edge.', 'px', xray),
        B('xrayShowSeen', 'Other videos with this performer', 'Lists the other videos you watched with this performer.'),
        B('xrayHistory', 'Remember what you watch', 'Saves which performers appear in each video you watch.', { words: 'watched history' }),
        R('xrayMaxNames', 'Names per video', 'The most performer names taken from one video.', ''),
        R('xrayConcurrency', 'Lookups at once', 'How many lookups run at the same time.', '', { words: 'parallel' }),
        R('xrayHitDays', 'Keep matches', 'How long a found performer stays saved.', 'days', { words: 'cache' }),
        R('xrayMissDays', 'Keep misses', 'How long a name with no match stays saved.', 'days', { words: 'cache' }),
        R('xrayCacheMax', 'Lookup cache size', 'Oldest lookups are dropped past this.', '', { words: 'limit' }),
        R('xrayHistoryMax', 'History size', 'Oldest watched videos are dropped past this.', '', { words: 'limit watch' }),
        { t: 'info', id: 'xrayStats', icon: PAL_ICONS.xray, label: 'X-Ray stats', sub: historyEntries().length + ' videos recorded', desc: 'What X-Ray has saved so far.', words: 'cache', pane: palXrayStats },
      ]},
      { title: 'API keys', items: [
        T('tpdbToken', 'ThePornDB API key', 'Bring your own key for X-Ray performer lookups.', { words: 'token' }),
        T('pmvApiKey', 'PMVHaven API key', 'Optional. From pmvhaven.com/api-keys. Used for your lists when the session cookie is not enough.', { words: 'token' }),
        A('Test ThePornDB key', 'Sends a quick test request and shows the result.', I.key, palTestKey),
        A('Test PMVHaven API key', 'Sends a quick test request and shows the result.', I.key, palTestPmvKey),
      ]},
      { title: 'Data', items: [
        A('Save settings to a file', 'Downloads every setting as one JSON file.', I.download, exportSettings, { words: 'backup export' }),
        A('Load settings from a file', 'Restores settings from a file you saved earlier.', I.upload, palPickSettingsFile, { words: 'backup import restore' }),
        A('Export lookups', 'Saves your lookups, watched history and picks to a file.', I.download, () => exportXrayData(), { words: 'backup x-ray' }),
        A('Clear lookup cache', 'Forgets saved lookups. The next pause looks them up again.', I.trash, () => { const undo = palWipe(XRAY_CACHE_KEY); flagSet('xrayCacheCleared', 1); evaluateAchievements(); showToast('X-Ray lookup cache cleared', 'trash', { undo }); }),
        A('Forget picks', 'Forgets which match you chose for each name.', I.trash, () => { const undo = palWipe(XRAY_PICKS_KEY); showToast('Picks forgotten', 'trash', { undo }); }),
        A('Clear watched history', 'Forgets which videos each performer appeared in.', I.trash, () => { const undo = palWipe(XRAY_APPEAR_KEY); showToast('Watched history cleared', 'trash', { undo }); }),
        A('Check page health', 'Looks for page elements the site may have renamed. The player and the action bar are only checked on pages with a video.', I.info,
          () => { runHealthCheck(); flagSet('healthRecheck', 1); evaluateAchievements(); palRender(true); }, { sub: palHealthStatus(), words: 'status again', pane: palHealthPane }),
      ]},
      { title: 'Developer', items: [
        B('debugBlur', 'Debug blur', 'Blurs every image and video, so a screenshot can be shared.', { sub: 'For screenshots', words: 'censor hide privacy', preview: 'debug' }),
        R('debugBlurPx', 'Debug blur strength', 'How strong the blur is. Videos get three times as much.', 'px', { icon: I.debugBlur, sub: 'Used while blur is on', words: 'screenshot', preview: 'debug' }),
      ]},
      { title: 'Info', items: [
        { t: 'info', id: 'info', icon: I.info, label: 'PMVHaven Enhancer', sub: 'Version ' + VERSION, desc: '', words: 'about shortcuts keys help backup', fullPane: palInfoPane },
      ]},
    ];
  }

  const PRESET_NAMES = { '#f97316': 'Orange', '#ff24af': 'Pink', '#22d3ee': 'Cyan', '#a78bfa': 'Violet' };
  const palFontName = value => (FONT_OPTIONS.find(f => f[0] === value) || [0, value])[1];

  function palFontRows() {
    return FONT_OPTIONS.map(([value, label]) => {
      const on = settings.fontFamily === value;
      return palSetRow({ t: 'act', id: 'font:' + value, icon: on ? 'check' : TOAST_ICONS.type, label, sub: on ? 'In use' : '', desc: '', font: value, preview: 'font', run: () => save('fontFamily', value) });
    });
  }

  function palLogoFontRows() {
    return Object.entries(LOGO_FONTS).map(([value, [label]]) => {
      const on = settings.logoFont === value;
      return palSetRow({ t: 'act', id: 'logo:' + value, icon: on ? 'check' : TOAST_ICONS.type, label, sub: on ? 'In use' : '', desc: '', font: value, preview: 'logo', run: () => save('logoFont', value) });
    });
  }

  /** Text beside a slider. */
  function palValueText(item) {
    const v = Number(settings[item.k]);
    if (item.k === 'gridColumns' && !v) return 'Auto';
    if (item.k === 'sessionGoalMin' && !v) return 'Off';
    if (item.k === 'metroVolume') return Math.round(v * 100) + '%';
    const dec = (String(item.step).split('.')[1] || '').length;
    return v.toFixed(dec) + (item.u && !['%', '×'].includes(item.u) ? ' ' : '') + (item.u === 'days' && v === 1 ? 'day' : item.u);
  }

  /** The left and right arrows change these. */
  const palAdjustable = r => !!r && r.t === 'set' && ['range', 'enum', 'color'].includes(r.item.t);

  function palNudge(item, dir, wraps) {
    if (item.t === 'range') {
      const dec = (String(item.step).split('.')[1] || '').length;
      const v = Math.min(item.max, Math.max(item.min, Number((Number(settings[item.k]) + dir * item.step).toFixed(dec))));
      if (v !== Number(settings[item.k])) save(item.k, v, false);
      return;
    }
    const n = item.options.length;
    const at = item.options.findIndex(([v]) => v === settings[item.k]) + dir;
    const next = item.options[wraps ? (at + n) % n : Math.max(0, Math.min(n - 1, at))];
    if (next && next[0] !== settings[item.k]) save(item.k, next[0], false);
  }

  const palSetRow = item => ({ t: 'set', item, label: item.label, sub: item.sub });

  /** The control at the end of a row. */
  function palControl(r, i) {
    const item = r.item;
    const end = palEl('span', 'ds-row-end');
    const pick = value => { PAL.index = i; save(item.k, value); };
    if (item.t === 'bool') {
      end.appendChild(palSwitch(palKey(r), item.label, !!settings[item.k], () => pick(!settings[item.k])));
    } else if (item.t === 'enum') {
      end.appendChild(palSegment(palKey(r), item.label, item.options, settings[item.k], pick));
    } else if (item.t === 'range') {
      end.appendChild(DS.range(item.label, item, settings[item.k]));
      const inp = end.firstChild;
      inp.nextElementSibling.textContent = palValueText(item);
      inp.addEventListener('pointerdown', () => { PAL.dragging = true; });
      inp.addEventListener('input', () => {
        palSaveInPlace(item, Number(inp.value));
        DS.setRange(inp, inp.value);
        inp.nextElementSibling.textContent = palValueText(item);
        palSelect(i, false);
      });
    } else if (item.t === 'color') {
      end.classList.add('pmv-pal-swatches');
      item.options.forEach(([hex, name]) => {
        const b = palEl('button', 'ds-swatch');
        b.type = 'button';
        b.tabIndex = -1;
        b.dataset.tip = name;
        b.setAttribute('aria-label', name);
        b.setAttribute('aria-pressed', String(hex === String(settings.accentColor).toLowerCase()));
        b.style.setProperty('--swatch', hex);
        b.addEventListener('click', e => { e.stopPropagation(); pick(hex); });
        end.appendChild(b);
      });
    } else if (item.t === 'custom') {
      const inp = palEl('input', 'ds-swatch');
      inp.type = 'color';
      inp.tabIndex = -1;
      inp.value = settings.accentColor;
      inp.setAttribute('aria-label', item.label);
      inp.addEventListener('click', e => { e.stopPropagation(); palSelect(i, false); });
      inp.addEventListener('input', () => palSaveInPlace(item, inp.value));
      inp.addEventListener('change', () => pick(inp.value));
      end.appendChild(inp);
    } else if (item.t === 'text') {
      end.appendChild(palKeyField(item, i));
    } else if (item.t === 'page' || item.t === 'info') {
      end.appendChild(palIcon('right', 14));
    }
    return end;
  }

  /** Saves without drawing the rows again, which would end a drag, close the color picker or lose a click. */
  function palSaveInPlace(item, value) {
    const was = PAL.dragging;
    PAL.dragging = true;
    save(item.k, value, false);
    PAL.dragging = was;
  }

  /** Field for an API key. It saves on Enter and when it loses the focus. */
  function palKeyField(item, i) {
    const holder = document.createDocumentFragment();
    const inp = palEl('input', 'pmv-pal-key');
    inp.type = 'password';
    inp.value = String(settings[item.k] || '');
    inp.placeholder = 'Paste your key';
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    inp.tabIndex = -1;
    inp.setAttribute('aria-label', item.label);
    inp.addEventListener('click', e => { e.stopPropagation(); palSelect(i, false); });
    inp.addEventListener('change', () => {
      inp.value = inp.value.trim();
      palSaveInPlace(item, inp.value);
      showToast(inp.value ? item.label + ' saved' : item.label + ' removed', 'key'); // never the key itself
    });
    inp.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key !== 'Enter' && e.key !== 'Escape') return;
      e.preventDefault();
      if (e.key === 'Escape') inp.value = String(settings[item.k] || '');
      PAL.input.focus();
    });
    const eye = icoBtn('pmv-pal-act', 'eye', 14);
    eye.tabIndex = -1;
    eye.dataset.tip = 'Show or hide the key';
    eye.setAttribute('aria-label', 'Show or hide the key');
    eye.addEventListener('click', e => { e.stopPropagation(); inp.type = inp.type === 'password' ? 'text' : 'password'; });
    holder.append(inp, eye);
    return holder;
  }

  // ---- Finding settings -----------------------------------------------------

  /** Commands, then every setting by section, then the links. Each row shows once. */
  function palCommandGroups() {
    return [
      { label: 'Commands', rows: palCommands() },
      ...palSettingSections().map(s => ({ label: s.title, rows: s.items.map(palSetRow) })),
      { label: 'Go to', links: true, rows: palLinks() },
    ];
  }

  function palRowText(r, group) {
    const item = r.item || r;
    return [group, r.label, r.sub, item.desc, item.words, ...(item.options || []).map(o => o[1])].join(' ').toLowerCase();
  }

  /** Groups for ">": all but the links when nothing is typed, else the rows with every typed word. */
  function palFind(q) {
    const words = q.split(/\s+/).filter(Boolean);
    return palCommandGroups()
      .filter(g => words.length || !g.links)
      .map(g => ({ label: g.label, rows: g.rows.filter(r => words.every(w => palRowText(r, g.label).includes(w))) }));
  }

  /** The best few of them for a plain search, by title first, so they do not bury the videos. */
  function palFindTop(q) {
    const score = r => { const t = r.label.toLowerCase(); return t === q ? 0 : t.startsWith(q) ? 1 : t.includes(q) ? 2 : 3; };
    return palFind(q).flatMap(g => g.rows).sort((a, b) => score(a) - score(b)).slice(0, 4);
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
  }

  /** Pane of one setting: its name, what it does and a preview of the effect. The control is in the row. */
  function palSettingDetail(d, item) {
    if (item.fullPane) return item.fullPane(d);
    d.appendChild(palEl('div', 'pmv-pal-title', item.label));
    if (item.desc) d.appendChild(palEl('div', 'pmv-pal-hint', item.desc));
    if (item.pane) item.pane(d);
    if (item.preview) d.appendChild(PAL_PREVIEWS[item.preview](item));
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
    return healthState.failing.length ? healthState.failing.length + ' not found, the site may have changed' : 'Everything was found';
  }

  function palHealthPane(d) {
    const grid = palEl('div', 'pmv-pal-stats');
    HEALTH_CHECKS.forEach(c => {
      const cell = palEl('div', 'pmv-pal-stat');
      cell.append(palEl('b', 'pmv-pal-health', palHealthValue(c.label)), palEl('span', '', c.label));
      grid.appendChild(cell);
    });
    d.appendChild(grid);
  }

  function palInfoPane(d) {
    DS.info(d, {
      icon: palIcon(TOAST_ICONS.info, 30), name: 'PMVHaven Enhancer', version: VERSION,
      lines: ['Performer lookups, a quick command palette and Goon mode controls for PMVHaven.'],
      shortcuts: HOTKEY_HELP.flatMap(([, rows]) => rows.map(([keys, label]) => [keys.split(/ \/ | (?=Space)/), label])),
    });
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

