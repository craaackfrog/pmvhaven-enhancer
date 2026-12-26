  // ---------------------------------------------------------------------------
  // X-Ray (ThePornDB)
  // ---------------------------------------------------------------------------

  // Persistent lookup cache: survives reloads and tabs, so repeat pauses cost no API calls
  const XRAY_CACHE_KEY = 'xrayCache2'; // new key: lookups saved by 3.5.0 lack the photo list
  const XRAY_APPEAR_KEY = 'xrayAppearances';
  const XRAY_PICKS_KEY = 'xrayPicks';
  const XRAY_NAMES_PER_VIDEO = 80;

  const nameKey = (n) => String(n || '').toLowerCase().replace(/\s+/g, ' ').trim();

  /** undefined = not cached or expired · null = cached miss · object = { query, candidates } */
  function xrayCacheGet(key) {
    const entry = GM_getValue(XRAY_CACHE_KEY, {})[key];
    if (!entry || typeof entry.ts !== 'number') return undefined;
    const ttl = entry.data ? (settings.xrayHitDays * 86400000) : (settings.xrayMissDays * 86400000);
    return Date.now() - entry.ts < ttl ? entry.data : undefined;
  }

  function xrayCacheSet(key, data) {
    const now = Date.now();
    const cache = GM_getValue(XRAY_CACHE_KEY, {});
    cache[key] = { data, ts: now };
    const live = Object.keys(cache)
      .filter(k => cache[k] && now - cache[k].ts < (cache[k].data ? (settings.xrayHitDays * 86400000) : (settings.xrayMissDays * 86400000)))
      .sort((a, b) => cache[b].ts - cache[a].ts)
      .slice(0, settings.xrayCacheMax);
    const pruned = {};
    live.forEach(k => { pruned[k] = cache[k]; });
    GM_setValue(XRAY_CACHE_KEY, pruned);
  }

  /** The candidate the user picked for this name, else the best-ranked candidate. */
  function resolvePick(entry, key) {
    if (!entry || !Array.isArray(entry.candidates) || !entry.candidates.length) return null;
    const want = GM_getValue(XRAY_PICKS_KEY, {})[key];
    return entry.candidates.find(c => c.id === want) || entry.candidates[0];
  }

  /** Most performer names read from one video; the rest are ignored. */
  /** Lookups running at once, so a 40-name video does not flood the API. */

  /** Keeps the fields the card shows, trying the field names ThePornDB has used. */
  function mapPerformer(p, queryKey) {
    if (!p || !p.name) return null;
    const images = [];
    const addImage = (u) => {
      const url = typeof u === 'string' ? u : ((u && (u.url || u.src)) || '');
      if (url && !/default|placeholder|missing/i.test(url) && !images.includes(url)) images.push(url);
    };
    [p.face, p.image, p.thumbnail].forEach(addImage);
    (Array.isArray(p.images) ? p.images : []).forEach(addImage);
    (Array.isArray(p.posters) ? p.posters : []).forEach(addImage);
    const extras = p.extras || {};
    const aliases = (Array.isArray(p.aliases) ? p.aliases : [])
      .map(a => (typeof a === 'string' ? a : (a && a.name) || '').trim())
      .filter(Boolean)
      .slice(0, 8);
    const c = {
      id: String(p.id || p._id || p.slug || p.name),
      slug: p.slug || null,
      name: p.name,
      image: images[0] || null,
      images: images.slice(0, 15),
      aliases,
      bio: p.bio || p.biography || extras.bio || null,
      birthday: p.birthday || extras.birthday || null,
      birthplace: p.birthplace || extras.birthplace || null,
      nationality: p.nationality || extras.nationality || null,
      scenes: Number(p.scenes_count || extras.scenes_count) || null,
    };
    const lower = c.name.toLowerCase();
    c.matchKind = lower === queryKey ? 'exact' : aliases.some(a => a.toLowerCase() === queryKey) ? 'alias' : 'guess';
    return c;
  }

  const COUNTRY_CODES = {
    'united states': 'us', usa: 'us', american: 'us', 'united kingdom': 'gb', uk: 'gb', british: 'gb',
    israel: 'il', israeli: 'il',
    england: 'gb', english: 'gb', canada: 'ca', canadian: 'ca', germany: 'de', german: 'de',
    france: 'fr', french: 'fr', italy: 'it', italian: 'it', spain: 'es', spanish: 'es',
    japan: 'jp', japanese: 'jp', czech: 'cz', 'czech republic': 'cz', hungary: 'hu', hungarian: 'hu',
    poland: 'pl', polish: 'pl', russia: 'ru', russian: 'ru', ukraine: 'ua', ukrainian: 'ua',
    netherlands: 'nl', dutch: 'nl', belgium: 'be', belgian: 'be', brazil: 'br', brazilian: 'br',
    colombia: 'co', colombian: 'co', mexico: 'mx', mexican: 'mx', argentina: 'ar', argentinian: 'ar',
    argentine: 'ar', sweden: 'se', swedish: 'se', denmark: 'dk', danish: 'dk', norway: 'no', norwegian: 'no',
    finland: 'fi', finnish: 'fi', australia: 'au', australian: 'au', 'new zealand': 'nz',
    china: 'cn', chinese: 'cn', 'south korea': 'kr', korea: 'kr', korean: 'kr', thailand: 'th', thai: 'th',
    philippines: 'ph', filipino: 'ph', romania: 'ro', romanian: 'ro', portugal: 'pt', portuguese: 'pt',
    austria: 'at', austrian: 'at', switzerland: 'ch', swiss: 'ch', ireland: 'ie', irish: 'ie',
    greece: 'gr', greek: 'gr', 'puerto rico': 'pr', 'dominican republic': 'do', cuba: 'cu', cuban: 'cu',
    india: 'in', indian: 'in',
  };

  function flagCode(nationality) {
    const k = String(nationality || '').toLowerCase().trim();
    if (/^[a-z]{2}$/.test(k)) return k;
    return COUNTRY_CODES[k] || null;
  }

  function parseBirthday(s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(s || ''));
    if (m) return { y: +m[1], m: +m[2] - 1, d: +m[3] };
    const dt = new Date(s);
    return isNaN(dt) ? null : { y: dt.getFullYear(), m: dt.getMonth(), d: dt.getDate() };
  }

  function ageFrom(bday) {
    const b = parseBirthday(bday);
    if (!b) return null;
    const now = new Date();
    let age = now.getFullYear() - b.y;
    if (now.getMonth() < b.m || (now.getMonth() === b.m && now.getDate() < b.d)) age--;
    return age >= 0 && age < 120 ? age : null;
  }

  function daysUntilBirthday(bday) {
    const b = parseBirthday(bday);
    if (!b) return null;
    const today = new Date();
    const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    let next = new Date(t0.getFullYear(), b.m, b.d);
    if (next < t0) next = new Date(t0.getFullYear() + 1, b.m, b.d);
    return Math.round((next - t0) / 86400000);
  }

  function formatBirthday(bday) {
    const b = parseBirthday(bday);
    if (!b) return String(bday);
    return new Date(b.y, b.m, b.d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // Watched-video history — API-backed (same video object shape as search results)
  const HISTORY_ID_RE = /[a-f0-9]{20,}/i;
  const historyFetchInflight = new Map(); // key → Promise
  const historyPendingNames = new Map(); // storeKey → string[]

  function historyTitle(e) {
    const t = String((e && e.title) || '').trim();
    return t || null;
  }

  /** Merge one site watch-history row into local store (keeps local enrichment). */
  function mergeRemoteHistoryItem(item) {
    const v = (item && item.video) || item;
    if (!v || !v._id) return;
    const key = historyStoreKey(v._id);
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const prev = store[key] || {};
    const watchedAt = item && item.watchedAt ? Date.parse(item.watchedAt) : 0;
    const ts = Math.max(prev.ts || 0, watchedAt || 0, Date.now() * 0);
    const progress = item && item.progress != null ? item.progress : prev.watchProgress;
    const url = prev.url || videoPathFromApi(v) || ('/video/' + (v.oldId || v._id));
    store[key] = {
      _id: v._id,
      oldId: v.oldId || prev.oldId || null,
      title: v.title || prev.title || '',
      thumbnailUrl: v.thumbnailUrl || prev.thumbnailUrl || null,
      previewUrl: v.previewUrl || prev.previewUrl || null,
      duration: v.duration || prev.duration || null,
      uploader: v.uploader || v.uploaderUsername || prev.uploader || null,
      uploaderUsername: v.uploaderUsername || prev.uploaderUsername || null,
      uploaderAvatarUrl: v.uploaderAvatarUrl || prev.uploaderAvatarUrl || null,
      uploadDate: v.uploadDate || prev.uploadDate || null,
      views: v.views != null ? v.views : prev.views,
      likes: v.likes != null ? v.likes : prev.likes,
      dislikes: v.dislikes != null ? v.dislikes : prev.dislikes,
      tags: Array.isArray(v.tags) && v.tags.length ? v.tags : (prev.tags || []),
      allTagsKeyword: v.allTagsKeyword != null ? v.allTagsKeyword : (prev.allTagsKeyword || null),
      starsTags: Array.isArray(v.starsTags) && v.starsTags.length ? v.starsTags : (prev.starsTags || []),
      music: Array.isArray(v.music) && v.music.length ? v.music : (prev.music || []),
      musicTags: Array.isArray(v.musicTags) && v.musicTags.length ? v.musicTags : (prev.musicTags || []),
      watchProgress: progress,
      url,
      thumb: v.thumbnailUrl || prev.thumb || null,
      performers: prev.performers || [],
      ts: ts || prev.ts || Date.now(),
      fromSite: true,
    };
    // prune
    const pruned = {};
    Object.keys(store)
      .sort((x, y) => (store[y].ts || 0) - (store[x].ts || 0))
      .slice(0, settings.xrayHistoryMax)
      .forEach(k => { pruned[k] = store[k]; });
    GM_setValue(XRAY_APPEAR_KEY, pruned);
  }

  /** Pull site GET /user/watch-history and merge into local history. */
  function fetchSiteWatchHistory(page = 1, limit = 100) {
    return siteApiFetch('/api/user/watch-history?page=' + page + '&limit=' + limit)
      .then(j => {
        const list = Array.isArray(j && j.data) ? j.data
          : (Array.isArray(j && j.videos) ? j.videos : []);
        list.forEach(mergeRemoteHistoryItem);
        return {
          count: list.length,
          hasNext: !!(j && j.pagination && (j.pagination.hasNext || (j.pagination.page < j.pagination.totalPages))),
        };
      });
  }

  /** Watched videos with API metadata, newest first. */
  function historyEntries() {
    return Object.values(GM_getValue(XRAY_APPEAR_KEY, {}))
      .filter(e => e && e._id && e.title && (e.url || e.thumbnailUrl))
      .sort((x, y) => (y.ts || 0) - (x.ts || 0));
  }

  /** /video/slug_{id} or /playlists/{id}?index=N — null for /random and unknown pages. */
  function parseWatchContext() {
    if (/^\/random(\/|$)/i.test(location.pathname)) return null;

    const videoPath = location.pathname.match(/^\/video\/([^/]+)/i);
    if (videoPath) {
      const slug = videoPath[1];
      const m = slug.match(/_([a-f0-9]{20,})$/i);
      if (m) return { kind: 'video', videoId: m[1], slug };
      // Fallback: whole segment if it looks like a bare id
      if (HISTORY_ID_RE.test(slug)) return { kind: 'video', videoId: slug, slug };
      return null;
    }

    const pl = location.pathname.match(/^\/playlists\/([a-f0-9]{20,})/i);
    if (pl) {
      const params = new URLSearchParams(location.search || '');
      const raw = params.get('index');
      const index = raw != null && raw !== '' && !Number.isNaN(Number(raw)) ? Math.max(0, parseInt(raw, 10)) : 0;
      return { kind: 'playlist', playlistId: pl[1], index };
    }
    return null;
  }

  /** PMVHaven API fetch. Session cookie + optional Bearer pmvApiKey (required for /user/*). */
  function siteApiFetch(path, opts = {}) {
    const headers = Object.assign({ Accept: 'application/json' }, opts.headers || {});
    const key = String(settings.pmvApiKey || '').trim();
    if (key && opts.auth !== false) headers.Authorization = 'Bearer ' + key;
    // JSON body (or empty JSON for POST/DELETE) needs Content-Type or the API rejects the payload
    const sendingBody = !opts.noBody && opts.method && opts.method !== 'GET';
    if (sendingBody && !headers['Content-Type'] && !headers['content-type']) {
      headers['Content-Type'] = 'application/json';
    }
    return fetch('https://pmvhaven.com' + path, {
      credentials: 'include',
      method: opts.method || 'GET',
      headers,
      body: opts.noBody ? null : (opts.body != null ? opts.body : (sendingBody ? '{}' : undefined)),
    }).then(async r => {
      const text = await r.text();
      let data = null;
      if (text) {
        try { data = JSON.parse(text); } catch (_) { data = text; }
      }
      if (!r.ok) {
        const msg = (data && (data.message || data.statusMessage)) || ('HTTP ' + r.status);
        const err = new Error(msg);
        err.status = r.status;
        err.data = data;
        throw err;
      }
      // 204 / empty 200 bodies are success (Watch Later POST/DELETE)
      if (r.status === 204 || text === '') return data;
      return data;
    });
  }

  function fetchVideoById(id) {
    return siteApiFetch('/api/videos/' + encodeURIComponent(id)).then(j => {
      const data = j && (j.data || j.video || j);
      return data && data._id ? data : null;
    });
  }

  /** Resolve the clip at playlist index via paginated videoDetails (valid-only order). */
  function fetchPlaylistVideoAtIndex(playlistId, index) {
    const limit = 50;
    const page = Math.floor(index / limit) + 1;
    const local = index % limit;
    return siteApiFetch(
      '/api/playlists/' + encodeURIComponent(playlistId) + '?page=' + page + '&limit=' + limit
    ).then(j => {
      const vd = (j && j.data && j.data.videoDetails) || [];
      return vd[local] || null;
    });
  }

  function historyStoreKey(videoId) {
    return 'vid:' + videoId;
  }

  function videoPathFromApi(v) {
    if (!v || !v._id) return null;
    const slug = String(v.title || 'video')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'video';
    return '/video/' + slug + '_' + (v.oldId || v._id);
  }

  /** Merge API video object + performers into the history store (search-result shaped). */
  function persistHistoryVideo(v, performerNames = []) {
    if (!v || !v._id || !settings.xrayHistory) return;
    const key = historyStoreKey(v._id);
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const prev = store[key] || {};

    const pending = historyPendingNames.get(key) || [];
    const merged = new Map();
    [...(prev.performers || []), ...pending, ...performerNames].forEach(n => {
      if (n) merged.set(nameKey(n), n);
    });

    store[key] = {
      // Core search-result fields used by the palette detail pane
      _id: v._id,
      oldId: v.oldId || prev.oldId || null,
      title: v.title || prev.title || '',
      thumbnailUrl: v.thumbnailUrl || prev.thumbnailUrl || null,
      previewUrl: v.previewUrl || prev.previewUrl || null,
      duration: v.duration || prev.duration || null,
      uploader: v.uploader || v.uploaderUsername || prev.uploader || null,
      uploaderUsername: v.uploaderUsername || prev.uploaderUsername || null,
      uploaderAvatarUrl: v.uploaderAvatarUrl || v.uploaderAvatar || prev.uploaderAvatarUrl || null,
      uploadDate: v.uploadDate || prev.uploadDate || null,
      views: v.views != null ? v.views : prev.views,
      likes: v.likes != null ? v.likes : prev.likes,
      dislikes: v.dislikes != null ? v.dislikes : prev.dislikes,
      tags: Array.isArray(v.tags) ? v.tags : (prev.tags || []),
      allTagsKeyword: v.allTagsKeyword != null ? v.allTagsKeyword : (prev.allTagsKeyword || null),
      starsTags: Array.isArray(v.starsTags) ? v.starsTags : (Array.isArray(v.starTags) ? v.starTags : (prev.starsTags || [])),
      // API Video.music: [{ artist, song }] — keep structured; musicTags is legacy fallback
      music: Array.isArray(v.music) ? v.music : (prev.music || []),
      musicTags: Array.isArray(v.musicTags) ? v.musicTags : (prev.musicTags || []),
      watchProgress: v.watchProgress != null ? v.watchProgress : prev.watchProgress,
      // History-specific
      url: videoPathFromApi(v) || prev.url || null,
      thumb: v.thumbnailUrl || prev.thumb || null,
      performers: [...merged.values()].slice(0, XRAY_NAMES_PER_VIDEO),
      ts: Date.now(),
    };

    const pruned = {};
    Object.keys(store)
      .sort((x, y) => (store[y].ts || 0) - (store[x].ts || 0))
      .slice(0, settings.xrayHistoryMax)
      .forEach(k => { pruned[k] = store[k]; });
    GM_setValue(XRAY_APPEAR_KEY, pruned);
    historyPendingNames.delete(key);
    flagSet('xrayVideosRecorded', Object.keys(pruned).length);
    console.log('[PMV X-Ray] Watched history (API):', store[key].title, '→', store[key].performers);
  }

  /**
   * Fetch canonical video metadata from the site API and save history.
   * Video pages: /api/videos/{id from URL}.
   * Playlists: /api/playlists/{id}?page=… → videoDetails[local index].
   */
  function saveHistoryEntry(performerNames = []) {
    if (!settings.xrayHistory) return;
    const ctx = parseWatchContext();
    if (!ctx) return;

    // Stash performers immediately so a later/inflight fetch still merges them
    const stashKey = ctx.kind === 'video'
      ? historyStoreKey(ctx.videoId)
      : ('pl:' + ctx.playlistId + ':' + ctx.index);
    if (performerNames && performerNames.length) {
      const prev = historyPendingNames.get(stashKey) || [];
      const seen = new Set(prev.map(nameKey));
      const next = prev.slice();
      performerNames.forEach(n => {
        const k = nameKey(n);
        if (k && !seen.has(k)) { seen.add(k); next.push(n); }
      });
      historyPendingNames.set(stashKey, next);
    }

    const inflightKey = stashKey;
    if (historyFetchInflight.has(inflightKey)) {
      // Chain another merge when the in-flight request finishes
      historyFetchInflight.get(inflightKey).then(v => {
        if (v) {
          const names = historyPendingNames.get(historyStoreKey(v._id)) || historyPendingNames.get(stashKey) || performerNames;
          persistHistoryVideo(v, names);
        }
      }).catch(() => {});
      return;
    }

    const req = (ctx.kind === 'video'
      ? fetchVideoById(ctx.videoId)
      : fetchPlaylistVideoAtIndex(ctx.playlistId, ctx.index)
    ).then(v => {
      historyFetchInflight.delete(inflightKey);
      if (!v) {
        console.warn('[PMV X-Ray] History API: no video for', ctx);
        return null;
      }
      // Move pending names onto the canonical vid: key
      const fromStash = historyPendingNames.get(stashKey) || [];
      historyPendingNames.delete(stashKey);
      const vidKey = historyStoreKey(v._id);
      if (fromStash.length) {
        const cur = historyPendingNames.get(vidKey) || [];
        historyPendingNames.set(vidKey, [...cur, ...fromStash]);
      }
      persistHistoryVideo(v, performerNames);
      return v;
    }).catch(err => {
      historyFetchInflight.delete(inflightKey);
      console.warn('[PMV X-Ray] History API failed', err && err.message ? err.message : err);
      return null;
    });

    historyFetchInflight.set(inflightKey, req);
  }

  /** Live X-Ray result: saves the video with the performers found. */
  function recordAppearance(performerNames) {
    saveHistoryEntry(performerNames);
    // X-Ray finds are not "recently searched": they only feed the Found filter
  }

  /** When a video starts: pull API metadata + any cached performer matches. */
  function recordWatchedFromCache() {
    const names = extractCandidateNames()
      .map(n => resolvePick(xrayCacheGet(nameKey(n)), nameKey(n)))
      .filter(Boolean)
      .map(c => c.name);
    saveHistoryEntry(names);
  }

  /** No-op kept so older init call sites stay safe. */
  function ensureHistoryTitleObserver() {}

  function tpdbFetch(path) {
    return new Promise((resolve, reject) => {
      if (!settings.tpdbToken) return reject(new Error('No ThePornDB token set'));
      GM_xmlhttpRequest({
        method: 'GET',
        url: 'https://api.theporndb.net' + path,
        headers: {
          'Authorization': 'Bearer ' + settings.tpdbToken.trim(),
          'Accept': 'application/json',
        },
        onload(res) {
          if (res.status >= 200 && res.status < 300) {
            try { resolve(JSON.parse(res.responseText)); }
            catch (e) { reject(e); }
          } else {
            reject(new Error('TPDB HTTP ' + res.status));
          }
        },
        onerror: reject,
        ontimeout: () => reject(new Error('TPDB timeout')),
      });
    });
  }

  /** Cached or live lookup for one parsed name. Returns the chosen candidate with its alternatives attached. */
  async function lookupPerformer(name) {
    const key = nameKey(name);
    if (!key) return null;

    const withMeta = (entry) => {
      const hit = resolvePick(entry, key);
      return hit ? { ...hit, queryKey: key, candidates: entry.candidates } : null;
    };

    const cached = xrayCacheGet(key);
    if (cached !== undefined) {
      const hit = withMeta(cached);
      if (hit) flagInc('xrayCacheHits');
      console.log('[PMV X-Ray] Cache hit (no API call):', JSON.stringify(name), hit ? '→ ' + hit.name : '→ no match');
      return hit;
    }

    console.log('[PMV X-Ray] Cache miss, fetching from ThePornDB:', JSON.stringify(name));
    try {
      const res = await tpdbFetch('/performers?q=' + encodeURIComponent(name) + '&per_page=8');
      const list = res.data || [];
      console.log(`[PMV X-Ray] ThePornDB returned ${list.length} result(s) for ${JSON.stringify(name)}:`, list.map(p => p.name));
      if (list[0]) console.log('[PMV X-Ray] First record (raw, for field mapping):', list[0]);

      const rank = { exact: 0, alias: 1, guess: 2 };
      const candidates = list
        .map(p => mapPerformer(p, key))
        .filter(Boolean)
        .sort((a, b) => rank[a.matchKind] - rank[b.matchKind])
        .slice(0, 8);
      const entry = candidates.length ? { query: name, candidates } : null;
      xrayCacheSet(key, entry);

      const hit = entry ? withMeta(entry) : null;
      if (hit) flagInc('xrayPerformersSeen');
      console.log('[PMV X-Ray] Result for', JSON.stringify(name), '→', hit
        ? { name: hit.name, matchKind: hit.matchKind, hasImage: !!hit.image, nationality: hit.nationality, birthday: hit.birthday }
        : 'no match');
      return hit;
    } catch (err) {
      // Failures are not cached, so the next pause retries
      console.warn('[PMV X-Ray] Lookup failed for', JSON.stringify(name), '-', err.message);
      return null;
    }
  }

  // The description's "Models" row: exact path first, then a looser match if the layout shifts
  const MODELS_SELECTOR = '#__nuxt > div > div.flex.transition-all.duration-300 > main > div > div.min-h-screen > div > div > div > div.space-y-4.min-w-0 > div:nth-child(6) > div.rounded-xl.p-4.border.border-\\[\\#2A2A2A\\].bg-\\[\\#121212\\].space-y-3 > div:nth-child(3)';

  /** Keeps only something that looks like a person's name; rejects URLs, paths and junk. */
  function cleanName(raw) {
    const n = String(raw || '')
      .replace(/\s+/g, ' ')
      .replace(/^[\s,;:|•\-–]+|[\s,;:|•\-–]+$/g, '')
      .trim();
    if (n.length < 2 || n.length > 40) return null;
    if (/https?|www\.|[\/\\:@]/i.test(n)) return null;   // URLs and paths are not names
    if (!/^\p{L}[\p{L}'\- ]*$/u.test(n)) return null;     // letters, apostrophes, hyphens and spaces only
    return n;
  }

  /** Names from the Models field: the text of each performer link (never its href). */
  function modelNames() {
    // The exact path can land on another row after a site change, so it must carry the "Models" label too
    const isModels = el => el?.querySelector(':scope > span')?.textContent?.trim() === 'Models';
    const exactEl = document.querySelector(MODELS_SELECTOR);
    const exact = isModels(exactEl) ? exactEl : null;
    const rows = exact ? [exact] : [...document.querySelectorAll('div.flex.items-center.gap-2.flex-wrap')]
      .filter(isModels);
    console.log('[PMV X-Ray] Models field:', exact ? 'found by exact selector' : rows.length ? 'found by fallback match' : 'not found');

    const names = [];
    for (const row of rows) {
      console.log('[PMV X-Ray] Models field text:', JSON.stringify(row.textContent.replace(/\s+/g, ' ').trim()));
      row.querySelectorAll('a').forEach(a => {
        const raw = (a.querySelector('.truncate') || a).textContent;
        const name = cleanName(raw);
        console.log('[PMV X-Ray]   link text', JSON.stringify(raw), '→', name ? JSON.stringify(name) : 'rejected');
        if (name && !names.includes(name)) names.push(name);
      });
    }
    return names;
  }

  const XRAY_MANUAL_KEY = 'xrayManual';

  function manualNamesFor(key) {
    return key ? (GM_getValue(XRAY_MANUAL_KEY, {})[key] || []) : [];
  }

  function setManualNames(key, list) {
    const all = GM_getValue(XRAY_MANUAL_KEY, {});
    if (list.length) all[key] = list;
    else delete all[key];
    GM_setValue(XRAY_MANUAL_KEY, all);
  }

  /** Performer names for this video: the Models tags, plus any added by hand for this video. */
  function extractCandidateNames() {
    const tagNames = modelNames();
    const manual = manualNamesFor(currentVideoKey());
    const names = [];
    [...tagNames, ...manual].forEach(n => {
      if (n && !names.some(x => nameKey(x) === nameKey(n))) names.push(n);
    });
    console.log(`[PMV X-Ray] Parsed ${names.length} name(s) (tags ${tagNames.length}, added by hand ${manual.length}):`, names);
    return names.slice(0, settings.xrayMaxNames);
  }

  let xrayOverlay = null;
  let xrayRequestId = 0;
  let xrayState = { performers: [], index: 0, bio: false, wrong: false, key: null };

  const xel = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const initialsOf = (name) => String(name || '?').split(/\s+/).slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase();
  const photosOf = (p) => (p.images && p.images.length ? p.images : (p.image ? [p.image] : []));

  /** Runs fn over items with at most `limit` in flight; results keep the input order. */
  async function mapLimit(items, limit, fn) {
    const out = new Array(items.length);
    let next = 0;
    const worker = async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return out;
  }

  /** Small round photo (pill, thumbnails, candidates); initials when there is no picture. */
  function avatarEl(p, cls) {
    const box = xel('span', cls);
    const url = photosOf(p)[0];
    if (!url) {
      box.textContent = initialsOf(p.name);
      return box;
    }
    const img = document.createElement('img');
    img.src = url;
    img.alt = '';
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); box.textContent = initialsOf(p.name); };
    box.appendChild(img);
    return box;
  }

  /** Several nationalities can be typed with commas, slashes, & or +: "Israeli, American". */
  function natTokens(nat) {
    return String(nat || '').split(/\s*(?:,|\/|&|\+)\s*/).map(t => t.trim()).filter(Boolean);
  }

  function natOverrides() { return GM_getValue('xrayNatOverrides', {}); }

  /** The nationality to show: the user's edit if there is one, else the site's. */
  function natOf(p) {
    const o = natOverrides()[nameKey(p.name)];
    if (o) return o;
    return p.nationality || null;
  }

  function setNatOverride(name, value) {
    const m = natOverrides();
    const k = nameKey(name);
    if (value) m[k] = value; else delete m[k];
    GM_setValue('xrayNatOverrides', m);
  }

  function flagImg(label, code, cls) {
    const img = document.createElement('img');
    img.className = cls;
    img.alt = String(label);
    img.dataset.tip = String(label);
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => img.replaceWith(xel('span', cls + ' pmv-xr-code', code.toUpperCase()));
    img.src = 'https://flagcdn.com/w40/' + code + '.png';
    return img;
  }

  /** One flag per recognised nationality (flagcdn.com); the code shows if an image cannot load. */
  function flagsEl(nationality, cls) {
    if (!settings.xrayShowFlags) return [];
    const seen = new Set();
    const out = [];
    natTokens(nationality).forEach(t => {
      const code = flagCode(t);
      if (code && !seen.has(code)) { seen.add(code); out.push(flagImg(t, code, cls)); }
    });
    return out;
  }

  function flagEl(nationality, cls) {
    return flagsEl(nationality, cls)[0] || null;
  }

  /** Long-press a nationality to correct it for this model. Empty input or Reset returns to the site's value. */
  function openNatEditor(name, current) {
    closeNatEditor();
    const wrap = document.createElement('div');
    wrap.id = 'pmv-nat-edit';
    const box = document.createElement('div');
    box.className = 'pmv-nat-box';
    const title = document.createElement('div');
    title.className = 'pmv-nat-title';
    title.textContent = 'Nationality · ' + name;
    const hint = document.createElement('div');
    hint.className = 'pmv-nat-hint';
    hint.textContent = 'Separate several with commas, e.g. Israeli, American. Each known country gets a flag.';
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 80;
    input.value = current || '';
    input.placeholder = 'Nationality';
    const acts = document.createElement('div');
    acts.className = 'pmv-nat-acts';
    const mk = (label, cls) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      if (cls) b.className = cls;
      return b;
    };
    const cancel = mk('Cancel');
    const reset = mk('Reset');
    const save = mk('Save', 'pri');
    const commit = () => {
      const v = input.value.replace(/\s+/g, ' ').trim();
      setNatOverride(name, v);
      closeNatEditor();
      refreshNatViews();
    };
    cancel.addEventListener('click', closeNatEditor);
    reset.addEventListener('click', () => { setNatOverride(name, ''); closeNatEditor(); refreshNatViews(); });
    save.addEventListener('click', commit);
    input.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter') commit();
      else if (e.key === 'Escape') closeNatEditor();
    });
    wrap.addEventListener('mousedown', e => { if (e.target === wrap) closeNatEditor(); });
    acts.appendChild(reset);
    acts.appendChild(cancel);
    acts.appendChild(save);
    box.appendChild(title);
    box.appendChild(hint);
    box.appendChild(input);
    box.appendChild(acts);
    wrap.appendChild(box);
    document.documentElement.appendChild(wrap);
    input.focus();
    input.select();
  }

  function closeNatEditor() {
    const el = document.getElementById('pmv-nat-edit');
    if (el) el.remove();
  }

  function refreshNatViews() {
    if (document.getElementById('pmv-xray')) {
      try { renderXraySpotlight(); } catch (e) { /* closed mid-edit */ }
    }
    if (PAL.list) palRender(true);
  }

  /** Main photo at 3:4 with prev/next and a counter. Click opens the full-size view. */
  function photoStage(p, anim = 0) {
    const urls = photosOf(p);
    const stage = xel('div', 'pmv-xr-photo');
    if (!urls.length) {
      stage.appendChild(xel('span', 'pmv-xr-initials', initialsOf(p.name)));
      return stage;
    }
    const idx = Math.min(p.photo || 0, urls.length - 1);
    const img = document.createElement('img');
    img.alt = p.name;
    img.referrerPolicy = 'no-referrer';
    img.src = urls[idx];
    if (anim) img.classList.add(anim > 0 ? 'pmv-xr-slide-in-r' : 'pmv-xr-slide-in-l');
    img.onerror = () => {
      // Drop the broken picture and move to the next one
      const bad = urls.indexOf(img.src);
      if (bad >= 0) urls.splice(bad, 1);
      p.photo = 0;
      renderXraySpotlight();
    };
    stage.appendChild(img);
    if (urls.length > 1) {
      const step = (d) => (e) => {
        e.stopPropagation();
        p.photo = (idx + d + urls.length) % urls.length;
        xrayState.animPhoto = d;
        renderXraySpotlight();
      };
      const prev = icoBtn('pmv-xr-nav prev', 'left');
      prev.setAttribute('aria-label', 'Previous picture');
      prev.addEventListener('click', step(-1));
      const next = icoBtn('pmv-xr-nav next', 'right');
      next.setAttribute('aria-label', 'Next picture');
      next.addEventListener('click', step(1));
      stage.append(prev, next, xel('span', 'pmv-xr-counter', (idx + 1) + ' / ' + urls.length));
    }
    return stage;
  }

  function setXrayNote(msg) {
    if (!xrayOverlay) return;
    const note = xrayOverlay.querySelector('.pmv-xr-note');
    note.textContent = msg || '';
    note.classList.toggle('show', !!msg);
  }

  function renderXrayPill() {
    if (!xrayOverlay) return;
    const pill = xrayOverlay.querySelector('.pmv-xr-pill');
    const list = xrayState.performers;
    pill.textContent = '';
    if (!list.length) {
      pill.hidden = !xrayState.done;
      if (!xrayState.done) return;
      pill.classList.add('prompt');
      pill.setAttribute('aria-label', 'Add a model by hand');
      const prompt = xel('span', 'pmv-xr-pill-text');
      prompt.appendChild(xel('b', null, 'No models found'));
      prompt.appendChild(xel('small', null, xrayState.reason === 'tags' ? 'Add manually?' : 'No match found'));
      const plus = xel('span', 'pmv-xr-plus');
      plus.appendChild(palIcon('plus', 18));
      pill.append(plus, prompt);
      return;
    }
    pill.classList.remove('prompt');
    pill.hidden = false;
    const stack = xel('span', 'pmv-xr-stack');
    list.slice(0, 3).forEach((p, i) => {
      const a = avatarEl(p, 'pmv-xr-avatar');
      if (i) a.style.marginLeft = '-12px';
      a.style.zIndex = String(3 - i);
      stack.appendChild(a);
    });
    const label = list.length === 1 ? 'performer' : 'performers';
    const text = xel('span', 'pmv-xr-pill-text');
    text.appendChild(xel('b', null, list.length + ' ' + label));
    text.appendChild(xel('small', null, 'X-RAY'));
    pill.append(stack, text);
    pill.setAttribute('aria-label', 'Show ' + list.length + ' ' + label);
  }

  function ensureXrayOverlay() {
    // Attach inside the player so it scales with goon / ambient
    const host = document.getElementById('pmv-ambient-host')
      || document.querySelector('.video-player-container, .hls-player-wrapper, .w-full.bg-black.rounded-lg.overflow-hidden.relative');
    if (!host) return null;

    const cs = getComputedStyle(host);
    if (cs.position === 'static') host.style.position = 'relative';

    let el = document.getElementById('pmv-xray');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pmv-xray';
      el.innerHTML = '<button type="button" class="pmv-xr-pill" hidden></button>'
        + '<div class="pmv-xr-note" role="status"></div>'
        + '<div class="pmv-fav-corner"></div>'
        + '<div class="pmv-fav-cue" role="button" tabindex="0" hidden></div>'
        + '<div class="pmv-xr-scrim"></div>'
        + '<div class="pmv-xr-card" role="dialog" aria-label="Performer spotlight"></div>'
        + '';
      el.querySelector('.pmv-xr-pill').addEventListener('click', openXraySpotlight);
      const cueEl = el.querySelector('.pmv-fav-cue');
      cueEl.addEventListener('click', e => {
        if (e.target.closest('.pmv-fav-x')) { dismissFavCue(); return; }
        openFavoriteSpotlight();
      });
      cueEl.addEventListener('keydown', e => {
        if (e.target === cueEl && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openFavoriteSpotlight(); }
      });
      el.querySelector('.pmv-xr-scrim').addEventListener('click', closeXraySpotlight);
      host.appendChild(el);
    } else if (el.parentElement !== host) {
      host.appendChild(el);
    }
    host.classList.add('pmv-xr-host');
    const box = host.matches('.w-full.bg-black.rounded-lg.overflow-hidden.relative') ? host
      : (host.querySelector(':scope > .w-full.bg-black.rounded-lg.overflow-hidden.relative') || host);
    box.classList.add('pmv-xr-box');
    document.documentElement.style.setProperty('--pmv-xr-bottom', (Number(settings.xrayPillBottom) || 70) + 'px');
    xrayOverlay = el;
    return el;
  }

  function xrayIsOpen() {
    return !!(xrayOverlay && xrayOverlay.classList.contains('spotlight'));
  }

  function openXraySpotlight() {
    if (!xrayOverlay) return;
    xrayState.manual = null;
    if (!xrayState.performers.length) {
      if (xrayState.done) openXrayManual();
      return;
    }
    xrayState.index = 0;
    xrayState.bio = false;
    xrayState.wrong = false;
    xrayOverlay.classList.add('spotlight');
    if (!flagGet('xraySpotlight', 0)) { flagSet('xraySpotlight', 1); evaluateAchievements(); }
    renderXraySpotlight();
  }

  function closeXraySpotlight() {
    if (xrayOverlay) xrayOverlay.classList.remove('spotlight');
  }

  /** Saves the user's pick for this name so every later lookup returns it. */
  function pickCandidate(cand) {
    const idx = xrayState.index;
    const p = xrayState.performers[idx];
    if (!p || !p.queryKey) return;
    const picks = GM_getValue(XRAY_PICKS_KEY, {});
    picks[p.queryKey] = cand.id;
    GM_setValue(XRAY_PICKS_KEY, picks);
    xrayState.performers[idx] = { ...cand, queryKey: p.queryKey, candidates: p.candidates };
    xrayState.wrong = false;
    xrayState.bio = false;
    console.log('[PMV X-Ray] Picked', cand.name, 'for', JSON.stringify(p.queryKey));
    flagInc('xrayPicks');
    evaluateAchievements();
    renderXrayPill();
    renderXraySpotlight();
  }

  /** Card the spotlight renders into: the palette's right pane when it shows a model, else the overlay. */
  let xrayPaneCard = null;

  /** Heart tooltip: the private note when there is one. */
  function favHeartTitle(name) {
    const fav = favoritesMap()[nameKey(name)];
    if (!fav) return 'Add to favorites';
    return fav.note || 'Remove from favorites';
  }

  function refreshFavHearts() {
    document.querySelectorAll('[data-fav-name]').forEach(h => {
      const t = favHeartTitle(h.dataset.favName);
      h.dataset.tip = t;
      h.setAttribute('aria-label', t);
    });
    tipHide();
  }

  /** Private-note editor: a styled card. Opened by holding a favorite's name. */
  let noteEditTarget = null;
  const NOTE_LIMIT = 280;

  function ensureNoteEditor() {
    let el = document.getElementById('pmv-note-editor');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'pmv-note-editor';
    el.innerHTML = '<div class="pmv-ne-card" role="dialog" aria-modal="true" aria-label="Private note">'
      + '<div class="pmv-ne-head">'
      + '<div class="pmv-ne-badge">' + FAV_HEART + '</div>'
      + '<div class="pmv-ne-who"><div class="pmv-ne-name"></div><div class="pmv-ne-sub">Private note · stays on this device</div></div>'
      + '<button type="button" class="pmv-ne-x" aria-label="Close">' + palSvg('x', 16) + '</button>'
      + '</div>'
      + '<textarea class="pmv-ne-input" rows="4" maxlength="' + NOTE_LIMIT + '" placeholder="Why she is a favorite, scenes to rewatch, tags…"></textarea>'
      + '<div class="pmv-ne-foot">'
      + '<span class="pmv-ne-count"></span>'
      + '<div class="pmv-ne-actions"><button type="button" class="pmv-ne-btn ghost">Cancel</button><button type="button" class="pmv-ne-btn primary">Save</button></div>'
      + '</div></div>';
    const ta = el.querySelector('.pmv-ne-input');
    ta.addEventListener('input', updateNoteCount);
    el.addEventListener('click', e => { if (e.target === el) closeNoteEditor(); });
    el.querySelector('.pmv-ne-x').addEventListener('click', closeNoteEditor);
    el.querySelector('.ghost').addEventListener('click', closeNoteEditor);
    el.querySelector('.primary').addEventListener('click', saveNoteEditor);
    el.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); saveNoteEditor(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeNoteEditor(); }
    });
    document.documentElement.appendChild(el);
    return el;
  }

  function updateNoteCount() {
    const el = document.getElementById('pmv-note-editor');
    if (!el) return;
    const n = el.querySelector('.pmv-ne-input').value.length;
    const c = el.querySelector('.pmv-ne-count');
    c.textContent = n + ' / ' + NOTE_LIMIT;
    c.classList.toggle('warn', n > NOTE_LIMIT - 30);
  }

  function openNoteEditor(name) {
    const fav = favoritesMap()[nameKey(name)];
    if (!fav) return;
    noteEditTarget = name;
    const el = ensureNoteEditor();
    document.documentElement.appendChild(el);
    el.querySelector('.pmv-ne-name').textContent = name;
    const ta = el.querySelector('.pmv-ne-input');
    ta.value = fav.note || '';
    updateNoteCount();
    el.classList.add('open');
    ta.focus();
    ta.select();
  }

  function closeNoteEditor() {
    const el = document.getElementById('pmv-note-editor');
    if (el) el.classList.remove('open');
    noteEditTarget = null;
  }

  function saveNoteEditor() {
    if (!noteEditTarget) return closeNoteEditor();
    const el = document.getElementById('pmv-note-editor');
    const val = el.querySelector('.pmv-ne-input').value;
    setFavoriteNote(noteEditTarget, val);
    closeNoteEditor();
    refreshFavHearts();
  }

  /** Shared tooltip. Any element with data-tip shows it after 400ms of mouse hover or on keyboard focus. */
  let tipEl = null;
  let tipAnchor = null;
  let tipTimer = null;

  function tipShow(anchor) {
    const text = anchor.dataset.tip;
    if (!text || !anchor.isConnected) return;
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.id = 'pmv-tip';
      tipEl.setAttribute('aria-hidden', 'true');
    }
    document.documentElement.appendChild(tipEl);
    tipEl.textContent = text;
    const r = anchor.getBoundingClientRect();
    const x = r.left + r.width / 2 - tipEl.offsetWidth / 2;
    const above = r.top - tipEl.offsetHeight - 8;
    tipEl.style.left = Math.max(8, Math.min(x, document.documentElement.clientWidth - tipEl.offsetWidth - 8)) + 'px';
    tipEl.style.top = (above >= 8 ? above : r.bottom + 8) + 'px';
    tipEl.classList.add('show');
  }

  function tipHide() {
    clearTimeout(tipTimer);
    if (tipEl) tipEl.classList.remove('show');
    tipAnchor = null;
  }

  function bindTooltips() {
    const aim = (e) => {
      const a = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
      if (a === tipAnchor) return;
      tipHide();
      if (!a) return;
      tipAnchor = a;
      tipTimer = setTimeout(() => tipShow(a), 400);
    };
    document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') aim(e); }, true);
    document.documentElement.addEventListener('pointerleave', tipHide);
    document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('[data-tip]:focus-visible')) aim(e); }, true);
    document.addEventListener('focusout', tipHide, true);
    ['pointerdown', 'keydown', 'scroll'].forEach(t => window.addEventListener(t, tipHide, { capture: true, passive: true }));
  }
  bindTooltips();

  function bindLongPress(el, fn, ms = 600) {
    let timer = null;
    const clear = () => { clearTimeout(timer); timer = null; };
    el.addEventListener('pointerdown', () => { clear(); timer = setTimeout(() => { timer = null; fn(); }, ms); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, clear));
  }

  /** Shared performer info for the Spotlight and the palette model view:
   *  facts with birthday chip, bio with Read more, and the favorite note. */
  function buildPerformerInfo(container, p, name) {
    const key = nameKey(name);
    const facts = xel('div', 'pmv-xr-facts');
    const age = ageFrom(p.birthday);
    const ageBox = xel('div');
    ageBox.appendChild(xel('div', 'pmv-xr-label', 'Age'));
    ageBox.appendChild(xel('div', 'pmv-xr-age', age != null ? String(age) : '—'));
    const days = daysUntilBirthday(p.birthday);
    if (days != null && days <= 30) {
      ageBox.appendChild(xel('span', 'pmv-xr-chip', days === 0 ? 'Birthday today' : 'Birthday in ' + days + (days === 1 ? ' day' : ' days')));
    }
    facts.appendChild(ageBox);
    if (p.birthday || p.birthplace) {
      const born = xel('div');
      born.appendChild(xel('div', 'pmv-xr-label', 'Born'));
      if (p.birthday) born.appendChild(xel('div', 'pmv-xr-kv', formatBirthday(p.birthday)));
      if (p.birthplace) born.appendChild(xel('div', 'pmv-xr-kv-sub', p.birthplace));
      facts.appendChild(born);
    }
    if (p.scenes != null) {
      const sc = xel('div');
      sc.appendChild(xel('div', 'pmv-xr-label', 'Scenes'));
      sc.appendChild(xel('div', 'pmv-xr-kv', String(p.scenes)));
      facts.appendChild(sc);
    }
    container.appendChild(facts);

    if (p.bio) {
      const bio = xel('div', 'pmv-xr-bio clamp', p.bio);
      container.appendChild(bio);
      if (p.bio.length > 160) {
        const more = xel('button', 'pmv-xr-more', 'Read more');
        more.type = 'button';
        more.addEventListener('click', () => {
          const clamped = bio.classList.toggle('clamp');
          more.textContent = clamped ? 'Read more' : 'Show less';
          if (!clamped) { flagSet('xrayBioMore', 1); evaluateAchievements(); }
        });
        container.appendChild(more);
      }
    }

    const fav = favoritesMap()[key];
    const d = fav && settings.favBirthdays ? daysUntilBirthday(fav.birthday) : null;
    if (d != null && d <= 7) {
      container.appendChild(xel('span', 'pmv-fav-bday', d === 0 ? 'Birthday today' : 'Birthday in ' + d + (d === 1 ? ' day' : ' days')));
    }
  }

  /** Also in: other watched videos with this performer, as a strip with arrows.
   *  opts.current = true (Spotlight): skip the video being watched and feed the achievement counter. */
  function buildAlsoIn(container, name, opts = {}) {
    const key = nameKey(name);
    const here = location.pathname;
    const all = historyEntries()
      .filter(e => (e.performers || []).some(n => nameKey(n) === key) || String(e.title || '').toLowerCase().includes(key))
      .filter(e => !opts.current || String(e.url || '').replace(/^https?:\/\/[^/]+/, '') !== here)
      .sort((x, y) => (y.ts || 0) - (x.ts || 0));
    if (opts.current && all.length > flagGet('xrayMaxSeen', 0)) { flagSet('xrayMaxSeen', all.length); evaluateAchievements(); }
    if (!all.length) return;

    const head = xel('div', 'pmv-pal-also-head');
    head.appendChild(xel('div', 'pmv-xr-label', 'Also in'));
    const prev = xel('button', 'pmv-pal-also-arrow', '‹');
    const next = xel('button', 'pmv-pal-also-arrow', '›');
    prev.type = 'button';
    next.type = 'button';
    head.append(prev, next);
    container.appendChild(head);

    const row = xel('div', 'pmv-pal-also-row');
    const win = xel('div', 'pmv-pal-also');
    const track = xel('div', 'pmv-pal-also-track');
    all.forEach(e => {
      const cell = xel('div', 'pmv-pal-also-cell');
      const box = xel('div', 'box');
      const src = e.thumbnailUrl || e.thumb;
      if (src) {
        const im = document.createElement('img');
        im.alt = '';
        im.src = src;
        im.addEventListener('error', () => im.remove());
        box.appendChild(im);
      }
      cell.addEventListener('click', () => palGo('https://pmvhaven.com' + (e.url || videoPathFromApi(e) || '')));
      cell.append(box, xel('div', 't', historyTitle(e) || e.title || ''), xel('div', 'a', e.uploader || e.uploaderUsername || ''));
      track.appendChild(cell);
    });
    win.appendChild(track);
    const sync = () => {
      const max = win.scrollWidth - win.clientWidth;
      prev.disabled = win.scrollLeft <= 2;
      next.disabled = win.scrollLeft >= max - 2;
      win.classList.toggle('end', next.disabled);
    };
    const step = (d) => {
      const cell = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      win.scrollBy({ left: d * ((cell ? cell.offsetWidth : 0) + gap), behavior: 'smooth' });
    };
    prev.addEventListener('click', (ev) => { ev.stopPropagation(); step(-1); });
    next.addEventListener('click', (ev) => { ev.stopPropagation(); step(1); });
    win.addEventListener('scroll', sync, { passive: true });
    row.appendChild(win);
    container.appendChild(row);
    requestAnimationFrame(sync);
  }

  function renderXraySpotlight() {
    const card = xrayPaneCard || (xrayOverlay && xrayOverlay.querySelector('.pmv-xr-card'));
    if (!card) return;
    const list = xrayState.performers;
    const p = list[xrayState.index];
    const keepBody = card.querySelector('.pmv-xr-body');
    const keepThumbs = card.querySelector('.pmv-xr-thumbs');
    const keep = { body: keepBody ? keepBody.scrollTop : 0, thumbs: keepThumbs ? keepThumbs.scrollLeft : 0, thumbsTop: keepThumbs ? keepThumbs.scrollTop : 0 };
    card.textContent = '';
    if (!p) return;

    // Left: photos, flag, switcher
    const animPhoto = xrayState.animPhoto || 0;
    const animPerf = xrayState.animPerf || 0;
    xrayState.animPhoto = 0;
    xrayState.animPerf = 0;
    const side = xel('div', 'pmv-xr-side');
    side.appendChild(photoStage(p, animPhoto));
    const favHeart = xel('button', 'pmv-fav-heart' + (favoritesMap()[nameKey(p.name)] ? ' on' : ''));
    favHeart.type = 'button';
    favHeart.dataset.tip = favHeartTitle(p.name);
    favHeart.setAttribute('aria-label', favHeart.dataset.tip);
    favHeart.innerHTML = FAV_HEART;
    favHeart.addEventListener('click', () => { toggleFavorite(p); favHeart.dataset.tip = favHeartTitle(p.name); });
    favHeart.dataset.favName = p.name;
    side.appendChild(favHeart);
    const portraitFlag = flagEl(natOf(p), 'pmv-xr-flag');
    if (portraitFlag) side.appendChild(portraitFlag);
    if (list.length > 1) {
      const wrap = xel('div', 'pmv-xr-thumbs-wrap');
      const scroller = xel('div', 'pmv-xr-thumbs');
      const go = (d) => {
        const next = Math.max(0, Math.min(list.length - 1, xrayState.index + d));
        if (next === xrayState.index) return;
        xrayState.index = next;
        flagInc('xrayArrowSteps');
        evaluateAchievements();
        xrayState.animPerf = Math.sign(d);
        xrayState.bio = false;
        xrayState.wrong = false;
        renderXraySpotlight();
      };
      list.forEach((q, i) => {
        const t = avatarEl(q, 'pmv-xr-avatar pmv-xr-thumb' + (i === xrayState.index ? ' on' : ''));
        t.dataset.tip = q.name;
        if (isFavorite(q.name)) t.classList.add('is-fav');
        t.addEventListener('click', () => go(i - xrayState.index));
        scroller.appendChild(t);
      });
      const prevBtn = icoBtn('pmv-xr-tarrow prev', 'left', 14);
      prevBtn.setAttribute('aria-label', 'Previous performer');
      prevBtn.disabled = xrayState.index === 0;
      prevBtn.addEventListener('click', () => go(-1));
      const nextBtn = icoBtn('pmv-xr-tarrow next', 'right', 14);
      nextBtn.setAttribute('aria-label', 'Next performer');
      nextBtn.disabled = xrayState.index === list.length - 1;
      nextBtn.addEventListener('click', () => go(1));
      wrap.append(prevBtn, scroller, nextBtn);
      side.appendChild(wrap);
      // Centre the selected performer in the row
      const sel = scroller.children[xrayState.index];
      if (sel) {
        scroller.scrollLeft = sel.offsetLeft - scroller.clientWidth / 2 + sel.offsetWidth / 2;
        scroller.scrollTop = sel.offsetTop - scroller.clientHeight / 2 + sel.offsetHeight / 2;
      }
    }

    // Right: details
    const body = xel('div', 'pmv-xr-body');

    const head = xel('div', 'pmv-xr-head');
    const titles = xel('div', 'pmv-xr-titles');
    const nameEl = xel('div', 'pmv-xr-name', p.name);
    bindLongPress(nameEl, () => openNoteEditor(p.name));
    titles.appendChild(nameEl);
    const sub = xel('div', 'pmv-xr-sub');
    const natNow = natOf(p);
    if (natNow) {
      const natHit = xel('span', 'pmv-nat-hit');
      natHit.appendChild(xel('span', null, natNow));
      bindLongPress(natHit, () => openNatEditor(p.name, natNow));
      sub.appendChild(natHit);
    }
    const matchText = { exact: 'Exact match', alias: 'Alias match', guess: 'Best guess' }[p.matchKind] || 'Match';
    sub.appendChild(xel('span', 'pmv-xr-match ' + p.matchKind, matchText));
    titles.appendChild(sub);
    head.appendChild(titles);
    const close = icoBtn('pmv-xr-close', 'x');
    close.setAttribute('aria-label', 'Close spotlight');
    close.addEventListener('click', closeXraySpotlight);
    head.appendChild(close);
    body.appendChild(head);

    buildPerformerInfo(body, p, p.name);

    if (p.aliases && p.aliases.length) {
      const chips = xel('div', 'pmv-xr-chips');
      p.aliases.slice(0, 6).forEach(a => chips.appendChild(xel('span', null, a)));
      body.appendChild(chips);
    }

    if (settings.xrayHistory && settings.xrayShowSeen) buildAlsoIn(body, p.name, { current: true });

    // Wrong person: pick another ThePornDB candidate
    if (xrayState.wrong) {
      const others = (p.candidates || []).filter(c => c.id !== p.id);
      const wrap = xel('div', 'pmv-xr-cands');
      wrap.appendChild(xel('div', 'pmv-xr-label', others.length ? 'Pick the right one' : 'No other matches on ThePornDB'));
      others.forEach(c => {
        const row = xel('button', 'pmv-xr-cand');
        row.type = 'button';
        row.appendChild(avatarEl(c, 'pmv-xr-avatar pmv-xr-cand-img'));
        const t = xel('span', 'pmv-xr-cand-text');
        t.appendChild(xel('b', null, c.name));
        const bits = [natOf(c), c.birthday ? String(c.birthday).slice(0, 4) : null].filter(Boolean).join(' · ');
        t.appendChild(xel('small', null, bits || 'No details on file'));
        row.appendChild(t);
        row.addEventListener('click', () => pickCandidate(c));
        wrap.appendChild(row);
      });
      body.appendChild(wrap);
    }

    // Footer
    const foot = xel('div', 'pmv-xr-foot');
    const more = xel('button', 'pmv-xr-btn primary', 'More videos');
    more.type = 'button';
    more.dataset.tip = 'Browse videos with ' + p.name;
    more.addEventListener('click', () => {
      hideXray();
      openFloatSearch();
      openModelView(p.name, photosOf(p)[0] || p.image || null);
    });
    foot.append(more);
    if ((p.candidates || []).length > 1) {
      const wrong = xel('button', 'pmv-xr-link', xrayState.wrong ? 'Cancel' : 'Wrong person?');
      wrong.type = 'button';
      wrong.addEventListener('click', () => { xrayState.wrong = !xrayState.wrong; renderXraySpotlight(); });
      foot.appendChild(wrong);
    }
    const missing = xel('button', 'pmv-xr-link', 'Missing a model?');
    missing.type = 'button';
    missing.addEventListener('click', openXrayManual);
    foot.appendChild(missing);
    body.appendChild(foot);

    card.append(side, body);
    body.scrollTop = animPerf ? 0 : keep.body;
    const scrollerNow = card.querySelector('.pmv-xr-thumbs');
    if (scrollerNow) { scrollerNow.scrollLeft = keep.thumbs; scrollerNow.scrollTop = keep.thumbsTop; }
  }

  async function showXray() {
    if (!settings.xrayEnabled) return;
    if (!settings.tpdbToken) {
      showToast('Add a ThePornDB token in palette Settings first', 'alert');
      return;
    }

    const video = document.querySelector('video');
    if (!video || !video.paused) return;

    const overlay = ensureXrayOverlay();
    if (!overlay) return;

    const reqId = ++xrayRequestId;
    xrayState = { performers: [], index: 0, bio: false, wrong: false, key: currentVideoKey() };
    overlay.classList.remove('spotlight');
    overlay.classList.add('show');
    setXrayShade(true);
    renderXrayPill();
    setXrayNote('Looking up performers…');

    const names = extractCandidateNames();
    if (!names.length) {
      if (reqId === xrayRequestId) {
        setXrayNote('');
        xrayState.done = true;
        xrayState.reason = 'tags';
        renderXrayPill();
        try { flagSet('xrayEmpty', 1); evaluateAchievements(); } catch (_) {}
      }
      return;
    }

    let done = 0;
    const results = await mapLimit(names, settings.xrayConcurrency, async (n) => {
      const r = await lookupPerformer(n);
      if (reqId === xrayRequestId) setXrayNote(`Looking up performers… ${++done} / ${names.length}`);
      return r;
    });
    if (reqId !== xrayRequestId) return; // superseded, or the video started again

    const seen = new Set();
    const unique = [];
    for (const p of results) {
      if (!p) continue;
      const k = nameKey(p.name);
      if (seen.has(k)) continue;
      seen.add(k);
      unique.push(p);
    }

    sortFavsFirst(unique);
    if (unique.length > 1 && isFavorite(unique[0].name)) flagSet('favFrontRow', 1);
    if (unique.length > 1 && unique.every(p => isFavorite(p.name))) flagSet('favFullHouse', 1);
    if (!unique.length) {
      setXrayNote('');
      xrayState.done = true;
      xrayState.reason = 'match';
      renderXrayPill();
      try { flagSet('xrayEmpty', 1); evaluateAchievements(); } catch (_) {}
      return;
    }

    try {
      flagSet('xraySuccess', 1);
      if (unique.length >= 3) flagSet('xrayCast3', 1);
      flagSet('xrayMaxCast', Math.max(flagGet('xrayMaxCast', 0), unique.length));
      const countries = new Set(flagGet('xrayCountries', []));
      unique.forEach(p => natTokens(natOf(p)).map(flagCode).forEach(c => { if (c) countries.add(c); }));
      flagSet('xrayCountries', [...countries]);
      if (unique.some(p => { const d = daysUntilBirthday(p.birthday); return d != null && d <= 7; })) flagSet('xrayBirthdaySoon', 1);
      evaluateAchievements();
    } catch (_) {}

    xrayState.performers = unique;
    xrayState.done = true;
    setXrayNote('');
    renderXrayPill();
    recordAppearance(unique.map(p => p.name));
    if (settings.xrayAutoSpotlight && (!settings.favOnly || unique.some(p => isFavorite(p.name)))) openXraySpotlight();
    console.log(`[PMV X-Ray] Showing ${unique.length} performer(s) from ${names.length} name(s):`, unique.map(p => p.name));
  }

  /** Shade under the seekbar: on while X-Ray is up; hovering the player adds it through CSS. */
  function setXrayShade(on) {
    document.querySelectorAll('.pmv-xr-box').forEach(b => b.classList.toggle('pmv-xr-shade-on', !!on));
  }

  /** Downloads lookups, watched history and picks as one JSON file. */
  function exportXrayData() {
    const data = {
      exportedAt: new Date().toISOString(),
      version: VERSION,
      cache: GM_getValue(XRAY_CACHE_KEY, {}),
      appearances: GM_getValue(XRAY_APPEAR_KEY, {}),
      picks: GM_getValue(XRAY_PICKS_KEY, {}),
      favorites: GM_getValue(XRAY_FAV_KEY, {}),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pmv-xray-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('X-Ray data exported', 'download');
  }

  /** Manual add, in the spotlight: 1 type, 2 search, 3 results, 4 match. */
  function openXrayManual() {
    if (!xrayOverlay) return;
    xrayState.manual = { step: 1, query: '', results: [], picked: null, error: '' };
    xrayOverlay.classList.add('spotlight');
    renderXrayManual();
  }

  function closeXrayManual() {
    xrayState.manual = null;
    if (xrayState.performers.length) renderXraySpotlight();
    else closeXraySpotlight();
  }

  async function searchXrayManual() {
    const m = xrayState.manual;
    if (!m) return;
    if (!settings.tpdbToken) {
      m.error = 'Add a ThePornDB token in palette Settings first';
      m.step = 1;
      return renderXrayManual();
    }
    m.step = 2;
    m.error = '';
    renderXrayManual();
    const hit = await lookupPerformer(m.query);
    if (xrayState.manual !== m) return;
    m.results = hit ? (hit.candidates && hit.candidates.length ? hit.candidates : [hit]) : [];
    m.step = 3;
    renderXrayManual();
  }

  function removeXrayManualName(i) {
    const key = currentVideoKey();
    const list = manualNamesFor(key).slice();
    if (!(i >= 0 && i < list.length)) return;
    list.splice(i, 1);
    setManualNames(key, list);
    renderXrayManual();
  }

  /** Saves the match the same way Wrong person? does, and adds the name to this video. */
  function confirmXrayManual() {
    const m = xrayState.manual;
    const c = m && m.picked;
    if (!c) return;
    const key = nameKey(m.query);
    const picks = GM_getValue(XRAY_PICKS_KEY, {});
    picks[key] = c.id;
    GM_setValue(XRAY_PICKS_KEY, picks);
    const videoKey = currentVideoKey();
    const list = manualNamesFor(videoKey);
    if (videoKey && !list.some(n => nameKey(n) === key)) setManualNames(videoKey, [...list, m.query]);
    const hit = { ...c, queryKey: key, candidates: m.results };
    xrayState.performers = [...xrayState.performers.filter(p => p.queryKey !== key), hit];
    xrayState.index = xrayState.performers.length - 1;
    xrayState.manual = null;
    xrayState.done = true;
    xrayState.bio = false;
    xrayState.wrong = false;
    flagInc('xrayPicks');
    evaluateAchievements();
    renderXrayPill();
    renderXraySpotlight();
    showToast('Added ' + c.name, 'user');
  }

  function renderXrayManual() {
    if (!xrayOverlay) return;
    const m = xrayState.manual;
    const card = xrayOverlay.querySelector('.pmv-xr-card');
    if (!m || !card) return;
    card.textContent = '';
    const wrap = xel('div', 'pmv-xr-manual');

    const head = xel('div', 'pmv-xr-manual-head');
    head.appendChild(xel('div', 'pmv-xr-manual-title', 'Add a model by hand'));
    const close = xel('button', 'pmv-xr-link', 'Close');
    close.type = 'button';
    close.addEventListener('click', closeXrayManual);
    head.appendChild(close);
    wrap.appendChild(head);

    const bar = xel('div', 'pmv-xr-steps');
    ['Type', 'Search', 'Results', 'Match'].forEach((label, i) => {
      const cls = m.step === i + 1 ? ' on' : (m.step > i + 1 ? ' done' : '');
      bar.appendChild(xel('span', 'pmv-xr-step' + cls, (i + 1) + ' · ' + label));
    });
    wrap.appendChild(bar);

    if (m.step === 1) {
      const row = xel('div', 'pmv-xr-manual-in');
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'pmv-xr-input';
      input.placeholder = 'Performer name';
      input.maxLength = 60;
      input.value = m.query || '';
      const go = xel('button', 'pmv-xr-btn primary', 'Search');
      go.type = 'button';
      const run = () => {
        m.query = input.value.replace(/\s+/g, ' ').trim();
        if (!m.query) { m.error = 'Type a name first'; return renderXrayManual(); }
        searchXrayManual();
      };
      go.addEventListener('click', run);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } });
      row.append(input, go);
      wrap.appendChild(row);
      wrap.appendChild(xel('div', 'pmv-xr-hint', 'Type the name as ThePornDB spells it. You pick the right person from the results.'));
      if (m.error) wrap.appendChild(xel('div', 'pmv-xr-err', m.error));
      const added = manualNamesFor(currentVideoKey());
      if (added.length) {
        wrap.appendChild(xel('div', 'pmv-xr-label', 'Added for this video'));
        const chips = xel('div', 'pmv-xr-chips');
        added.forEach((n, i) => {
          const chip = xel('span', 'pmv-xr-chip', n);
          const rm = icoBtn('pmv-xr-link', 'x', 12);
          rm.setAttribute('aria-label', 'Remove ' + n);
          rm.addEventListener('click', () => removeXrayManualName(i));
          chip.appendChild(rm);
          chips.appendChild(chip);
        });
        wrap.appendChild(chips);
        wrap.appendChild(xel('div', 'pmv-xr-hint', 'Saved for this video. Changes apply on the next pause.'));
      }
      setTimeout(() => input.focus(), 0);
    } else if (m.step === 2) {
      wrap.appendChild(xel('div', 'pmv-xr-hint', 'Searching ThePornDB for “' + m.query + '”…'));
    } else if (m.step === 3) {
      if (!m.results.length) {
        wrap.appendChild(xel('div', 'pmv-xr-hint', 'No results for “' + m.query + '”.'));
      } else {
        wrap.appendChild(xel('div', 'pmv-xr-label', m.results.length + (m.results.length === 1 ? ' result' : ' results') + ' · pick the right one'));
        const list = xel('div', 'pmv-xr-cands');
        m.results.forEach(c => {
          const row = xel('button', 'pmv-xr-cand');
          row.type = 'button';
          row.appendChild(avatarEl(c, 'pmv-xr-avatar pmv-xr-cand-img'));
          const txt = xel('span', 'pmv-xr-cand-text');
          txt.appendChild(xel('b', null, c.name));
          const bits = [natOf(c), c.birthday ? String(c.birthday).slice(0, 4) : null].filter(Boolean).join(' · ');
          txt.appendChild(xel('small', null, bits || 'No details on file'));
          row.appendChild(txt);
          row.addEventListener('click', () => { m.picked = c; m.step = 4; renderXrayManual(); });
          list.appendChild(row);
        });
        wrap.appendChild(list);
      }
      const again = xel('button', 'pmv-xr-link', 'Try another name');
      again.type = 'button';
      again.addEventListener('click', () => { m.step = 1; m.results = []; renderXrayManual(); });
      wrap.appendChild(again);
    } else if (m.step === 4 && m.picked) {
      const c = m.picked;
      const match = xel('div', 'pmv-xr-match');
      match.appendChild(avatarEl(c, 'pmv-xr-avatar pmv-xr-match-img'));
      const txt = xel('div', 'pmv-xr-match-text');
      txt.appendChild(xel('b', null, c.name));
      const bits = [natOf(c), c.birthday ? String(c.birthday).slice(0, 4) : null, c.scenes ? c.scenes + ' scenes' : null].filter(Boolean).join(' · ');
      txt.appendChild(xel('small', null, bits || 'No details on file'));
      txt.appendChild(xel('small', null, 'Matched for “' + m.query + '”'));
      match.appendChild(txt);
      wrap.appendChild(match);
      const actions = xel('div', 'pmv-xr-manual-actions');
      const ok = xel('button', 'pmv-xr-btn primary', 'Confirm match');
      ok.type = 'button';
      ok.addEventListener('click', confirmXrayManual);
      const back = xel('button', 'pmv-xr-link', 'Back to results');
      back.type = 'button';
      back.addEventListener('click', () => { m.step = 3; m.picked = null; renderXrayManual(); });
      actions.append(ok, back);
      wrap.appendChild(actions);
    }
    card.appendChild(wrap);
  }

  const XRAY_FAV_KEY = 'xrayFavorites';
  const FAV_HEART = '<svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
  let favState = null; // { key, performers, favs } for the video on screen

  function favoritesMap() { return GM_getValue(XRAY_FAV_KEY, {}); }
  function isFavorite(name) { return !!favoritesMap()[nameKey(name)]; }
  function favCount() { return Object.keys(favoritesMap()).length; }
  function favNotesCount() { const m = favoritesMap(); return Object.keys(m).filter(k => String(m[k].note || '').trim()).length; }
  function favBirthdaySoon() {
    return Object.values(favoritesMap()).some(f => { const d = daysUntilBirthday(f.birthday); return d != null && d <= 7; });
  }
  function favVideoCount() {
    const fav = new Set(Object.keys(favoritesMap()));
    const appear = GM_getValue(XRAY_APPEAR_KEY, {});
    return Object.keys(appear).filter(k => (appear[k].performers || []).some(n => fav.has(nameKey(n)))).length;
  }
  function sortFavsFirst(list) {
    if (settings.favFirst) list.sort((a, b) => Number(isFavorite(b.name)) - Number(isFavorite(a.name)));
  }

  function addFavorite(p) {
    const favs = favoritesMap();
    const k = nameKey(p.name);
    favs[k] = { name: p.name, slug: p.slug || null, birthday: p.birthday || null, image: p.image || null,
      images: (p.images || []).slice(0, 3), note: '', added: Date.now() };
    GM_setValue(XRAY_FAV_KEY, favs);
    if ((flagGet('favUnfav', []) || []).includes(k)) flagSet('favRefav', 1);
    showToast('Added ' + p.name + ' to favorites', 'heart');
  }

  function removeFavorite(key) {
    const favs = favoritesMap();
    const f = favs[key];
    if (!f) return;
    delete favs[key];
    GM_setValue(XRAY_FAV_KEY, favs);
    const un = flagGet('favUnfav', []) || [];
    if (!un.includes(key)) flagSet('favUnfav', [...un, key]);
    showToast('Removed ' + f.name + ' from favorites', 'heart');
  }

  function toggleFavorite(p) {
    if (isFavorite(p.name)) removeFavorite(nameKey(p.name)); else addFavorite(p);
    evaluateAchievements();
    renderFavCue();
    renderXraySpotlight();
  }

  function setFavoriteNote(name, note) {
    const favs = favoritesMap();
    const k = nameKey(name);
    if (!favs[k]) return;
    favs[k].note = String(note || '').replace(/\s+/g, ' ').trim().slice(0, 280);
    GM_setValue(XRAY_FAV_KEY, favs);
    evaluateAchievements();
  }

  /** The corner cue: shown while the video has a favorite. It does not name anyone. */
  const FAV_CUE_MS = 10000;      // the cue leaves on its own after this long
  let favCueTimer = null;       // hides the cue
  let favBeatTimer = null;      // repeats the heartbeat sound while the cue is up

  /** Heartbeat sound: a lub-dub on each cycle of the pmvFavBeat animation (pulses at 14% and 42% of 1.4s). */
  function favThump(ctx, t, level) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.5 * level, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  function playFavBeat() {
    if (!settings.favSound) return;
    const ctx = ensureMetroAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    favThump(ctx, t0 + 0.196, 1);
    favThump(ctx, t0 + 0.588, 0.7);
  }

  function startFavBeat() {
    stopFavBeat();
    playFavBeat();
    favBeatTimer = setInterval(playFavBeat, 1400);
  }

  function stopFavBeat() {
    if (favBeatTimer) clearInterval(favBeatTimer);
    favBeatTimer = null;
  }

  /** Closes the cue for this video: the X button, or the time limit. */
  function dismissFavCue() {
    if (favState) favState.cueDismissed = true;
    renderFavCue();
  }

  function renderFavCue() {
    if (!xrayOverlay) return;
    const cue = xrayOverlay.querySelector('.pmv-fav-cue');
    if (favState && favState.performers) favState.favs = favState.performers.map((p, i) => ({ i, p })).filter(x => isFavorite(x.p.name));
    const on = !!(settings.favCue && favState && !favState.cueDismissed && favState.key === currentVideoKey() && favState.favs.length);
    const wasOn = xrayOverlay.classList.contains('fav-on');
    xrayOverlay.classList.toggle('fav-on', on);
    if (on && !wasOn) {
      clearTimeout(favCueTimer);
      favCueTimer = setTimeout(dismissFavCue, FAV_CUE_MS);
      startFavBeat();
    } else if (!on) {
      clearTimeout(favCueTimer);
      favCueTimer = null;
      stopFavBeat();
    }
    if (!cue) return;
    cue.hidden = !on;
    if (!on) { cue.textContent = ''; return; }
    cue.innerHTML = '<span class="pmv-fav-ring">' + FAV_HEART + '</span><span class="pmv-fav-cue-text"><b></b><small>FAVORITE</small></span>'
      + '<button type="button" class="pmv-fav-x" aria-label="Dismiss favorite cue" data-tip="Dismiss">' + palSvg('x', 14) + '</button>';
    cue.querySelector('b').textContent = favState.favs.length > 1 ? 'Favorites on screen!' : 'Favorite on screen!';
  }

  /** Runs the lookup as the video starts, so the cue is ready during playback. Cached names cost no request. */
  async function prefetchXray(key) {
    if (!settings.xrayEnabled || !settings.tpdbToken || !key) { favState = null; renderFavCue(); return; }
    const ov = ensureXrayOverlay();
    if (!ov) return;
    const names = extractCandidateNames();
    if (!names.length) return;
    const results = await mapLimit(names, settings.xrayConcurrency, (n) => lookupPerformer(n));
    if (currentVideoKey() !== key) return;
    const seen = new Set();
    const performers = [];
    for (const p of results) {
      if (!p) continue;
      const k = nameKey(p.name);
      if (seen.has(k)) continue;
      seen.add(k);
      performers.push(p);
    }
    sortFavsFirst(performers);
    favState = { key, performers, favs: [] };
    renderFavCue();
    if (favState.favs.length) {
      if (!flagGet('favSpotted', 0)) flagSet('favSpotted', 1);
      if (performers.length > 1 && isFavorite(performers[0].name)) flagSet('favFrontRow', 1);
      if (!achSession.favKeys) achSession.favKeys = new Set();
      achSession.favKeys.add(key);
    }
    evaluateAchievements();
  }

  /** Cue click: opens the spotlight on the first favorite in the video. */
  function openFavoriteSpotlight() {
    if (!xrayOverlay || !favState || favState.key !== currentVideoKey() || !favState.favs.length) return;
    xrayState = { performers: favState.performers, index: favState.favs[0].i, bio: false, wrong: false, key: favState.key, done: true };
    xrayOverlay.classList.add('show', 'spotlight');
    renderXrayPill();
    renderXraySpotlight();
  }

  /** Set when the tab becomes visible again, so the resume of a paused video leaves X-Ray open. */
  let tabResumeUntil = 0;

  function hideXray() {
    if (xrayOverlay) {
      xrayOverlay.classList.remove('show', 'spotlight');
      setXrayNote('');
    }
    setXrayShade(false);
    xrayRequestId++; // cancel any in-flight lookup
    xrayState = { performers: [], index: 0, bio: false, wrong: false, key: null };
    renderXrayPill();
  }

