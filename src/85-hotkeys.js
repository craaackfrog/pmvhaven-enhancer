  // ---------------------------------------------------------------------------
  // Hotkeys & menus
  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // Goon floating buttons, queue navigation and the shortcut overlay
  // ---------------------------------------------------------------------------

  /** Matches a goon action button by its title, in the order of the 1-8 shortcuts. */
  const GOON_BTN_MATCH = [
    t => /like/i.test(t) && !/dislike/i.test(t),
    t => /dislike/i.test(t),
    t => /favorite/i.test(t),
    t => /watch ?later/i.test(t),
    t => /playlist/i.test(t),
    t => /repost/i.test(t),
    t => /download/i.test(t),
    t => /report/i.test(t),
  ];

  /** Toast wording per floating button: [on] when added, [off] when the action is undone. */
  const GOON_BTN_TOAST = [
    { on: 'Video liked', off: 'Like removed' },
    { on: 'Video disliked', off: 'Dislike removed' },
    { on: 'Added to favorites', off: 'Removed from favorites', tone: 'pink', sfx: ['fav', 'unfav'] },
    { on: 'Added to Watch Later', off: 'Removed from Watch Later', sfx: ['link', 'cut'] },
    { on: 'Playlist menu opened' },
    { on: 'Video reposted', off: 'Repost removed' },
    { on: 'Download started' },
    { on: 'Report opened' },
  ];

  /** Clicks the Nth floating goon button (0-based), if it is visible. */
  function clickGoonButton(index, from) {
    const host = from || document.getElementById('pmv-goon-actions-host') || findActionBar();
    if (!host) return showToast('No action buttons on this page', 'alert');
    const btn = [...host.querySelectorAll(':scope > button')]
      .find(b => GOON_BTN_MATCH[index]((b.getAttribute('title') || '') + ' ' + (b.textContent || '')));
    if (!btn || getComputedStyle(btn).display === 'none') return showToast('That button is hidden', 'alert');
    const cfg = GOON_BTN_TOAST[index];
    // The title shows the action the button will take next, so "remove/unlike" means it is undoing something
    const undoing = /remove|unlike|undo|cancel/i.test(btn.getAttribute('title') || '');
    const message = undoing && cfg.off ? cfg.off : cfg.on;
    const icon = btn.querySelector('svg');
    btn.click();
    if (cfg.sfx) sfx(cfg.sfx[undoing ? 1 : 0]);
    const page = location.pathname;
    const undo = undoing && cfg.off ? () => { if (location.pathname === page) clickGoonButton(index); } : undefined;
    showToast(message, null, { iconNode: icon ? icon.cloneNode(true) : null, tone: cfg.tone, undo });
  }

  /** The queue list on playlist pages and its item rows. */
  function queueList() {
    const list = document.querySelector('.playlist-page .overflow-y-auto.custom-scrollbar');
    return list ? { list, items: [...list.querySelectorAll(':scope > [role="button"]')] } : null;
  }

  /** Plays the previous (-1) or next (+1) queue item, relative to the one playing now. */
  function stepQueue(dir) {
    const q = queueList();
    if (!q) return showToast('Queue works on playlist pages only', 'plHidden');
    const current = q.items.findIndex(el => el.classList.contains('border-orange-500'));
    const target = q.items[current + dir];
    if (!target) return showToast(dir > 0 ? 'End of queue' : 'Start of queue', 'plHidden');
    target.click();
  }

  function scrollQueueTop() {
    const q = queueList();
    if (!q) return showToast('Queue works on playlist pages only', 'plHidden');
    q.list.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const HOTKEY_HELP = [
    ['Panel', [['S', 'Site menu'], ['R', 'Recommendations / Up next'], ['H', 'Header'], ['A', 'Ambient glow'], ['T', 'Theater mode'], ['G', 'Goon mode'], ['P', 'Picture-in-picture'], ['Shift Space', 'Search']]],
    ['Player', [['I', 'Video details'], ['← / →', 'Seek back / forward 5s'], ['M', 'Metronome start / stop'], ['B', 'Tap tempo → BPM'], ['X', 'X-Ray spotlight open / close']]],
    ['Queue', [['Q', 'Show / hide queue'], ['[', 'Previous item'], [']', 'Next item'], ['J', 'Queue to top']]],
    ['Goon Mode', [['1 – 8', 'Floating buttons, in panel order']]],
    ['Other', [['?', 'Show / hide this help'], ['C', 'Session timer show / hide'], ['F / Space', 'Fullscreen / pause (native)']]],
  ];

  let hotkeyHelpEl = null;

  /** Each shortcut row gets the icon the script already uses for that feature. */

  function toggleHotkeyHelp() {
    if (hotkeyHelpEl) {
      hotkeyHelpEl.remove();
      hotkeyHelpEl = null;
      return;
    }
    const el = document.createElement('div');
    el.id = 'pmv-keys-help';
    el.innerHTML = `<div class="pmv-keys-card">
      <div class="pmv-keys-title">Keyboard shortcuts</div>
      ${HOTKEY_HELP.map(([group, rows]) => `
        <div class="pmv-keys-group">
          <div class="pmv-section-title">${group}</div>
          ${rows.map(([k, d]) => `<div class="pmv-keys-row"><kbd class="ds-kbd">${k}</kbd><span>${d}</span></div>`).join('')}
        </div>`).join('')}
    </div>`;
    el.addEventListener('click', (e) => { if (e.target === el) toggleHotkeyHelp(); });
    document.documentElement.appendChild(el);
    hotkeyHelpEl = el;
  }

