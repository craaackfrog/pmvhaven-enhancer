  // ---------------------------------------------------------------------------
  // The site's top bar, its menus and its search field, in the Design System
  // ---------------------------------------------------------------------------
  const HEADER_CSS = `
    :root { --pmv-head-h: 60px; }
    @media (max-width: 1200px) { :root { --pmv-head-h: 54px; } } /* where the site switches to its mobile header */

    /* The bar, and the two parts of the page that make room for it */
    header.header-glass {
      box-sizing: border-box; height: var(--pmv-head-h); background: none !important; border-bottom: 1px solid var(--ds-line-glass) !important;
      backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
      transition: opacity var(--ds-t-enter) var(--ds-ease), transform var(--ds-t-enter) var(--ds-ease) !important;
    }
    /* The glass is a layer of its own: a blur on the bar itself would keep the menus inside it from blurring the page */
    header.header-glass::before { content: ''; position: absolute; inset: 0; z-index: -1; background: rgba(15, 15, 15, .78); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
    header.header-glass > .h-16 { height: 100%; }
    header.header-glass ~ .h-16 { height: var(--pmv-head-h); transition: height var(--ds-t-enter) var(--ds-ease); }
    header.header-glass :focus-visible { outline: 2px solid var(--ds-accent) !important; outline-offset: 2px !important; }
    header.header-glass .focus-ring:focus:not(:focus-visible), header.header-glass input:focus-visible { outline: none !important; }

    header.header-glass .mobile-layout { padding: 0 12px; }
    header.header-glass .mobile-layout > div { gap: 8px; }
    /* This script's own menu button and name replace the site's */
    header.header-glass .desktop-layout > :first-child, header.header-glass .mobile-layout > a, header.header-glass .mobile-layout > div > button:not(.search-trigger) { display: none; }
    #pmv-brand { order: -1; flex: none; display: flex; align-items: center; gap: 12px; padding-left: 20px; }
    header.header-glass .pmv-logo { color: var(--ds-text-0); font-size: 20px; line-height: 1; letter-spacing: -.02em; white-space: nowrap; }
    header.header-glass :is(.pmv-logo, .pmv-logo b) { font-family: var(--pmv-logo-font) !important; font-weight: var(--pmv-logo-weight); }
    header.header-glass .pmv-logo b { color: var(--ds-accent); }
    header.header-glass h1.pmv-no-name { visibility: hidden; }
    #pmv-menu {
      position: absolute; top: calc(100% + 8px); left: 20px; box-sizing: border-box; display: grid; grid-template-columns: 1fr 1fr; gap: 2px; width: 380px; max-width: calc(100vw - 24px); max-height: calc(100vh - 88px); padding: 8px; overflow-y: auto; scrollbar-width: thin;
      border-radius: var(--ds-r-box); background: var(--ds-glass-menu); border: 1px solid var(--ds-line-glass); box-shadow: 0 32px 80px rgba(0, 0, 0, .65); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      animation: pmv-head-menu var(--ds-t-enter) var(--ds-ease) backwards;
    }
    #pmv-menu[hidden] { display: none; }
    header.header-glass #pmv-menu h2 { grid-column: 1 / -1; display: flex; align-items: center; height: 26px; margin: 0; padding: 0 12px; color: var(--ds-text-4); font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }
    #pmv-menu > h2:not(:first-child) { margin-top: 6px !important; }
    #pmv-menu > :is(a, button) {
      display: flex; align-items: center; height: 36px; padding: 0 12px; border: 0; border-radius: var(--ds-r-md); background: none; color: var(--ds-text-1); font-size: 13px; font-weight: 500; text-align: left; white-space: nowrap; cursor: pointer;
      transition: background var(--ds-t-hover), color var(--ds-t-hover);
    }
    #pmv-menu > :is(a, button):hover { background: rgba(255, 255, 255, .07); color: #fff; }
    #pmv-menu > a[aria-current] { background: var(--ds-accent-sel); color: #fff; }
    /* Favorites sits just before the account, and only shows while signed in */
    #pmv-header-favorites { order: 1; }
    header.header-glass .user-menu-container { order: 2; }
    header.header-glass :not(:has(> .user-menu-container)) > #pmv-header-favorites { display: none; }
    header.header-glass .desktop-layout > :last-child { gap: 8px; padding-right: 20px; }
    header.header-glass h1 { color: var(--ds-text-0); font-size: 18px; font-weight: 700; letter-spacing: -.01em; }

    /* Icon buttons: search, upload, settings, moderation, notifications, menu */
    header.header-glass .p-2 {
      position: relative; flex: none; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; width: 36px; height: 36px; padding: 0; border-radius: 50%;
      border: 1px solid var(--ds-line-glass-strong); background: var(--ds-glass-btn) !important; color: var(--ds-text-2);
      transition: color var(--ds-t-hover), border-color var(--ds-t-hover), background var(--ds-t-hover), transform var(--ds-t-tap) var(--ds-ease) !important;
    }
    header.header-glass .p-2 svg { color: inherit !important; font-size: 18px !important; }
    header.header-glass .p-2[aria-expanded="true"] { border-color: var(--ds-accent-line); background: var(--ds-accent-sel) !important; color: var(--ds-accent); }
    header.header-glass .p-2:hover { color: #fff; border-color: var(--ds-accent); }
    header.header-glass .p-2:active { transform: scale(.94); }
    header.header-glass .p-2.text-orange-400 { background: var(--ds-accent-sel) !important; border-color: var(--ds-accent-line); }
    header.header-glass .search-trigger { overflow: visible; }
    header.header-glass .search-trigger::before { display: none; } /* a shimmer */
    header.header-glass .notification-button > .bg-red-500 {
      box-sizing: border-box; top: -5px; right: -5px; width: auto; min-width: 18px; height: 18px; padding: 0 5px; border-radius: var(--ds-r-pill);
      background: var(--ds-accent); color: var(--ds-on-accent); font-size: 11px; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums;
    }

    /* Pills: sign in, sign up, and the site's own ad */
    header.header-glass :is(.ad-link, a[href^="/login"], a[href="/register"]) {
      display: inline-flex; flex-direction: row; align-items: center; gap: 6px; box-sizing: border-box; height: 36px; padding: 0 16px; border-radius: var(--ds-r-pill);
      border: 1px solid var(--ds-line-3); background: var(--ds-bg-2); color: var(--ds-text-1); font-size: 13px; font-weight: 600; line-height: 1; white-space: nowrap;
      transition: color var(--ds-t-hover), border-color var(--ds-t-hover), filter var(--ds-t-hover);
    }
    header.header-glass :is(.ad-link, a[href^="/login"]):hover { transform: none; box-shadow: none; background: var(--ds-bg-2); border-color: var(--ds-accent); color: #fff; }
    header.header-glass a[href="/register"] { border-color: transparent; background: var(--ds-accent) !important; color: var(--ds-on-accent); }
    header.header-glass a[href="/register"]:hover { filter: brightness(1.1); }
    header.header-glass .ad-link { color: var(--ds-text-3); font-weight: 500; }
    header.header-glass .ad-link span { font-size: 12px; font-weight: 500; letter-spacing: 0; margin: 0; text-shadow: none; }

    /* The account pill */
    header.header-glass .user-menu-container > .group {
      box-sizing: border-box; height: 36px; gap: 8px; padding: 0 12px 0 3px; border-radius: var(--ds-r-pill); border: 1px solid var(--ds-line-glass-strong); background: var(--ds-glass-btn);
      transition: border-color var(--ds-t-hover);
    }
    header.header-glass .user-menu-container > .group:hover { border-color: var(--ds-accent); }
    header.header-glass .user-menu-container > .group > .rounded-full { width: 28px; height: 28px; box-shadow: none; }
    header.header-glass .user-menu-container .text-white { color: var(--ds-text-1); font-size: 13px; font-weight: 600; }
    header.header-glass .gradient-avatar { background: var(--ds-accent); animation: none; }
    header.header-glass .gradient-avatar > span { color: var(--ds-on-accent) !important; }

    /* The two menus */
    header.header-glass :is(.notification-dropdown, .user-dropdown-menu) {
      box-sizing: border-box; margin-top: 16px; padding: 8px; border-radius: var(--ds-r-box); background: var(--ds-glass-menu); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid var(--ds-line-glass);
      box-shadow: 0 32px 80px rgba(0, 0, 0, .65); color: var(--ds-text-1); animation: pmv-head-menu var(--ds-t-enter) var(--ds-ease) backwards;
    }
    @keyframes pmv-head-menu { from { opacity: 0; translate: 0 -8px; } }
    header.header-glass .user-dropdown-menu { right: 20px; }
    header.header-glass :is(.notification-dropdown, .user-dropdown-menu) > .border-b { padding: 8px 12px 12px; background: none; border-color: var(--ds-line-glass); }
    header.header-glass .user-dropdown-menu > .border-b ~ .border-b { padding-top: 12px; }
    header.header-glass :is(.notification-dropdown, .user-dropdown-menu) .text-orange-400 { color: var(--ds-accent) !important; }
    header.header-glass .user-dropdown-menu > .py-1 { padding: 6px 0; border-color: var(--ds-line-glass); }
    header.header-glass .user-dropdown-menu > .py-1:last-child { padding-bottom: 0; }
    header.header-glass .user-dropdown-menu > .py-1 > * {
      height: 36px; padding: 0 12px; border-radius: var(--ds-r-md); background: none; color: var(--ds-text-1); font-size: 13px; font-weight: 500; transition: background var(--ds-t-hover), color var(--ds-t-hover);
    }
    header.header-glass .user-dropdown-menu > .py-1 > :hover { background: rgba(255, 255, 255, .07); color: #fff; }
    header.header-glass .user-dropdown-menu > .py-1 svg { color: var(--ds-text-3) !important; }
    /* Level progress: flat accent on a track. The site sets its gradient inline. */
    header.header-glass .user-dropdown-menu .h-2 { height: 4px; background: var(--ds-veil-3); }
    header.header-glass .user-dropdown-menu .h-2 > div { background: var(--ds-accent) !important; }
    header.header-glass .notification-dropdown .divide-y { padding-top: 6px; }
    header.header-glass .notification-dropdown .divide-y > button { padding: 10px 12px; border: 0; border-radius: var(--ds-r-md); transition: background var(--ds-t-hover); }
    header.header-glass .notification-dropdown .divide-y > button:hover { background: rgba(255, 255, 255, .07); }
    header.header-glass .notification-dropdown .divide-y .rounded-full.w-8 { background: var(--ds-bg-3); }
    header.header-glass .notification-dropdown .line-clamp-2 { color: var(--ds-text-1); font-size: 13px; }

    /* The search field that opens over the bar */
    header.header-glass .search-container > div { border-radius: var(--ds-r-pill); background: var(--ds-bg-input); border: 1px solid var(--ds-line-3); box-shadow: var(--ds-shadow-bar); transition: border-color var(--ds-t-hover); }
    header.header-glass .search-container > div:focus-within { border-color: var(--ds-accent); }
    header.header-glass .search-container input { min-width: 0; color: var(--ds-text-0); font-size: 14px; }
    header.header-glass .search-container input::placeholder { color: var(--ds-text-5); }
    header.header-glass .search-container button { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border-radius: 50%; color: var(--ds-text-3); }
    header.header-glass .search-container button:hover { background: var(--ds-veil-2); color: #fff; }
    header.header-glass .search-container button:first-child { margin: 0 6px 0 -6px; }
    header.header-glass .search-container button:last-child { margin: 0 -8px 0 6px; }
    header.header-glass .search-container button:last-child svg { color: inherit; }

    @media (max-width: 1200px) {
      header.header-glass :is(.mobile-layout, #pmv-brand) .p-2 { width: 44px; height: 44px; }
      header.header-glass .mobile-layout { justify-content: flex-end; }
      #pmv-brand { padding-left: 12px; gap: 10px; }
      #pmv-menu { left: 12px; max-height: calc(100dvh - 72px); }
      #pmv-menu > :is(a, button) { height: 44px; }
      header.header-glass .search-container.opacity-100 { width: calc(100vw - 16px); }
      header.header-glass .search-container input { font-size: 16px; } /* below 16px, phones zoom in */
    }

    /* Hidden: the bar waits above the screen and comes back when the pointer touches the top edge */
    html.pmv-hide-header:not(.pmv-goon-mode) header.header-glass { transform: translateY(-100%); }
    html.pmv-hide-header:not(.pmv-goon-mode) header.header-glass:is(:hover, :has(:focus-visible, .user-dropdown-menu, .notification-dropdown, .search-container.opacity-100, #pmv-menu:not([hidden]))) { transform: none; }
    @media (hover: hover) {
      html.pmv-hide-header:not(.pmv-goon-mode) header.header-glass::after { content: ''; position: absolute; top: 100%; left: 0; right: 0; height: 8px; }
    }
    html.pmv-hide-header header.header-glass ~ .h-16, html.pmv-goon-mode header.header-glass ~ .h-16 { height: 0; }
    html.pmv-goon-mode header.header-glass:has(#pmv-menu:not([hidden])) { z-index: 2147483001; }
    html.pmv-theater-mode header.header-glass:has(#pmv-menu:not([hidden])) { opacity: 1 !important; }
    html.pmv-goon-mode header.header-glass:not(:has(#pmv-menu:not([hidden]))) { opacity: 0 !important; pointer-events: none !important; transform: translateY(-100%); }

    html.pmv-reduce-motion header.header-glass, html.pmv-reduce-motion header.header-glass * { transition: none !important; animation: none !important; }
    @media (prefers-reduced-motion: reduce) { header.header-glass, header.header-glass * { transition: none !important; animation: none !important; } }
  `;
  GM_addStyle(HEADER_CSS);

  // The site gives most of these buttons no name. Each gets a label and a tooltip.
  const HEADER_LABELS = [
    ['.search-trigger', 'Search'],
    ['a.p-2[href="/upload"]', 'Upload video'],
    ['a.p-2[href^="/moderation"]', 'Moderation'],
    ['.desktop-layout > :last-child > button.p-2:not(.search-trigger, #pmv-header-favorites)', 'Settings'],
    ['.notification-button', 'Notifications'],
    ['.search-container button:last-child', 'Close search'],
  ];
  function labelHeader() {
    const header = document.querySelector('header.header-glass');
    if (!header) return;
    for (const [sel, label] of HEADER_LABELS) {
      header.querySelectorAll(sel + ':not([data-tip])').forEach((node) => {
        node.setAttribute('aria-label', label);
        node.setAttribute('data-tip', label);
      });
    }
  }
