  // ---- Previews of the settings ---------------------------------------------
  // Small copies of the page, drawn from the current settings. Sizes are in pixels of a page 1600 wide.
  const PAL_PREVIEWS = (() => {
    const px = v => `calc(${Number(v) || 0} * var(--u))`;
    const bars = n => '<i></i>'.repeat(n);
    const stage = (html, cls = '') => {
      const box = palEl('div', 'ds-preview stage ds-root');
      box.innerHTML = `<div class="pmv-pv ${cls}">${html}</div>`;
      return box;
    };

    function pageHtml() {
      const s = settings, wide = s.theaterMode;
      const noSide = true, noRecs = wide || s.hideRightColumn;
      const margin = noSide && noRecs ? px(s.pageMargin) : noSide ? px(24) : 0;
      return `
        <div class="cols" style="top: ${px(s.hideHeader ? s.headerTopMargin : 64)}">
          ${noSide ? '' : `<div class="side">${bars(8)}</div>`}
          <div class="main" style="margin-left: ${margin}; margin-right: ${noRecs ? margin || px(24) : 0}"><i class="video"></i><i class="line"></i></div>
          ${noRecs ? '' : `<div class="recs">${bars(7)}</div>`}
        </div>
        ${s.hideHeader ? '' : `<div class="head"${wide ? ' style="opacity: .2"' : ''}>${bars(2)}</div>`}
        ${s.showSessionTimer ? '<div class="clock">0:24:10</div>' : ''}`;
    }

    function tiles(cols) {
      const box = palEl('div', 'ds-preview tiles ds-root' + (cols ? ' fixed' : ''));
      if (cols) box.style.setProperty('--cols', String(cols));
      for (let i = 0; i < (cols ? cols * 2 : 8); i++) {
        const tile = palEl('div', 'ds-preview-tile' + (i === 1 ? ' on' : ''));
        const picture = palEl('i');
        picture.style.aspectRatio = '16 / 9';
        picture.style.background = `linear-gradient(${120 + i * 23}deg, hsl(${(i * 47 + 200) % 360} 45% 42%), hsl(${(i * 47 + 260) % 360} 50% 18%))`;
        tile.append(picture, palEl('span', '', 'Video ' + (i + 1)));
        box.appendChild(tile);
      }
      return box;
    }

    return {
      page: () => stage(pageHtml()),
      grid: () => tiles(Number(settings.gridColumns) || 0),
      accent: () => tiles(0),
      // The strength slider shows the blur even while it is off
      debug(item) {
        const box = tiles(0);
        if (settings.debugBlur || item.k === 'debugBlurPx') box.querySelectorAll('i').forEach(i => { i.style.filter = `blur(${Number(settings.debugBlurPx) || 0}px)`; });
        return box;
      },
      blur: () => stage(`${pageHtml()}<div class="blurred" style="backdrop-filter: blur(${px(settings.searchBgBlur)})"></div><div class="panel"></div>`),

      goon() {
        const s = settings;
        const buttons = BTN_LABELS.filter(([k]) => s[k]).length;
        return stage(`
          <i class="video" style="width: ${Number(s.goonVideoSize) || 0}%"></i>
          <div class="queue" style="width: ${px(s.plWidth)}; bottom: ${px(s.plGoonOffset)}">${s.plShowControls ? `<div>${bars(3)}</div>` : ''}${bars(4)}</div>
          <div class="msg" style="bottom: ${px(s.toastGoonOffset)}">Video liked</div>
          ${buttons ? `<div class="bar${s.goonAutoHide ? ' fades' : ''}" style="transform: scale(${Number(s.goonActionsScale) || 1})">${bars(buttons)}</div>` : ''}`, 'goon');
      },

      // The sliders show the glow even while ambient lighting is off
      glow(item) {
        const s = settings, spread = Number(s.ambientSpread) || 0;
        const filter = `blur(${px(s.ambientBlur)}) brightness(${Number(s.ambientBrightness)}) saturate(${Number(s.ambientSaturate)}) contrast(1.05)`;
        const glow = item.k !== 'ambientMode' || s.ambientMode;
        return stage(`<div class="lit">${glow ? `<div class="glow" style="inset: -${spread}%"><i style="filter: ${filter}; transform: scale(${Number(s.ambientScale)})"></i></div>` : ''}<i class="video"></i></div>`);
      },

      xray(item) {
        const s = settings;
        const card = item.k === 'xrayShowFlags' || (item.k !== 'xrayPillBottom' && s.xrayAutoSpotlight);
        const shown = item.k !== 'xrayEnabled' || s.xrayEnabled;
        return stage(`<i class="video" style="position: absolute; inset: 0; border-radius: 0"></i>${!shown ? '' : card
          ? `<div class="card"><i class="photo">${s.xrayShowFlags ? '<b class="flag"></b>' : ''}</i><div>${bars(5)}</div></div>`
          : `<div class="pill" style="bottom: ${px(s.xrayPillBottom)}">3 performers</div>`}`);
      },

      logo(item) {
        const [, stack, weight] = logoFont(item.font || settings.logoFont);
        const box = palEl('div', 'ds-preview font ds-root');
        box.style.setProperty('--sample', stack);
        const name = palEl('b', 'pmv-pv-logo');
        name.style.fontWeight = weight;
        name.append(palEl('span', '', 'PMV'), 'Haven');
        box.append(name);
        return box;
      },

      font(item) {
        const box = palEl('div', 'ds-preview font ds-root');
        box.style.setProperty('--sample', cssFont(item.font || settings.fontFamily));
        box.append(palEl('b', '', 'PMVHaven 0123'), palEl('p', '', 'The quick brown fox jumps over the lazy dog.'));
        return box;
      },
    };
  })();

