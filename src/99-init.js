  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------

  function init() {
    apply();
    createHintRoot();
    ensureFloatSearch();
    registerMenus();
    initCrossTabSync();
    try {
      evaluateAchievements();
    } catch (_) {}
    initSessionClockSync();
    startSessionTicker();
    countVideoView();
    ensureHistoryTitleObserver();
    document.addEventListener('click', onPlaylistHeaderClick, true);

    // Goon auto-hide: any mouse, touch or key activity brings the bar back
    window.addEventListener('mousemove', onUserActivity, { passive: true });
    window.addEventListener('touchstart', onUserActivity, { passive: true });
    window.addEventListener('keydown', onUserActivity, true);

    initShake();
    syncHeader();

    // X-Ray pause / play
    document.addEventListener('pause', (e) => {
      if (e.target instanceof HTMLVideoElement && !document.hidden && !shake) showXray();
    }, true);
    document.addEventListener('play', (e) => {
      syncAutoPip();
      if (e.target instanceof HTMLVideoElement && Date.now() >= tabResumeUntil) hideXray();
    }, true);
    // Returning to the tab resumes the video; that resume must not close an open X-Ray or Spotlight
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) tabResumeUntil = Date.now() + 1500;
    });

    // Batch DOM-driven work into one frame instead of running on every mutation
    let queued = false;
    const obs = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        syncPlaylistDom();
        syncHeader();
        syncVideoPage();
        if (goonActive()) markGoonActionBar();
        if (settings.ambientMode) handleAmbient();
      });
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });

    // Re-apply and re-check on SPA navigation (guarded so it can't wrap twice)
    const afterNavigate = () => {
      if (pageProfile() !== activeProfile) {
        loadSettings();
      }
      countVideoView();
      hideXray();
      try {
        if (achSession.cleanMetroStopped && settings.goonMode === false) flagSet('cleanExit', 1);
        achSession.cleanMetroStopped = false;
      } catch (_) {}
      stopMetronome(false);
      setTimeout(apply, 400);
      scheduleHealthCheck(2500);
    };
    for (const method of ['pushState', 'replaceState']) {
      const original = history[method];
      if (original.__pmvPatched) continue;
      history[method] = function (...args) {
        const result = original.apply(this, args);
        afterNavigate();
        return result;
      };
      history[method].__pmvPatched = true;
    }
    window.addEventListener('popstate', afterNavigate);

    scheduleHealthCheck(2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();