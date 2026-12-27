  function palParse(raw) {
    // Prefer the hidden mode state; still strip a leading prefix char if it somehow got into the box
    const s = String(raw || '').replace(/^\s+/, '');
    const c = s.charAt(0);
    if (c === '/' || c === '>' || c === '@' || c === '#' || c === '~') {
      return { prefix: c, text: s.slice(1).trim() };
    }
    return { prefix: PAL.mode || '', text: String(raw || '').trim() };
  }

  function palSlugify(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function palVideoUrl(v) {
    return 'https://pmvhaven.com/video/' + palSlugify(v.title) + '_' + (v.oldId || v._id);
  }

  function palRemember(q) {
    q = String(q || '').trim();
    if (!q) return;
    const list = GM_getValue(SEARCH_HISTORY_KEY, []).filter(x => x.toLowerCase() !== q.toLowerCase());
    list.unshift(q);
    GM_setValue(SEARCH_HISTORY_KEY, list.slice(0, SEARCH_HISTORY_MAX));
  }

  function palKey(r) {
    if (r.t === 'set') return 'set:' + (r.item.k || r.item.label);
    if (r.t === 'video') return 'video:' + (r.v && r.v._id);
    if (r.t === 'more') return 'more:' + r.kind;
    return r.t + ':' + (r.name || r.tag || r.q || r.label || r.url || r.title || '');
  }

  function palModels(q, opts = {}) {
    const home = !!opts.home;
    const filter = opts.filter || PAL.modelFilter || 'recent';
    const favMap = favoritesMap();
    const recent = GM_getValue(MODEL_RECENT_KEY, []);
    const featured = new Map(); // nameKey → count from history performers
    Object.values(GM_getValue(XRAY_APPEAR_KEY, {})).forEach(e => {
      (e.performers || []).forEach(n => {
        const k = nameKey(n);
        if (!k) return;
        featured.set(k, (featured.get(k) || 0) + 1);
      });
    });

    const byKey = new Map();
    const ensure = (name, image) => {
      const k = nameKey(name);
      if (!k) return null;
      let cur = byKey.get(k);
      if (!cur) {
        cur = { name, image: image || null, fav: !!favMap[k], ts: 0, count: featured.get(k) || 0 };
        byKey.set(k, cur);
      }
      if (image && !cur.image) cur.image = image;
      if (favMap[k]) cur.fav = true;
      return cur;
    };

    recent.forEach(r => {
      const cur = ensure(r.name, r.image);
      if (cur) cur.ts = Math.max(cur.ts, r.ts || 0);
    });
    Object.values(favMap).forEach(f => ensure(f.name, f.image || (f.images || [])[0]));
    // X-Ray cache entries are { data: { query, candidates }, ts }: use the picked/best candidate's image
    Object.entries(GM_getValue(XRAY_CACHE_KEY, {})).forEach(([key, c]) => {
      if (!c || !c.data || !Array.isArray(c.data.candidates)) return;
      const hit = resolvePick(c.data, key);
      if (hit && hit.name) ensure(hit.name, hit.image || (hit.images || [])[0] || null);
    });
    featured.forEach((count, k) => {
      // ensure featured names exist even without recent/fav
      if (!byKey.has(k)) {
        // recover a display name from history
        for (const e of Object.values(GM_getValue(XRAY_APPEAR_KEY, {}))) {
          const hit = (e.performers || []).find(n => nameKey(n) === k);
          if (hit) { ensure(hit, null); break; }
        }
      }
      const cur = byKey.get(k);
      if (cur) cur.count = count;
    });

    let list = [...byKey.values()];
    if (q) list = list.filter(m => m.name.toLowerCase().includes(q));

    if (filter === 'favorites') {
      list = list.filter(m => m.fav).sort((a, b) => a.name.localeCompare(b.name));
    } else if (filter === 'found') {
      list = list.filter(m => m.count > 0).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    } else {
      // recent — manually searched or opened models only, most recent first
      list = list.filter(m => m.ts || m.fav);
      list.sort((a, b) => (b.ts || 0) - (a.ts || 0) || a.name.localeCompare(b.name));
    }

    const limit = home ? 3 : (q ? 24 : 30);
    return list.slice(0, limit).map(m => ({
      t: 'model',
      name: m.name,
      image: m.image,
      fav: m.fav,
      sub: m.fav ? 'Favorite' : (m.ts ? 'Recently searched' : (m.count ? 'Found' : 'Model')),
    }));
  }

  function historyMatchesQuery(e, q) {
    if (!q) return true;
    const ql = q.toLowerCase();
    if (String(e.title || '').toLowerCase().includes(ql)) return true;
    if ((e.performers || []).some(n => String(n).toLowerCase().includes(ql))) return true;
    if ((e.starsTags || []).some(n => String(n).toLowerCase().includes(ql))) return true;
    if (videoTagList(e).some(t => t.includes(ql))) return true;
    if (videoMusicList(e).some(m => m.label.toLowerCase().includes(ql))) return true;
    if (String(e.uploader || e.uploaderUsername || '').toLowerCase().includes(ql)) return true;
    return false;
  }

  function historyIsToday(e) {
    const ts = e.ts || 0;
    if (!ts) return false;
    const d = new Date(ts);
    const now = new Date();
    return d.getFullYear() === now.getFullYear()
      && d.getMonth() === now.getMonth()
      && d.getDate() === now.getDate();
  }

  /** Model for a history entry: its performers, falling back to the uploader. */
  function historyModelsOf(e) {
    const names = (e.performers || []).map(n => String(n || '').trim()).filter(Boolean);
    if (names.length) return names;
    const up = String(e.uploader || e.uploaderUsername || '').trim();
    return up ? [up] : [];
  }

  /** Started but not finished (site progress is a percentage). */
  function historyInProgress(e) {
    const p = Number(e.watchProgress) || 0;
    return p > 0 && p < 90;
  }

  /** [name, count] pairs for the history filter dropdowns, most used first. */
  function historyCounts(pick) {
    const counts = new Map();
    historyEntries().forEach(e => pick(e).forEach(k => counts.set(k, (counts.get(k) || 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 40);
  }

  function palHistory(q, opts = {}) {
    const full = !!opts.full;
    const filter = full ? (PAL.historyFilter || 'all') : 'all';
    let list = historyEntries();
    if (filter === 'today') list = list.filter(historyIsToday);
    if (filter === 'resume') list = list.filter(historyInProgress);
    if (full && PAL.historyModel) list = list.filter(e => historyModelsOf(e).includes(PAL.historyModel));
    if (full && PAL.historyTag) list = list.filter(e => videoTagList(e).includes(PAL.historyTag));
    if (full && PAL.historyMusic) list = list.filter(e => videoMusicList(e).length > 0);
    if (q) list = list.filter(e => historyMatchesQuery(e, q));
    const limit = full ? 120 : 5;
    return list.slice(0, limit).map(e => ({ t: 'video', v: e, hist: true }));
  }

  /** Home "Resume" group: in-progress entries, newest first. */
  function palResumeRows() {
    return historyEntries().filter(historyInProgress).slice(0, 5).map(e => ({ t: 'video', v: e, hist: true }));
  }

  /** A <select> inside the palette that does not pass keys or clicks to the palette. */
  function palHistorySelect(label, current, options, onPick) {
    const sel = document.createElement('select');
    sel.className = 'pmv-pal-hsel';
    sel.setAttribute('aria-label', label);
    const all = document.createElement('option');
    all.value = '';
    all.textContent = label + ': all';
    sel.appendChild(all);
    options.forEach(([val, count]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = val + ' (' + count + ')';
      sel.appendChild(o);
    });
    sel.value = current || '';
    ['mousedown', 'click', 'keydown'].forEach(t => sel.addEventListener(t, e => e.stopPropagation()));
    sel.addEventListener('change', () => {
      onPick(sel.value || null);
      palRender(false);
    });
    return sel;
  }

  function syncSiteHistoryIntoPalette() {
    if (PAL.historySyncing) return;
    PAL.historySyncing = true;
    fetchSiteWatchHistory(1, 100)
      .then(() => {
        PAL.historySyncing = false;
        if (PAL.historyView) palRender(true);
      })
      .catch(() => {
        PAL.historySyncing = false;
        if (PAL.historyView) palRender(true);
      });
  }

  function palMoreRow(kind, label, sub) {
    return { t: 'more', kind, label, sub: sub || '' };
  }

  function videoTagList(v) {
    const raw = Array.isArray(v.allTagsKeyword) ? v.allTagsKeyword
      : (typeof v.allTagsKeyword === 'string' ? v.allTagsKeyword.split(/[,\s]+/) : (v.tags || []));
    return raw.map(t => String(t || '').trim().toLowerCase()).filter(Boolean);
  }

  function palTags(q, forced) {
    const counts = new Map();
    PAL.videos.forEach(v => videoTagList(v).forEach(t => {
      counts.set(t, (counts.get(t) || 0) + 1);
    }));
    let list = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    if (q) list = list.filter(([t]) => t.includes(q));
    const out = list.slice(0, 14).map(([tag, count]) => ({ t: 'tag', tag, count }));
    if (q && forced && !counts.has(q)) out.unshift({ t: 'tag', tag: q, count: 0 });
    return out;
  }


  function palRows() {
    const p = palParse(PAL.input.value);
    const q = p.text.toLowerCase();
    const only = { '/': 'search', '>': 'cmd', '@': 'model', '#': 'tag', '~': 'music' }[p.prefix] || '';
    const out = [];
    const group = (label, rows, extra) => {
      if (!rows.length) return;
      out.push({ skip: true, t: 'hdr', label, extra: extra || null });
      out.push(...rows);
    };

    // Full watched-history list (merged local + GET /user/watch-history)
    if (PAL.historyView) {
      const rows = palHistory(q, { full: true });
      const label = (PAL.historyFilter === 'today') ? 'History · Today' : 'History';
      const status = PAL.historySyncing ? 'Syncing site history…'
        : (rows.length ? null : 'No videos in this filter');
      group(label, rows.length ? rows : [{ skip: true, t: 'status', label: status || 'No watched videos yet' }], { historyFilters: true });
      return out;
    }

    // Full Watch Later queue (GET /user/watch-later)
    if (PAL.watchLaterView) {
      let list = PAL.watchLater.slice();
      if (q) {
        list = list.filter(v => String(v.title || '').toLowerCase().includes(q)
          || String(v.uploader || v.uploaderUsername || '').toLowerCase().includes(q));
      }
      let rows = list.map(v => ({ t: 'video', v, wl: true }));
      if (!rows.length) {
        const status = PAL.watchLaterLoading ? 'Loading Watch Later…'
          : (PAL.watchLaterError ? 'Could not load — set a PMVHaven API key in Settings → API keys'
            : 'Watch Later is empty');
        rows = [{ skip: true, t: 'status', label: status }];
      }
      group('Watch Later', rows);
      return out;
    }

    // Full video Favorites list (GET /user/favorites)
    if (PAL.favoritesView) {
      let list = PAL.favorites.slice();
      if (q) {
        list = list.filter(v => String(v.title || '').toLowerCase().includes(q)
          || String(v.uploader || v.uploaderUsername || '').toLowerCase().includes(q));
      }
      let rows = list.map(v => ({ t: 'video', v, favVideo: true }));
      if (!rows.length) {
        const status = PAL.favoritesLoading ? 'Loading favorites…'
          : (PAL.favoritesError ? 'Could not load favorites — sign in or set an API key'
            : 'No favorite videos yet');
        rows = [{ skip: true, t: 'status', label: status }];
      }
      group('Favorites', rows);
      return out;
    }

    // Music track filter (chip or ~ mode) — GET /videos?musicArtist=&musicSong=
    if (PAL.musicView || only === 'music') {
      const mv = PAL.musicView || parseMusicQuery(p.text);
      const hasQuery = !!(mv.artist || mv.song || p.text);
      if (hasQuery) {
        const label = [mv.artist, mv.song].filter(Boolean).join(' - ') || p.text || 'Music';
        let vrows = PAL.videos.map(v => ({ t: 'video', v }));
        if (!vrows.length && (PAL.vLoading || PAL.vError)) {
          vrows = [{ skip: true, t: 'status', label: PAL.vError ? 'Search failed' : 'Searching…' }];
        } else if (!vrows.length && !PAL.vLoading) {
          vrows = [{ skip: true, t: 'status', label: 'No videos for this track' }];
        }
        group('Music · ' + label, vrows);
      } else {
        // Empty Music mode: popular music tags from GET /tags/popular?type=music
        const pops = (PAL.musicPopular || []).map(t => ({
          t: 'music',
          artist: t.artist,
          song: t.song,
          label: t.label,
          count: t.count,
        }));
        if (pops.length) group('Popular music', pops);
        else if (PAL.musicPopularLoading) group('Popular music', [{ skip: true, t: 'status', label: 'Loading…' }]);
        else group('Music', [{ skip: true, t: 'status', label: 'Type Artist - Song (e.g. Doja Cat - Say So)' }]);
      }
      return out;
    }

    // Settings: one section open (with a back row), or the section list / search results
    if (only === 'cmd' && PAL.view === 'ach') {
      out.push({ t: 'back', label: 'Back' });
      const hits2 = ACHIEVEMENTS.filter(x => !q || x.name.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q));
      group('Progress', [{ skip: true, t: 'status', label: `${ACHIEVEMENTS.filter(x => isUnlocked(x.id)).length} of ${ACHIEVEMENTS.length} unlocked` }]);
      group('Unlocked', hits2.filter(x => isUnlocked(x.id)).map(palAchRow));
      group('Locked', hits2.filter(x => !isUnlocked(x.id)).map(palAchRow));
      return out;
    }
    if (only === 'cmd' && (PAL.settingsView || PAL.view)) {
      const sec = PAL.view ? palSectionById(PAL.view) : palSectionById(PAL.settingsView);
      if (sec) {
        out.push({ t: 'back', label: 'Back' });
        const items = sec.items.filter(i => !q || i.label.toLowerCase().includes(q));
        group(sec.title, items.map(i => palSetRow(i, sec.id)));
        return out;
      }
      PAL.settingsView = null;
      PAL.view = null;
    }

    // Model profile flow (prototype slide 2)
    if (PAL.modelView && PAL.modelView.name) {
      const mv = PAL.modelView;
      group('Profile', [{
        t: 'model', name: mv.name, image: mv.image || null,
        fav: isFavorite(mv.name), sub: isFavorite(mv.name) ? 'Favorite' : 'Profile',
      }]);
      const hist = historyEntries()
        .filter(e => (e.performers || []).some(n => nameKey(n) === nameKey(mv.name))
          || String(e.title || '').toLowerCase().includes(nameKey(mv.name)))
        .slice(0, 8)
        .map(e => ({ t: 'video', v: e }));
      if (hist.length) group('History', hist);
      let vrows = PAL.videos.map(v => ({ t: 'video', v }));
      if (!vrows.length && (PAL.vLoading || PAL.vError)) {
        vrows = [{ skip: true, t: 'status', label: PAL.vError ? 'Search failed' : 'Loading videos…' }];
      }
      group('Videos with ' + mv.name, vrows);
      return out;
    }

    if (PAL.tagView) {
      const tag = PAL.tagView;
      const hits = PAL.videos
        .filter(v => videoTagList(v).includes(tag))
        .map(v => ({ t: 'video', v }));
      let status = null;
      if (!hits.length) {
        status = PAL.vLoading ? 'Searching…' : (PAL.vError ? 'Search failed' : 'No loaded videos have this tag');
      }
      group('Videos tagged #' + tag.replace(/^#/, ''), hits.length ? hits : [{ skip: true, t: 'status', label: status }]);
      if (!out.some(r => !r.skip)) out.push({ skip: true, t: 'empty', label: 'No matches' });
      return out;
    }

    // Models mode (@) — full list + filter chips via header extra
    if (only === 'model') {
      const rows = palModels(q, { home: false, filter: PAL.modelFilter });
      group('Models', rows, { modelFilters: true });
      if (!out.some(r => !r.skip)) out.push({ skip: true, t: 'empty', label: q ? 'No matches' : 'No models yet' });
      return out;
    }

    // Home (no mode) / free search without "/"
    if (!only) {
      const models = palModels(q, { home: !q });
      if (!q) {
        // Home: 3 recent + More models
        const homeRows = [...models];
        homeRows.push(palMoreRow('models', 'More models', 'Open Model mode'));
        group('Models', homeRows);
        const histRows = [{ t: 'view', id: 'watched', label: 'Watched', sub: palWatchedSub(), icon: watchedIconInner() }];
        const resumeRows = palResumeRows();
        if (resumeRows.length) group('Resume', resumeRows);
        if (histRows.length) group('Watched', histRows);
        // Watch Later preview (cached; refresh in background)
        const wl = (PAL.watchLater || []).slice(0, 5).map(v => ({ t: 'video', v, wl: true }));
        const wlRows = [...wl];
        wlRows.push(palMoreRow('watchlater', 'More Watch Later', 'Open Watch Later queue'));
        group('Watch Later', wlRows);
        if (!PAL.watchLaterLoading && !PAL.watchLater.length && !PAL.watchLaterError) {
          fetchWatchLater(true);
        }
        // Video Favorites preview
        const fav = (PAL.favorites || []).slice(0, 5).map(v => ({ t: 'video', v, favVideo: true }));
        const favRows = [...fav];
        favRows.push(palMoreRow('favorites', 'More favorites', 'Open Favorites'));
        group('Favorites', favRows);
        if (!PAL.favoritesFetched && !PAL.favoritesLoading) {
          fetchFavorites(true);
        }
        // Background: bulk-fill missing preview/music on history entries
        if (!PAL.historyBulkDone && !PAL.historyBulkHydrating) hydrateHistoryBulk();
      } else {
        if (models.length) group('Models', models.slice(0, 5));
        const hist = palHistory(q, { full: false });
        if (hist.length) group('History', hist);
      }
    }

    // Video results: free typing with query, or explicit "/" Search mode
    if ((!p.prefix && (q || palFiltersActive())) || only === 'search') {
      let vrows = PAL.videos.map(v => ({ t: 'video', v }));
      if (!vrows.length && (PAL.vLoading || PAL.vError)) {
        vrows = [{ skip: true, t: 'status', label: PAL.vError ? 'Search failed' : 'Searching…' }];
      } else if (!vrows.length && !PAL.vLoading) {
        vrows = [{ skip: true, t: 'status', label: q ? 'No videos match' : 'Type to search videos' }];
      }
      const bits = [];
      const sortLabel = (PAL_SORTS.find(s => s[0] === PAL.filters.sort) || [])[1];
      if (sortLabel && PAL.filters.sort !== '-uploadDate') bits.push(sortLabel);
      group(bits.length ? ('Videos · ' + bits.join(' · ')) : 'Videos', vrows);
    }
    if (only === 'tag' || (!only && q)) group('Tags', palTags(q, only === 'tag'));
    if (only === 'cmd') group('Settings', palSettingsRootRows(q));
    if (only === 'cmd') {
      const unlockedN = ACHIEVEMENTS.filter(x => isUnlocked(x.id)).length;
      const views = [
        { t: 'view', id: 'ach', label: 'Achievements', sub: unlockedN + ' of ' + ACHIEVEMENTS.length + ' unlocked', icon: TROPHY_ICON },
        { t: 'view', id: 'info', label: 'Info & backup', sub: 'Version, stats and backup', icon: TOAST_ICONS.info },
      ];
      group('More', views.filter(v => !q || v.label.toLowerCase().includes(q)));
    }
    // Command toggles/nav only in ">" mode — not on the home screen
    if (only === 'cmd') palCommandGroups(q).forEach(g => group(g.label, g.rows));
    if (!p.prefix && !q) group('Recent searches', GM_getValue(SEARCH_HISTORY_KEY, []).slice(0, 6).map(x => ({ t: 'recent', q: x })), { clear: true });
    if (!out.some(r => !r.skip)) {
      out.push({ skip: true, t: 'empty', label: q || p.prefix ? 'No matches' : 'Start typing to search' });
    }
    return out;
  }

  /** watchProgress is a percentage (0–100) from the site; returns a 0–1 fraction. */
  function palProgressFraction(progress) {
    const n = Number(progress) || 0;
    return Math.min(1, Math.max(0, n / 100));
  }

  function palFill(progress) {
    return (palProgressFraction(progress) * 100) + '%';
  }

  function watchedIconInner() {
    return '<path d="m17 2l-5 5l-5-5"/><rect width="20" height="15" x="2" y="7" rx="2"/>';
  }

  /** Overview numbers from watched-video-ids + the continue feed. */
  function palWatchedStats(idsRes, histRes) {
    const ids = Array.isArray(idsRes) ? idsRes
      : (idsRes && (idsRes.ids || idsRes.data || idsRes.videoIds)) || [];
    const isArr = Array.isArray(histRes);
    const list = isArr ? histRes
      : (histRes && (histRes.data || histRes.videos || histRes.items)) || [];
    const total = (!isArr && histRes && ((histRes.pagination && histRes.pagination.total) || histRes.total)) || list.length;
    const watched = Array.isArray(ids) ? ids.length : 0;
    return {
      watched,
      inProgress: total,
      completed: Math.max(0, watched - total),
    };
  }

  function palWatchedRefresh() {
    if (PAL.watchedLoading) return;
    PAL.watchedLoading = true;
    PAL.watchedError = null;
    Promise.all([
      siteApiFetch('/api/user/watched-video-ids', { auth: false }),
      siteApiFetch('/api/user/history?page=1&limit=32&filter=continue&_t=' + Date.now(), { auth: false }),
    ]).then(([idsRes, histRes]) => {
      const feed = Array.isArray(histRes) ? histRes
        : ((histRes && (histRes.data || histRes.videos || histRes.items)) || []);
      feed.forEach(mergeRemoteHistoryItem);
      PAL.watchedStats = palWatchedStats(idsRes, histRes);
    }).catch(err => {
      PAL.watchedError = (err && err.message) || 'Request failed';
    }).then(() => {
      PAL.watchedLoading = false;
      if (PAL.list) palRender(true);
    });
  }

  function palWatchedSub() {
    const s = PAL.watchedStats;
    return s ? (s.inProgress + ' in progress · ' + s.watched + ' watched') : 'Overview';
  }

  function palWatchedPanel(d) {
    const s = PAL.watchedStats;
    d.appendChild(palIcon(watchedIconInner(), 26));
    d.appendChild(palEl('div', 'pmv-pal-title', 'Watched'));
    d.appendChild(palEl('div', 'pmv-pal-hint', 'Pick up where you left off'));
    if (!s) {
      d.appendChild(palEl('div', 'pmv-pal-hint', PAL.watchedError
        ? 'Could not load watched stats: ' + PAL.watchedError
        : 'Loading watched stats…'));
      if (!PAL.watchedLoading && !PAL.watchedError) palWatchedRefresh();
      return;
    }
    d.appendChild(palEl('div', 'pmv-pal-lbl', 'Overview'));
    const stats = palEl('div', 'pmv-pal-stats');
    [['In progress', s.inProgress], ['Watched', s.watched], ['Completed', s.completed]].forEach(([k, v]) => {
      const c = palEl('div', 'pmv-pal-stat');
      c.append(palEl('b', '', palFmt(v)), palEl('span', '', k));
      stats.appendChild(c);
    });
    d.appendChild(stats);
    const b = palEl('button', 'pmv-pal-btn pmv-pal-btn-ghost', 'Refresh');
    b.type = 'button';
    b.addEventListener('click', e => {
      e.stopPropagation();
      PAL.watchedStats = null;
      PAL.watchedError = null;
      palRender(true);
    });
    d.appendChild(b);
  }

  function palDate(iso) {
    const d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function palFmt(n) {
    return (Number(n) || 0).toLocaleString();
  }

  function palActLabel(r) {
    switch (r.t) {
      case 'video': case 'hist': return 'Open video';
      case 'model': return 'Open profile';
      case 'more': return r.kind === 'history' ? 'Open History'
        : (r.kind === 'watchlater' ? 'Open Watch Later'
          : (r.kind === 'favorites' ? 'Open Favorites' : 'Open Models'));
      case 'tag': return 'Search tag';
      case 'music': return 'Search track';
      case 'cmd': return 'Run';
      case 'sec': return 'Open';
      case 'view': return 'Open';
      case 'back': return 'Back';
      case 'set': return r.item.t === 'bool' ? 'Toggle' : (r.item.t === 'range' || r.item.t === 'enum') ? 'Adjust' : r.item.t === 'act' ? 'Run' : r.item.t === 'info' ? '' : 'Edit';
      case 'recent': case 'search': return 'Search in palette';
      default: return '';
    }
  }

