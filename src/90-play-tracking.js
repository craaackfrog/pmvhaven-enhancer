  // ---------------------------------------------------------------------------
  // Play tracking: which video is playing, X-Ray history and per-play achievements
  // ---------------------------------------------------------------------------

  const lastVideoTime = new WeakMap();
  let lastVideoId = null;

  /** Identifies the video being watched for stats / once-per-clip logic. */
  function currentVideoKey() {
    const ctx = parseWatchContext();
    if (ctx && ctx.kind === 'video') return historyStoreKey(ctx.videoId);
    if (ctx && ctx.kind === 'playlist') return 'pl:' + ctx.playlistId + ':' + ctx.index;
    // /random still needs a session key for stats, but history ignores it
    if (/^\/random(\/|$)/i.test(location.pathname)) {
      const video = document.querySelector('video');
      const poster = video && video.getAttribute('poster');
      if (poster) return 'r:' + poster;
      const media = video && (video.currentSrc || video.getAttribute('src'));
      if (media) return 'r:' + media;
    }
    return null;
  }

  /** Counts a video once when it starts playing; a new key counts again. */
  function countVideoView() {
    const key = currentVideoKey();
    if (!key || key === lastVideoId) return;
    lastVideoId = key;
    [6000, 15000].forEach(ms => setTimeout(() => { if (currentVideoKey() === key) recordWatchedFromCache(); }, ms));
    [1500, 5000].forEach(ms => setTimeout(() => { if (currentVideoKey() === key) prefetchXray(key); }, ms));
    achSession.sessionVideos += 1;
    achSession.sameVideoSec = 0;
    achSession.noSeekBack = true;
    achSession.maxWatchFrac = 0;
    // Button monk / wide boy at end of a counted view start
    try {
      const hiddenBtns = ['goonBtnLike','goonBtnDislike','goonBtnFavorite','goonBtnWatchLater','goonBtnPlaylist','goonBtnRepost','goonBtnDownload','goonBtnReport']
        .filter(k => settings[k] === false).length;
      if (hiddenBtns >= 4) flagSet('buttonMonk', 1);
      if (goonActive() && Number(settings.goonVideoSize) >= 95) flagSet('wideBoy', 1);
      evaluateAchievements();
    } catch (_) {}
  }

  // timeupdate does not bubble, so listen in the capture phase
  document.addEventListener('timeupdate', (e) => {
    const v = e.target;
    if (!(v instanceof HTMLVideoElement)) return;
    const prev = lastVideoTime.get(v);
    lastVideoTime.set(v, v.currentTime);
    if (prev === undefined || v.paused) return;
    countVideoView();
    const delta = v.currentTime - prev;
    if (delta <= 0 || delta > 2) return;   // ignore seeks and big jumps
    try { onPlayTick(); } catch (_) {}
  }, true);

