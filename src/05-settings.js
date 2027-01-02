  const defaults = {
    hideRightColumn: false,
    hideHeader: false,
    ambientMode: false,
    theaterMode: false,
    videoPage: true,
    goonMode: false,
    autoPip: false,
    shakePreview: true,
    shakeSensitivity: 'normal',
    goonAutoHide: false,
    goonAutoHideDelay: 3,
    fontFamily: 'system-ui',
    logoFont: 'site',
    accentColor: '#f97316',
    ambientSpread: 28,
    ambientBlur: 72,
    ambientBrightness: 0.62,
    ambientSaturate: 1.75,
    ambientScale: 1.08,
    goonVideoSize: 90,
    goonActionsScale: 1.1,
    toastGoonOffset: 96,
    plWidth: 380,
    plCollapsed: false,
    plHidden: false,
    plGoonOffset: 96,
    plShowControls: false,
    gridColumns: 0,
    pageMargin: 0,
    headerTopMargin: 20,
    searchBgBlur: 12,
    reducedMotion: false,
    sounds: true,
    debugBlur: false,
    debugBlurPx: 16,
    perPageProfiles: false,
    goonBtnLike: true,
    goonBtnDislike: true,
    goonBtnFavorite: true,
    goonBtnWatchLater: true,
    goonBtnPlaylist: true,
    goonBtnRepost: true,
    goonBtnDownload: true,
    goonBtnReport: true,
    // X-Ray / API
    xrayEnabled: false,
    tpdbToken: '',
    pmvApiKey: '', // PMVHaven API key (pmvh_…) for /user/* endpoints
    xrayHistory: true,
    xrayAutoSpotlight: false,
    xrayShowFlags: true,
    xrayShowSeen: true,
    xrayPillBottom: 70,
    xrayMaxNames: 60,
    xrayConcurrency: 4,
    xrayHitDays: 30,
    xrayMissDays: 2,
    xrayCacheMax: 1500,
    xrayHistoryMax: 500,
    favCue: true,
    favSound: true,
    favFirst: true,
    favOnly: false,
    favBirthdays: true,
    // Metronome
    metroBpm: 100,
    metroPulse: true,
    metroAmbientPulse: false,
    metroVolume: 0.35,
    metroSound: 'click',
    // Session goal (0 = off)
    sessionGoalMin: 0,
    showSessionTimer: false,
  };

  // Maps a setting key to the CSS class suffix used for per-button hiding (goon mode).
  const BTN_TOGGLES = {
    goonBtnLike: 'like',
    goonBtnDislike: 'dislike',
    goonBtnFavorite: 'favorite',
    goonBtnWatchLater: 'watchlater',
    goonBtnPlaylist: 'playlist',
    goonBtnRepost: 'repost',
    goonBtnDownload: 'download',
    goonBtnReport: 'report',
  };

  // Human-readable names for status messages
  const LABELS = {
    hideRightColumn: 'Recommendations',
    hideHeader: 'Header',
    ambientMode: 'Ambient glow',
    theaterMode: 'Theater Mode',
    videoPage: 'New video page',
    goonMode: 'Goon Mode',
    autoPip: 'Auto Picture-in-Picture',
    shakePreview: 'Shake to preview',
    shakeSensitivity: 'Shake sensitivity',
    goonAutoHide: 'Action bar auto-hide',
    goonAutoHideDelay: 'Auto-hide delay',
    fontFamily: 'Font',
    logoFont: 'Logo font',
    accentColor: 'Accent color',
    ambientSpread: 'Ambient spread',
    ambientBlur: 'Ambient blur',
    ambientBrightness: 'Ambient brightness',
    ambientSaturate: 'Ambient saturation',
    ambientScale: 'Ambient scale',
    goonVideoSize: 'Video size',
    goonActionsScale: 'Action buttons scale',
    gridColumns: 'Grid columns',
    plWidth: 'Playlist width',
    plHidden: 'Playlist queue',
    plShowControls: 'Playlist controls',
    pageMargin: 'Page margins',
    headerTopMargin: 'Hidden header margin',
    searchBgBlur: 'Search backdrop blur',
    goonBtnLike: 'Like button',
    goonBtnDislike: 'Dislike button',
    goonBtnFavorite: 'Favorite button',
    goonBtnWatchLater: 'Watch Later button',
    goonBtnPlaylist: 'Playlist button',
    goonBtnRepost: 'Repost button',
    goonBtnDownload: 'Download button',
    goonBtnReport: 'Report button',
    reducedMotion: 'Reduce motion',
    sounds: 'Sound effects',
    debugBlur: 'Debug blur',
    debugBlurPx: 'Debug blur strength',
    perPageProfiles: 'Per-page settings',
    xrayEnabled: 'X-Ray overlay',
    tpdbToken: 'ThePornDB token',
    pmvApiKey: 'PMVHaven API key',
    xrayHistory: 'Watched-video history',
    xrayAutoSpotlight: 'Auto-open spotlight',
    xrayShowFlags: 'Country flags',
    xrayShowSeen: 'Watched videos on card',
    xrayPillBottom: 'Pill height',
    xrayMaxNames: 'Names per video',
    xrayConcurrency: 'Parallel lookups',
    xrayHitDays: 'Keep found performers',
    xrayMissDays: 'Keep misses',
    xrayCacheMax: 'Cache size limit',
    xrayHistoryMax: 'History size limit',
    favCue: 'Favorite cue on video',
    favSound: 'Heartbeat sound on the cue',
    favFirst: 'Favorites first',
    favOnly: 'Auto-open only for favorites',
    favBirthdays: 'Birthday reminders',
    metroBpm: 'Metronome BPM',
    metroPulse: 'Metronome edge pulse',
    metroAmbientPulse: 'Metronome ambient pulse',
    metroVolume: 'Metronome volume',
    metroSound: 'Metronome sound',
    sessionGoalMin: 'Session goal',
    showSessionTimer: 'Session timer on screen',
  };

  const SEARCH_HISTORY_KEY = 'searchHistory';
  const SEARCH_HISTORY_MAX = 20;

  const settings = {};

  // Per-page profiles: these keys are stored separately for video and playlist pages (when enabled)
  const PROFILE_KEYS = [
    'hideRightColumn', 'hideHeader', 'theaterMode', 'goonMode', 'goonAutoHide',
    'goonVideoSize', 'goonActionsScale', 'goonAutoHideDelay', 'toastGoonOffset',
    'goonBtnLike', 'goonBtnDislike', 'goonBtnFavorite', 'goonBtnWatchLater',
    'goonBtnPlaylist', 'goonBtnRepost', 'goonBtnDownload', 'goonBtnReport',
    'plWidth', 'plCollapsed', 'plHidden', 'plGoonOffset', 'plShowControls',
    'gridColumns', 'pageMargin', 'headerTopMargin',
  ];

  /** 'video', 'playlist' or null (other pages). */
  const pageProfile = () =>
    /^\/playlists(\/|$)/.test(location.pathname) ? 'playlist' :
    /^\/video(\/|$)/.test(location.pathname) ? 'video' : null;

  let activeProfile = null;

  /** Storage key for a setting: scoped to the page profile when profiles are on. */
  const profileStoreKey = (key, profile = activeProfile) =>
    profile && settings.perPageProfiles && PROFILE_KEYS.includes(key) ? `${profile}:${key}` : key;

  /** Loads global settings, then the current page's profile values on top (when enabled). */
  function loadSettings() {
    activeProfile = pageProfile();
    for (const [k, v] of Object.entries(defaults)) {
      settings[k] = GM_getValue(k, v);
    }
    if (settings.perPageProfiles && activeProfile) {
      for (const k of PROFILE_KEYS) {
        settings[k] = GM_getValue(`${activeProfile}:${k}`, settings[k]);
      }
    }
  }
  loadSettings();

