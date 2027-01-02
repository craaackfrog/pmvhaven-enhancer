  // ---------------------------------------------------------------------------
  // Cross-tab sync
  // ---------------------------------------------------------------------------

  /** Settings changed in another tab arrive here with remote = true. */
  function initCrossTabSync() {
    if (typeof GM_addValueChangeListener !== 'function') return;
    for (const key of Object.keys(defaults)) {
      GM_addValueChangeListener(key, (_name, _oldValue, newValue, remote) => {
        if (!remote || newValue === undefined) return;
        if (settings.perPageProfiles && PROFILE_KEYS.includes(key)) return;
        settings[key] = newValue;
        apply();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Goon action bar auto-hide
  // ---------------------------------------------------------------------------

  let goonHideTimer = null;

  function goonAutoHideActive() {
    return goonActive() && !!settings.goonAutoHide;
  }

  function setGoonBarHidden(hidden) {
    document.documentElement.classList.toggle('pmv-goon-bar-hidden', hidden);
  }

  /** Show the bar and (re)start the idle countdown. */
  function wakeGoonBar() {
    if (!goonAutoHideActive()) return;
    setGoonBarHidden(false);
    clearTimeout(goonHideTimer);
    goonHideTimer = setTimeout(hideGoonBarIfIdle, settings.goonAutoHideDelay * 1000);
  }

  function hideGoonBarIfIdle() {
    goonHideTimer = null;
    if (!goonAutoHideActive()) return;
    // Keep the bar up while the pointer rests on it
    const bar = document.getElementById('pmv-goon-actions-host');
    if (bar && bar.matches(':hover')) {
      goonHideTimer = setTimeout(hideGoonBarIfIdle, settings.goonAutoHideDelay * 1000);
      return;
    }
    setGoonBarHidden(true);
  }

  function onUserActivity() {
    if (goonAutoHideActive()) wakeGoonBar();
  }

  // ---------------------------------------------------------------------------
  // Selector health check
  // ---------------------------------------------------------------------------

  /**
   * Each entry is checked only when its scope applies:
   *   'page'  - always
   *   'video' - only when the page contains a <video>
   *   'goon'  - only when Goon Mode is active and the page contains a <video>
   */
  const HEALTH_CHECKS = [
    { label: 'Left sidebar', sel: 'aside.sidebar-container', scope: 'page' },
    { label: 'Main content', sel: 'main.main-content, .main-content', scope: 'page' },
    { label: 'Two-column layout', sel: '.grid.grid-cols-1[class*="grid-cols-[1fr_"]', scope: 'page' },
    { label: 'Header', sel: 'header.header-glass', scope: 'page' },
    { label: 'Video player', sel: '.video-player-container, .hls-player-wrapper, .w-full.bg-black.rounded-lg.overflow-hidden.relative', scope: 'video' },
    { label: 'Goon action bar', test: () => !!document.getElementById('pmv-goon-actions-host'), scope: 'goon' },
  ];

  let healthState = { checkedAt: null, results: [], failing: [] };
  let healthTimer = null;

  function runHealthCheck() {
    const hasVideo = !!document.querySelector('video');
    const results = [];

    for (const c of HEALTH_CHECKS) {
      if (c.scope === 'video' && !hasVideo) continue;
      if (c.scope === 'goon' && !(hasVideo && goonActive())) continue;
      const ok = c.test ? c.test() : !!document.querySelector(c.sel);
      results.push({ label: c.label, ok });
    }

    healthState = {
      checkedAt: new Date(),
      results,
      failing: results.filter(r => !r.ok).map(r => r.label),
    };

    return healthState;
  }

  /** Debounced check so SPA navigation and late-loading content settle first. */
  function scheduleHealthCheck(delay = 2500) {
    clearTimeout(healthTimer);
    healthTimer = setTimeout(() => {
      const state = runHealthCheck();
      if (state.failing.length) {
        console.warn('[PMVHaven Enhancer] Selectors not found:', state.failing.join(', '));
      }
    }, delay);
  }

  // ---------------------------------------------------------------------------
  // Applying settings to the page
  // ---------------------------------------------------------------------------

  /** Tags the playlist panel's parts and mirrors playlist state onto <html>. */
  const CHEVRON_DOWN = 'm6 9 6 6 6-6';
  let plHeadH = 0;
  let plMeasuredAt = 0;
  function syncPlaylistDom() {
    const root = document.documentElement;
    const page = document.querySelector('.playlist-page');
    root.classList.toggle('pmv-pl-page', !!page);
    root.classList.toggle('pmv-pl-collapsed', !!settings.plCollapsed);
    root.classList.toggle('pmv-pl-controls', !!settings.plShowControls);
    root.classList.toggle('pmv-pl-hidden', !!settings.plHidden);
    if (!page) return;

    const grid = page.querySelector(':scope > .min-h-screen > .grid');
    const column = grid && grid.children[1];
    if (!column) return;
    const panel = column.matches('[style*="clamp"]') ? column : (column.querySelector('[style*="clamp"]') || column);
    const h2 = panel.querySelector('h2');
    if (!h2 || !panel.contains(h2)) return;
    panel.dataset.pmv = 'pl-panel';

    // Title row (the click target) sits inside the bordered shell; the shell also holds the
    // stats, Follow, controls, filter and Up Next. The list is the panel's other child.
    const titleRow = h2.closest('.flex.items-start');
    const shell = titleRow && titleRow.parentElement;
    if (!titleRow || !shell || !panel.contains(shell) || shell === panel) return;
    titleRow.dataset.pmv = 'pl-header';
    shell.dataset.pmv = 'pl-shell';
    for (let node = titleRow; node && node !== panel; node = node.parentElement) {
      const parent = node.parentElement;
      if (!parent) break;
      for (const sib of parent.children) if (sib !== node) sib.dataset.pmvBody = '1';
    }

    // Close link (which navigates away) becomes a collapse/expand chevron
    const close = titleRow.querySelector('a[title="Close"], a[title="Collapse"], a[title="Expand"]');
    if (close) {
      const title = settings.plCollapsed ? 'Expand' : 'Collapse';
      if (close.title !== title) close.title = title;
      close.dataset.pmvToggle = '1';
      const path = close.querySelector('svg path');
      if (path && path.getAttribute('d') !== CHEVRON_DOWN) path.setAttribute('d', CHEVRON_DOWN);
    }

    // Collapsed height: from the panel's top edge down to the bottom of the title row,
    // plus the shell's bottom padding and border. Measured at most every 400 ms.
    const now = performance.now();
    if (now - plMeasuredAt > 400) {
      plMeasuredAt = now;
      const pr = panel.getBoundingClientRect();
      const tr = titleRow.getBoundingClientRect();
      const shellCs = getComputedStyle(shell);
      const h = (tr.bottom - pr.top)
        + parseFloat(getComputedStyle(titleRow).marginBottom || 0)
        + parseFloat(shellCs.paddingBottom || 0)
        + parseFloat(shellCs.borderBottomWidth || 0)
        + parseFloat(getComputedStyle(panel).borderBottomWidth || 0);
      const rounded = Math.ceil(h);
      if (rounded > 0 && rounded !== plHeadH) {
        plHeadH = rounded;
        root.style.setProperty('--pmv-pl-head-h', `${rounded}px`);
      }
    }

    // Shuffle / Loop / Auto / Added row: lowest common ancestor of the Shuffle and Added buttons
    const buttons = [...panel.querySelectorAll('button')];
    const shuffle = buttons.find(b => b.textContent.trim() === 'Shuffle');
    const added = buttons.find(b => b.textContent.trim() === 'Added');
    if (shuffle && added) {
      let row = shuffle;
      while (row && !row.contains(added)) row = row.parentElement;
      if (row) row.dataset.pmv = 'pl-controls';
    }
  }

  /** Header click or chevron click toggles the playlist panel; links and buttons in the header keep working. */
  function onPlaylistHeaderClick(e) {
    const header = e.target.closest && e.target.closest('[data-pmv="pl-header"]');
    if (!header) return;
    const hit = e.target.closest('a, button, input, select, textarea, label');
    if (hit && !hit.dataset.pmvToggle) return;
    e.preventDefault();
    e.stopPropagation();
    save('plCollapsed', !settings.plCollapsed, false);
  }

  function applyDebugBlur() {
    const root = document.documentElement;
    root.classList.toggle('pmv-debug-blur', !!settings.debugBlur);
    root.style.setProperty('--pmv-debug-blur', `${Number(settings.debugBlurPx) || 0}px`);
  }
  applyDebugBlur(); // before the page draws, so no picture shows unblurred while it loads

  function apply() {
    const root = document.documentElement;
    const s = settings;

    // Defensive: Theater and Goon never both on (e.g. after a cross-tab race)
    if (s.goonMode && s.theaterMode) s.theaterMode = false;

    applyDebugBlur();

    // CSS variables (single source of truth; the static stylesheet only references them)
    root.style.setProperty('--ds-font', cssFont(s.fontFamily));
    root.style.setProperty('--ds-accent', s.accentColor);
    root.style.setProperty('--pmv-logo-font', logoFont(s.logoFont)[1]);
    root.style.setProperty('--pmv-logo-weight', logoFont(s.logoFont)[2]);
    loadLogoFont(s.logoFont);
    root.style.setProperty('--pmv-amb-spread', `${s.ambientSpread}%`);
    root.style.setProperty('--pmv-amb-blur', `${s.ambientBlur}px`);
    root.style.setProperty('--pmv-amb-bright', s.ambientBrightness);
    root.style.setProperty('--pmv-amb-sat', s.ambientSaturate);
    root.style.setProperty('--pmv-amb-scale', s.ambientScale);
    root.style.setProperty('--goon-actions-scale', s.goonActionsScale);
    root.style.setProperty('--pmv-goon-size', `${s.goonVideoSize}vw`);
    root.style.setProperty('--pmv-page-margin', `${s.pageMargin}px`);
    root.style.setProperty('--pmv-header-margin', `${s.headerTopMargin}px`);
    root.style.setProperty('--pmv-toast-goon-offset', `${s.toastGoonOffset}px`);
    root.style.setProperty('--pmv-pl-width', `${s.plWidth}px`);
    root.style.setProperty('--pmv-pl-goon-offset', `${s.plGoonOffset}px`);
    root.style.setProperty('--ds-blur', `${s.searchBgBlur}px`);

    const cols = Number(s.gridColumns) || 0;
    if (cols > 0) {
      root.style.setProperty('--pmv-grid-cols', String(cols));
      root.classList.add('pmv-grid-override');
    } else {
      root.classList.remove('pmv-grid-override');
    }

    // Layout / mode classes
    const goon = goonActive();
    root.classList.toggle('pmv-hide-right', s.hideRightColumn);
    root.classList.toggle('pmv-hide-header', s.hideHeader);
    root.classList.toggle('pmv-theater-mode', s.theaterMode);
    root.classList.toggle('pmv-goon-mode', goon);
    root.classList.toggle('pmv-both-hidden', bothSidebarsHidden());
    root.classList.toggle('pmv-reduce-motion', !!s.reducedMotion);
    root.classList.toggle('ds-reduce-motion', !!s.reducedMotion);

    // Per-button goon toggles
    for (const [key, suffix] of Object.entries(BTN_TOGGLES)) {
      root.classList.toggle('pmv-no-btn-' + suffix, !s[key]);
    }

    // Goon action bar auto-hide state
    const autoHide = goonAutoHideActive();
    root.classList.toggle('pmv-goon-autohide', autoHide);
    if (!autoHide) {
      clearTimeout(goonHideTimer);
      goonHideTimer = null;
      root.classList.remove('pmv-goon-bar-hidden');
    } else if (!goonHideTimer && !root.classList.contains('pmv-goon-bar-hidden')) {
      wakeGoonBar();
    }

    markGoonActionBar();
    syncAutoPip();
    syncPlaylistDom();
    handleAmbient();
    syncVideoPage(); // last: ambient light puts a box around the player
  }

  // ---------------------------------------------------------------------------
  // Goon mode: locate the native action-button row and tag it for CSS
  // ---------------------------------------------------------------------------

  /**
   * Find the native action-button row and tag it so CSS can float it in goon mode.
   * Live DOM uses titles like "Sign in to download" / "Report Video" / "Like" / etc.
   */
  /** The native action-button row (Like, Download, Report...) on the current page, or null. */
  function findActionBar() {
    const candidates = document.querySelectorAll('div.flex.items-center.gap-2, div.flex.items-center.gap-2.flex-wrap');
    let bar = null;

    // Prefer the row that holds Download / Report / Like action buttons (not player chrome)
    for (const el of candidates) {
      const joined = Array.from(el.querySelectorAll(':scope > button'))
        .map(b => (b.getAttribute('title') || '') + ' ' + (b.textContent || ''))
        .join(' | ');
      if (!/download|report|like|dislike|favorite|watch later|playlist|repost/i.test(joined)) continue;
      // Exclude pure player control clusters
      if (/skip back|skip forward|play\/pause|theater/i.test(joined) && !/download|report|like/i.test(joined)) continue;
      if (el.querySelectorAll(':scope > button').length >= 1) {
        bar = el;
        if (/download|report/i.test(joined)) break;
      }
    }

    // Fallback: any row whose direct child is a Like button
    if (!bar) bar = document.querySelector('div:has(> button[title*="Like"])');
    return bar || null;
  }

  function markGoonActionBar() {
    if (!goonActive()) {
      document.querySelectorAll('#pmv-goon-actions-host').forEach(el => el.removeAttribute('id'));
      document.querySelectorAll('#pmv-goon-actions-shell').forEach(el => el.removeAttribute('id'));
      return;
    }

    if (document.getElementById('pmv-goon-actions-host')) return;

    const bar = findActionBar();
    if (!bar) return;

    bar.id = 'pmv-goon-actions-host';

    // Tag the nearest space-y-4 / border-b ancestor as the shell so hide-rules can spare it
    let shell = bar.parentElement;
    while (shell && shell !== document.body) {
      if (shell.classList && (shell.classList.contains('space-y-4') || /border-b/.test(shell.className || ''))) {
        shell.id = 'pmv-goon-actions-shell';
        break;
      }
      shell = shell.parentElement;
    }
  }

