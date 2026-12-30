  // ---- Actions --------------------------------------------------------------

  function palGo(url) {
    closeFloatSearch();
    window.open(url, '_blank', 'noopener');
  }


  function openModelView(name, image) {
    touchRecentModel(name, image);
    PAL.modelView = { name, image: image || null };
    PAL.historyView = false;
    PAL.tagView = null;
    PAL.mode = '@';
    PAL.input.value = name;
    PAL.touched = false;
    PAL.videos = [];
    PAL.alsoPage = 0;
    palModeUi(palParse(PAL.input.value));
    palFetchModelVideos(true);
    palRender(false);
  }

  function openHistoryView() {
    PAL.historyView = true;
    PAL.watchLaterView = false;
    PAL.favoritesView = false;
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.musicView = null;
    PAL.mode = '';
    PAL.input.value = '';
    PAL.touched = false;
    PAL.historyFilter = PAL.historyFilter || 'all';
    palModeUi(palParse(''));
    palRender(false);
    syncSiteHistoryIntoPalette();
    if (!PAL.historyBulkDone && !PAL.historyBulkHydrating) hydrateHistoryBulk();
  }

  function isWatchLater(id) {
    return !!(id && PAL.watchLaterIds[String(id)]);
  }

  function setWatchLaterMembership(list) {
    const ids = {};
    (list || []).forEach(v => {
      if (v && v._id) ids[String(v._id)] = true;
    });
    // Keep previously known ids when appending pages
    PAL.watchLaterIds = Object.assign({}, PAL.watchLaterIds, ids);
  }

  /** Readable text for a PMVHaven API error, by the status codes in the OpenAPI spec. */
  function apiErrorMessage(err, hasKey = true) {
    const st = err && err.status;
    const serverMsg = String((err && err.data && (err.data.message || err.data.statusMessage)) || (err && err.message) || '');
    if (st === 401) return hasKey ? 'PMVHaven rejected the API key (401). Check it at pmvhaven.com/api-keys.' : 'Sign in to PMVHaven or add an API key in Settings.';
    if (st === 403) return 'PMVHaven refused the request (403): ' + (serverMsg || 'permission denied');
    if (st === 404) return 'Not found on PMVHaven (404).';
    if (st === 400) return 'PMVHaven rejected the request (400): ' + (serverMsg || 'bad request');
    if (st === 429) return 'PMVHaven rate limit reached (429). Wait a minute and try again.';
    if (st >= 500) return 'PMVHaven server error (' + st + '). Try again later.';
    if (err && err.name === 'TypeError') return "Can't reach PMVHaven. Check your connection.";
    return 'PMVHaven request failed' + (serverMsg ? ': ' + serverMsg : '.');
  }

  function pmvAuthHint() {
    const key = String(settings.pmvApiKey || '').trim();
    if (!key) return 'Set a PMVHaven API key in Settings → API keys (site requires a key for Watch Later).';
    return 'PMVHaven API key was rejected — check it in Settings → API keys.';
  }

  /** Normalize a video object from WL list responses. */
  function normalizeWatchLaterVideo(v) {
    if (!v) return null;
    // Some responses wrap as { video: {...} }
    if (v.video && (v.video._id || v.video.oldId)) v = v.video;
    if (!v._id && v.oldId) v = Object.assign({}, v, { _id: v.oldId });
    return v && v._id ? v : null;
  }

  /** GET /user/watch-later — API key required by the server. */
  function fetchWatchLater(reset) {
    const page = reset ? 1 : PAL.watchLaterPage + 1;
    PAL.watchLaterLoading = true;
    PAL.watchLaterError = false;
    return siteApiFetch('/api/user/watch-later?page=' + page + '&limit=32')
      .then(j => {
        const raw = Array.isArray(j && j.videos) ? j.videos
          : (Array.isArray(j && j.data) ? j.data : []);
        const list = raw.map(normalizeWatchLaterVideo).filter(Boolean);
        PAL.watchLater = reset ? list : PAL.watchLater.concat(list.filter(v => !PAL.watchLater.some(x => String(x._id) === String(v._id))));
        // Rebuild membership from full list on reset so removals stick
        if (reset) {
          PAL.watchLaterIds = {};
        }
        setWatchLaterMembership(PAL.watchLater);
        PAL.watchLaterPage = page;
        const pag = (j && j.pagination) || {};
        PAL.watchLaterHasNext = !!(pag.hasNext || pag.hasMore
          || (pag.totalPages != null && page < pag.totalPages));
        PAL.watchLaterLoading = false;
        if (PAL.watchLaterView || !PAL.mode) palRender(true);
        return list;
      })
      .catch(err => {
        PAL.watchLaterLoading = false;
        PAL.watchLaterError = true;
        const st = err && err.status;
        if (st === 401 || st === 403 || /api key|auth|401|403/i.test(String(err && err.message || ''))) {
          if (PAL.watchLaterView) showToast(pmvAuthHint(), 'alert');
        }
        if (PAL.watchLaterView || !PAL.mode) palRender(true);
        return [];
      });
  }

  function openWatchLaterView() {
    PAL.watchLaterView = true;
    PAL.historyView = false;
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.musicView = null;
    PAL.mode = '';
    PAL.input.value = '';
    PAL.touched = false;
    palModeUi(palParse(''));
    palRender(false);
    fetchWatchLater(true);
  }

  function watchLaterApiId(videoOrId) {
    if (videoOrId && typeof videoOrId === 'object') {
      return String(videoOrId._id || videoOrId.oldId || '');
    }
    return String(videoOrId || '');
  }

  function toggleWatchLater(videoOrId) {
    const id = watchLaterApiId(videoOrId);
    if (!id) return Promise.resolve();
    const on = isWatchLater(id);
    const method = on ? 'DELETE' : 'POST';
    // The site's own route: POST/DELETE /api/user/watch-later/{id}, session cookie, no body
    return siteApiFetch('/api/user/watch-later/' + encodeURIComponent(id), { method, auth: false, noBody: true })
      .then(() => {
        if (on) {
          delete PAL.watchLaterIds[id];
          PAL.watchLater = PAL.watchLater.filter(v => String(v._id) !== id && String(v.oldId || '') !== id);
          sfx('cut');
          showToast('Removed from Watch Later', 'clock', { undo: () => toggleWatchLater(videoOrId) });
        } else {
          PAL.watchLaterIds[id] = true;
          sfx('link');
          showToast('Added to Watch Later', 'clock');
          // Prefer optimistic membership; refresh list for full metadata
          fetchWatchLater(true);
        }
        palRender(true);
      })
      .catch(err => {
        showToast(apiErrorMessage(err, !!String(settings.pmvApiKey || '').trim()), 'alert');
      });
  }

  function isVideoFavorite(id) {
    return !!(id && PAL.favoriteIds[String(id)]);
  }

  function setFavoriteMembership(list) {
    const ids = {};
    (list || []).forEach(v => {
      if (v && v._id) ids[String(v._id)] = true;
    });
    PAL.favoriteIds = Object.assign({}, PAL.favoriteIds, ids);
  }

  /** GET /user/favorites — session cookie; response uses { favorites: [...] }. */
  function fetchFavorites(reset) {
    if (PAL.favoritesLoading) return Promise.resolve(PAL.favorites);
    const page = reset ? 1 : PAL.favoritesPage + 1;
    PAL.favoritesLoading = true;
    PAL.favoritesError = false;
    return siteApiFetch('/api/user/favorites?page=' + page + '&limit=32&sortBy=added&sortOrder=desc', { auth: false })
      .then(j => {
        const raw = Array.isArray(j && j.favorites) ? j.favorites
          : (Array.isArray(j && j.videos) ? j.videos
            : (Array.isArray(j && j.data) ? j.data : []));
        const list = raw.map(normalizeWatchLaterVideo).filter(Boolean);
        PAL.favorites = reset ? list : PAL.favorites.concat(list.filter(v => !PAL.favorites.some(x => String(x._id) === String(v._id))));
        if (reset) PAL.favoriteIds = {};
        setFavoriteMembership(PAL.favorites);
        PAL.favoritesPage = page;
        PAL.favoritesFetched = true;
        const pag = (j && j.pagination) || {};
        PAL.favoritesHasNext = !!(pag.hasNext || pag.hasMore
          || (pag.totalPages != null && page < pag.totalPages)
          || (pag.total != null && PAL.favorites.length < pag.total));
        PAL.favoritesLoading = false;
        if (PAL.favoritesView || !PAL.mode) palRender(true);
        return list;
      })
      .catch(() => {
        PAL.favoritesLoading = false;
        PAL.favoritesError = true;
        PAL.favoritesFetched = true; // stop home-screen refetch storm
        if (PAL.favoritesView || !PAL.mode) palRender(true);
        return [];
      });
  }

  function openFavoritesView() {
    PAL.favoritesView = true;
    PAL.watchLaterView = false;
    PAL.historyView = false;
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.musicView = null;
    PAL.mode = '';
    PAL.input.value = '';
    PAL.touched = false;
    PAL.openFlyoutId = null;
    palModeUi(palParse(''));
    palRender(false);
    fetchFavorites(true);
  }

  function toggleVideoFavorite(videoOrId) {
    const id = watchLaterApiId(videoOrId);
    if (!id) return Promise.resolve();
    const on = isVideoFavorite(id);
    // Site route: PUT /api/videos/{id}/favorite  body {"action":"favorite"|"unfavorite"}
    return siteApiFetch('/api/videos/' + encodeURIComponent(id) + '/favorite', {
      method: 'PUT',
      auth: false,
      body: JSON.stringify({ action: on ? 'unfavorite' : 'favorite' }),
    })
      .then(j => {
        const favorited = j && j.video && typeof j.video.isFavorited === 'boolean'
          ? j.video.isFavorited
          : !on;
        if (!favorited) {
          delete PAL.favoriteIds[id];
          PAL.favorites = PAL.favorites.filter(v => String(v._id) !== id && String(v.oldId || '') !== id);
          sfx('unfav');
          showToast('Removed from favorites', 'heart', { undo: () => toggleVideoFavorite(videoOrId) });
        } else {
          PAL.favoriteIds[id] = true;
          sfx('fav');
          showToast('Added to favorites', 'heart');
          fetchFavorites(true);
        }
        palRender(true);
      })
      .catch(err => {
        showToast(apiErrorMessage(err, !!String(settings.pmvApiKey || '').trim()), 'alert');
      });
  }

  function openModelsMode() {
    PAL.modelView = null;
    PAL.historyView = false;
    PAL.watchLaterView = false;
    PAL.tagView = null;
    PAL.mode = '@';
    PAL.input.value = '';
    PAL.modelFilter = 'recent';
    palModeUi({ prefix: '@', text: '' });
    palRender(false);
  }

  function palSelectKey(key) {
    const i = PAL.rows.findIndex(r => !r.skip && palKey(r) === key);
    if (i >= 0) palSelect(i, true);
  }

  /** Opens a page of the ">" mode: settings, font or ach. */
  function palOpenView(view) {
    PAL.mode = '>';
    PAL.view = view;
    PAL.input.value = '';
    palOnInput();
    if (view === 'font') palSelectKey('set:font:' + settings.fontFamily);
    if (view === 'logo') { Object.keys(LOGO_FONTS).forEach(loadLogoFont); palSelectKey('set:logo:' + settings.logoFont); }
    if (view === 'settings') palStep(1); // past Back
  }

  /** One page back, to the row that opened it. */
  function palLeaveView() {
    const from = PAL.view;
    PAL.view = ['font', 'logo'].includes(from) ? 'settings' : null;
    palRender(false);
    palSelectKey(from === 'font' ? 'set:fontFamily' : from === 'logo' ? 'set:logoFont' : 'view:' + (from === 'ach' ? 'Achievements' : 'Settings'));
  }

  function palActivate() {
    const r = PAL.rows[PAL.index];
    if (!r || r.skip) return;
    switch (r.t) {
      case 'view':
        if (r.id === 'watched') return openHistoryView();
        return palOpenView(r.id);
      case 'back': return palLeaveView();
      case 'set': {
        const it = r.item;
        const field = PAL.list.querySelector('.pmv-pal-row.sel .ds-row-end input');
        if (it.t === 'bool') return save(it.k, !settings[it.k]);
        if (it.t === 'enum' || it.t === 'color') return palNudge(it, 1, true);
        if (it.t === 'act') return it.run();
        if (it.t === 'page') return palOpenView(it.view);
        if (it.t === 'text') return field.focus();
        if (it.t === 'custom') return field.click();
        return;
      }
      case 'video': return palGo(palVideoUrl(r.v));
      case 'hist': return palGo('https://pmvhaven.com' + r.url);
      case 'tag': {
        PAL.tagView = String(r.tag).toLowerCase();
        PAL.modelView = null;
        PAL.musicView = null;
        PAL.historyView = false;
        PAL.mode = '#';
        PAL.input.value = String(r.tag).replace(/^#/, '');
        PAL.touched = false;
        PAL.videos = [];
        palModeUi(palParse(PAL.input.value));
        palFetch(true);
        palRender(false);
        return;
      }
      case 'music':
        return openMusicView(r.artist, r.song);
      case 'recent':
      case 'search':
        palRemember(r.q);
        PAL.input.value = r.q;
        PAL.mode = '';
        PAL.historyView = false;
        PAL.watchLaterView = false;
        palOnInput();
        return;
      case 'cmd':
        closeFloatSearch(); try { r.run(); } catch (_) {} return;
      case 'model': return openModelView(r.name, r.image);
      case 'more':
        if (r.kind === 'history') return openHistoryView();
        if (r.kind === 'watchlater') return openWatchLaterView();
        if (r.kind === 'favorites') return openFavoritesView();
        return openModelsMode();
    }
  }

