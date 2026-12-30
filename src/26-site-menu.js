  // ---------------------------------------------------------------------------
  // Menu, name and favorites in the top bar
  // ---------------------------------------------------------------------------
  // The site's sidebar stays in the page, hidden. The menu is read from it each time it opens, so it has what the
  // account can see, and a click goes to the site's own link, which changes page without a reload.
  const LOGO_FONTS = {
    site: ['Same as the site', 'var(--ds-font)', 700],
    helvetica: ['Helvetica Black', "'Helvetica Neue', Helvetica, Inter, Arial, sans-serif", 900, 'Inter:wght@900'],
    futura: ['Futura Heavy', "Futura, 'Century Gothic', Jost, sans-serif", 800, 'Jost:wght@800'],
    georgia: ['Georgia', 'Georgia, Gelasio, serif', 700, 'Gelasio:wght@700'],
    monospace: ['Monospace', "'JetBrains Mono', monospace", 700, 'JetBrains+Mono:wght@700'],
  };
  const logoFont = (key) => LOGO_FONTS[key] || LOGO_FONTS.site;

  function loadLogoFont(key) {
    const web = logoFont(key)[3], id = 'pmv-logo-font-' + key;
    if (!web || document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + web + '&display=swap';
    (document.head || document.documentElement).appendChild(link);
  }

  // Discord and "Support the Site" are left out
  const MENU_SKIP = /discord\.|\/support$/;

  function readSiteMenu() {
    const side = document.querySelector('aside.sidebar-container');
    if (!side) return [];
    const seen = new Set(['/profile', '/upload']); // under "You"
    const links = (sel) => [...side.querySelectorAll(sel)].map((native) => ({ native, href: native.getAttribute('href') || '', label: (native.querySelector('span') || native).textContent.trim() }))
      .filter((l) => l.label && !MENU_SKIP.test(l.href) && !seen.has(l.href) && seen.add(l.href));
    const button = (text) => [...side.querySelectorAll('.mobile-profile button')].find((b) => b.textContent.trim().startsWith(text));
    const signedIn = !!button('Sign Out');
    const explore = links('#watch-videos-group a');
    const community = links('nav a:not([href="/"])');
    const rest = links('a:not(.mobile-profile a, nav a, .site-switcher a)');
    const you = signedIn ? [
      { label: 'Profile', href: '/profile', native: side.querySelector('a[href="/profile"]') }, { label: 'Favorites', run: showFavorites },
      { label: 'Upload', href: '/upload', native: side.querySelector('a[href="/upload"]') }, { label: 'Notifications', native: button('Notifications') },
      { label: 'Settings', native: button('Settings') }, { label: 'Sign out', native: button('Sign Out') },
    ].filter((l) => l.native || l.run) : [{ label: 'Sign in', href: '/login' }, { label: 'Sign up', href: '/register' }];
    return [['Explore', explore], ['Community', community], ['You', you], ['About', rest]].filter(([, list]) => list.length);
  }

  function showFavorites() {
    openFloatSearch();
    openFavoritesView();
  }

  function fillSiteMenu(menu) {
    menu.replaceChildren(...readSiteMenu().flatMap(([name, list]) => [palEl('h2', '', name), ...list.map((item) => {
      const row = palEl(item.href ? 'a' : 'button', '', item.label);
      if (item.href) row.href = item.href; else row.type = 'button';
      if (item.href === location.pathname) row.setAttribute('aria-current', 'page');
      row.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return; // a new tab
        setSiteMenu(false);
        if (!item.run && !item.native) return;
        e.preventDefault();
        if (item.run) item.run(); else item.native.click();
      });
      return row;
    })]));
  }

  const siteMenuOpen = () => { const menu = document.getElementById('pmv-menu'); return !!menu && !menu.hidden; };

  function setSiteMenu(open) {
    const menu = document.getElementById('pmv-menu');
    if (!menu || open === !menu.hidden) return;
    if (open) fillSiteMenu(menu);
    menu.hidden = !open;
    document.getElementById('pmv-burger').setAttribute('aria-expanded', String(open));
  }

  function headerButton(id, icon, label, run) {
    const b = palEl('button', 'p-2');
    b.id = id;
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.setAttribute('data-tip', label);
    b.appendChild(palIcon(icon, 18));
    b.addEventListener('click', run);
    return b;
  }

  /** Runs after every change of the page. While it starts, the site can remove what it did not draw itself. */
  function syncHeader() {
    recolorSite();
    const header = document.querySelector('header.header-glass'), bar = header?.querySelector(':scope > .h-16');
    if (!bar) return;
    labelHeader();
    if (!document.getElementById('pmv-brand')) {
      const brand = palEl('div');
      brand.id = 'pmv-brand';
      const burger = headerButton('pmv-burger', '<path d="M4 6h16M4 12h16M4 18h16"/>', 'Menu', () => setSiteMenu(!siteMenuOpen()));
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-controls', 'pmv-menu');
      const logo = palEl('a', 'pmv-logo');
      logo.href = '/';
      logo.setAttribute('aria-label', 'PMVHaven home');
      logo.append(palEl('b', '', 'PMV'), 'Haven');
      logo.addEventListener('click', (e) => {
        const native = header.querySelector('.desktop-layout a[href="/"]');
        if (!native || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        native.click();
      });
      const menu = palEl('nav');
      menu.id = 'pmv-menu';
      menu.hidden = true;
      menu.setAttribute('aria-label', 'Site');
      brand.append(burger, logo, menu);
      bar.appendChild(brand);
    }
    const tools = header.querySelector('.desktop-layout > .z-10');
    if (tools && !document.getElementById('pmv-header-favorites')) {
      const heart = headerButton('pmv-header-favorites', 'heart', 'Favorites', showFavorites);
      tools.appendChild(heart);
    }
    // The site writes "Dashboard" on every page it has no name for, also on videos
    const title = header.querySelector('h1');
    if (title) title.classList.toggle('pmv-no-name', title.textContent.trim() === 'Dashboard');
  }

  document.addEventListener('pointerdown', (e) => {
    if (siteMenuOpen() && !(e.target instanceof Element && e.target.closest('#pmv-menu, #pmv-burger'))) setSiteMenu(false);
  }, true);
