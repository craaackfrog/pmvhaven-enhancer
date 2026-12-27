  // ---------------------------------------------------------------------------
  // Achievements (1–50 + ritual / endurance)
  // ---------------------------------------------------------------------------


  const ACH_KEY = 'achievements_v1';
  const ACH_ICON_SVG = TROPHY_ICON;

  /** Runtime session trackers (not all persisted). */
  const achSession = {
    metroRunSec: 0,
    metroSlowSec: 0,
    metroFastSec: 0,
    metroLockedSec: 0,
    metroStartBpm: null,
    metroBpmChanged: false,
    metroPulseWholeRun: true,
    sessionVideos: 0,
    hotkeysUsed: new Set(),
    accentsTried: new Set(),
    autoHideSec: 0,
    sameVideoSec: 0,
    goonPureSec: 0,
    quietSec: 0,
    toastCountSession: 0,
    peakBpmThisRun: null,
    minBpmThisRun: null,
    bpmDropArmed: false,
    bpmDropHoldSec: 0,
    noSeekBack: true,
    maxWatchFrac: 0,
    cleanMetroStopped: false,
  };

  function loadAchStore() {
    const raw = GM_getValue(ACH_KEY, null);
    if (raw && typeof raw === 'object') {
      return {
        unlocked: raw.unlocked && typeof raw.unlocked === 'object' ? raw.unlocked : {},
        flags: raw.flags && typeof raw.flags === 'object' ? raw.flags : {},
      };
    }
    return { unlocked: {}, flags: {} };
  }

  let achStore = loadAchStore();

  function saveAchStore() {
    GM_setValue(ACH_KEY, {
      unlocked: achStore.unlocked,
      flags: achStore.flags,
    });
  }

  function flagGet(key, fallback) {
    const v = achStore.flags[key];
    return v === undefined ? fallback : v;
  }

  function flagSet(key, value) {
    achStore.flags[key] = value;
    saveAchStore();
  }

  function flagInc(key, by = 1) {
    const n = (Number(achStore.flags[key]) || 0) + by;
    achStore.flags[key] = n;
    saveAchStore();
    return n;
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function noteMetroBpm(bpm) {
    const day = todayKey();
    let bag = achStore.flags.metroBpmsDay;
    if (!bag || bag.day !== day || !Array.isArray(bag.list)) bag = { day, list: [] };
    const b = Math.round(bpm);
    if (!bag.list.includes(b)) {
      bag.list.push(b);
      achStore.flags.metroBpmsDay = bag;
      saveAchStore();
    }
    return bag.list.length;
  }

  function playGoldCoin() {
    if (!settings.sounds) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!window.__pmvAchAudio) window.__pmvAchAudio = new AC();
      const ctx = window.__pmvAchAudio;
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      // metallic coin: two short high tones + soft noise tick
      const tones = [1244, 1866, 2488];
      tones.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        const start = t + i * 0.045;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(0.22 - i * 0.04, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.24);
      });
    } catch (_) { /* ignore */ }
  }

  /** Session goal chime: a rising three-note arpeggio, distinct from the achievement coin. */
  function playGoalChime() {
    if (!settings.sounds) return;
    const ctx = ensureMetroAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    [[659.25, 0], [987.77, 0.12], [1318.51, 0.24]].forEach(([freq, at]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0 + at);
      g.gain.setValueAtTime(0.0001, t0 + at);
      g.gain.exponentialRampToValueAtTime(0.18, t0 + at + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + 0.45);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0 + at);
      osc.stop(t0 + at + 0.5);
    });
  }

  function showAchToast(name) {
    playGoldCoin();
    showToast(`Achievement · ${name}`, 'achievement');
  }

  /** Catalog: id, name, description, optional target for progress bars, value() current progress. */
  const ACHIEVEMENTS = [
    // Metronome 1–12
    { id: 'first_metro', name: 'First click', desc: 'Start the metronome once.', target: 1, value: () => flagGet('metroStarts', 0) },
    { id: 'metro_10m', name: 'Steady 10', desc: 'Keep it running for 10 minutes.', target: 600, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_30m', name: 'Half hour under the click', desc: '30 minutes in one run.', target: 1800, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_60m', name: 'Hour hand', desc: '60 minutes in one run.', target: 3600, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_120m', name: 'Marathon tick', desc: '2 hours in one run.', target: 7200, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_slow', name: 'Slow burn', desc: '15 minutes at 60 BPM or slower.', target: 900, value: () => Math.max(flagGet('metroBestSlowSec', 0), achSession.metroSlowSec) },
    { id: 'metro_fast', name: 'Machine gun', desc: '5 minutes at 160 BPM or faster.', target: 300, value: () => Math.max(flagGet('metroBestFastSec', 0), achSession.metroFastSec) },
    { id: 'metro_tourist', name: 'Tempo tourist', desc: 'Use 5 different tempos in one day.', target: 5, value: () => {
      const bag = achStore.flags.metroBpmsDay;
      return bag && bag.day === todayKey() && Array.isArray(bag.list) ? bag.list.length : 0;
    }},
    { id: 'metro_locked', name: 'Locked in', desc: 'Hold one tempo for 30 minutes.', target: 1800, value: () => Math.max(flagGet('metroBestLockedSec', 0), achSession.metroLockedSec) },
    { id: 'metro_pulse', name: 'Pulse enjoyer', desc: 'Finish a 5-minute run with the edge flash on.', target: 1, value: () => flagGet('metroPulseRun', 0) },
    { id: 'metro_glow', name: 'Glow sync', desc: '15 minutes with the glow pulse and ambient lighting on.', target: 900, value: () => Math.max(flagGet('metroBestGlowSec', 0), flagGet('metroGlowSecRun', 0)) },
    { id: 'chip_pilot', name: 'Chip pilot', desc: 'Drag the metronome chip.', target: 1, value: () => flagGet('chipDragged', 0) },

    // Goon / layout 13–18
    { id: 'first_goon', name: 'First goon', desc: 'Turn on Goon mode.', target: 1, value: () => flagGet('goonOn', 0) },
    { id: 'theater_night', name: 'Theater night', desc: 'Turn on theater mode.', target: 1, value: () => flagGet('theaterOn', 0) },
    { id: 'full_void', name: 'Full void', desc: 'Goon mode with both columns and the header hidden.', target: 1, value: () => flagGet('fullVoid', 0) },
    { id: 'bar_whisperer', name: 'Bar whisperer', desc: 'Keep the action bar auto-hiding for 20 minutes.', target: 1200, value: () => Math.max(flagGet('autoHideBestSec', 0), achSession.autoHideSec) },
    { id: 'button_monk', name: 'Button monk', desc: 'Hide 4 or more floating buttons and finish a video.', target: 1, value: () => flagGet('buttonMonk', 0) },
    { id: 'wide_boy', name: 'Wide boy', desc: 'Watch a video at 95% size or larger.', target: 1, value: () => flagGet('wideBoy', 0) },

    { id: 'streak_ish', name: 'Streak-ish', desc: 'Watch 3 videos in one session.', target: 3, value: () => achSession.sessionVideos },

    // Ambient / look 29–33
    { id: 'first_glow', name: 'First glow', desc: 'Turn on ambient lighting.', target: 1, value: () => flagGet('ambientOn', 0) },
    { id: 'mood_board', name: 'Mood board', desc: 'Try 3 different accent colors.', target: 3, value: () => (Array.isArray(achStore.flags.accentsTried) ? achStore.flags.accentsTried.length : 0) },
    { id: 'custom_blood', name: 'Custom blood', desc: 'Set an accent color that isn\'t a preset.', target: 1, value: () => flagGet('customAccent', 0) },
    { id: 'type_nerd', name: 'Type nerd', desc: 'Pick a font other than the system default.', target: 1, value: () => flagGet('customFont', 0) },
    { id: 'soft_eyes', name: 'Soft eyes', desc: 'Turn on reduce motion.', target: 1, value: () => flagGet('reducedMotionOn', 0) },

    // X-Ray 34–37
    { id: 'badge_check', name: 'Badge check', desc: 'Show a successful X-Ray card.', target: 1, value: () => flagGet('xraySuccess', 0) },
    { id: 'cast_call', name: 'Cast call', desc: 'Find 3 or more performers in one X-Ray.', target: 1, value: () => flagGet('xrayCast3', 0) },
    { id: 'token_bearer', name: 'Token bearer', desc: 'Save your ThePornDB key.', target: 1, value: () => flagGet('tokenSaved', 0) },
    { id: 'no_match', name: 'No match, still trying', desc: 'Run X-Ray and find nobody.', target: 1, value: () => flagGet('xrayEmpty', 0) },
    // X-Ray+ (3.5.4)
    { id: 'full_cast', name: 'Full cast', desc: 'Find 10 or more performers in one X-Ray.', target: 10, value: () => flagGet('xrayMaxCast', 0) },
    { id: 'ensemble', name: 'Ensemble', desc: 'Find 25 or more performers in one X-Ray.', target: 25, hidden: true, value: () => flagGet('xrayMaxCast', 0) },
    { id: 'globetrotter', name: 'Globetrotter', desc: 'Find performers from 5 countries across your X-Rays.', target: 5, hidden: true, value: () => { const c = flagGet('xrayCountries', []); return Array.isArray(c) ? c.length : 0; } },
    { id: 'birthday_wish', name: 'Birthday wish', desc: 'A performer on X-Ray has a birthday within 7 days.', target: 1, hidden: true, value: () => flagGet('xrayBirthdaySoon', 0) },
    { id: 'deja_vu', name: 'Déjà vu', desc: 'A performer appears in 3 or more other watched videos.', target: 3, hidden: true, value: () => flagGet('xrayMaxSeen', 0) },
    // Favorites (3.5.16)
    { id: 'fav_first_star', name: 'First star', desc: 'Favorite your first performer.', target: 1, value: () => favCount() },
    { id: 'fav_fan_club', name: 'Fan club', desc: 'Keep 10 favorites.', target: 10, value: () => favCount() },
    { id: 'fav_spotted', name: 'Spotted', desc: 'A favorite shows up in a video for the first time.', target: 1, value: () => flagGet('favSpotted', 0) },
    { id: 'fav_hat_trick', name: 'Hat trick', desc: 'A favorite shows up in 3 different videos.', target: 3, value: () => favVideoCount() },
    { id: 'fav_front_row', name: 'Front row', desc: 'A favorite leads a row of performers.', target: 1, value: () => flagGet('favFrontRow', 0) },
    { id: 'fav_birthday_fan', name: 'Birthday fan', desc: 'A favorite has a birthday within 7 days.', target: 1, value: () => (favBirthdaySoon() ? 1 : 0) },
    { id: 'fav_curator', name: 'Curator', desc: 'Write notes on 5 favorites.', target: 5, value: () => favNotesCount() },
    { id: 'fav_full_house', name: 'Full house', desc: 'Every performer in a video is a favorite.', target: 1, hidden: true, value: () => flagGet('favFullHouse', 0) },
    { id: 'fav_changed_mind', name: 'Changed my mind', desc: 'Unfavorite someone, then favorite them again.', target: 1, hidden: true, value: () => flagGet('favRefav', 0) },
    { id: 'fav_marathon', name: 'Marathon', desc: 'Favorites show up in 10 videos in one session.', target: 10, hidden: true, value: () => (achSession.favKeys ? achSession.favKeys.size : 0) },
    { id: 'regular', name: 'Regular', desc: 'A performer appears in 10 or more other watched videos.', target: 10, hidden: true, value: () => flagGet('xrayMaxSeen', 0) },
    { id: 'living_archive', name: 'Living archive', desc: 'Your watched history covers 25 videos.', target: 25, value: () => flagGet('xrayVideosRecorded', 0) },
    { id: 'spotlight_open', name: 'Spotlight', desc: 'Open the X-Ray card.', target: 1, value: () => flagGet('xraySpotlight', 0) },
    { id: 'carousel', name: 'Carousel', desc: 'Change performer on the X-Ray row 10 times.', target: 10, value: () => flagGet('xrayArrowSteps', 0) },
    { id: 'read_between', name: 'Read between the lines', desc: 'Expand a performer bio.', target: 1, value: () => flagGet('xrayBioMore', 0) },
    { id: 'right_person', name: 'Right person', desc: 'Pick the right performer with Wrong person?', target: 1, value: () => flagGet('xrayPicks', 0) },
    { id: 'second_opinion', name: 'Second opinion', desc: 'Correct 3 matches with Wrong person?', target: 3, value: () => flagGet('xrayPicks', 0) },
    { id: 'save_api', name: 'Save the API', desc: 'Get 50 X-Ray lookups from the cache.', target: 50, value: () => flagGet('xrayCacheHits', 0) },
    { id: 'old_hand', name: 'Old hand', desc: 'Identify 100 different performers.', target: 100, value: () => flagGet('xrayPerformersSeen', 0) },
    { id: 'clean_slate', name: 'Clean slate', desc: 'Clear the X-Ray lookup cache.', target: 1, hidden: true, value: () => flagGet('xrayCacheCleared', 0) },

    // Playlist / queue 38–41
    { id: 'queue_jockey', name: 'Queue jockey', desc: 'Step through the queue with [ or ].', target: 1, value: () => flagGet('queueStep', 0) },
    { id: 'top_stack', name: 'Top of the stack', desc: 'Jump to the top of the queue with J.', target: 1, value: () => flagGet('queueTop', 0) },
    { id: 'ghost_queue', name: 'Ghost queue', desc: 'Hide the playlist queue.', target: 1, value: () => flagGet('queueHidden', 0) },
    { id: 'panel_fold', name: 'Panel fold', desc: 'Collapse the playlist panel.', target: 1, value: () => flagGet('plCollapsed', 0) },

    // Power user 42–50
    { id: 'keyboard_native', name: 'Keyboard native', desc: 'Use 10 different enhancer hotkeys.', target: 10, value: () => (Array.isArray(achStore.flags.hotkeysUsed) ? achStore.flags.hotkeysUsed.length : achSession.hotkeysUsed.size) },
    { id: 'search_ninja', name: 'Search ninja', desc: 'Open quick search with Shift+Space.', target: 1, value: () => flagGet('searchUsed', 0) },
    { id: 'pip_dip', name: 'PiP dip', desc: 'Enter picture-in-picture.', target: 1, value: () => flagGet('pipUsed', 0) },
    { id: 'profile_splitter', name: 'Profile splitter', desc: 'Turn on per-page settings.', target: 1, value: () => flagGet('profilesOn', 0) },
    { id: 'backup_cultist', name: 'Backup cultist', desc: 'Export your settings once.', target: 1, value: () => flagGet('exportDone', 0) },
    { id: 'time_traveler', name: 'Time traveler', desc: 'Import settings from a file.', target: 1, value: () => flagGet('importDone', 0) },
    { id: 'health_freak', name: 'Health freak', desc: 'Run a page health check.', target: 1, value: () => flagGet('healthRecheck', 0) },
    { id: 'shortcut_scholar', name: 'Shortcut scholar', desc: 'Open the keyboard shortcuts.', target: 1, value: () => flagGet('helpOpened', 0) },

    // Endurance / ritual (not feature-touring)
    { id: 'session_15', name: 'Getting warm', desc: '15 minutes in one session.', target: 900, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'session_45', name: 'In the zone', desc: '45 minutes in one session.', target: 2700, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'session_90', name: 'Deep cut', desc: '90 minutes in one session.', target: 5400, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'after_midnight', name: 'After midnight', desc: '20 minutes or more in a session before 5am.', target: 1, value: () => flagGet('afterMidnight20', 0) },
    { id: 'same_video_20', name: 'One track mind', desc: 'Stay on the same video for 20 minutes.', target: 1200, value: () => flagGet('bestSameVideoSec', 0) },
    { id: 'day_streak_2', name: 'Came back', desc: 'Sessions on two days in a row.', target: 2, value: () => flagGet('dayStreak', 0) },
    { id: 'day_streak_5', name: 'Habit forming', desc: 'Sessions five days in a row.', target: 5, value: () => flagGet('dayStreak', 0) },
    { id: 'weekend_double', name: 'Weekend double', desc: 'Sessions on both Saturday and Sunday.', target: 1, value: () => flagGet('weekendDouble', 0) },
    { id: 'five_sitting', name: 'Five deep', desc: '5 videos in one sitting.', target: 5, value: () => achSession.sessionVideos },
    { id: 'metro_1000_ticks', name: 'Thousand ticks', desc: '1,000 metronome beats in one run.', target: 1000, value: () => Math.max(flagGet('metroBestTicks', 0), Math.floor(achSession.metroRunSec * (Number(settings.metroBpm) || 100) / 60)) },
    { id: 'bpm_drop_hold', name: 'Gear down', desc: 'Drop the tempo by 20 or more and hold it for 10 minutes.', target: 1, value: () => flagGet('bpmDropHold', 0) },
    { id: 'goon_pure', name: 'Void loyal', desc: '30 minutes in a session without leaving Goon mode.', target: 1, value: () => flagGet('goonPure30', 0) },
    { id: 'quiet_run', name: 'Quiet run', desc: '20 minutes with no messages.', target: 1, value: () => flagGet('quietRun20', 0) },
    { id: 'still_here', name: 'Still here?', desc: 'Keep this tab open for 2 hours.', target: 7200, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'clean_exit', name: 'Clean exit', desc: 'Stop the metronome before leaving Goon mode.', target: 1, value: () => flagGet('cleanExit', 0) },
    { id: 'no_skip', name: 'No skip', desc: 'Watch a video from start to 90% without seeking back.', target: 1, value: () => flagGet('noSkip', 0) },

    // New tools
    { id: 'goal_setter', name: 'Goal setter', desc: 'Complete a session goal.', target: 1, value: () => flagGet('sessionGoalDone', 0) },
    { id: 'tap_tempo', name: 'Tap tempo', desc: 'Set the tempo by tapping.', target: 1, value: () => flagGet('tapBpmUsed', 0) },
  ];

  function isUnlocked(id) {
    return !!achStore.unlocked[id];
  }

  function unlockAchievement(id) {
    if (isUnlocked(id)) return false;
    const def = ACHIEVEMENTS.find(a => a.id === id);
    if (!def) return false;
    achStore.unlocked[id] = Date.now();
    saveAchStore();
    showAchToast(def.name);
    return true;
  }

  function evaluateAchievements() {
    let changed = false;
    for (const a of ACHIEVEMENTS) {
      if (isUnlocked(a.id)) continue;
      let cur = 0;
      try { cur = Number(a.value()) || 0; } catch (_) { cur = 0; }
      const target = a.target || 1;
      if (cur >= target) {
        if (unlockAchievement(a.id)) changed = true;
      }
    }
    return changed;
  }

  function formatAchProgress(cur, target) {
    if (target >= 120) {
      // time-like
      const c = Math.min(cur, target);
      const fmt = (s) => {
        const m = Math.floor(s / 60);
        if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
        if (m > 0) return `${m}m`;
        return `${Math.floor(s)}s`;
      };
      return `${fmt(c)} / ${fmt(target)}`;
    }
    return `${Math.min(Math.floor(cur), target)} / ${target}`;
  }

  function noteHotkeyUsed(key) {
    const k = String(key).toLowerCase();
    achSession.hotkeysUsed.add(k);
    let arr = Array.isArray(achStore.flags.hotkeysUsed) ? achStore.flags.hotkeysUsed.slice() : [];
    if (!arr.includes(k)) {
      arr.push(k);
      achStore.flags.hotkeysUsed = arr;
      saveAchStore();
    }
    evaluateAchievements();
  }

  function noteAccentTried(color) {
    if (!color) return;
    const c = String(color).toLowerCase();
    let arr = Array.isArray(achStore.flags.accentsTried) ? achStore.flags.accentsTried.slice() : [];
    if (!arr.includes(c)) {
      arr.push(c);
      achStore.flags.accentsTried = arr;
      saveAchStore();
    }
    const presets = new Set((typeof getPresets === 'function' ? getPresets() : []).map(x => String(x).toLowerCase()));
    if (!presets.has(c) && c !== String(defaults.accentColor).toLowerCase()) {
      flagSet('customAccent', 1);
    }
    evaluateAchievements();
  }

  function onMetroSessionTick() {
    if (!metroRunning) return;
    achSession.metroRunSec += 1;
    const bpm = Math.round(Number(settings.metroBpm) || 100);
    if (!achSession.metroBpmChanged) achSession.metroLockedSec += 1;
    if (bpm <= 60) achSession.metroSlowSec += 1;
    if (bpm >= 160) achSession.metroFastSec += 1;

    if (settings.metroPulse === false) achSession.metroPulseWholeRun = false;

    if (settings.metroAmbientPulse && settings.ambientMode) {
      achStore.flags.metroGlowSecRun = (Number(achStore.flags.metroGlowSecRun) || 0) + 1;
    }

    // bests (persist occasionally)
    if (achSession.metroRunSec > flagGet('metroBestRunSec', 0)) flagSet('metroBestRunSec', achSession.metroRunSec);
    if (achSession.metroSlowSec > flagGet('metroBestSlowSec', 0)) flagSet('metroBestSlowSec', achSession.metroSlowSec);
    if (achSession.metroFastSec > flagGet('metroBestFastSec', 0)) flagSet('metroBestFastSec', achSession.metroFastSec);
    if (achSession.metroLockedSec > flagGet('metroBestLockedSec', 0)) flagSet('metroBestLockedSec', achSession.metroLockedSec);
    const glowRun = Number(achStore.flags.metroGlowSecRun) || 0;
    if (glowRun > flagGet('metroBestGlowSec', 0)) flagSet('metroBestGlowSec', glowRun);

    if (achSession.metroRunSec % 5 === 0) evaluateAchievements();
  }

  function onMetroStarted() {
    flagInc('metroStarts', 1);
    achSession.metroRunSec = 0;
    achSession.metroSlowSec = 0;
    achSession.metroFastSec = 0;
    achSession.metroLockedSec = 0;
    achSession.metroStartBpm = Math.round(Number(settings.metroBpm) || 100);
    achSession.metroBpmChanged = false;
    achSession.metroPulseWholeRun = !!settings.metroPulse;
    achSession.peakBpmThisRun = achSession.metroStartBpm;
    achSession.minBpmThisRun = achSession.metroStartBpm;
    achSession.bpmDropArmed = false;
    achSession.bpmDropHoldSec = 0;
    achStore.flags.metroGlowSecRun = 0;
    noteMetroBpm(achSession.metroStartBpm);
    evaluateAchievements();
  }

  function onMetroStopped() {
    if (achSession.metroRunSec >= 300 && achSession.metroPulseWholeRun && settings.metroPulse) {
      flagSet('metroPulseRun', 1);
    }
    if (achSession.metroRunSec > flagGet('metroBestRunSec', 0)) flagSet('metroBestRunSec', achSession.metroRunSec);
    const ticks = Math.floor(achSession.metroRunSec * (Number(settings.metroBpm) || 100) / 60);
    if (ticks > flagGet('metroBestTicks', 0)) flagSet('metroBestTicks', ticks);
    achSession.cleanMetroStopped = true;
    evaluateAchievements();
  }

  function onPlayTick() {
    if (goonActive() && settings.goonAutoHide) {
      achSession.autoHideSec += 1;
      if (achSession.autoHideSec > flagGet('autoHideBestSec', 0)) flagSet('autoHideBestSec', achSession.autoHideSec);
    }
    if (goonActive() && settings.hideLeftSidebar && settings.hideRightColumn && settings.hideHeader) {
      flagSet('fullVoid', 1);
    }

    // Same video dwell
    const vid = document.querySelector('video');
    if (vid && !vid.paused) {
      achSession.sameVideoSec += 1;
      if (achSession.sameVideoSec > flagGet('bestSameVideoSec', 0)) flagSet('bestSameVideoSec', achSession.sameVideoSec);
      if (vid.duration > 0) {
        const frac = vid.currentTime / vid.duration;
        if (frac > achSession.maxWatchFrac) achSession.maxWatchFrac = frac;
        if (achSession.noSeekBack && frac >= 0.9) flagSet('noSkip', 1);
      }
    }

    // Goon pure
    if (goonActive()) {
      achSession.goonPureSec += 1;
      if (achSession.goonPureSec >= 1800) flagSet('goonPure30', 1);
    } else {
      achSession.goonPureSec = 0;
    }

    // Quiet run
    if (achSession.toastCountSession === 0) {
      achSession.quietSec += 1;
      if (achSession.quietSec >= 1200) flagSet('quietRun20', 1);
    }

    // BPM drop hold
    if (metroRunning && achSession.bpmDropArmed) {
      achSession.bpmDropHoldSec += 1;
      if (achSession.bpmDropHoldSec >= 600) flagSet('bpmDropHold', 1);
    }

    if (sessionActiveSec % 15 === 0) evaluateAchievements();
  }

