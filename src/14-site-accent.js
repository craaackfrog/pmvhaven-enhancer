  // ---------------------------------------------------------------------------
  // The site's orange, everywhere it is used, becomes the accent color
  // ---------------------------------------------------------------------------
  // Two sources: Tailwind's --color-orange-* variables, and orange written out in the site's own style sheets.
  // The sheets are edited in place, so nothing here depends on class names that change when the site is rebuilt.
  const SITE_SHADES = {
    100: '#fff 80%', 200: '#fff 60%', 300: '#fff 35%', 400: '', 500: '', 600: '#000 12%', 700: '#000 30%', 800: '#000 50%', 900: '#000 65%',
  };
  const shade = (mix) => (mix ? `color-mix(in srgb, var(--ds-accent), ${mix})` : 'var(--ds-accent)');
  const shadeVars = (hue) => Object.entries(SITE_SHADES).map(([n, mix]) => `--color-${hue}-${n}: ${shade(mix)};`).join(' ');
  GM_addStyle(`
    :root { ${shadeVars('orange')} }
    /* Amber and red also mean "warning" and "error". They follow the accent only as the other end of an orange gradient. */
    [class*="from-orange-"] { ${shadeVars('amber')} ${shadeVars('red')} }
    :is(button, a):is(.bg-orange-500, .bg-orange-600) { color: var(--ds-on-accent) !important; }
    [style*="color: rgb(249, 115, 22)"], [style*="color:#f97316"] { color: var(--ds-accent) !important; }
  `);

  const SITE_ORANGE = {
    'f97316': '', 'fb923c': '', 'ff8c42': '', 'ff6b35': '', 'ff8a00': '', 'f7931e': '', 'ff6b1a': '',
    'fdba74': '#fff 35%', 'ffad5c': '#fff 35%', 'fed7aa': '#fff 60%', 'ea580c': '#000 12%', 'c2410c': '#000 30%', '9a3412': '#000 50%', '7c2d12': '#000 65%',
  };
  // Only as part of a gradient with one of the colors above
  const GRADIENT_PARTNERS = { 'f59e0b': '#000 12%', 'fbbf24': '#fff 20%', 'd97706': '#000 25%', 'ef4444': '#000 25%', 'dc2626': '#000 35%', 'ff4444': '#000 25%' };
  // Here orange is a state or a rank, not the brand
  const NOT_BRAND = /warn|status|severity|strike|pending|flag|rank-|placement|\.pmv-|\.ds-/;
  const COLOR = /#([0-9a-f]{8}|[0-9a-f]{6})\b|rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)/gi;

  function recolor(css, shades) {
    return css.replace(COLOR, (whole, hex, r, g, b, a, percent) => {
      const key = hex ? hex.slice(0, 6).toLowerCase() : [r, g, b].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
      if (!(key in shades)) return whole;
      const alpha = hex ? (hex.length === 8 ? parseInt(hex.slice(6), 16) / 2.55 : 100) : a === undefined ? 100 : percent ? Number(a) : a * 100;
      return alpha >= 100 ? shade(shades[key]) : `color-mix(in srgb, ${shade(shades[key])} ${+alpha.toFixed(1)}%, transparent)`;
    });
  }

  function recolorRules(rules) {
    for (const rule of rules) {
      if (rule.style && !NOT_BRAND.test(rule.selectorText || '')) {
        const before = rule.style.cssText;
        const after = recolor(before, SITE_ORANGE);
        if (after !== before) rule.style.cssText = /gradient\(/.test(after) ? recolor(after, GRADIENT_PARTNERS) : after;
      }
      if (rule.cssRules) recolorRules(rule.cssRules);
    }
  }

  const recoloredSheets = new WeakMap();
  /** Edits each sheet of the site once. A sheet that got new rules since is read again. */
  function recolorSite() {
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch (_) { continue; } // another site's sheet
      if (recoloredSheets.get(sheet) === rules.length) continue;
      recoloredSheets.set(sheet, rules.length);
      if (!sheet.href && /--ds-accent/.test(sheet.ownerNode?.textContent || '')) continue; // this script's own
      recolorRules(rules);
    }
  }
  // Before the first paint for sheets in the page, and later for the ones a new page brings
  document.addEventListener('load', (e) => { if (e.target instanceof HTMLLinkElement) recolorSite(); }, true);
