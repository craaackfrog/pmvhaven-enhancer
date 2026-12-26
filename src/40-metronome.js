  // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------
  // Metronome (tiny: BPM + click + optional player-edge pulse)
  // ---------------------------------------------------------------------------

  let metroRunning = false;
  let metroTimer = null;
  let metroAudioCtx = null;
  let metroNextAt = 0;
  let metroHostEl = null;
  let metroRingEl = null;
  let metroChipEl = null;
  let metroSessionSec = 0;
  let metroSessionTick = null;

  function ensureMetroAudio() {
    if (!metroAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      metroAudioCtx = new AC();
    }
    if (metroAudioCtx.state === 'suspended') metroAudioCtx.resume();
    return metroAudioCtx;
  }

  function playMetroClick() {
    const ctx = ensureMetroAudio();
    if (!ctx) return;
    const t = ctx.currentTime;
    const vol = Math.max(0, Math.min(1, Number(settings.metroVolume) || 0.35));
    const kind = settings.metroSound || 'click';
    if (kind === 'hat') {
      // Short filtered noise burst
      const len = Math.floor(ctx.sampleRate * 0.05);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      const hp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      src.buffer = buf;
      hp.type = 'highpass';
      hp.frequency.value = 7000;
      g.gain.setValueAtTime(vol * 0.6, t);
      src.connect(hp);
      hp.connect(g);
      g.connect(ctx.destination);
      src.start(t);
      return;
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    let stop = 0.06;
    if (kind === 'wood') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1500, t);
      osc.frequency.exponentialRampToValueAtTime(700, t + 0.05);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      stop = 0.1;
    } else if (kind === 'beep') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(880, t);
      gain.gain.setValueAtTime(vol * 0.3, t);
      gain.gain.setValueAtTime(vol * 0.3, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      stop = 0.1;
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.04);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    }
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + stop);
  }

  function findMetroHost() {
    return document.getElementById('pmv-ambient-host')
      || document.querySelector('.video-player-container')
      || document.querySelector('.hls-player-wrapper')
      || document.querySelector('.w-full.bg-black.rounded-lg.overflow-hidden.relative');
  }

  function ensureMetroPulseRing() {
    const host = findMetroHost();
    if (!host) return null;
    if (metroHostEl && metroHostEl !== host) {
      metroHostEl.classList.remove('pmv-metro-host');
      if (metroRingEl && metroRingEl.parentNode === metroHostEl) metroRingEl.remove();
      metroRingEl = null;
    }
    metroHostEl = host;
    host.classList.add('pmv-metro-host');
    let ring = host.querySelector('.pmv-metro-pulse-ring');
    if (!ring) {
      ring = document.createElement('div');
      ring.className = 'pmv-metro-pulse-ring';
      host.appendChild(ring);
    }
    metroRingEl = ring;
    return ring;
  }

  function flashMetroPulse() {
    if (settings.reducedMotion) return;

    if (settings.metroPulse) {
      const ring = ensureMetroPulseRing();
      if (ring) {
        ring.classList.remove('beat');
        void ring.offsetWidth;
        ring.classList.add('beat');
        clearTimeout(ring._pmvPulseT);
        ring._pmvPulseT = setTimeout(() => ring.classList.remove('beat'), 120);
      }
    }

    // Optional ambient-layer pulse (brightness bump on the glow canvas host)
    if (settings.metroAmbientPulse && settings.ambientMode) {
      const amb = document.getElementById('pmv-ambient');
      if (amb && amb.classList.contains('active')) {
        amb.classList.remove('pmv-metro-amb-beat');
        void amb.offsetWidth;
        amb.classList.add('pmv-metro-amb-beat');
        clearTimeout(amb._pmvAmbPulseT);
        amb._pmvAmbPulseT = setTimeout(() => amb.classList.remove('pmv-metro-amb-beat'), 120);
      }
    }
  }

  function clampBpm(v) {
    return Math.max(40, Math.min(200, Math.round(Number(v) || 100)));
  }

  function applyChipBpm(raw, notify) {
    const bpm = clampBpm(raw);
    if (bpm === Number(settings.metroBpm)) {
      updateMetroChip();
      return;
    }
    const prev = Math.round(Number(settings.metroBpm) || 100);
    if (metroRunning) {
      achSession.metroBpmChanged = true;
      if (achSession.peakBpmThisRun == null || prev > achSession.peakBpmThisRun) achSession.peakBpmThisRun = prev;
      if (achSession.minBpmThisRun == null || bpm < achSession.minBpmThisRun) achSession.minBpmThisRun = bpm;
      if (achSession.peakBpmThisRun - bpm >= 20) {
        achSession.bpmDropArmed = true;
        achSession.bpmDropHoldSec = 0;
      }
    }
    save('metroBpm', bpm, !!notify);
    noteMetroBpm(bpm);
    resyncMetronomeIfRunning();
    evaluateAchievements();
  }

  function initMetroChipDrag(chip) {
    let dragging = false;
    let startX = 0, startY = 0, origL = 0, origT = 0;

    const onMove = (e) => {
      if (!dragging) return;
      const pt = e.touches ? e.touches[0] : e;
      const dx = pt.clientX - startX;
      const dy = pt.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 4 && !flagGet('chipDragged', 0)) {
        flagSet('chipDragged', 1);
        evaluateAchievements();
      }
      let left = origL + dx;
      let top = origT + dy;
      const maxL = window.innerWidth - chip.offsetWidth - 8;
      const maxT = window.innerHeight - chip.offsetHeight - 8;
      left = Math.max(8, Math.min(maxL, left));
      top = Math.max(8, Math.min(maxT, top));
      chip.style.left = left + 'px';
      chip.style.top = top + 'px';
      chip.style.bottom = 'auto';
      chip.style.right = 'auto';
      chip.style.transform = 'none';
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      chip.classList.remove('dragging');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };

    const onDown = (e) => {
      // Don't start a drag from interactive controls
      if (e.target.closest('button, input, a')) return;
      const pt = e.touches ? e.touches[0] : e;
      dragging = true;
      chip.classList.add('dragging');
      const rect = chip.getBoundingClientRect();
      startX = pt.clientX;
      startY = pt.clientY;
      origL = rect.left;
      origT = rect.top;
      chip.style.left = origL + 'px';
      chip.style.top = origT + 'px';
      chip.style.bottom = 'auto';
      chip.style.right = 'auto';
      chip.style.transform = 'none';
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onUp);
      e.preventDefault();
    };

    chip.addEventListener('pointerdown', onDown);
    chip.addEventListener('touchstart', onDown, { passive: false });
  }

  function ensureMetroChip() {
    if (metroChipEl) return metroChipEl;
    const chip = document.createElement('div');
    chip.id = 'pmv-metro-chip';
    chip.innerHTML = `
      <span class="pmv-metro-dot" aria-hidden="true"></span>
      <input type="number" class="pmv-metro-bpm" min="40" max="200" step="1" value="100" data-tip="BPM" aria-label="Metronome BPM">
      <span class="pmv-metro-unit">BPM</span>
      <button type="button" data-metro-stop>Stop</button>
    `;
    const bpmInput = chip.querySelector('.pmv-metro-bpm');
    bpmInput.addEventListener('change', () => applyChipBpm(bpmInput.value, true));
    bpmInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyChipBpm(bpmInput.value, true);
        bpmInput.blur();
      }
      e.stopPropagation();
    });
    bpmInput.addEventListener('pointerdown', (e) => e.stopPropagation());
    chip.querySelector('[data-metro-stop]').addEventListener('click', (e) => {
      e.stopPropagation();
      stopMetronome(true);
    });
    initMetroChipDrag(chip);
    document.documentElement.appendChild(chip);
    metroChipEl = chip;
    return chip;
  }

  function updateMetroChip() {
    const chip = ensureMetroChip();
    const bpmInput = chip.querySelector('.pmv-metro-bpm');
    if (bpmInput && document.activeElement !== bpmInput) {
      bpmInput.value = String(clampBpm(settings.metroBpm));
    }
    chip.classList.toggle('show', metroRunning);
  }

  function flashMetroChipDot() {
    const chip = metroChipEl;
    if (!chip) return;
    const dot = chip.querySelector('.pmv-metro-dot');
    if (!dot) return;
    dot.classList.remove('beat');
    void dot.offsetWidth;
    dot.classList.add('beat');
  }

  function metroIntervalMs() {
    const bpm = Math.max(40, Math.min(240, Number(settings.metroBpm) || 100));
    return 60000 / bpm;
  }

  function metroTick() {
    if (!metroRunning) return;
    playMetroClick();
    flashMetroPulse();
    flashMetroChipDot();
    const ms = metroIntervalMs();
    // drift-resistant schedule from a running deadline
    metroNextAt += ms;
    const delay = Math.max(0, metroNextAt - performance.now());
    metroTimer = setTimeout(metroTick, delay);
  }

  function startMetronome(notify = true) {
    if (metroRunning) return;
    ensureMetroAudio();
    metroRunning = true;
    metroNextAt = performance.now();
    metroTick();
    updateMetroChip();
    if (!metroSessionTick) {
      metroSessionTick = setInterval(() => {
        if (metroRunning) {
          metroSessionSec += 1;
          onMetroSessionTick();
        }
      }, 1000);
    }
    onMetroStarted();
    if (notify) showToast(`Metronome ${Math.round(settings.metroBpm)} BPM`, 'metro');
  }

  function stopMetronome(notify = true) {
    if (!metroRunning && !metroTimer) {
      updateMetroChip();
      return;
    }
    metroRunning = false;
    clearTimeout(metroTimer);
    metroTimer = null;
    if (metroRingEl) metroRingEl.classList.remove('beat');
    const amb = document.getElementById('pmv-ambient');
    if (amb) amb.classList.remove('pmv-metro-amb-beat');
    onMetroStopped();
    updateMetroChip();
    if (notify) showToast('Metronome stopped', 'metro');
  }

  function toggleMetronome() {
    if (metroRunning) stopMetronome(true);
    else startMetronome(true);
  }

  /** Keep running timer in sync when BPM changes live. */
  function resyncMetronomeIfRunning() {
    if (!metroRunning) {
      updateMetroChip();
      return;
    }
    clearTimeout(metroTimer);
    metroNextAt = performance.now();
    metroTick();
    updateMetroChip();
  }

