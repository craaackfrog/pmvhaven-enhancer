  // ---------------------------------------------------------------------------
  // Status toast
  // ---------------------------------------------------------------------------

  /** Lucide icon bodies for the settings that get an icon in the toast. */
  // Lucide icons (paths only) — https://lucide.dev/icons/metronome · /trophy
  const METRO_ICON = '<path d="M12 11.4V9.1"/><path d="m12 17 6.59-6.59"/><path d="m15.05 5.7-.218-.691a3 3 0 0 0-5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951-1.31L18.45 16.2"/><circle cx="20" cy="9" r="2"/>';
  const TROPHY_ICON = '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>';

  const TOAST_ICONS = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    goal: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    theaterMode: '<rect width="20" height="12" x="2" y="6" rx="2"/>',
    goonMode: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    hideLeftSidebar: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    debugBlur: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61M2 2l20 20"/>',
    hideHeader: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>',
    hideRightColumn: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
    plHidden: '<path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/><path d="m16 12 5 3-5 3v-6Z"/>',
    metro: METRO_ICON,
    metroBpm: METRO_ICON,
    metroPulse: METRO_ICON,
    metroAmbientPulse: METRO_ICON,
    metroVolume: METRO_ICON,
    metroSound: METRO_ICON,
    sounds: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    shakePreview: '<path d="M2 8 4 10 2 12 4 14 2 16"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect width="8" height="14" x="8" y="5" rx="1"/>',
    autoPip: '<rect width="20" height="14" x="2" y="5" rx="2"/><rect width="8" height="6" x="12" y="11" rx="1"/>',
    achievement: TROPHY_ICON,
  };

  /** Icon for a toast key: an exact icon, else the nearest category, else info. */
  function iconPathsFor(key) {
    if (TOAST_ICONS[key]) return TOAST_ICONS[key];
    if (/^xray/i.test(key)) return TOAST_ICONS.user;
    if (/^fav/i.test(key)) return TOAST_ICONS.heart;
    if (/^session/i.test(key)) return TOAST_ICONS.clock;
    if (/^metro/i.test(key)) return METRO_ICON;
    if (/^ambient/i.test(key)) return TOAST_ICONS.sparkles;
    if (/^accent|preset/i.test(key)) return TOAST_ICONS.palette;
    if (/^goon/i.test(key)) return TOAST_ICONS.goonMode;
    if (/^pl[A-Z]/.test(key)) return TOAST_ICONS.plHidden;
    if (/^font/i.test(key)) return TOAST_ICONS.type;
    return TOAST_ICONS.sliders;
  }

  const TOAST_MS = 3200;
  const UNDO_MS = 6000; // a toast with an Undo button stays longer
  let toastTimer = null;
  let toastLeft = 0;
  let toastSince = 0;

  // Interface sounds: short synthesized tones, the same ones as in Realbooru Enhancer. Off with the "Sound effects" setting.
  // A note is { f: [from Hz, to Hz], t: start offset s, d: length s, g: peak gain, type }.
  const SFX = {
    viewerOpen: [{ f: [300, 620], d: 0.14, g: 0.12 }],
    viewerClose: [{ f: [540, 240], d: 0.12, g: 0.1 }],
    viewerNav: [{ f: [760, 700], d: 0.04, g: 0.05, type: 'triangle' }],
    fav: [{ f: [523, 523], d: 0.09, g: 0.12 }, { f: [784, 784], t: 0.08, d: 0.16, g: 0.12 }],
    unfav: [{ f: [440, 440], d: 0.09, g: 0.1 }, { f: [294, 294], t: 0.08, d: 0.16, g: 0.09 }],
    link: [{ f: [600, 900], d: 0.1, g: 0.1, type: 'triangle' }, { f: [1200, 1200], t: 0.09, d: 0.08, g: 0.06 }],
    cut: [{ f: [900, 300], d: 0.12, g: 0.09, type: 'triangle' }],
    palOpen: [{ f: [420, 520], d: 0.07, g: 0.07 }],
    palClose: [{ f: [500, 380], d: 0.07, g: 0.06 }],
    error: [{ f: [200, 150], d: 0.16, g: 0.1, type: 'triangle' }],
    // Only here: the chime of a key test that worked
    ok: [{ f: [523, 523], d: 0.12, g: 0.07 }, { f: [659, 659], t: 0.09, d: 0.12, g: 0.07 }, { f: [784, 784], t: 0.18, d: 0.12, g: 0.07 }],
  };
  const sfxLast = {};
  function sfx(name) {
    try {
      if (!settings.sounds) return;
      const now = performance.now();
      if (now - (sfxLast[name] ?? -Infinity) < 40) return;
      sfxLast[name] = now;
      const ctx = ensureMetroAudio();
      if (!ctx) return;
      SFX[name].forEach((n) => {
        const t = ctx.currentTime + (n.t || 0);
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = n.type || 'sine';
        o.frequency.setValueAtTime(n.f[0], t);
        if (n.f[1] !== n.f[0]) o.frequency.exponentialRampToValueAtTime(n.f[1], t + n.d);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(n.g, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n.d);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t);
        o.stop(t + n.d + 0.02);
      });
    } catch (_) { /* sound is optional */ }
  }

  /** opts.undo: puts back what the action removed. Adds an Undo button. */
  function showToast(message, iconKey = null, opts = {}) {
    try {
      if (iconKey !== 'achievement' && typeof achSession !== 'undefined') {
        achSession.toastCountSession += 1;
        achSession.quietSec = 0;
      }
    } catch (_) {}
    let el = document.getElementById('pmv-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pmv-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('popover', 'manual');
      // Hovering pauses the countdown; leaving resumes it with the time that was left
      el.addEventListener('pointerenter', () => {
        if (!el.classList.contains('show')) return;
        clearTimeout(toastTimer);
        toastLeft -= Date.now() - toastSince;
      });
      el.addEventListener('pointerleave', () => { if (el.classList.contains('show')) armToast(el); });
      document.documentElement.appendChild(el);
    }

    el.replaceChildren();
    const iconName = iconKey ?? (opts.iconNode ? null : 'info');
    const paths = iconName ? iconPathsFor(iconName) : null;
    if (paths) {
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('width', '16');
      icon.setAttribute('height', '16');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '2');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('stroke-linejoin', 'round');
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = paths;   // static Lucide markup from TOAST_ICONS, not user input
      el.appendChild(icon);
    }
    if (opts.iconNode) {
      // A copy of the button's own icon, resized for the toast
      const node = opts.iconNode;
      node.setAttribute('width', '16');
      node.setAttribute('height', '16');
      node.removeAttribute('style');
      el.appendChild(node);
    }
    el.classList.toggle('pmv-toast-pink', opts.tone === 'pink' || iconKey === 'heart');
    const isError = iconKey === 'alert' || opts.tone === 'error';
    el.classList.toggle('pmv-toast-error', isError);
    if (isError) sfx('error');

    const text = document.createElement('span');
    text.textContent = message;
    const bar = document.createElement('span');
    bar.className = 'pmv-toast-bar';
    el.append(text, bar);
    const ms = opts.undo ? UNDO_MS : TOAST_MS;
    bar.style.animationDuration = ms + 'ms';
    if (opts.undo) {
      const undo = document.createElement('button');
      undo.type = 'button';
      undo.className = 'pmv-toast-undo';
      undo.textContent = 'Undo';
      undo.addEventListener('click', (e) => {
        e.stopPropagation();
        clearTimeout(toastTimer);
        el.classList.remove('show');
        opts.undo();
      }, { once: true });
      text.after(undo);
    }

    // Reopening the popover puts the toast back on top of the top layer
    if (el.showPopover) { try { el.hidePopover(); el.showPopover(); } catch (_) { /* z-index fallback */ } }
    void el.offsetWidth;
    el.classList.add('show');
    toastLeft = ms;
    // A new message under a resting pointer waits for it to leave, like the bar does
    if (el.matches(':hover')) { clearTimeout(toastTimer); toastSince = Date.now(); }
    else armToast(el);
  }

  function armToast(el) {
    toastSince = Date.now();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), Math.max(300, toastLeft));
  }

  /** Human-readable status line for an intentional change. */
  /** Layout toggles read as hidden/shown rather than on/off. */
  const VISIBILITY_KEYS = new Set(['hideLeftSidebar', 'hideHeader', 'hideRightColumn', 'plHidden']);
  function stateText(key, value) {
    if (VISIBILITY_KEYS.has(key)) return value ? 'hidden' : 'shown';
    return `turned ${value ? 'on' : 'off'}`;
  }

  function describeChange(key, value, offKey = null) {
    let msg;
    if (typeof value === 'boolean') {
      msg = `${LABELS[key]} ${stateText(key, value)}`;
    } else if (key === 'metroSound') {
      msg = `${LABELS[key]}: ${(METRO_SOUNDS.find(x => x[0] === value) || [0, value])[1]}`;
    } else if (typeof value === 'string') {
      msg = `${LABELS[key]}: ${value}`;
    } else {
      msg = `${LABELS[key]}: ${fmt(key, value)}`;
    }
    if (offKey) msg += ` · ${LABELS[offKey]} ${stateText(offKey, false)}`;
    return msg;
  }

  /**
   * Save a setting and apply it.
   * notify = false skips the status toast (used for live slider drags).
   */
  function save(key, value, notify = true) {
    if (key === 'goonMode' && value && !isGoonPage()) {
      showToast('Goon Mode works on video and playlist pages only', 'goonMode');
      return;
    }

    settings[key] = value;
    GM_setValue(profileStoreKey(key), value);
    if (key === 'perPageProfiles') loadSettings();

    // Theater and Goon are mutually exclusive
    let offKey = null;
    if (value && (key === 'goonMode' || key === 'theaterMode')) {
      const other = key === 'goonMode' ? 'theaterMode' : 'goonMode';
      if (settings[other]) {
        settings[other] = false;
        GM_setValue(profileStoreKey(other), false);
        offKey = other;
      }
    }

    apply();
    if (palIsOpen() && !PAL.dragging) palRender(true);
    if (key === 'showSessionTimer' || key === 'sessionGoalMin') updateSessionChip();
    if (notify) showToast(describeChange(key, value, offKey), key);

    // Achievement hooks for settings toggles
    try {
      if (key === 'goonMode' && value) flagSet('goonOn', 1);
      if (key === 'theaterMode' && value) flagSet('theaterOn', 1);
      if (key === 'ambientMode' && value) flagSet('ambientOn', 1);
      if (key === 'reducedMotion' && value) flagSet('reducedMotionOn', 1);
      if (key === 'perPageProfiles' && value) flagSet('profilesOn', 1);
      if (key === 'plHidden' && value) flagSet('queueHidden', 1);
      if (key === 'plCollapsed' && value) flagSet('plCollapsed', 1);
      if (key === 'tpdbToken' && value) flagSet('tokenSaved', 1);
      if (key === 'fontFamily' && value && value !== 'system-ui') flagSet('customFont', 1);
      if (key === 'accentColor' && value) noteAccentTried(value);
      if (key === 'metroBpm' && metroRunning) {
        achSession.metroBpmChanged = true;
        noteMetroBpm(value);
      }
      if (goonActive() && settings.hideLeftSidebar && settings.hideRightColumn && settings.hideHeader) {
        flagSet('fullVoid', 1);
      }
      evaluateAchievements();
    } catch (_) { /* achievements optional */ }
  }

