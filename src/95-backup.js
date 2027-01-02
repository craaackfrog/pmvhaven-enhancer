  // ---------------------------------------------------------------------------
  // Settings backup
  // ---------------------------------------------------------------------------

  const EXPORT_FORMAT = 1;

  function exportSettings() {
    const data = {
      pmvEnhancerSettings: EXPORT_FORMAT,
      version: VERSION,
      settings: {},
      profiles: {},
      accentPresets: getPresets(),
    };
    for (const k of Object.keys(defaults)) data.settings[k] = GM_getValue(k, defaults[k]);
    for (const p of ['video', 'playlist']) {
      data.profiles[p] = {};
      for (const k of PROFILE_KEYS) {
        const v = GM_getValue(`${p}:${k}`, undefined);
        if (v !== undefined) data.profiles[p][k] = v;
      }
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `pmvhaven-enhancer-${new Date().toISOString().slice(0, 10)}.json`;
    document.documentElement.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    try { flagSet('exportDone', 1); evaluateAchievements(); } catch(_){}
    showToast('Settings exported', 'download');
  }

  function importSettings(file) {
    file.text().then((text) => {
      const data = JSON.parse(text);
      if (!data || data.pmvEnhancerSettings !== EXPORT_FORMAT || typeof data.settings !== 'object') {
        throw new Error('not a settings file');
      }
      let count = 0;
      for (const [k, v] of Object.entries(data.settings)) {
        if (!(k in defaults) || typeof v !== typeof defaults[k]) continue;
        if (k === 'accentColor' && !HEX_RE.test(v)) continue;
        GM_setValue(k, v);
        count++;
      }
      for (const p of ['video', 'playlist']) {
        const obj = data.profiles && data.profiles[p];
        if (!obj || typeof obj !== 'object') continue;
        for (const [k, v] of Object.entries(obj)) {
          if (PROFILE_KEYS.includes(k) && typeof v === typeof defaults[k]) GM_setValue(`${p}:${k}`, v);
        }
      }
      if (Array.isArray(data.accentPresets)) {
        GM_setValue('accentPresets', data.accentPresets.filter(h => typeof h === 'string' && HEX_RE.test(h)).slice(0, PRESET_MAX));
      }
      loadSettings();
      apply();
      try { flagSet('importDone', 1); evaluateAchievements(); } catch(_){}
      showToast(`Imported ${count} settings`, 'upload');
    }).catch(() => showToast('Import failed: not a settings file', 'alert'));
  }

  /** Seeks the player by a number of seconds (clamped to the video). */
  function seekBy(sec) {
    const v = [...document.querySelectorAll('video')].find(x => Number.isFinite(x.duration) && x.duration > 0);
    if (!v) return showToast('No video to seek', 'alert');
    if (sec < 0) {
      try { achSession.noSeekBack = false; } catch (_) {}
    }
    v.currentTime = Math.max(0, Math.min(v.duration, v.currentTime + sec));
  }

  const toggle = (key) => () => save(key, !settings[key]);

  const HOTKEYS = {
    arrowleft: () => seekBy(-5),
    arrowright: () => seekBy(5),
    s: () => setSiteMenu(!siteMenuOpen()),
    r: toggle('hideRightColumn'),
    h: toggle('hideHeader'),
    a: toggle('ambientMode'),
    t: toggle('theaterMode'),
    c: toggle('showSessionTimer'),
    x: () => {
      if (xrayIsOpen()) return closeXraySpotlight();
      if (!xrayState.performers.length && !xrayState.done) return showToast('No performers on screen', 'alert');
      openXraySpotlight();
    },
    i: () => (vpActive() ? vpToggle() : showToast('Details work on the new video page', 'alert')),
    g: toggle('goonMode'),
    p: () => { try { flagSet('pipUsed', 1); evaluateAchievements(); } catch(_){} togglePiP(); },
    m: () => toggleMetronome(),
    b: () => tapForBpm(),
    '?': () => { try { flagSet('helpOpened', 1); evaluateAchievements(); } catch(_){} toggleHotkeyHelp(); },
    escape: () => { if (siteMenuOpen()) return setSiteMenu(false); if (xrayIsOpen()) return closeXraySpotlight(); if (hotkeyHelpEl) return toggleHotkeyHelp(); vpEscape(); },
    '[': () => { try { flagSet('queueStep', 1); evaluateAchievements(); } catch(_){} stepQueue(-1); },
    ']': () => { try { flagSet('queueStep', 1); evaluateAchievements(); } catch(_){} stepQueue(1); },
    j: () => { try { flagSet('queueTop', 1); evaluateAchievements(); } catch(_){} scrollQueueTop(); },
    q: () => {
      if (!document.querySelector('.playlist-page')) {
        showToast('Queue works on playlist pages only', 'plHidden');
        return;
      }
      save('plHidden', !settings.plHidden);
    },
  };

  for (let i = 1; i <= 8; i++) HOTKEYS[String(i)] = () => clickGoonButton(i - 1);

  // Native keys that still reach the site: fullscreen and pause
  const PASS_THROUGH = new Set(['f', ' ']);

  const TYPING_SELECTOR = 'input, textarea, select, [contenteditable]';

  function isTyping(e) {
    return e.target instanceof Element && e.target.matches(TYPING_SELECTOR);
  }

  window.addEventListener('keydown', (e) => {
    // Leave browser and OS shortcuts (Ctrl+R, Cmd+T, Alt+Left...) alone
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const typing = isTyping(e);

    if (e.shiftKey && (e.code === 'Space' || e.key === ' ')) {
      if (typing) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      try { flagSet('searchUsed', 1); noteHotkeyUsed('shift-space'); evaluateAchievements(); } catch (_) {}
      closeShake();
      openFloatSearch();
      return;
    }

    if (typing) return;
    // The palette has its own handlers for these
    if (palIsOpen() && ['Escape', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;

    const k = e.key.toLowerCase();

    if (shake && shakeKey(k)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    const action = HOTKEYS[k];
    if (action) {
      e.preventDefault();
      e.stopImmediatePropagation();
      try { noteHotkeyUsed(k); } catch (_) {}
      action();
      return;
    }

    if (PASS_THROUGH.has(k)) return;

    // Every other key: keep the site's own hotkeys from seeing it
    e.stopImmediatePropagation();
  }, true);

  window.addEventListener('keyup', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (isTyping(e)) return;
    const k = e.key.toLowerCase();
    if (HOTKEYS[k] || PASS_THROUGH.has(k)) return;
    e.stopImmediatePropagation();
  }, true);

  function registerMenus() {
    [
      ['Toggle recommendations', 'hideRightColumn'],
      ['Toggle header', 'hideHeader'],
      ['Toggle ambient mode', 'ambientMode'],
      ['Toggle theater mode', 'theaterMode'],
      ['Toggle goon mode', 'goonMode'],
      ['Toggle playlist queue', 'plHidden'],
      ['Toggle metronome', null],
    ].forEach(([label, key]) => {
      GM_registerMenuCommand(label, () => {
        if (label === 'Toggle metronome') toggleMetronome();
        else if (key) save(key, !settings[key]);
      });
    });
  }

