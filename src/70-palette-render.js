  // ---- Rendering ------------------------------------------------------------

  function palFillActs(acts, r) {
    // Video rows: … opens a side flyout with Favorite + Watch Later
    if (r.t !== 'video' || !r.v || !(r.v._id || r.v.oldId)) return;
    const id = String(r.v._id || r.v.oldId);
    const wrap = palEl('div', 'pmv-pal-more-wrap');
    const moreBtn = palEl('button', 'pmv-pal-act more');
    moreBtn.type = 'button';
    moreBtn.dataset.tip = 'Actions';
    moreBtn.appendChild(palIcon('more', 14));
    const fly = palEl('div', 'pmv-pal-flyout');
    const open = PAL.openFlyoutId === id;
    if (!open) fly.hidden = true;

    const favOn = isVideoFavorite(id) || isVideoFavorite(r.v.oldId);
    const favBtn = palEl('button', 'pmv-pal-act fav' + (favOn ? ' on' : ''));
    favBtn.type = 'button';
    favBtn.dataset.tip = favOn ? 'Remove from favorites' : 'Add to favorites';
    favBtn.appendChild(palIcon('heart', 14, favOn));
    favBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleVideoFavorite(r.v);
    });

    const wlOn = isWatchLater(id) || isWatchLater(r.v.oldId);
    const wlBtn = palEl('button', 'pmv-pal-act wl' + (wlOn ? ' on' : ''));
    wlBtn.type = 'button';
    wlBtn.dataset.tip = wlOn ? 'Remove from Watch Later' : 'Add to Watch Later';
    wlBtn.appendChild(palIcon('clock', 14));
    wlBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleWatchLater(r.v);
    });

    fly.append(favBtn, wlBtn);
    moreBtn.addEventListener('click', e => {
      e.stopPropagation();
      PAL.openFlyoutId = open ? null : id;
      palRender(true);
    });
    wrap.append(moreBtn, fly);
    acts.appendChild(wrap);
  }

  function palRowEl(r, i) {
    if (r.t === 'ach') return palAchCard(r, i);
    const el = palEl('div', 'pmv-pal-row' + (i === PAL.index ? ' sel' : ''));
    el.dataset.i = String(i);
    let ico = null;
    let thumb = null;
    let title = '';
    let sub = '';

    switch (r.t) {
      case 'model': {
        ico = palEl('div', 'pmv-pal-ico');
        if (r.image) {
          const im = palEl('img'); im.alt = ''; im.src = r.image;
          im.addEventListener('error', () => { im.remove(); ico.classList.add('av'); ico.textContent = (r.name.charAt(0) || '?').toUpperCase(); });
          ico.appendChild(im);
        } else {
          ico.classList.add('av');
          ico.textContent = (r.name.charAt(0) || '?').toUpperCase();
        }
        title = r.name; sub = r.sub;
        break;
      }
      case 'video': {
        thumb = palEl('div', 'pmv-pal-thumb');
        if (r.v.thumbnailUrl) {
          const im = palEl('img'); im.alt = ''; im.loading = 'lazy'; im.src = r.v.thumbnailUrl;
          im.addEventListener('error', () => im.remove());
          thumb.appendChild(im);
        }
        if (palProgressFraction(r.v.watchProgress) > 0) {
          const seek = palEl('div', 'pmv-pal-bar');
          const seekFill = palEl('i');
          seekFill.style.width = palFill(r.v.watchProgress);
          seek.appendChild(seekFill);
          thumb.appendChild(seek);
        }
        title = r.v.title || 'Untitled';
        const bits = [r.v.uploader || r.v.uploaderUsername, r.v.duration];
        if (PAL.historyView && r.v.ts) {
          const when = new Date(r.v.ts);
          bits.push(historyIsToday(r.v) ? 'Today' : when.toLocaleDateString());
        }
        sub = bits.filter(Boolean).join(' · ');
        break;
      }
      case 'hist': {
        thumb = palEl('div', 'pmv-pal-thumb');
        if (r.thumb) {
          const im = palEl('img'); im.alt = ''; im.loading = 'lazy'; im.src = r.thumb;
          im.addEventListener('error', () => im.remove());
          thumb.appendChild(im);
        }
        title = r.title;
        sub = (r.performers || []).join(', ') || 'Watched ' + new Date(r.ts).toLocaleString();
        break;
      }
      case 'more': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('ext', 16));
        title = r.label;
        sub = r.sub || '';
        break;
      }
      case 'tag': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('tag', 16));
        title = r.tag;
        sub = r.count ? r.count + ' loaded video' + (r.count === 1 ? '' : 's') : 'Search this tag';
        break;
      }
      case 'music': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('music', 16));
        title = r.label;
        sub = r.count ? r.count + ' use' + (r.count === 1 ? '' : 's') : 'Search this track';
        break;
      }
      case 'cmd': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(r.icon || 'cmd', 16));
        title = r.label;
        sub = r.hint || '';
        break;
      }
      case 'sec': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(TOAST_ICONS.sliders, 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'back': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('left', 16));
        title = r.label;
        sub = 'Commands';
        break;
      }
      case 'set': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(TOAST_ICONS.sliders, 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'view': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(r.icon || TOAST_ICONS.info, 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'ach': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(TROPHY_ICON, 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'recent': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('clock', 16));
        title = r.q;
        sub = 'Recent search';
        break;
      }
      case 'search': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('search', 16));
        title = 'Search PMVHaven for “' + r.q + '”';
        sub = 'Opens results in a new tab';
        break;
      }
      default: {
        // Non-selectable status line
        const st = palEl('div', 'pmv-pal-empty', r.label || '');
        return st;
      }
    }

    if (ico) el.appendChild(ico);
    if (thumb) el.appendChild(thumb);
    const txt = palEl('div', 'pmv-pal-txt');
    txt.append(palEl('div', 'pmv-pal-t', title), palEl('div', 'pmv-pal-s', sub));
    el.appendChild(txt);
    if ((r.t === 'cmd' || r.t === 'set') && r.on) {
      el.appendChild(palSwitch('list:' + palKey(r), title, !!r.on(), () => {
        PAL.touched = true;
        if (PAL.index !== i) palSelect(i, false);
        palActivate();
      }));
    } else if (r.t === 'set') {
      el.appendChild(palEl('span', 'pmv-pal-state', palSetValueText(r.item)));
    } else if (r.t === 'ach') {
      const un = isUnlocked(r.a.id);
      let cur = 0;
      try { cur = Number(r.a.value()) || 0; } catch (_) { cur = 0; }
      el.appendChild(palEl('span', 'pmv-pal-state' + (un ? ' on' : ''), un ? 'Unlocked' : formatAchProgress(cur, r.a.target || 1)));
    }
    if (r.t === 'sec' || r.t === 'view' || r.t === 'more') {
      const chev = palIcon('right', 16);
      chev.classList.add('pmv-pal-chev');
      el.appendChild(chev);
    }
    // Action buttons (pin/hide, Watch Later, etc.)
    if (r.t === 'model' || r.t === 'video') {
      el.appendChild(palEl('div', 'pmv-pal-acts'));
    }

    // The search field keeps the focus, so the arrow keys go on working after a click
    el.addEventListener('click', () => { PAL.touched = true; PAL.input.focus(); if (PAL.index === i) palActivate(); else palSelect(i, false); });
    return el;
  }

  function palRender(keepSel) {
    if (!PAL.list) return;
    const prev = keepSel && PAL.rows[PAL.index] ? palKey(PAL.rows[PAL.index]) : null;
    PAL.rows = palRows();
    if (PAL.mode === '>') palModeUi({ prefix: '>' }); // the chip names the open page
    let idx = PAL.rows.findIndex(r => !r.skip);
    if (prev) {
      const j = PAL.rows.findIndex(r => !r.skip && palKey(r) === prev);
      if (j >= 0) idx = j;
    }
    PAL.index = idx < 0 ? 0 : idx;

    const scroll = PAL.list.scrollTop;
    PAL.list.textContent = '';
    PAL.rows.forEach((r, i) => {
      if (r.t === 'hdr') {
        const h = palEl('div', 'pmv-pal-hdr');
        h.appendChild(palEl('span', '', r.label));
        if (r.extra && r.extra.clear) {
          const b = palEl('button', '', 'Clear');
          b.type = 'button';
          b.addEventListener('click', e => { e.stopPropagation(); GM_setValue(SEARCH_HISTORY_KEY, []); palRender(false); });
          h.appendChild(b);
        }
        if (r.extra && r.extra.modelFilters) {
          const filters = palEl('span', 'pmv-pal-filters');
          [['recent', 'Recent'], ['favorites', 'Favorites'], ['found', 'Found']].forEach(([id, label]) => {
            const b = palEl('button', PAL.modelFilter === id ? 'on' : '', label);
            b.type = 'button';
            b.addEventListener('click', e => {
              e.stopPropagation();
              PAL.modelFilter = id;
              palRender(false);
            });
            filters.appendChild(b);
          });
          h.appendChild(filters);
        }
        if (r.extra && r.extra.historyFilters) {
          const filters = palEl('span', 'pmv-pal-filters');
          [['all', 'All'], ['today', 'Today'], ['resume', 'In progress']].forEach(([id, label]) => {
            const b = palEl('button', (PAL.historyFilter || 'all') === id ? 'on' : '', label);
            b.type = 'button';
            b.addEventListener('click', e => {
              e.stopPropagation();
              PAL.historyFilter = id;
              palRender(false);
            });
            filters.appendChild(b);
          });
          const music = palEl('button', PAL.historyMusic ? 'on' : '', 'Music');
          music.type = 'button';
          music.addEventListener('click', e => {
            e.stopPropagation();
            PAL.historyMusic = !PAL.historyMusic;
            palRender(false);
          });
          filters.appendChild(music);
          filters.appendChild(palHistorySelect('Model', PAL.historyModel, historyCounts(historyModelsOf), v => { PAL.historyModel = v; }));
          filters.appendChild(palHistorySelect('Tag', PAL.historyTag, historyCounts(videoTagList), v => { PAL.historyTag = v; }));
          h.appendChild(filters);
        }
        PAL.list.appendChild(h);
      } else if (r.skip) {
        PAL.list.appendChild(palEl('div', 'pmv-pal-empty', r.label || ''));
      } else {
        PAL.list.appendChild(palRowEl(r, i));
      }
    });
    PAL.list.scrollTop = keepSel ? scroll : 0;
    palSelect(PAL.index, false);
    // Redrawing the control that was just clicked drops the focus; keys belong in the search field
    if (palIsOpen() && document.activeElement === document.body) PAL.input.focus();
  }

  function palSelect(i, scrollIntoView) {
    const r = PAL.rows[i];
    if (!r || r.skip) { palDetail(null); palFoot(null); return; }
    PAL.index = i;
    PAL.list.querySelectorAll('.pmv-pal-row').forEach(el => {
      const on = Number(el.dataset.i) === i;
      el.classList.toggle('sel', on);
      const acts = el.querySelector('.pmv-pal-acts');
      if (acts) {
        acts.textContent = '';
        if (on) palFillActs(acts, r);
      }
    });
    palPlaceHl();
    if (scrollIntoView) {
      const el = PAL.list.querySelector('.pmv-pal-row[data-i="' + i + '"]');
      if (el) el.scrollIntoView({ block: 'nearest' });
    }
    palDetail(r);
    palFoot(r);
  }

  function palStep(d) {
    PAL.touched = true;
    const rows = PAL.rows;
    const n = rows.length;
    if (!rows.some(r => !r.skip)) return;
    let i = PAL.index;
    for (let k = 0; k < n; k++) {
      i = (i + d + n) % n;
      if (!rows[i].skip) break;
    }
    palSelect(i, true);
  }

  // ---- Details pane ---------------------------------------------------------

  function palDetail(r) {
    const d = PAL.detail;
    if (!d) return;
    PAL.detailTok++;
    xrayPaneCard = null;
    d.textContent = '';
    if (!r || r.skip) {
      d.appendChild(palEl('div', 'pmv-pal-hint', r && r.label ? r.label : 'Pick a result to see details.'));
      return;
    }
    switch (r.t) {
      case 'sec': {
        d.appendChild(palIcon(TOAST_ICONS.sliders, 30));
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', palSectionById(r.id).items.map(i => i.label).join(', ') + '.'));
        return;
      }
      case 'back': {
        if (PAL.view === 'info') return palInfoPanel(d);
        if (PAL.view === 'ach') return palAchGrid(d);
        d.append(palEl('div', 'pmv-pal-title', r.label), palEl('div', 'pmv-pal-hint', 'Return to commands.'));
        return;
      }
      case 'view': {
        if (r.id === 'info') return palInfoPanel(d);
        if (r.id === 'watched') return palWatchedPanel(d);
        if (r.id === 'ach') return palAchGrid(d);
        d.appendChild(palIcon(r.icon || TOAST_ICONS.info, 30));
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        return;
      }
      case 'ach': {
        const a = r.a;
        const un = isUnlocked(a.id);
        let cur = 0;
        try { cur = Number(a.value()) || 0; } catch (_) { cur = 0; }
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', r.sub));
        d.appendChild(palEl('div', 'pmv-pal-setval', un ? 'Unlocked' : formatAchProgress(cur, a.target || 1)));
        return;
      }
      case 'set': {
        if (r.secId === 'info') return palInfoPanel(d);
        palSettingDetail(d, r.item);
        return;
      }
      case 'video': return palDetailVideo(d, r.v);
      case 'model': return palDetailModel(d, r);
      case 'more': {
        d.appendChild(palIcon('ext', 30));
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', r.sub || (r.kind === 'history' ? 'Full watched history, newest first.' : 'Browse models with filters.')));
        return;
      }
      case 'hist': {
        const cover = palEl('div', 'pmv-pal-cover');
        if (r.thumb) {
          const im = palEl('img'); im.alt = ''; im.src = r.thumb;
          im.addEventListener('error', () => im.remove());
          cover.appendChild(im);
        }
        d.appendChild(cover);
        d.appendChild(palEl('div', 'pmv-pal-title', r.title));
        d.appendChild(palEl('div', 'pmv-pal-meta', (r.performers || []).join(', ')));
        d.appendChild(palEl('div', 'pmv-pal-hint', 'Watched ' + new Date(r.ts).toLocaleString()));
        return;
      }
      case 'tag': {
        const chip = palEl('span', 'pmv-pal-chip-o', r.tag);
        d.appendChild(chip);
        d.appendChild(palEl('div', 'pmv-pal-hint', r.count
          ? r.count + ' loaded video' + (r.count === 1 ? '' : 's') + ' use this tag.'
          : 'Search this tag.'));
        return;
      }
      case 'music': {
        const chip = palEl('span', 'pmv-pal-chip-music');
        chip.append(palIcon('disc', 11), palEl('span', 'pmv-pal-chip-label', r.label));
        d.appendChild(chip);
        d.appendChild(palEl('div', 'pmv-pal-hint',
          'Search this track.'));
        return;
      }
      case 'cmd': {
        d.appendChild(palIcon(r.icon || 'cmd', 30));
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', r.hint === 'Enhancer' || !r.hint ? 'Enhancer command' : 'Opens ' + r.hint + ' in a new tab.'));
        return;
      }
      case 'recent':
      case 'search': {
        d.appendChild(palEl('div', 'pmv-pal-title', r.q));
        d.appendChild(palEl('div', 'pmv-pal-hint', 'Search in the palette.'));
        return;
      }
    }
  }

  /** Wire hover preview on a cover element; url may arrive later (history backfill). */
  function palAttachCoverPreview(cover, initialUrl) {
    let previewUrl = initialUrl || null;
    let vid = null;
    let hoverTimer = null;
    let hovering = false;

    const stopPreview = () => {
      clearTimeout(hoverTimer);
      hoverTimer = null;
      cover.classList.remove('is-previewing');
      if (vid) {
        try { vid.pause(); } catch (_) {}
        vid.removeAttribute('src');
        try { vid.load(); } catch (_) {}
        vid.remove();
        vid = null;
      }
    };

    const startPreview = () => {
      if (vid || !previewUrl) return;
      vid = document.createElement('video');
      vid.muted = false;
      vid.volume = 1;
      vid.loop = true;
      vid.playsInline = true;
      vid.setAttribute('playsinline', '');
      vid.preload = 'auto';
      vid.src = previewUrl;
      vid.addEventListener('error', stopPreview);
      cover.insertBefore(vid, cover.firstChild);
      cover.classList.add('is-previewing');
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => stopPreview());
    };

    const enable = (url) => {
      if (!url) return;
      previewUrl = url;
      cover.classList.add('has-preview');
      if (hovering && !vid) startPreview();
    };

    if (previewUrl) cover.classList.add('has-preview');
    cover.addEventListener('mouseenter', () => {
      hovering = true;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(startPreview, 120);
    });
    cover.addEventListener('mouseleave', () => {
      hovering = false;
      stopPreview();
    });

    return { enable };
  }

  /** Patch fields onto an existing history entry (preview, music, …). */
  function historyPatchFields(videoId, fields) {
    if (!videoId || !fields || typeof fields !== 'object') return;
    const key = historyStoreKey(videoId);
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const entry = store[key];
    if (!entry) return;
    let changed = false;
    for (const [k, val] of Object.entries(fields)) {
      if (val == null) continue;
      if (JSON.stringify(entry[k]) === JSON.stringify(val)) continue;
      entry[k] = val;
      changed = true;
    }
    if (!changed) return;
    store[key] = entry;
    GM_setValue(XRAY_APPEAR_KEY, store);
  }

  function historyNeedsEnrichment(v) {
    if (!v || !v._id) return false;
    // Valid music only — ignore corrupted [object Object] entries from older builds
    const hasMusic = videoMusicList(v).length > 0;
    return !v.previewUrl || !hasMusic;
  }

  /**
   * Bulk-hydrate history entries missing previewUrl / music via GET /videos/bulk?ids=
   * Runs once per session (or when history opens if not yet done).
   */
  function hydrateHistoryBulk() {
    if (PAL.historyBulkHydrating || PAL.historyBulkDone) return Promise.resolve();
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const need = Object.values(store)
      .filter(historyNeedsEnrichment)
      .map(v => String(v._id))
      .filter(Boolean)
      .slice(0, 100); // API max
    if (!need.length) {
      PAL.historyBulkDone = true;
      return Promise.resolve();
    }
    PAL.historyBulkHydrating = true;
    const url = 'https://pmvhaven.com/api/videos/bulk?ids=' + need.map(encodeURIComponent).join(',');
    return fetch(url, { credentials: 'include', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        const list = Array.isArray(j && j.data) ? j.data
          : (Array.isArray(j && j.videos) ? j.videos : []);
        let patched = 0;
        list.forEach(full => {
          if (!full || !full._id) return;
          const patch = {};
          if (full.previewUrl) patch.previewUrl = full.previewUrl;
          if (Array.isArray(full.music) && full.music.length) {
            patch.music = full.music;
            patch.musicTags = [];
          } else if (Array.isArray(full.musicTags) && full.musicTags.length) {
            const cleaned = full.musicTags.filter(x => typeof x === 'string' && x && !/\[object Object\]/i.test(x));
            if (cleaned.length) patch.musicTags = cleaned;
          }
          if (full.thumbnailUrl) patch.thumbnailUrl = full.thumbnailUrl;
          if (full.title) patch.title = full.title;
          if (Array.isArray(full.tags)) patch.tags = full.tags;
          if (Array.isArray(full.starsTags)) patch.starsTags = full.starsTags;
          if (Object.keys(patch).length) {
            historyPatchFields(full._id, patch);
            patched++;
          }
        });
        PAL.historyBulkHydrating = false;
        PAL.historyBulkDone = true;
        if (patched && (PAL.historyView || !PAL.mode)) palRender(true);
      })
      .catch(() => {
        PAL.historyBulkHydrating = false;
        PAL.historyBulkDone = true; // don't retry-spam this session
      });
  }

  function palDetailVideo(d, v) {
    d.textContent = '';
    const cover = palEl('div', 'pmv-pal-cover');
    if (v.thumbnailUrl) {
      const im = palEl('img'); im.alt = ''; im.src = v.thumbnailUrl;
      im.addEventListener('error', () => im.remove());
      cover.appendChild(im);
    }
    const preview = palAttachCoverPreview(cover, v.previewUrl || null);
    // Old history rows may lack previewUrl / valid music — fetch once and cache
    if (historyNeedsEnrichment(v)) {
      const tok = PAL.detailTok;
      fetchVideoById(v._id).then(full => {
        if (!full || tok !== PAL.detailTok) return;
        const patch = {};
        let needRerender = false;
        if (full.previewUrl && !v.previewUrl) {
          v.previewUrl = full.previewUrl;
          patch.previewUrl = full.previewUrl;
        }
        const before = videoMusicList(v).length;
        if (Array.isArray(full.music) && full.music.length) {
          // Prefer structured API music; drop corrupted musicTags
          v.music = full.music;
          v.musicTags = [];
          patch.music = full.music;
          patch.musicTags = [];
          if (before === 0) needRerender = true;
        } else if (Array.isArray(full.musicTags) && full.musicTags.length) {
          const cleaned = full.musicTags.filter(x => typeof x === 'string' && x && !/\[object Object\]/i.test(x));
          if (cleaned.length) {
            v.musicTags = cleaned;
            patch.musicTags = cleaned;
            if (before === 0) needRerender = true;
          }
        }
        historyPatchFields(v._id, patch);
        const row = PAL.rows[PAL.index];
        if (row && row.t === 'video' && row.v) Object.assign(row.v, patch);
        if (needRerender && tok === PAL.detailTok) {
          palDetailVideo(d, v);
          return;
        }
        if (patch.previewUrl) preview.enable(patch.previewUrl);
      }).catch(() => {});
    }
    cover.appendChild(palEl('span', 'pmv-pal-dur', v.duration || ''));
    const bar = palEl('div', 'pmv-pal-bar');
    const fill = palEl('i');
    fill.style.width = palFill(v.watchProgress);
    bar.appendChild(fill);
    cover.appendChild(bar);
    d.appendChild(cover);

    d.appendChild(palEl('div', 'pmv-pal-title', v.title || 'Untitled'));

    const uploader = v.uploader || v.uploaderUsername || (v.creator || [])[0] || '';
    const meta = palEl('div', 'pmv-pal-meta');
    const av = palEl('span', 'pmv-pal-av2', (uploader.charAt(0) || '?').toUpperCase());
    if (v.uploaderAvatarUrl) {
      const im = palEl('img'); im.alt = ''; im.src = v.uploaderAvatarUrl;
      im.addEventListener('error', () => im.remove());
      av.textContent = '';
      av.appendChild(im);
    }
    meta.append(av, palEl('span', '', uploader), palEl('span', 'pmv-pal-dot', '·'), palEl('span', '', palDate(v.uploadDate)));
    d.appendChild(meta);

    const stats = palEl('div', 'pmv-pal-stats');
    [['Views', v.views], ['Likes', v.likes], ['Dislikes', v.dislikes]].forEach(([label, val]) => {
      const c = palEl('div', 'pmv-pal-stat');
      c.append(palEl('b', '', palFmt(val)), palEl('span', '', label));
      stats.appendChild(c);
    });
    d.appendChild(stats);

    // Tags — site-style orange chips (bold)
    const rawTags = Array.isArray(v.allTagsKeyword) ? v.allTagsKeyword
      : (typeof v.allTagsKeyword === 'string' ? v.allTagsKeyword.split(/[,\s]+/) : (v.tags || []));
    const tags = [...new Set(rawTags.map(t => String(t || '').trim()).filter(Boolean))];
    if (tags.length) {
      const lab = palEl('div', 'pmv-pal-tlab');
      lab.append(palIcon('tag', 15), palEl('span', '', 'Tags'));
      d.appendChild(lab);
      const row = palEl('div', 'pmv-pal-tags');
      tags.forEach(t => {
        const chip = palEl('span', 'pmv-pal-chip-o', t);
        chip.style.cursor = 'pointer';
        chip.dataset.tip = 'Search tag: ' + t;
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          PAL.mode = '#';
          PAL.tagView = null;
          PAL.modelView = null;
          PAL.musicView = null;
          PAL.historyView = false;
          PAL.input.value = t;
          PAL.input.focus();
          palOnInput();
        });
        row.appendChild(chip);
      });
      d.appendChild(row);
    }

    // Music — site-style green song chips + disc icon; opens Music mode
    const tracks = videoMusicList(v);
    if (tracks.length) {
      const lab = palEl('div', 'pmv-pal-tlab');
      lab.append(palIcon('music', 12), palEl('span', '', 'Music'));
      d.appendChild(lab);
      const row = palEl('div', 'pmv-pal-tags');
      tracks.forEach(t => {
        const chip = palEl('span', 'pmv-pal-chip-music');
        chip.dataset.tip = t.label;
        chip.append(palIcon('disc', 11), palEl('span', 'pmv-pal-chip-label', t.label));
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          openMusicView(t.artist, t.song);
        });
        row.appendChild(chip);
      });
      d.appendChild(row);
    }

    // Models (starsTags) — site-style amber chips; open model profile on click
    const stars = videoStarList(v);
    if (stars.length) {
      const lab = palEl('div', 'pmv-pal-tlab');
      lab.append(palIcon('at', 15), palEl('span', '', 'Models'));
      d.appendChild(lab);
      const row = palEl('div', 'pmv-pal-tags pmv-pal-stars');
      const shown = stars.slice(0, 5);
      shown.forEach(name => {
        const chip = palEl('span', 'pmv-pal-chip-star', name);
        chip.style.cursor = 'pointer';
        chip.dataset.tip = 'Open ' + name;
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          openModelView(name, null);
        });
        row.appendChild(chip);
      });
      if (stars.length > 5) {
        const more = palEl('span', 'pmv-pal-chip-star pmv-pal-chip-more', '+' + (stars.length - 5));
        more.style.cursor = 'pointer';
        more.dataset.tip = stars.slice(5).join(', ');
        more.addEventListener('click', (e) => {
          e.stopPropagation();
          row.textContent = '';
          stars.forEach(name => {
            const chip = palEl('span', 'pmv-pal-chip-star', name);
            chip.style.cursor = 'pointer';
            chip.addEventListener('click', (ev) => { ev.stopPropagation(); openModelView(name, null); });
            row.appendChild(chip);
          });
        });
        row.appendChild(more);
      }
      d.appendChild(row);
    }
  }

  /** Model pane — Spotlight-inspired: large photo, multi-image, fav heart, flag, age hierarchy. */
  function palDetailModel(d, r) {
    const initial = (r.name.charAt(0) || '?').toUpperCase();
    const tok = ++PAL.detailTok;
    PAL.modelPhotoIdx = 0;
    palFillModel(d, r, null, initial);
    lookupPerformer(r.name).then(hit => {
      if (tok !== PAL.detailTok) return;
      PAL.modelPhotoIdx = 0;
      palFillModel(d, r, hit, initial);
    }).catch(() => { if (tok === PAL.detailTok) palFillModel(d, r, null, initial, 'X-Ray lookup failed.'); });
  }

  function palFillModel(d, r, hit, initial, note) {
    const p = hit || {};
    const urls = hit ? photosOf(hit) : (r.image ? [r.image] : []);
    const photoIdx = Math.min(PAL.modelPhotoIdx || 0, Math.max(0, urls.length - 1));
    PAL.modelPhotoIdx = photoIdx;

    d.textContent = '';
    const wrap = palEl('div', 'pmv-pal-mdl');

    // ---- Left: photo stage ----
    const left = palEl('div', 'pmv-pal-mdl-l');
    const photo = palEl('div', 'pmv-pal-mdl-photo');
    if (urls.length) {
      const im = palEl('img');
      im.alt = '';
      im.src = urls[photoIdx];
      im.addEventListener('error', () => {
        urls.splice(photoIdx, 1);
        PAL.modelPhotoIdx = 0;
        if (tokStill(d)) palFillModel(d, r, hit, initial, note);
      });
      photo.appendChild(im);
    } else {
      photo.textContent = initial;
    }

    // Flag (top-left)
    if (natOf(p)) {
      const fl = flagEl(natOf(p), 'pmv-pal-mdl-flag');
      if (fl) photo.appendChild(fl);
    }

    // Favorite heart (top-right) — same behaviour as Spotlight
    const heart = palEl('button', 'pmv-pal-mdl-heart' + (isFavorite(r.name) ? ' on' : ''));
    heart.type = 'button';
    heart.dataset.tip = favHeartTitle(r.name);
    heart.setAttribute('aria-label', favHeartTitle(r.name));
    heart.innerHTML = FAV_HEART;
    heart.addEventListener('click', (e) => {
      e.stopPropagation();
      if (hit) toggleFavorite(hit);
      else toggleFavorite({ name: r.name, image: r.image || null, images: r.image ? [r.image] : [] });
      heart.classList.toggle('on', isFavorite(r.name));
      heart.dataset.tip = favHeartTitle(r.name);
    heart.setAttribute('aria-label', favHeartTitle(r.name));
    });
    heart.dataset.favName = r.name;
    photo.appendChild(heart);

    // Multi-photo nav
    if (urls.length > 1) {
      const step = (delta) => (e) => {
        e.stopPropagation();
        PAL.modelPhotoIdx = (photoIdx + delta + urls.length) % urls.length;
        palFillModel(d, r, hit, initial, note);
      };
      const prev = icoBtn('pmv-pal-mdl-nav prev', 'left', 14);
      prev.setAttribute('aria-label', 'Previous picture');
      prev.addEventListener('click', step(-1));
      const next = icoBtn('pmv-pal-mdl-nav next', 'right', 14);
      next.setAttribute('aria-label', 'Next picture');
      next.addEventListener('click', step(1));
      photo.append(prev, next, palEl('span', 'pmv-pal-mdl-counter', (photoIdx + 1) + ' / ' + urls.length));
    }
    left.appendChild(photo);

    // ---- Right: identity + facts + bio ----
    const right = palEl('div', 'pmv-pal-mdl-r');
    const displayName = (hit && hit.name) ? hit.name : r.name;
    const nameEl = palEl('div', 'pmv-pal-mdl-name', displayName);
    bindLongPress(nameEl, () => openNoteEditor(r.name));
    right.appendChild(nameEl);

    // Sub: flag + nationality (no match label)
    const sub = palEl('div', 'pmv-pal-mdl-sub');
    if (note) {
      sub.appendChild(palEl('span', '', note));
    } else if (hit) {
      if (natOf(p)) {
        const natHit = palEl('span', 'pmv-nat-hit');
        natHit.appendChild(palEl('span', '', natOf(p)));
        bindLongPress(natHit, () => openNatEditor(p.name, natOf(p)));
        sub.appendChild(natHit);
      }
    } else {
      sub.appendChild(palEl('span', '', 'Looking up…'));
    }
    right.appendChild(sub);

    buildPerformerInfo(right, p, displayName);
    buildAlsoIn(right, r.name);

    wrap.append(left, right);

    d.appendChild(wrap);
  }

  function tokStill(d) {
    return d && d.isConnected && PAL.detail && PAL.detail.contains(d);
  }

