  // ---------------------------------------------------------------------------
  // Static stylesheet (no template interpolation; values come from CSS variables)
  // ---------------------------------------------------------------------------
  const STATIC_CSS = `
    :root {
      /* The old names of the shared tokens. The values live in 02-enhancer-ui.js; the few left here exist only in this script. */
      --pmv-accent: var(--ds-accent); --pmv-font: var(--ds-font); --pmv-search-blur: var(--ds-blur);
      --pmv-accent-soft: var(--ds-accent-soft);
      --pmv-accent-sel: var(--ds-accent-sel);
      --pmv-accent-line: var(--ds-accent-line);
      --pmv-on-accent: var(--ds-on-accent);
      --pmv-bg-input: var(--ds-bg-input); --pmv-bg-1: var(--ds-bg-1); --pmv-bg-2: var(--ds-bg-2); --pmv-bg-3: var(--ds-bg-3);
      --pmv-bg-media: var(--ds-bg-media); --pmv-bg-dialog: var(--ds-bg-dialog);
      --pmv-line-1: var(--ds-line-1); --pmv-line-2: var(--ds-line-2); --pmv-line-3: var(--ds-line-3);
      --pmv-line-glass: var(--ds-line-glass); --pmv-line-glass-strong: var(--ds-line-glass-strong);
      --pmv-text-0: var(--ds-text-0); --pmv-text-1: var(--ds-text-1); --pmv-text-2: var(--ds-text-2); --pmv-text-3: var(--ds-text-3); --pmv-text-4: var(--ds-text-4); --pmv-text-5: var(--ds-text-5);
      --pmv-veil-1: var(--ds-veil-1); --pmv-veil-2: var(--ds-veil-2); --pmv-veil-3: var(--ds-veil-3);
      --pmv-glass-panel: var(--ds-glass-panel); --pmv-glass-menu: var(--ds-glass-menu); --pmv-glass-btn: var(--ds-glass-btn);
      --pmv-glass-tip: var(--ds-glass-tip); --pmv-glass-bar: rgba(14, 14, 17, .72); --pmv-glass-toast: rgba(15, 15, 15, .8);
      --pmv-blur-bar: blur(16px) saturate(140%);
      --pmv-pink: var(--ds-pink); --pmv-pink-tint: var(--ds-pink-tint);
      --pmv-error-bg: var(--ds-error-bg); --pmv-error-line: var(--ds-error-line); --pmv-error-icon: var(--ds-error-icon); --pmv-error-text: var(--ds-error-text);
      --pmv-cat-model: var(--ds-cat-1); --pmv-cat-music: var(--ds-cat-4); --pmv-cat-tag: var(--ds-cat-5);
      --pmv-shadow-panel: var(--ds-shadow-panel); --pmv-shadow-media: 0 32px 80px rgba(0, 0, 0, .65);
      --pmv-shadow-tip: var(--ds-shadow-tip);
      --pmv-ease: var(--ds-ease);
      --pmv-t-tap: var(--ds-t-tap); --pmv-t-hover: var(--ds-t-hover); --pmv-t-enter: var(--ds-t-enter); --pmv-t-move: var(--ds-t-move);
    }

    /* Global Motion Design (explicit properties, not "all") */
    .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\],
    .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\] > *,
    main.main-content, .main-content,
    div:has(> button[title*="Like"]),
    div:has(> button[title*="Like"]) button {
      transition:
        opacity .4s var(--pmv-ease),
        transform .4s var(--pmv-ease),
        width .4s var(--pmv-ease),
        max-width .4s var(--pmv-ease),
        margin .4s var(--pmv-ease),
        padding .4s var(--pmv-ease),
        grid-template-columns .4s var(--pmv-ease) !important;
    }

    /* Base Font & Theme Targeting */
    body, body *,
    #pmv-float-search, #pmv-float-search *,
    #pmv-hint-root, #pmv-hint-root *,
    #pmv-toast { font-family: var(--pmv-font) !important; }
    /* The site relies on the player box to clip its bar, but ambient light needs that box unclipped */
    .controls-bar-wrapper:not(.hls-player-fullscreen *) > .bg-gradient-to-t { border-radius: 0 0 8px 8px; }

    /* The rest of the site's orange is recolored in 14-site-accent.js */
    :is(.video-player-container, .hls-player-wrapper) .bg-gradient-to-r.from-orange-500 { background-image: none !important; background-color: var(--ds-accent) !important; }
    /* The icon that flashes in the middle on play and pause */
    :is(.video-player-container, .hls-player-wrapper) .w-20.h-20.rounded-full {
      width: 72px; height: 72px; background: color-mix(in srgb, var(--ds-accent) 90%, transparent); box-shadow: 0 12px 40px rgba(0, 0, 0, .5); color: #fff;
    }
    :is(.video-player-container, .hls-player-wrapper) .w-20.h-20.rounded-full svg { color: inherit; font-size: 32px !important; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, .5)); }
    /* The bar's play button: an outline that fills its circle on hover. Its name and state come from labelPlayer() */
    button[data-pmv="play"] { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; padding: 0; border-radius: 50%; background: none; color: #fff; transition: background var(--ds-t-hover), transform var(--ds-t-tap) var(--ds-ease); }
    button[data-pmv="play"]:hover { background: var(--ds-veil-3) !important; }
    button[data-pmv="play"]:active { transform: scale(.94); }
    button[data-pmv="play"] svg { display: none; }
    button[data-pmv="play"]::before { content: ''; width: 18px; height: 18px; background: currentColor; -webkit-mask: var(--pmv-play) center / contain no-repeat; mask: var(--pmv-play) center / contain no-repeat; }
    button[data-pmv="play"] { --pmv-play: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 4l14 8-14 8z'/%3E%3C/svg%3E"); }
    button[data-pmv="play"][data-state="playing"] { --pmv-play: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 4h3v16H7zM14 4h3v16h-3z'/%3E%3C/svg%3E"); }
    /* Mobile skip buttons on the player: hover uses the accent color */
    button[title^="Skip "]:hover { background-color: color-mix(in srgb, var(--pmv-accent) 80%, transparent) !important; }
    :is(.video-player-container, .hls-player-wrapper) .shadow-orange-500\\/30 { box-shadow: 0 0 10px color-mix(in srgb, var(--pmv-accent) 45%, transparent) !important; }

    /* Player bar: drop shadow so text and icons pop from the video */
    :is(.video-player-container, .hls-player-wrapper) .controls-bar-wrapper,
    :is(.video-player-container, .hls-player-wrapper) .controls-bar-wrapper * {
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9), 0 0 6px rgba(0, 0, 0, 0.6) !important;
    }
    :is(.video-player-container, .hls-player-wrapper) .controls-bar-wrapper svg {
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.85)) !important;
    }

    .pmv-info { font-size: 13px; color: #ccc; margin-bottom: 6px; }

    .pmv-section { margin-top: 18px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.08); }
    .pmv-section-title { color: var(--pmv-text-3); margin-bottom: 12px; font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }



    .pmv-select { width: 100%; background: #1a1a1a; color: #eee; border: 1px solid #444; border-radius: 6px; padding: 6px 10px; margin-bottom: 8px; cursor: pointer; outline: none; transition: border-color 0.2s; }
    .pmv-select:focus { border-color: var(--pmv-accent); }



    /* Model pane — Spotlight-inspired */
    #pmv-float-search .pmv-pal-mdl { position: relative; display: flex; gap: 18px; align-items: stretch; min-height: 0; height: 100%; }
    #pmv-float-search .pmv-pal-mdl-l { width: 240px; flex: none; display: flex; flex-direction: column; min-height: 0; }
    #pmv-float-search .pmv-pal-mdl-photo { position: relative; width: 240px; aspect-ratio: 3 / 4; border-radius: 14px; overflow: hidden; background: var(--pmv-bg-media); display: flex; align-items: center; justify-content: center; font-size: 26px; color: var(--pmv-text-3); font-weight: 700; flex: none; }
    #pmv-float-search .pmv-pal-mdl-photo > img {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; cursor: zoom-in;
    }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-nav { position: absolute; top: 50%; z-index: 2; margin-top: -14px; width: 28px; height: 28px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-nav:hover { color: #fff; border-color: var(--pmv-accent); }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-nav:active { transform: scale(.94); }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-nav.prev { left: 8px; }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-nav.next { right: 8px; }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-counter { position: absolute; right: 8px; bottom: 8px; z-index: 2; padding: 1px 8px; border-radius: 999px; background: var(--pmv-glass-btn); border: 1px solid var(--pmv-line-glass); color: #fff; font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-flag {
      position: absolute; left: 10px; top: 10px; z-index: 3;
      width: 26px; height: 17px; border-radius: 3px;
      border: 1px solid rgba(255,255,255,.7); box-shadow: 0 2px 8px rgba(0,0,0,.5);
      object-fit: cover;
    }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-heart { position: absolute; top: 10px; right: 10px; z-index: 3; width: 36px; height: 36px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-heart:hover { color: #fff; border-color: var(--pmv-accent); }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-heart:active { transform: scale(.94); }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-heart svg { fill: none; stroke: currentColor; width: 16px; height: 16px; }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-heart.on { color: var(--pmv-pink); background: color-mix(in srgb, var(--pmv-pink) 12%, var(--pmv-glass-btn)); border-color: color-mix(in srgb, var(--pmv-pink) 50%, transparent); }
    #pmv-float-search .pmv-pal-mdl-photo .pmv-pal-mdl-heart.on svg { fill: currentColor; }
    #pmv-float-search .pmv-pal-mdl-r { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; overflow-y: auto; }
    #pmv-float-search .pmv-pal-mdl-name { color: #fff; font-size: 26px; font-weight: 700; letter-spacing: -.02em; line-height: 1.2; }
    #pmv-float-search .pmv-pal-mdl-sub { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: var(--pmv-text-3); font-size: 13px; }
    #pmv-float-search .pmv-pal-mdl-sub .pmv-pal-mdl-flag-sm {
      width: 22px; height: 15px; border-radius: 3px;
      border: 1px solid rgba(255,255,255,.55); object-fit: cover;
    }
    #pmv-float-search .pmv-pal-lbl { color: var(--pmv-text-3); font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }
    .pmv-pal-also-head { display: flex; align-items: center; gap: 6px; margin-top: 14px; width: 464px; box-sizing: border-box; }
    .pmv-pal-also-head .pmv-pal-also-arrow:first-of-type { margin-left: auto; }
    .pmv-pal-also-head .pmv-pal-lbl { margin: 0; }
    .pmv-pal-also-row {
      display: grid; grid-template-columns: 396px; margin-top: 8px;
    }
    .pmv-pal-also {
      width: 464px; height: 240px; overflow: hidden; position: relative;
    }
    .pmv-pal-also::after {
      content: ''; position: absolute; top: 0; bottom: 0; right: 0; width: 48px; pointer-events: none;
      background: linear-gradient(90deg, rgba(18, 18, 18, 0), #121212);
    }
    .pmv-pal-also.end::after { display: none; }
    .pmv-pal-also-track { display: flex; gap: 8px; width: max-content; }
    .pmv-pal-also-cell { flex: 0 0 288px; width: 288px; cursor: pointer; }
    .pmv-pal-also-cell .box {
      width: 288px; height: 180px; border-radius: 6px; background: #222; overflow: hidden;
    }
    .pmv-pal-also-cell .box img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .pmv-pal-also-cell .t {
      width: 164px; height: 16px; line-height: 16px; color: #ddd; font-size: 12px; font-weight: 600; margin-top: 6px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .pmv-pal-also-cell .a {
      width: 164px; height: 16px; line-height: 16px; color: #888; font-size: 11px; margin-top: 2px;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .pmv-pal-also-arrow {
      width: 28px; height: 28px; margin-top: 0; padding: 0; border-radius: 7px; border: 1px solid #333; background: #1a1a1a;
      color: #ccc; font-size: 16px; line-height: 1; cursor: pointer;
    }
    .pmv-pal-also-arrow:disabled { opacity: 0.35; cursor: default; }
    .pmv-pal-also-arrow:not(:disabled):hover { border-color: var(--pmv-accent); color: #fff; }
    #pmv-float-search .pmv-pal-filters { display: flex; gap: 6px; margin-left: auto; }
    #pmv-float-search .pmv-pal-hdr .pmv-pal-filters button { height: 22px; padding: 0 8px; white-space: nowrap; border: 1px solid var(--pmv-line-3); border-radius: 999px; background: var(--pmv-bg-3); color: var(--pmv-text-3); font-size: 11px; font-weight: 500; cursor: pointer; text-transform: none; letter-spacing: 0; transition: border-color var(--pmv-t-hover), color var(--pmv-t-hover), background var(--pmv-t-hover); }
    #pmv-float-search .pmv-pal-hdr .pmv-pal-filters button:hover { color: #fff; border-color: var(--pmv-accent); }
    #pmv-float-search .pmv-pal-hdr .pmv-pal-filters button.on { color: #fff; border-color: var(--pmv-accent-line); background: var(--pmv-accent-sel); }
    #pmv-float-search .pmv-pal-chip-star { --tc: var(--pmv-cat-model); display: inline-flex; align-items: center; gap: 4px; padding: 2px 9px; border-radius: 999px; font-size: 11.5px; line-height: 1.5; font-weight: 500; color: color-mix(in srgb, var(--tc) 55%, #fff); background: color-mix(in srgb, var(--tc) 16%, var(--pmv-bg-3)); border: 1px solid color-mix(in srgb, var(--tc) 45%, transparent); transition: border-color var(--pmv-t-hover), color var(--pmv-t-hover), background var(--pmv-t-hover); }
    #pmv-float-search .pmv-pal-chip-star:hover { color: #fff; background: color-mix(in srgb, var(--tc) 38%, var(--pmv-bg-3)); border-color: var(--tc); }
    #pmv-float-search .pmv-pal-chip-more { --tc: var(--pmv-text-2); }
    /* Local photo expand inside the model detail pane */
    .pmv-keys-ico { display: inline-flex; width: 20px; flex: none; color: var(--pmv-accent); }
    #pmv-keys-help { position: fixed; inset: 0; z-index: 2147483647; background: rgba(0, 0, 0, .55); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); display: flex; align-items: center; justify-content: center; animation: pmv-fade var(--pmv-t-enter) var(--pmv-ease); }
    html.pmv-palette-open #pmv-keys-help { backdrop-filter: none; -webkit-backdrop-filter: none; }
    .pmv-keys-card { font-family: var(--pmv-font); box-sizing: border-box; width: min(460px, calc(100vw - 32px)); max-height: 80vh; overflow-y: auto; scrollbar-width: thin; background: var(--pmv-bg-dialog); border: 1px solid var(--pmv-line-glass); border-radius: 16px; padding: 20px; box-shadow: var(--pmv-shadow-panel); color: var(--pmv-text-1); font-size: 13px; animation: pmv-pop var(--pmv-t-enter) var(--pmv-ease) backwards; }
    .pmv-keys-title { font-weight: 700; color: #fff; font-size: 18px; letter-spacing: -.02em; margin-bottom: 4px; }
    .pmv-keys-group { margin-top: 14px; }
    .pmv-keys-group .pmv-section-title { margin-bottom: 8px; }
    .pmv-keys-row { display: flex; align-items: center; gap: 12px; padding: 4px 0; }
    .pmv-keys-row .ds-kbd { min-width: 36px; }
    @keyframes pmv-fade { from { opacity: 0; } }
    @keyframes pmv-pop { from { opacity: 0; transform: scale(.96) translateY(6px); } }

    /* Reduced motion: quiets the panel, toast, queue and overlay animations */
    html.pmv-reduce-motion [class*="pmv-"], html.pmv-reduce-motion [class*="pmv-"] *,
    html.pmv-reduce-motion [id^="pmv-"], html.pmv-reduce-motion [id^="pmv-"] * {
      transition-duration: 0.01ms !important; animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important; scroll-behavior: auto !important;
    }
    @media (prefers-reduced-motion: reduce) {
      [class*="pmv-"], [class*="pmv-"] *, [id^="pmv-"], [id^="pmv-"] * {
        transition-duration: 0.01ms !important; animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important; scroll-behavior: auto !important;
      }
    }

    /* Keyboard hint: bottom-left, hidden until hovered */
    #pmv-hint-root { position: fixed !important; bottom: 24px !important; left: 24px !important; z-index: 2147483645 !important; }
    #pmv-hint-tab { width: 36px !important; height: 36px !important; padding: 0 !important; background: var(--pmv-glass-btn) !important; border: 1px solid var(--pmv-line-glass-strong) !important; border-radius: 50% !important; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--pmv-text-2); opacity: 0; transition: opacity var(--pmv-t-enter) var(--pmv-ease), color var(--pmv-t-hover), border-color var(--pmv-t-hover); }
    #pmv-hint-root:hover #pmv-hint-tab { opacity: 1; }
    #pmv-hint-tab:hover { color: #fff; border-color: var(--pmv-accent) !important; }
    #pmv-hint-panel { position: absolute; bottom: 48px; left: 0; width: 270px; padding: 12px; background: var(--pmv-glass-menu); border: 1px solid var(--pmv-line-glass); border-radius: 16px; box-shadow: var(--pmv-shadow-media); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); font-size: 12px; color: var(--pmv-text-2); line-height: 1.8; opacity: 0; transform: translateY(8px); pointer-events: none; transition: opacity var(--pmv-t-enter) var(--pmv-ease), transform var(--pmv-t-enter) var(--pmv-ease); }
    #pmv-hint-root:hover #pmv-hint-panel { opacity: 1; transform: translateY(0); }
    #pmv-hint-panel b { color: #fff; font-weight: 700; }
    .pmv-hint-title { font-weight: 700; color: #fff; margin-bottom: 4px; }
    .pmv-hint-note { margin-top: 6px; font-size: 11px; color: var(--pmv-text-4); line-height: 1.4; }

    /* Toast: one at a time, bottom right, in the browser's top layer when popover is supported */
    #pmv-toast {
      position: fixed !important; inset: auto 24px 24px auto !important; z-index: 2147483647 !important; margin: 0; box-sizing: border-box;
      display: flex; align-items: center; gap: 8px; width: auto; height: auto; overflow: hidden;
      max-width: min(360px, calc(100vw - 48px)); padding: 10px 14px; border-radius: 12px;
      background: var(--pmv-glass-toast); border: 1px solid var(--pmv-line-glass); box-shadow: var(--pmv-shadow-tip);
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      color: var(--pmv-text-1); font-size: 13px; font-weight: 500; line-height: 1.35;
      pointer-events: none; opacity: 0; transform: translateY(16px);
      transition: opacity var(--pmv-t-enter) var(--pmv-ease), transform var(--pmv-t-enter) var(--pmv-ease);
    }
    #pmv-toast.show { opacity: 1; transform: none; pointer-events: auto; }
    #pmv-toast svg { flex: none; }
    #pmv-toast.pmv-toast-pink { background: linear-gradient(var(--pmv-pink-tint), var(--pmv-pink-tint)), var(--pmv-glass-toast); color: var(--pmv-pink); }
    #pmv-toast.pmv-toast-error { background: var(--pmv-error-bg); border-color: var(--pmv-error-line); color: #fff; }
    #pmv-toast.pmv-toast-error svg { color: var(--pmv-error-icon); }
    .pmv-toast-undo {
      flex: none; height: 24px; margin: 0 -4px 0 4px; padding: 0 10px; border: 1px solid var(--ds-line-glass-strong); border-radius: var(--ds-r-pill);
      background: var(--ds-veil-2); color: #fff; font: 600 12px/1 var(--ds-font); cursor: pointer; transition: background var(--ds-t-hover);
    }
    .pmv-toast-undo:hover { background: rgba(255, 255, 255, .14); }
    .pmv-toast-undo:focus-visible { outline: 2px solid var(--ds-accent); outline-offset: 2px; }
    /* Time left. Pauses while the pointer is on the toast. */
    .pmv-toast-bar {
      position: absolute; left: 14px; right: 14px; bottom: 4px; height: 2px; border-radius: 2px; background: currentColor; opacity: .35;
      transform-origin: left; animation: pmv-toast-bar 3200ms linear forwards;
    }
    #pmv-toast:hover .pmv-toast-bar { animation-play-state: paused; }
    @keyframes pmv-toast-bar { to { transform: scaleX(0); } }
    html.pmv-reduce-motion .pmv-toast-bar { display: none; }
    @media (prefers-reduced-motion: reduce) { .pmv-toast-bar { display: none; } }
    /* Sit above the goon action bar while it's visible, except over the open palette */
    html.pmv-goon-mode:not(.pmv-palette-open) #pmv-toast { bottom: var(--pmv-toast-goon-offset, 96px) !important; }

    /* Debug blur: every image and video, for screenshots that can be shared. The logo stays; the ambient canvas has its own blur. */
    html.pmv-debug-blur :is(img, canvas, iframe, [style*="background-image"], [style*="url("]):not(header.header-glass a[href="/"] > img, #pmv-ambient canvas, #pmv-vp-stage img) { filter: blur(var(--pmv-debug-blur)) !important; }
    /* Large media needs more blur to hide as much */
    html.pmv-debug-blur video { filter: blur(calc(var(--pmv-debug-blur) * 3)) !important; }

    /* Hiding Header State: the bar itself is in 12-header.js */
    html.pmv-hide-header:not(.pmv-goon-mode) main.main-content,
    html.pmv-hide-header:not(.pmv-goon-mode) .main-content { padding-top: var(--pmv-header-margin) !important; }

    /* The site's sidebar is now the menu in the top bar, 26-site-menu.js */
    aside.sidebar-container, .mobile-overlay { display: none !important; }
    html:root main.main-content { margin-left: 0 !important; max-width: 100% !important; width: 100% !important; flex: 1 1 100% !important; }
    html:root .ads-container { margin-left: 0 !important; }

    /* Hiding Right Column State */
    html.pmv-hide-right:not(.pmv-vp) .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\],
    html.pmv-theater-mode:not(.pmv-vp) .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\],
    html.pmv-goon-mode .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\] {
      grid-template-columns: 1fr 0px !important; gap: 0 !important;
    }
    html.pmv-hide-right:not(.pmv-vp) .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\] > :nth-child(2),
    html.pmv-theater-mode:not(.pmv-vp) .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\] > :nth-child(2),
    html.pmv-goon-mode .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\] > :nth-child(2) {
      opacity: 0 !important; width: 0 !important; padding: 0 !important; margin: 0 !important;
      overflow: hidden !important; pointer-events: none !important;
      transform: translateX(30px) !important;
    }

    /* Both Sidebars Margins */
    html.pmv-both-hidden:not(.pmv-goon-mode) main.main-content,
    html.pmv-both-hidden:not(.pmv-goon-mode) .main-content {
      padding-left: var(--pmv-page-margin) !important; padding-right: var(--pmv-page-margin) !important; box-sizing: border-box !important;
    }

    /* Grid Column Overrides */
    html.pmv-grid-override .grid.grid-cols-1.sm\\:grid-cols-2.md\\:grid-cols-2.cols-3-1200.cols-4-1500,
    html.pmv-grid-override .grid.cols-3-1200.cols-4-1500,
    html.pmv-grid-override .grid.grid-cols-1.sm\\:grid-cols-2.md\\:grid-cols-2 {
      grid-template-columns: repeat(var(--pmv-grid-cols), minmax(0, 1fr)) !important;
    }

    /* Theater Mode */
    html.pmv-theater-mode:not(.pmv-goon-mode) header.header-glass { opacity: 0.2 !important; }
    html.pmv-theater-mode:not(.pmv-goon-mode) header.header-glass:hover { opacity: 1 !important; }

    /* Goon Mode: lock page scroll so wheel input never moves the page behind the palette or the Goon layout */
    html.pmv-goon-mode, html.pmv-goon-mode body, html.pmv-goon-mode main, html.pmv-goon-mode .main-content {
      overflow: hidden !important; overscroll-behavior: none !important;
    }
    #pmv-float-search .pmv-pal-list, #pmv-float-search .pmv-pal-detail { overscroll-behavior: contain; }

    /* Goon Mode Master Display */
    html.pmv-goon-mode body, html.pmv-goon-mode .min-h-screen,
    html.pmv-goon-mode .main-content, html.pmv-goon-mode main.main-content {
      background: #000 !important; margin: 0 !important; padding: 0 !important; min-height: 100vh !important; max-width: 100% !important; width: 100% !important;
    }
    html.pmv-goon-mode main.main-content, html.pmv-goon-mode .main-content {
      display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: flex-start !important; padding: 12px 0 0 0 !important;
    }
    html.pmv-goon-mode .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\] {
      width: 100% !important; max-width: 100% !important; display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: flex-start !important; min-height: 100vh !important; margin: 0 !important; padding: 12px 0 0 0 !important;
    }
    html.pmv-goon-mode .grid.grid-cols-1.lg\\:grid-cols-\\[1fr_400px\\] > :first-child {
      width: var(--pmv-goon-size) !important; max-width: var(--pmv-goon-size) !important; display: flex !important; flex-direction: column !important; align-items: center !important;
    }
    html.pmv-goon-mode #pmv-ambient-host, html.pmv-goon-mode .video-player-container, html.pmv-goon-mode .hls-player-wrapper, html.pmv-goon-mode .w-full.bg-black.rounded-lg.overflow-hidden.relative {
      width: var(--pmv-goon-size) !important; max-width: var(--pmv-goon-size) !important; margin: 0 auto !important;
    }

    /* Goon Mode: hide standard text wrappers (skip action bar host) */
    html.pmv-goon-mode .space-y-4.min-w-0 > :not(:has(.video-player-container)):not(:has(.hls-player-wrapper)):not(:has(video)):not(#pmv-ambient-host):not(:has(#pmv-goon-actions-host)):not(#pmv-goon-actions-host),
    html.pmv-goon-mode .space-y-4 > :not(:has(.video-player-container)):not(:has(.hls-player-wrapper)):not(:has(video)):not(#pmv-ambient-host):not(:has(#pmv-goon-actions-host)):not(#pmv-goon-actions-host),
    html.pmv-goon-mode button[title*="Theater"], html.pmv-goon-mode button[aria-label*="Theater"], html.pmv-goon-mode a[title*="Theater"] {
      opacity: 0 !important; height: 0 !important; margin: 0 !important; padding: 0 !important; pointer-events: none !important; overflow: hidden !important;
    }

    /* Metadata shell that owns the action row: collapsed but non-destructive to fixed children */
    html.pmv-goon-mode #pmv-goon-actions-shell {
      opacity: 1 !important;
      height: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      overflow: visible !important;
      pointer-events: none !important;
      border: none !important;
      background: transparent !important;
      transform: none !important;
    }
    html.pmv-goon-mode #pmv-goon-actions-shell > :not(#pmv-goon-actions-host) {
      display: none !important;
    }

    /* Goon Actions Bar: fixed lower-right */
    html.pmv-goon-mode #pmv-goon-actions-host {
      position: fixed !important;
      bottom: 24px !important;
      right: 24px !important;
      left: auto !important;
      top: auto !important;
      z-index: 2147483645 !important;
      display: flex !important;
      flex-wrap: nowrap !important;
      align-items: center !important;
      justify-content: flex-end !important;
      gap: 8px !important;
      width: auto !important;
      max-width: none !important;
      height: auto !important;
      margin: 0 !important;
      padding: 8px !important;
      background: var(--pmv-glass-bar) !important;
      border-radius: 999px !important;
      border: 1px solid var(--pmv-line-glass) !important;
      backdrop-filter: var(--pmv-blur-bar) !important;
      -webkit-backdrop-filter: var(--pmv-blur-bar) !important;
      transform: scale(var(--goon-actions-scale, 1.1)) !important;
      transform-origin: bottom right !important;
      box-shadow: var(--pmv-shadow-tip) !important;
      visibility: visible !important;
      opacity: 1 !important;
      pointer-events: auto !important;
      overflow: visible !important;
    }

    html.pmv-goon-mode #pmv-goon-actions-host > :is(button, a) {
      background: var(--pmv-glass-btn) !important;
      border: 1px solid var(--pmv-line-glass-strong) !important;
      border-radius: 999px !important;
      margin: 0 !important;
      flex-shrink: 0 !important;
      transition: background var(--pmv-t-hover), border-color var(--pmv-t-hover), color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease) !important;
      visibility: visible !important;
      opacity: 1 !important;
      pointer-events: auto !important;
    }
    html.pmv-goon-mode #pmv-goon-actions-host > :is(button, a):hover {
      border-color: var(--pmv-accent) !important;
      color: #fff !important;
    }
    html.pmv-goon-mode #pmv-goon-actions-host > :is(button, a):active { transform: scale(.97) !important; }

    /* Goon action bar auto-hide */
    html.pmv-goon-mode.pmv-goon-autohide #pmv-goon-actions-host {
      transition: opacity .35s var(--pmv-ease), transform .35s var(--pmv-ease) !important;
    }
    html.pmv-goon-mode.pmv-goon-autohide.pmv-goon-bar-hidden #pmv-goon-actions-host {
      opacity: 0 !important;
      pointer-events: none !important;
      transform: scale(var(--goon-actions-scale, 1.1)) translateY(16px) !important;
    }

    /* Per-button toggles (goon only). display:none removes the flex item so gap collapses. */
    html.pmv-goon-mode.pmv-no-btn-like #pmv-goon-actions-host > button[title*="Like"]:not([title*="Dislike"]),
    html.pmv-goon-mode.pmv-no-btn-dislike #pmv-goon-actions-host > button[title*="Dislike"],
    html.pmv-goon-mode.pmv-no-btn-favorite #pmv-goon-actions-host > button[title*="favorite" i],
    html.pmv-goon-mode.pmv-no-btn-favorite #pmv-goon-actions-host > button[title*="Favorite"],
    html.pmv-goon-mode.pmv-no-btn-watchlater #pmv-goon-actions-host > button[title*="watch later" i],
    html.pmv-goon-mode.pmv-no-btn-watchlater #pmv-goon-actions-host > button[title*="Watch later"],
    html.pmv-goon-mode.pmv-no-btn-playlist #pmv-goon-actions-host > button[title*="playlist" i],
    html.pmv-goon-mode.pmv-no-btn-playlist #pmv-goon-actions-host > button[title*="Playlist"],
    html.pmv-goon-mode.pmv-no-btn-repost #pmv-goon-actions-host > button[title*="Repost"],
    html.pmv-goon-mode.pmv-no-btn-download #pmv-goon-actions-host > button[title*="Download"],
    html.pmv-goon-mode.pmv-no-btn-download #pmv-goon-actions-host > button[title*="download"],
    html.pmv-goon-mode.pmv-no-btn-report #pmv-goon-actions-host > button[title*="Report"],
    html.pmv-goon-mode.pmv-no-btn-report #pmv-goon-actions-host > button[title*="report"] {
      display: none !important;
    }

    /* Command palette (v4) */
    #pmv-float-search-backdrop { position: fixed !important; inset: 0 !important; z-index: 2147483647 !important; box-sizing: border-box; background: rgba(0, 0, 0, .5); backdrop-filter: blur(var(--pmv-search-blur)); -webkit-backdrop-filter: blur(var(--pmv-search-blur)); display: flex; align-items: flex-start; justify-content: center; padding: clamp(24px, calc(100vh - 802px), 16vh) 0 24px; visibility: hidden; opacity: 0; transition: opacity var(--pmv-t-enter) var(--pmv-ease), visibility 0s linear var(--pmv-t-enter); }
    #pmv-float-search-backdrop.open { visibility: visible; opacity: 1; transition: opacity var(--pmv-t-enter) var(--pmv-ease), visibility 0s; }
    #pmv-float-search { width: min(1186px, 94vw); max-height: 100%; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; background: var(--pmv-glass-panel); border: 1px solid var(--pmv-line-2); border-radius: 14px; box-shadow: var(--pmv-shadow-panel); color: var(--pmv-text-1); transform: translateY(40px) scale(.95); transition: transform var(--pmv-t-enter) var(--pmv-ease); }
    #pmv-float-search :focus-visible { outline: 2px solid var(--pmv-accent); outline-offset: 2px; }
    #pmv-float-search-backdrop.open #pmv-float-search { transform: translateY(0) scale(1); }
    #pmv-float-search .pmv-pal-head { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid #2a2a2a; }
    #pmv-float-search .pmv-pal-mode { color: var(--pmv-accent); display: flex; flex: none; }
    #pmv-float-search #pmv-search-input {
      flex: 1; min-width: 0; background: transparent; border: none; color: #eee; font-size: 17px; padding: 6px 0; outline: none; box-shadow: none;
    }
    #pmv-float-search #pmv-search-input::placeholder { color: #666; }
    #pmv-float-search #pmv-search-input:focus, #pmv-float-search #pmv-search-input:focus-visible { outline: none !important; box-shadow: none !important; }
    #pmv-float-search .pmv-pal-chip { flex: none; display: inline-flex; align-items: center; height: 28px; box-sizing: border-box; padding: 0 12px; border-radius: 999px; border: 1px solid var(--pmv-line-3); background: var(--pmv-bg-3); color: var(--pmv-text-1); font-size: 12px; font-weight: 500; }
    #pmv-float-search .pmv-pal-chip[hidden] { display: none; }
    #pmv-float-search .pmv-pal-prefixes { display: flex; gap: 8px; padding: 8px 14px; border-bottom: 1px solid #2a2a2a; }
    #pmv-float-search .pmv-pal-prefixes[hidden] { display: none; }
    #pmv-float-search .pmv-pal-prefixes button { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--pmv-line-3); background: var(--pmv-bg-3); color: var(--pmv-text-1); font-size: 12px; font-weight: 500; white-space: nowrap; cursor: pointer; transition: border-color var(--pmv-t-hover), color var(--pmv-t-hover), background var(--pmv-t-hover); }
    #pmv-float-search .pmv-pal-prefixes button b { color: var(--pmv-accent); font-weight: 600; }
    #pmv-float-search .pmv-pal-prefixes button:hover { border-color: var(--pmv-accent); color: #fff; }
    #pmv-float-search .pmv-pal-prefixes button.on { border-color: var(--pmv-accent-line); color: #fff; background: var(--pmv-accent-sel); }
    #pmv-float-search .pmv-pal-filters-bar {
      display: none; flex-direction: column; gap: 10px; padding: 10px 14px 12px;
      border-bottom: 1px solid var(--pmv-line-1);
    }
    #pmv-float-search .pmv-pal-filters-bar.open { display: flex; }
    #pmv-float-search .pmv-pal-filters-row {
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
    }
    #pmv-float-search .pmv-pal-filters-row label { color: var(--pmv-text-4); margin-right: 2px; font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }
    #pmv-float-search .pmv-pal-body { flex: 0 1 640px; display: grid; grid-template: minmax(0, 1fr) / 430px minmax(0, 1fr); min-height: 0; }
    #pmv-float-search .pmv-pal-list { position: relative; height: 100%; overflow-y: auto; border-right: 1px solid var(--pmv-line-1); padding: 4px 0; box-sizing: border-box; scrollbar-width: thin; }
    #pmv-float-search .pmv-pal-row { position: relative; height: 56px; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 0 12px; cursor: pointer; color: var(--pmv-text-1); }
    #pmv-float-search .pmv-pal-row.sel { background: var(--pmv-accent-sel); color: #fff; }
    /* One highlight slides between the rows */
    #pmv-float-search .pmv-pal-hl { position: absolute; top: 0; left: 0; right: 0; background: var(--pmv-accent-sel); pointer-events: none; transition: transform var(--pmv-t-enter) var(--pmv-ease), height var(--pmv-t-enter) var(--pmv-ease); }
    #pmv-float-search .pmv-pal-hl ~ .pmv-pal-row.sel:not(.pmv-pal-ach) { background: none; }
    #pmv-float-search .pmv-pal-chev { flex: none; color: var(--pmv-text-4); }
    #pmv-float-search .pmv-pal-hdr {
      height: 26px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; padding: 0 12px;
      font-size: 11px; font-weight: 600; color: #888; text-transform: uppercase; letter-spacing: 0.7px;
    }
    #pmv-float-search .pmv-pal-hdr button { background: none; border: none; color: var(--pmv-text-4); font-size: 11px; font-weight: 500; cursor: pointer; text-transform: none; letter-spacing: 0; padding: 0; }
    #pmv-float-search .pmv-pal-hdr button:hover { color: #fff; }
    #pmv-float-search .pmv-pal-empty { padding: 12px; font-size: 13px; color: var(--pmv-text-4); }
    #pmv-float-search .pmv-pal-ico {
      width: 36px; height: 36px; flex: none; border-radius: 8px; background: #1d1d1d; border: 1px solid var(--pmv-line-1);
      display: flex; align-items: center; justify-content: center; color: #aaa; overflow: hidden;
    }
    #pmv-float-search .pmv-pal-ico.av { border-radius: 50%; font-weight: 600; font-size: 14px; color: var(--pmv-text-1); background: var(--pmv-bg-3); }
    #pmv-float-search .pmv-pal-ico img { width: 100%; height: 100%; object-fit: cover; }
    #pmv-float-search .pmv-pal-thumb { position: relative; width: 64px; height: 36px; flex: none; border-radius: 5px; background: var(--pmv-bg-media); overflow: hidden; }
    #pmv-float-search .pmv-pal-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    #pmv-float-search .pmv-pal-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
    /* Title hierarchy: medium/semibold names; muted descriptions */
    #pmv-float-search .pmv-pal-t {
      font-size: 14px; font-weight: 600; color: #f2f2f2; letter-spacing: -0.01em;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    #pmv-float-search .pmv-pal-s {
      font-size: 12px; font-weight: 400; color: #8a8a8a; line-height: 1.25;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    #pmv-float-search .pmv-pal-row.sel .pmv-pal-t { color: #fff; }
    #pmv-float-search .pmv-pal-row.sel .pmv-pal-s { color: #c4c4c4; }
    #pmv-float-search .pmv-pal-acts { display: flex; gap: 4px; flex: none; }
    #pmv-float-search .pmv-pal-act { width: 28px; height: 28px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    #pmv-float-search .pmv-pal-act:hover { color: #fff; border-color: var(--pmv-accent); }
    #pmv-float-search .pmv-pal-act.on { color: #fff; border-color: var(--pmv-accent-line); background: var(--pmv-accent-sel); }
    #pmv-float-search .pmv-pal-act:active { transform: scale(.94); }
    /* Video actions: more (…) + side flyout */
    #pmv-float-search .pmv-pal-more-wrap { position: relative; flex: none; }
    #pmv-float-search .pmv-pal-flyout {
      position: absolute; right: calc(100% + 6px); top: 50%; transform: translateY(-50%);
      display: flex; gap: 6px; padding: 4px; border-radius: 999px;
      background: var(--pmv-glass-menu); border: 1px solid var(--pmv-line-glass); box-shadow: var(--pmv-shadow-tip);
      z-index: 20;
    }
    #pmv-float-search .pmv-pal-flyout[hidden] { display: none !important; }
    /* Favorite is the only pink action; Watch Later uses the accent like any other "on" state */
    #pmv-float-search .pmv-pal-act.fav.on { color: var(--pmv-pink); background: color-mix(in srgb, var(--pmv-pink) 12%, var(--pmv-glass-btn)); border-color: color-mix(in srgb, var(--pmv-pink) 50%, transparent); }
    #pmv-float-search .pmv-pal-detail { overflow-y: auto; padding: 20px 22px; box-sizing: border-box; min-width: 0; scrollbar-width: thin; }
    /* The model pane needs 722px for the "Also in" strip */
    #pmv-float-search .pmv-pal-detail:has(.pmv-pal-mdl) { padding: 16px; }
    #pmv-float-search .pmv-pal-detail > svg { color: var(--pmv-accent); }
    #pmv-float-search .pmv-pal-cover { position: relative; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: var(--pmv-bg-media); }
    #pmv-float-search .pmv-pal-cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
    #pmv-float-search .pmv-pal-cover video {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: none; background: #000;
    }
    #pmv-float-search .pmv-pal-cover.is-previewing video { display: block; }
    #pmv-float-search .pmv-pal-cover.is-previewing > img { visibility: hidden; }
    #pmv-float-search .pmv-pal-cover.has-preview { cursor: pointer; }
    #pmv-float-search .pmv-pal-dur { position: absolute; right: 8px; bottom: 12px; padding: 1px 8px; border-radius: 999px; background: var(--pmv-glass-btn); border: 1px solid var(--pmv-line-glass); color: #fff; font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }
    #pmv-float-search .pmv-pal-dur:empty { display: none; }
    #pmv-float-search .pmv-pal-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--pmv-veil-3); }
    #pmv-float-search .pmv-pal-bar i { display: block; height: 100%; background: var(--pmv-accent); }
    .pmv-nat-hit { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
    #pmv-nat-edit { position: fixed; inset: 0; z-index: 2147483647; background: rgba(0, 0, 0, .55); display: flex; align-items: center; justify-content: center; }
    #pmv-nat-edit .pmv-nat-box { width: min(460px, calc(100vw - 32px)); box-sizing: border-box; background: var(--pmv-bg-dialog); border: 1px solid var(--pmv-line-glass); border-radius: 16px; padding: 20px; color: #fff; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); font-family: Inter, system-ui, sans-serif; }
    #pmv-nat-edit .pmv-nat-title { font-size: 18px; font-weight: 700; letter-spacing: -.02em; }
    #pmv-nat-edit .pmv-nat-hint { font-size: 12px; color: var(--pmv-text-3); }
    #pmv-nat-edit input { width: 100%; box-sizing: border-box; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-bg-input); color: #fff; outline: none; transition: border-color var(--pmv-t-hover); font: 13px/1.45 Inter, system-ui, sans-serif; }
    #pmv-nat-edit input:focus { border-color: var(--pmv-accent); }
    #pmv-nat-edit .pmv-nat-acts { display: flex; justify-content: flex-end; gap: 8px; }
    #pmv-nat-edit button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 34px; padding: 0 14px; border-radius: 8px; font-size: 13px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: filter var(--pmv-t-hover), border-color var(--pmv-t-hover), color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); background: var(--pmv-bg-2); color: #ccc; border: 1px solid var(--pmv-line-3); font-family: Inter, system-ui, sans-serif; }
    #pmv-nat-edit button.pri { background: var(--pmv-accent); color: var(--pmv-on-accent); border: 1px solid transparent; }
    #pmv-nat-edit button:hover { border-color: var(--pmv-accent); color: #fff; }
    #pmv-nat-edit button.pri:hover { filter: brightness(1.1); color: var(--pmv-on-accent); }
    #pmv-nat-edit button:active { transform: scale(.97); }
    #pmv-float-search .pmv-pal-hsel { height: 22px; box-sizing: border-box; background: var(--pmv-bg-3); color: var(--pmv-text-3); border: 1px solid var(--pmv-line-3); border-radius: 999px; font-size: 11px; font-weight: 500; padding: 0 4px; max-width: 84px; cursor: pointer; outline: none; }
    #pmv-float-search .pmv-pal-hsel:hover, #pmv-float-search .pmv-pal-hsel:focus-visible { border-color: var(--pmv-accent); color: #fff; }
    /* History has six filters: they get their own line under the label */
    #pmv-float-search .pmv-pal-hdr:has(.pmv-pal-hsel) { height: auto; flex-direction: column; align-items: flex-start; justify-content: center; gap: 6px; padding: 6px 12px 8px; }
    #pmv-float-search .pmv-pal-hdr:has(.pmv-pal-hsel) .pmv-pal-filters { margin-left: 0; gap: 4px; }
    #pmv-float-search .pmv-pal-title { margin-top: 12px; font-size: 20px; font-weight: 700; letter-spacing: -.02em; color: #fff; line-height: 1.2; word-break: break-word; }
    #pmv-float-search .pmv-pal-title:first-child { margin-top: 0; }
    #pmv-float-search .pmv-pal-setval { margin-top: 6px; font-size: 13px; color: var(--pmv-text-2); }
    #pmv-float-search .pmv-pal-meta { margin-top: 8px; font-size: 13px; color: var(--pmv-text-3); display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    #pmv-float-search .pmv-pal-av2 {
      width: 22px; height: 22px; border-radius: 50%; background: #2b2b2b; display: inline-flex; align-items: center; justify-content: center;
      font-size: 11px; color: #fff; overflow: hidden; flex: none;
    }
    #pmv-float-search .pmv-pal-av2 img { width: 100%; height: 100%; object-fit: cover; }
    #pmv-float-search .pmv-pal-dot { color: var(--pmv-text-5); }
    #pmv-float-search .pmv-pal-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px; }
    #pmv-float-search .pmv-pal-stat { background: var(--pmv-veil-1); border: 1px solid var(--pmv-line-glass); border-radius: 14px; padding: 12px 14px; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    #pmv-float-search .pmv-pal-stat b { font-size: 22px; line-height: 1.1; color: #fff; font-weight: 700; font-variant-numeric: tabular-nums; }
    #pmv-float-search .pmv-pal-stat span { font-size: 11px; color: var(--pmv-text-3); }
    #pmv-float-search .pmv-pal-music { margin-top: 12px; font-size: 12px; color: #999; display: flex; gap: 6px; align-items: center; }
    #pmv-float-search .pmv-pal-tlab { margin-top: 16px; display: flex; align-items: center; gap: 6px; color: var(--pmv-text-3); font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }
    #pmv-float-search .pmv-pal-tags { margin-top: 6px; display: flex; flex-wrap: wrap; gap: 6px; }
    #pmv-float-search .pmv-pal-chip-o { --tc: var(--pmv-cat-tag); display: inline-block; padding: 2px 9px; border-radius: 999px; font-size: 11.5px; line-height: 1.5; font-weight: 500; color: color-mix(in srgb, var(--tc) 55%, #fff); background: color-mix(in srgb, var(--tc) 16%, var(--pmv-bg-3)); border: 1px solid color-mix(in srgb, var(--tc) 45%, transparent); transition: border-color var(--pmv-t-hover), color var(--pmv-t-hover), background var(--pmv-t-hover); }
    #pmv-float-search .pmv-pal-chip-o:hover { color: #fff; background: color-mix(in srgb, var(--tc) 38%, var(--pmv-bg-3)); border-color: var(--tc); }
    #pmv-float-search .pmv-pal-chip-music { --tc: var(--pmv-cat-music); display: inline-flex; align-items: center; gap: 6px; cursor: pointer; max-width: 100%; box-sizing: border-box; padding: 2px 9px; border-radius: 999px; font-size: 11.5px; line-height: 1.5; font-weight: 500; color: color-mix(in srgb, var(--tc) 55%, #fff); background: color-mix(in srgb, var(--tc) 16%, var(--pmv-bg-3)); border: 1px solid color-mix(in srgb, var(--tc) 45%, transparent); transition: border-color var(--pmv-t-hover), color var(--pmv-t-hover), background var(--pmv-t-hover); }
    #pmv-float-search .pmv-pal-chip-music:hover { color: #fff; background: color-mix(in srgb, var(--tc) 38%, var(--pmv-bg-3)); border-color: var(--tc); }
    #pmv-float-search .pmv-pal-chip-music svg { flex: none; width: 11px; height: 11px; }
    #pmv-float-search .pmv-pal-chip-music .pmv-pal-chip-label {
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0;
    }

    #pmv-float-search .pmv-pal-bigav {
      width: 96px; height: 96px; border-radius: 50%; overflow: hidden; background: #2b2b2b; display: flex; align-items: center; justify-content: center;
      font-size: 36px; color: #fff; font-weight: 600;
    }
    #pmv-float-search .pmv-pal-bigav img { width: 100%; height: 100%; object-fit: cover; }
    #pmv-float-search .pmv-pal-hint { margin-top: 8px; font-size: 13px; color: var(--pmv-text-3); line-height: 1.55; }
    /* Settings: the control sits in the row (.ds-row-end), and the pane shows the effect */
    #pmv-float-search .pmv-pal-row .ds-seg button { min-width: 0; }
    #pmv-float-search .ds-range-value { width: 56px; }
    #pmv-float-search .pmv-pal-swatches { flex-wrap: wrap; justify-content: flex-end; gap: 4px 10px; max-width: 194px; }
    #pmv-float-search input.ds-swatch::-webkit-color-swatch-wrapper { padding: 0; }
    #pmv-float-search input.ds-swatch::-webkit-color-swatch { border: 1px solid var(--ds-line-3); border-radius: 50%; }
    #pmv-float-search input.ds-swatch::-moz-color-swatch { border: 1px solid var(--ds-line-3); border-radius: 50%; }
    #pmv-float-search .pmv-pal-key { width: 140px; height: 28px; padding: 0 10px; border: 1px solid var(--ds-line-glass-strong); border-radius: 999px; background: var(--ds-bg-input); color: #fff; font-size: 12px; outline: none; transition: border-color var(--ds-t-hover); }
    #pmv-float-search .pmv-pal-key:focus { border-color: var(--ds-accent); }
    #pmv-float-search .pmv-pal-stat .pmv-pal-health { font-size: 15px; }

    /* Previews: a small screen, 1600 units wide. --u is one pixel of the real page. */
    #pmv-float-search .ds-preview.stage { container-type: inline-size; }
    #pmv-float-search .ds-preview.font, #pmv-float-search .ds-preview.font * { font-family: var(--sample) !important; }
    #pmv-float-search .ds-preview.tiles.fixed { grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); }
    .pmv-pv-logo { font-size: 44px !important; letter-spacing: -.02em; }
    .pmv-pv-logo span { color: var(--ds-accent); }
    .pmv-pv { --u: calc(100cqw / 1600); position: absolute; inset: 0; overflow: hidden; background: var(--ds-bg-0); }
    .pmv-pv * { box-sizing: border-box; }
    .pmv-pv i { display: block; border-radius: calc(12 * var(--u)); background: var(--ds-veil-3); }
    .pmv-pv .video { background: linear-gradient(135deg, #a78bfa, #312e81); }
    .pmv-pv .head { position: absolute; inset: 0 0 auto; height: calc(64 * var(--u)); padding: 0 calc(24 * var(--u)); display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--ds-line-1); background: var(--ds-bg-1); }
    .pmv-pv .head i { width: calc(130 * var(--u)); height: calc(20 * var(--u)); }
    .pmv-pv .head i:first-child { background: var(--ds-accent); }
    .pmv-pv .cols { position: absolute; inset: 0; display: flex; gap: calc(24 * var(--u)); }
    .pmv-pv .side { flex: none; width: calc(220 * var(--u)); padding: calc(24 * var(--u)); border-right: 1px solid var(--ds-line-1); }
    .pmv-pv .side i { height: calc(20 * var(--u)); margin-bottom: calc(24 * var(--u)); }
    .pmv-pv .main { flex: 1; min-width: 0; padding-top: calc(24 * var(--u)); }
    .pmv-pv .main .video { aspect-ratio: 16 / 9; margin-bottom: calc(24 * var(--u)); }
    .pmv-pv .main .line { width: 60%; height: calc(28 * var(--u)); }
    .pmv-pv .recs { flex: none; width: calc(400 * var(--u)); padding: calc(24 * var(--u)) calc(24 * var(--u)) 0 0; }
    .pmv-pv .recs i { height: calc(110 * var(--u)); margin-bottom: calc(16 * var(--u)); }
    .pmv-pv .clock, .pmv-pv .msg, .pmv-pv .pill { position: absolute; border: 1px solid var(--ds-line-glass-strong); border-radius: 999px; background: rgba(15, 15, 15, .85); color: #fff; font-size: calc(22 * var(--u)); line-height: 1; padding: calc(16 * var(--u)) calc(28 * var(--u)); white-space: nowrap; }
    .pmv-pv .clock { top: calc(18 * var(--u)); left: 50%; transform: translateX(-50%); }
    .pmv-pv .msg { left: 50%; transform: translateX(-50%); }
    .pmv-pv .pill { left: calc(16 * var(--u)); }
    .pmv-pv.goon { background: #000; }
    .pmv-pv.goon > .video { aspect-ratio: 16 / 9; margin: calc(12 * var(--u)) auto 0; }
    .pmv-pv .bar { position: absolute; right: calc(24 * var(--u)); bottom: calc(24 * var(--u)); display: flex; gap: calc(8 * var(--u)); padding: calc(8 * var(--u)); border: 1px solid var(--ds-line-glass); border-radius: 999px; background: rgba(14, 14, 17, .8); transform-origin: bottom right; }
    .pmv-pv .bar.fades { opacity: .4; }
    .pmv-pv .bar i { width: calc(40 * var(--u)); height: calc(40 * var(--u)); border-radius: 50%; }
    .pmv-pv .queue { position: absolute; right: calc(24 * var(--u)); padding: calc(16 * var(--u)); border: 1px solid var(--ds-line-glass-strong); border-radius: calc(14 * var(--u)); background: rgba(14, 14, 17, .9); }
    .pmv-pv .queue i { height: calc(44 * var(--u)); margin-top: calc(10 * var(--u)); }
    .pmv-pv .queue i:first-of-type { background: var(--ds-accent-sel); }
    .pmv-pv .queue div { display: flex; gap: calc(10 * var(--u)); }
    .pmv-pv .queue div i { flex: 1; height: calc(28 * var(--u)); margin: 0; background: var(--ds-veil-3); }
    .pmv-pv .lit { position: absolute; inset: 22% 26%; }
    .pmv-pv .lit .video { position: absolute; inset: 0; }
    .pmv-pv .glow { position: absolute; -webkit-mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, transparent 38%, #000 68%); mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, transparent 38%, #000 68%); }
    .pmv-pv .glow i { width: 100%; height: 100%; background: linear-gradient(135deg, #a78bfa, #312e81); }
    .pmv-pv .blurred { position: absolute; inset: 0; background: rgba(0, 0, 0, .5); }
    .pmv-pv .panel { position: absolute; inset: 14% 20% 20%; border: 1px solid var(--ds-line-2); border-radius: calc(14 * var(--u)); background: var(--ds-glass-panel); }
    .pmv-pv .card { position: absolute; inset: 14% 24%; display: flex; gap: calc(28 * var(--u)); padding: calc(28 * var(--u)); border: 1px solid var(--ds-line-glass-strong); border-radius: calc(20 * var(--u)); background: rgba(15, 15, 18, .92); }
    .pmv-pv .card .photo { position: relative; flex: none; height: 100%; aspect-ratio: 3 / 4; background: linear-gradient(135deg, #f472b6, #831843); }
    .pmv-pv .card .flag { position: absolute; top: calc(16 * var(--u)); left: calc(16 * var(--u)); width: calc(48 * var(--u)); height: calc(32 * var(--u)); border-radius: calc(5 * var(--u)); background: linear-gradient(#fff 50%, #dc2626 50%); }
    .pmv-pv .card div { flex: 1; }
    .pmv-pv .card div i { height: calc(24 * var(--u)); margin-bottom: calc(20 * var(--u)); }
    .pmv-pv .card div i:first-child { height: calc(44 * var(--u)); background: var(--ds-text-1); }
    #pmv-float-search .pmv-pal-btn { flex: none; display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 34px; padding: 0 14px; border-radius: 8px; font-size: 13px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: filter var(--pmv-t-hover), border-color var(--pmv-t-hover), color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); background: var(--pmv-accent); color: var(--pmv-on-accent); border: 1px solid transparent; }
    #pmv-float-search .pmv-pal-btn:hover { filter: brightness(1.1); }
    #pmv-float-search .pmv-pal-btn:active { transform: scale(.97); }
    #pmv-float-search .pmv-pal-btn-ghost { background: var(--pmv-bg-2); color: #ccc; border: 1px solid var(--pmv-line-3); }
    #pmv-float-search .pmv-pal-btn-ghost:hover { filter: none; border-color: var(--pmv-accent); color: #fff; }
    #pmv-float-search .pmv-pal-detail > .pmv-pal-btn { margin-top: 16px; }
    #pmv-float-search .pmv-pal-lbl { margin-top: 16px; }
    /* Achievements: unlocked is an "on" state, so it uses the accent */
    #pmv-float-search .pmv-pal-ach {
      height: auto; box-sizing: border-box; align-items: flex-start; gap: 12px; padding: 12px 14px; margin: 6px 8px;
      border: 1px solid var(--pmv-line-glass); border-radius: 14px; background: var(--pmv-veil-1);
    }
    #pmv-float-search .pmv-pal-ach.sel { background: var(--pmv-accent-sel); border-color: var(--pmv-accent-line); }
    #pmv-float-search .pmv-pal-ach-ico {
      width: 36px; height: 36px; box-sizing: border-box; flex: none; border-radius: 8px; background: #1d1d1d; border: 1px solid var(--pmv-line-1); color: var(--pmv-text-5);
      display: flex; align-items: center; justify-content: center;
    }
    #pmv-float-search .unlocked .pmv-pal-ach-ico { color: var(--pmv-accent); background: var(--pmv-accent-soft); border-color: var(--pmv-accent-line); }
    #pmv-float-search .pmv-pal-ach-txt { flex: 1; min-width: 0; }
    #pmv-float-search .pmv-pal-ach-t { font-size: 14px; font-weight: 600; letter-spacing: -.01em; color: var(--pmv-text-3); }
    #pmv-float-search .unlocked .pmv-pal-ach-t { color: #fff; }
    #pmv-float-search .pmv-pal-ach-d { font-size: 12px; color: #8a8a8a; margin-top: 2px; line-height: 1.4; }
    #pmv-float-search .pmv-pal-ach-p { font-size: 11px; color: var(--pmv-text-3); margin-top: 6px; font-variant-numeric: tabular-nums; }
    #pmv-float-search .pmv-pal-ach-bar { height: 4px; border-radius: 999px; background: var(--pmv-veil-3); margin-top: 6px; overflow: hidden; }
    #pmv-float-search .pmv-pal-ach-bar i { display: block; height: 100%; border-radius: inherit; background: var(--pmv-accent); }
    #pmv-float-search .pmv-pal-agrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; margin-top: 16px; }
    #pmv-float-search .pmv-pal-ach-tile {
      box-sizing: border-box; padding: 12px 14px; border: 1px solid var(--pmv-line-glass); border-radius: 14px; background: var(--pmv-veil-1);
      display: flex; flex-direction: column; gap: 4px; min-width: 0;
    }
    #pmv-float-search .pmv-pal-ach-tile.unlocked { border-color: var(--pmv-line-glass-strong); background: var(--pmv-veil-2); }
    #pmv-float-search .pmv-pal-ach-tile .pmv-pal-ach-ico { margin-bottom: 4px; }
    #pmv-float-search .pmv-pal-ach-tile .pmv-pal-ach-p { margin-top: auto; }
    #pmv-float-search .pmv-pal-ach-tile .pmv-pal-ach-bar { margin-top: 4px; }
    #pmv-float-search .pmv-pal-state { flex: none; font-size: 11px; font-weight: 600; padding: 1px 8px; border-radius: 999px; color: var(--pmv-text-3); background: var(--pmv-bg-3); font-variant-numeric: tabular-nums; }
    #pmv-float-search .pmv-pal-state:empty { display: none; }
    #pmv-float-search kbd { font-family: inherit; display: inline-grid; place-items: center; min-width: 20px; height: 20px; box-sizing: border-box; padding: 0 5px; border-radius: 6px; background: var(--pmv-bg-3); border: 1px solid var(--pmv-line-2); border-bottom-width: 2px; color: var(--pmv-text-1); font-size: 11px; font-weight: 600; line-height: 1; }

    /* Ambient Layering */
    #pmv-ambient-host { position: relative; isolation: isolate; }
    #pmv-ambient {
      position: absolute; top: calc(var(--pmv-amb-spread) * -1); left: calc(var(--pmv-amb-spread) * -1); width: calc(100% + var(--pmv-amb-spread) * 2); height: calc(100% + var(--pmv-amb-spread) * 2);
      z-index: 0; pointer-events: none; border-radius: 16px; opacity: 0; transition: opacity 0.6s ease;
      -webkit-mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, transparent 38%, #000 68%, #000 100%);
              mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, transparent 38%, #000 68%, #000 100%);
    }
    #pmv-ambient.active { opacity: 1; }
    #pmv-ambient canvas {
      width: 100%; height: 100%; object-fit: cover;
      filter: blur(var(--pmv-amb-blur)) brightness(var(--pmv-amb-bright)) saturate(var(--pmv-amb-sat)) contrast(1.05); transform: scale(var(--pmv-amb-scale));
      will-change: contents; transition: filter 0.3s ease, transform 0.3s ease;
    }
    #pmv-ambient-host > .video-player-container, #pmv-ambient-host > .hls-player-wrapper, #pmv-ambient-host > .w-full.bg-black.rounded-lg { position: relative; z-index: 2; }
    #pmv-ambient-host .w-full.bg-black.rounded-lg.overflow-hidden { overflow: visible !important; }
    /* Playlist pages: the player wrappers clip the glow unless they let it spill out */
    .playlist-page .w-full.bg-black.rounded-lg.overflow-hidden:has(#pmv-ambient-host),
    .playlist-player-container:has(#pmv-ambient-host) { overflow: visible !important; }

    /* Playlist panel: parts are tagged by the script (data-pmv). Collapse animates max-height and fades the body. */
    @media (min-width: 1024px) {
      .playlist-page .min-h-screen > .grid { grid-template-columns: minmax(0, 1fr) var(--pmv-pl-width) !important; }
    }
    [data-pmv="pl-panel"] {
      overflow: hidden;
      transition: max-height .4s var(--pmv-ease), height .4s var(--pmv-ease);
    }
    html:not(.pmv-pl-collapsed) [data-pmv="pl-panel"] { max-height: 100vh; }
    [data-pmv="pl-header"] { cursor: pointer; }
    [data-pmv-toggle] svg { transition: transform .35s var(--pmv-ease); }
    html.pmv-pl-collapsed [data-pmv-toggle] svg { transform: rotate(180deg); }
    [data-pmv-body] {
      transition: opacity .25s ease, transform .35s var(--pmv-ease), visibility .35s;
    }
    html.pmv-pl-collapsed [data-pmv-body] { opacity: 0; visibility: hidden; transform: translateY(-8px); pointer-events: none; }
    /* Goon Mode: the body slides up into view on expand and down out of view on collapse */
    html.pmv-goon-mode.pmv-pl-page [data-pmv-body] { transition: transform .4s var(--pmv-ease), opacity .3s ease, visibility .4s; }
    html.pmv-goon-mode.pmv-pl-page.pmv-pl-collapsed [data-pmv-body] { transform: translateY(56px); }
    html:not(.pmv-pl-controls) [data-pmv="pl-controls"] { display: none !important; }
    html.pmv-pl-hidden.pmv-pl-hidden.pmv-pl-hidden [data-pmv="pl-panel"] { display: none !important; }
    html.pmv-pl-collapsed [data-pmv="pl-panel"] { height: var(--pmv-pl-head-h, 64px) !important; max-height: var(--pmv-pl-head-h, 64px) !important; }

    /* Goon Mode on playlist pages: centered video, title hidden, panel floats above the action bar */
    html.pmv-goon-mode.pmv-pl-page .playlist-page .min-h-screen > .grid { display: block !important; }
    html.pmv-goon-mode.pmv-pl-page .playlist-page .min-h-screen > .grid > :first-child {
      width: var(--pmv-goon-size) !important; max-width: var(--pmv-goon-size) !important; margin: 0 auto !important;
    }
    html.pmv-goon-mode.pmv-pl-page .playlist-page .min-h-screen > .grid > :first-child > :first-child { display: none !important; }
    html.pmv-goon-mode.pmv-pl-page [data-pmv="pl-panel"] {
      position: fixed !important; right: 24px !important; bottom: var(--pmv-pl-goon-offset, 96px) !important;
      width: var(--pmv-pl-width) !important; max-width: calc(100vw - 48px) !important;
      height: auto !important; max-height: calc(100vh - 120px) !important;
      display: flex !important; flex-direction: column !important;
      z-index: 2147483000 !important; border-radius: 16px !important;
      background: var(--pmv-glass-menu) !important; border: 1px solid var(--pmv-line-glass) !important;
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      box-shadow: var(--pmv-shadow-media) !important;
    }
    html.pmv-goon-mode.pmv-pl-page.pmv-pl-collapsed [data-pmv="pl-panel"] { height: auto !important; max-height: var(--pmv-pl-head-h, 64px) !important; }
    html.pmv-goon-mode.pmv-pl-page [data-pmv="pl-panel"] > [data-pmv="pl-header"] { border-radius: 16px 16px 0 0; }

    /* ========== X-Ray: pill, note, spotlight card and photo viewer ========== */
    #pmv-xray {
      position: absolute;
      inset: 0;
      z-index: 40;
      pointer-events: none;
      opacity: 0;
      visibility: hidden;
      transition: opacity .3s var(--pmv-ease), visibility .3s;
      container-type: inline-size;
      container-name: pmvxr;
    }
    #pmv-xray.show { opacity: 1; visibility: visible; }
    #pmv-xray [hidden] { display: none !important; }

    .pmv-xr-pill { position: absolute; left: 16px; bottom: var(--pmv-xr-bottom, 70px); pointer-events: auto; display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 16px 0 4px; border-radius: 999px; border: 1px solid var(--pmv-line-glass); background: var(--pmv-glass-bar); box-shadow: var(--pmv-shadow-tip); backdrop-filter: var(--pmv-blur-bar); -webkit-backdrop-filter: var(--pmv-blur-bar); color: #fff; font: inherit; text-align: left; cursor: pointer; transition: border-color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    .pmv-xr-pill:hover { border-color: var(--pmv-accent); }
    .pmv-xr-pill:focus-visible { outline: 2px solid var(--pmv-accent); outline-offset: 2px; }
    .pmv-xr-pill-text b { display: block; font-size: 13px; font-weight: 600; line-height: 1.25; }
    .pmv-xr-pill-text small { display: block; font-size: 11px; font-weight: 600; letter-spacing: .7px; line-height: 1.25; color: var(--pmv-accent); }
    .pmv-xr-stack { display: flex; }

    .pmv-xr-avatar {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      overflow: hidden;
      border: 2px solid var(--pmv-bg-dialog);
      background: var(--pmv-bg-3);
      color: var(--pmv-text-1);
      font-size: 12px;
      font-weight: 700;
      flex-shrink: 0;
    }
    .pmv-xr-avatar img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }

    .pmv-xr-note { display: none; position: absolute; left: 16px; bottom: var(--pmv-xr-bottom, 70px); pointer-events: none; padding: 8px 14px; border-radius: 999px; background: var(--pmv-glass-bar); border: 1px solid var(--pmv-line-glass); backdrop-filter: var(--pmv-blur-bar); -webkit-backdrop-filter: var(--pmv-blur-bar); color: var(--pmv-text-1); font-size: 13px; font-variant-numeric: tabular-nums; }
    .pmv-xr-note.show { display: block; }

    .pmv-xr-scrim {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, .55);
      -webkit-backdrop-filter: blur(6px);
      backdrop-filter: blur(6px);
      opacity: 0;
      pointer-events: none;
      transition: opacity .3s;
    }
    #pmv-xray.spotlight .pmv-xr-scrim { opacity: 1; pointer-events: auto; }

    .pmv-xr-card {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -48%) scale(.97);
      width: min(700px, calc(100% - 32px));
      height: min(440px, calc(100% - 32px));
      display: flex;
      overflow: hidden;
      border-radius: 20px;
      background: var(--pmv-glass-menu);
      border: 1px solid var(--pmv-line-glass);
      box-shadow: var(--pmv-shadow-media);
      color: var(--pmv-text-1);
      font-family: inherit;
      opacity: 0;
      pointer-events: none;
      transition: opacity .3s, transform .4s var(--pmv-ease);
    }
    #pmv-xray.spotlight .pmv-xr-card {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, -50%) scale(1);
    }

    .pmv-xr-side {
      position: relative;
      width: 544px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      background: var(--pmv-bg-media);
    }

    /* Photo: fixed 3:4 so it never stretches; cover crops instead of distorting */
    .pmv-xr-photo {
      position: relative;
      width: 100%;
      aspect-ratio: 3 / 4;
      overflow: hidden;
      background: var(--pmv-bg-media);
    }
    .pmv-xr-photo > img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      cursor: zoom-in;
    }
    .pmv-xr-initials {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      font-weight: 700;
      color: var(--pmv-text-3);
    }
    .pmv-xr-nav { position: absolute; top: 50%; z-index: 2; margin-top: -18px; width: 36px; height: 36px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    .pmv-xr-nav:hover { color: #fff; border-color: var(--pmv-accent); }
    .pmv-xr-nav:active { transform: scale(.94); }
    .pmv-xr-nav.prev { left: 8px; }
    .pmv-xr-nav.next { right: 8px; }
    .pmv-xr-counter { position: absolute; right: 8px; bottom: 8px; z-index: 2; padding: 1px 8px; border-radius: 999px; background: var(--pmv-glass-btn); border: 1px solid var(--pmv-line-glass); color: #fff; font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .pmv-xr-flag {
      position: absolute;
      left: 12px;
      top: 12px;
      z-index: 3;
      width: 26px;
      height: 17px;
      border-radius: 3px;
      border: 1px solid rgba(255,255,255,.7);
      box-shadow: 0 2px 8px rgba(0,0,0,.5);
      object-fit: cover;
    }

    /* Thumbnails: one per performer, scrolls sideways when there are many */
    .pmv-xr-thumbs {
      display: flex;
      gap: 6px;
      padding: 8px;
      background: rgba(0,0,0,.35);
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
    }
    .pmv-xr-thumb {
      flex: 0 0 34px;
      width: 34px;
      height: 44px;
      border-radius: 8px;
      border: 2px solid var(--pmv-line-3);
      opacity: .6;
      cursor: pointer;
      transition: opacity .2s, border-color .2s;
    }
    .pmv-xr-thumb:hover { opacity: 1; }
    .pmv-xr-thumb.on { border-color: var(--pmv-accent); opacity: 1; }
    .pmv-xr-thumb.is-fav { box-shadow: inset 0 -3px 0 var(--pmv-pink); border-bottom-color: var(--pmv-pink); }

    .pmv-xr-code {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 22px;
      height: 15px;
      padding: 0 3px;
      background: rgba(0,0,0,.6);
      color: #fff;
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: .5px;
    }

    .pmv-xr-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      min-height: 0;
      padding: 20px 22px 16px;
      overflow: auto;
    }
    .pmv-xr-body > * { flex-shrink: 0; }
    .pmv-xr-head { display: flex; align-items: flex-start; gap: 10px; }
    .pmv-xr-titles { flex: 1; min-width: 0; }
    .pmv-xr-name { font-size: 26px; font-weight: 700; letter-spacing: -.02em; line-height: 1.2; color: #fff; }
    .pmv-xr-sub {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
      font-size: 13px;
      color: var(--pmv-text-3);
    }
    .pmv-xr-flag-small {
      width: 22px;
      height: 15px;
      border-radius: 3px;
      border: 1px solid rgba(255,255,255,.55);
      object-fit: cover;
    }
    .pmv-xr-close { width: 36px; height: 36px; flex-shrink: 0; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    .pmv-xr-close:hover { color: #fff; border-color: var(--pmv-accent); }
    .pmv-xr-close:active { transform: scale(.94); }
    .pmv-xr-match { padding: 1px 8px; border-radius: 999px; background: var(--pmv-bg-3); color: var(--pmv-text-3); font-size: 11px; font-weight: 600; }

    .pmv-xr-label { color: var(--pmv-text-3); font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }
    .pmv-xr-facts { display: flex; align-items: flex-end; flex-wrap: wrap; gap: 22px; margin-top: 16px; }
    .pmv-xr-age { font-size: 26px; font-weight: 700; line-height: 1.1; letter-spacing: -.02em; margin-top: 4px; color: #fff; font-variant-numeric: tabular-nums; }
    .pmv-xr-chip { display: inline-block; margin-top: 6px; padding: 2px 9px; border-radius: 999px; font-size: 11.5px; line-height: 1.5; font-weight: 600; color: #fff; background: var(--pmv-accent-sel); border: 1px solid var(--pmv-accent-line); }
    .pmv-xr-kv { font-size: 14px; font-weight: 600; margin-top: 4px; color: #fff; }
    .pmv-xr-kv-sub { font-size: 12px; color: var(--pmv-text-3); margin-top: 2px; }


    .pmv-xr-bio { margin-top: 14px; font-size: 13px; line-height: 1.55; color: var(--pmv-text-2); }
    .pmv-xr-bio.clamp {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .pmv-xr-more {
      margin-top: 4px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--pmv-accent);
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
    }
    .pmv-xr-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
    .pmv-xr-chips span { font-size: 11.5px; line-height: 1.5; padding: 2px 9px; border-radius: 999px; background: var(--pmv-bg-3); border: 1px solid var(--pmv-line-3); color: var(--pmv-text-1); }

    .pmv-xr-seen {
      margin-top: 14px;
      padding: 10px 12px;
      border-radius: 12px;
      background: rgba(255,255,255,.05);
      border: 1px solid rgba(255,255,255,.09);
    }
    .pmv-xr-seen ul { margin: 6px 0 0; padding: 0; list-style: none; font-size: 12.5px; }
    .pmv-xr-seen li { padding: 2px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; gap: 8px; }
    .pmv-xr-seen-thumb { width: 48px; height: 27px; object-fit: cover; border-radius: 4px; flex: none; }
    .pmv-xr-seen a { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
    .pmv-xr-seen-empty { margin-top: 4px; font-size: 12px; color: rgba(255,255,255,.6); }

    .pmv-xr-cands { margin-top: 14px; }
    .pmv-xr-cand { display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; min-height: 56px; margin-top: 6px; padding: 0 12px; border-radius: 10px; background: var(--pmv-veil-1); border: 1px solid var(--pmv-line-glass); color: #fff; font: inherit; text-align: left; cursor: pointer; transition: background var(--pmv-t-hover), border-color var(--pmv-t-hover); }
    .pmv-xr-cand:hover { background: var(--pmv-veil-2); border-color: var(--pmv-accent); }
    .pmv-xr-cand-img { width: 36px; height: 36px; border: 0; }
    .pmv-xr-cand-text { display: flex; flex-direction: column; min-width: 0; }
    .pmv-xr-cand-text b { font-size: 14px; font-weight: 600; letter-spacing: -.01em; }
    .pmv-xr-cand-text small { font-size: 12px; color: #8a8a8a; }

    .pmv-xr-foot {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: auto;
      padding-top: 14px;
    }
    .pmv-xr-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 34px; padding: 0 14px; border-radius: 8px; font-size: 13px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: filter var(--pmv-t-hover), border-color var(--pmv-t-hover), color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); background: var(--pmv-bg-2); color: #ccc; border: 1px solid var(--pmv-line-3); font-family: inherit; text-decoration: none; }
    .pmv-xr-btn:hover { border-color: var(--pmv-accent); color: #fff; }
    .pmv-xr-btn.primary { background: var(--pmv-accent); color: var(--pmv-on-accent); border: 1px solid transparent; }
    .pmv-xr-btn.primary:hover { filter: brightness(1.1); color: var(--pmv-on-accent); }
    .pmv-xr-link { margin-left: auto; padding: 0; border: 0; background: none; color: var(--pmv-text-3); font: inherit; font-size: 12px; font-weight: 500; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; transition: color var(--pmv-t-hover); }
    .pmv-xr-link:hover { color: #fff; }

    /* Performer row: arrows at both ends, visible scrollbar */
    .pmv-xr-thumbs-wrap {
      display: flex;
      align-items: stretch;
      width: 100%;
      background: rgba(0,0,0,.35);
    }
    .pmv-xr-thumbs {
      position: relative;
      flex: 1;
      min-width: 0;
      display: flex;
      gap: 6px;
      padding: 8px 4px 10px;
      background: none;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,.45) transparent;
    }
    .pmv-xr-thumbs::-webkit-scrollbar { height: 6px; width: 6px; }
    .pmv-xr-thumbs::-webkit-scrollbar-thumb { background: rgba(255,255,255,.45); border-radius: 3px; }
    .pmv-xr-tarrow { flex: 0 0 28px; height: 28px; align-self: center; margin: 0 6px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    .pmv-xr-tarrow:not(:disabled):hover { color: #fff; border-color: var(--pmv-accent); }
    .pmv-xr-tarrow:disabled { opacity: .3; cursor: default; }

    @container pmvxr (max-width: 620px) {
      .pmv-xr-thumbs-wrap { flex: 1; min-width: 0; flex-direction: column; }
      .pmv-xr-thumbs { flex-direction: column; overflow-x: hidden; overflow-y: auto; }
      .pmv-xr-tarrow { flex: 0 0 28px; width: 28px; margin: 4px 6px; }
      .pmv-xr-tarrow.prev, .pmv-xr-tarrow.next { transform: rotate(90deg); }
    }

    /* ========== 3.5.5: frame corners, seekbar shade, motion, X-Ray tab ========== */
    /* Everything that wraps the video frame uses 8px corners */
    #pmv-xray, #pmv-xray .pmv-xr-scrim , .pmv-metro-pulse-ring {
      border-radius: 8px !important;
    }
    #pmv-xray { z-index: 2; }

    /* Bottom shade drawn on the player box: under the pill and controls, over the video */
    .pmv-xr-box::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: calc(var(--pmv-xr-bottom, 70px) + 84px);
      z-index: 1;
      pointer-events: none;
      border-radius: 0 0 8px 8px;
      background: linear-gradient(to top, rgba(0,0,0,.88) 0%, rgba(0,0,0,.62) 30%, rgba(0,0,0,.28) 70%, rgba(0,0,0,0) 100%);
      opacity: 0;
      transition: opacity .3s ease-out;
    }
    /* Follows the site's controls, which hide when the pointer rests, instead of :hover */
    .pmv-xr-box.pmv-xr-shade-on::after,
    .pmv-xr-box:has(.controls-bar-wrapper.controls-visible)::after { opacity: 1; }

    /* Dim and blur under the spotlight ease in together with the card */
    .pmv-xr-scrim {
      transition: opacity var(--pmv-t-enter) var(--pmv-ease), -webkit-backdrop-filter var(--pmv-t-enter) var(--pmv-ease), backdrop-filter var(--pmv-t-enter) var(--pmv-ease);
      -webkit-backdrop-filter: blur(0px);
      backdrop-filter: blur(0px);
    }
    #pmv-xray.spotlight .pmv-xr-scrim {
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
    }
    .pmv-xr-card { transition: opacity var(--pmv-t-enter) var(--pmv-ease), transform var(--pmv-t-move) var(--pmv-ease); }

    /* Slides: photos go sideways, performers come in from the side they were picked from */
    @keyframes pmvXrSlideR { from { opacity: 0; transform: translateX(28px); } to { opacity: 1; transform: none; } }
    @keyframes pmvXrSlideL { from { opacity: 0; transform: translateX(-28px); } to { opacity: 1; transform: none; } }
    @keyframes pmvXrEnterR { from { opacity: 0; transform: translateX(44px); } to { opacity: 1; transform: none; } }
    @keyframes pmvXrEnterL { from { opacity: 0; transform: translateX(-44px); } to { opacity: 1; transform: none; } }
    @keyframes pmvXrPillIn { from { opacity: 0; transform: translateY(10px) scale(.96); } to { opacity: 1; transform: none; } }
    .pmv-xr-slide-in-r { animation: pmvXrSlideR var(--pmv-t-enter) var(--pmv-ease) backwards; }
    .pmv-xr-slide-in-l { animation: pmvXrSlideL var(--pmv-t-enter) var(--pmv-ease) backwards; }
    .pmv-xr-enter-r { animation: pmvXrEnterR var(--pmv-t-enter) var(--pmv-ease) backwards; }
    .pmv-xr-enter-l { animation: pmvXrEnterL var(--pmv-t-enter) var(--pmv-ease) backwards; }
    #pmv-xray.show .pmv-xr-pill:not([hidden]) { animation: pmvXrPillIn var(--pmv-t-enter) var(--pmv-ease) backwards; }

    /* Button feedback: a small press on click; the arrows keep their own rotation */
    .pmv-xr-btn:active, .pmv-xr-pill:active { transform: scale(.97); }
    .pmv-xr-tarrow:not(:disabled):active { filter: brightness(1.4); }

    /* X-Ray tab */
    .pmv-xr-manual { flex: 1; min-width: 0; height: 100%; overflow-y: auto; padding: 22px 24px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; }
    .pmv-xr-manual-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .pmv-xr-manual-title { font-size: 20px; font-weight: 700; letter-spacing: -.02em; color: #fff; }
    .pmv-xr-steps { display: flex; flex-wrap: wrap; gap: 6px; }
    .pmv-xr-step { font-size: 12px; font-weight: 500; padding: 4px 12px; border-radius: 999px; background: var(--pmv-bg-3); border: 1px solid var(--pmv-line-3); color: var(--pmv-text-4); }
    .pmv-xr-step.on { background: var(--pmv-accent-sel); border-color: var(--pmv-accent-line); color: #fff; }
    .pmv-xr-step.done { color: var(--pmv-text-1); }
    .pmv-xr-manual-in { display: flex; gap: 8px; }
    .pmv-xr-input { flex: 1; min-width: 0; box-sizing: border-box; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-bg-input); color: #fff; outline: none; transition: border-color var(--pmv-t-hover); font: inherit; font-size: 13px; }
    .pmv-xr-input:focus { border-color: var(--pmv-accent); }
    .pmv-xr-hint { font-size: 12px; color: var(--pmv-text-3); }
    .pmv-xr-err { font-size: 12px; color: var(--pmv-error-text); }
    .pmv-xr-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .pmv-xr-manual .pmv-xr-chip { display: inline-flex; align-items: center; gap: 6px; margin: 0; height: 28px; box-sizing: border-box; padding: 0 8px 0 12px; border-radius: 999px; background: var(--pmv-bg-3); border: 1px solid var(--pmv-line-3); color: var(--pmv-text-1); font-size: 12px; font-weight: 500; }
    .pmv-xr-manual .pmv-xr-chip .pmv-xr-link { display: inline-flex; color: var(--pmv-text-3); }
    .pmv-xr-manual .pmv-xr-match { display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 14px; background: var(--pmv-veil-1); border: 1px solid var(--pmv-line-glass); font-size: 13px; font-weight: 400; }
    .pmv-xr-match-img { width: 64px; height: 64px; }
    .pmv-xr-match-text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .pmv-xr-match-text b { font-size: 14px; font-weight: 600; letter-spacing: -.01em; color: #fff; }
    .pmv-xr-match-text small { font-size: 12px; color: #8a8a8a; }
    .pmv-xr-manual-actions { display: flex; gap: 12px; align-items: center; }
    .pmv-xr-plus { flex: 0 0 auto; width: 36px; height: 36px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: var(--pmv-accent); color: var(--pmv-on-accent); }
    .pmv-xr-pill.prompt .pmv-xr-plus { animation: pmvXrPlusPulse 2.2s ease-out infinite; }
    @keyframes pmvXrPlusPulse {
      0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--pmv-accent) 55%, transparent); }
      70%, 100% { box-shadow: 0 0 0 10px transparent; }
    }


    @container pmvxr (max-width: 620px) {
      .pmv-xr-card { flex-direction: column; height: calc(100% - 24px); }
      .pmv-xr-side { width: 100%; height: 170px; flex: none; flex-direction: row; }
      .pmv-xr-photo { width: 130px; height: 100%; aspect-ratio: auto; flex: none; }
      .pmv-xr-thumbs { flex: 1; min-width: 0; flex-direction: column; overflow-x: hidden; overflow-y: auto; }
      .pmv-xr-flag { left: 8px; top: 8px; }
    }

    @media (prefers-reduced-motion: reduce) {
      #pmv-xray, .pmv-xr-card, .pmv-xr-pill, .pmv-xr-scrim{ transition: none !important; }
    }

    /* Spotlight card: 1200 x 800 on a large player, shrinking with the player */
    #pmv-xray .pmv-xr-card {
      width: min(1200px, calc(100% - 32px));
      height: min(800px, calc(100% - 32px));
    }

    /* Cast and PiP buttons on the player corner are hidden */
    div:has(> button[title="Enable sticky player"]), div:has(> button[aria-label="Cast / AirPlay"]) { display: none !important; }

    /* Favorites: corner glow, cue pill, star on thumbnails, card row, favorites tab */
    #pmv-xray .pmv-fav-corner { position: absolute; top: 0; right: 0; border-top-right-radius: 8px; width: 44%; height: 46%; pointer-events: none; opacity: 0; background: radial-gradient(ellipse 100% 100% at 100% 0%, rgba(0,0,0,.82) 0%, rgba(0,0,0,.45) 42%, rgba(0,0,0,0) 74%); transition: opacity .5s ease; }
    #pmv-xray.fav-on .pmv-fav-corner { opacity: 1; }
    #pmv-xray.fav-on { opacity: 1; visibility: visible; }
    #pmv-xray .pmv-fav-cue { position: absolute; top: 22px; right: 22px; z-index: 10; display: none; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 8px 0 4px; border-radius: 999px; border: 1px solid var(--pmv-line-glass); background: var(--pmv-glass-bar); box-shadow: var(--pmv-shadow-tip); backdrop-filter: var(--pmv-blur-bar); -webkit-backdrop-filter: var(--pmv-blur-bar); color: #fff; font: inherit; text-align: left; cursor: pointer; pointer-events: auto; transition: border-color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    #pmv-xray.fav-on .pmv-fav-cue:not([hidden]) { display: flex; animation: pmvFavSlide 700ms var(--pmv-ease) backwards; }
    #pmv-xray .pmv-fav-cue:hover { border-color: var(--pmv-accent); }
    #pmv-xray .pmv-fav-cue:active { transform: scale(.97); }
    .pmv-fav-ring { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; background: color-mix(in srgb, var(--pmv-pink) 12%, transparent); }
    .pmv-fav-ring::before { content: ''; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--pmv-pink); animation: pmvFavRing 1.7s ease-out infinite; }
    .pmv-fav-ring svg { width: 18px; height: 18px; fill: var(--pmv-pink); stroke: var(--pmv-pink); animation: pmvFavBeat 1.4s ease-in-out infinite; }
    .pmv-fav-cue-text { display: flex; flex-direction: column; gap: 1px; }
    .pmv-fav-x { flex: 0 0 auto; width: 28px; height: 28px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    .pmv-fav-x:hover { color: #fff; border-color: var(--pmv-accent); }
    .pmv-fav-cue-text b { font-size: 13px; font-weight: 600; line-height: 1.25; }
    .pmv-fav-cue-text small { font-size: 11px; font-weight: 600; letter-spacing: .7px; line-height: 1.25; color: var(--pmv-pink); }
    @keyframes pmvFavSlide { from { opacity: 0; transform: translateX(140%); } to { opacity: 1; transform: none; } }
    @keyframes pmvFavBeat { 0%, 100% { transform: scale(1); } 14% { transform: scale(1.26); } 28% { transform: scale(1); } 42% { transform: scale(1.14); } 70% { transform: scale(1); } }
    @keyframes pmvFavRing { 0% { transform: scale(.9); opacity: .75; } 100% { transform: scale(1.85); opacity: 0; } }
    .pmv-fav-heart { position: absolute; top: 12px; right: 12px; z-index: 4; width: 36px; height: 36px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    .pmv-fav-heart:hover { color: #fff; border-color: var(--pmv-accent); }
    .pmv-fav-heart:active { transform: scale(.94); }
    .pmv-fav-heart svg { width: 16px; height: 16px; fill: none; stroke: currentColor; }
    .pmv-fav-heart.on { color: var(--pmv-pink); background: color-mix(in srgb, var(--pmv-pink) 12%, var(--pmv-glass-btn)); border-color: color-mix(in srgb, var(--pmv-pink) 50%, transparent); }
    .pmv-fav-heart.on svg { fill: currentColor; }
    .pmv-fav-toggle { display: inline-flex; align-items: center; gap: 8px; min-height: 38px; padding: 0 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: #fff; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
    .pmv-fav-toggle.on { border-color: var(--pmv-accent); color: var(--pmv-accent); }
    .pmv-fav-toggle svg { fill: currentColor; stroke: currentColor; }
    .pmv-fav-bday { align-self: flex-start; margin-top: 12px; font-size: 11.5px; line-height: 1.5; font-weight: 600; padding: 2px 9px; border-radius: 999px; color: #fff; background: var(--pmv-accent-sel); border: 1px solid var(--pmv-accent-line); }
    #pmv-note-editor { position: fixed; inset: 0; z-index: 2147483647; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,.55); opacity: 0; visibility: hidden; transition: opacity var(--pmv-t-enter) var(--pmv-ease), visibility var(--pmv-t-enter); font-family: var(--pmv-font) !important; }
    #pmv-note-editor.open { opacity: 1; visibility: visible; }
    #pmv-note-editor, #pmv-note-editor * { font-family: var(--pmv-font) !important; box-sizing: border-box; }
    #pmv-note-editor .pmv-ne-card { width: min(460px, calc(100vw - 32px)); padding: 20px; border-radius: 16px; background: var(--pmv-bg-dialog); border: 1px solid var(--pmv-line-glass); box-shadow: 0 24px 64px rgba(0,0,0,.6); color: #fff; display: flex; flex-direction: column; gap: 14px; transform: translateY(16px) scale(.97); transition: transform var(--pmv-t-enter) var(--pmv-ease); }
    #pmv-note-editor.open .pmv-ne-card { transform: none; }
    #pmv-note-editor .pmv-ne-head { display: flex; align-items: center; gap: 12px; }
    #pmv-note-editor .pmv-ne-badge { width: 36px; height: 36px; border-radius: 50%; background: color-mix(in srgb, var(--pmv-pink) 12%, transparent); display: flex; align-items: center; justify-content: center; flex: none; }
    #pmv-note-editor .pmv-ne-badge svg { width: 18px; height: 18px; fill: var(--pmv-pink); }
    #pmv-note-editor .pmv-ne-who { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    #pmv-note-editor .pmv-ne-name { font-size: 18px; letter-spacing: -.02em; font-weight: 700; line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    #pmv-note-editor .pmv-ne-sub { font-size: 12px; color: var(--pmv-text-3); }
    #pmv-note-editor .pmv-ne-x { width: 36px; height: 36px; padding: 0; border-radius: 50%; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-glass-btn); color: var(--pmv-text-2); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: color var(--pmv-t-hover), border-color var(--pmv-t-hover), background var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    #pmv-note-editor .pmv-ne-x:hover { color: #fff; border-color: var(--pmv-accent); }
    #pmv-note-editor .pmv-ne-input { width: 100%; box-sizing: border-box; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--pmv-line-glass-strong); background: var(--pmv-bg-input); color: #fff; outline: none; transition: border-color var(--pmv-t-hover); min-height: 118px; resize: none; font-size: 13px; line-height: 1.45; }
    #pmv-note-editor .pmv-ne-input:focus { border-color: var(--pmv-accent); }
    #pmv-note-editor .pmv-ne-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.08); }
    #pmv-note-editor .pmv-ne-count { font-size: 12px; color: var(--pmv-text-3); font-variant-numeric: tabular-nums; }
    #pmv-note-editor .pmv-ne-count.warn { color: var(--pmv-error-text); }
    #pmv-note-editor .pmv-ne-actions { display: flex; gap: 8px; flex: none; }
    #pmv-note-editor .pmv-ne-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 34px; padding: 0 14px; border-radius: 8px; font-size: 13px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: filter var(--pmv-t-hover), border-color var(--pmv-t-hover), color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); background: var(--pmv-bg-2); color: #ccc; border: 1px solid var(--pmv-line-3); }
    #pmv-note-editor .pmv-ne-btn.primary { background: var(--pmv-accent); color: var(--pmv-on-accent); border: 1px solid transparent; }
    #pmv-note-editor .pmv-ne-btn:hover { border-color: var(--pmv-accent); color: #fff; }
    #pmv-note-editor .pmv-ne-btn.primary:hover { filter: brightness(1.1); color: var(--pmv-on-accent); }
    #pmv-note-editor .pmv-ne-btn:active { transform: scale(.97); }
    .pmv-fav-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
    .pmv-fav-card { display: flex; flex-direction: column; gap: 4px; padding: 10px; border-radius: 12px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); min-width: 0; }
    .pmv-fav-photo { width: 100%; aspect-ratio: 3 / 4; border-radius: 8px; overflow: hidden; background: linear-gradient(160deg,#5b4a78,#2a2038); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 26px; color: rgba(255,255,255,.5); }
    .pmv-fav-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .pmv-fav-card b { font-size: 13.5px; }
    .pmv-fav-card small { font-size: 11.5px; opacity: .72; }
    .pmv-fav-card i { font-size: 12px; color: var(--pmv-accent); font-style: normal; }
    .pmv-fav-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 4px; font-size: 12px; }
    .pmv-fav-actions a { color: var(--pmv-accent); }

    /* Metronome: soft rounded edge pulse on the player */
    #pmv-ambient-host.pmv-metro-host,
    .video-player-container.pmv-metro-host,
    .hls-player-wrapper.pmv-metro-host,
    .w-full.bg-black.rounded-lg.overflow-hidden.relative.pmv-metro-host {
      position: relative;
    }
    .pmv-metro-pulse-ring {
      position: absolute;
      inset: 0;
      border-radius: 16px;
      pointer-events: none;
      z-index: 35;
      box-shadow: inset 0 0 0 0 transparent;
      opacity: 0;
      transition: opacity .08s linear, box-shadow .08s linear;
    }
    .pmv-metro-pulse-ring.beat {
      opacity: 1;
      box-shadow: inset 0 0 0 3px color-mix(in srgb, var(--pmv-accent) 70%, transparent),
                  inset 0 0 28px color-mix(in srgb, var(--pmv-accent) 35%, transparent);
    }
    /* Ambient glow also reacts to the beat when enabled */
    #pmv-ambient.pmv-metro-amb-beat {
      filter: brightness(1.35) saturate(1.15) !important;
      transition: filter .08s linear;
    }
    html.pmv-reduce-motion .pmv-metro-pulse-ring { display: none !important; }
    html.pmv-reduce-motion #pmv-ambient.pmv-metro-amb-beat { filter: none !important; }

    /* Tiny floating metronome chip (visible while running) */
    #pmv-metro-chip { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); z-index: 2147483644; display: none; align-items: center; gap: 8px; box-sizing: border-box; height: 36px; padding: 0 4px 0 14px; border-radius: 999px; background: var(--pmv-glass-bar); border: 1px solid var(--pmv-line-glass); backdrop-filter: var(--pmv-blur-bar); -webkit-backdrop-filter: var(--pmv-blur-bar); color: var(--pmv-text-1); font-family: var(--pmv-font) !important; font-size: 12px; font-weight: 600; box-shadow: var(--pmv-shadow-tip); font-variant-numeric: tabular-nums; pointer-events: auto; cursor: grab; user-select: none; touch-action: none; }
    #pmv-metro-chip.show { display: flex; }
    #pmv-metro-chip.dragging { cursor: grabbing; }
    #pmv-metro-chip .pmv-metro-dot {
      width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
      background: var(--pmv-accent);
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--pmv-accent) 50%, transparent);
    }
    #pmv-metro-chip .pmv-metro-dot.beat {
      animation: pmv-metro-dot .18s ease-out;
    }
    @keyframes pmv-metro-dot {
      0% { transform: scale(1); box-shadow: 0 0 0 0 color-mix(in srgb, var(--pmv-accent) 55%, transparent); }
      40% { transform: scale(1.35); box-shadow: 0 0 0 6px transparent; }
      100% { transform: scale(1); box-shadow: 0 0 0 0 transparent; }
    }
    #pmv-metro-chip .pmv-metro-bpm { width: 52px; height: 26px; box-sizing: border-box; background: var(--pmv-bg-input); border: 1px solid var(--pmv-line-glass-strong); border-radius: 999px; color: #fff; font-family: inherit; font-size: 13px; font-weight: 700; text-align: center; padding: 0 4px; outline: none; -moz-appearance: textfield; }
    #pmv-metro-chip .pmv-metro-bpm::-webkit-outer-spin-button,
    #pmv-metro-chip .pmv-metro-bpm::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
    #pmv-metro-chip .pmv-metro-bpm:focus { border-color: var(--pmv-accent); }
    #pmv-metro-chip .pmv-metro-unit { font-size: 11px; color: var(--pmv-text-3); font-weight: 600; margin-right: 2px; }
    #pmv-metro-chip button { height: 26px; padding: 0 12px; background: var(--pmv-veil-2); border: 1px solid var(--pmv-line-glass-strong); color: var(--pmv-text-1); border-radius: 999px; font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer; transition: border-color var(--pmv-t-hover), color var(--pmv-t-hover), transform var(--pmv-t-tap) var(--pmv-ease); }
    #pmv-metro-chip button:active { transform: scale(.97); }
    #pmv-metro-chip button:hover { border-color: var(--pmv-accent); color: #fff; }

    /* Session goal chip */
    #pmv-session-chip { position: fixed; top: 18px; left: 50%; transform: translateX(-50%); z-index: 2147483643; display: none; align-items: center; gap: 10px; box-sizing: border-box; height: 36px; padding: 0 16px; border-radius: 999px; background: var(--pmv-glass-bar); border: 1px solid var(--pmv-line-glass); backdrop-filter: var(--pmv-blur-bar); -webkit-backdrop-filter: var(--pmv-blur-bar); color: var(--pmv-text-1); font-family: var(--pmv-font) !important; font-size: 12px; font-weight: 600; box-shadow: var(--pmv-shadow-tip); font-variant-numeric: tabular-nums; pointer-events: none; }
    #pmv-session-chip.show { display: flex; }
    #pmv-session-chip.show { pointer-events: auto; cursor: pointer; user-select: none; }
    #pmv-session-chip.no-goal .pmv-session-bar { display: none; }
    #pmv-session-chip.paused { opacity: .6; }
    #pmv-session-chip.paused .pmv-session-time::after { content: '  ❚❚'; }
    #pmv-session-chip .pmv-session-bar {
      width: 72px; height: 5px; border-radius: 999px;
      background: var(--pmv-veil-3); overflow: hidden;
    }
    #pmv-session-chip .pmv-session-bar > span {
      display: block; height: 100%; width: 0%;
      background: var(--pmv-accent);
      border-radius: inherit;
      transition: width .4s linear;
    }
    #pmv-session-chip.done { border-color: var(--pmv-accent-line); color: #fff; }


    /* Tap-to-BPM flash on metro chip */
    #pmv-metro-chip.tapping {
      border-color: var(--pmv-accent);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--pmv-accent) 35%, transparent);
    }
  `;

  GM_addStyle(DS.CSS + STATIC_CSS);

