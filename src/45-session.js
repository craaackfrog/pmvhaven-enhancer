  // ---------------------------------------------------------------------------
  // Session goal timer
  // ---------------------------------------------------------------------------

  let sessionStartedAt = Date.now();
  let sessionGoalHit = false;
  let sessionChipEl = null;
  let sessionTickTimer = null;
  let sessionActiveSec = 0; // continuous page-session seconds
  let sessionPaused = false; // set from the chip; the clock also stops while the tab is hidden

  function sessionGoalSeconds() {
    const m = Number(settings.sessionGoalMin) || 0;
    return m > 0 ? m * 60 : 0;
  }

  function ensureSessionChip() {
    if (sessionChipEl) return sessionChipEl;
    const el = document.createElement('div');
    el.id = 'pmv-session-chip';
    el.innerHTML = `<span class="pmv-session-label">Session</span><div class="pmv-session-bar"><span></span></div><span class="pmv-session-time">0:00</span>`;
    el.addEventListener('click', () => {
      sessionPaused = !sessionPaused;
      writeSessionClock();
      updateSessionChip();
      showToast(sessionPaused ? 'Session timer paused' : 'Session timer running', 'sessionPause');
    });
    document.documentElement.appendChild(el);
    sessionChipEl = el;
    return el;
  }

  function formatClock(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function updateSessionChip() {
    const goal = sessionGoalSeconds();
    const el = ensureSessionChip();
    const show = !!settings.showSessionTimer || goal > 0;
    el.classList.toggle('show', show);
    el.classList.toggle('no-goal', goal <= 0);
    el.classList.toggle('paused', sessionPaused);
    el.dataset.tip = sessionPaused ? 'Session timer paused · click to resume' : 'Session timer · click to pause';
    if (!show) {
      el.classList.remove('done');
      return;
    }
    if (goal <= 0) {
      const time = el.querySelector('.pmv-session-time');
      if (time) time.textContent = formatClock(sessionActiveSec);
      el.classList.remove('done');
      return;
    }
    const pct = Math.min(100, Math.round((sessionActiveSec / goal) * 100));
    const bar = el.querySelector('.pmv-session-bar > span');
    if (bar) bar.style.width = pct + '%';
    const time = el.querySelector('.pmv-session-time');
    if (time) time.textContent = `${formatClock(sessionActiveSec)} / ${formatClock(goal)}`;
    el.classList.toggle('done', sessionGoalHit || sessionActiveSec >= goal);
  }

  function tickSessionGoal() {
    // Only the visible, unpaused tab counts; hidden tabs follow the shared state
    if (sessionPaused || document.hidden) { updateSessionChip(); return; }
    sessionActiveSec += 1;
    if (sessionActiveSec % 5 === 0) writeSessionClock();
    // continuous session milestones (achievements)
    try {
      if (sessionActiveSec > flagGet('bestSessionSec', 0)) flagSet('bestSessionSec', sessionActiveSec);
      const hour = new Date().getHours();
      if (hour < 5 && sessionActiveSec >= 1200) flagSet('afterMidnight20', 1);
      // daily streak soft: mark today active after 10 min
      if (sessionActiveSec === 600) {
        const day = todayKey();
        const last = flagGet('lastSessionDay', '');
        if (last && last !== day) {
          const prev = new Date(last + 'T12:00:00');
          const cur = new Date(day + 'T12:00:00');
          const diff = Math.round((cur - prev) / 86400000);
          if (diff === 1) flagInc('dayStreak', 1);
          else flagSet('dayStreak', 1);
        } else if (!last) {
          flagSet('dayStreak', 1);
        }
        flagSet('lastSessionDay', day);
        // weekend double
        const dow = new Date().getDay();
        if (dow === 0 || dow === 6) {
          const wk = flagGet('weekendBag', null);
          const weekId = todayKey().slice(0, 8); // rough
          if (!wk || wk.week !== weekId) flagSet('weekendBag', { week: weekId, days: [day] });
          else if (!wk.days.includes(day)) {
            wk.days.push(day);
            flagSet('weekendBag', wk);
            if (wk.days.length >= 2) flagSet('weekendDouble', 1);
          }
        }
      }
      evaluateAchievements();
    } catch (_) {}

    const goal = sessionGoalSeconds();
    if (goal > 0 && !sessionGoalHit && sessionActiveSec >= goal) {
      sessionGoalHit = true;
      try { flagSet('sessionGoalDone', 1); evaluateAchievements(); } catch (_) {}
      showToast(`Session goal reached · ${Math.round(goal / 60)} min`, 'goal');
      playGoalChime();
    }
    updateSessionChip();
  }

  // The session clock lives in shared storage, so a full page load (clicking a
  // recommendation) continues it, and every open tab shows the same state.
  const SESSION_CLOCK_KEY = 'sessionClock';
  const SESSION_GAP_MS = 15 * 60 * 1000; // a longer break starts a fresh session

  function writeSessionClock() {
    try { GM_setValue(SESSION_CLOCK_KEY, { activeSec: sessionActiveSec, paused: sessionPaused, beat: Date.now() }); } catch (_) {}
  }

  function restoreSessionClock() {
    try {
      const c = GM_getValue(SESSION_CLOCK_KEY, null);
      if (c && typeof c === 'object' && Date.now() - Number(c.beat) < SESSION_GAP_MS) {
        sessionActiveSec = Number(c.activeSec) || 0;
        sessionPaused = !!c.paused;
      }
    } catch (_) {}
  }

  function initSessionClockSync() {
    restoreSessionClock();
    window.addEventListener('pagehide', writeSessionClock);
    if (typeof GM_addValueChangeListener !== 'function') return;
    GM_addValueChangeListener(SESSION_CLOCK_KEY, (_name, _old, value, remote) => {
      if (!remote || !value || typeof value !== 'object') return;
      sessionActiveSec = Number(value.activeSec) || 0;
      sessionPaused = !!value.paused;
      updateSessionChip();
    });
  }

  function startSessionTicker() {
    if (sessionTickTimer) return;
    sessionTickTimer = setInterval(tickSessionGoal, 1000);
    updateSessionChip();
  }

  function resetSessionGoalProgress() {
    sessionStartedAt = Date.now();
    sessionActiveSec = 0;
    sessionGoalHit = false;
    writeSessionClock();
    updateSessionChip();
  }

  // ---------------------------------------------------------------------------
  // Tap-to-BPM
  // ---------------------------------------------------------------------------

  let tapTimes = [];
  let tapResetTimer = null;

  function tapForBpm() {
    const now = performance.now();
    // ignore absurdly fast double-fires
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] < 120) return;
    tapTimes.push(now);
    if (tapTimes.length > 8) tapTimes.shift();

    clearTimeout(tapResetTimer);
    tapResetTimer = setTimeout(() => { tapTimes = []; updateMetroChipTap(false); }, 2000);
    updateMetroChipTap(true);

    if (tapTimes.length < 2) {
      showToast('Tap again to set BPM…', 'metro');
      return;
    }
    const intervals = [];
    for (let i = 1; i < tapTimes.length; i++) intervals.push(tapTimes[i] - tapTimes[i - 1]);
    intervals.sort((a, b) => a - b);
    // median interval for robustness
    const mid = intervals[Math.floor(intervals.length / 2)];
    let bpm = Math.round(60000 / mid);
    bpm = clampBpm(bpm);
    applyChipBpm(bpm, false);
    try { flagSet('tapBpmUsed', 1); flagInc('tapBpmCount', 1); evaluateAchievements(); } catch (_) {}
    showToast(`Tapped · ${bpm} BPM`, 'metro');
  }

  function updateMetroChipTap(on) {
    const chip = document.getElementById('pmv-metro-chip');
    if (chip) chip.classList.toggle('tapping', !!on);
  }

