  // ---------------------------------------------------------------------------
  // Video page
  // ---------------------------------------------------------------------------
  // The site's own nodes stay where it put them. Parts this page keeps (player, video lists, comments) are tagged with
  // data-vp and placed by CSS; everything else in the page's grid is hidden. The title, buttons and details are drawn here
  // from the hidden nodes, and a click on them goes to the site's own button.
  const VP_CSS = `
    html:not(.pmv-vp) .pmv-vp-own { display: none !important; }
    html.pmv-vp { --vp-r: var(--ds-r-box); --vp-chrome: calc(var(--pmv-head-h) + 176px); --vp-top: var(--pmv-head-h); }
    html.pmv-vp.pmv-hide-header { --vp-chrome: calc(var(--pmv-header-margin) + 176px); --vp-top: 0px; }
    html.pmv-vp.pmv-theater-mode { --vp-chrome: calc(var(--pmv-head-h) + 32px); }

    /* Layout */
    html.pmv-vp main.main-content { overflow-x: clip; background: var(--ds-bg-0); } /* clip, not hidden: a scroll box would stop the phone player from sticking */
    html.pmv-vp main.main-content > .p-4 { padding: 16px 20px 48px; }
    html.pmv-vp :has(> [data-vp="page"]) { max-width: none; }
    html.pmv-vp { scrollbar-gutter: stable; } /* so hiding what is below the video does not shift it */
    html.pmv-vp main.main-content { padding-left: var(--pmv-page-margin) !important; padding-right: var(--pmv-page-margin) !important; }
    html.pmv-vp [data-vp="page"] {
      /* One width for everything: the widest video that leaves room for its title. --vp-w is the room there is */
      --vp-h: min(var(--vp-w, 100vw) * .5625, max(420px, 100vh - var(--vp-chrome))); --vp-v: calc(var(--vp-h) * 1.77778);
      box-sizing: border-box; width: min(100%, var(--vp-v)) !important; max-width: none !important; margin: 0 auto;
      position: relative; display: grid !important; grid-template: repeat(6, auto) / minmax(0, 1fr) !important; gap: 0 !important; transition: none !important;
      color: var(--ds-text-1); font-size: 13px; line-height: 1.45;
    }
    html.pmv-vp [data-vp="pass"] { display: contents !important; }
    html.pmv-vp [data-vp="pass"] > :not([data-vp]), html.pmv-vp [data-vp="page"] > :not([data-vp], .pmv-vp-own) { display: none !important; }
    html.pmv-vp :where([data-vp="page"] [data-vp]) { margin: 0 !important; }
    html.pmv-vp .ads-container { display: none !important; }

    /* Above the ambient light, which spreads past the player */
    #pmv-vp-info { z-index: 3; }
    html.pmv-vp-alone :is(#pmv-vp-more, [data-vp="page"] [data-vp-list], [data-vp="page"] [data-vp="plmore"], [data-vp="page"] [data-vp="comments"]) { display: none !important; }
    html.pmv-vp :is(#pmv-vp-more, [data-vp-list], [data-vp="plmore"], [data-vp="comments"]) { z-index: 1; }

    /* The row of the player. Its height never changes, so opening the details does not move the page */
    #pmv-vp-stage { grid-area: 1 / 1; position: relative; z-index: 0; height: var(--vp-h); pointer-events: none; }
    /* Ambient light: as wide as the window, from above the header down past the title, where it fades out */
    #pmv-vp-stage > #pmv-ambient {
      top: -140px; bottom: calc(var(--pmv-amb-spread) * -2); left: calc(50% - 50vw); width: 100vw; height: auto; border-radius: 0; --lit: linear-gradient(to bottom, #000 55%, rgba(0, 0, 0, .86) 65%, rgba(0, 0, 0, .55) 76%, rgba(0, 0, 0, .22) 87%, rgba(0, 0, 0, .06) 95%, transparent);
      -webkit-mask-image: var(--lit); mask-image: var(--lit);
    }
    /* Larger than its box, or the blur would draw a dark frame inside the edges */
    #pmv-vp-stage > #pmv-ambient canvas { position: absolute; top: calc(var(--pmv-amb-blur) * -2); left: calc(var(--pmv-amb-blur) * -2); width: calc(100% + var(--pmv-amb-blur) * 4); max-width: none; height: calc(100% + var(--pmv-amb-blur) * 4); }
    html.pmv-vp [data-vp="player"] { grid-area: 1 / 1; z-index: 1; place-self: center; width: min(100%, var(--vp-v)); aspect-ratio: 16 / 9; }
    html.pmv-vp [data-vp="player"], html.pmv-vp [data-vp="player"] .w-full.bg-black { border-radius: var(--vp-r); }
    html.pmv-vp [data-vp-move] [data-vp="player"] { transition: width var(--ds-t-move) var(--ds-ease), translate var(--ds-t-move) var(--ds-ease); }
    html.pmv-vp [data-vp="player"]:not(:has(.hls-player-fullscreen)) :is(video, .pmv-xr-box) { border-radius: var(--vp-r); }
    html.pmv-vp :is(#pmv-xray, #pmv-xray .pmv-xr-scrim) { border-radius: var(--vp-r) !important; }
    html.pmv-vp :is(.pmv-xr-box::after, .controls-bar-wrapper:not(.hls-player-fullscreen *), .controls-bar-wrapper:not(.hls-player-fullscreen *) > .bg-gradient-to-t) { border-radius: 0 0 var(--vp-r) var(--vp-r); }

    /* Player bar */
    html.pmv-vp .controls-bar-wrapper > .px-4 { padding: 0 16px 4px; }
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t { padding: 0 16px 12px; background: none; backdrop-filter: none; -webkit-backdrop-filter: none; }
    html.pmv-vp .controls-bar-wrapper::before { content: ''; position: absolute; z-index: -1; inset: -36px 0 0; border-radius: inherit; background: linear-gradient(transparent, rgba(0, 0, 0, .72)); pointer-events: none; }
    html.pmv-vp .pmv-xr-box:not(.pmv-xr-shade-on)::after { content: none; } /* the same shade, drawn by X-Ray */
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div { gap: 4px; }
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > div:not(:has(button)) { margin-left: 8px; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; }
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > button[title^="Skip "] { display: none; } /* the arrow keys seek */
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > button, html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > div > button, .pmv-vp-ctl {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; min-width: 36px; height: 36px; padding: 0 8px; border: 0; border-radius: var(--ds-r-pill); background: none;
      color: #fff; font-size: 13px; font-weight: 600; cursor: pointer; transition: background var(--ds-t-hover), transform var(--ds-t-tap) var(--ds-ease);
    }
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > button:hover, html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > div > button:hover { background: var(--ds-veil-3) !important; }
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div button:active { transform: scale(.94); }
    html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > * > button svg, html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > button svg { font-size: 18px !important; }
    html.pmv-vp .controls-bar-wrapper .volume-wrapper { width: 92px !important; padding: 0 4px; opacity: 1 !important; pointer-events: auto !important; }
    html.pmv-vp .controls-bar-wrapper input.volume-slider { --line: linear-gradient(90deg, var(--ds-accent) var(--fill, 100%), rgba(255, 255, 255, .28) var(--fill, 100%)); width: 84px; }
    html.pmv-vp .controls-bar-wrapper input.volume-slider::-webkit-slider-runnable-track { background: var(--line); }
    html.pmv-vp .controls-bar-wrapper input.volume-slider::-moz-range-track { background: var(--line); }
    html.pmv-vp .controls-bar-wrapper input.volume-slider::-webkit-slider-thumb { background: #fff; box-shadow: none; transform: none; }
    html.pmv-vp .controls-bar-wrapper input.volume-slider::-moz-range-thumb { background: #fff; box-shadow: none; transform: none; }
    /* Progress: a flat line. The preview takes the place of the site's knobs and time labels */
    html.pmv-vp .controls-bar-wrapper .h-1\\.5, html.pmv-vp .controls-bar-wrapper .cursor-pointer:hover > .h-1 { height: 6px; }
    html.pmv-vp .controls-bar-wrapper .cursor-pointer > .h-1 { background: rgba(255, 255, 255, .28); }
    html.pmv-vp .controls-bar-wrapper .cursor-pointer > .h-1 > :is(.top-1\\/2, .bottom-full) { display: none; }
    .pmv-vp-peek { position: absolute; bottom: 26px; display: grid; place-items: end; width: 176px; margin-left: -88px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: var(--ds-r-lg); background: var(--ds-bg-media); box-shadow: var(--ds-shadow-media); pointer-events: none; opacity: 0; transition: opacity var(--ds-t-hover); }
    .pmv-vp-peek.show { opacity: 1; }
    .pmv-vp-peek img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .pmv-vp-peek span { position: relative; margin: 0 8px 8px 0; }
    .pmv-vp-peek.plain { width: 64px; margin-left: -32px; aspect-ratio: auto; place-items: center; overflow: visible; background: none; box-shadow: none; }
    .pmv-vp-peek.plain img { display: none; }
    .pmv-vp-peek.plain span { margin: 0; }
    .pmv-vp-peek span, html.pmv-vp [data-vp-list] > a > :first-child > .absolute.bg-black\\/80:not(button) { padding: 2px 8px; border-radius: var(--ds-r-pill); background: rgba(16, 16, 19, .8); color: #fff; font-size: 11px; font-weight: 600; line-height: 1.45; font-variant-numeric: tabular-nums; }
    /* Buttons over the top of the video, and shared round buttons */
    html.pmv-vp .hls-player-content > .absolute.top-3 > button, .pmv-vp-ico {
      flex: none; display: inline-grid; place-items: center; box-sizing: border-box; width: 36px; height: 36px; padding: 0; border: 1px solid var(--ds-line-glass-strong); border-radius: 50%; background: var(--ds-glass-btn); color: var(--ds-text-2); cursor: pointer;
      transition: color var(--ds-t-hover), border-color var(--ds-t-hover), background var(--ds-t-hover), opacity var(--ds-t-hover), transform var(--ds-t-tap) var(--ds-ease);
    }
    html.pmv-vp .hls-player-content > .absolute.top-3 > button svg { font-size: 18px !important; }
    html.pmv-vp .hls-player-content > .absolute.top-3 > button:hover { border-color: var(--ds-accent); background: var(--ds-glass-btn) !important; color: #fff; }
    .pmv-vp-ico:hover { border-color: var(--ds-accent); color: #fff; }
    .pmv-vp-ico:active { transform: scale(.94); }
    .pmv-vp-ico:is([aria-pressed="true"], [aria-expanded="true"]) { color: var(--ds-accent); border-color: var(--ds-accent-line); background: color-mix(in srgb, var(--ds-accent) 22%, var(--ds-bg-0)); }
    .pmv-vp-ico.fav[aria-pressed="true"] { color: var(--ds-pink); border-color: var(--ds-pink); background: var(--ds-pink-tint); }
    .pmv-vp-ico.fav[aria-pressed="true"] svg { fill: currentColor; }

    /* Title, creator and actions */
    .pmv-vp-own :focus-visible, .pmv-vp-own:focus-visible { outline: 2px solid var(--ds-accent); outline-offset: 2px; }
    #pmv-vp-info { grid-area: 2 / 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px; padding: 16px 0 28px; }
    #pmv-vp-info h1 { flex: 1 1 100%; margin: 0; color: #fff; font-size: 26px; font-weight: 700; line-height: 1.2; letter-spacing: -.02em; overflow-wrap: anywhere; }
    .pmv-vp-who { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .pmv-vp-avatar { flex: none; display: grid; place-items: center; width: 44px; height: 44px; overflow: hidden; border-radius: 50%; background: var(--ds-bg-3); color: #fff; font-size: 16px; font-weight: 700; }
    .pmv-vp-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .pmv-vp-who strong { display: block; overflow: hidden; color: #fff; font-size: 14px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
    .pmv-vp-who small { color: var(--ds-text-3); font-size: 12px; white-space: nowrap; }
    .pmv-vp-who > div { min-width: 0; }
    .pmv-vp-btn { flex: none; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; height: 36px; padding: 0 18px; border: 1px solid transparent; border-radius: var(--ds-r-pill); background: var(--ds-accent); color: var(--ds-on-accent); font-size: 13px; font-weight: 600; cursor: pointer; transition: filter var(--ds-t-hover), border-color var(--ds-t-hover), transform var(--ds-t-tap) var(--ds-ease); }
    .pmv-vp-btn:hover { filter: brightness(1.1); }
    .pmv-vp-btn:active { transform: scale(.97); }
    .pmv-vp-btn[aria-pressed="true"] { border-color: var(--ds-accent-line); background: var(--ds-accent-sel); color: #fff; }
    .pmv-vp-btn.ghost { height: var(--ds-btn-h); padding: 0 14px; border-color: var(--ds-line-3); border-radius: var(--ds-r-sm); background: var(--ds-bg-2); color: var(--ds-text-1); }
    .pmv-vp-btn.ghost:hover { border-color: var(--ds-accent); color: #fff; filter: none; }
    .pmv-vp-acts { position: relative; display: flex; align-items: center; gap: 8px; }
    .pmv-vp-stats { margin-right: 8px; color: var(--ds-text-3); font-size: 12px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .pmv-vp-rate { display: flex; box-sizing: border-box; height: 36px; border: 1px solid var(--ds-line-glass-strong); border-radius: var(--ds-r-pill); background: var(--ds-glass-btn); }
    .pmv-vp-rate button { display: flex; align-items: center; gap: 8px; padding: 0 13px; border: 0; border-radius: var(--ds-r-pill); background: none; color: var(--ds-text-2); font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; cursor: pointer; transition: color var(--ds-t-hover); }
    .pmv-vp-rate button + button { border-left: 1px solid var(--ds-line-glass); border-radius: 0 var(--ds-r-pill) var(--ds-r-pill) 0; }
    .pmv-vp-rate button:hover { color: #fff; }
    .pmv-vp-rate button[aria-pressed="true"] { color: var(--ds-accent); }
    .pmv-vp-rate button[aria-pressed="true"] svg { fill: currentColor; fill-opacity: .3; }
    #pmv-vp-menu { position: absolute; z-index: 30; right: 0; bottom: calc(100% + 8px); display: grid; gap: 2px; box-sizing: border-box; width: 200px; padding: 8px; border: 1px solid var(--ds-line-glass); border-radius: var(--ds-r-box); background: var(--ds-glass-menu); box-shadow: var(--ds-shadow-panel); animation: pmv-vp-menu var(--ds-t-enter) var(--ds-ease) backwards; }
    @keyframes pmv-vp-menu { from { opacity: 0; translate: 0 8px; } }
    #pmv-vp-menu :is(button, a) { display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 12px; border: 0; border-radius: var(--ds-r-md); background: none; color: var(--ds-text-1); font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; }
    #pmv-vp-menu :is(button, a):hover { background: rgba(255, 255, 255, .07); color: #fff; }
    #pmv-vp-menu svg { color: var(--ds-text-3); }
    .pmv-vp-own [hidden] { display: none !important; }

    /* Details: a card beside the video. The two are centered together, and the video gets smaller only if they do not fit */
    html.pmv-vp [data-vp="page"] { --vp-in: min(var(--vp-v), var(--vp-w, 100vw) - 416px); --vp-side: calc(50% + var(--vp-in) / 2 - 192px); }
    #pmv-vp-card, html.pmv-vp [data-vp="fun"] { grid-area: 1 / 1; z-index: 2; place-self: start; box-sizing: border-box; width: 400px; }
    #pmv-vp-card { display: flex; flex-direction: column; height: var(--vp-h); margin: 0 0 0 var(--vp-side); overflow: hidden; border: 1px solid var(--ds-line-glass); border-radius: var(--ds-r-card); background: var(--ds-glass-card); box-shadow: var(--ds-shadow-card); backdrop-filter: blur(22px) saturate(140%); -webkit-backdrop-filter: blur(22px) saturate(140%); visibility: hidden; opacity: 0; translate: 24px 0; transition: translate var(--ds-t-move) var(--ds-ease), opacity var(--ds-t-enter), visibility 0s linear var(--ds-t-move); }
    html.pmv-vp-open #pmv-vp-card { visibility: visible; opacity: 1; translate: none; transition-delay: 0s; }
    #pmv-vp-card header { flex: none; display: flex; align-items: center; gap: 10px; box-sizing: border-box; height: 60px; padding: 0 14px 0 20px; border-bottom: 1px solid var(--ds-line-glass); }
    #pmv-vp-card header h2 { flex: 1; margin: 0; color: #fff; font-size: 18px; font-weight: 700; letter-spacing: -.02em; }
    .pmv-vp-body { flex: 1; display: flex; flex-direction: column; gap: 16px; min-height: 0; padding: 16px 20px 20px; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--ds-line-3) transparent; }
    .pmv-vp-body section { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
    .pmv-vp-body h3 { display: flex; align-items: center; justify-content: space-between; width: 100%; margin: 0; color: var(--ds-text-4); font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }
    .pmv-vp-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .pmv-vp-tag { display: inline-flex; align-items: center; box-sizing: border-box; height: 26px; padding: 0 11px; border: 1px solid var(--ds-line-3); border-radius: var(--ds-r-pill); background: var(--ds-bg-3); color: var(--ds-text-1); font-size: 11.5px; font-weight: 600; transition: color var(--ds-t-hover), border-color var(--ds-t-hover); }
    .pmv-vp-tag.model { border-color: color-mix(in srgb, var(--ds-cat-2) 40%, transparent); background: color-mix(in srgb, var(--ds-cat-2) 18%, var(--ds-bg-3)); color: var(--ds-cat-2); }
    a.pmv-vp-tag:hover { border-color: var(--ds-accent); color: #fff; }
    a.pmv-vp-tag.model:hover { border-color: var(--ds-cat-2); }
    .pmv-vp-link { padding: 4px 0; border: 0; background: none; color: var(--ds-accent); font-size: 12px; font-weight: 600; letter-spacing: 0; text-transform: none; cursor: pointer; }
    .pmv-vp-link:hover { color: #fff; }
    .pmv-vp-desc { margin: 0; color: var(--ds-text-2); font-size: 13px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }
    .pmv-vp-desc.short { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .pmv-vp-facts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; box-sizing: border-box; width: 100%; margin: 0; padding: 12px 14px; border: 1px solid var(--ds-line-glass); border-radius: var(--ds-r-panel); background: var(--ds-veil-1); }
    .pmv-vp-facts dt { color: var(--ds-text-3); font-size: 11px; }
    .pmv-vp-facts dd { margin: 2px 0 0; color: #fff; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .pmv-vp-line { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; }
    /* The site's own block for FunScripts and toys, shown in the card */
    html.pmv-vp [data-vp="fun"] { display: none; z-index: 3; height: calc(var(--vp-h) - 62px); margin: 61px 0 0 var(--vp-side) !important; padding: 16px 20px 20px; overflow-y: auto; border-radius: 0 0 var(--ds-r-card) var(--ds-r-card); background: none; scrollbar-width: thin; }
    html.pmv-vp-open.pmv-vp-fun [data-vp="fun"] { display: block; }
    html.pmv-vp-fun .pmv-vp-body { visibility: hidden; }

    /* More videos: equal tiles, 16:9 because that is what they are */
    #pmv-vp-more { grid-area: 3 / 1; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 14px; }
    #pmv-vp-more h2 { margin: 0; color: #fff; font-size: 20px; font-weight: 700; letter-spacing: -.02em; }
    html.pmv-vp [data-vp-list] { grid-area: 4 / 1; display: none; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)) !important; gap: 20px 10px; max-height: none; overflow: visible; }
    html.pmv-vp.pmv-grid-override [data-vp-list] { grid-template-columns: repeat(var(--pmv-grid-cols), minmax(0, 1fr)) !important; }
    html.pmv-vp [data-vp-tab="foryou"] [data-vp-list="foryou"], html.pmv-vp [data-vp-tab="creator"] [data-vp-list="creator"], html.pmv-vp [data-vp-tab="playlists"] [data-vp-list="playlists"] { display: grid !important; }
    html.pmv-vp [data-vp-list] > * { margin: 0; }
    html.pmv-vp [data-vp-list] > a { position: relative; display: block; min-width: 0; padding: 0; overflow: visible; border: 0; border-radius: var(--ds-r-lg); background: none; box-shadow: none; }
    html.pmv-vp [data-vp-list] > a.ad-link { display: none; }
    html.pmv-vp [data-vp-list] > a > :first-child { position: relative; width: 100%; height: auto; aspect-ratio: 16 / 9; overflow: hidden; border-radius: var(--ds-r-lg); background: var(--ds-bg-media); }
    html.pmv-vp [data-vp-list] > a:hover > :first-child { outline: 2px solid var(--ds-accent); outline-offset: 2px; }
    html.pmv-vp [data-vp-list] > a > :first-child img { object-fit: cover; transform: none; }
    html.pmv-vp [data-vp-list] > a > :first-child > .absolute.inset-0:not(video) { display: none; } /* play button over the picture */
    html.pmv-vp [data-vp-list] > a > :first-child > .absolute.bg-black\\/80:not(button) { right: 8px; bottom: 8px; top: auto; left: auto; }
    html.pmv-vp [data-vp-list] > a > :first-child > .absolute.top-1, html.pmv-vp [data-vp-list="foryou"] > a > :first-child > .absolute.top-1\\.5, html.pmv-vp [data-vp-list="creator"] > a > :first-child > .absolute.top-1\\.5 { left: 8px; right: auto; top: 8px; bottom: auto; }
    html.pmv-vp [data-vp-list] > a > :nth-child(2) { display: flex; flex-wrap: wrap; align-items: center; gap: 0 8px; padding: 10px 0 0; color: var(--ds-text-3); font-size: 12px; }
    html.pmv-vp [data-vp-list] > a > :nth-child(2) > * { width: auto; margin: 0; color: inherit; font-size: 12px; }
    html.pmv-vp [data-vp-list] > a > :nth-child(2) > h4 { flex: 1 1 100%; display: block; overflow: hidden; color: #fff; font-size: 14px; font-weight: 600; line-height: 1.45; text-overflow: ellipsis; white-space: nowrap; }
    html.pmv-vp [data-vp-list="foryou"] > a > :nth-child(2) > h4 + div::after { content: '\\2022'; margin-left: 8px; }
    html.pmv-vp [data-vp-list] [aria-label="Rating badge"], html.pmv-vp [data-vp-list] .flex:has(> [aria-label="Rating badge"]:only-child) { display: none; }
    html.pmv-vp [data-vp-list] > a > .pmv-vp-ico { position: absolute; z-index: 30; top: 8px; right: 8px; opacity: 0; }
    html.pmv-vp [data-vp-list] > a:hover > .pmv-vp-ico, html.pmv-vp [data-vp-list] > a > .pmv-vp-ico:is(:focus-visible, [aria-pressed="true"]) { opacity: 1; }
    html.pmv-vp [data-vp="plmore"] { grid-area: 5 / 1; margin-top: 16px !important; }
    html.pmv-vp [data-vp="page"]:not([data-vp-tab="playlists"]) [data-vp="plmore"] { display: none; }
    html.pmv-vp [data-vp="comments"] { grid-area: 6 / 1; box-sizing: border-box; width: 100%; max-width: 900px; margin-top: 40px !important; padding: 20px; border: 1px solid var(--ds-line-glass); border-radius: var(--ds-r-box); background: var(--ds-bg-1); }

    @media (min-width: 901px) {
      html.pmv-vp-open [data-vp="player"] { width: var(--vp-in); translate: -208px 0; }
    }
    /* Phone: the player stays under the header, and the details are a sheet below it */
    @media (max-width: 900px) {
      html.pmv-vp { --vp-r: 0px; }
      html.pmv-vp main.main-content > .p-4 { padding: 0 0 32px; }
      html.pmv-vp [data-vp="page"] { --vp-h: calc(var(--vp-w, 100vw) * .5625); }
      html.pmv-vp [data-vp="player"] { position: sticky !important; top: var(--vp-top); z-index: 20; grid-row: 1 / -1; align-self: start; }
      html.pmv-vp .controls-bar-wrapper > .px-4 { padding: 0 8px; }
      html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t { padding: 0 8px 4px; }
      html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > button, html.pmv-vp .controls-bar-wrapper > .bg-gradient-to-t > div > div > button { min-width: 44px; height: 44px; }
      html.pmv-vp .controls-bar-wrapper .volume-wrapper { display: none; }
      .pmv-vp-ctl.wide { display: none !important; }
      #pmv-vp-info { gap: 14px; padding: 14px 12px 24px; }
      #pmv-vp-info h1 { font-size: 20px; }
      .pmv-vp-who, .pmv-vp-acts { width: 100%; }
      .pmv-vp-who > .pmv-vp-btn { margin-left: auto; }
      .pmv-vp-btn, .pmv-vp-btn.ghost, .pmv-vp-rate { height: 44px; }
      .pmv-vp-acts { flex-wrap: wrap; justify-content: space-between; gap: 12px 4px; }
      .pmv-vp-stats { flex: 1 1 100%; margin: 0; }
      .pmv-vp-rate button { justify-content: center; min-width: 44px; padding: 0 10px; }
      .pmv-vp-ico, html.pmv-vp .hls-player-content > .absolute.top-3 > button { width: 44px; height: 44px; }
      #pmv-vp-menu { top: calc(100% + 8px); bottom: auto; } /* upward it would go under the player */
      #pmv-vp-menu :is(button, a) { height: 44px; }
      #pmv-vp-more { flex-direction: column; align-items: stretch; margin: 0 12px 14px; }
      #pmv-vp-more .ds-seg button { height: 40px; }
      html.pmv-vp [data-vp-list] { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)) !important; gap: 16px 6px; margin: 0 12px !important; }
      html.pmv-vp [data-vp-list] > a > .pmv-vp-ico { display: none; }
      html.pmv-vp [data-vp-list] > a > :nth-child(2) > h4 { font-size: 13px; }
      html.pmv-vp [data-vp-list="foryou"] > a > :nth-child(2) > h4 + div { flex: 1 1 100%; }
      html.pmv-vp [data-vp-list="foryou"] > a > :nth-child(2) > h4 + div::after { content: none; }
      html.pmv-vp [data-vp="comments"] { margin: 32px 12px 0 !important; width: auto; padding: 16px; }
      #pmv-vp-card, html.pmv-vp [data-vp="fun"] { position: fixed; z-index: 40; left: 0; right: 0; bottom: 0; width: 100%; height: calc(100dvh - var(--vp-top) - 56.25vw); min-height: 50%; margin: 0 !important; }
      #pmv-vp-card { border-radius: var(--ds-r-sheet) var(--ds-r-sheet) 0 0; background: var(--ds-glass-menu); translate: 0 100%; }
      html.pmv-vp [data-vp="fun"] { z-index: 41; height: calc(100dvh - var(--vp-top) - 56.25vw - 61px); min-height: calc(50% - 61px); border-radius: 0; }
      .pmv-vp-tag { height: 36px; padding: 0 14px; font-size: 13px; }
      .pmv-vp-link { min-height: 44px; margin: -12px 0; }
    }
    html.pmv-reduce-motion [data-vp-move] [data-vp="player"], html.pmv-reduce-motion .pmv-vp-own { transition: none !important; }
    @media (prefers-reduced-motion: reduce) { html.pmv-vp [data-vp-move] [data-vp="player"], .pmv-vp-own { transition: none !important; } }
  `;
  GM_addStyle(VP_CSS);

  const VP_ICONS = {
    up: '<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>',
    down: '<path d="M17 14V2M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z"/>',
    list: '<path d="M11 12H3M16 6H3M16 18H3M18 9v6M21 12h-6"/>',
    repost: '<path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    pip: '<path d="M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h4M14 13h6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z"/>',
    shuffle: '<path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h2a4 4 0 0 0 3.3-1.7l5.4-8.6A4 4 0 0 1 16 6h6M2 6h2a4 4 0 0 1 3.6 2.2M22 18h-6a4 4 0 0 1-3.3-1.8"/>',
  };
  const VP_LISTS = [['foryou', 'For you'], ['creator', 'Same creator'], ['playlists', 'Playlists']];
  const VP_SPEEDS = [1, 1.25, 1.5, 2, 0.5];
  const VP = { grid: null, col: null, tab: 'foryou', open: false, fun: false, long: false, ui: null, moveTimer: 0 };

  const vpActive = () => document.documentElement.classList.contains('pmv-vp');
  const vpDate = (text) => text.replace(/^(\d{4})-(\d\d)-(\d\d)$/, (_, y, m, d) => new Date(y, m - 1, d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }));
  const vpText = (node) => (node ? node.textContent.trim() : '');
  /** Writes an attribute only when it changes. null removes it. */
  function vpPut(node, name, value) {
    if (value === null) node.removeAttribute(name);
    else if (node.getAttribute(name) !== String(value)) node.setAttribute(name, value);
  }
  function vpSetText(node, text) { if (node.textContent !== text) node.textContent = text; }

  function vpButton(cls, icon, label, run) {
    const b = palEl('button', cls);
    b.type = 'button';
    if (icon) b.append(palIcon(icon, 18));
    b.setAttribute('aria-label', label);
    b.setAttribute('data-tip', label);
    b.addEventListener('click', run);
    return b;
  }

  /** A copy of one of the site's links. A plain click goes to the original, which changes page without a reload. */
  function vpLink(native, cls, text) {
    const a = palEl('a', cls, text);
    a.href = native.getAttribute('href');
    a.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || !native.isConnected) return;
      e.preventDefault();
      native.click();
    });
    return a;
  }

  // ---- Reading the site's page ----

  /** The parts of the page this layout needs, or null when it does not apply here. */
  function vpFind() {
    if (!settings.videoPage || goonActive() || !/^\/(video|random)(\/|$)/.test(location.pathname)) return null;
    const player = document.querySelector('.space-y-4.min-w-0 .video-player-container');
    const col = player && player.closest('.space-y-4.min-w-0');
    if (!col || !col.querySelector('h1') || player.closest('.playlist-page')) return null;
    return { player, col, grid: col.parentElement };
  }

  const vpBar = () => VP.col.querySelector('button[title="Report Video"]')?.parentElement || null;
  const vpNative = (index) => [...(vpBar()?.querySelectorAll(':scope > button') || [])].find((b) => GOON_BTN_MATCH[index](b.title));
  const vpUndoes = (native) => /^(un|remove)/i.test(native.title);
  const vpCount = (native) => (native && native.title.match(/\(([^)]*)\)/)?.[1]) || '';
  const vpNumber = (text) => parseFloat(text.replace(/,/g, '')) * ({ K: 1e3, M: 1e6 }[text.slice(-1).toUpperCase()] || 1) || 0;

  /** Tags what stays on the page. Runs again after every change, because the site replaces nodes as it likes. */
  function vpTag({ player, col, grid }) {
    const keep = new Map([[grid, 'page']]), lists = new Map();
    const add = (node, tag, list) => {
      if (!node || keep.has(node)) return;
      keep.set(node, tag);
      if (list) lists.set(node, list);
      for (let up = node.parentElement; up && up !== grid; up = up.parentElement) if (!keep.has(up)) keep.set(up, 'pass');
    };
    let box = player;
    while (box.parentElement !== col) box = box.parentElement;
    add(box, 'player');
    const card = (root, href) => root && [...root.querySelectorAll(`a[href^="${href}"]:not(.ad-link)`)].find((a) => a.querySelector('h4'));
    const side = col.nextElementSibling;
    if (!settings.theaterMode) add(card(side && !side.classList.contains('pmv-vp-own') ? side : null, '/video/')?.parentElement, 'list', 'foryou');
    for (const h3 of col.querySelectorAll('h3')) {
      const text = vpText(h3), block = h3.parentElement.parentElement;
      if (/^Comments/.test(text)) add(h3.closest('.p-4'), 'comments');
      else if (/^Interactive Features/.test(text)) add(h3.closest('.p-4'), 'fun');
      else if (/^More from/.test(text)) add(card(block, '/video/')?.parentElement, 'list', 'creator');
      else if (/^Playlists with/.test(text)) {
        add(card(block, '/playlists/')?.parentElement, 'list', 'playlists');
        add(block.querySelector(':scope > .text-center'), 'plmore');
      }
    }
    for (const old of document.querySelectorAll('[data-vp]')) if (!keep.has(old)) { old.removeAttribute('data-vp'); old.removeAttribute('data-vp-list'); }
    for (const [node, tag] of keep) { vpPut(node, 'data-vp', tag); vpPut(node, 'data-vp-list', lists.get(node) || null); }
    return [...lists.values()];
  }

  // ---- Own parts ----

  function vpBuild() {
    const own = (tag, id) => { const n = palEl(tag, 'pmv-vp-own ds-root'); n.id = id; return n; };
    const act = (index, icon, label, cls = '') => vpButton(('pmv-vp-ico ' + cls).trim(), icon, label, () => vpAct(index));
    const ui = { stage: own('div', 'pmv-vp-stage'), info: own('section', 'pmv-vp-info'), card: own('aside', 'pmv-vp-card'), more: own('div', 'pmv-vp-more') };

    ui.title = palEl('h1');
    ui.who = palEl('div', 'pmv-vp-who');
    ui.stats = palEl('span', 'pmv-vp-stats');
    ui.like = vpButton('', VP_ICONS.up, 'Like', () => vpAct(0));
    ui.likes = palEl('span');
    ui.like.append(ui.likes);
    ui.dislike = vpButton('', VP_ICONS.down, 'Dislike', () => vpAct(1));
    ui.rate = palEl('div', 'pmv-vp-rate');
    ui.rate.append(ui.like, ui.dislike);
    ui.fav = act(2, 'heart', 'Favorite', 'fav');
    ui.later = act(3, 'clock', 'Watch later');
    ui.list = act(4, VP_ICONS.list, 'Add to playlist');
    ui.random = vpButton('pmv-vp-ico', VP_ICONS.shuffle, 'Next random video', () => vpRandom()?.click());
    ui.dots = vpButton('pmv-vp-ico', 'more', 'More', () => vpMenu(!ui.menu));
    ui.details = vpButton('pmv-vp-ico', TOAST_ICONS.info, 'Details', () => vpToggle());
    ui.acts = palEl('div', 'pmv-vp-acts');
    ui.acts.append(ui.stats, ui.random, ui.rate, ui.fav, ui.later, ui.list, ui.dots, ui.details);
    ui.info.append(ui.title, ui.who, ui.acts);

    ui.card.setAttribute('aria-label', 'Details');
    const head = palEl('header');
    ui.funBack = vpButton('pmv-vp-ico', 'back', 'Back', () => vpFun(false));
    ui.cardTitle = palEl('h2', '', 'Details');
    head.append(ui.funBack, ui.cardTitle, vpButton('pmv-vp-ico', 'x', 'Close', () => vpToggle(false)));
    ui.body = palEl('div', 'pmv-vp-body');
    ui.card.append(head, ui.body);

    ui.tabs = palEl('div');
    ui.more.append(palEl('h2', '', 'Up next'), ui.tabs);

    ui.speed = vpButton('pmv-vp-ctl pmv-vp-own', null, 'Speed', () => {
      const v = VP.col.querySelector('video');
      if (v) v.playbackRate = VP_SPEEDS[(VP_SPEEDS.indexOf(v.playbackRate) + 1) % VP_SPEEDS.length];
    });
    ui.pip = vpButton('pmv-vp-ctl pmv-vp-own wide', VP_ICONS.pip, 'Picture in picture', () => togglePiP());
    ui.peek = palEl('div', 'pmv-vp-peek pmv-vp-own');
    ui.peekImg = palEl('img');
    ui.peekImg.alt = '';
    ui.peekTime = palEl('span');
    ui.peek.append(ui.peekImg, ui.peekTime);
    ui.size = new ResizeObserver(([entry]) => VP.grid.style.setProperty('--vp-w', entry.contentRect.width + 'px'));
    return ui;
  }

  /** Moves the ambient light from the player's box to the page, so it stays when the player moves, and starts it with the poster. */
  function vpLight(video) {
    const ui = VP.ui, light = document.getElementById('pmv-ambient');
    if (light && light.parentElement !== ui.stage) ui.stage.replaceChildren(light);
    if (!light || !video?.poster || ui.poster === video.poster) return;
    ui.poster = video.poster;
    const img = new Image();
    img.onload = () => { if (ui.poster === img.src && video.readyState < 2 && ambientCtx) ambientCtx.drawImage(img, 0, 0, ambientCanvas.width, ambientCanvas.height); };
    img.src = video.poster;
  }

  const vpRandom = () => VP.col.querySelector('button[title="Load another random video"]');

  function vpAct(index) {
    const native = vpNative(index);
    if (!native) return;
    if (index < 4) clickGoonButton(index, native.parentElement); // with its message and sound
    else native.click(); // opens a window of the site
  }

  function vpMenu(open) {
    const ui = VP.ui;
    if (!ui || !open === !ui.menu) return;
    vpPut(ui.dots, 'aria-expanded', open);
    if (!open) { ui.menu.remove(); ui.menu = null; return; }
    const menu = ui.menu = palEl('div');
    menu.id = 'pmv-vp-menu';
    const row = (icon, label, run) => {
      const b = palEl('button');
      b.type = 'button';
      b.append(palIcon(icon, 16), label);
      b.addEventListener('click', () => { vpMenu(false); run(); });
      menu.append(b);
    };
    const repost = vpNative(5);
    if (repost) row(VP_ICONS.repost, vpUndoes(repost) ? 'Remove repost' : 'Repost', () => clickGoonButton(5, repost.parentElement));
    if (vpNative(6)) row(TOAST_ICONS.download, 'Download', () => vpAct(6));
    row(VP_ICONS.flag, 'Report', () => vpAct(7));
    // Analytics, edit and history on your own videos; "Autoplay next" on the random page
    const top = VP.col.firstElementChild;
    for (const a of top.querySelectorAll('a[title]')) row('ext', a.title, () => a.click());
    const auto = top.querySelector('input[type="checkbox"]');
    if (auto) row(auto.checked ? 'check' : 'play', auto.checked ? 'Autoplay next: on' : 'Autoplay next: off', () => auto.click());
    ui.acts.append(menu);
  }

  function vpToggle(open = !VP.open) {
    VP.open = open;
    vpMenu(false);
    if (!open) vpFun(false);
    // Only this moves with an animation, not a resize of the window
    VP.grid.setAttribute('data-vp-move', '');
    clearTimeout(VP.moveTimer);
    VP.moveTimer = setTimeout(() => VP.grid && VP.grid.removeAttribute('data-vp-move'), 600);
    void VP.grid.offsetWidth;
    document.documentElement.classList.toggle('pmv-vp-open', open);
    vpPut(VP.ui.details, 'aria-pressed', open);
  }

  function vpFun(on) {
    VP.fun = on;
    document.documentElement.classList.toggle('pmv-vp-fun', on);
    VP.ui.funBack.hidden = !on;
    vpSetText(VP.ui.cardTitle, on ? 'Interactive' : 'Details');
  }

  /** Escape closes the top layer only. Returns whether there was one. */
  function vpEscape() {
    if (!vpActive()) return false;
    if (VP.ui.menu) vpMenu(false);
    else if (VP.fun) vpFun(false);
    else if (VP.open) vpToggle(false);
    else return false;
    return true;
  }

  function vpSyncInfo() {
    const ui = VP.ui, col = VP.col;
    vpSetText(ui.title, vpText(col.querySelector('h1')));
    vpLight(col.querySelector('video'));

    const bar = vpBar(), rows = bar ? [...bar.parentElement.querySelectorAll('.whitespace-nowrap > span')].map(vpText) : [];
    const like = vpNative(0), dislike = vpNative(1);
    const up = vpNumber(vpCount(like)), down = vpNumber(vpCount(dislike));
    vpSetText(ui.stats, [...rows.slice(0, 2).map(vpDate), up + down ? Math.round((up / (up + down)) * 100) + '% liked' : ''].filter(Boolean).join(' \u00b7 '));
    ui.rate.hidden = !like;
    vpSetText(ui.likes, vpCount(like));
    for (const [node, index] of [[ui.like, 0], [ui.dislike, 1], [ui.fav, 2], [ui.later, 3], [ui.list, 4]]) {
      const native = vpNative(index);
      node.hidden = !native;
      if (native && index < 4) vpPut(node, 'aria-pressed', vpUndoes(native));
    }
    ui.random.hidden = !vpRandom();
    vpPut(ui.details, 'aria-pressed', VP.open);

    // Creator
    const block = bar && [...col.querySelectorAll('h3')].find((h) => h.closest('.pb-4.border-b'))?.closest('.pb-4');
    const link = block?.querySelector('a[href^="/users/"]'), sub = block?.querySelector('button, a[href^="/login"]');
    const name = vpText([...(block?.querySelector('h3')?.childNodes || [])].find((n) => n.nodeType === 3 && n.data.trim())) || vpText(block?.querySelector('h3'));
    const picture = link?.querySelector('img')?.getAttribute('src') || '';
    const subscribers = [...(block?.querySelectorAll('span') || [])].map(vpText).find((t) => /\bsubscribers?$/.test(t)) || '';
    const stamp = [name, link?.getAttribute('href'), picture, subscribers, !!sub].join('|');
    if (ui.whoStamp !== stamp || ui.whoLink !== link) {
      ui.whoStamp = stamp;
      ui.whoLink = link;
      ui.sub = null;
      ui.who.replaceChildren();
      const face = link ? vpLink(link, 'pmv-vp-avatar') : palEl('span', 'pmv-vp-avatar');
      if (picture) { const img = palEl('img'); img.alt = ''; img.src = picture; face.append(img); } else face.append(name.charAt(0).toUpperCase());
      face.setAttribute('aria-label', name);
      const text = palEl('div'), strong = palEl('strong');
      strong.append(link ? vpLink(link, '', name) : name);
      text.append(strong, palEl('small', '', subscribers));
      ui.who.append(face, text);
      if (sub) {
        ui.sub = palEl('button', 'pmv-vp-btn');
        ui.sub.type = 'button';
        ui.sub.addEventListener('click', () => vpSubscribe(name));
        ui.who.append(ui.sub);
      }
    }
    if (ui.sub) {
      const on = vpText(sub) === 'Subscribed';
      vpSetText(ui.sub, on ? 'Subscribed' : 'Subscribe');
      vpPut(ui.sub, 'aria-pressed', on);
    }
  }

  function vpSubscribe(name) {
    const sub = [...VP.col.querySelectorAll('.pb-4.border-b :is(button, a[href^="/login"])')].find((b) => /^Subscribed?$/.test(vpText(b)));
    if (!sub) return;
    const on = vpText(sub) === 'Subscribed', page = location.pathname;
    sub.click();
    if (sub.matches('a')) return; // signed out: the site asks to sign in
    showToast(on ? 'Unsubscribed from ' + name : 'Subscribed to ' + name, 'user', on ? { undo: () => { if (location.pathname === page) vpSubscribe(name); } } : {});
  }

  function vpSyncCard() {
    const ui = VP.ui, col = VP.col;
    const heading = (text) => [...col.querySelectorAll('h3')].find((h) => vpText(h).startsWith(text));
    const vote = col.querySelector('button[title="Suggest and vote on tags"]'), box = vote?.closest('.rounded-xl');
    const links = (sel, strip) => [...(box?.querySelectorAll(sel) || [])].map((a) => [a, vpText(a).replace(strip || '', '')]);
    const models = links('a[href^="/model/"]'), tags = links('a[href^="/search?tags="]', /^#/), music = links('a[href*="musicArtist="], a[href*="musicSong="]');
    const flagRow = [...(box?.querySelectorAll('span') || [])].find((s) => vpText(s) === 'Content flags')?.parentElement;
    const flags = [...(flagRow?.children || [])].slice(1).map(vpText).filter(Boolean);
    const creators = [...col.querySelectorAll('.pb-4.border-b a[href^="/search?creator="]')].map((a) => [a, vpText(a)]);
    const words = heading('Description')?.nextElementSibling;
    const facts = [...(heading('Video Details')?.nextElementSibling?.children || [])].map((row) => [...row.children].map(vpText))
      .filter(([label, value]) => value && !/^Phash/.test(label)).map(([label, value]) => [label.replace(':', '').replace('File Size', 'Size'), vpDate(value).replace(/^video\/(.+)/, (_, kind) => kind.toUpperCase())]);
    const fun = col.querySelector('[data-vp="fun"]'), scripts = fun && Number(vpText(fun.querySelector('h3')).match(/\((\d+)\)/)?.[1] || 0);

    const stamp = [location.pathname, vpText(words), scripts, facts, flags, ...[models, tags, music, creators].map((l) => l.map(([a, text]) => a.getAttribute('href') + text).join())].join('|');
    if (ui.cardStamp === stamp && (ui.cardLinks || []).every((a) => a.isConnected)) return;
    if (ui.cardPage !== location.pathname) { ui.cardPage = location.pathname; VP.long = false; ui.body.scrollTop = 0; }
    ui.cardStamp = stamp;
    ui.cardLinks = [...models, ...tags, ...music, ...creators].map(([a]) => a);

    const link = (text, run) => { const b = palEl('button', 'pmv-vp-link', text); b.type = 'button'; b.addEventListener('click', () => run(b)); return b; };
    const section = (title, ...content) => {
      const s = palEl('section'), h = palEl('h3', '', title);
      if (title === 'Tags' && vote) h.append(link('Vote', () => col.querySelector('button[title="Suggest and vote on tags"]')?.click()));
      s.append(h, ...content);
      return s;
    };
    const chips = (list, cls = '') => { const d = palEl('div', 'pmv-vp-tags'); d.append(...list.map((x) => (Array.isArray(x) ? vpLink(x[0], 'pmv-vp-tag' + cls, x[1]) : palEl('span', 'pmv-vp-tag', x)))); return d; };
    const parts = [];
    if (creators.length) parts.push(section('Original creator', chips(creators)));
    if (models.length) parts.push(section('Models', chips(models, ' model')));
    if (box) parts.push(section('Tags', tags.length ? chips(tags) : palEl('span', '', 'None yet.')));
    if (music.length) parts.push(section('Music', chips(music)));
    if (flags.length) parts.push(section('Content flags', chips(flags)));
    let more = null, text = null;
    if (words) {
      text = palEl('p', 'pmv-vp-desc' + (VP.long ? '' : ' short'));
      text.append(...[...words.childNodes].map((n) => n.cloneNode(true)));
      more = link(VP.long ? 'Less' : 'More', (b) => { VP.long = !VP.long; text.classList.toggle('short', !VP.long); b.textContent = VP.long ? 'Less' : 'More'; });
      parts.push(section('Description', text, more));
    }
    if (facts.length) {
      const dl = palEl('dl', 'pmv-vp-facts');
      for (const [label, value] of facts) { const d = palEl('div'); d.append(palEl('dt', '', label), palEl('dd', '', value)); dl.append(d); }
      parts.push(section('File', dl));
    }
    if (fun) {
      const line = palEl('div', 'pmv-vp-line'), open = palEl('button', 'pmv-vp-btn ghost', 'Open');
      open.type = 'button';
      open.addEventListener('click', () => vpFun(true));
      line.append(palEl('span', '', scripts ? scripts + (scripts === 1 ? ' script' : ' scripts') : 'None yet.'), open);
      parts.push(section('FunScripts', line));
    } else if (VP.fun) vpFun(false);
    ui.body.replaceChildren(...parts);
    if (more && !VP.long) more.hidden = text.scrollHeight <= text.clientHeight + 1;
  }

  function vpSyncLists(found) {
    const ui = VP.ui, options = VP_LISTS.filter(([id]) => found.includes(id));
    // Inside a playlist the site puts its videos where the recommendations go
    const queue = [...(VP.col.nextElementSibling?.querySelectorAll('h3') || [])].some((h) => vpText(h) === 'Playlist');
    if (queue) options.forEach((o, i) => { if (o[0] === 'foryou') options[i] = ['foryou', 'This playlist']; });
    const tab = options.some(([id]) => id === VP.tab) ? VP.tab : options[0]?.[0] || '';
    vpPut(VP.grid, 'data-vp-tab', tab);
    ui.more.style.display = options.length ? '' : 'none';
    const stamp = tab + options.join();
    if (ui.tabStamp !== stamp) {
      ui.tabStamp = stamp;
      const seg = palSegment('vpTab', 'Which videos', options, tab, (id) => { VP.tab = id; syncVideoPage(); });
      ui.tabs.replaceWith(seg);
      ui.tabs = seg;
    }
    // Watch later on each video, when signed in
    if (!vpNative(3)) return;
    for (const a of VP.grid.querySelectorAll(':is([data-vp-list="foryou"], [data-vp-list="creator"]) > a[href^="/video/"]')) {
      const id = a.getAttribute('href').split(/[?#]/)[0].split('_').pop();
      let b = a.querySelector(':scope > .pmv-vp-ico');
      if (!b) {
        b = vpButton('pmv-vp-ico pmv-vp-own', 'clock', 'Watch later', (e) => {
          e.preventDefault();
          e.stopPropagation();
          Promise.resolve(toggleWatchLater(b.dataset.id)).finally(syncVideoPage);
        });
        a.append(b);
      }
      vpPut(b, 'data-id', id);
      vpPut(b, 'aria-pressed', isWatchLater(id));
    }
  }

  // ---- Player ----

  const vpClock = (s) => { const m = Math.floor(s / 60) % 60, h = Math.floor(s / 3600), sec = String(Math.floor(s % 60)).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`; };
  const vpSeconds = (text) => text.split(':').reduce((sum, n) => sum * 60 + Number(n), 0);

  /** Names the buttons of the player bar, on every page with the site's player. */
  function labelPlayer() {
    for (const wrap of document.querySelectorAll('.hls-player-wrapper .controls-bar-wrapper')) {
      const video = wrap.closest('.hls-player-content')?.querySelector('video');
      const play = wrap.querySelector('button[title^="Play/Pause"], button[data-pmv="play"]');
      if (!video || !play) continue;
      if (play.title) { play.dataset.pmv = 'play'; play.removeAttribute('title'); }
      vpPut(play, 'data-state', video.paused ? 'paused' : 'playing');
      const mute = wrap.querySelector('button[aria-label="Toggle mute"], button[data-pmv="mute"]');
      const names = [[play, video.paused ? 'Play' : 'Pause'], [mute, video.muted || !video.volume ? 'Unmute' : 'Mute'], [play.parentElement.lastElementChild, 'Full screen']];
      if (mute) mute.dataset.pmv = 'mute';
      for (const [b, name] of names) if (b) { vpPut(b, 'data-tip', name); vpPut(b, 'aria-label', name); }
      wrap.querySelector('.volume-slider')?.style.setProperty('--fill', (video.muted ? 0 : Math.round(video.volume * 100)) + '%');
    }
  }
  for (const type of ['play', 'pause', 'volumechange', 'loadedmetadata']) document.addEventListener(type, (e) => { if (e.target instanceof HTMLVideoElement) labelPlayer(); }, true);

  function vpSyncPlayer() {
    const ui = VP.ui, wrap = VP.grid.querySelector('.controls-bar-wrapper'), video = VP.grid.querySelector('.hls-player-content video');
    const full = wrap?.querySelector('button[aria-label="Full screen"]');
    if (!full || !video) return;
    if (ui.pip.nextElementSibling !== full) full.before(ui.speed, ui.pip);
    vpSetText(ui.speed, video.playbackRate + 'x');
    const bar = wrap.querySelector('.cursor-pointer');
    if (bar && ui.peek.parentElement !== bar) bar.append(ui.peek);
  }
  document.addEventListener('ratechange', () => { if (vpActive()) vpSyncPlayer(); }, true);

  /** The picture over the progress bar: the site's timeline picture closest to that second. */
  function vpPeek(e) {
    const ui = VP.ui, bar = ui && ui.peek.parentElement;
    if (!bar || !vpActive()) return;
    const on = e.type !== 'pointerup' && e.target instanceof Element && bar.contains(e.target), video = VP.grid.querySelector('.hls-player-content video');
    ui.peek.classList.toggle('show', on && video?.duration > 0);
    if (!on || !video || !(video.duration > 0)) return;
    const box = bar.firstElementChild.getBoundingClientRect(), at = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width)), time = at * video.duration;
    const near = (img) => Math.abs(vpSeconds(img.alt.replace(/^\D+/, '')) - time);
    const shot = [...VP.col.querySelectorAll('.timeline-thumbnail-item img')].reduce((best, img) => (!best || near(img) < near(best) ? img : best), null);
    ui.peek.classList.toggle('plain', !shot);
    if (shot) vpPut(ui.peekImg, 'src', shot.src);
    const half = shot ? 88 : 32;
    ui.peek.style.left = Math.max(half, Math.min(box.width - half, at * box.width)) + 'px';
    vpSetText(ui.peekTime, vpClock(time));
  }
  for (const type of ['pointermove', 'pointerup']) document.addEventListener(type, vpPeek, { capture: true, passive: true });

  // ---- Sync ----

  /** Runs after every change of the page and of the settings. */
  function syncVideoPage() {
    const root = document.documentElement;
    labelPlayer();
    const found = vpFind();
    root.classList.toggle('pmv-vp', !!found);
    root.classList.toggle('pmv-vp-open', !!found && VP.open);
    root.classList.toggle('pmv-vp-fun', !!found && VP.fun);
    root.classList.toggle('pmv-vp-alone', !!found && settings.hideRightColumn);
    if (!found) {
      vpMenu(false);
      const light = VP.ui?.stage.querySelector('#pmv-ambient'), host = document.getElementById('pmv-ambient-host');
      if (light && host) host.prepend(light);
      return;
    }
    const first = !VP.ui;
    if (first) VP.ui = vpBuild();
    const ui = VP.ui;
    if (VP.grid !== found.grid) { ui.size.disconnect(); ui.size.observe(found.grid.parentElement); }
    VP.grid = found.grid;
    VP.col = found.col;
    if (first) vpFun(false);
    const lists = vpTag(found);
    // While it starts, the site can remove what it did not draw itself
    for (const part of [ui.stage, ui.info, ui.card, ui.more]) if (part.parentElement !== VP.grid) VP.grid.append(part);
    vpSyncInfo();
    vpSyncCard();
    vpSyncLists(lists);
    vpSyncPlayer();
  }

  document.addEventListener('pointerdown', (e) => {
    if (VP.ui?.menu && !(e.target instanceof Element && e.target.closest('#pmv-vp-menu') || VP.ui.dots.contains(e.target))) vpMenu(false);
  }, true);

