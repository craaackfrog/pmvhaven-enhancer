  // ---- Footer ---------------------------------------------------------------

  function palFoot(r) {
    const f = PAL.foot;
    if (!f) return;
    const label = r && !r.skip ? palActLabel(r) : '';
    const left = [[['↑', '↓'], 'Move']];
    if (palAdjustable(r) && !PAL.input.value) left.push([['←', '→'], 'Change']);
    if (label) left.push([['Enter'], label]);
    const nested = PAL.mode || PAL.historyView || PAL.watchLaterView || PAL.favoritesView;
    DS.footer(f, left, [[['Esc'], PAL.input.value ? 'Clear' : nested ? 'Back' : 'Close']]);
  }

  function palModeUi(p) {
    const prefix = p.prefix || PAL.mode || '';
    if (prefix && PAL.mode !== prefix) PAL.mode = prefix;
    const label = { '/': 'Search', '>': 'Commands', '@': 'Models', '#': 'Tags', '~': 'Music' }[prefix] || '';
    const page = prefix === '>' && (PAL.view === 'ach' || !(PAL.input && PAL.input.value)) && { settings: 'Settings', font: 'Site font', logo: 'Logo font', ach: 'Achievements' }[PAL.view];
    PAL.chip.textContent = page || label;
    PAL.chip.hidden = !label;
    // Hide the quick-prefix buttons once a mode is active or the user is typing
    PAL.prefixRow.hidden = !!(PAL.mode || (PAL.input && PAL.input.value));
    const icon = page ? (PAL.view === 'ach' ? TROPHY_ICON : TOAST_ICONS.sliders) : { '/': 'search', '>': 'cmd', '@': 'at', '#': 'tag', '~': 'music' }[prefix] || 'search';
    PAL.modeIco.textContent = '';
    PAL.modeIco.appendChild(palIcon(icon, 18));
  }

  function openMusicView(artist, song) {
    const a = String(artist || '').trim();
    const s = String(song || '').trim();
    PAL.musicView = { artist: a, song: s };
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.historyView = false;
    PAL.mode = '~';
    PAL.input.value = [a, s].filter(Boolean).join(' - ');
    PAL.touched = false;
    PAL.videos = [];
    palModeUi(palParse(PAL.input.value));
    if (a || s) palFetchMusic(true);
    else palFetchMusicPopular();
    palRender(false);
  }

  // ---- Input and data -------------------------------------------------------

  function palOnInput() {
    PAL.touched = false;
    // Typing exits special views unless we're still in @ with the same model name
    const p = palParse(PAL.input.value);
    // Typing filters History / Watch Later; a mode prefix exits them
    if (PAL.historyView && p.prefix) PAL.historyView = false;
    if (PAL.watchLaterView && p.prefix) PAL.watchLaterView = false;
    if (PAL.modelView) {
      const same = nameKey(PAL.modelView.name) === nameKey(p.text) && (p.prefix === '@' || !p.prefix);
      if (!same) {
        PAL.modelView = null;
      }
    }
    if (p.prefix !== '#') PAL.tagView = null;
    if (p.prefix === '~') {
      // Keep musicView in sync with the typed Artist - Song text
      const parsed = parseMusicQuery(p.text);
      if (parsed.artist || parsed.song) PAL.musicView = parsed;
    } else if (PAL.musicView && p.prefix !== '~') {
      PAL.musicView = null;
    }
    palModeUi(p);
    clearTimeout(PAL.timer);
    if (PAL.modelView) {
      PAL.timer = setTimeout(() => palFetchModelVideos(true), 220);
      palRender(false);
      return;
    }
    if (PAL.musicView || p.prefix === '~') {
      if (p.text || (PAL.musicView && (PAL.musicView.artist || PAL.musicView.song))) {
        PAL.timer = setTimeout(() => palFetchMusic(true), 220);
      } else {
        PAL.vReq++;
        PAL.videos = [];
        PAL.vLoading = false;
        PAL.vError = false;
        if (!PAL.musicPopular) palFetchMusicPopular();
      }
      palRender(false);
      return;
    }
    const freeSearch = !p.prefix || p.prefix === '/' || p.prefix === '#';
    const wantsVideos = (p.prefix === '/' || !p.prefix) && p.text;
    if (!wantsVideos) {
      PAL.vReq++;
      if (!p.prefix || p.prefix === '/') {
        if (!p.text) {
          PAL.videos = [];
          PAL.vHasNext = false;
        }
      }
      PAL.vLoading = false;
      PAL.vError = false;
      palRender(false);
      palRenderFiltersBar();
      return;
    }
    PAL.timer = setTimeout(() => palFetch(true), 220);
    palRender(false);
    palRenderFiltersBar();
  }

  /** Merge a videos API page into PAL.videos (dedupe by _id). */
  function palIngestVideoPage(j, reset, page) {
    const list = Array.isArray(j && j.videos) ? j.videos : (Array.isArray(j && j.data) ? j.data : []);
    const seen = new Set(reset ? [] : PAL.videos.map(v => v._id));
    const fresh = list.filter(v => v && v._id && !seen.has(v._id));
    PAL.videos = reset ? fresh : PAL.videos.concat(fresh);
    PAL.vPage = page;
    const pag = (j && j.pagination) || {};
    PAL.vHasNext = !!(pag.hasNext || pag.hasMore
      || (pag.totalPages != null && page < pag.totalPages)
      || (pag.total != null && PAL.videos.length < pag.total));
    PAL.vLoading = false;
  }

  function palVideoFetchFail(req) {
    if (req !== PAL.vReq) return;
    PAL.vLoading = false;
    PAL.vError = true;
    palRender(true);
  }

  /**
   * Free search: GET /videos/search?q=… with the Sort row's value passed along.
   */
  function palFetch(reset) {
    const p = palParse(PAL.input.value);
    const sort = (PAL.filters && PAL.filters.sort) || '-uploadDate';
    if (!p.text) return;

    const req = ++PAL.vReq;
    const page = reset ? 1 : PAL.vPage + 1;
    PAL.vLoading = true;
    PAL.vError = false;

    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('limit', '32');
    params.set('q', p.text);
    // sort is not reliably supported on /search; still send for servers that honor it
    params.set('sort', sort);
    const url = 'https://pmvhaven.com/api/videos/search?' + params.toString();

    fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        if (req !== PAL.vReq) return;
        palIngestVideoPage(j, reset, page);
        palRender(reset ? PAL.touched : true);
        palRenderFiltersBar();
      })
      .catch(err => {
        palVideoFetchFail(req);
        showToast(apiErrorMessage(err, !!String(settings.pmvApiKey || '').trim()), 'alert');
      });
  }

  /** Videos by track per API: GET /videos?musicArtist=&musicSong=&page=&limit=&sort= */
  function palFetchMusic(reset) {
    const p = palParse(PAL.input.value);
    const mv = PAL.musicView || parseMusicQuery(p.text);
    if (!mv.artist && !mv.song) return;
    const req = ++PAL.vReq;
    const page = reset ? 1 : PAL.vPage + 1;
    PAL.vLoading = true;
    PAL.vError = false;
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('limit', '32');
    params.set('sort', '-uploadDate');
    if (mv.artist) params.set('musicArtist', mv.artist);
    if (mv.song) params.set('musicSong', mv.song);
    const url = 'https://pmvhaven.com/api/videos?' + params.toString();
    fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        if (req !== PAL.vReq) return;
        palIngestVideoPage(j, reset, page);
        palRender(reset ? PAL.touched : true);
      })
      .catch(() => palVideoFetchFail(req));
  }

  /** Popular music tags: GET /tags/popular?type=music (API docs). */
  function palFetchMusicPopular() {
    if (PAL.musicPopularLoading) return;
    PAL.musicPopularLoading = true;
    fetch('https://pmvhaven.com/api/tags/popular?type=music&limit=24&page=1', {
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        const list = Array.isArray(j.data) ? j.data : (Array.isArray(j.tags) ? j.tags : []);
        PAL.musicPopular = list.map(t => {
          const name = String((t && (t.name || t.tag)) || '').trim();
          const parsed = parseMusicQuery(name);
          return {
            artist: parsed.artist,
            song: parsed.song || name,
            label: name || [parsed.artist, parsed.song].filter(Boolean).join(' - '),
            count: t.usageCount != null ? t.usageCount : (t.count != null ? t.count : 0),
          };
        }).filter(t => t.label);
        PAL.musicPopularLoading = false;
        if (PAL.mode === '~' && !PAL.input.value) palRender(false);
      })
      .catch(() => {
        PAL.musicPopular = PAL.musicPopular || [];
        PAL.musicPopularLoading = false;
        if (PAL.mode === '~' && !PAL.input.value) palRender(false);
      });
  }

  /** Videos featuring a model via starsTags (same shape as search results). */
  function palFetchModelVideos(reset) {
    const name = PAL.modelView && PAL.modelView.name;
    if (!name) return;
    const req = ++PAL.vReq;
    const page = reset ? 1 : PAL.vPage + 1;
    PAL.vLoading = true;
    PAL.vError = false;
    const url = 'https://pmvhaven.com/api/videos?starsTags=' + encodeURIComponent(name)
      + '&page=' + page + '&limit=32&sort=-uploadDate';
    fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        if (req !== PAL.vReq) return;
        palIngestVideoPage(j, reset, page);
        palRender(reset ? PAL.touched : true);
      })
      .catch(() => palVideoFetchFail(req));
  }

  // ---- Shell ----------------------------------------------------------------

  function palEscape() {
    // Nested views first → clear query/mode → close palette
    if (PAL.mode === '>' && PAL.input.value) {
      PAL.input.value = '';
      palOnInput();
    } else if (PAL.view) {
      palLeaveView();
    } else if (PAL.openFlyoutId) {
      PAL.openFlyoutId = null;
      palRender(true);
    } else if (PAL.modelView || PAL.historyView || PAL.watchLaterView || PAL.favoritesView || PAL.musicView || PAL.tagView) {
      PAL.modelView = null;
      PAL.historyView = false;
      PAL.watchLaterView = false;
      PAL.favoritesView = false;
      PAL.musicView = null;
      PAL.tagView = null;
      PAL.mode = '';
      PAL.input.value = '';
      palOnInput();
    } else if (PAL.input.value || PAL.mode || palFiltersActive()) {
      PAL.input.value = '';
      PAL.mode = '';
      if (palFiltersActive()) palClearFilters();
      palOnInput();
    } else {
      closeFloatSearch();
    }
  }

  function ensureFloatSearch() {
    if (document.getElementById('pmv-float-search-backdrop')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'pmv-float-search-backdrop';
    const box = document.createElement('div');
    box.id = 'pmv-float-search';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'PMVHaven quick search');
    box.innerHTML = `
      <div class="pmv-pal-head">
        <span class="pmv-pal-mode" id="pmv-pal-mode"></span>
        <input id="pmv-search-input" type="text" placeholder="Search, or type / &gt; @ # ~ to pick a mode" autocomplete="off" spellcheck="false">
        <span class="pmv-pal-chip" id="pmv-pal-chip" hidden></span>
      </div>
      <div class="pmv-pal-prefixes" id="pmv-pal-prefixes">
        <button type="button" data-prefix="/"><b>/</b>Search</button>
        <button type="button" data-prefix="&gt;"><b>&gt;</b>Commands</button>
        <button type="button" data-prefix="@"><b>@</b>Models</button>
        <button type="button" data-prefix="#"><b>#</b>Tags</button>
        <button type="button" data-prefix="~"><b>~</b>Music</button>
      </div>
      <div class="pmv-pal-filters-bar ds-root" id="pmv-pal-filters-bar"></div>
      <div class="pmv-pal-body">
        <div class="pmv-pal-list ds-root" id="pmv-pal-list" role="listbox"></div>
        <div class="pmv-pal-detail ds-detail" id="pmv-pal-detail"></div>
      </div>
      <div class="ds-panel-foot" id="pmv-pal-foot"></div>`;
    backdrop.appendChild(box);
    document.body.appendChild(backdrop);

    PAL.input = box.querySelector('#pmv-search-input');
    PAL.list = box.querySelector('#pmv-pal-list');
    PAL.detail = box.querySelector('#pmv-pal-detail');
    PAL.foot = box.querySelector('#pmv-pal-foot');
    PAL.chip = box.querySelector('#pmv-pal-chip');
    PAL.modeIco = box.querySelector('#pmv-pal-mode');
    PAL.prefixRow = box.querySelector('#pmv-pal-prefixes');
    PAL.filtersBar = box.querySelector('#pmv-pal-filters-bar');

    backdrop.addEventListener('mousedown', e => { if (e.target === backdrop) closeFloatSearch(); });

    // Arrow keys move the palette selection wherever focus sits (buttons, rows, Also-in cells)
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      if (e.target === PAL.input) return; // the input's own handler
      if (!backdrop.classList.contains('open')) return;
      if (e.target instanceof Element && e.target.matches('textarea, select, [contenteditable="true"], input:not([type="button"]):not([type="checkbox"])')) return;
      e.preventDefault();
      e.stopPropagation();
      palStep(e.key === 'ArrowDown' ? 1 : -1);
    }, true);

    // Escape works from anywhere in the palette too
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.target === PAL.input || !backdrop.classList.contains('open')) return;
      if (document.querySelector('#pmv-nat-edit, #pmv-note-editor.open')) return; // an editor on top of the palette
      if (e.target !== document.body && !backdrop.contains(e.target)) return;
      if (e.target.matches('textarea, select, input:not([type="range"])')) return;
      e.preventDefault();
      e.stopPropagation();
      palEscape();
      if (backdrop.classList.contains('open')) PAL.input.focus();
    }, true);

    PAL.input.addEventListener('input', () => {
      // If a prefix character somehow lands in the box, absorb it into mode and strip
      const v = PAL.input.value;
      if (!PAL.mode && (v === '/' || v === '>' || v === '@' || v === '#' || v === '~')) {
        PAL.mode = v;
        PAL.input.value = '';
      } else if (!PAL.mode && /^[/>@#~]/.test(v)) {
        PAL.mode = v.charAt(0);
        PAL.input.value = v.slice(1);
      }
      palOnInput();
    });
    PAL.input.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !PAL.input.value) {
        const r = PAL.rows[PAL.index];
        if (palAdjustable(r)) {
          e.preventDefault();
          palNudge(r.item, e.key === 'ArrowLeft' ? -1 : 1);
          return;
        }
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        palStep(e.key === 'ArrowDown' ? 1 : -1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        palActivate();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        palEscape();
      } else if (e.key === 'Backspace' && !PAL.input.value) {
        if (PAL.view) {
          e.preventDefault();
          palLeaveView();
        } else if (PAL.modelView || PAL.historyView || PAL.watchLaterView || PAL.favoritesView || PAL.musicView || PAL.mode) {
          e.preventDefault();
          PAL.modelView = null;
          PAL.historyView = false;
          PAL.watchLaterView = false;
          PAL.favoritesView = false;
          PAL.musicView = null;
          PAL.tagView = null;
          PAL.mode = '';
          palOnInput();
        }
      } else if (!PAL.mode && !PAL.input.value && (e.key === '/' || e.key === '>' || e.key === '@' || e.key === '#' || e.key === '~')) {
        // Typing a prefix on an empty field enters the mode without putting the char in the box
        e.preventDefault();
        PAL.modelView = null;
        PAL.historyView = false;
        PAL.watchLaterView = false;
        PAL.favoritesView = false;
        PAL.musicView = null;
        PAL.mode = e.key;
        palOnInput();
      }
    });

    PAL.prefixRow.querySelectorAll('button[data-prefix]').forEach(b => {
      b.addEventListener('click', () => {
        PAL.modelView = null;
        PAL.historyView = false;
        PAL.watchLaterView = false;
        PAL.favoritesView = false;
        PAL.musicView = null;
        PAL.tagView = null;
        PAL.mode = b.dataset.prefix;
        PAL.input.value = '';
        PAL.input.focus();
        palOnInput();
      });
    });

    // Close action flyout when clicking outside it
    box.addEventListener('mousedown', e => {
      if (!PAL.openFlyoutId) return;
      if (e.target.closest && e.target.closest('.pmv-pal-more-wrap')) return;
      PAL.openFlyoutId = null;
      palRender(true);
    });

    // In the ">" mode the pointer selects, so the pane follows it. Achievements keep their grid.
    PAL.list.addEventListener('pointermove', e => {
      if (PAL.mode !== '>' || PAL.view === 'ach' || PAL.dragging || e.buttons || e.pointerType !== 'mouse' || (!e.movementX && !e.movementY)) return;
      const row = e.target.closest('.pmv-pal-row');
      if (row && Number(row.dataset.i) !== PAL.index) palSelect(Number(row.dataset.i), false);
    });
    ['pointerup', 'pointercancel'].forEach(t => window.addEventListener(t, () => { PAL.dragging = false; }, true));

    PAL.list.addEventListener('scroll', () => {
      const nearBottom = PAL.list.scrollTop + PAL.list.clientHeight > PAL.list.scrollHeight - 60;
      if (!nearBottom) return;
      if (PAL.watchLaterView && PAL.watchLaterHasNext && !PAL.watchLaterLoading) {
        fetchWatchLater(false);
        return;
      }
      if (PAL.favoritesView && PAL.favoritesHasNext && !PAL.favoritesLoading) {
        fetchFavorites(false);
        return;
      }
      if (PAL.vHasNext && !PAL.vLoading) {
        if (PAL.modelView) palFetchModelVideos(false);
        else if (PAL.musicView || PAL.mode === '~') palFetchMusic(false);
        else palFetch(false);
      }
    });
  }

  function openFloatSearch() {
    ensureFloatSearch();
    const backdrop = document.getElementById('pmv-float-search-backdrop');
    if (!backdrop.classList.contains('open')) sfx('palOpen');
    backdrop.classList.add('open');
    document.documentElement.classList.add('pmv-palette-open');
    palOnInput(); // keeps whatever was typed last time
    setTimeout(() => { PAL.input.focus(); PAL.input.setSelectionRange(PAL.input.value.length, PAL.input.value.length); }, 50);
  }

  function closeFloatSearch() {
    const backdrop = document.getElementById('pmv-float-search-backdrop');
    if (!backdrop) return;
    clearTimeout(PAL.timer);
    PAL.vReq++;
    PAL.detailTok++;
    xrayPaneCard = null;
    if (backdrop.classList.contains('open')) sfx('palClose');
    backdrop.classList.remove('open');
    document.documentElement.classList.remove('pmv-palette-open');
    PAL.input?.blur();
  }


