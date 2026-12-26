  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  /** Quote named fonts; leave CSS generic families unquoted so they keep working. */
  const GENERIC_FONTS = new Set(['system-ui', 'monospace', 'serif', 'sans-serif']);
  function cssFont(name) {
    const n = name || 'system-ui';
    const family = GENERIC_FONTS.has(n) ? n : `"${n}"`;
    return `${family}, system-ui, sans-serif`;
  }

  /** Display formatting for slider values, keyed by setting. */
  const METRO_SOUNDS = [['click', 'Click'], ['wood', 'Woodblock'], ['hat', 'Hi-hat'], ['beep', 'Beep']];

  const FORMAT = {
    gridColumns: v => (v === 0 ? 'Auto' : String(v)),
    ambientBrightness: v => v.toFixed(2),
    ambientSaturate: v => v.toFixed(2),
    ambientScale: v => v.toFixed(2),
    goonActionsScale: v => v.toFixed(1) + 'x',
    toastGoonOffset: v => Math.round(v) + 'px',
    plWidth: v => Math.round(v) + 'px',
    plGoonOffset: v => Math.round(v) + 'px',
    xrayPillBottom: v => Math.round(v) + 'px',
    xrayMaxNames: v => Math.round(v) + ' names',
    xrayConcurrency: v => Math.round(v) + (Math.round(v) === 1 ? ' request' : ' requests'),
    xrayHitDays: v => Math.round(v) + (Math.round(v) === 1 ? ' day' : ' days'),
    xrayMissDays: v => Math.round(v) + (Math.round(v) === 1 ? ' day' : ' days'),
    xrayCacheMax: v => Math.round(v) + ' lookups',
    xrayHistoryMax: v => Math.round(v) + ' videos',
    goonVideoSize: v => Math.round(v) + '%',
    ambientSpread: v => Math.round(v) + '%',
    goonAutoHideDelay: v => Math.round(v) + 's',
    metroBpm: v => Math.round(v) + ' BPM',
    metroVolume: v => Math.round(Number(v) * 100) + '%',
    sessionGoalMin: v => (Number(v) <= 0 ? 'Off' : Math.round(v) + ' min'),
  };
  const fmt = (key, v) => (FORMAT[key] ? FORMAT[key](Number(v)) : Math.round(Number(v)) + 'px');

  function bothSidebarsHidden() {
    return (settings.hideLeftSidebar || settings.theaterMode || goonActive()) &&
           (settings.hideRightColumn || settings.theaterMode || goonActive());
  }

  // ---------------------------------------------------------------------------
  // Goon Mode gating (single source of truth)
  // ---------------------------------------------------------------------------

  /** Goon Mode only applies on video and playlist pages. */
  function isGoonPage() {
    return /^\/(video|playlists|random)(\/|$)/.test(location.pathname);
  }

  /** Goon Mode is on in settings AND the current page allows it. */
  function goonActive() {
    return !!settings.goonMode && isGoonPage();
  }

