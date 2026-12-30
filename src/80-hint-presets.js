  // ---------------------------------------------------------------------------
  // Keyboard hint (bottom-left)
  // ---------------------------------------------------------------------------

  function createHintRoot() {
    if (document.getElementById('pmv-hint-root')) return;

    const root = document.createElement('div');
    root.id = 'pmv-hint-root';
    root.innerHTML = `
      <button id="pmv-hint-tab" aria-label="Keyboard shortcuts">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.001M10 8h.001M14 8h.001M18 8h.001M8 12h.001M12 12h.001M16 12h.001M7 16h10"/>
        </svg>
      </button>
      <div id="pmv-hint-panel">
        <div class="pmv-hint-title">Enhancer shortcuts</div>
        <div><b>S</b> Sidebar · <b>R</b> Recs · <b>H</b> Header</div>
        <div><b>A</b> Ambient · <b>T</b> Theater · <b>G</b> Goon</div>
        <div><b>P</b> Picture-in-picture · <b>Q</b> Queue · <b>/</b> Panel</div>
        <div><b>M</b> Metronome · <b>B</b> Tap BPM</div>
        <div><b>Shift+Space</b> Quick search</div>
        <div class="pmv-hint-note">Site hotkeys are disabled, except F (fullscreen) and Space (pause).</div>
      </div>
    `;
    document.documentElement.appendChild(root);
  }

  // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------

  const DEFAULT_ACCENT = defaults.accentColor;
  const PRESET_DEFAULTS = ['#f97316', '#ff24af', '#22d3ee', '#a78bfa'];
  const PRESET_MAX = 12;
  const HEX_RE = /^#[0-9a-f]{6}$/i;

  function getPresets() {
    const list = GM_getValue('accentPresets', PRESET_DEFAULTS);
    return Array.isArray(list) ? list.filter(h => typeof h === 'string' && HEX_RE.test(h)).map(h => h.toLowerCase()) : PRESET_DEFAULTS.slice();
  }

  const SLIDERS = {
    layout: [
      ['gridColumns', 'Grid Columns', 0, 6, 1, '0 = Site default (Auto)'],
      ['pageMargin', 'Page Margins (L/R)', 0, 500, 10, 'Only applies when both sidebars are hidden'],
      ['headerTopMargin', 'Hidden Header Margin', 0, 150, 5],
    ],
    goon: [
      ['goonVideoSize', 'Video Size', 60, 98, 1],
      ['goonActionsScale', 'Action Buttons Scale', 0.5, 2.0, 0.1],
      ['goonAutoHideDelay', 'Auto-hide Delay', 1, 10, 1, 'Idle time before the action bar hides'],
      ['toastGoonOffset', 'Toast Height', 48, 200, 4, 'Distance of the status toast above the action bar'],
    ],
    ambient: [
      ['ambientSpread', 'Spread', 8, 50, 1],
      ['ambientBlur', 'Blur', 20, 120, 2],
      ['ambientBrightness', 'Brightness', 0.3, 1.2, 0.02],
      ['ambientSaturate', 'Saturation', 0.8, 2.5, 0.05],
      ['ambientScale', 'Scale', 0.5, 1.4, 0.02],
    ],
    playlist: [
      ['plWidth', 'Panel Width', 260, 520, 10, 'Playlist panel, collapsed and expanded'],
      ['plGoonOffset', 'Panel Offset', 48, 200, 4, 'Distance of the playlist panel above the action bar'],
    ],
    appearance: [
      ['searchBgBlur', 'Search Backdrop Blur', 0, 30, 1],
      ['debugBlurPx', 'Debug blur strength', 2, 40, 2],
    ],
    metro: [
      ['metroBpm', 'Tempo (BPM)', 40, 200, 1, 'Beats per minute'],
      ['metroVolume', 'Click volume', 0, 1, 0.05],
    ],
    xray: [
      ['xrayPillBottom', 'Pill height', 50, 160, 2, 'Distance of the performer pill above the bottom edge'],
      ['xrayMaxNames', 'Names read per video', 10, 120, 5, 'Most performer names taken from one video'],
      ['xrayConcurrency', 'Parallel lookups', 1, 8, 1, 'Requests in flight at once'],
      ['xrayHitDays', 'Keep found performers (days)', 1, 90, 1, 'How long a found performer stays cached'],
      ['xrayMissDays', 'Keep misses (days)', 1, 30, 1, 'How long a name with no match stays cached'],
      ['xrayCacheMax', 'Cache size limit', 100, 5000, 100, 'Oldest lookups are dropped past this'],
      ['xrayHistoryMax', 'History size limit', 50, 2000, 50, 'Oldest watched videos are dropped past this'],
    ],
    session: [
      ['sessionGoalMin', 'Session goal', 0, 120, 5, '0 = Off · toast + coin when reached'],
    ],
  };


  const BTN_LABELS = [
    ['goonBtnLike', 'Like'],
    ['goonBtnDislike', 'Dislike'],
    ['goonBtnFavorite', 'Favorite'],
    ['goonBtnWatchLater', 'Watch Later'],
    ['goonBtnPlaylist', 'Playlist'],
    ['goonBtnRepost', 'Repost'],
    ['goonBtnDownload', 'Download'],
    ['goonBtnReport', 'Report'],
  ];

  const FONT_OPTIONS = [
    ['system-ui', 'System UI'],
    ['Inter', 'Inter'],
    ['Roboto', 'Roboto'],
    ['Segoe UI', 'Segoe UI'],
    ['Arial', 'Arial'],
    ['Helvetica Neue', 'Helvetica Neue'],
    ['Georgia', 'Georgia'],
    ['monospace', 'Monospace'],
  ];

