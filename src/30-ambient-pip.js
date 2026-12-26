  // ---------------------------------------------------------------------------
  // Ambient glow
  // ---------------------------------------------------------------------------

  let ambientCanvas = null;
  let ambientCtx = null;
  let ambientRaf = null;
  let lastDraw = 0;

  function ensureAmbientHost() {
    const playerBox = document.querySelector('.w-full.bg-black.rounded-lg.overflow-hidden.relative')
      || document.querySelector('.video-player-container')
      || document.querySelector('.hls-player-wrapper');
    if (!playerBox) return null;

    let host = document.getElementById('pmv-ambient-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'pmv-ambient-host';
      playerBox.parentNode.insertBefore(host, playerBox);
      host.appendChild(playerBox);
    }

    let ambient = document.getElementById('pmv-ambient');
    if (!ambient) {
      ambient = document.createElement('div');
      ambient.id = 'pmv-ambient';
      const canvas = document.createElement('canvas');
      canvas.width = 240;
      canvas.height = 135;
      ambient.appendChild(canvas);
      host.insertBefore(ambient, host.firstChild);
    }

    ambientCanvas = ambient.querySelector('canvas');
    if (!ambientCtx || ambientCtx.canvas !== ambientCanvas) {
      ambientCtx = ambientCanvas.getContext('2d', { alpha: false });
    }
    return ambient;
  }

  function handleAmbient() {
    const ambient = ensureAmbientHost();
    if (!ambient) return;

    if (!settings.ambientMode) {
      ambient.classList.remove('active');
      if (ambientRaf) {
        cancelAnimationFrame(ambientRaf);
        ambientRaf = null;
      }
      return;
    }

    ambient.classList.add('active');

    const draw = (ts) => {
      if (!settings.ambientMode) {
        ambientRaf = null;
        return;
      }
      ambientRaf = requestAnimationFrame(draw);
      if (ts - lastDraw < 70) return;   // ~14 fps is plenty for a blurred glow
      lastDraw = ts;
      const video = document.querySelector('video');
      if (!video || video.readyState < 2 || !ambientCtx) return;
      try {
        ambientCtx.drawImage(video, 0, 0, ambientCanvas.width, ambientCanvas.height);
      } catch (e) { /* cross-origin or not-ready frames are fine to skip */ }
    };
    if (!ambientRaf) ambientRaf = requestAnimationFrame(draw);
  }

  // ---------------------------------------------------------------------------
  // Picture-in-picture
  // ---------------------------------------------------------------------------

  /** Lets the browser pop the playing video out on tab switch (Chrome's autoPictureInPicture). */
  function syncAutoPip() {
    document.querySelectorAll('video').forEach(v => {
      if ('autoPictureInPicture' in v) v.autoPictureInPicture = !!settings.autoPip;
    });
  }

  /** Fallback when the browser refuses the automatic one: request PiP as the tab is hidden. */
  function onAutoPipVisibility() {
    if (!settings.autoPip || !document.hidden || document.pictureInPictureElement || !document.pictureInPictureEnabled) return;
    const v = [...document.querySelectorAll('video')].find(x => !x.paused && !x.ended && x.readyState >= 2);
    if (v) v.requestPictureInPicture().catch(() => {});
  }
  document.addEventListener('visibilitychange', onAutoPipVisibility);

  async function togglePiP() {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
        return;
      }
      const video = document.querySelector('video');
      if (video && video.readyState >= 1 && document.pictureInPictureEnabled) {
        await video.requestPictureInPicture();
      }
    } catch (e) {
      console.warn('[PMVHaven Enhancer] Picture-in-picture unavailable:', e.message);
    }
  }

