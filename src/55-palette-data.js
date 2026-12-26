  // ---------------------------------------------------------------------------
  // Command palette (v4): plain text searches everything, "/" video search,
  // ">" commands, "@" models, "#" tags, "~" music. Prefixes hidden once active; Backspace exits.
  // Layout follows the approved Palette B prototype.
  // ---------------------------------------------------------------------------

  const PAL = {
    input: null, list: null, detail: null, foot: null, chip: null, modeIco: null, prefixRow: null,
    rows: [], index: 0,
    videos: [], vPage: 1, vHasNext: false, vLoading: false, vError: false, vReq: 0,
    timer: null, touched: false, tagView: null, detailTok: 0,
    mode: '', // '', '/', '>', '@', '#', '~'
    modelView: null, // { name, image } when inside a model profile flow
    musicView: null, // { artist, song } when filtering by a track
    musicPopular: null, // cached GET /tags/popular?type=music
    musicPopularLoading: false,
    settingsView: null, // section id when a settings section is open in the > mode
    historyView: false, // full watched-history list
    historyFilter: 'all', // all | today | resume
    historyModel: null, // performer name or null
    historyTag: null, // tag or null
    historyMusic: false, // only entries with music
    historySyncing: false,
    watchLaterView: false, // full Watch Later list
    watchLater: [], // cached videos from GET /user/watch-later
    watchLaterIds: {}, // id -> true for quick membership
    watchLaterLoading: false,
    watchLaterError: false,
    watchLaterPage: 1,
    watchLaterHasNext: false,
    favoritesView: false, // full video Favorites list
    favorites: [], // cached videos from GET /user/favorites
    favoriteIds: {}, // id -> true
    favoritesLoading: false,
    favoritesError: false,
    favoritesFetched: false, // true after first list attempt (stops home refetch loop)
    favoritesPage: 1,
    favoritesHasNext: false,
    openFlyoutId: null, // video id whose … menu is open
    historyBulkHydrating: false,
    historyBulkDone: false,
    modelFilter: 'recent', // models mode filter: recent | favorites | found
    alsoPage: 0, // also-in carousel page
    // Free-search filters: the Sort row shown while typing
    filters: { sort: '-uploadDate' },
  };

  const PAL_SORTS = [
    ['-uploadDate', 'Newest'],
    ['-views', 'Most viewed'],
    ['-likes', 'Most liked'],
    ['-bayesianRating', 'Best rated'],
  ];

  function palFiltersActive() {
    return !!(PAL.filters && PAL.filters.sort && PAL.filters.sort !== '-uploadDate');
  }

  function palClearFilters() {
    PAL.filters = { sort: '-uploadDate' };
  }

  /** Sort row: always on in "/" Search mode; otherwise while free-search has text. */
  function palRenderFiltersBar() {
    if (!PAL.filtersBar) return;
    const p = palParse(PAL.input ? PAL.input.value : '');
    const inSearchMode = p.prefix === '/';
    const freeTyping = !p.prefix && !!p.text;
    const show = (inSearchMode || freeTyping)
      && !PAL.historyView && !PAL.watchLaterView && !PAL.favoritesView
      && !PAL.modelView && !PAL.musicView && !PAL.tagView;
    PAL.filtersBar.classList.toggle('open', show);
    PAL.filtersBar.textContent = '';
    if (!show) return;
    const f = PAL.filters;
    const row = palEl('div', 'pmv-pal-filters-row');
    row.appendChild(palEl('label', '', 'Sort'));
    row.appendChild(palSegment('sort', 'Sort', PAL_SORTS, f.sort, v => {
      f.sort = v;
      palRenderFiltersBar();
      if (p.text) palFetch(true);
    }));
    PAL.filtersBar.appendChild(row);
  }

  /** Normalize music fields from search/history JSON into { artist, song, label }[]. */
  function videoMusicList(v) {
    const out = [];
    const add = (artist, song) => {
      // Guard against objects accidentally stored as artist/song
      if (artist != null && typeof artist === 'object') artist = artist.artist || artist.name || '';
      if (song != null && typeof song === 'object') song = song.song || song.title || song.name || '';
      artist = String(artist || '').trim();
      song = String(song || '').trim();
      if (!artist && !song) return;
      if (artist === '[object Object]' || song === '[object Object]') return;
      const label = [artist, song].filter(Boolean).join(' - ');
      if (!label || /\[object Object\]/i.test(label)) return;
      if (!out.some(x => x.label.toLowerCase() === label.toLowerCase())) {
        out.push({ artist, song, label });
      }
    };
    const structured = Array.isArray(v.music) ? v.music : [];
    structured.forEach(m => {
      if (typeof m === 'string') {
        const parts = m.split(/\s+-\s+/);
        add(parts[0], parts.slice(1).join(' - '));
      } else if (m && typeof m === 'object') {
        add(m.artist, m.song);
      }
    });
    const tags = Array.isArray(v.musicTags) ? v.musicTags : [];
    tags.forEach(s => {
      if (s && typeof s === 'object') {
        add(s.artist, s.song);
        return;
      }
      const str = String(s || '').trim();
      if (!str || /\[object Object\]/i.test(str)) return;
      const parts = str.split(/\s+-\s+/);
      add(parts[0], parts.slice(1).join(' - '));
    });
    return out;
  }

  /** Parse "Artist - Song" (or free text as song-only) for music mode queries. */
  function parseMusicQuery(text) {
    const s = String(text || '').trim();
    if (!s) return { artist: '', song: '' };
    const m = s.match(/^(.+?)\s+-\s+(.+)$/);
    if (m) return { artist: m[1].trim(), song: m[2].trim() };
    return { artist: '', song: s };
  }

  const MODEL_RECENT_KEY = 'xrayModelRecent';

  function touchRecentModel(name, image) {
    const k = nameKey(name);
    if (!k) return;
    const list = GM_getValue(MODEL_RECENT_KEY, []);
    const next = [{ name, image: image || null, ts: Date.now() }, ...list.filter(x => nameKey(x.name) !== k)].slice(0, 40);
    GM_setValue(MODEL_RECENT_KEY, next);
  }

  /** "emily willis" → "Emily Willis" */
  function formatStarName(s) {
    return String(s || '').trim().split(/\s+/).filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }

  function videoStarList(v) {
    const raw = v.starsTags || v.starTags || [];
    return (Array.isArray(raw) ? raw : []).map(formatStarName).filter(Boolean);
  }

  const PAL_ICONS = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    cmd: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>',
    at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    xray: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    disc: '<circle cx="12" cy="12" r="10"/><path d="M6 12c0-1.7.7-3.2 1.8-4.2"/><circle cx="12" cy="12" r="2"/><path d="M18 12c0 1.7-.7 3.2-1.8 4.2"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  };

  function palSvg(name, size = 16, filled = false) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PAL_ICONS[name] || name || ''}</svg>`;
  }

  function palIcon(name, size = 16, filled = false) {
    const holder = document.createElement('span');
    holder.innerHTML = palSvg(name, size, filled);
    return holder.firstElementChild;
  }

  /** Icon-only button. */
  function icoBtn(cls, icon, size = 16) {
    const b = palEl('button', cls);
    b.type = 'button';
    b.appendChild(palIcon(icon, size));
    return b;
  }

  // Last state drawn per control. Every save redraws the pane, so a new control starts
  // from the old state and moves to the new one; without this the thumb would jump.
  const palDrawn = {};
  function palMoveFrom(key, now, paint) {
    const was = palDrawn[key];
    paint(was === undefined ? now : was);
    if (was === undefined) { palDrawn[key] = now; return; }
    if (was !== now) requestAnimationFrame(() => requestAnimationFrame(() => { palDrawn[key] = now; paint(now); }));
  }

  /** On/off switch. id keeps the list and the detail pane apart. */
  function palSwitch(id, label, on, onClick) {
    const b = palEl('button', 'pmv-pal-tog');
    b.type = 'button';
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-label', label);
    b.appendChild(palEl('i'));
    palMoveFrom(id, on, v => b.setAttribute('aria-checked', String(v)));
    b.addEventListener('click', e => { e.stopPropagation(); onClick(); });
    return b;
  }

  /** Segmented control for 2 to 4 options: [[value, label], ...]. */
  function palSegment(id, label, options, current, onPick) {
    const g = palEl('div', 'pmv-pal-seg');
    g.setAttribute('role', 'group');
    g.setAttribute('aria-label', label);
    g.style.setProperty('--n', String(options.length));
    g.appendChild(palEl('i'));
    const btns = options.map(([v, l]) => {
      const b = palEl('button', '', l);
      b.type = 'button';
      b.addEventListener('click', e => { e.stopPropagation(); if (v !== options[idx][0]) onPick(v); });
      g.appendChild(b);
      return b;
    });
    const idx = Math.max(0, options.findIndex(([v]) => v === current));
    palMoveFrom(id, idx, i => {
      g.style.setProperty('--i', String(i));
      btns.forEach((b, n) => { b.classList.toggle('on', n === i); b.setAttribute('aria-pressed', String(n === i)); });
    });
    return g;
  }

  /** The row highlight: one element that slides to the selected row. Cards keep their own frame. */
  function palPlaceHl() {
    const list = PAL.list;
    const sel = list.querySelector('.pmv-pal-row.sel:not(.pmv-pal-ach)');
    let hl = list.querySelector('.pmv-pal-hl');
    if (!sel) { if (hl) hl.remove(); return; }
    const fresh = !hl;
    if (fresh) {
      hl = palEl('div', 'pmv-pal-hl');
      hl.style.transition = 'none';
      list.insertBefore(hl, list.firstChild);
    }
    hl.style.height = sel.offsetHeight + 'px';
    hl.style.transform = 'translateY(' + sel.offsetTop + 'px)';
    if (fresh) { void hl.offsetWidth; hl.style.transition = ''; }
  }

  function palEl(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Navbar sections of the site, opened in a new tab.
  const PAL_NAV = [
    ['Discover', '/discover', '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>'],
    ['Most Popular', '/popular', '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>'],
    ['Trending', '/trending', '<path d="M16 7h6v6"/><path d="m22 7l-8.5 8.5l-5-5L2 17"/>'],
    ['Browse', '/browse', '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M9 3v18m6-18v18"/>'],
    ['Playlists', '/playlists', '<path d="M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13"/>'],
    ["I'm Feeling Lucky", '/random', '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"/><circle cx="4" cy="20" r="2"/>'],
    ['PMV TOK', '/pmv-tok', '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/>'],
    ['Livestream', '/stream', '<path d="M16.247 7.761a6 6 0 0 1 0 8.478m2.828-11.306a10 10 0 0 1 0 14.134m-14.15 0a10 10 0 0 1 0-14.134m2.828 11.306a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>'],
  ];

  function palHotkey(key) {
    try { if (HOTKEYS[key]) HOTKEYS[key](); } catch (_) {}
  }


  // Command groups for the ">" mode. Setting toggles show On/Off and read the same
  // settings object the panel writes to, so both places stay in sync.
  function palIsOpen() {
    const b = document.getElementById('pmv-float-search-backdrop');
    return !!(b && b.classList.contains('open'));
  }

  function palCommandGroups(q) {
    const tog = (label, hint, icon, key, run) => ({
      t: 'cmd', label, hint, icon, tog: true,
      run: run || toggle(key),
      on: () => !!settings[key],
    });
    const act = (label, hint, icon, run) => ({ t: 'cmd', label, hint, icon, run });
    const xrayIcon = '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-1a5 5 0 0 1 10 0v1"/>';
    const nav = PAL_NAV.map(([label, path, inner]) => ({
      t: 'cmd', label, hint: path, icon: inner,
      run: () => window.open('https://pmvhaven.com' + path, '_blank', 'noopener'),
    }));
    const groups = [
      { label: 'Navigate', rows: nav },
      { label: 'Layout', rows: [
        tog('Left sidebar', 'S', TOAST_ICONS.hideLeftSidebar, 'hideLeftSidebar', () => palHotkey('s')),
        tog('Recommendations', 'R', TOAST_ICONS.hideRightColumn, 'hideRightColumn', () => palHotkey('r')),
        tog('Header', 'H', TOAST_ICONS.hideHeader, 'hideHeader', () => palHotkey('h')),
        tog('Ambient glow', 'A', TOAST_ICONS.sparkles, 'ambientMode', () => palHotkey('a')),
        tog('Theater mode', 'T', TOAST_ICONS.theaterMode, 'theaterMode', () => palHotkey('t')),
        tog('Reduced motion', 'Look', TOAST_ICONS.sliders, 'reducedMotion'),
        tog('Per-page profiles', 'Layout', TOAST_ICONS.sliders, 'perPageProfiles'),
      ]},
      { label: 'Goon', rows: [
        tog('Goon mode', 'G', TOAST_ICONS.goonMode, 'goonMode', () => palHotkey('g')),
        tog('Action-bar auto-hide', 'Goon', TOAST_ICONS.goonMode, 'goonAutoHide'),
      ]},
      { label: 'X-Ray', rows: [
        act('Open X-Ray spotlight', 'X', xrayIcon, () => palHotkey('x')),
        tog('X-Ray on pause', 'X-Ray', xrayIcon, 'xrayEnabled'),
        tog('X-Ray auto-spotlight', 'X-Ray', xrayIcon, 'xrayAutoSpotlight'),
        tog('Watched history', 'X-Ray', xrayIcon, 'xrayHistory'),
      ]},
      { label: 'Favorites', rows: [
        tog('Favorite cue', 'Favorites', TOAST_ICONS.heart, 'favCue'),
        tog('Favorites first', 'Favorites', TOAST_ICONS.heart, 'favFirst'),
      ]},
      { label: 'Playback', rows: [
        tog('Auto Picture-in-Picture', 'P', TOAST_ICONS.autoPip, 'autoPip'),
        tog('Playlist queue', 'Q', TOAST_ICONS.plHidden, 'plHidden', () => palHotkey('q')),
      ]},
      { label: 'Tools', rows: [
        tog('Session timer', 'C', TOAST_ICONS.clock, 'showSessionTimer', () => palHotkey('c')),
        act('Reset session timer', 'Session', TOAST_ICONS.clock, () => { resetSessionGoalProgress(); showToast('Session timer reset', 'clock'); }),
        act('Toggle metronome', 'M', TOAST_ICONS.metro, () => palHotkey('m')),
        act('Tap tempo (BPM)', 'B', TOAST_ICONS.metroBpm, () => palHotkey('b')),
        act('Keyboard shortcuts', '?', TOAST_ICONS.info, () => palHotkey('?')),
      ]},
    ];
    if (!q) return groups;
    return groups
      .map(g => ({ label: g.label, rows: g.rows.filter(c => c.label.toLowerCase().includes(q)) }))
      .filter(g => g.rows.length);
  }

