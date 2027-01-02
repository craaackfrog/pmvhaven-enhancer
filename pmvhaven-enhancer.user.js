// ==UserScript==
// @name         PMVHaven Enhancer
// @namespace    pmvhaven-enhancer
// @version      4.19.1
// @description  PMVHaven layout, player, search, X-Ray, metronome, session goals, tap-to-BPM
// @author       crackfrog
// @match        https://pmvhaven.com/*
// @match        https://*.pmvhaven.com/*
// @updateURL    https://raw.githubusercontent.com/craaackfrog/pmvhaven-enhancer/main/pmvhaven-enhancer.user.js
// @downloadURL  https://raw.githubusercontent.com/craaackfrog/pmvhaven-enhancer/main/pmvhaven-enhancer.user.js
// @icon         https://www.google.com/s2/favicons?sz=64&domain=pmvhaven.com
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addValueChangeListener
// @grant        GM_xmlhttpRequest
// @run-at       document-start
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  const VERSION = '4.19.1';

// enhancer-ui 0.3.0 sha256:ac12cd2b633998ed6399c5481fc58d7491ca0bb0330b0832c90a46e5de355efe Generated file: edit the enhancer-ui repo instead.
const DS = (() => {
const VERSION = '0.3.0';
const CSS = `
:root {
  /* User settings. Set them from JS: root.style.setProperty('--ds-accent', value) */
  --ds-accent: #f97316;              /* presets: #f97316 #ff24af #22d3ee #a78bfa */
  --ds-on-accent: #111;
  --ds-font: system-ui, sans-serif;  /* always keep the fallbacks */
  --ds-mo: 1;                        /* motion multiplier: 100 / speed percent (200% speed = .5) */
  --ds-blur: 12px;

  /* Accent surfaces: always derived, never typed by hand */
  --ds-accent-soft: color-mix(in srgb, var(--ds-accent) 14%, transparent);  /* current page, drop target */
  --ds-accent-sel: color-mix(in srgb, var(--ds-accent) 22%, transparent);   /* selected row, switch on, chip on */
  --ds-accent-line: color-mix(in srgb, var(--ds-accent) 60%, transparent);  /* border of anything "on" */

  /* Neutrals */
  --ds-bg-input: #0f0f14;
  --ds-bg-0: #0f0f0f;
  --ds-bg-1: #161616;
  --ds-bg-2: #1a1a1a;
  --ds-bg-3: #262626;
  --ds-bg-media: #0a0a0c;
  --ds-bg-dialog: #17171d;
  --ds-line-1: #2a2a2a;
  --ds-line-2: #333;
  --ds-line-3: #3a3a3a;
  --ds-line-glass: rgba(255, 255, 255, .10);
  --ds-line-glass-strong: rgba(255, 255, 255, .14);
  --ds-text-0: #fff;
  --ds-text-1: #ddd;
  --ds-text-2: #bbb;
  --ds-text-3: #9a9aa6;
  --ds-text-4: #888;
  --ds-text-5: #666;

  /* White veils: fills that sit on glass or on the page */
  --ds-veil-1: rgba(255, 255, 255, .04);  /* card, tile */
  --ds-veil-2: rgba(255, 255, 255, .08);  /* hover, quiet pill */
  --ds-veil-3: rgba(255, 255, 255, .12);  /* bar track */

  /* Glass surfaces */
  --ds-glass-panel: rgba(18, 18, 18, .97);  /* command palette */
  --ds-glass-menu: rgba(18, 18, 22, .96);   /* dropdowns */
  --ds-glass-card: rgba(18, 18, 22, .78);   /* detail card, sidebar */
  --ds-glass-bar: rgba(24, 24, 28, .78);    /* sticky search bar */
  --ds-glass-btn: rgba(16, 16, 19, .85);    /* round buttons over media */
  --ds-glass-tip: rgba(20, 20, 26, .97);    /* tooltip */

  /* Semantic */
  --ds-pink: #f472b6;                       /* favorites only */
  --ds-pink-tint: rgba(236, 72, 153, .20);
  --ds-gold: #facc15;                       /* the "+1" next to a star */
  --ds-error-bg: #7f1d1d;
  --ds-error-line: #ef4444;
  --ds-error-icon: #fecaca;
  --ds-error-text: #fca5a5;                 /* inline error text */

  /* Category colors: only for content types, only through --tc (see .ds-tag) */
  --ds-cat-1: #ffdf80;
  --ds-cat-2: #ff99c7;
  --ds-cat-3: #d258ff;
  --ds-cat-4: #4aff26;
  --ds-cat-5: #ff9000;
  --ds-cat-6: #ff3b3b;

  /* Radius */
  --ds-r-pill: 999px;
  --ds-r-card: 20px;    /* floating detail card, dropdown under the search bar */
  --ds-r-sheet: 18px;   /* bottom sheets, top corners only */
  --ds-r-box: 16px;     /* media stage, menus, sidebar, page cards, dialog */
  --ds-r-panel: 14px;   /* command palette, inner cards */
  --ds-r-lg: 12px;      /* thumbnails, toasts, text fields */
  --ds-r-md: 10px;      /* menu items, tooltips, bar rows */
  --ds-r-sm: 8px;       /* buttons, icon boxes, sidebar rows */
  --ds-r-key: 6px;      /* keyboard keys */

  /* Elevation */
  --ds-shadow-panel: 0 24px 64px rgba(0, 0, 0, .8);
  --ds-shadow-media: 0 0 0 1px rgba(255, 255, 255, .14), 0 32px 80px rgba(0, 0, 0, .65);
  --ds-shadow-card: 0 8px 24px rgba(0, 0, 0, .5), 0 24px 60px rgba(0, 0, 0, .5);
  --ds-shadow-bar: 0 12px 40px rgba(0, 0, 0, .5);
  --ds-shadow-tip: 0 8px 24px rgba(0, 0, 0, .5);

  /* Motion: one easing, five durations */
  --ds-ease: cubic-bezier(.16, 1, .3, 1);
  --ds-t-tap: calc(120ms * var(--ds-mo));
  --ds-t-hover: calc(180ms * var(--ds-mo));
  --ds-t-enter: calc(300ms * var(--ds-mo));
  --ds-t-move: calc(450ms * var(--ds-mo));
  --ds-t-celebrate: calc(700ms * var(--ds-mo));

  /* Density */
  --ds-row-h: 56px;
  --ds-head-h: 26px;
  --ds-btn-h: 34px;
  --ds-tile-w: 190px;
  --ds-card-w: min(400px, 92vw);
  --ds-card-gap: 16px;

  /* Layers */
  --ds-z-top: 2147483647;
}
/* .ds-root goes on the outermost element of each piece of UI. */
.ds-root, .ds-root * { font-family: var(--ds-font) !important; box-sizing: border-box; }
.ds-root :focus-visible { outline: 2px solid var(--ds-accent); outline-offset: 2px; }

/* Reduced motion: the system preference, or .ds-reduce-motion on the html element. */
@media (prefers-reduced-motion: reduce) {
  .ds-root, .ds-root * { transition: none !important; animation: none !important; }
}
.ds-reduce-motion .ds-root, .ds-reduce-motion .ds-root * { transition: none !important; animation: none !important; }
/* Key cap, and the footer of a panel: groups of keys, each followed by what they do. */
.ds-kbd {
  display: inline-grid; place-items: center; box-sizing: border-box; min-width: 20px; height: 20px; padding: 0 5px; border-radius: var(--ds-r-key);
  background: var(--ds-bg-3); border: 1px solid var(--ds-line-2); border-bottom-width: 2px; color: var(--ds-text-1); font-family: inherit; font-size: 11px; font-weight: 600; line-height: 1;
}
.ds-panel-foot {
  flex: none; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 14px;
  border-top: 1px solid var(--ds-line-1); font-size: 12px; color: var(--ds-text-4);
}
.ds-hints { display: inline-flex; align-items: center; gap: 14px; }
.ds-hint { display: inline-flex; align-items: center; gap: 6px; }
/* Tooltip: one shared element. [popover] beats the browser's own popover styles. */
.ds-tip, .ds-tip[popover] {
  position: fixed; inset: auto; z-index: var(--ds-z-top); box-sizing: border-box; width: max-content; max-width: 240px; height: auto; margin: 0; padding: 7px 11px;
  border-radius: var(--ds-r-md); background: var(--ds-glass-tip); border: 1px solid var(--ds-line-glass); box-shadow: var(--ds-shadow-tip);
  color: var(--ds-text-0); font-size: 12.5px; font-weight: 500; line-height: 1.35; text-align: center; overflow-wrap: anywhere;
  pointer-events: none; visibility: hidden; opacity: 0; transition: opacity var(--ds-t-hover);
}
.ds-tip.show { visibility: visible; opacity: 1; }
/* Switch. <span class="ds-switch" role="switch" aria-checked="true"><i></i></span> */
.ds-switch {
  position: relative; flex: none; width: 46px; height: 26px; padding: 0; border-radius: var(--ds-r-pill); cursor: pointer;
  border: 1px solid var(--ds-line-3); background: var(--ds-bg-2);
  transition: background var(--ds-t-hover), border-color var(--ds-t-hover);
}
.ds-switch i {
  position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: var(--ds-r-pill); background: var(--ds-text-4);
  transition: transform var(--ds-t-hover) var(--ds-ease), width var(--ds-t-tap) var(--ds-ease), background var(--ds-t-hover);
}
.ds-switch[aria-checked="true"] { border-color: var(--ds-accent-line); background: var(--ds-accent-sel); }
.ds-switch[aria-checked="true"] i { transform: translateX(20px); background: var(--ds-accent); }
.ds-switch:active i { width: 24px; }                                   /* the thumb squishes under the finger */
.ds-switch[aria-checked="true"]:active i { transform: translateX(14px); }

/* Segment, 2 to 4 options. <div class="ds-seg" role="group" style="--n:3"><i></i><button aria-pressed="true">..</button>..</div> */
.ds-seg {
  position: relative; flex: none; display: inline-grid; grid-auto-flow: column; grid-auto-columns: 1fr;
  padding: 2px; border-radius: var(--ds-r-pill); background: var(--ds-bg-2); border: 1px solid var(--ds-line-3);
}
.ds-seg > i {
  position: absolute; top: 2px; bottom: 2px; left: 2px; width: calc((100% - 4px) / var(--n, 3)); border-radius: var(--ds-r-pill);
  background: var(--ds-accent-sel); border: 1px solid var(--ds-accent-line); pointer-events: none;
  transition: transform var(--ds-t-enter) var(--ds-ease);
}
.ds-seg button {
  position: relative; min-width: 38px; height: 24px; padding: 0 10px; border: 0; border-radius: var(--ds-r-pill); background: transparent;
  color: var(--ds-text-4); font-size: 12px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: color var(--ds-t-hover);
}
.ds-seg button:is(:hover, [aria-pressed="true"], [aria-checked="true"]) { color: #fff; }
.ds-seg:not(:has(> :is([aria-pressed="true"], [aria-checked="true"]))) > i { visibility: hidden; }
.ds-seg:has(> :nth-child(3):is([aria-pressed="true"], [aria-checked="true"])) > i { transform: translateX(100%); }
.ds-seg:has(> :nth-child(4):is([aria-pressed="true"], [aria-checked="true"])) > i { transform: translateX(200%); }
.ds-seg:has(> :nth-child(5):is([aria-pressed="true"], [aria-checked="true"])) > i { transform: translateX(300%); }

/* Slider with its value beside it. Built by DS.range, which also keeps --fill right. */
.ds-range { -webkit-appearance: none; appearance: none; width: 130px; min-width: 0; height: 4px; margin: 0; padding: 0; border: 0; border-radius: 2px; background: linear-gradient(90deg, var(--ds-accent) var(--fill), var(--ds-line-3) var(--fill)); cursor: pointer; }
.ds-range::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border: 0; border-radius: 50%; background: #fff; }
.ds-range::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 50%; background: #fff; }
.ds-root .ds-range:focus-visible { outline-offset: 6px; }
.ds-range-value { flex: none; width: 48px; color: var(--ds-text-0); font-size: 12px; font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }

/* Color choice. <button class="ds-swatch" aria-pressed="true" aria-label="Pink" style="--swatch: #ff24af"></button> */
.ds-swatch { flex: none; width: 24px; height: 24px; padding: 0; border: 2px solid transparent; border-radius: 50%; background: var(--swatch); cursor: pointer; }
.ds-swatch[aria-pressed="true"] { border-color: #fff; box-shadow: 0 0 0 2px var(--swatch); }
/* Command palette: a list on the left, the selected row on the right. docs/palette-settings.html shows it in use. */
.ds-backdrop {
  position: fixed; inset: 0; z-index: var(--ds-z-top); display: flex; align-items: flex-start; justify-content: center;
  padding: clamp(24px, calc(100vh - 802px), 16vh) 0 24px;  /* short windows move the panel up first, then shrink its body */
  background: rgba(0, 0, 0, .5); backdrop-filter: blur(var(--ds-blur)); -webkit-backdrop-filter: blur(var(--ds-blur));
  opacity: 0; visibility: hidden; transition: opacity var(--ds-t-enter) var(--ds-ease), visibility 0s linear var(--ds-t-enter);
}
.ds-backdrop.open { opacity: 1; visibility: visible; transition: opacity var(--ds-t-enter) var(--ds-ease), visibility 0s; }
.ds-panel {
  display: flex; flex-direction: column; width: min(1186px, 94vw); max-height: 100%; overflow: hidden;
  background: var(--ds-glass-panel); border: 1px solid var(--ds-line-2); border-radius: var(--ds-r-panel); box-shadow: var(--ds-shadow-panel);
  color: var(--ds-text-1); transform: translateY(40px) scale(.95); transition: transform var(--ds-t-enter) var(--ds-ease);
}
.ds-backdrop.open .ds-panel { transform: none; }
.ds-panel-head { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid var(--ds-line-1); }
.ds-panel-head > svg { flex: none; color: var(--ds-accent); }
.ds-root .ds-panel-head input { flex: 1; min-width: 0; padding: 6px 0; border: 0; outline: 0; background: transparent; color: var(--ds-text-1); font-size: 17px; }
.ds-panel-body { flex: 0 1 640px; min-height: 0; display: grid; grid-template: minmax(0, 1fr) / 430px 1fr; }
.ds-list { position: relative; overflow-y: auto; padding: 4px 0; border-right: 1px solid var(--ds-line-1); scrollbar-width: thin; }
.ds-detail { min-width: 0; overflow-y: auto; padding: 20px 22px; }
.ds-section {
  display: flex; align-items: center; height: var(--ds-head-h); padding: 0 12px;
  font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; color: var(--ds-text-4);
}
.ds-row { position: relative; display: flex; align-items: center; gap: 12px; height: var(--ds-row-h); padding: 0 12px; color: var(--ds-text-1); cursor: pointer; }
.ds-row.sel { background: var(--ds-accent-sel); color: #fff; }
.ds-row-ico {
  flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: var(--ds-r-sm); overflow: hidden;
  background: #1d1d1d; border: 1px solid var(--ds-line-1); color: #aaa;
}
.ds-row-ico.thumb { width: 64px; border-radius: 5px; }
.ds-row-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.ds-row-title, .ds-row-sub { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ds-row-title { font-size: 14px; font-weight: 600; letter-spacing: -.01em; color: #f2f2f2; }
.ds-row-sub { font-size: 12px; line-height: 1.25; color: #8a8a8a; }
.ds-row.sel .ds-row-title { color: #fff; }
.ds-row.sel .ds-row-sub { color: #c4c4c4; }
/* One highlight that slides between rows. With it in the list, the rows paint no background of their own. */
.ds-hl { position: absolute; inset: 0 0 auto; height: var(--ds-row-h); background: var(--ds-accent-sel); pointer-events: none; transition: transform var(--ds-t-hover) var(--ds-ease); }
.ds-list:has(> .ds-hl) .ds-row.sel { background: none; }
/* The control of a row: a switch, a slider, a segment, swatches or a chevron. */
.ds-row-end { flex: none; display: flex; align-items: center; gap: 10px; color: var(--ds-text-4); }
.ds-row .ds-seg button { min-width: 0; }
.ds-row.armed .ds-row-title { color: var(--ds-error-text); }
/* The name of the open page, at the end of the search field. */
.ds-panel-chip { flex: none; padding: 6px 12px; border: 1px solid var(--ds-line-3); border-radius: var(--ds-r-pill); background: var(--ds-bg-3); color: var(--ds-text-1); font-size: 12px; font-weight: 500; line-height: 14px; }
.ds-panel-chip[hidden] { display: none; }

/* ---------- Right side ---------- */
.ds-detail-title { color: #fff; font-size: 20px; font-weight: 700; line-height: 1.2; letter-spacing: -.02em; }
.ds-detail p { max-width: 560px; margin: 6px 0 0; color: var(--ds-text-3); font-size: 13px; line-height: 1.55; }
.ds-detail-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }

/* Live preview: a small copy of what the setting changes, drawn with gradients. Each script fills it. */
.ds-preview { position: relative; margin-top: 20px; overflow: hidden; border: 1px solid var(--ds-line-1); border-radius: var(--ds-r-panel); background: var(--ds-bg-0); }
.ds-preview.stage { aspect-ratio: 16 / 9; background: var(--ds-bg-media); }
.ds-preview.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--pv-tile, 130px), 1fr)); gap: var(--pv-gap, 8px); padding: 16px; }
.ds-preview-tile { overflow: hidden; border-radius: var(--ds-r-lg); background: var(--ds-veil-1); }
.ds-preview-tile.on { box-shadow: 0 0 0 2px var(--ds-accent); }
.ds-preview-tile > i { display: block; aspect-ratio: 1; }
.ds-preview-tile > span { display: block; padding: 8px 10px; overflow: hidden; color: var(--ds-text-1); font-size: 12px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
/* Font sample. The font is set on the sample as --sample. */
.ds-preview.font { padding: 22px; }
.ds-root .ds-preview.font * { font-family: var(--sample) !important; }
.ds-preview.font > b { display: block; color: #fff; font-size: 34px; font-weight: 700; line-height: 1.2; }

/* Info, built by DS.info. */
.ds-info-icon { display: block; margin-bottom: 12px; color: #fff; }
.ds-detail .ds-info-version { margin-bottom: 14px; color: var(--ds-text-2); font-size: 15px; font-weight: 500; }
.ds-info-heading { margin: 22px 0 10px; color: var(--ds-text-3); font-size: 11px; font-weight: 600; letter-spacing: .7px; text-transform: uppercase; }
.ds-info-keys { display: grid; grid-template-columns: max-content 1fr; gap: 8px 16px; align-items: center; margin: 0; color: var(--ds-text-2); font-size: 12px; }
.ds-info-keys dt { display: flex; gap: 4px; }
.ds-info-keys dd { margin: 0; }

/* ---------- Phones: .ds-mobile on the html element ---------- */
.ds-mobile .ds-panel-foot { display: none; }
.ds-mobile .ds-root .ds-panel-head input { font-size: 16px; }  /* below 16px the browser zooms in on focus */
.ds-mobile .ds-backdrop { align-items: flex-end; padding: 0; background: rgba(0, 0, 0, .55); backdrop-filter: none; -webkit-backdrop-filter: none; }
.ds-mobile .ds-panel { width: 100%; max-width: 560px; height: min(88dvh, 820px); border-radius: var(--ds-r-sheet) var(--ds-r-sheet) 0 0; transform: translateY(40px); }
.ds-mobile .ds-panel-body { display: block; flex: 1; }          /* one pane at a time: list, then detail with a Back button */
.ds-mobile .ds-list { height: 100%; border-right: 0; }
.ds-mobile .ds-detail { display: none; height: 100%; padding: 14px 16px; }
.ds-mobile .ds-panel.drill .ds-list { display: none; }
.ds-mobile .ds-panel.drill .ds-detail { display: block; }
.ds-mobile .ds-row { gap: 10px; }
.ds-mobile .ds-row .ds-range { width: 96px; }
`;
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
// Fills a .ds-panel-foot. Each side is a list of [keys, label], such as [['Esc'], 'Close'].
function footer(node, left, right) {
  const side = (hints) => {
    const group = el('span', 'ds-hints');
    hints.forEach(([keys, label]) => {
      const hint = el('span', 'ds-hint');
      keys.forEach((k) => hint.appendChild(el('kbd', 'ds-kbd', k)));
      hint.append(label);
      group.appendChild(hint);
    });
    return group;
  };
  node.replaceChildren(side(left), side(right));
}
const TIP = { node: null, text: null, host: null, timer: 0 };

function hideTip() {
  clearTimeout(TIP.timer);
  TIP.host = null;
  if (!TIP.node) return;
  TIP.node.classList.remove('show');
  if (TIP.node.hidePopover) { try { TIP.node.hidePopover(); } catch (e) { /* already closed */ } }
}

function showTip(host, attr) {
  const text = host.getAttribute(attr);
  if (!text || !host.isConnected) return;
  if (!TIP.node) {
    TIP.node = el('div', 'ds-tip ds-root');
    TIP.node.setAttribute('popover', 'manual');
    TIP.node.setAttribute('aria-hidden', 'true'); // the control has its own label
    TIP.text = TIP.node.appendChild(document.createTextNode(''));
  }
  const n = TIP.node;
  if (!n.isConnected) document.body.appendChild(n);
  TIP.text.data = text; // Realbooru watches the page for added nodes; new text in the same node is not one
  // The top layer keeps it above everything, also when a video is full screen.
  if (n.showPopover) { try { n.showPopover(); } catch (e) { /* older browser: the z-index has to do */ } }
  const r = host.getBoundingClientRect(), width = document.documentElement.clientWidth;
  const above = r.top - n.offsetHeight - 8;
  n.style.left = Math.max(8, Math.min(r.left + r.width / 2 - n.offsetWidth / 2, width - n.offsetWidth - 8)) + 'px';
  n.style.top = (above >= 8 ? above : r.bottom + 8) + 'px';
  n.classList.add('show');
}

// Shows the text of the attribute after 400ms of mouse hover or keyboard focus. Call it once; not for touch layouts.
function bindTips(attr) {
  const aim = (target) => {
    const host = target && target.closest ? target.closest('[' + attr + ']') : null;
    if (host === TIP.host) return;
    hideTip();
    if (!host) return;
    TIP.host = host;
    TIP.timer = setTimeout(() => showTip(host, attr), 400);
  };
  document.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') aim(e.target); }, true);
  document.documentElement.addEventListener('pointerleave', hideTip);
  document.addEventListener('focusin', (e) => { if (e.target.matches && e.target.matches('[' + attr + ']:focus-visible')) aim(e.target); }, true);
  document.addEventListener('focusout', hideTip, true);
  // Not 'scroll': a page that scrolls by itself under a still pointer would swallow the tooltip.
  ['pointerdown', 'keydown', 'wheel'].forEach((t) => window.addEventListener(t, hideTip, { capture: true, passive: true }));
}
// A slider and its value: DS.range('Grid gap', { min: 4, max: 24, step: 2, unit: ' px' }, 8). Goes in a .ds-row-end.
function range(label, { min, max, step = 1, unit = '' }, value) {
  const input = el('input', 'ds-range'), both = document.createDocumentFragment();
  input.type = 'range';
  Object.assign(input, { min, max, step, tabIndex: -1 });
  input.dataset.unit = unit;
  input.setAttribute('aria-label', label);
  both.append(input, el('span', 'ds-range-value'));
  setRange(input, value);
  return both;
}

// Moves a slider in place. Call it on every input event too: drawing the row again would end the drag.
function setRange(input, value) {
  input.value = value;
  input.style.setProperty('--fill', ((input.value - input.min) / (input.max - input.min)) * 100 + '%');
  if (input.nextElementSibling) input.nextElementSibling.textContent = input.value + input.dataset.unit;
}
// Fills the right side of the palette with the Info page of a script. `lines` are paragraphs, `shortcuts` is a list of [keys, label].
function info(node, { icon, name, version, lines, shortcuts }) {
  const list = el('dl', 'ds-info-keys');
  shortcuts.forEach(([keys, label]) => {
    const dt = el('dt');
    keys.forEach((k) => dt.appendChild(el('kbd', 'ds-kbd', k)));
    list.append(dt, el('dd', null, label));
  });
  const mark = el('span', 'ds-info-icon');
  if (icon) mark.appendChild(icon);
  node.replaceChildren(mark, el('div', 'ds-detail-title', name), el('p', 'ds-info-version', 'Version ' + version),
    ...lines.map((line) => el('p', null, line)), el('div', 'ds-info-heading', 'Shortcuts'), list);
}
return { VERSION, CSS, el, footer, bindTips, hideTip, range, setRange, info };
})();
  const defaults = {
    hideRightColumn: false,
    hideHeader: false,
    ambientMode: false,
    theaterMode: false,
    videoPage: true,
    goonMode: false,
    autoPip: false,
    shakePreview: true,
    shakeSensitivity: 'normal',
    goonAutoHide: false,
    goonAutoHideDelay: 3,
    fontFamily: 'system-ui',
    logoFont: 'site',
    accentColor: '#f97316',
    ambientSpread: 28,
    ambientBlur: 72,
    ambientBrightness: 0.62,
    ambientSaturate: 1.75,
    ambientScale: 1.08,
    goonVideoSize: 90,
    goonActionsScale: 1.1,
    toastGoonOffset: 96,
    plWidth: 380,
    plCollapsed: false,
    plHidden: false,
    plGoonOffset: 96,
    plShowControls: false,
    gridColumns: 0,
    pageMargin: 0,
    headerTopMargin: 20,
    searchBgBlur: 12,
    reducedMotion: false,
    sounds: true,
    debugBlur: false,
    debugBlurPx: 16,
    perPageProfiles: false,
    goonBtnLike: true,
    goonBtnDislike: true,
    goonBtnFavorite: true,
    goonBtnWatchLater: true,
    goonBtnPlaylist: true,
    goonBtnRepost: true,
    goonBtnDownload: true,
    goonBtnReport: true,
    // X-Ray / API
    xrayEnabled: false,
    tpdbToken: '',
    pmvApiKey: '', // PMVHaven API key (pmvh_…) for /user/* endpoints
    xrayHistory: true,
    xrayAutoSpotlight: false,
    xrayShowFlags: true,
    xrayShowSeen: true,
    xrayPillBottom: 70,
    xrayMaxNames: 60,
    xrayConcurrency: 4,
    xrayHitDays: 30,
    xrayMissDays: 2,
    xrayCacheMax: 1500,
    xrayHistoryMax: 500,
    favCue: true,
    favSound: true,
    favFirst: true,
    favOnly: false,
    favBirthdays: true,
    // Metronome
    metroBpm: 100,
    metroPulse: true,
    metroAmbientPulse: false,
    metroVolume: 0.35,
    metroSound: 'click',
    // Session goal (0 = off)
    sessionGoalMin: 0,
    showSessionTimer: false,
  };

  // Maps a setting key to the CSS class suffix used for per-button hiding (goon mode).
  const BTN_TOGGLES = {
    goonBtnLike: 'like',
    goonBtnDislike: 'dislike',
    goonBtnFavorite: 'favorite',
    goonBtnWatchLater: 'watchlater',
    goonBtnPlaylist: 'playlist',
    goonBtnRepost: 'repost',
    goonBtnDownload: 'download',
    goonBtnReport: 'report',
  };

  // Human-readable names for status messages
  const LABELS = {
    hideRightColumn: 'Recommendations',
    hideHeader: 'Header',
    ambientMode: 'Ambient glow',
    theaterMode: 'Theater Mode',
    videoPage: 'New video page',
    goonMode: 'Goon Mode',
    autoPip: 'Auto Picture-in-Picture',
    shakePreview: 'Shake to preview',
    shakeSensitivity: 'Shake sensitivity',
    goonAutoHide: 'Action bar auto-hide',
    goonAutoHideDelay: 'Auto-hide delay',
    fontFamily: 'Font',
    logoFont: 'Logo font',
    accentColor: 'Accent color',
    ambientSpread: 'Ambient spread',
    ambientBlur: 'Ambient blur',
    ambientBrightness: 'Ambient brightness',
    ambientSaturate: 'Ambient saturation',
    ambientScale: 'Ambient scale',
    goonVideoSize: 'Video size',
    goonActionsScale: 'Action buttons scale',
    gridColumns: 'Grid columns',
    plWidth: 'Playlist width',
    plHidden: 'Playlist queue',
    plShowControls: 'Playlist controls',
    pageMargin: 'Page margins',
    headerTopMargin: 'Hidden header margin',
    searchBgBlur: 'Search backdrop blur',
    goonBtnLike: 'Like button',
    goonBtnDislike: 'Dislike button',
    goonBtnFavorite: 'Favorite button',
    goonBtnWatchLater: 'Watch Later button',
    goonBtnPlaylist: 'Playlist button',
    goonBtnRepost: 'Repost button',
    goonBtnDownload: 'Download button',
    goonBtnReport: 'Report button',
    reducedMotion: 'Reduce motion',
    sounds: 'Sound effects',
    debugBlur: 'Debug blur',
    debugBlurPx: 'Debug blur strength',
    perPageProfiles: 'Per-page settings',
    xrayEnabled: 'X-Ray overlay',
    tpdbToken: 'ThePornDB token',
    pmvApiKey: 'PMVHaven API key',
    xrayHistory: 'Watched-video history',
    xrayAutoSpotlight: 'Auto-open spotlight',
    xrayShowFlags: 'Country flags',
    xrayShowSeen: 'Watched videos on card',
    xrayPillBottom: 'Pill height',
    xrayMaxNames: 'Names per video',
    xrayConcurrency: 'Parallel lookups',
    xrayHitDays: 'Keep found performers',
    xrayMissDays: 'Keep misses',
    xrayCacheMax: 'Cache size limit',
    xrayHistoryMax: 'History size limit',
    favCue: 'Favorite cue on video',
    favSound: 'Heartbeat sound on the cue',
    favFirst: 'Favorites first',
    favOnly: 'Auto-open only for favorites',
    favBirthdays: 'Birthday reminders',
    metroBpm: 'Metronome BPM',
    metroPulse: 'Metronome edge pulse',
    metroAmbientPulse: 'Metronome ambient pulse',
    metroVolume: 'Metronome volume',
    metroSound: 'Metronome sound',
    sessionGoalMin: 'Session goal',
    showSessionTimer: 'Session timer on screen',
  };

  const SEARCH_HISTORY_KEY = 'searchHistory';
  const SEARCH_HISTORY_MAX = 20;

  const settings = {};

  // Per-page profiles: these keys are stored separately for video and playlist pages (when enabled)
  const PROFILE_KEYS = [
    'hideRightColumn', 'hideHeader', 'theaterMode', 'goonMode', 'goonAutoHide',
    'goonVideoSize', 'goonActionsScale', 'goonAutoHideDelay', 'toastGoonOffset',
    'goonBtnLike', 'goonBtnDislike', 'goonBtnFavorite', 'goonBtnWatchLater',
    'goonBtnPlaylist', 'goonBtnRepost', 'goonBtnDownload', 'goonBtnReport',
    'plWidth', 'plCollapsed', 'plHidden', 'plGoonOffset', 'plShowControls',
    'gridColumns', 'pageMargin', 'headerTopMargin',
  ];

  /** 'video', 'playlist' or null (other pages). */
  const pageProfile = () =>
    /^\/playlists(\/|$)/.test(location.pathname) ? 'playlist' :
    /^\/video(\/|$)/.test(location.pathname) ? 'video' : null;

  let activeProfile = null;

  /** Storage key for a setting: scoped to the page profile when profiles are on. */
  const profileStoreKey = (key, profile = activeProfile) =>
    profile && settings.perPageProfiles && PROFILE_KEYS.includes(key) ? `${profile}:${key}` : key;

  /** Loads global settings, then the current page's profile values on top (when enabled). */
  function loadSettings() {
    activeProfile = pageProfile();
    for (const [k, v] of Object.entries(defaults)) {
      settings[k] = GM_getValue(k, v);
    }
    if (settings.perPageProfiles && activeProfile) {
      for (const k of PROFILE_KEYS) {
        settings[k] = GM_getValue(`${activeProfile}:${k}`, settings[k]);
      }
    }
  }
  loadSettings();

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
    html.pmv-debug-blur :is(img, canvas, iframe, [style*="background-image"], [style*="url("]):not(header.header-glass a[href="/"] > img, #pmv-ambient canvas) { filter: blur(var(--pmv-debug-blur)) !important; }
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
  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  /** Quote named fonts; leave CSS generic families unquoted so they keep working. */
  const GENERIC_FONTS = new Set(['system-ui', 'monospace', 'serif', 'sans-serif']);
  function cssFont(name) {
    const n = name || 'system-ui';
    const family = GENERIC_FONTS.has(n) ? n : `"${n}"`;
    return `${family}, system-ui, sans-serif`;
  }

  /** Display formatting for slider values, keyed by setting. */
  const METRO_SOUNDS = [['click', 'Click'], ['wood', 'Wood'], ['hat', 'Hi-hat'], ['beep', 'Beep']];

  const FORMAT = {
    gridColumns: v => (v === 0 ? 'Auto' : String(v)),
    ambientBrightness: v => v.toFixed(2),
    ambientSaturate: v => v.toFixed(2),
    ambientScale: v => v.toFixed(2),
    goonActionsScale: v => v.toFixed(1) + 'x',
    toastGoonOffset: v => Math.round(v) + 'px',
    plWidth: v => Math.round(v) + 'px',
    plGoonOffset: v => Math.round(v) + 'px',
    xrayPillBottom: v => Math.round(v) + 'px',
    xrayMaxNames: v => Math.round(v) + ' names',
    xrayConcurrency: v => Math.round(v) + (Math.round(v) === 1 ? ' request' : ' requests'),
    xrayHitDays: v => Math.round(v) + (Math.round(v) === 1 ? ' day' : ' days'),
    xrayMissDays: v => Math.round(v) + (Math.round(v) === 1 ? ' day' : ' days'),
    xrayCacheMax: v => Math.round(v) + ' lookups',
    xrayHistoryMax: v => Math.round(v) + ' videos',
    goonVideoSize: v => Math.round(v) + '%',
    ambientSpread: v => Math.round(v) + '%',
    goonAutoHideDelay: v => Math.round(v) + 's',
    metroBpm: v => Math.round(v) + ' BPM',
    metroVolume: v => Math.round(Number(v) * 100) + '%',
    sessionGoalMin: v => (Number(v) <= 0 ? 'Off' : Math.round(v) + ' min'),
  };
  const fmt = (key, v) => (FORMAT[key] ? FORMAT[key](Number(v)) : Math.round(Number(v)) + 'px');

  function bothSidebarsHidden() {
    return settings.hideRightColumn || settings.theaterMode || goonActive();
  }

  // ---------------------------------------------------------------------------
  // Goon Mode gating (single source of truth)
  // ---------------------------------------------------------------------------

  /** Goon Mode only applies on video and playlist pages. */
  function isGoonPage() {
    return /^\/(video|playlists|random)(\/|$)/.test(location.pathname);
  }

  /** Goon Mode is on in settings AND the current page allows it. */
  function goonActive() {
    return !!settings.goonMode && isGoonPage();
  }

  // ---------------------------------------------------------------------------
  // Status toast
  // ---------------------------------------------------------------------------

  /** Lucide icon bodies for the settings that get an icon in the toast. */
  // Lucide icons (paths only) — https://lucide.dev/icons/metronome · /trophy
  const METRO_ICON = '<path d="M12 11.4V9.1"/><path d="m12 17 6.59-6.59"/><path d="m15.05 5.7-.218-.691a3 3 0 0 0-5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951-1.31L18.45 16.2"/><circle cx="20" cy="9" r="2"/>';
  const TROPHY_ICON = '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>';

  const TOAST_ICONS = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    goal: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    theaterMode: '<rect width="20" height="12" x="2" y="6" rx="2"/>',
    goonMode: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    debugBlur: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61M2 2l20 20"/>',
    hideHeader: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>',
    hideRightColumn: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
    plHidden: '<path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/><path d="m16 12 5 3-5 3v-6Z"/>',
    metro: METRO_ICON,
    metroBpm: METRO_ICON,
    metroPulse: METRO_ICON,
    metroAmbientPulse: METRO_ICON,
    metroVolume: METRO_ICON,
    metroSound: METRO_ICON,
    sounds: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    shakePreview: '<path d="M2 8 4 10 2 12 4 14 2 16"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect width="8" height="14" x="8" y="5" rx="1"/>',
    autoPip: '<rect width="20" height="14" x="2" y="5" rx="2"/><rect width="8" height="6" x="12" y="11" rx="1"/>',
    achievement: TROPHY_ICON,
  };

  /** Icon for a toast key: an exact icon, else the nearest category, else info. */
  function iconPathsFor(key) {
    if (TOAST_ICONS[key]) return TOAST_ICONS[key];
    if (/^xray/i.test(key)) return TOAST_ICONS.user;
    if (/^fav/i.test(key)) return TOAST_ICONS.heart;
    if (/^session/i.test(key)) return TOAST_ICONS.clock;
    if (/^metro/i.test(key)) return METRO_ICON;
    if (/^ambient/i.test(key)) return TOAST_ICONS.sparkles;
    if (/^accent|preset/i.test(key)) return TOAST_ICONS.palette;
    if (/^goon/i.test(key)) return TOAST_ICONS.goonMode;
    if (/^pl[A-Z]/.test(key)) return TOAST_ICONS.plHidden;
    if (/^font/i.test(key)) return TOAST_ICONS.type;
    return TOAST_ICONS.sliders;
  }

  const TOAST_MS = 3200;
  const UNDO_MS = 6000; // a toast with an Undo button stays longer
  let toastTimer = null;
  let toastLeft = 0;
  let toastSince = 0;

  // Interface sounds: short synthesized tones, the same ones as in Realbooru Enhancer. Off with the "Sound effects" setting.
  // A note is { f: [from Hz, to Hz], t: start offset s, d: length s, g: peak gain, type }.
  const SFX = {
    viewerOpen: [{ f: [300, 620], d: 0.14, g: 0.12 }],
    viewerClose: [{ f: [540, 240], d: 0.12, g: 0.1 }],
    viewerNav: [{ f: [760, 700], d: 0.04, g: 0.05, type: 'triangle' }],
    fav: [{ f: [523, 523], d: 0.09, g: 0.12 }, { f: [784, 784], t: 0.08, d: 0.16, g: 0.12 }],
    unfav: [{ f: [440, 440], d: 0.09, g: 0.1 }, { f: [294, 294], t: 0.08, d: 0.16, g: 0.09 }],
    link: [{ f: [600, 900], d: 0.1, g: 0.1, type: 'triangle' }, { f: [1200, 1200], t: 0.09, d: 0.08, g: 0.06 }],
    cut: [{ f: [900, 300], d: 0.12, g: 0.09, type: 'triangle' }],
    palOpen: [{ f: [420, 520], d: 0.07, g: 0.07 }],
    palClose: [{ f: [500, 380], d: 0.07, g: 0.06 }],
    error: [{ f: [200, 150], d: 0.16, g: 0.1, type: 'triangle' }],
    // Only here: the chime of a key test that worked
    ok: [{ f: [523, 523], d: 0.12, g: 0.07 }, { f: [659, 659], t: 0.09, d: 0.12, g: 0.07 }, { f: [784, 784], t: 0.18, d: 0.12, g: 0.07 }],
  };
  const sfxLast = {};
  function sfx(name) {
    try {
      if (!settings.sounds) return;
      const now = performance.now();
      if (now - (sfxLast[name] ?? -Infinity) < 40) return;
      sfxLast[name] = now;
      const ctx = ensureMetroAudio();
      if (!ctx) return;
      SFX[name].forEach((n) => {
        const t = ctx.currentTime + (n.t || 0);
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = n.type || 'sine';
        o.frequency.setValueAtTime(n.f[0], t);
        if (n.f[1] !== n.f[0]) o.frequency.exponentialRampToValueAtTime(n.f[1], t + n.d);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(n.g, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n.d);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t);
        o.stop(t + n.d + 0.02);
      });
    } catch (_) { /* sound is optional */ }
  }

  /** opts.undo: puts back what the action removed. Adds an Undo button. */
  function showToast(message, iconKey = null, opts = {}) {
    try {
      if (iconKey !== 'achievement' && typeof achSession !== 'undefined') {
        achSession.toastCountSession += 1;
        achSession.quietSec = 0;
      }
    } catch (_) {}
    let el = document.getElementById('pmv-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pmv-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('popover', 'manual');
      // Hovering pauses the countdown; leaving resumes it with the time that was left
      el.addEventListener('pointerenter', () => {
        if (!el.classList.contains('show')) return;
        clearTimeout(toastTimer);
        toastLeft -= Date.now() - toastSince;
      });
      el.addEventListener('pointerleave', () => { if (el.classList.contains('show')) armToast(el); });
      document.documentElement.appendChild(el);
    }

    el.replaceChildren();
    const iconName = iconKey ?? (opts.iconNode ? null : 'info');
    const paths = iconName ? iconPathsFor(iconName) : null;
    if (paths) {
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('width', '16');
      icon.setAttribute('height', '16');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '2');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('stroke-linejoin', 'round');
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = paths;   // static Lucide markup from TOAST_ICONS, not user input
      el.appendChild(icon);
    }
    if (opts.iconNode) {
      // A copy of the button's own icon, resized for the toast
      const node = opts.iconNode;
      node.setAttribute('width', '16');
      node.setAttribute('height', '16');
      node.removeAttribute('style');
      el.appendChild(node);
    }
    el.classList.toggle('pmv-toast-pink', opts.tone === 'pink' || iconKey === 'heart');
    const isError = iconKey === 'alert' || opts.tone === 'error';
    el.classList.toggle('pmv-toast-error', isError);
    if (isError) sfx('error');

    const text = document.createElement('span');
    text.textContent = message;
    const bar = document.createElement('span');
    bar.className = 'pmv-toast-bar';
    el.append(text, bar);
    const ms = opts.undo ? UNDO_MS : TOAST_MS;
    bar.style.animationDuration = ms + 'ms';
    if (opts.undo) {
      const undo = document.createElement('button');
      undo.type = 'button';
      undo.className = 'pmv-toast-undo';
      undo.textContent = 'Undo';
      undo.addEventListener('click', (e) => {
        e.stopPropagation();
        clearTimeout(toastTimer);
        el.classList.remove('show');
        opts.undo();
      }, { once: true });
      text.after(undo);
    }

    // Reopening the popover puts the toast back on top of the top layer
    if (el.showPopover) { try { el.hidePopover(); el.showPopover(); } catch (_) { /* z-index fallback */ } }
    void el.offsetWidth;
    el.classList.add('show');
    toastLeft = ms;
    // A new message under a resting pointer waits for it to leave, like the bar does
    if (el.matches(':hover')) { clearTimeout(toastTimer); toastSince = Date.now(); }
    else armToast(el);
  }

  function armToast(el) {
    toastSince = Date.now();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), Math.max(300, toastLeft));
  }

  /** Human-readable status line for an intentional change. */
  /** Layout toggles read as hidden/shown rather than on/off. */
  const VISIBILITY_KEYS = new Set(['hideHeader', 'hideRightColumn', 'plHidden']);
  function stateText(key, value) {
    if (VISIBILITY_KEYS.has(key)) return value ? 'hidden' : 'shown';
    return `turned ${value ? 'on' : 'off'}`;
  }

  function describeChange(key, value, offKey = null) {
    let msg;
    if (typeof value === 'boolean') {
      msg = `${key === 'hideRightColumn' && vpActive() ? 'Up next' : LABELS[key]} ${stateText(key, value)}`;
    } else if (key === 'metroSound') {
      msg = `${LABELS[key]}: ${(METRO_SOUNDS.find(x => x[0] === value) || [0, value])[1]}`;
    } else if (typeof value === 'string') {
      msg = `${LABELS[key]}: ${value}`;
    } else {
      msg = `${LABELS[key]}: ${fmt(key, value)}`;
    }
    if (offKey) msg += ` · ${LABELS[offKey]} ${stateText(offKey, false)}`;
    return msg;
  }

  /**
   * Save a setting and apply it.
   * notify = false skips the status toast (used for live slider drags).
   */
  function save(key, value, notify = true) {
    if (key === 'goonMode' && value && !isGoonPage()) {
      showToast('Goon Mode works on video and playlist pages only', 'goonMode');
      return;
    }

    settings[key] = value;
    GM_setValue(profileStoreKey(key), value);
    if (key === 'perPageProfiles') loadSettings();

    // Theater and Goon are mutually exclusive
    let offKey = null;
    if (value && (key === 'goonMode' || key === 'theaterMode')) {
      const other = key === 'goonMode' ? 'theaterMode' : 'goonMode';
      if (settings[other]) {
        settings[other] = false;
        GM_setValue(profileStoreKey(other), false);
        offKey = other;
      }
    }

    apply();
    if (palIsOpen() && !PAL.dragging) palRender(true);
    if (key === 'showSessionTimer' || key === 'sessionGoalMin') updateSessionChip();
    if (notify) showToast(describeChange(key, value, offKey), key);

    // Achievement hooks for settings toggles
    try {
      if (key === 'goonMode' && value) flagSet('goonOn', 1);
      if (key === 'theaterMode' && value) flagSet('theaterOn', 1);
      if (key === 'ambientMode' && value) flagSet('ambientOn', 1);
      if (key === 'reducedMotion' && value) flagSet('reducedMotionOn', 1);
      if (key === 'perPageProfiles' && value) flagSet('profilesOn', 1);
      if (key === 'plHidden' && value) flagSet('queueHidden', 1);
      if (key === 'plCollapsed' && value) flagSet('plCollapsed', 1);
      if (key === 'tpdbToken' && value) flagSet('tokenSaved', 1);
      if (key === 'fontFamily' && value && value !== 'system-ui') flagSet('customFont', 1);
      if (key === 'accentColor' && value) noteAccentTried(value);
      if (key === 'metroBpm' && metroRunning) {
        achSession.metroBpmChanged = true;
        noteMetroBpm(value);
      }
      if (goonActive() && settings.hideRightColumn && settings.hideHeader) {
        flagSet('fullVoid', 1);
      }
      evaluateAchievements();
    } catch (_) { /* achievements optional */ }
  }

  // ---------------------------------------------------------------------------
  // Cross-tab sync
  // ---------------------------------------------------------------------------

  /** Settings changed in another tab arrive here with remote = true. */
  function initCrossTabSync() {
    if (typeof GM_addValueChangeListener !== 'function') return;
    for (const key of Object.keys(defaults)) {
      GM_addValueChangeListener(key, (_name, _oldValue, newValue, remote) => {
        if (!remote || newValue === undefined) return;
        if (settings.perPageProfiles && PROFILE_KEYS.includes(key)) return;
        settings[key] = newValue;
        apply();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Goon action bar auto-hide
  // ---------------------------------------------------------------------------

  let goonHideTimer = null;

  function goonAutoHideActive() {
    return goonActive() && !!settings.goonAutoHide;
  }

  function setGoonBarHidden(hidden) {
    document.documentElement.classList.toggle('pmv-goon-bar-hidden', hidden);
  }

  /** Show the bar and (re)start the idle countdown. */
  function wakeGoonBar() {
    if (!goonAutoHideActive()) return;
    setGoonBarHidden(false);
    clearTimeout(goonHideTimer);
    goonHideTimer = setTimeout(hideGoonBarIfIdle, settings.goonAutoHideDelay * 1000);
  }

  function hideGoonBarIfIdle() {
    goonHideTimer = null;
    if (!goonAutoHideActive()) return;
    // Keep the bar up while the pointer rests on it
    const bar = document.getElementById('pmv-goon-actions-host');
    if (bar && bar.matches(':hover')) {
      goonHideTimer = setTimeout(hideGoonBarIfIdle, settings.goonAutoHideDelay * 1000);
      return;
    }
    setGoonBarHidden(true);
  }

  function onUserActivity() {
    if (goonAutoHideActive()) wakeGoonBar();
  }

  // ---------------------------------------------------------------------------
  // Selector health check
  // ---------------------------------------------------------------------------

  /**
   * Each entry is checked only when its scope applies:
   *   'page'  - always
   *   'video' - only when the page contains a <video>
   *   'goon'  - only when Goon Mode is active and the page contains a <video>
   */
  const HEALTH_CHECKS = [
    { label: 'Left sidebar', sel: 'aside.sidebar-container', scope: 'page' },
    { label: 'Main content', sel: 'main.main-content, .main-content', scope: 'page' },
    { label: 'Two-column layout', sel: '.grid.grid-cols-1[class*="grid-cols-[1fr_"]', scope: 'page' },
    { label: 'Header', sel: 'header.header-glass', scope: 'page' },
    { label: 'Video player', sel: '.video-player-container, .hls-player-wrapper, .w-full.bg-black.rounded-lg.overflow-hidden.relative', scope: 'video' },
    { label: 'Goon action bar', test: () => !!document.getElementById('pmv-goon-actions-host'), scope: 'goon' },
  ];

  let healthState = { checkedAt: null, results: [], failing: [] };
  let healthTimer = null;

  function runHealthCheck() {
    const hasVideo = !!document.querySelector('video');
    const results = [];

    for (const c of HEALTH_CHECKS) {
      if (c.scope === 'video' && !hasVideo) continue;
      if (c.scope === 'goon' && !(hasVideo && goonActive())) continue;
      const ok = c.test ? c.test() : !!document.querySelector(c.sel);
      results.push({ label: c.label, ok });
    }

    healthState = {
      checkedAt: new Date(),
      results,
      failing: results.filter(r => !r.ok).map(r => r.label),
    };

    return healthState;
  }

  /** Debounced check so SPA navigation and late-loading content settle first. */
  function scheduleHealthCheck(delay = 2500) {
    clearTimeout(healthTimer);
    healthTimer = setTimeout(() => {
      const state = runHealthCheck();
      if (state.failing.length) {
        console.warn('[PMVHaven Enhancer] Selectors not found:', state.failing.join(', '));
      }
    }, delay);
  }

  // ---------------------------------------------------------------------------
  // Applying settings to the page
  // ---------------------------------------------------------------------------

  /** Tags the playlist panel's parts and mirrors playlist state onto <html>. */
  const CHEVRON_DOWN = 'm6 9 6 6 6-6';
  let plHeadH = 0;
  let plMeasuredAt = 0;
  function syncPlaylistDom() {
    const root = document.documentElement;
    const page = document.querySelector('.playlist-page');
    root.classList.toggle('pmv-pl-page', !!page);
    root.classList.toggle('pmv-pl-collapsed', !!settings.plCollapsed);
    root.classList.toggle('pmv-pl-controls', !!settings.plShowControls);
    root.classList.toggle('pmv-pl-hidden', !!settings.plHidden);
    if (!page) return;

    const grid = page.querySelector(':scope > .min-h-screen > .grid');
    const column = grid && grid.children[1];
    if (!column) return;
    const panel = column.matches('[style*="clamp"]') ? column : (column.querySelector('[style*="clamp"]') || column);
    const h2 = panel.querySelector('h2');
    if (!h2 || !panel.contains(h2)) return;
    panel.dataset.pmv = 'pl-panel';

    // Title row (the click target) sits inside the bordered shell; the shell also holds the
    // stats, Follow, controls, filter and Up Next. The list is the panel's other child.
    const titleRow = h2.closest('.flex.items-start');
    const shell = titleRow && titleRow.parentElement;
    if (!titleRow || !shell || !panel.contains(shell) || shell === panel) return;
    titleRow.dataset.pmv = 'pl-header';
    shell.dataset.pmv = 'pl-shell';
    for (let node = titleRow; node && node !== panel; node = node.parentElement) {
      const parent = node.parentElement;
      if (!parent) break;
      for (const sib of parent.children) if (sib !== node) sib.dataset.pmvBody = '1';
    }

    // Close link (which navigates away) becomes a collapse/expand chevron
    const close = titleRow.querySelector('a[title="Close"], a[title="Collapse"], a[title="Expand"]');
    if (close) {
      const title = settings.plCollapsed ? 'Expand' : 'Collapse';
      if (close.title !== title) close.title = title;
      close.dataset.pmvToggle = '1';
      const path = close.querySelector('svg path');
      if (path && path.getAttribute('d') !== CHEVRON_DOWN) path.setAttribute('d', CHEVRON_DOWN);
    }

    // Collapsed height: from the panel's top edge down to the bottom of the title row,
    // plus the shell's bottom padding and border. Measured at most every 400 ms.
    const now = performance.now();
    if (now - plMeasuredAt > 400) {
      plMeasuredAt = now;
      const pr = panel.getBoundingClientRect();
      const tr = titleRow.getBoundingClientRect();
      const shellCs = getComputedStyle(shell);
      const h = (tr.bottom - pr.top)
        + parseFloat(getComputedStyle(titleRow).marginBottom || 0)
        + parseFloat(shellCs.paddingBottom || 0)
        + parseFloat(shellCs.borderBottomWidth || 0)
        + parseFloat(getComputedStyle(panel).borderBottomWidth || 0);
      const rounded = Math.ceil(h);
      if (rounded > 0 && rounded !== plHeadH) {
        plHeadH = rounded;
        root.style.setProperty('--pmv-pl-head-h', `${rounded}px`);
      }
    }

    // Shuffle / Loop / Auto / Added row: lowest common ancestor of the Shuffle and Added buttons
    const buttons = [...panel.querySelectorAll('button')];
    const shuffle = buttons.find(b => b.textContent.trim() === 'Shuffle');
    const added = buttons.find(b => b.textContent.trim() === 'Added');
    if (shuffle && added) {
      let row = shuffle;
      while (row && !row.contains(added)) row = row.parentElement;
      if (row) row.dataset.pmv = 'pl-controls';
    }
  }

  /** Header click or chevron click toggles the playlist panel; links and buttons in the header keep working. */
  function onPlaylistHeaderClick(e) {
    const header = e.target.closest && e.target.closest('[data-pmv="pl-header"]');
    if (!header) return;
    const hit = e.target.closest('a, button, input, select, textarea, label');
    if (hit && !hit.dataset.pmvToggle) return;
    e.preventDefault();
    e.stopPropagation();
    save('plCollapsed', !settings.plCollapsed, false);
  }

  function applyDebugBlur() {
    const root = document.documentElement;
    root.classList.toggle('pmv-debug-blur', !!settings.debugBlur);
    root.style.setProperty('--pmv-debug-blur', `${Number(settings.debugBlurPx) || 0}px`);
  }
  applyDebugBlur(); // before the page draws, so no picture shows unblurred while it loads

  function apply() {
    const root = document.documentElement;
    const s = settings;

    // Defensive: Theater and Goon never both on (e.g. after a cross-tab race)
    if (s.goonMode && s.theaterMode) s.theaterMode = false;

    applyDebugBlur();

    // CSS variables (single source of truth; the static stylesheet only references them)
    root.style.setProperty('--ds-font', cssFont(s.fontFamily));
    root.style.setProperty('--ds-accent', s.accentColor);
    root.style.setProperty('--pmv-logo-font', logoFont(s.logoFont)[1]);
    root.style.setProperty('--pmv-logo-weight', logoFont(s.logoFont)[2]);
    loadLogoFont(s.logoFont);
    root.style.setProperty('--pmv-amb-spread', `${s.ambientSpread}%`);
    root.style.setProperty('--pmv-amb-blur', `${s.ambientBlur}px`);
    root.style.setProperty('--pmv-amb-bright', s.ambientBrightness);
    root.style.setProperty('--pmv-amb-sat', s.ambientSaturate);
    root.style.setProperty('--pmv-amb-scale', s.ambientScale);
    root.style.setProperty('--goon-actions-scale', s.goonActionsScale);
    root.style.setProperty('--pmv-goon-size', `${s.goonVideoSize}vw`);
    root.style.setProperty('--pmv-page-margin', `${s.pageMargin}px`);
    root.style.setProperty('--pmv-header-margin', `${s.headerTopMargin}px`);
    root.style.setProperty('--pmv-toast-goon-offset', `${s.toastGoonOffset}px`);
    root.style.setProperty('--pmv-pl-width', `${s.plWidth}px`);
    root.style.setProperty('--pmv-pl-goon-offset', `${s.plGoonOffset}px`);
    root.style.setProperty('--ds-blur', `${s.searchBgBlur}px`);

    const cols = Number(s.gridColumns) || 0;
    if (cols > 0) {
      root.style.setProperty('--pmv-grid-cols', String(cols));
      root.classList.add('pmv-grid-override');
    } else {
      root.classList.remove('pmv-grid-override');
    }

    // Layout / mode classes
    const goon = goonActive();
    root.classList.toggle('pmv-hide-right', s.hideRightColumn);
    root.classList.toggle('pmv-hide-header', s.hideHeader);
    root.classList.toggle('pmv-theater-mode', s.theaterMode);
    root.classList.toggle('pmv-goon-mode', goon);
    root.classList.toggle('pmv-both-hidden', bothSidebarsHidden());
    root.classList.toggle('pmv-reduce-motion', !!s.reducedMotion);
    root.classList.toggle('ds-reduce-motion', !!s.reducedMotion);

    // Per-button goon toggles
    for (const [key, suffix] of Object.entries(BTN_TOGGLES)) {
      root.classList.toggle('pmv-no-btn-' + suffix, !s[key]);
    }

    // Goon action bar auto-hide state
    const autoHide = goonAutoHideActive();
    root.classList.toggle('pmv-goon-autohide', autoHide);
    if (!autoHide) {
      clearTimeout(goonHideTimer);
      goonHideTimer = null;
      root.classList.remove('pmv-goon-bar-hidden');
    } else if (!goonHideTimer && !root.classList.contains('pmv-goon-bar-hidden')) {
      wakeGoonBar();
    }

    markGoonActionBar();
    syncAutoPip();
    syncPlaylistDom();
    handleAmbient();
    syncVideoPage(); // last: ambient light puts a box around the player
  }

  // ---------------------------------------------------------------------------
  // Goon mode: locate the native action-button row and tag it for CSS
  // ---------------------------------------------------------------------------

  /**
   * Find the native action-button row and tag it so CSS can float it in goon mode.
   * Live DOM uses titles like "Sign in to download" / "Report Video" / "Like" / etc.
   */
  /** The native action-button row (Like, Download, Report...) on the current page, or null. */
  function findActionBar() {
    const candidates = document.querySelectorAll('div.flex.items-center.gap-2, div.flex.items-center.gap-2.flex-wrap');
    let bar = null;

    // Prefer the row that holds Download / Report / Like action buttons (not player chrome)
    for (const el of candidates) {
      const joined = Array.from(el.querySelectorAll(':scope > button'))
        .map(b => (b.getAttribute('title') || '') + ' ' + (b.textContent || ''))
        .join(' | ');
      if (!/download|report|like|dislike|favorite|watch later|playlist|repost/i.test(joined)) continue;
      // Exclude pure player control clusters
      if (/skip back|skip forward|play\/pause|theater/i.test(joined) && !/download|report|like/i.test(joined)) continue;
      if (el.querySelectorAll(':scope > button').length >= 1) {
        bar = el;
        if (/download|report/i.test(joined)) break;
      }
    }

    // Fallback: any row whose direct child is a Like button
    if (!bar) bar = document.querySelector('div:has(> button[title*="Like"])');
    return bar || null;
  }

  function markGoonActionBar() {
    if (!goonActive()) {
      document.querySelectorAll('#pmv-goon-actions-host').forEach(el => el.removeAttribute('id'));
      document.querySelectorAll('#pmv-goon-actions-shell').forEach(el => el.removeAttribute('id'));
      return;
    }

    if (document.getElementById('pmv-goon-actions-host')) return;

    const bar = findActionBar();
    if (!bar) return;

    bar.id = 'pmv-goon-actions-host';

    // Tag the nearest space-y-4 / border-b ancestor as the shell so hide-rules can spare it
    let shell = bar.parentElement;
    while (shell && shell !== document.body) {
      if (shell.classList && (shell.classList.contains('space-y-4') || /border-b/.test(shell.className || ''))) {
        shell.id = 'pmv-goon-actions-shell';
        break;
      }
      shell = shell.parentElement;
    }
  }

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

  // ---------------------------------------------------------------------------
  // X-Ray (ThePornDB)
  // ---------------------------------------------------------------------------

  // Persistent lookup cache: survives reloads and tabs, so repeat pauses cost no API calls
  const XRAY_CACHE_KEY = 'xrayCache2'; // new key: lookups saved by 3.5.0 lack the photo list
  const XRAY_APPEAR_KEY = 'xrayAppearances';
  const XRAY_PICKS_KEY = 'xrayPicks';
  const XRAY_NAMES_PER_VIDEO = 80;

  const nameKey = (n) => String(n || '').toLowerCase().replace(/\s+/g, ' ').trim();

  /** undefined = not cached or expired · null = cached miss · object = { query, candidates } */
  function xrayCacheGet(key) {
    const entry = GM_getValue(XRAY_CACHE_KEY, {})[key];
    if (!entry || typeof entry.ts !== 'number') return undefined;
    const ttl = entry.data ? (settings.xrayHitDays * 86400000) : (settings.xrayMissDays * 86400000);
    return Date.now() - entry.ts < ttl ? entry.data : undefined;
  }

  function xrayCacheSet(key, data) {
    const now = Date.now();
    const cache = GM_getValue(XRAY_CACHE_KEY, {});
    cache[key] = { data, ts: now };
    const live = Object.keys(cache)
      .filter(k => cache[k] && now - cache[k].ts < (cache[k].data ? (settings.xrayHitDays * 86400000) : (settings.xrayMissDays * 86400000)))
      .sort((a, b) => cache[b].ts - cache[a].ts)
      .slice(0, settings.xrayCacheMax);
    const pruned = {};
    live.forEach(k => { pruned[k] = cache[k]; });
    GM_setValue(XRAY_CACHE_KEY, pruned);
  }

  /** The candidate the user picked for this name, else the best-ranked candidate. */
  function resolvePick(entry, key) {
    if (!entry || !Array.isArray(entry.candidates) || !entry.candidates.length) return null;
    const want = GM_getValue(XRAY_PICKS_KEY, {})[key];
    return entry.candidates.find(c => c.id === want) || entry.candidates[0];
  }

  /** Most performer names read from one video; the rest are ignored. */
  /** Lookups running at once, so a 40-name video does not flood the API. */

  /** Keeps the fields the card shows, trying the field names ThePornDB has used. */
  function mapPerformer(p, queryKey) {
    if (!p || !p.name) return null;
    const images = [];
    const addImage = (u) => {
      const url = typeof u === 'string' ? u : ((u && (u.url || u.src)) || '');
      if (url && !/default|placeholder|missing/i.test(url) && !images.includes(url)) images.push(url);
    };
    [p.face, p.image, p.thumbnail].forEach(addImage);
    (Array.isArray(p.images) ? p.images : []).forEach(addImage);
    (Array.isArray(p.posters) ? p.posters : []).forEach(addImage);
    const extras = p.extras || {};
    const aliases = (Array.isArray(p.aliases) ? p.aliases : [])
      .map(a => (typeof a === 'string' ? a : (a && a.name) || '').trim())
      .filter(Boolean)
      .slice(0, 8);
    const c = {
      id: String(p.id || p._id || p.slug || p.name),
      slug: p.slug || null,
      name: p.name,
      image: images[0] || null,
      images: images.slice(0, 15),
      aliases,
      bio: p.bio || p.biography || extras.bio || null,
      birthday: p.birthday || extras.birthday || null,
      birthplace: p.birthplace || extras.birthplace || null,
      nationality: p.nationality || extras.nationality || null,
      scenes: Number(p.scenes_count || extras.scenes_count) || null,
    };
    const lower = c.name.toLowerCase();
    c.matchKind = lower === queryKey ? 'exact' : aliases.some(a => a.toLowerCase() === queryKey) ? 'alias' : 'guess';
    return c;
  }

  const COUNTRY_CODES = {
    'united states': 'us', usa: 'us', american: 'us', 'united kingdom': 'gb', uk: 'gb', british: 'gb',
    israel: 'il', israeli: 'il',
    england: 'gb', english: 'gb', canada: 'ca', canadian: 'ca', germany: 'de', german: 'de',
    france: 'fr', french: 'fr', italy: 'it', italian: 'it', spain: 'es', spanish: 'es',
    japan: 'jp', japanese: 'jp', czech: 'cz', 'czech republic': 'cz', hungary: 'hu', hungarian: 'hu',
    poland: 'pl', polish: 'pl', russia: 'ru', russian: 'ru', ukraine: 'ua', ukrainian: 'ua',
    netherlands: 'nl', dutch: 'nl', belgium: 'be', belgian: 'be', brazil: 'br', brazilian: 'br',
    colombia: 'co', colombian: 'co', mexico: 'mx', mexican: 'mx', argentina: 'ar', argentinian: 'ar',
    argentine: 'ar', sweden: 'se', swedish: 'se', denmark: 'dk', danish: 'dk', norway: 'no', norwegian: 'no',
    finland: 'fi', finnish: 'fi', australia: 'au', australian: 'au', 'new zealand': 'nz',
    china: 'cn', chinese: 'cn', 'south korea': 'kr', korea: 'kr', korean: 'kr', thailand: 'th', thai: 'th',
    philippines: 'ph', filipino: 'ph', romania: 'ro', romanian: 'ro', portugal: 'pt', portuguese: 'pt',
    austria: 'at', austrian: 'at', switzerland: 'ch', swiss: 'ch', ireland: 'ie', irish: 'ie',
    greece: 'gr', greek: 'gr', 'puerto rico': 'pr', 'dominican republic': 'do', cuba: 'cu', cuban: 'cu',
    india: 'in', indian: 'in',
  };

  function flagCode(nationality) {
    const k = String(nationality || '').toLowerCase().trim();
    if (/^[a-z]{2}$/.test(k)) return k;
    return COUNTRY_CODES[k] || null;
  }

  function parseBirthday(s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(s || ''));
    if (m) return { y: +m[1], m: +m[2] - 1, d: +m[3] };
    const dt = new Date(s);
    return isNaN(dt) ? null : { y: dt.getFullYear(), m: dt.getMonth(), d: dt.getDate() };
  }

  function ageFrom(bday) {
    const b = parseBirthday(bday);
    if (!b) return null;
    const now = new Date();
    let age = now.getFullYear() - b.y;
    if (now.getMonth() < b.m || (now.getMonth() === b.m && now.getDate() < b.d)) age--;
    return age >= 0 && age < 120 ? age : null;
  }

  function daysUntilBirthday(bday) {
    const b = parseBirthday(bday);
    if (!b) return null;
    const today = new Date();
    const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    let next = new Date(t0.getFullYear(), b.m, b.d);
    if (next < t0) next = new Date(t0.getFullYear() + 1, b.m, b.d);
    return Math.round((next - t0) / 86400000);
  }

  function formatBirthday(bday) {
    const b = parseBirthday(bday);
    if (!b) return String(bday);
    return new Date(b.y, b.m, b.d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // Watched-video history — API-backed (same video object shape as search results)
  const HISTORY_ID_RE = /[a-f0-9]{20,}/i;
  const historyFetchInflight = new Map(); // key → Promise
  const historyPendingNames = new Map(); // storeKey → string[]

  function historyTitle(e) {
    const t = String((e && e.title) || '').trim();
    return t || null;
  }

  /** Merge one site watch-history row into local store (keeps local enrichment). */
  function mergeRemoteHistoryItem(item) {
    const v = (item && item.video) || item;
    if (!v || !v._id) return;
    const key = historyStoreKey(v._id);
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const prev = store[key] || {};
    const watchedAt = item && item.watchedAt ? Date.parse(item.watchedAt) : 0;
    const ts = Math.max(prev.ts || 0, watchedAt || 0, Date.now() * 0);
    const progress = item && item.progress != null ? item.progress : prev.watchProgress;
    const url = prev.url || videoPathFromApi(v) || ('/video/' + (v.oldId || v._id));
    store[key] = {
      _id: v._id,
      oldId: v.oldId || prev.oldId || null,
      title: v.title || prev.title || '',
      thumbnailUrl: v.thumbnailUrl || prev.thumbnailUrl || null,
      previewUrl: v.previewUrl || prev.previewUrl || null,
      duration: v.duration || prev.duration || null,
      uploader: v.uploader || v.uploaderUsername || prev.uploader || null,
      uploaderUsername: v.uploaderUsername || prev.uploaderUsername || null,
      uploaderAvatarUrl: v.uploaderAvatarUrl || prev.uploaderAvatarUrl || null,
      uploadDate: v.uploadDate || prev.uploadDate || null,
      views: v.views != null ? v.views : prev.views,
      likes: v.likes != null ? v.likes : prev.likes,
      dislikes: v.dislikes != null ? v.dislikes : prev.dislikes,
      tags: Array.isArray(v.tags) && v.tags.length ? v.tags : (prev.tags || []),
      allTagsKeyword: v.allTagsKeyword != null ? v.allTagsKeyword : (prev.allTagsKeyword || null),
      starsTags: Array.isArray(v.starsTags) && v.starsTags.length ? v.starsTags : (prev.starsTags || []),
      music: Array.isArray(v.music) && v.music.length ? v.music : (prev.music || []),
      musicTags: Array.isArray(v.musicTags) && v.musicTags.length ? v.musicTags : (prev.musicTags || []),
      watchProgress: progress,
      url,
      thumb: v.thumbnailUrl || prev.thumb || null,
      performers: prev.performers || [],
      ts: ts || prev.ts || Date.now(),
      fromSite: true,
    };
    // prune
    const pruned = {};
    Object.keys(store)
      .sort((x, y) => (store[y].ts || 0) - (store[x].ts || 0))
      .slice(0, settings.xrayHistoryMax)
      .forEach(k => { pruned[k] = store[k]; });
    GM_setValue(XRAY_APPEAR_KEY, pruned);
  }

  /** Pull site GET /user/watch-history and merge into local history. */
  function fetchSiteWatchHistory(page = 1, limit = 100) {
    return siteApiFetch('/api/user/watch-history?page=' + page + '&limit=' + limit)
      .then(j => {
        const list = Array.isArray(j && j.data) ? j.data
          : (Array.isArray(j && j.videos) ? j.videos : []);
        list.forEach(mergeRemoteHistoryItem);
        return {
          count: list.length,
          hasNext: !!(j && j.pagination && (j.pagination.hasNext || (j.pagination.page < j.pagination.totalPages))),
        };
      });
  }

  /** Watched videos with API metadata, newest first. */
  function historyEntries() {
    return Object.values(GM_getValue(XRAY_APPEAR_KEY, {}))
      .filter(e => e && e._id && e.title && (e.url || e.thumbnailUrl))
      .sort((x, y) => (y.ts || 0) - (x.ts || 0));
  }

  /** /video/slug_{id} or /playlists/{id}?index=N — null for /random and unknown pages. */
  function parseWatchContext() {
    if (/^\/random(\/|$)/i.test(location.pathname)) return null;

    const videoPath = location.pathname.match(/^\/video\/([^/]+)/i);
    if (videoPath) {
      const slug = videoPath[1];
      const m = slug.match(/_([a-f0-9]{20,})$/i);
      if (m) return { kind: 'video', videoId: m[1], slug };
      // Fallback: whole segment if it looks like a bare id
      if (HISTORY_ID_RE.test(slug)) return { kind: 'video', videoId: slug, slug };
      return null;
    }

    const pl = location.pathname.match(/^\/playlists\/([a-f0-9]{20,})/i);
    if (pl) {
      const params = new URLSearchParams(location.search || '');
      const raw = params.get('index');
      const index = raw != null && raw !== '' && !Number.isNaN(Number(raw)) ? Math.max(0, parseInt(raw, 10)) : 0;
      return { kind: 'playlist', playlistId: pl[1], index };
    }
    return null;
  }

  /** PMVHaven API fetch. Session cookie + optional Bearer pmvApiKey (required for /user/*). */
  function siteApiFetch(path, opts = {}) {
    const headers = Object.assign({ Accept: 'application/json' }, opts.headers || {});
    const key = String(settings.pmvApiKey || '').trim();
    if (key && opts.auth !== false) headers.Authorization = 'Bearer ' + key;
    // JSON body (or empty JSON for POST/DELETE) needs Content-Type or the API rejects the payload
    const sendingBody = !opts.noBody && opts.method && opts.method !== 'GET';
    if (sendingBody && !headers['Content-Type'] && !headers['content-type']) {
      headers['Content-Type'] = 'application/json';
    }
    return fetch('https://pmvhaven.com' + path, {
      credentials: 'include',
      method: opts.method || 'GET',
      headers,
      body: opts.noBody ? null : (opts.body != null ? opts.body : (sendingBody ? '{}' : undefined)),
    }).then(async r => {
      const text = await r.text();
      let data = null;
      if (text) {
        try { data = JSON.parse(text); } catch (_) { data = text; }
      }
      if (!r.ok) {
        const msg = (data && (data.message || data.statusMessage)) || ('HTTP ' + r.status);
        const err = new Error(msg);
        err.status = r.status;
        err.data = data;
        throw err;
      }
      // 204 / empty 200 bodies are success (Watch Later POST/DELETE)
      if (r.status === 204 || text === '') return data;
      return data;
    });
  }

  function fetchVideoById(id) {
    return siteApiFetch('/api/videos/' + encodeURIComponent(id)).then(j => {
      const data = j && (j.data || j.video || j);
      return data && data._id ? data : null;
    });
  }

  /** Resolve the clip at playlist index via paginated videoDetails (valid-only order). */
  function fetchPlaylistVideoAtIndex(playlistId, index) {
    const limit = 50;
    const page = Math.floor(index / limit) + 1;
    const local = index % limit;
    return siteApiFetch(
      '/api/playlists/' + encodeURIComponent(playlistId) + '?page=' + page + '&limit=' + limit
    ).then(j => {
      const vd = (j && j.data && j.data.videoDetails) || [];
      return vd[local] || null;
    });
  }

  function historyStoreKey(videoId) {
    return 'vid:' + videoId;
  }

  function videoPathFromApi(v) {
    if (!v || !v._id) return null;
    const slug = String(v.title || 'video')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'video';
    return '/video/' + slug + '_' + (v.oldId || v._id);
  }

  /** Merge API video object + performers into the history store (search-result shaped). */
  function persistHistoryVideo(v, performerNames = []) {
    if (!v || !v._id || !settings.xrayHistory) return;
    const key = historyStoreKey(v._id);
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const prev = store[key] || {};

    const pending = historyPendingNames.get(key) || [];
    const merged = new Map();
    [...(prev.performers || []), ...pending, ...performerNames].forEach(n => {
      if (n) merged.set(nameKey(n), n);
    });

    store[key] = {
      // Core search-result fields used by the palette detail pane
      _id: v._id,
      oldId: v.oldId || prev.oldId || null,
      title: v.title || prev.title || '',
      thumbnailUrl: v.thumbnailUrl || prev.thumbnailUrl || null,
      previewUrl: v.previewUrl || prev.previewUrl || null,
      duration: v.duration || prev.duration || null,
      uploader: v.uploader || v.uploaderUsername || prev.uploader || null,
      uploaderUsername: v.uploaderUsername || prev.uploaderUsername || null,
      uploaderAvatarUrl: v.uploaderAvatarUrl || v.uploaderAvatar || prev.uploaderAvatarUrl || null,
      uploadDate: v.uploadDate || prev.uploadDate || null,
      views: v.views != null ? v.views : prev.views,
      likes: v.likes != null ? v.likes : prev.likes,
      dislikes: v.dislikes != null ? v.dislikes : prev.dislikes,
      tags: Array.isArray(v.tags) ? v.tags : (prev.tags || []),
      allTagsKeyword: v.allTagsKeyword != null ? v.allTagsKeyword : (prev.allTagsKeyword || null),
      starsTags: Array.isArray(v.starsTags) ? v.starsTags : (Array.isArray(v.starTags) ? v.starTags : (prev.starsTags || [])),
      // API Video.music: [{ artist, song }] — keep structured; musicTags is legacy fallback
      music: Array.isArray(v.music) ? v.music : (prev.music || []),
      musicTags: Array.isArray(v.musicTags) ? v.musicTags : (prev.musicTags || []),
      watchProgress: v.watchProgress != null ? v.watchProgress : prev.watchProgress,
      // History-specific
      url: videoPathFromApi(v) || prev.url || null,
      thumb: v.thumbnailUrl || prev.thumb || null,
      performers: [...merged.values()].slice(0, XRAY_NAMES_PER_VIDEO),
      ts: Date.now(),
    };

    const pruned = {};
    Object.keys(store)
      .sort((x, y) => (store[y].ts || 0) - (store[x].ts || 0))
      .slice(0, settings.xrayHistoryMax)
      .forEach(k => { pruned[k] = store[k]; });
    GM_setValue(XRAY_APPEAR_KEY, pruned);
    historyPendingNames.delete(key);
    flagSet('xrayVideosRecorded', Object.keys(pruned).length);
    console.log('[PMV X-Ray] Watched history (API):', store[key].title, '→', store[key].performers);
  }

  /**
   * Fetch canonical video metadata from the site API and save history.
   * Video pages: /api/videos/{id from URL}.
   * Playlists: /api/playlists/{id}?page=… → videoDetails[local index].
   */
  function saveHistoryEntry(performerNames = []) {
    if (!settings.xrayHistory) return;
    const ctx = parseWatchContext();
    if (!ctx) return;

    // Stash performers immediately so a later/inflight fetch still merges them
    const stashKey = ctx.kind === 'video'
      ? historyStoreKey(ctx.videoId)
      : ('pl:' + ctx.playlistId + ':' + ctx.index);
    if (performerNames && performerNames.length) {
      const prev = historyPendingNames.get(stashKey) || [];
      const seen = new Set(prev.map(nameKey));
      const next = prev.slice();
      performerNames.forEach(n => {
        const k = nameKey(n);
        if (k && !seen.has(k)) { seen.add(k); next.push(n); }
      });
      historyPendingNames.set(stashKey, next);
    }

    const inflightKey = stashKey;
    if (historyFetchInflight.has(inflightKey)) {
      // Chain another merge when the in-flight request finishes
      historyFetchInflight.get(inflightKey).then(v => {
        if (v) {
          const names = historyPendingNames.get(historyStoreKey(v._id)) || historyPendingNames.get(stashKey) || performerNames;
          persistHistoryVideo(v, names);
        }
      }).catch(() => {});
      return;
    }

    const req = (ctx.kind === 'video'
      ? fetchVideoById(ctx.videoId)
      : fetchPlaylistVideoAtIndex(ctx.playlistId, ctx.index)
    ).then(v => {
      historyFetchInflight.delete(inflightKey);
      if (!v) {
        console.warn('[PMV X-Ray] History API: no video for', ctx);
        return null;
      }
      // Move pending names onto the canonical vid: key
      const fromStash = historyPendingNames.get(stashKey) || [];
      historyPendingNames.delete(stashKey);
      const vidKey = historyStoreKey(v._id);
      if (fromStash.length) {
        const cur = historyPendingNames.get(vidKey) || [];
        historyPendingNames.set(vidKey, [...cur, ...fromStash]);
      }
      persistHistoryVideo(v, performerNames);
      return v;
    }).catch(err => {
      historyFetchInflight.delete(inflightKey);
      console.warn('[PMV X-Ray] History API failed', err && err.message ? err.message : err);
      return null;
    });

    historyFetchInflight.set(inflightKey, req);
  }

  /** Live X-Ray result: saves the video with the performers found. */
  function recordAppearance(performerNames) {
    saveHistoryEntry(performerNames);
    // X-Ray finds are not "recently searched": they only feed the Found filter
  }

  /** When a video starts: pull API metadata + any cached performer matches. */
  function recordWatchedFromCache() {
    const names = extractCandidateNames()
      .map(n => resolvePick(xrayCacheGet(nameKey(n)), nameKey(n)))
      .filter(Boolean)
      .map(c => c.name);
    saveHistoryEntry(names);
  }

  /** No-op kept so older init call sites stay safe. */
  function ensureHistoryTitleObserver() {}

  function tpdbFetch(path) {
    return new Promise((resolve, reject) => {
      if (!settings.tpdbToken) return reject(new Error('No ThePornDB token set'));
      GM_xmlhttpRequest({
        method: 'GET',
        url: 'https://api.theporndb.net' + path,
        headers: {
          'Authorization': 'Bearer ' + settings.tpdbToken.trim(),
          'Accept': 'application/json',
        },
        onload(res) {
          if (res.status >= 200 && res.status < 300) {
            try { resolve(JSON.parse(res.responseText)); }
            catch (e) { reject(e); }
          } else {
            reject(new Error('TPDB HTTP ' + res.status));
          }
        },
        onerror: reject,
        ontimeout: () => reject(new Error('TPDB timeout')),
      });
    });
  }

  /** Cached or live lookup for one parsed name. Returns the chosen candidate with its alternatives attached. */
  async function lookupPerformer(name) {
    const key = nameKey(name);
    if (!key) return null;

    const withMeta = (entry) => {
      const hit = resolvePick(entry, key);
      return hit ? { ...hit, queryKey: key, candidates: entry.candidates } : null;
    };

    const cached = xrayCacheGet(key);
    if (cached !== undefined) {
      const hit = withMeta(cached);
      if (hit) flagInc('xrayCacheHits');
      console.log('[PMV X-Ray] Cache hit (no API call):', JSON.stringify(name), hit ? '→ ' + hit.name : '→ no match');
      return hit;
    }

    console.log('[PMV X-Ray] Cache miss, fetching from ThePornDB:', JSON.stringify(name));
    try {
      const res = await tpdbFetch('/performers?q=' + encodeURIComponent(name) + '&per_page=8');
      const list = res.data || [];
      console.log(`[PMV X-Ray] ThePornDB returned ${list.length} result(s) for ${JSON.stringify(name)}:`, list.map(p => p.name));
      if (list[0]) console.log('[PMV X-Ray] First record (raw, for field mapping):', list[0]);

      const rank = { exact: 0, alias: 1, guess: 2 };
      const candidates = list
        .map(p => mapPerformer(p, key))
        .filter(Boolean)
        .sort((a, b) => rank[a.matchKind] - rank[b.matchKind])
        .slice(0, 8);
      const entry = candidates.length ? { query: name, candidates } : null;
      xrayCacheSet(key, entry);

      const hit = entry ? withMeta(entry) : null;
      if (hit) flagInc('xrayPerformersSeen');
      console.log('[PMV X-Ray] Result for', JSON.stringify(name), '→', hit
        ? { name: hit.name, matchKind: hit.matchKind, hasImage: !!hit.image, nationality: hit.nationality, birthday: hit.birthday }
        : 'no match');
      return hit;
    } catch (err) {
      // Failures are not cached, so the next pause retries
      console.warn('[PMV X-Ray] Lookup failed for', JSON.stringify(name), '-', err.message);
      return null;
    }
  }

  // The description's "Models" row: exact path first, then a looser match if the layout shifts
  const MODELS_SELECTOR = '#__nuxt > div > div.flex.transition-all.duration-300 > main > div > div.min-h-screen > div > div > div > div.space-y-4.min-w-0 > div:nth-child(6) > div.rounded-xl.p-4.border.border-\\[\\#2A2A2A\\].bg-\\[\\#121212\\].space-y-3 > div:nth-child(3)';

  /** Keeps only something that looks like a person's name; rejects URLs, paths and junk. */
  function cleanName(raw) {
    const n = String(raw || '')
      .replace(/\s+/g, ' ')
      .replace(/^[\s,;:|•\-–]+|[\s,;:|•\-–]+$/g, '')
      .trim();
    if (n.length < 2 || n.length > 40) return null;
    if (/https?|www\.|[\/\\:@]/i.test(n)) return null;   // URLs and paths are not names
    if (!/^\p{L}[\p{L}'\- ]*$/u.test(n)) return null;     // letters, apostrophes, hyphens and spaces only
    return n;
  }

  /** Names from the Models field: the text of each performer link (never its href). */
  function modelNames() {
    // The exact path can land on another row after a site change, so it must carry the "Models" label too
    const isModels = el => el?.querySelector(':scope > span')?.textContent?.trim() === 'Models';
    const exactEl = document.querySelector(MODELS_SELECTOR);
    const exact = isModels(exactEl) ? exactEl : null;
    const rows = exact ? [exact] : [...document.querySelectorAll('div.flex.items-center.gap-2.flex-wrap')]
      .filter(isModels);
    console.log('[PMV X-Ray] Models field:', exact ? 'found by exact selector' : rows.length ? 'found by fallback match' : 'not found');

    const names = [];
    for (const row of rows) {
      console.log('[PMV X-Ray] Models field text:', JSON.stringify(row.textContent.replace(/\s+/g, ' ').trim()));
      row.querySelectorAll('a').forEach(a => {
        const raw = (a.querySelector('.truncate') || a).textContent;
        const name = cleanName(raw);
        console.log('[PMV X-Ray]   link text', JSON.stringify(raw), '→', name ? JSON.stringify(name) : 'rejected');
        if (name && !names.includes(name)) names.push(name);
      });
    }
    return names;
  }

  const XRAY_MANUAL_KEY = 'xrayManual';

  function manualNamesFor(key) {
    return key ? (GM_getValue(XRAY_MANUAL_KEY, {})[key] || []) : [];
  }

  function setManualNames(key, list) {
    const all = GM_getValue(XRAY_MANUAL_KEY, {});
    if (list.length) all[key] = list;
    else delete all[key];
    GM_setValue(XRAY_MANUAL_KEY, all);
  }

  /** Performer names for this video: the Models tags, plus any added by hand for this video. */
  function extractCandidateNames() {
    const tagNames = modelNames();
    const manual = manualNamesFor(currentVideoKey());
    const names = [];
    [...tagNames, ...manual].forEach(n => {
      if (n && !names.some(x => nameKey(x) === nameKey(n))) names.push(n);
    });
    console.log(`[PMV X-Ray] Parsed ${names.length} name(s) (tags ${tagNames.length}, added by hand ${manual.length}):`, names);
    return names.slice(0, settings.xrayMaxNames);
  }

  let xrayOverlay = null;
  let xrayRequestId = 0;
  let xrayState = { performers: [], index: 0, bio: false, wrong: false, key: null };

  const xel = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const initialsOf = (name) => String(name || '?').split(/\s+/).slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase();
  const photosOf = (p) => (p.images && p.images.length ? p.images : (p.image ? [p.image] : []));

  /** Runs fn over items with at most `limit` in flight; results keep the input order. */
  async function mapLimit(items, limit, fn) {
    const out = new Array(items.length);
    let next = 0;
    const worker = async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return out;
  }

  /** Small round photo (pill, thumbnails, candidates); initials when there is no picture. */
  function avatarEl(p, cls) {
    const box = xel('span', cls);
    const url = photosOf(p)[0];
    if (!url) {
      box.textContent = initialsOf(p.name);
      return box;
    }
    const img = document.createElement('img');
    img.src = url;
    img.alt = '';
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); box.textContent = initialsOf(p.name); };
    box.appendChild(img);
    return box;
  }

  /** Several nationalities can be typed with commas, slashes, & or +: "Israeli, American". */
  function natTokens(nat) {
    return String(nat || '').split(/\s*(?:,|\/|&|\+)\s*/).map(t => t.trim()).filter(Boolean);
  }

  function natOverrides() { return GM_getValue('xrayNatOverrides', {}); }

  /** The nationality to show: the user's edit if there is one, else the site's. */
  function natOf(p) {
    const o = natOverrides()[nameKey(p.name)];
    if (o) return o;
    return p.nationality || null;
  }

  function setNatOverride(name, value) {
    const m = natOverrides();
    const k = nameKey(name);
    if (value) m[k] = value; else delete m[k];
    GM_setValue('xrayNatOverrides', m);
  }

  function flagImg(label, code, cls) {
    const img = document.createElement('img');
    img.className = cls;
    img.alt = String(label);
    img.dataset.tip = String(label);
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => img.replaceWith(xel('span', cls + ' pmv-xr-code', code.toUpperCase()));
    img.src = 'https://flagcdn.com/w40/' + code + '.png';
    return img;
  }

  /** One flag per recognised nationality (flagcdn.com); the code shows if an image cannot load. */
  function flagsEl(nationality, cls) {
    if (!settings.xrayShowFlags) return [];
    const seen = new Set();
    const out = [];
    natTokens(nationality).forEach(t => {
      const code = flagCode(t);
      if (code && !seen.has(code)) { seen.add(code); out.push(flagImg(t, code, cls)); }
    });
    return out;
  }

  function flagEl(nationality, cls) {
    return flagsEl(nationality, cls)[0] || null;
  }

  /** Long-press a nationality to correct it for this model. Empty input or Reset returns to the site's value. */
  function openNatEditor(name, current) {
    closeNatEditor();
    const wrap = document.createElement('div');
    wrap.id = 'pmv-nat-edit';
    const box = document.createElement('div');
    box.className = 'pmv-nat-box';
    const title = document.createElement('div');
    title.className = 'pmv-nat-title';
    title.textContent = 'Nationality · ' + name;
    const hint = document.createElement('div');
    hint.className = 'pmv-nat-hint';
    hint.textContent = 'Separate several with commas, e.g. Israeli, American. Each known country gets a flag.';
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 80;
    input.value = current || '';
    input.placeholder = 'Nationality';
    const acts = document.createElement('div');
    acts.className = 'pmv-nat-acts';
    const mk = (label, cls) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      if (cls) b.className = cls;
      return b;
    };
    const cancel = mk('Cancel');
    const reset = mk('Reset');
    const save = mk('Save', 'pri');
    const commit = () => {
      const v = input.value.replace(/\s+/g, ' ').trim();
      setNatOverride(name, v);
      closeNatEditor();
      refreshNatViews();
    };
    cancel.addEventListener('click', closeNatEditor);
    reset.addEventListener('click', () => { setNatOverride(name, ''); closeNatEditor(); refreshNatViews(); });
    save.addEventListener('click', commit);
    input.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter') commit();
      else if (e.key === 'Escape') closeNatEditor();
    });
    wrap.addEventListener('mousedown', e => { if (e.target === wrap) closeNatEditor(); });
    acts.appendChild(reset);
    acts.appendChild(cancel);
    acts.appendChild(save);
    box.appendChild(title);
    box.appendChild(hint);
    box.appendChild(input);
    box.appendChild(acts);
    wrap.appendChild(box);
    document.documentElement.appendChild(wrap);
    input.focus();
    input.select();
  }

  function closeNatEditor() {
    const el = document.getElementById('pmv-nat-edit');
    if (el) el.remove();
  }

  function refreshNatViews() {
    if (document.getElementById('pmv-xray')) {
      try { renderXraySpotlight(); } catch (e) { /* closed mid-edit */ }
    }
    if (PAL.list) palRender(true);
  }

  /** Main photo at 3:4 with prev/next and a counter. Click opens the full-size view. */
  function photoStage(p, anim = 0) {
    const urls = photosOf(p);
    const stage = xel('div', 'pmv-xr-photo');
    if (!urls.length) {
      stage.appendChild(xel('span', 'pmv-xr-initials', initialsOf(p.name)));
      return stage;
    }
    const idx = Math.min(p.photo || 0, urls.length - 1);
    const img = document.createElement('img');
    img.alt = p.name;
    img.referrerPolicy = 'no-referrer';
    img.src = urls[idx];
    if (anim) img.classList.add(anim > 0 ? 'pmv-xr-slide-in-r' : 'pmv-xr-slide-in-l');
    img.onerror = () => {
      // Drop the broken picture and move to the next one
      const bad = urls.indexOf(img.src);
      if (bad >= 0) urls.splice(bad, 1);
      p.photo = 0;
      renderXraySpotlight();
    };
    stage.appendChild(img);
    if (urls.length > 1) {
      const step = (d) => (e) => {
        e.stopPropagation();
        p.photo = (idx + d + urls.length) % urls.length;
        xrayState.animPhoto = d;
        renderXraySpotlight();
      };
      const prev = icoBtn('pmv-xr-nav prev', 'left');
      prev.setAttribute('aria-label', 'Previous picture');
      prev.addEventListener('click', step(-1));
      const next = icoBtn('pmv-xr-nav next', 'right');
      next.setAttribute('aria-label', 'Next picture');
      next.addEventListener('click', step(1));
      stage.append(prev, next, xel('span', 'pmv-xr-counter', (idx + 1) + ' / ' + urls.length));
    }
    return stage;
  }

  function setXrayNote(msg) {
    if (!xrayOverlay) return;
    const note = xrayOverlay.querySelector('.pmv-xr-note');
    note.textContent = msg || '';
    note.classList.toggle('show', !!msg);
  }

  function renderXrayPill() {
    if (!xrayOverlay) return;
    const pill = xrayOverlay.querySelector('.pmv-xr-pill');
    const list = xrayState.performers;
    pill.textContent = '';
    if (!list.length) {
      pill.hidden = !xrayState.done;
      if (!xrayState.done) return;
      pill.classList.add('prompt');
      pill.setAttribute('aria-label', 'Add a model by hand');
      const prompt = xel('span', 'pmv-xr-pill-text');
      prompt.appendChild(xel('b', null, 'No models found'));
      prompt.appendChild(xel('small', null, xrayState.reason === 'tags' ? 'Add manually?' : 'No match found'));
      const plus = xel('span', 'pmv-xr-plus');
      plus.appendChild(palIcon('plus', 18));
      pill.append(plus, prompt);
      return;
    }
    pill.classList.remove('prompt');
    pill.hidden = false;
    const stack = xel('span', 'pmv-xr-stack');
    list.slice(0, 3).forEach((p, i) => {
      const a = avatarEl(p, 'pmv-xr-avatar');
      if (i) a.style.marginLeft = '-12px';
      a.style.zIndex = String(3 - i);
      stack.appendChild(a);
    });
    const label = list.length === 1 ? 'performer' : 'performers';
    const text = xel('span', 'pmv-xr-pill-text');
    text.appendChild(xel('b', null, list.length + ' ' + label));
    text.appendChild(xel('small', null, 'X-RAY'));
    pill.append(stack, text);
    pill.setAttribute('aria-label', 'Show ' + list.length + ' ' + label);
  }

  function ensureXrayOverlay() {
    // Attach inside the player so it scales with goon / ambient
    const host = document.getElementById('pmv-ambient-host')
      || document.querySelector('.video-player-container, .hls-player-wrapper, .w-full.bg-black.rounded-lg.overflow-hidden.relative');
    if (!host) return null;

    const cs = getComputedStyle(host);
    if (cs.position === 'static') host.style.position = 'relative';

    let el = document.getElementById('pmv-xray');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pmv-xray';
      el.innerHTML = '<button type="button" class="pmv-xr-pill" hidden></button>'
        + '<div class="pmv-xr-note" role="status"></div>'
        + '<div class="pmv-fav-corner"></div>'
        + '<div class="pmv-fav-cue" role="button" tabindex="0" hidden></div>'
        + '<div class="pmv-xr-scrim"></div>'
        + '<div class="pmv-xr-card" role="dialog" aria-label="Performer spotlight"></div>'
        + '';
      el.querySelector('.pmv-xr-pill').addEventListener('click', openXraySpotlight);
      const cueEl = el.querySelector('.pmv-fav-cue');
      cueEl.addEventListener('click', e => {
        if (e.target.closest('.pmv-fav-x')) { dismissFavCue(); return; }
        openFavoriteSpotlight();
      });
      cueEl.addEventListener('keydown', e => {
        if (e.target === cueEl && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openFavoriteSpotlight(); }
      });
      el.querySelector('.pmv-xr-scrim').addEventListener('click', closeXraySpotlight);
      host.appendChild(el);
    } else if (el.parentElement !== host) {
      host.appendChild(el);
    }
    host.classList.add('pmv-xr-host');
    const box = host.matches('.w-full.bg-black.rounded-lg.overflow-hidden.relative') ? host
      : (host.querySelector(':scope > .w-full.bg-black.rounded-lg.overflow-hidden.relative') || host);
    box.classList.add('pmv-xr-box');
    document.documentElement.style.setProperty('--pmv-xr-bottom', (Number(settings.xrayPillBottom) || 70) + 'px');
    xrayOverlay = el;
    return el;
  }

  function xrayIsOpen() {
    return !!(xrayOverlay && xrayOverlay.classList.contains('spotlight'));
  }

  function openXraySpotlight() {
    if (!xrayOverlay) return;
    xrayState.manual = null;
    if (!xrayState.performers.length) {
      if (xrayState.done) openXrayManual();
      return;
    }
    xrayState.index = 0;
    xrayState.bio = false;
    xrayState.wrong = false;
    if (!xrayIsOpen()) sfx('viewerOpen');
    xrayOverlay.classList.add('spotlight');
    if (!flagGet('xraySpotlight', 0)) { flagSet('xraySpotlight', 1); evaluateAchievements(); }
    renderXraySpotlight();
  }

  function closeXraySpotlight() {
    if (xrayIsOpen()) sfx('viewerClose');
    if (xrayOverlay) xrayOverlay.classList.remove('spotlight');
  }

  /** Saves the user's pick for this name so every later lookup returns it. */
  function pickCandidate(cand) {
    const idx = xrayState.index;
    const p = xrayState.performers[idx];
    if (!p || !p.queryKey) return;
    const picks = GM_getValue(XRAY_PICKS_KEY, {});
    picks[p.queryKey] = cand.id;
    GM_setValue(XRAY_PICKS_KEY, picks);
    xrayState.performers[idx] = { ...cand, queryKey: p.queryKey, candidates: p.candidates };
    xrayState.wrong = false;
    xrayState.bio = false;
    console.log('[PMV X-Ray] Picked', cand.name, 'for', JSON.stringify(p.queryKey));
    flagInc('xrayPicks');
    evaluateAchievements();
    renderXrayPill();
    renderXraySpotlight();
  }

  /** Card the spotlight renders into: the palette's right pane when it shows a model, else the overlay. */
  let xrayPaneCard = null;

  /** Heart tooltip: the private note when there is one. */
  function favHeartTitle(name) {
    const fav = favoritesMap()[nameKey(name)];
    if (!fav) return 'Add to favorites';
    return fav.note || 'Remove from favorites';
  }

  function refreshFavHearts() {
    document.querySelectorAll('[data-fav-name]').forEach(h => {
      const t = favHeartTitle(h.dataset.favName);
      h.dataset.tip = t;
      h.setAttribute('aria-label', t);
    });
    DS.hideTip();
  }

  /** Private-note editor: a styled card. Opened by holding a favorite's name. */
  let noteEditTarget = null;
  const NOTE_LIMIT = 280;

  function ensureNoteEditor() {
    let el = document.getElementById('pmv-note-editor');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'pmv-note-editor';
    el.innerHTML = '<div class="pmv-ne-card" role="dialog" aria-modal="true" aria-label="Private note">'
      + '<div class="pmv-ne-head">'
      + '<div class="pmv-ne-badge">' + FAV_HEART + '</div>'
      + '<div class="pmv-ne-who"><div class="pmv-ne-name"></div><div class="pmv-ne-sub">Private note · stays on this device</div></div>'
      + '<button type="button" class="pmv-ne-x" aria-label="Close">' + palSvg('x', 16) + '</button>'
      + '</div>'
      + '<textarea class="pmv-ne-input" rows="4" maxlength="' + NOTE_LIMIT + '" placeholder="Why she is a favorite, scenes to rewatch, tags…"></textarea>'
      + '<div class="pmv-ne-foot">'
      + '<span class="pmv-ne-count"></span>'
      + '<div class="pmv-ne-actions"><button type="button" class="pmv-ne-btn ghost">Cancel</button><button type="button" class="pmv-ne-btn primary">Save</button></div>'
      + '</div></div>';
    const ta = el.querySelector('.pmv-ne-input');
    ta.addEventListener('input', updateNoteCount);
    el.addEventListener('click', e => { if (e.target === el) closeNoteEditor(); });
    el.querySelector('.pmv-ne-x').addEventListener('click', closeNoteEditor);
    el.querySelector('.ghost').addEventListener('click', closeNoteEditor);
    el.querySelector('.primary').addEventListener('click', saveNoteEditor);
    el.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); saveNoteEditor(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeNoteEditor(); }
    });
    document.documentElement.appendChild(el);
    return el;
  }

  function updateNoteCount() {
    const el = document.getElementById('pmv-note-editor');
    if (!el) return;
    const n = el.querySelector('.pmv-ne-input').value.length;
    const c = el.querySelector('.pmv-ne-count');
    c.textContent = n + ' / ' + NOTE_LIMIT;
    c.classList.toggle('warn', n > NOTE_LIMIT - 30);
  }

  function openNoteEditor(name) {
    const fav = favoritesMap()[nameKey(name)];
    if (!fav) return;
    noteEditTarget = name;
    const el = ensureNoteEditor();
    document.documentElement.appendChild(el);
    el.querySelector('.pmv-ne-name').textContent = name;
    const ta = el.querySelector('.pmv-ne-input');
    ta.value = fav.note || '';
    updateNoteCount();
    el.classList.add('open');
    ta.focus();
    ta.select();
  }

  function closeNoteEditor() {
    const el = document.getElementById('pmv-note-editor');
    if (el) el.classList.remove('open');
    noteEditTarget = null;
  }

  function saveNoteEditor() {
    if (!noteEditTarget) return closeNoteEditor();
    const el = document.getElementById('pmv-note-editor');
    const val = el.querySelector('.pmv-ne-input').value;
    setFavoriteNote(noteEditTarget, val);
    closeNoteEditor();
    refreshFavHearts();
  }

  /** Shared tooltip. Any element with data-tip shows it after 400ms of mouse hover or on keyboard focus. */
  DS.bindTips('data-tip');

  function bindLongPress(el, fn, ms = 600) {
    let timer = null;
    const clear = () => { clearTimeout(timer); timer = null; };
    el.addEventListener('pointerdown', () => { clear(); timer = setTimeout(() => { timer = null; fn(); }, ms); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, clear));
  }

  /** Shared performer info for the Spotlight and the palette model view:
   *  facts with birthday chip, bio with Read more, and the favorite note. */
  function buildPerformerInfo(container, p, name) {
    const key = nameKey(name);
    const facts = xel('div', 'pmv-xr-facts');
    const age = ageFrom(p.birthday);
    const ageBox = xel('div');
    ageBox.appendChild(xel('div', 'pmv-xr-label', 'Age'));
    ageBox.appendChild(xel('div', 'pmv-xr-age', age != null ? String(age) : '—'));
    const days = daysUntilBirthday(p.birthday);
    if (days != null && days <= 30) {
      ageBox.appendChild(xel('span', 'pmv-xr-chip', days === 0 ? 'Birthday today' : 'Birthday in ' + days + (days === 1 ? ' day' : ' days')));
    }
    facts.appendChild(ageBox);
    if (p.birthday || p.birthplace) {
      const born = xel('div');
      born.appendChild(xel('div', 'pmv-xr-label', 'Born'));
      if (p.birthday) born.appendChild(xel('div', 'pmv-xr-kv', formatBirthday(p.birthday)));
      if (p.birthplace) born.appendChild(xel('div', 'pmv-xr-kv-sub', p.birthplace));
      facts.appendChild(born);
    }
    if (p.scenes != null) {
      const sc = xel('div');
      sc.appendChild(xel('div', 'pmv-xr-label', 'Scenes'));
      sc.appendChild(xel('div', 'pmv-xr-kv', String(p.scenes)));
      facts.appendChild(sc);
    }
    container.appendChild(facts);

    if (p.bio) {
      const bio = xel('div', 'pmv-xr-bio clamp', p.bio);
      container.appendChild(bio);
      if (p.bio.length > 160) {
        const more = xel('button', 'pmv-xr-more', 'Read more');
        more.type = 'button';
        more.addEventListener('click', () => {
          const clamped = bio.classList.toggle('clamp');
          more.textContent = clamped ? 'Read more' : 'Show less';
          if (!clamped) { flagSet('xrayBioMore', 1); evaluateAchievements(); }
        });
        container.appendChild(more);
      }
    }

    const fav = favoritesMap()[key];
    const d = fav && settings.favBirthdays ? daysUntilBirthday(fav.birthday) : null;
    if (d != null && d <= 7) {
      container.appendChild(xel('span', 'pmv-fav-bday', d === 0 ? 'Birthday today' : 'Birthday in ' + d + (d === 1 ? ' day' : ' days')));
    }
  }

  /** Also in: other watched videos with this performer, as a strip with arrows.
   *  opts.current = true (Spotlight): skip the video being watched and feed the achievement counter. */
  function buildAlsoIn(container, name, opts = {}) {
    const key = nameKey(name);
    const here = location.pathname;
    const all = historyEntries()
      .filter(e => (e.performers || []).some(n => nameKey(n) === key) || String(e.title || '').toLowerCase().includes(key))
      .filter(e => !opts.current || String(e.url || '').replace(/^https?:\/\/[^/]+/, '') !== here)
      .sort((x, y) => (y.ts || 0) - (x.ts || 0));
    if (opts.current && all.length > flagGet('xrayMaxSeen', 0)) { flagSet('xrayMaxSeen', all.length); evaluateAchievements(); }
    if (!all.length) return;

    const head = xel('div', 'pmv-pal-also-head');
    head.appendChild(xel('div', 'pmv-xr-label', 'Also in'));
    const prev = xel('button', 'pmv-pal-also-arrow', '‹');
    const next = xel('button', 'pmv-pal-also-arrow', '›');
    prev.type = 'button';
    next.type = 'button';
    head.append(prev, next);
    container.appendChild(head);

    const row = xel('div', 'pmv-pal-also-row');
    const win = xel('div', 'pmv-pal-also');
    const track = xel('div', 'pmv-pal-also-track');
    all.forEach(e => {
      const cell = xel('div', 'pmv-pal-also-cell');
      const box = xel('div', 'box');
      const src = e.thumbnailUrl || e.thumb;
      if (src) {
        const im = document.createElement('img');
        im.alt = '';
        im.src = src;
        im.addEventListener('error', () => im.remove());
        box.appendChild(im);
      }
      cell.addEventListener('click', () => palGo('https://pmvhaven.com' + (e.url || videoPathFromApi(e) || '')));
      cell.append(box, xel('div', 't', historyTitle(e) || e.title || ''), xel('div', 'a', e.uploader || e.uploaderUsername || ''));
      track.appendChild(cell);
    });
    win.appendChild(track);
    const sync = () => {
      const max = win.scrollWidth - win.clientWidth;
      prev.disabled = win.scrollLeft <= 2;
      next.disabled = win.scrollLeft >= max - 2;
      win.classList.toggle('end', next.disabled);
    };
    const step = (d) => {
      const cell = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      win.scrollBy({ left: d * ((cell ? cell.offsetWidth : 0) + gap), behavior: 'smooth' });
    };
    prev.addEventListener('click', (ev) => { ev.stopPropagation(); step(-1); });
    next.addEventListener('click', (ev) => { ev.stopPropagation(); step(1); });
    win.addEventListener('scroll', sync, { passive: true });
    row.appendChild(win);
    container.appendChild(row);
    requestAnimationFrame(sync);
  }

  function renderXraySpotlight() {
    const card = xrayPaneCard || (xrayOverlay && xrayOverlay.querySelector('.pmv-xr-card'));
    if (!card) return;
    const list = xrayState.performers;
    const p = list[xrayState.index];
    const keepBody = card.querySelector('.pmv-xr-body');
    const keepThumbs = card.querySelector('.pmv-xr-thumbs');
    const keep = { body: keepBody ? keepBody.scrollTop : 0, thumbs: keepThumbs ? keepThumbs.scrollLeft : 0, thumbsTop: keepThumbs ? keepThumbs.scrollTop : 0 };
    card.textContent = '';
    if (!p) return;

    // Left: photos, flag, switcher
    const animPhoto = xrayState.animPhoto || 0;
    const animPerf = xrayState.animPerf || 0;
    xrayState.animPhoto = 0;
    xrayState.animPerf = 0;
    const side = xel('div', 'pmv-xr-side');
    side.appendChild(photoStage(p, animPhoto));
    const favHeart = xel('button', 'pmv-fav-heart' + (favoritesMap()[nameKey(p.name)] ? ' on' : ''));
    favHeart.type = 'button';
    favHeart.dataset.tip = favHeartTitle(p.name);
    favHeart.setAttribute('aria-label', favHeart.dataset.tip);
    favHeart.innerHTML = FAV_HEART;
    favHeart.addEventListener('click', () => { toggleFavorite(p); favHeart.dataset.tip = favHeartTitle(p.name); });
    favHeart.dataset.favName = p.name;
    side.appendChild(favHeart);
    const portraitFlag = flagEl(natOf(p), 'pmv-xr-flag');
    if (portraitFlag) side.appendChild(portraitFlag);
    if (list.length > 1) {
      const wrap = xel('div', 'pmv-xr-thumbs-wrap');
      const scroller = xel('div', 'pmv-xr-thumbs');
      const go = (d) => {
        const next = Math.max(0, Math.min(list.length - 1, xrayState.index + d));
        if (next === xrayState.index) return;
        xrayState.index = next;
        sfx('viewerNav');
        flagInc('xrayArrowSteps');
        evaluateAchievements();
        xrayState.animPerf = Math.sign(d);
        xrayState.bio = false;
        xrayState.wrong = false;
        renderXraySpotlight();
      };
      list.forEach((q, i) => {
        const t = avatarEl(q, 'pmv-xr-avatar pmv-xr-thumb' + (i === xrayState.index ? ' on' : ''));
        t.dataset.tip = q.name;
        if (isFavorite(q.name)) t.classList.add('is-fav');
        t.addEventListener('click', () => go(i - xrayState.index));
        scroller.appendChild(t);
      });
      const prevBtn = icoBtn('pmv-xr-tarrow prev', 'left', 14);
      prevBtn.setAttribute('aria-label', 'Previous performer');
      prevBtn.disabled = xrayState.index === 0;
      prevBtn.addEventListener('click', () => go(-1));
      const nextBtn = icoBtn('pmv-xr-tarrow next', 'right', 14);
      nextBtn.setAttribute('aria-label', 'Next performer');
      nextBtn.disabled = xrayState.index === list.length - 1;
      nextBtn.addEventListener('click', () => go(1));
      wrap.append(prevBtn, scroller, nextBtn);
      side.appendChild(wrap);
      // Centre the selected performer in the row
      const sel = scroller.children[xrayState.index];
      if (sel) {
        scroller.scrollLeft = sel.offsetLeft - scroller.clientWidth / 2 + sel.offsetWidth / 2;
        scroller.scrollTop = sel.offsetTop - scroller.clientHeight / 2 + sel.offsetHeight / 2;
      }
    }

    // Right: details
    const body = xel('div', 'pmv-xr-body');

    const head = xel('div', 'pmv-xr-head');
    const titles = xel('div', 'pmv-xr-titles');
    const nameEl = xel('div', 'pmv-xr-name', p.name);
    bindLongPress(nameEl, () => openNoteEditor(p.name));
    titles.appendChild(nameEl);
    const sub = xel('div', 'pmv-xr-sub');
    const natNow = natOf(p);
    if (natNow) {
      const natHit = xel('span', 'pmv-nat-hit');
      natHit.appendChild(xel('span', null, natNow));
      bindLongPress(natHit, () => openNatEditor(p.name, natNow));
      sub.appendChild(natHit);
    }
    const matchText = { exact: 'Exact match', alias: 'Alias match', guess: 'Best guess' }[p.matchKind] || 'Match';
    sub.appendChild(xel('span', 'pmv-xr-match ' + p.matchKind, matchText));
    titles.appendChild(sub);
    head.appendChild(titles);
    const close = icoBtn('pmv-xr-close', 'x');
    close.setAttribute('aria-label', 'Close spotlight');
    close.addEventListener('click', closeXraySpotlight);
    head.appendChild(close);
    body.appendChild(head);

    buildPerformerInfo(body, p, p.name);

    if (p.aliases && p.aliases.length) {
      const chips = xel('div', 'pmv-xr-chips');
      p.aliases.slice(0, 6).forEach(a => chips.appendChild(xel('span', null, a)));
      body.appendChild(chips);
    }

    if (settings.xrayHistory && settings.xrayShowSeen) buildAlsoIn(body, p.name, { current: true });

    // Wrong person: pick another ThePornDB candidate
    if (xrayState.wrong) {
      const others = (p.candidates || []).filter(c => c.id !== p.id);
      const wrap = xel('div', 'pmv-xr-cands');
      wrap.appendChild(xel('div', 'pmv-xr-label', others.length ? 'Pick the right one' : 'No other matches on ThePornDB'));
      others.forEach(c => {
        const row = xel('button', 'pmv-xr-cand');
        row.type = 'button';
        row.appendChild(avatarEl(c, 'pmv-xr-avatar pmv-xr-cand-img'));
        const t = xel('span', 'pmv-xr-cand-text');
        t.appendChild(xel('b', null, c.name));
        const bits = [natOf(c), c.birthday ? String(c.birthday).slice(0, 4) : null].filter(Boolean).join(' · ');
        t.appendChild(xel('small', null, bits || 'No details on file'));
        row.appendChild(t);
        row.addEventListener('click', () => pickCandidate(c));
        wrap.appendChild(row);
      });
      body.appendChild(wrap);
    }

    // Footer
    const foot = xel('div', 'pmv-xr-foot');
    const more = xel('button', 'pmv-xr-btn primary', 'More videos');
    more.type = 'button';
    more.dataset.tip = 'Browse videos with ' + p.name;
    more.addEventListener('click', () => {
      hideXray();
      openFloatSearch();
      openModelView(p.name, photosOf(p)[0] || p.image || null);
    });
    foot.append(more);
    if ((p.candidates || []).length > 1) {
      const wrong = xel('button', 'pmv-xr-link', xrayState.wrong ? 'Cancel' : 'Wrong person?');
      wrong.type = 'button';
      wrong.addEventListener('click', () => { xrayState.wrong = !xrayState.wrong; renderXraySpotlight(); });
      foot.appendChild(wrong);
    }
    const missing = xel('button', 'pmv-xr-link', 'Missing a model?');
    missing.type = 'button';
    missing.addEventListener('click', openXrayManual);
    foot.appendChild(missing);
    body.appendChild(foot);

    card.append(side, body);
    body.scrollTop = animPerf ? 0 : keep.body;
    const scrollerNow = card.querySelector('.pmv-xr-thumbs');
    if (scrollerNow) { scrollerNow.scrollLeft = keep.thumbs; scrollerNow.scrollTop = keep.thumbsTop; }
  }

  async function showXray() {
    if (!settings.xrayEnabled) return;
    if (!settings.tpdbToken) {
      showToast('Add a ThePornDB token in palette Settings first', 'alert');
      return;
    }

    const video = document.querySelector('video');
    if (!video || !video.paused) return;

    const overlay = ensureXrayOverlay();
    if (!overlay) return;

    const reqId = ++xrayRequestId;
    xrayState = { performers: [], index: 0, bio: false, wrong: false, key: currentVideoKey() };
    overlay.classList.remove('spotlight');
    overlay.classList.add('show');
    setXrayShade(true);
    renderXrayPill();
    setXrayNote('Looking up performers…');

    const names = extractCandidateNames();
    if (!names.length) {
      if (reqId === xrayRequestId) {
        setXrayNote('');
        xrayState.done = true;
        xrayState.reason = 'tags';
        renderXrayPill();
        try { flagSet('xrayEmpty', 1); evaluateAchievements(); } catch (_) {}
      }
      return;
    }

    let done = 0;
    const results = await mapLimit(names, settings.xrayConcurrency, async (n) => {
      const r = await lookupPerformer(n);
      if (reqId === xrayRequestId) setXrayNote(`Looking up performers… ${++done} / ${names.length}`);
      return r;
    });
    if (reqId !== xrayRequestId) return; // superseded, or the video started again

    const seen = new Set();
    const unique = [];
    for (const p of results) {
      if (!p) continue;
      const k = nameKey(p.name);
      if (seen.has(k)) continue;
      seen.add(k);
      unique.push(p);
    }

    sortFavsFirst(unique);
    if (unique.length > 1 && isFavorite(unique[0].name)) flagSet('favFrontRow', 1);
    if (unique.length > 1 && unique.every(p => isFavorite(p.name))) flagSet('favFullHouse', 1);
    if (!unique.length) {
      setXrayNote('');
      xrayState.done = true;
      xrayState.reason = 'match';
      renderXrayPill();
      try { flagSet('xrayEmpty', 1); evaluateAchievements(); } catch (_) {}
      return;
    }

    try {
      flagSet('xraySuccess', 1);
      if (unique.length >= 3) flagSet('xrayCast3', 1);
      flagSet('xrayMaxCast', Math.max(flagGet('xrayMaxCast', 0), unique.length));
      const countries = new Set(flagGet('xrayCountries', []));
      unique.forEach(p => natTokens(natOf(p)).map(flagCode).forEach(c => { if (c) countries.add(c); }));
      flagSet('xrayCountries', [...countries]);
      if (unique.some(p => { const d = daysUntilBirthday(p.birthday); return d != null && d <= 7; })) flagSet('xrayBirthdaySoon', 1);
      evaluateAchievements();
    } catch (_) {}

    xrayState.performers = unique;
    xrayState.done = true;
    setXrayNote('');
    renderXrayPill();
    recordAppearance(unique.map(p => p.name));
    if (settings.xrayAutoSpotlight && (!settings.favOnly || unique.some(p => isFavorite(p.name)))) openXraySpotlight();
    console.log(`[PMV X-Ray] Showing ${unique.length} performer(s) from ${names.length} name(s):`, unique.map(p => p.name));
  }

  /** Shade under the seekbar: on while X-Ray is up; CSS also shows it with the player controls. */
  function setXrayShade(on) {
    document.querySelectorAll('.pmv-xr-box').forEach(b => b.classList.toggle('pmv-xr-shade-on', !!on));
  }

  /** Downloads lookups, watched history and picks as one JSON file. */
  function exportXrayData() {
    const data = {
      exportedAt: new Date().toISOString(),
      version: VERSION,
      cache: GM_getValue(XRAY_CACHE_KEY, {}),
      appearances: GM_getValue(XRAY_APPEAR_KEY, {}),
      picks: GM_getValue(XRAY_PICKS_KEY, {}),
      favorites: GM_getValue(XRAY_FAV_KEY, {}),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pmv-xray-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('X-Ray data exported', 'download');
  }

  /** Manual add, in the spotlight: 1 type, 2 search, 3 results, 4 match. */
  function openXrayManual() {
    if (!xrayOverlay) return;
    xrayState.manual = { step: 1, query: '', results: [], picked: null, error: '' };
    xrayOverlay.classList.add('spotlight');
    renderXrayManual();
  }

  function closeXrayManual() {
    xrayState.manual = null;
    if (xrayState.performers.length) renderXraySpotlight();
    else closeXraySpotlight();
  }

  async function searchXrayManual() {
    const m = xrayState.manual;
    if (!m) return;
    if (!settings.tpdbToken) {
      m.error = 'Add a ThePornDB token in palette Settings first';
      m.step = 1;
      return renderXrayManual();
    }
    m.step = 2;
    m.error = '';
    renderXrayManual();
    const hit = await lookupPerformer(m.query);
    if (xrayState.manual !== m) return;
    m.results = hit ? (hit.candidates && hit.candidates.length ? hit.candidates : [hit]) : [];
    m.step = 3;
    renderXrayManual();
  }

  function removeXrayManualName(i) {
    const key = currentVideoKey();
    const list = manualNamesFor(key).slice();
    if (!(i >= 0 && i < list.length)) return;
    list.splice(i, 1);
    setManualNames(key, list);
    renderXrayManual();
  }

  /** Saves the match the same way Wrong person? does, and adds the name to this video. */
  function confirmXrayManual() {
    const m = xrayState.manual;
    const c = m && m.picked;
    if (!c) return;
    const key = nameKey(m.query);
    const picks = GM_getValue(XRAY_PICKS_KEY, {});
    picks[key] = c.id;
    GM_setValue(XRAY_PICKS_KEY, picks);
    const videoKey = currentVideoKey();
    const list = manualNamesFor(videoKey);
    if (videoKey && !list.some(n => nameKey(n) === key)) setManualNames(videoKey, [...list, m.query]);
    const hit = { ...c, queryKey: key, candidates: m.results };
    xrayState.performers = [...xrayState.performers.filter(p => p.queryKey !== key), hit];
    xrayState.index = xrayState.performers.length - 1;
    xrayState.manual = null;
    xrayState.done = true;
    xrayState.bio = false;
    xrayState.wrong = false;
    flagInc('xrayPicks');
    evaluateAchievements();
    renderXrayPill();
    renderXraySpotlight();
    showToast('Added ' + c.name, 'user');
  }

  function renderXrayManual() {
    if (!xrayOverlay) return;
    const m = xrayState.manual;
    const card = xrayOverlay.querySelector('.pmv-xr-card');
    if (!m || !card) return;
    card.textContent = '';
    const wrap = xel('div', 'pmv-xr-manual');

    const head = xel('div', 'pmv-xr-manual-head');
    head.appendChild(xel('div', 'pmv-xr-manual-title', 'Add a model by hand'));
    const close = xel('button', 'pmv-xr-link', 'Close');
    close.type = 'button';
    close.addEventListener('click', closeXrayManual);
    head.appendChild(close);
    wrap.appendChild(head);

    const bar = xel('div', 'pmv-xr-steps');
    ['Type', 'Search', 'Results', 'Match'].forEach((label, i) => {
      const cls = m.step === i + 1 ? ' on' : (m.step > i + 1 ? ' done' : '');
      bar.appendChild(xel('span', 'pmv-xr-step' + cls, (i + 1) + ' · ' + label));
    });
    wrap.appendChild(bar);

    if (m.step === 1) {
      const row = xel('div', 'pmv-xr-manual-in');
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'pmv-xr-input';
      input.placeholder = 'Performer name';
      input.maxLength = 60;
      input.value = m.query || '';
      const go = xel('button', 'pmv-xr-btn primary', 'Search');
      go.type = 'button';
      const run = () => {
        m.query = input.value.replace(/\s+/g, ' ').trim();
        if (!m.query) { m.error = 'Type a name first'; return renderXrayManual(); }
        searchXrayManual();
      };
      go.addEventListener('click', run);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } });
      row.append(input, go);
      wrap.appendChild(row);
      wrap.appendChild(xel('div', 'pmv-xr-hint', 'Type the name as ThePornDB spells it. You pick the right person from the results.'));
      if (m.error) wrap.appendChild(xel('div', 'pmv-xr-err', m.error));
      const added = manualNamesFor(currentVideoKey());
      if (added.length) {
        wrap.appendChild(xel('div', 'pmv-xr-label', 'Added for this video'));
        const chips = xel('div', 'pmv-xr-chips');
        added.forEach((n, i) => {
          const chip = xel('span', 'pmv-xr-chip', n);
          const rm = icoBtn('pmv-xr-link', 'x', 12);
          rm.setAttribute('aria-label', 'Remove ' + n);
          rm.addEventListener('click', () => removeXrayManualName(i));
          chip.appendChild(rm);
          chips.appendChild(chip);
        });
        wrap.appendChild(chips);
        wrap.appendChild(xel('div', 'pmv-xr-hint', 'Saved for this video. Changes apply on the next pause.'));
      }
      setTimeout(() => input.focus(), 0);
    } else if (m.step === 2) {
      wrap.appendChild(xel('div', 'pmv-xr-hint', 'Searching ThePornDB for “' + m.query + '”…'));
    } else if (m.step === 3) {
      if (!m.results.length) {
        wrap.appendChild(xel('div', 'pmv-xr-hint', 'No results for “' + m.query + '”.'));
      } else {
        wrap.appendChild(xel('div', 'pmv-xr-label', m.results.length + (m.results.length === 1 ? ' result' : ' results') + ' · pick the right one'));
        const list = xel('div', 'pmv-xr-cands');
        m.results.forEach(c => {
          const row = xel('button', 'pmv-xr-cand');
          row.type = 'button';
          row.appendChild(avatarEl(c, 'pmv-xr-avatar pmv-xr-cand-img'));
          const txt = xel('span', 'pmv-xr-cand-text');
          txt.appendChild(xel('b', null, c.name));
          const bits = [natOf(c), c.birthday ? String(c.birthday).slice(0, 4) : null].filter(Boolean).join(' · ');
          txt.appendChild(xel('small', null, bits || 'No details on file'));
          row.appendChild(txt);
          row.addEventListener('click', () => { m.picked = c; m.step = 4; renderXrayManual(); });
          list.appendChild(row);
        });
        wrap.appendChild(list);
      }
      const again = xel('button', 'pmv-xr-link', 'Try another name');
      again.type = 'button';
      again.addEventListener('click', () => { m.step = 1; m.results = []; renderXrayManual(); });
      wrap.appendChild(again);
    } else if (m.step === 4 && m.picked) {
      const c = m.picked;
      const match = xel('div', 'pmv-xr-match');
      match.appendChild(avatarEl(c, 'pmv-xr-avatar pmv-xr-match-img'));
      const txt = xel('div', 'pmv-xr-match-text');
      txt.appendChild(xel('b', null, c.name));
      const bits = [natOf(c), c.birthday ? String(c.birthday).slice(0, 4) : null, c.scenes ? c.scenes + ' scenes' : null].filter(Boolean).join(' · ');
      txt.appendChild(xel('small', null, bits || 'No details on file'));
      txt.appendChild(xel('small', null, 'Matched for “' + m.query + '”'));
      match.appendChild(txt);
      wrap.appendChild(match);
      const actions = xel('div', 'pmv-xr-manual-actions');
      const ok = xel('button', 'pmv-xr-btn primary', 'Confirm match');
      ok.type = 'button';
      ok.addEventListener('click', confirmXrayManual);
      const back = xel('button', 'pmv-xr-link', 'Back to results');
      back.type = 'button';
      back.addEventListener('click', () => { m.step = 3; m.picked = null; renderXrayManual(); });
      actions.append(ok, back);
      wrap.appendChild(actions);
    }
    card.appendChild(wrap);
  }

  const XRAY_FAV_KEY = 'xrayFavorites';
  const FAV_HEART = '<svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
  let favState = null; // { key, performers, favs } for the video on screen

  function favoritesMap() { return GM_getValue(XRAY_FAV_KEY, {}); }
  function isFavorite(name) { return !!favoritesMap()[nameKey(name)]; }
  function favCount() { return Object.keys(favoritesMap()).length; }
  function favNotesCount() { const m = favoritesMap(); return Object.keys(m).filter(k => String(m[k].note || '').trim()).length; }
  function favBirthdaySoon() {
    return Object.values(favoritesMap()).some(f => { const d = daysUntilBirthday(f.birthday); return d != null && d <= 7; });
  }
  function favVideoCount() {
    const fav = new Set(Object.keys(favoritesMap()));
    const appear = GM_getValue(XRAY_APPEAR_KEY, {});
    return Object.keys(appear).filter(k => (appear[k].performers || []).some(n => fav.has(nameKey(n)))).length;
  }
  function sortFavsFirst(list) {
    if (settings.favFirst) list.sort((a, b) => Number(isFavorite(b.name)) - Number(isFavorite(a.name)));
  }

  function addFavorite(p) {
    const favs = favoritesMap();
    const k = nameKey(p.name);
    favs[k] = { name: p.name, slug: p.slug || null, birthday: p.birthday || null, image: p.image || null,
      images: (p.images || []).slice(0, 3), note: '', added: Date.now() };
    GM_setValue(XRAY_FAV_KEY, favs);
    if ((flagGet('favUnfav', []) || []).includes(k)) flagSet('favRefav', 1);
    sfx('fav');
    showToast('Added ' + p.name + ' to favorites', 'heart');
  }

  function removeFavorite(key) {
    const favs = favoritesMap();
    const f = favs[key];
    if (!f) return;
    delete favs[key];
    GM_setValue(XRAY_FAV_KEY, favs);
    const un = flagGet('favUnfav', []) || [];
    if (!un.includes(key)) flagSet('favUnfav', [...un, key]);
    sfx('unfav');
    showToast('Removed ' + f.name + ' from favorites', 'heart', { undo: () => {
      // The saved entry goes back whole, with its note and date
      GM_setValue(XRAY_FAV_KEY, { ...favoritesMap(), [key]: f });
      flagSet('favUnfav', un);
      sfx('fav');
      showToast(f.name + ' is back in favorites', 'heart');
      renderFavCue();
      renderXraySpotlight();
      if (palIsOpen()) palRender(true);
    } });
  }

  function toggleFavorite(p) {
    if (isFavorite(p.name)) removeFavorite(nameKey(p.name)); else addFavorite(p);
    evaluateAchievements();
    renderFavCue();
    renderXraySpotlight();
  }

  function setFavoriteNote(name, note) {
    const favs = favoritesMap();
    const k = nameKey(name);
    if (!favs[k]) return;
    favs[k].note = String(note || '').replace(/\s+/g, ' ').trim().slice(0, 280);
    GM_setValue(XRAY_FAV_KEY, favs);
    evaluateAchievements();
  }

  /** The corner cue: shown while the video has a favorite. It does not name anyone. */
  const FAV_CUE_MS = 10000;      // the cue leaves on its own after this long
  let favCueTimer = null;       // hides the cue
  let favBeatTimer = null;      // repeats the heartbeat sound while the cue is up

  /** Heartbeat sound: a lub-dub on each cycle of the pmvFavBeat animation (pulses at 14% and 42% of 1.4s). */
  function favThump(ctx, t, level) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.5 * level, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  function playFavBeat() {
    if (!settings.favSound) return;
    const ctx = ensureMetroAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    favThump(ctx, t0 + 0.196, 1);
    favThump(ctx, t0 + 0.588, 0.7);
  }

  function startFavBeat() {
    stopFavBeat();
    playFavBeat();
    favBeatTimer = setInterval(playFavBeat, 1400);
  }

  function stopFavBeat() {
    if (favBeatTimer) clearInterval(favBeatTimer);
    favBeatTimer = null;
  }

  /** Closes the cue for this video: the X button, or the time limit. */
  function dismissFavCue() {
    if (favState) favState.cueDismissed = true;
    renderFavCue();
  }

  function renderFavCue() {
    if (!xrayOverlay) return;
    const cue = xrayOverlay.querySelector('.pmv-fav-cue');
    if (favState && favState.performers) favState.favs = favState.performers.map((p, i) => ({ i, p })).filter(x => isFavorite(x.p.name));
    const on = !!(settings.favCue && favState && !favState.cueDismissed && favState.key === currentVideoKey() && favState.favs.length);
    const wasOn = xrayOverlay.classList.contains('fav-on');
    xrayOverlay.classList.toggle('fav-on', on);
    if (on && !wasOn) {
      clearTimeout(favCueTimer);
      favCueTimer = setTimeout(dismissFavCue, FAV_CUE_MS);
      startFavBeat();
    } else if (!on) {
      clearTimeout(favCueTimer);
      favCueTimer = null;
      stopFavBeat();
    }
    if (!cue) return;
    cue.hidden = !on;
    if (!on) { cue.textContent = ''; return; }
    cue.innerHTML = '<span class="pmv-fav-ring">' + FAV_HEART + '</span><span class="pmv-fav-cue-text"><b></b><small>FAVORITE</small></span>'
      + '<button type="button" class="pmv-fav-x" aria-label="Dismiss favorite cue" data-tip="Dismiss">' + palSvg('x', 14) + '</button>';
    cue.querySelector('b').textContent = favState.favs.length > 1 ? 'Favorites on screen!' : 'Favorite on screen!';
  }

  /** Runs the lookup as the video starts, so the cue is ready during playback. Cached names cost no request. */
  async function prefetchXray(key) {
    if (!settings.xrayEnabled || !settings.tpdbToken || !key) { favState = null; renderFavCue(); return; }
    const ov = ensureXrayOverlay();
    if (!ov) return;
    const names = extractCandidateNames();
    if (!names.length) return;
    const results = await mapLimit(names, settings.xrayConcurrency, (n) => lookupPerformer(n));
    if (currentVideoKey() !== key) return;
    const seen = new Set();
    const performers = [];
    for (const p of results) {
      if (!p) continue;
      const k = nameKey(p.name);
      if (seen.has(k)) continue;
      seen.add(k);
      performers.push(p);
    }
    sortFavsFirst(performers);
    favState = { key, performers, favs: [] };
    renderFavCue();
    if (favState.favs.length) {
      if (!flagGet('favSpotted', 0)) flagSet('favSpotted', 1);
      if (performers.length > 1 && isFavorite(performers[0].name)) flagSet('favFrontRow', 1);
      if (!achSession.favKeys) achSession.favKeys = new Set();
      achSession.favKeys.add(key);
    }
    evaluateAchievements();
  }

  /** Cue click: opens the spotlight on the first favorite in the video. */
  function openFavoriteSpotlight() {
    if (!xrayOverlay || !favState || favState.key !== currentVideoKey() || !favState.favs.length) return;
    xrayState = { performers: favState.performers, index: favState.favs[0].i, bio: false, wrong: false, key: favState.key, done: true };
    if (!xrayIsOpen()) sfx('viewerOpen');
    xrayOverlay.classList.add('show', 'spotlight');
    renderXrayPill();
    renderXraySpotlight();
  }

  /** Set when the tab becomes visible again, so the resume of a paused video leaves X-Ray open. */
  let tabResumeUntil = 0;

  function hideXray() {
    if (xrayOverlay) {
      xrayOverlay.classList.remove('show', 'spotlight');
      setXrayNote('');
    }
    setXrayShade(false);
    xrayRequestId++; // cancel any in-flight lookup
    xrayState = { performers: [], index: 0, bio: false, wrong: false, key: null };
    renderXrayPill();
  }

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

  // ---------------------------------------------------------------------------
  // Session goal timer
  // ---------------------------------------------------------------------------

  let sessionStartedAt = Date.now();
  let sessionGoalHit = false;
  let sessionChipEl = null;
  let sessionTickTimer = null;
  let sessionActiveSec = 0; // continuous page-session seconds
  let sessionPaused = false; // set from the chip; the clock also stops while the tab is hidden

  function sessionGoalSeconds() {
    const m = Number(settings.sessionGoalMin) || 0;
    return m > 0 ? m * 60 : 0;
  }

  function ensureSessionChip() {
    if (sessionChipEl) return sessionChipEl;
    const el = document.createElement('div');
    el.id = 'pmv-session-chip';
    el.innerHTML = `<span class="pmv-session-label">Session</span><div class="pmv-session-bar"><span></span></div><span class="pmv-session-time">0:00</span>`;
    el.addEventListener('click', () => {
      sessionPaused = !sessionPaused;
      writeSessionClock();
      updateSessionChip();
      showToast(sessionPaused ? 'Session timer paused' : 'Session timer running', 'sessionPause');
    });
    document.documentElement.appendChild(el);
    sessionChipEl = el;
    return el;
  }

  function formatClock(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function updateSessionChip() {
    const goal = sessionGoalSeconds();
    const el = ensureSessionChip();
    const show = !!settings.showSessionTimer || goal > 0;
    el.classList.toggle('show', show);
    el.classList.toggle('no-goal', goal <= 0);
    el.classList.toggle('paused', sessionPaused);
    el.dataset.tip = sessionPaused ? 'Session timer paused · click to resume' : 'Session timer · click to pause';
    if (!show) {
      el.classList.remove('done');
      return;
    }
    if (goal <= 0) {
      const time = el.querySelector('.pmv-session-time');
      if (time) time.textContent = formatClock(sessionActiveSec);
      el.classList.remove('done');
      return;
    }
    const pct = Math.min(100, Math.round((sessionActiveSec / goal) * 100));
    const bar = el.querySelector('.pmv-session-bar > span');
    if (bar) bar.style.width = pct + '%';
    const time = el.querySelector('.pmv-session-time');
    if (time) time.textContent = `${formatClock(sessionActiveSec)} / ${formatClock(goal)}`;
    el.classList.toggle('done', sessionGoalHit || sessionActiveSec >= goal);
  }

  function tickSessionGoal() {
    // Only the visible, unpaused tab counts; hidden tabs follow the shared state
    if (sessionPaused || document.hidden) { updateSessionChip(); return; }
    sessionActiveSec += 1;
    if (sessionActiveSec % 5 === 0) writeSessionClock();
    // continuous session milestones (achievements)
    try {
      if (sessionActiveSec > flagGet('bestSessionSec', 0)) flagSet('bestSessionSec', sessionActiveSec);
      const hour = new Date().getHours();
      if (hour < 5 && sessionActiveSec >= 1200) flagSet('afterMidnight20', 1);
      // daily streak soft: mark today active after 10 min
      if (sessionActiveSec === 600) {
        const day = todayKey();
        const last = flagGet('lastSessionDay', '');
        if (last && last !== day) {
          const prev = new Date(last + 'T12:00:00');
          const cur = new Date(day + 'T12:00:00');
          const diff = Math.round((cur - prev) / 86400000);
          if (diff === 1) flagInc('dayStreak', 1);
          else flagSet('dayStreak', 1);
        } else if (!last) {
          flagSet('dayStreak', 1);
        }
        flagSet('lastSessionDay', day);
        // weekend double
        const dow = new Date().getDay();
        if (dow === 0 || dow === 6) {
          const wk = flagGet('weekendBag', null);
          const weekId = todayKey().slice(0, 8); // rough
          if (!wk || wk.week !== weekId) flagSet('weekendBag', { week: weekId, days: [day] });
          else if (!wk.days.includes(day)) {
            wk.days.push(day);
            flagSet('weekendBag', wk);
            if (wk.days.length >= 2) flagSet('weekendDouble', 1);
          }
        }
      }
      evaluateAchievements();
    } catch (_) {}

    const goal = sessionGoalSeconds();
    if (goal > 0 && !sessionGoalHit && sessionActiveSec >= goal) {
      sessionGoalHit = true;
      try { flagSet('sessionGoalDone', 1); evaluateAchievements(); } catch (_) {}
      showToast(`Session goal reached · ${Math.round(goal / 60)} min`, 'goal');
      playGoalChime();
    }
    updateSessionChip();
  }

  // The session clock lives in shared storage, so a full page load (clicking a
  // recommendation) continues it, and every open tab shows the same state.
  const SESSION_CLOCK_KEY = 'sessionClock';
  const SESSION_GAP_MS = 15 * 60 * 1000; // a longer break starts a fresh session

  function writeSessionClock() {
    try { GM_setValue(SESSION_CLOCK_KEY, { activeSec: sessionActiveSec, paused: sessionPaused, beat: Date.now() }); } catch (_) {}
  }

  function restoreSessionClock() {
    try {
      const c = GM_getValue(SESSION_CLOCK_KEY, null);
      if (c && typeof c === 'object' && Date.now() - Number(c.beat) < SESSION_GAP_MS) {
        sessionActiveSec = Number(c.activeSec) || 0;
        sessionPaused = !!c.paused;
      }
    } catch (_) {}
  }

  function initSessionClockSync() {
    restoreSessionClock();
    window.addEventListener('pagehide', writeSessionClock);
    if (typeof GM_addValueChangeListener !== 'function') return;
    GM_addValueChangeListener(SESSION_CLOCK_KEY, (_name, _old, value, remote) => {
      if (!remote || !value || typeof value !== 'object') return;
      sessionActiveSec = Number(value.activeSec) || 0;
      sessionPaused = !!value.paused;
      updateSessionChip();
    });
  }

  function startSessionTicker() {
    if (sessionTickTimer) return;
    sessionTickTimer = setInterval(tickSessionGoal, 1000);
    updateSessionChip();
  }

  function resetSessionGoalProgress() {
    sessionStartedAt = Date.now();
    sessionActiveSec = 0;
    sessionGoalHit = false;
    writeSessionClock();
    updateSessionChip();
  }

  // ---------------------------------------------------------------------------
  // Tap-to-BPM
  // ---------------------------------------------------------------------------

  let tapTimes = [];
  let tapResetTimer = null;

  function tapForBpm() {
    const now = performance.now();
    // ignore absurdly fast double-fires
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] < 120) return;
    tapTimes.push(now);
    if (tapTimes.length > 8) tapTimes.shift();

    clearTimeout(tapResetTimer);
    tapResetTimer = setTimeout(() => { tapTimes = []; updateMetroChipTap(false); }, 2000);
    updateMetroChipTap(true);

    if (tapTimes.length < 2) {
      showToast('Tap again to set BPM…', 'metro');
      return;
    }
    const intervals = [];
    for (let i = 1; i < tapTimes.length; i++) intervals.push(tapTimes[i] - tapTimes[i - 1]);
    intervals.sort((a, b) => a - b);
    // median interval for robustness
    const mid = intervals[Math.floor(intervals.length / 2)];
    let bpm = Math.round(60000 / mid);
    bpm = clampBpm(bpm);
    applyChipBpm(bpm, false);
    try { flagSet('tapBpmUsed', 1); flagInc('tapBpmCount', 1); evaluateAchievements(); } catch (_) {}
    showToast(`Tapped · ${bpm} BPM`, 'metro');
  }

  function updateMetroChipTap(on) {
    const chip = document.getElementById('pmv-metro-chip');
    if (chip) chip.classList.toggle('tapping', !!on);
  }

  // ---------------------------------------------------------------------------
  // Achievements (1–50 + ritual / endurance)
  // ---------------------------------------------------------------------------


  const ACH_KEY = 'achievements_v1';
  const ACH_ICON_SVG = TROPHY_ICON;

  /** Runtime session trackers (not all persisted). */
  const achSession = {
    metroRunSec: 0,
    metroSlowSec: 0,
    metroFastSec: 0,
    metroLockedSec: 0,
    metroStartBpm: null,
    metroBpmChanged: false,
    metroPulseWholeRun: true,
    sessionVideos: 0,
    hotkeysUsed: new Set(),
    accentsTried: new Set(),
    autoHideSec: 0,
    sameVideoSec: 0,
    goonPureSec: 0,
    quietSec: 0,
    toastCountSession: 0,
    peakBpmThisRun: null,
    minBpmThisRun: null,
    bpmDropArmed: false,
    bpmDropHoldSec: 0,
    noSeekBack: true,
    maxWatchFrac: 0,
    cleanMetroStopped: false,
  };

  function loadAchStore() {
    const raw = GM_getValue(ACH_KEY, null);
    if (raw && typeof raw === 'object') {
      return {
        unlocked: raw.unlocked && typeof raw.unlocked === 'object' ? raw.unlocked : {},
        flags: raw.flags && typeof raw.flags === 'object' ? raw.flags : {},
      };
    }
    return { unlocked: {}, flags: {} };
  }

  let achStore = loadAchStore();

  function saveAchStore() {
    GM_setValue(ACH_KEY, {
      unlocked: achStore.unlocked,
      flags: achStore.flags,
    });
  }

  function flagGet(key, fallback) {
    const v = achStore.flags[key];
    return v === undefined ? fallback : v;
  }

  function flagSet(key, value) {
    achStore.flags[key] = value;
    saveAchStore();
  }

  function flagInc(key, by = 1) {
    const n = (Number(achStore.flags[key]) || 0) + by;
    achStore.flags[key] = n;
    saveAchStore();
    return n;
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function noteMetroBpm(bpm) {
    const day = todayKey();
    let bag = achStore.flags.metroBpmsDay;
    if (!bag || bag.day !== day || !Array.isArray(bag.list)) bag = { day, list: [] };
    const b = Math.round(bpm);
    if (!bag.list.includes(b)) {
      bag.list.push(b);
      achStore.flags.metroBpmsDay = bag;
      saveAchStore();
    }
    return bag.list.length;
  }

  function playGoldCoin() {
    if (!settings.sounds) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!window.__pmvAchAudio) window.__pmvAchAudio = new AC();
      const ctx = window.__pmvAchAudio;
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime;
      // metallic coin: two short high tones + soft noise tick
      const tones = [1244, 1866, 2488];
      tones.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        const start = t + i * 0.045;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(0.22 - i * 0.04, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.24);
      });
    } catch (_) { /* ignore */ }
  }

  /** Session goal chime: a rising three-note arpeggio, distinct from the achievement coin. */
  function playGoalChime() {
    if (!settings.sounds) return;
    const ctx = ensureMetroAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    [[659.25, 0], [987.77, 0.12], [1318.51, 0.24]].forEach(([freq, at]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0 + at);
      g.gain.setValueAtTime(0.0001, t0 + at);
      g.gain.exponentialRampToValueAtTime(0.18, t0 + at + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + 0.45);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0 + at);
      osc.stop(t0 + at + 0.5);
    });
  }

  function showAchToast(name) {
    playGoldCoin();
    showToast(`Achievement · ${name}`, 'achievement');
  }

  /** Catalog: id, name, description, optional target for progress bars, value() current progress. */
  const ACHIEVEMENTS = [
    // Metronome 1–12
    { id: 'first_metro', name: 'First click', desc: 'Start the metronome once.', target: 1, value: () => flagGet('metroStarts', 0) },
    { id: 'metro_10m', name: 'Steady 10', desc: 'Keep it running for 10 minutes.', target: 600, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_30m', name: 'Half hour under the click', desc: '30 minutes in one run.', target: 1800, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_60m', name: 'Hour hand', desc: '60 minutes in one run.', target: 3600, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_120m', name: 'Marathon tick', desc: '2 hours in one run.', target: 7200, value: () => Math.max(flagGet('metroBestRunSec', 0), achSession.metroRunSec) },
    { id: 'metro_slow', name: 'Slow burn', desc: '15 minutes at 60 BPM or slower.', target: 900, value: () => Math.max(flagGet('metroBestSlowSec', 0), achSession.metroSlowSec) },
    { id: 'metro_fast', name: 'Machine gun', desc: '5 minutes at 160 BPM or faster.', target: 300, value: () => Math.max(flagGet('metroBestFastSec', 0), achSession.metroFastSec) },
    { id: 'metro_tourist', name: 'Tempo tourist', desc: 'Use 5 different tempos in one day.', target: 5, value: () => {
      const bag = achStore.flags.metroBpmsDay;
      return bag && bag.day === todayKey() && Array.isArray(bag.list) ? bag.list.length : 0;
    }},
    { id: 'metro_locked', name: 'Locked in', desc: 'Hold one tempo for 30 minutes.', target: 1800, value: () => Math.max(flagGet('metroBestLockedSec', 0), achSession.metroLockedSec) },
    { id: 'metro_pulse', name: 'Pulse enjoyer', desc: 'Finish a 5-minute run with the edge flash on.', target: 1, value: () => flagGet('metroPulseRun', 0) },
    { id: 'metro_glow', name: 'Glow sync', desc: '15 minutes with the glow pulse and ambient lighting on.', target: 900, value: () => Math.max(flagGet('metroBestGlowSec', 0), flagGet('metroGlowSecRun', 0)) },
    { id: 'chip_pilot', name: 'Chip pilot', desc: 'Drag the metronome chip.', target: 1, value: () => flagGet('chipDragged', 0) },

    // Goon / layout 13–18
    { id: 'first_goon', name: 'First goon', desc: 'Turn on Goon mode.', target: 1, value: () => flagGet('goonOn', 0) },
    { id: 'theater_night', name: 'Theater night', desc: 'Turn on theater mode.', target: 1, value: () => flagGet('theaterOn', 0) },
    { id: 'full_void', name: 'Full void', desc: 'Goon mode with both columns and the header hidden.', target: 1, value: () => flagGet('fullVoid', 0) },
    { id: 'bar_whisperer', name: 'Bar whisperer', desc: 'Keep the action bar auto-hiding for 20 minutes.', target: 1200, value: () => Math.max(flagGet('autoHideBestSec', 0), achSession.autoHideSec) },
    { id: 'button_monk', name: 'Button monk', desc: 'Hide 4 or more floating buttons and finish a video.', target: 1, value: () => flagGet('buttonMonk', 0) },
    { id: 'wide_boy', name: 'Wide boy', desc: 'Watch a video at 95% size or larger.', target: 1, value: () => flagGet('wideBoy', 0) },

    { id: 'streak_ish', name: 'Streak-ish', desc: 'Watch 3 videos in one session.', target: 3, value: () => achSession.sessionVideos },

    // Ambient / look 29–33
    { id: 'first_glow', name: 'First glow', desc: 'Turn on ambient lighting.', target: 1, value: () => flagGet('ambientOn', 0) },
    { id: 'mood_board', name: 'Mood board', desc: 'Try 3 different accent colors.', target: 3, value: () => (Array.isArray(achStore.flags.accentsTried) ? achStore.flags.accentsTried.length : 0) },
    { id: 'custom_blood', name: 'Custom blood', desc: 'Set an accent color that isn\'t a preset.', target: 1, value: () => flagGet('customAccent', 0) },
    { id: 'type_nerd', name: 'Type nerd', desc: 'Pick a font other than the system default.', target: 1, value: () => flagGet('customFont', 0) },
    { id: 'soft_eyes', name: 'Soft eyes', desc: 'Turn on reduce motion.', target: 1, value: () => flagGet('reducedMotionOn', 0) },

    // X-Ray 34–37
    { id: 'badge_check', name: 'Badge check', desc: 'Show a successful X-Ray card.', target: 1, value: () => flagGet('xraySuccess', 0) },
    { id: 'cast_call', name: 'Cast call', desc: 'Find 3 or more performers in one X-Ray.', target: 1, value: () => flagGet('xrayCast3', 0) },
    { id: 'token_bearer', name: 'Token bearer', desc: 'Save your ThePornDB key.', target: 1, value: () => flagGet('tokenSaved', 0) },
    { id: 'no_match', name: 'No match, still trying', desc: 'Run X-Ray and find nobody.', target: 1, value: () => flagGet('xrayEmpty', 0) },
    // X-Ray+ (3.5.4)
    { id: 'full_cast', name: 'Full cast', desc: 'Find 10 or more performers in one X-Ray.', target: 10, value: () => flagGet('xrayMaxCast', 0) },
    { id: 'ensemble', name: 'Ensemble', desc: 'Find 25 or more performers in one X-Ray.', target: 25, hidden: true, value: () => flagGet('xrayMaxCast', 0) },
    { id: 'globetrotter', name: 'Globetrotter', desc: 'Find performers from 5 countries across your X-Rays.', target: 5, hidden: true, value: () => { const c = flagGet('xrayCountries', []); return Array.isArray(c) ? c.length : 0; } },
    { id: 'birthday_wish', name: 'Birthday wish', desc: 'A performer on X-Ray has a birthday within 7 days.', target: 1, hidden: true, value: () => flagGet('xrayBirthdaySoon', 0) },
    { id: 'deja_vu', name: 'Déjà vu', desc: 'A performer appears in 3 or more other watched videos.', target: 3, hidden: true, value: () => flagGet('xrayMaxSeen', 0) },
    // Favorites (3.5.16)
    { id: 'fav_first_star', name: 'First star', desc: 'Favorite your first performer.', target: 1, value: () => favCount() },
    { id: 'fav_fan_club', name: 'Fan club', desc: 'Keep 10 favorites.', target: 10, value: () => favCount() },
    { id: 'fav_spotted', name: 'Spotted', desc: 'A favorite shows up in a video for the first time.', target: 1, value: () => flagGet('favSpotted', 0) },
    { id: 'fav_hat_trick', name: 'Hat trick', desc: 'A favorite shows up in 3 different videos.', target: 3, value: () => favVideoCount() },
    { id: 'fav_front_row', name: 'Front row', desc: 'A favorite leads a row of performers.', target: 1, value: () => flagGet('favFrontRow', 0) },
    { id: 'fav_birthday_fan', name: 'Birthday fan', desc: 'A favorite has a birthday within 7 days.', target: 1, value: () => (favBirthdaySoon() ? 1 : 0) },
    { id: 'fav_curator', name: 'Curator', desc: 'Write notes on 5 favorites.', target: 5, value: () => favNotesCount() },
    { id: 'fav_full_house', name: 'Full house', desc: 'Every performer in a video is a favorite.', target: 1, hidden: true, value: () => flagGet('favFullHouse', 0) },
    { id: 'fav_changed_mind', name: 'Changed my mind', desc: 'Unfavorite someone, then favorite them again.', target: 1, hidden: true, value: () => flagGet('favRefav', 0) },
    { id: 'fav_marathon', name: 'Marathon', desc: 'Favorites show up in 10 videos in one session.', target: 10, hidden: true, value: () => (achSession.favKeys ? achSession.favKeys.size : 0) },
    { id: 'regular', name: 'Regular', desc: 'A performer appears in 10 or more other watched videos.', target: 10, hidden: true, value: () => flagGet('xrayMaxSeen', 0) },
    { id: 'living_archive', name: 'Living archive', desc: 'Your watched history covers 25 videos.', target: 25, value: () => flagGet('xrayVideosRecorded', 0) },
    { id: 'spotlight_open', name: 'Spotlight', desc: 'Open the X-Ray card.', target: 1, value: () => flagGet('xraySpotlight', 0) },
    { id: 'carousel', name: 'Carousel', desc: 'Change performer on the X-Ray row 10 times.', target: 10, value: () => flagGet('xrayArrowSteps', 0) },
    { id: 'read_between', name: 'Read between the lines', desc: 'Expand a performer bio.', target: 1, value: () => flagGet('xrayBioMore', 0) },
    { id: 'right_person', name: 'Right person', desc: 'Pick the right performer with Wrong person?', target: 1, value: () => flagGet('xrayPicks', 0) },
    { id: 'second_opinion', name: 'Second opinion', desc: 'Correct 3 matches with Wrong person?', target: 3, value: () => flagGet('xrayPicks', 0) },
    { id: 'save_api', name: 'Save the API', desc: 'Get 50 X-Ray lookups from the cache.', target: 50, value: () => flagGet('xrayCacheHits', 0) },
    { id: 'old_hand', name: 'Old hand', desc: 'Identify 100 different performers.', target: 100, value: () => flagGet('xrayPerformersSeen', 0) },
    { id: 'clean_slate', name: 'Clean slate', desc: 'Clear the X-Ray lookup cache.', target: 1, hidden: true, value: () => flagGet('xrayCacheCleared', 0) },

    // Playlist / queue 38–41
    { id: 'queue_jockey', name: 'Queue jockey', desc: 'Step through the queue with [ or ].', target: 1, value: () => flagGet('queueStep', 0) },
    { id: 'top_stack', name: 'Top of the stack', desc: 'Jump to the top of the queue with J.', target: 1, value: () => flagGet('queueTop', 0) },
    { id: 'ghost_queue', name: 'Ghost queue', desc: 'Hide the playlist queue.', target: 1, value: () => flagGet('queueHidden', 0) },
    { id: 'panel_fold', name: 'Panel fold', desc: 'Collapse the playlist panel.', target: 1, value: () => flagGet('plCollapsed', 0) },

    // Power user 42–50
    { id: 'keyboard_native', name: 'Keyboard native', desc: 'Use 10 different enhancer hotkeys.', target: 10, value: () => (Array.isArray(achStore.flags.hotkeysUsed) ? achStore.flags.hotkeysUsed.length : achSession.hotkeysUsed.size) },
    { id: 'search_ninja', name: 'Search ninja', desc: 'Open quick search with Shift+Space.', target: 1, value: () => flagGet('searchUsed', 0) },
    { id: 'pip_dip', name: 'PiP dip', desc: 'Enter picture-in-picture.', target: 1, value: () => flagGet('pipUsed', 0) },
    { id: 'profile_splitter', name: 'Profile splitter', desc: 'Turn on per-page settings.', target: 1, value: () => flagGet('profilesOn', 0) },
    { id: 'backup_cultist', name: 'Backup cultist', desc: 'Export your settings once.', target: 1, value: () => flagGet('exportDone', 0) },
    { id: 'time_traveler', name: 'Time traveler', desc: 'Import settings from a file.', target: 1, value: () => flagGet('importDone', 0) },
    { id: 'health_freak', name: 'Health freak', desc: 'Run a page health check.', target: 1, value: () => flagGet('healthRecheck', 0) },
    { id: 'shortcut_scholar', name: 'Shortcut scholar', desc: 'Open the keyboard shortcuts.', target: 1, value: () => flagGet('helpOpened', 0) },

    // Endurance / ritual (not feature-touring)
    { id: 'session_15', name: 'Getting warm', desc: '15 minutes in one session.', target: 900, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'session_45', name: 'In the zone', desc: '45 minutes in one session.', target: 2700, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'session_90', name: 'Deep cut', desc: '90 minutes in one session.', target: 5400, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'after_midnight', name: 'After midnight', desc: '20 minutes or more in a session before 5am.', target: 1, value: () => flagGet('afterMidnight20', 0) },
    { id: 'same_video_20', name: 'One track mind', desc: 'Stay on the same video for 20 minutes.', target: 1200, value: () => flagGet('bestSameVideoSec', 0) },
    { id: 'day_streak_2', name: 'Came back', desc: 'Sessions on two days in a row.', target: 2, value: () => flagGet('dayStreak', 0) },
    { id: 'day_streak_5', name: 'Habit forming', desc: 'Sessions five days in a row.', target: 5, value: () => flagGet('dayStreak', 0) },
    { id: 'weekend_double', name: 'Weekend double', desc: 'Sessions on both Saturday and Sunday.', target: 1, value: () => flagGet('weekendDouble', 0) },
    { id: 'five_sitting', name: 'Five deep', desc: '5 videos in one sitting.', target: 5, value: () => achSession.sessionVideos },
    { id: 'metro_1000_ticks', name: 'Thousand ticks', desc: '1,000 metronome beats in one run.', target: 1000, value: () => Math.max(flagGet('metroBestTicks', 0), Math.floor(achSession.metroRunSec * (Number(settings.metroBpm) || 100) / 60)) },
    { id: 'bpm_drop_hold', name: 'Gear down', desc: 'Drop the tempo by 20 or more and hold it for 10 minutes.', target: 1, value: () => flagGet('bpmDropHold', 0) },
    { id: 'goon_pure', name: 'Void loyal', desc: '30 minutes in a session without leaving Goon mode.', target: 1, value: () => flagGet('goonPure30', 0) },
    { id: 'quiet_run', name: 'Quiet run', desc: '20 minutes with no messages.', target: 1, value: () => flagGet('quietRun20', 0) },
    { id: 'still_here', name: 'Still here?', desc: 'Keep this tab open for 2 hours.', target: 7200, value: () => Math.max(flagGet('bestSessionSec', 0), sessionActiveSec) },
    { id: 'clean_exit', name: 'Clean exit', desc: 'Stop the metronome before leaving Goon mode.', target: 1, value: () => flagGet('cleanExit', 0) },
    { id: 'no_skip', name: 'No skip', desc: 'Watch a video from start to 90% without seeking back.', target: 1, value: () => flagGet('noSkip', 0) },

    // New tools
    { id: 'goal_setter', name: 'Goal setter', desc: 'Complete a session goal.', target: 1, value: () => flagGet('sessionGoalDone', 0) },
    { id: 'tap_tempo', name: 'Tap tempo', desc: 'Set the tempo by tapping.', target: 1, value: () => flagGet('tapBpmUsed', 0) },
  ];

  function isUnlocked(id) {
    return !!achStore.unlocked[id];
  }

  function unlockAchievement(id) {
    if (isUnlocked(id)) return false;
    const def = ACHIEVEMENTS.find(a => a.id === id);
    if (!def) return false;
    achStore.unlocked[id] = Date.now();
    saveAchStore();
    showAchToast(def.name);
    return true;
  }

  function evaluateAchievements() {
    let changed = false;
    for (const a of ACHIEVEMENTS) {
      if (isUnlocked(a.id)) continue;
      let cur = 0;
      try { cur = Number(a.value()) || 0; } catch (_) { cur = 0; }
      const target = a.target || 1;
      if (cur >= target) {
        if (unlockAchievement(a.id)) changed = true;
      }
    }
    return changed;
  }

  function formatAchProgress(cur, target) {
    if (target >= 120) {
      // time-like
      const c = Math.min(cur, target);
      const fmt = (s) => {
        const m = Math.floor(s / 60);
        if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
        if (m > 0) return `${m}m`;
        return `${Math.floor(s)}s`;
      };
      return `${fmt(c)} / ${fmt(target)}`;
    }
    return `${Math.min(Math.floor(cur), target)} / ${target}`;
  }

  function noteHotkeyUsed(key) {
    const k = String(key).toLowerCase();
    achSession.hotkeysUsed.add(k);
    let arr = Array.isArray(achStore.flags.hotkeysUsed) ? achStore.flags.hotkeysUsed.slice() : [];
    if (!arr.includes(k)) {
      arr.push(k);
      achStore.flags.hotkeysUsed = arr;
      saveAchStore();
    }
    evaluateAchievements();
  }

  function noteAccentTried(color) {
    if (!color) return;
    const c = String(color).toLowerCase();
    let arr = Array.isArray(achStore.flags.accentsTried) ? achStore.flags.accentsTried.slice() : [];
    if (!arr.includes(c)) {
      arr.push(c);
      achStore.flags.accentsTried = arr;
      saveAchStore();
    }
    const presets = new Set((typeof getPresets === 'function' ? getPresets() : []).map(x => String(x).toLowerCase()));
    if (!presets.has(c) && c !== String(defaults.accentColor).toLowerCase()) {
      flagSet('customAccent', 1);
    }
    evaluateAchievements();
  }

  function onMetroSessionTick() {
    if (!metroRunning) return;
    achSession.metroRunSec += 1;
    const bpm = Math.round(Number(settings.metroBpm) || 100);
    if (!achSession.metroBpmChanged) achSession.metroLockedSec += 1;
    if (bpm <= 60) achSession.metroSlowSec += 1;
    if (bpm >= 160) achSession.metroFastSec += 1;

    if (settings.metroPulse === false) achSession.metroPulseWholeRun = false;

    if (settings.metroAmbientPulse && settings.ambientMode) {
      achStore.flags.metroGlowSecRun = (Number(achStore.flags.metroGlowSecRun) || 0) + 1;
    }

    // bests (persist occasionally)
    if (achSession.metroRunSec > flagGet('metroBestRunSec', 0)) flagSet('metroBestRunSec', achSession.metroRunSec);
    if (achSession.metroSlowSec > flagGet('metroBestSlowSec', 0)) flagSet('metroBestSlowSec', achSession.metroSlowSec);
    if (achSession.metroFastSec > flagGet('metroBestFastSec', 0)) flagSet('metroBestFastSec', achSession.metroFastSec);
    if (achSession.metroLockedSec > flagGet('metroBestLockedSec', 0)) flagSet('metroBestLockedSec', achSession.metroLockedSec);
    const glowRun = Number(achStore.flags.metroGlowSecRun) || 0;
    if (glowRun > flagGet('metroBestGlowSec', 0)) flagSet('metroBestGlowSec', glowRun);

    if (achSession.metroRunSec % 5 === 0) evaluateAchievements();
  }

  function onMetroStarted() {
    flagInc('metroStarts', 1);
    achSession.metroRunSec = 0;
    achSession.metroSlowSec = 0;
    achSession.metroFastSec = 0;
    achSession.metroLockedSec = 0;
    achSession.metroStartBpm = Math.round(Number(settings.metroBpm) || 100);
    achSession.metroBpmChanged = false;
    achSession.metroPulseWholeRun = !!settings.metroPulse;
    achSession.peakBpmThisRun = achSession.metroStartBpm;
    achSession.minBpmThisRun = achSession.metroStartBpm;
    achSession.bpmDropArmed = false;
    achSession.bpmDropHoldSec = 0;
    achStore.flags.metroGlowSecRun = 0;
    noteMetroBpm(achSession.metroStartBpm);
    evaluateAchievements();
  }

  function onMetroStopped() {
    if (achSession.metroRunSec >= 300 && achSession.metroPulseWholeRun && settings.metroPulse) {
      flagSet('metroPulseRun', 1);
    }
    if (achSession.metroRunSec > flagGet('metroBestRunSec', 0)) flagSet('metroBestRunSec', achSession.metroRunSec);
    const ticks = Math.floor(achSession.metroRunSec * (Number(settings.metroBpm) || 100) / 60);
    if (ticks > flagGet('metroBestTicks', 0)) flagSet('metroBestTicks', ticks);
    achSession.cleanMetroStopped = true;
    evaluateAchievements();
  }

  function onPlayTick() {
    if (goonActive() && settings.goonAutoHide) {
      achSession.autoHideSec += 1;
      if (achSession.autoHideSec > flagGet('autoHideBestSec', 0)) flagSet('autoHideBestSec', achSession.autoHideSec);
    }
    if (goonActive() && settings.hideRightColumn && settings.hideHeader) {
      flagSet('fullVoid', 1);
    }

    // Same video dwell
    const vid = document.querySelector('video');
    if (vid && !vid.paused) {
      achSession.sameVideoSec += 1;
      if (achSession.sameVideoSec > flagGet('bestSameVideoSec', 0)) flagSet('bestSameVideoSec', achSession.sameVideoSec);
      if (vid.duration > 0) {
        const frac = vid.currentTime / vid.duration;
        if (frac > achSession.maxWatchFrac) achSession.maxWatchFrac = frac;
        if (achSession.noSeekBack && frac >= 0.9) flagSet('noSkip', 1);
      }
    }

    // Goon pure
    if (goonActive()) {
      achSession.goonPureSec += 1;
      if (achSession.goonPureSec >= 1800) flagSet('goonPure30', 1);
    } else {
      achSession.goonPureSec = 0;
    }

    // Quiet run
    if (achSession.toastCountSession === 0) {
      achSession.quietSec += 1;
      if (achSession.quietSec >= 1200) flagSet('quietRun20', 1);
    }

    // BPM drop hold
    if (metroRunning && achSession.bpmDropArmed) {
      achSession.bpmDropHoldSec += 1;
      if (achSession.bpmDropHoldSec >= 600) flagSet('bpmDropHold', 1);
    }

    if (sessionActiveSec % 15 === 0) evaluateAchievements();
  }

  // ---------------------------------------------------------------------------
  // Command palette (v4): plain text searches everything, "/" video search,
  // ">" commands, "@" models, "#" tags, "~" music. Prefixes hidden once active; Backspace exits.
  // Layout follows the approved Palette B prototype.
  // ---------------------------------------------------------------------------

  const PAL = {
    input: null, list: null, detail: null, foot: null, chip: null, modeIco: null, prefixRow: null,
    rows: [], index: 0,
    videos: [], vPage: 1, vHasNext: false, vLoading: false, vError: false, vReq: 0,
    timer: null, touched: false, tagView: null, detailTok: 0,
    mode: '', // '', '/', '>', '@', '#', '~'
    modelView: null, // { name, image } when inside a model profile flow
    musicView: null, // { artist, song } when filtering by a track
    musicPopular: null, // cached GET /tags/popular?type=music
    musicPopularLoading: false,
    view: null, // open page of the > mode: settings | font | ach
    dragging: false, // a slider is held, so the rows must not be drawn again
    historyView: false, // full watched-history list
    historyFilter: 'all', // all | today | resume
    historyModel: null, // performer name or null
    historyTag: null, // tag or null
    historyMusic: false, // only entries with music
    historySyncing: false,
    watchLaterView: false, // full Watch Later list
    watchLater: [], // cached videos from GET /user/watch-later
    watchLaterIds: {}, // id -> true for quick membership
    watchLaterLoading: false,
    watchLaterError: false,
    watchLaterPage: 1,
    watchLaterHasNext: false,
    favoritesView: false, // full video Favorites list
    favorites: [], // cached videos from GET /user/favorites
    favoriteIds: {}, // id -> true
    favoritesLoading: false,
    favoritesError: false,
    favoritesFetched: false, // true after first list attempt (stops home refetch loop)
    favoritesPage: 1,
    favoritesHasNext: false,
    openFlyoutId: null, // video id whose … menu is open
    historyBulkHydrating: false,
    historyBulkDone: false,
    modelFilter: 'recent', // models mode filter: recent | favorites | found
    alsoPage: 0, // also-in carousel page
    // Free-search filters: the Sort row shown while typing
    filters: { sort: '-uploadDate' },
  };

  const PAL_SORTS = [
    ['-uploadDate', 'Newest'],
    ['-views', 'Most viewed'],
    ['-likes', 'Most liked'],
    ['-bayesianRating', 'Best rated'],
  ];

  function palFiltersActive() {
    return !!(PAL.filters && PAL.filters.sort && PAL.filters.sort !== '-uploadDate');
  }

  function palClearFilters() {
    PAL.filters = { sort: '-uploadDate' };
  }

  /** Sort row: always on in "/" Search mode; otherwise while free-search has text. */
  function palRenderFiltersBar() {
    if (!PAL.filtersBar) return;
    const p = palParse(PAL.input ? PAL.input.value : '');
    const inSearchMode = p.prefix === '/';
    const freeTyping = !p.prefix && !!p.text;
    const show = (inSearchMode || freeTyping)
      && !PAL.historyView && !PAL.watchLaterView && !PAL.favoritesView
      && !PAL.modelView && !PAL.musicView && !PAL.tagView;
    PAL.filtersBar.classList.toggle('open', show);
    PAL.filtersBar.textContent = '';
    if (!show) return;
    const f = PAL.filters;
    const row = palEl('div', 'pmv-pal-filters-row');
    row.appendChild(palEl('label', '', 'Sort'));
    row.appendChild(palSegment('sort', 'Sort', PAL_SORTS, f.sort, v => {
      f.sort = v;
      palRenderFiltersBar();
      if (p.text) palFetch(true);
    }));
    PAL.filtersBar.appendChild(row);
  }

  /** Normalize music fields from search/history JSON into { artist, song, label }[]. */
  function videoMusicList(v) {
    const out = [];
    const add = (artist, song) => {
      // Guard against objects accidentally stored as artist/song
      if (artist != null && typeof artist === 'object') artist = artist.artist || artist.name || '';
      if (song != null && typeof song === 'object') song = song.song || song.title || song.name || '';
      artist = String(artist || '').trim();
      song = String(song || '').trim();
      if (!artist && !song) return;
      if (artist === '[object Object]' || song === '[object Object]') return;
      const label = [artist, song].filter(Boolean).join(' - ');
      if (!label || /\[object Object\]/i.test(label)) return;
      if (!out.some(x => x.label.toLowerCase() === label.toLowerCase())) {
        out.push({ artist, song, label });
      }
    };
    const structured = Array.isArray(v.music) ? v.music : [];
    structured.forEach(m => {
      if (typeof m === 'string') {
        const parts = m.split(/\s+-\s+/);
        add(parts[0], parts.slice(1).join(' - '));
      } else if (m && typeof m === 'object') {
        add(m.artist, m.song);
      }
    });
    const tags = Array.isArray(v.musicTags) ? v.musicTags : [];
    tags.forEach(s => {
      if (s && typeof s === 'object') {
        add(s.artist, s.song);
        return;
      }
      const str = String(s || '').trim();
      if (!str || /\[object Object\]/i.test(str)) return;
      const parts = str.split(/\s+-\s+/);
      add(parts[0], parts.slice(1).join(' - '));
    });
    return out;
  }

  /** Parse "Artist - Song" (or free text as song-only) for music mode queries. */
  function parseMusicQuery(text) {
    const s = String(text || '').trim();
    if (!s) return { artist: '', song: '' };
    const m = s.match(/^(.+?)\s+-\s+(.+)$/);
    if (m) return { artist: m[1].trim(), song: m[2].trim() };
    return { artist: '', song: s };
  }

  const MODEL_RECENT_KEY = 'xrayModelRecent';

  function touchRecentModel(name, image) {
    const k = nameKey(name);
    if (!k) return;
    const list = GM_getValue(MODEL_RECENT_KEY, []);
    const next = [{ name, image: image || null, ts: Date.now() }, ...list.filter(x => nameKey(x.name) !== k)].slice(0, 40);
    GM_setValue(MODEL_RECENT_KEY, next);
  }

  /** "emily willis" → "Emily Willis" */
  function formatStarName(s) {
    return String(s || '').trim().split(/\s+/).filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }

  function videoStarList(v) {
    const raw = v.starsTags || v.starTags || [];
    return (Array.isArray(raw) ? raw : []).map(formatStarName).filter(Boolean);
  }

  const PAL_ICONS = {
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    cmd: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>',
    at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    xray: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    disc: '<circle cx="12" cy="12" r="10"/><path d="M6 12c0-1.7.7-3.2 1.8-4.2"/><circle cx="12" cy="12" r="2"/><path d="M18 12c0 1.7-.7 3.2-1.8 4.2"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  };

  function palSvg(name, size = 16, filled = false) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PAL_ICONS[name] || name || ''}</svg>`;
  }

  function palIcon(name, size = 16, filled = false) {
    const holder = document.createElement('span');
    holder.innerHTML = palSvg(name, size, filled);
    return holder.firstElementChild;
  }

  /** Icon-only button. */
  function icoBtn(cls, icon, size = 16) {
    const b = palEl('button', cls);
    b.type = 'button';
    b.appendChild(palIcon(icon, size));
    return b;
  }

  // Last state drawn per control. Every save redraws the pane, so a new control starts
  // from the old state and moves to the new one; without this the thumb would jump.
  const palDrawn = {};
  function palMoveFrom(key, now, paint) {
    const was = palDrawn[key];
    paint(was === undefined ? now : was);
    if (was === undefined) { palDrawn[key] = now; return; }
    if (was !== now) requestAnimationFrame(() => requestAnimationFrame(() => { palDrawn[key] = now; paint(now); }));
  }

  /** On/off switch. */
  function palSwitch(id, label, on, onClick) {
    const b = palEl('button', 'ds-switch');
    b.type = 'button';
    b.tabIndex = -1;
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-label', label);
    b.appendChild(palEl('i'));
    palMoveFrom(id, on, v => b.setAttribute('aria-checked', String(v)));
    b.addEventListener('click', e => { e.stopPropagation(); onClick(); });
    return b;
  }

  /** Segmented control for 2 to 4 options: [[value, label], ...]. */
  function palSegment(id, label, options, current, onPick) {
    const g = palEl('div', 'ds-seg');
    g.setAttribute('role', 'group');
    g.setAttribute('aria-label', label);
    g.style.setProperty('--n', String(options.length));
    g.appendChild(palEl('i'));
    const btns = options.map(([v, l]) => {
      const b = palEl('button', '', l);
      b.type = 'button';
      b.addEventListener('click', e => { e.stopPropagation(); if (v !== options[idx][0]) onPick(v); });
      g.appendChild(b);
      return b;
    });
    const idx = Math.max(0, options.findIndex(([v]) => v === current));
    palMoveFrom(id, idx, i => btns.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i))));
    return g;
  }

  /** The row highlight: one element that slides to the selected row. Cards keep their own frame. */
  function palPlaceHl() {
    const list = PAL.list;
    const sel = list.querySelector('.pmv-pal-row.sel:not(.pmv-pal-ach)');
    let hl = list.querySelector('.pmv-pal-hl');
    if (!sel) { if (hl) hl.remove(); return; }
    const fresh = !hl;
    if (fresh) {
      hl = palEl('div', 'pmv-pal-hl');
      hl.style.transition = 'none';
      list.insertBefore(hl, list.firstChild);
    }
    hl.style.height = sel.offsetHeight + 'px';
    hl.style.transform = 'translateY(' + sel.offsetTop + 'px)';
    if (fresh) { void hl.offsetWidth; hl.style.transition = ''; }
  }

  function palEl(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Navbar sections of the site, opened in a new tab.
  const PAL_NAV = [
    ['Discover', '/discover', '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>'],
    ['Most Popular', '/popular', '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>'],
    ['Trending', '/trending', '<path d="M16 7h6v6"/><path d="m22 7l-8.5 8.5l-5-5L2 17"/>'],
    ['Browse', '/browse', '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M9 3v18m6-18v18"/>'],
    ['Playlists', '/playlists', '<path d="M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13"/>'],
    ["I'm Feeling Lucky", '/random', '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"/><circle cx="4" cy="20" r="2"/>'],
    ['PMV TOK', '/pmv-tok', '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/>'],
    ['Livestream', '/stream', '<path d="M16.247 7.761a6 6 0 0 1 0 8.478m2.828-11.306a10 10 0 0 1 0 14.134m-14.15 0a10 10 0 0 1 0-14.134m2.828 11.306a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>'],
  ];

  function palHotkey(key) {
    try { if (HOTKEYS[key]) HOTKEYS[key](); } catch (_) {}
  }


  function palIsOpen() {
    const b = document.getElementById('pmv-float-search-backdrop');
    return !!(b && b.classList.contains('open'));
  }

  function palCommands() {
    const unlocked = ACHIEVEMENTS.filter(x => isUnlocked(x.id)).length;
    const xrayIcon = '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-1a5 5 0 0 1 10 0v1"/>';
    return [
      { t: 'view', id: 'settings', label: 'Settings', sub: 'Appearance, layout, player, X-Ray', desc: 'Every setting, by section. You can also type its name from here.', words: 'preferences options', icon: TOAST_ICONS.sliders },
      { t: 'view', id: 'ach', label: 'Achievements', sub: unlocked + ' of ' + ACHIEVEMENTS.length + ' unlocked', words: 'trophy', icon: TROPHY_ICON },
      { t: 'cmd', label: 'Open X-Ray spotlight', desc: 'Shows who is in the video. Same as pressing X.', words: 'performers', icon: xrayIcon, run: () => palHotkey('x') },
      { t: 'cmd', label: 'Keyboard shortcuts', desc: 'Shows every hotkey on the page. Same as pressing ?.', words: 'keys help', icon: TOAST_ICONS.info, run: () => palHotkey('?') },
    ];
  }

  function palLinks() {
    return PAL_NAV.map(([label, path, icon]) => ({
      t: 'cmd', label, sub: 'pmvhaven.com' + path, desc: 'Opens in a new tab.', icon,
      run: () => window.open('https://pmvhaven.com' + path, '_blank', 'noopener'),
    }));
  }
  // ---- Settings in the palette ----------------------------------------------
  // Sections are data. Values are read from `settings` and written through save(),
  // the single write path shared by every setting. Each item has one control, drawn in its row.
  function palRangeOf(key) {
    const e = Object.values(SLIDERS).flat().find(x => x[0] === key);
    return { min: e[2], max: e[3], step: e[4] };
  }

  /** Empties a stored map. Returns the function that puts it back. */
  function palWipe(key) {
    const old = GM_getValue(key, {});
    GM_setValue(key, {});
    return () => {
      GM_setValue(key, { ...old, ...GM_getValue(key, {}) });
      showToast('Restored', 'info');
      if (palIsOpen()) palRender(true);
    };
  }

  /** `more` can hold: sub (second line of the row), words (extra search words) and preview (a name in PAL_PREVIEWS). */
  function palSettingSections() {
    const B = (k, label, desc, more) => ({ t: 'bool', k, label, desc, ...more });
    const R = (k, label, desc, u = '', more) => ({ t: 'range', k, label, desc, u, ...palRangeOf(k), ...more });
    const E = (k, label, desc, options, more) => ({ t: 'enum', k, label, desc, options, ...more });
    const T = (k, label, desc, more) => ({ t: 'text', icon: TOAST_ICONS.key, k, label, desc, ...more });
    const A = (label, desc, icon, run, more) => ({ t: 'act', label, desc, icon, run, ...more });
    const I = TOAST_ICONS;
    const page = { preview: 'page' }, goon = { preview: 'goon' }, glow = { preview: 'glow' }, xray = { preview: 'xray' };
    return [
      { title: 'Appearance', items: [
        { t: 'color', k: 'accentColor', label: 'Accent color', desc: 'The color of buttons, selection and links.', options: getPresets().map(hex => [hex, PRESET_NAMES[hex] || hex]), words: 'theme colour preset', preview: 'accent' },
        { t: 'custom', k: 'accentColor', id: 'accentCustom', label: 'Custom color', desc: 'Any color you like. Save it as a preset to keep it in the row above.', words: 'accent colour hex picker', preview: 'accent' },
        A('Save color as preset', 'Adds the current accent color to your presets.', I.palette, palSavePreset, { words: 'accent' }),
        A('Reset accent color', 'Puts the accent color back to the original.', I.palette, () => save('accentColor', DEFAULT_ACCENT), { words: 'default' }),
        { t: 'page', k: 'fontFamily', label: 'Site font', sub: palFontName(settings.fontFamily), desc: 'The typeface of the site and the enhancer.', view: 'font', words: 'typeface typography ' + FONT_OPTIONS.map(f => f[1]).join(' '), preview: 'font' },
        { t: 'page', k: 'logoFont', label: 'Logo font', sub: logoFont(settings.logoFont)[0], desc: 'The typeface of the name in the header.', view: 'logo', words: 'typeface typography title name header ' + Object.values(LOGO_FONTS).map(f => f[0]).join(' '), preview: 'logo' },
        R('searchBgBlur', 'Palette backdrop blur', 'How much the page behind the palette blurs.', 'px', { words: 'search background', preview: 'blur' }),
        B('reducedMotion', 'Reduce motion', 'Turns off most animations in the panel, toasts and overlays.', { words: 'reduced animation' }),
        B('sounds', 'Sound effects', 'Soft tones for the palette, X-Ray, favorites, Watch Later, errors and achievements.', { words: 'audio mute' }),
      ]},
      { title: 'Layout', items: [
        B('hideRightColumn', 'Hide recommendations', 'Hides the suggested videos column. On the new video page, hides everything below the title.', { ...page, words: 'up next comments cinema right column sidebar' }),
        B('hideHeader', 'Hide header', 'Hides the top bar until the pointer touches the top edge.', page),
        R('headerTopMargin', 'Top space', 'The gap left at the top when the header is hidden.', 'px', { ...page, sub: 'With no header', words: 'margin above content' }),
        R('pageMargin', 'Side margins', 'Space on each side. Needs recommendations hidden, except on the new video page.', 'px', { ...page, sub: 'With no recommendations', words: 'page' }),
        R('gridColumns', 'Grid columns', 'Video cards per row. Auto keeps the site\'s own layout.', '', { sub: 'Cards per row', preview: 'grid' }),
        B('perPageProfiles', 'Per-page settings', 'Videos and playlists each keep their own layout, Goon and queue settings.', { words: 'profiles' }),
      ]},
      { title: 'Player', items: [
        B('videoPage', 'New video page', 'Full-width player, details in a card (I), and more videos in a grid. Off brings back the page of the site.', { words: 'layout redesign' }),
        B('theaterMode', 'Theater mode', 'Widens the player and hides everything around it.', page),
        B('goonMode', 'Goon mode', 'Full-screen player with the action bar. Works on video, playlist and random pages.', goon),
        R('goonVideoSize', 'Video size', 'How much of the screen the player fills in Goon mode.', '%', { ...goon, sub: 'In Goon mode' }),
        B('autoPip', 'Picture-in-picture on tab switch', 'Switch tabs during playback and the video floats in a small window.', { words: 'auto pip' }),
        B('shakePreview', 'Shake to preview', 'Wiggle the pointer on a video card to play it in a small window. Move sideways to scrub, press W for Watch Later, hold the mouse button to open the page at the same second.'),
        E('shakeSensitivity', 'Shake sensitivity', 'How little wiggle opens the preview.', [['low', 'Low'], ['normal', 'Normal'], ['high', 'High']]),
      ]},
      { title: 'Goon action bar', items: [
        B('goonAutoHide', 'Auto-hide action bar', 'Hides the action bar after a few idle seconds. Move the mouse to bring it back.', goon),
        R('goonAutoHideDelay', 'Hide after', 'Idle seconds before the action bar hides.', 's', { sub: 'Idle time' }),
        R('goonActionsScale', 'Button size', 'Size of the action buttons.', '×', { ...goon, words: 'scale' }),
        R('toastGoonOffset', 'Message height', 'How far status messages sit above the bottom edge in Goon mode.', 'px', { ...goon, words: 'toast' }),
        ...BTN_LABELS.map(([k, label]) => B(k, label + ' button', 'Shows the ' + label + ' button on the action bar.', goon)),
      ]},
      { title: 'Ambient lighting', items: [
        B('ambientMode', 'Ambient lighting', 'Tints the page with colors from the video.', { ...glow, words: 'glow' }),
        R('ambientSpread', 'Glow spread', 'How far the glow reaches.', '%', glow),
        R('ambientBlur', 'Glow blur', 'How soft the glow is.', 'px', glow),
        R('ambientBrightness', 'Glow brightness', 'How strong the glow is.', '', glow),
        R('ambientSaturate', 'Glow saturation', 'How vivid the glow is.', '', glow),
        R('ambientScale', 'Glow scale', 'How big the glow layer is.', '', glow),
      ]},
      { title: 'Playlist', items: [
        B('plHidden', 'Hide queue', 'Hides the queue on playlist pages.', { words: 'playlist panel' }),
        R('plWidth', 'Queue width', 'Width of the queue, collapsed and expanded.', 'px', { ...goon, words: 'playlist panel' }),
        R('plGoonOffset', 'Queue height', 'How far the queue sits above the bottom edge in Goon mode.', 'px', { ...goon, sub: 'In Goon mode', words: 'playlist panel offset' }),
        B('plShowControls', 'Shuffle, loop and auto buttons', 'Shows the playback buttons above the queue.', goon),
      ]},
      { title: 'Metronome & session', items: [
        A('Start or stop metronome', 'Same as pressing M.', I.metro, () => palHotkey('m'), { words: 'toggle' }),
        A('Tap tempo', 'Press Enter on each beat, or B outside the palette.', I.metro, () => palHotkey('b'), { words: 'bpm' }),
        R('metroBpm', 'Tempo', 'Beats per minute.', 'BPM'),
        R('metroVolume', 'Click volume', 'How loud the click is.', '%'),
        E('metroSound', 'Click sound', 'The sound on each beat.', METRO_SOUNDS, { words: 'woodblock' }),
        B('metroPulse', 'Edge flash on each beat', 'A soft accent flash around the player.', { words: 'pulse' }),
        B('metroAmbientPulse', 'Glow pulse', 'Brightens the ambient glow on each beat. Needs ambient lighting on.'),
        B('showSessionTimer', 'Session timer', 'A small clock at the top of the page. Press C to show or hide it. Click it to pause.', { ...page, icon: I.clock, words: 'clock' }),
        R('sessionGoalMin', 'Session goal', 'Minutes to aim for. A toast and a coin mark when you reach it.', 'min'),
        A('Reset session timer', 'Starts the goal over from zero.', I.clock, () => { resetSessionGoalProgress(); showToast('Session timer reset', 'clock'); }),
      ]},
      { title: 'Favorites', items: [
        B('favCue', 'Favorite cue', 'A card slides in when one of your favorites is in the video, before you pause.'),
        B('favSound', 'Heartbeat sound', 'A soft lub-dub that matches the cue\'s heartbeat.'),
        B('favFirst', 'Favorites first', 'Puts favorites at the front of the performer row.'),
        B('favOnly', 'Only open for favorites', 'The spotlight opens on pause only when a favorite is in the video.'),
        B('favBirthdays', 'Birthday chips', 'Shows a chip on a favorite with a birthday in the next 7 days.'),
      ]},
      { title: 'X-Ray', items: [
        B('xrayEnabled', 'Show performers on pause', 'Shows performer photos and names when a video pauses.', xray),
        B('xrayAutoSpotlight', 'Open the card straight away', 'Skips the pill and opens the performer card as soon as the video pauses.', { ...xray, words: 'auto spotlight' }),
        B('xrayShowFlags', 'Nationality flags', 'Shows the performer\'s flag on the photo.', { ...xray, words: 'country' }),
        R('xrayPillBottom', 'Pill height', 'Distance of the performer pill above the bottom edge.', 'px', xray),
        B('xrayShowSeen', 'Other videos with this performer', 'Lists the other videos you watched with this performer.'),
        B('xrayHistory', 'Remember what you watch', 'Saves which performers appear in each video you watch.', { words: 'watched history' }),
        R('xrayMaxNames', 'Names per video', 'The most performer names taken from one video.', ''),
        R('xrayConcurrency', 'Lookups at once', 'How many lookups run at the same time.', '', { words: 'parallel' }),
        R('xrayHitDays', 'Keep matches', 'How long a found performer stays saved.', 'days', { words: 'cache' }),
        R('xrayMissDays', 'Keep misses', 'How long a name with no match stays saved.', 'days', { words: 'cache' }),
        R('xrayCacheMax', 'Lookup cache size', 'Oldest lookups are dropped past this.', '', { words: 'limit' }),
        R('xrayHistoryMax', 'History size', 'Oldest watched videos are dropped past this.', '', { words: 'limit watch' }),
        { t: 'info', id: 'xrayStats', icon: PAL_ICONS.xray, label: 'X-Ray stats', sub: historyEntries().length + ' videos recorded', desc: 'What X-Ray has saved so far.', words: 'cache', pane: palXrayStats },
      ]},
      { title: 'API keys', items: [
        T('tpdbToken', 'ThePornDB API key', 'Bring your own key for X-Ray performer lookups.', { words: 'token' }),
        T('pmvApiKey', 'PMVHaven API key', 'Optional. From pmvhaven.com/api-keys. Used for your lists when the session cookie is not enough.', { words: 'token' }),
        A('Test ThePornDB key', 'Sends a quick test request and shows the result.', I.key, palTestKey),
        A('Test PMVHaven API key', 'Sends a quick test request and shows the result.', I.key, palTestPmvKey),
      ]},
      { title: 'Data', items: [
        A('Save settings to a file', 'Downloads every setting as one JSON file.', I.download, exportSettings, { words: 'backup export' }),
        A('Load settings from a file', 'Restores settings from a file you saved earlier.', I.upload, palPickSettingsFile, { words: 'backup import restore' }),
        A('Export lookups', 'Saves your lookups, watched history and picks to a file.', I.download, () => exportXrayData(), { words: 'backup x-ray' }),
        A('Clear lookup cache', 'Forgets saved lookups. The next pause looks them up again.', I.trash, () => { const undo = palWipe(XRAY_CACHE_KEY); flagSet('xrayCacheCleared', 1); evaluateAchievements(); showToast('X-Ray lookup cache cleared', 'trash', { undo }); }),
        A('Forget picks', 'Forgets which match you chose for each name.', I.trash, () => { const undo = palWipe(XRAY_PICKS_KEY); showToast('Picks forgotten', 'trash', { undo }); }),
        A('Clear watched history', 'Forgets which videos each performer appeared in.', I.trash, () => { const undo = palWipe(XRAY_APPEAR_KEY); showToast('Watched history cleared', 'trash', { undo }); }),
        A('Check page health', 'Looks for page elements the site may have renamed. The player and the action bar are only checked on pages with a video.', I.info,
          () => { runHealthCheck(); flagSet('healthRecheck', 1); evaluateAchievements(); palRender(true); }, { sub: palHealthStatus(), words: 'status again', pane: palHealthPane }),
      ]},
      { title: 'Developer', items: [
        B('debugBlur', 'Debug blur', 'Blurs every image and video, so a screenshot can be shared.', { sub: 'For screenshots', words: 'censor hide privacy', preview: 'debug' }),
        R('debugBlurPx', 'Debug blur strength', 'How strong the blur is. Videos get three times as much.', 'px', { icon: I.debugBlur, sub: 'Used while blur is on', words: 'screenshot', preview: 'debug' }),
      ]},
      { title: 'Info', items: [
        { t: 'info', id: 'info', icon: I.info, label: 'PMVHaven Enhancer', sub: 'Version ' + VERSION, desc: '', words: 'about shortcuts keys help backup', fullPane: palInfoPane },
      ]},
    ];
  }

  const PRESET_NAMES = { '#f97316': 'Orange', '#ff24af': 'Pink', '#22d3ee': 'Cyan', '#a78bfa': 'Violet' };
  const palFontName = value => (FONT_OPTIONS.find(f => f[0] === value) || [0, value])[1];

  function palFontRows() {
    return FONT_OPTIONS.map(([value, label]) => {
      const on = settings.fontFamily === value;
      return palSetRow({ t: 'act', id: 'font:' + value, icon: on ? 'check' : TOAST_ICONS.type, label, sub: on ? 'In use' : '', desc: '', font: value, preview: 'font', run: () => save('fontFamily', value) });
    });
  }

  function palLogoFontRows() {
    return Object.entries(LOGO_FONTS).map(([value, [label]]) => {
      const on = settings.logoFont === value;
      return palSetRow({ t: 'act', id: 'logo:' + value, icon: on ? 'check' : TOAST_ICONS.type, label, sub: on ? 'In use' : '', desc: '', font: value, preview: 'logo', run: () => save('logoFont', value) });
    });
  }

  /** Text beside a slider. */
  function palValueText(item) {
    const v = Number(settings[item.k]);
    if (item.k === 'gridColumns' && !v) return 'Auto';
    if (item.k === 'sessionGoalMin' && !v) return 'Off';
    if (item.k === 'metroVolume') return Math.round(v * 100) + '%';
    const dec = (String(item.step).split('.')[1] || '').length;
    return v.toFixed(dec) + (item.u && !['%', '×'].includes(item.u) ? ' ' : '') + (item.u === 'days' && v === 1 ? 'day' : item.u);
  }

  /** The left and right arrows change these. */
  const palAdjustable = r => !!r && r.t === 'set' && ['range', 'enum', 'color'].includes(r.item.t);

  function palNudge(item, dir, wraps) {
    if (item.t === 'range') {
      const dec = (String(item.step).split('.')[1] || '').length;
      const v = Math.min(item.max, Math.max(item.min, Number((Number(settings[item.k]) + dir * item.step).toFixed(dec))));
      if (v !== Number(settings[item.k])) save(item.k, v, false);
      return;
    }
    const n = item.options.length;
    const at = item.options.findIndex(([v]) => v === settings[item.k]) + dir;
    const next = item.options[wraps ? (at + n) % n : Math.max(0, Math.min(n - 1, at))];
    if (next && next[0] !== settings[item.k]) save(item.k, next[0], false);
  }

  const palSetRow = item => ({ t: 'set', item, label: item.label, sub: item.sub });

  /** The control at the end of a row. */
  function palControl(r, i) {
    const item = r.item;
    const end = palEl('span', 'ds-row-end');
    const pick = value => { PAL.index = i; save(item.k, value); };
    if (item.t === 'bool') {
      end.appendChild(palSwitch(palKey(r), item.label, !!settings[item.k], () => pick(!settings[item.k])));
    } else if (item.t === 'enum') {
      end.appendChild(palSegment(palKey(r), item.label, item.options, settings[item.k], pick));
    } else if (item.t === 'range') {
      end.appendChild(DS.range(item.label, item, settings[item.k]));
      const inp = end.firstChild;
      inp.nextElementSibling.textContent = palValueText(item);
      inp.addEventListener('pointerdown', () => { PAL.dragging = true; });
      inp.addEventListener('input', () => {
        palSaveInPlace(item, Number(inp.value));
        DS.setRange(inp, inp.value);
        inp.nextElementSibling.textContent = palValueText(item);
        palSelect(i, false);
      });
    } else if (item.t === 'color') {
      end.classList.add('pmv-pal-swatches');
      item.options.forEach(([hex, name]) => {
        const b = palEl('button', 'ds-swatch');
        b.type = 'button';
        b.tabIndex = -1;
        b.dataset.tip = name;
        b.setAttribute('aria-label', name);
        b.setAttribute('aria-pressed', String(hex === String(settings.accentColor).toLowerCase()));
        b.style.setProperty('--swatch', hex);
        b.addEventListener('click', e => { e.stopPropagation(); pick(hex); });
        end.appendChild(b);
      });
    } else if (item.t === 'custom') {
      const inp = palEl('input', 'ds-swatch');
      inp.type = 'color';
      inp.tabIndex = -1;
      inp.value = settings.accentColor;
      inp.setAttribute('aria-label', item.label);
      inp.addEventListener('click', e => { e.stopPropagation(); palSelect(i, false); });
      inp.addEventListener('input', () => palSaveInPlace(item, inp.value));
      inp.addEventListener('change', () => pick(inp.value));
      end.appendChild(inp);
    } else if (item.t === 'text') {
      end.appendChild(palKeyField(item, i));
    } else if (item.t === 'page' || item.t === 'info') {
      end.appendChild(palIcon('right', 14));
    }
    return end;
  }

  /** Saves without drawing the rows again, which would end a drag, close the color picker or lose a click. */
  function palSaveInPlace(item, value) {
    const was = PAL.dragging;
    PAL.dragging = true;
    save(item.k, value, false);
    PAL.dragging = was;
  }

  /** Field for an API key. It saves on Enter and when it loses the focus. */
  function palKeyField(item, i) {
    const holder = document.createDocumentFragment();
    const inp = palEl('input', 'pmv-pal-key');
    inp.type = 'password';
    inp.value = String(settings[item.k] || '');
    inp.placeholder = 'Paste your key';
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    inp.tabIndex = -1;
    inp.setAttribute('aria-label', item.label);
    inp.addEventListener('click', e => { e.stopPropagation(); palSelect(i, false); });
    inp.addEventListener('change', () => {
      inp.value = inp.value.trim();
      palSaveInPlace(item, inp.value);
      showToast(inp.value ? item.label + ' saved' : item.label + ' removed', 'key'); // never the key itself
    });
    inp.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key !== 'Enter' && e.key !== 'Escape') return;
      e.preventDefault();
      if (e.key === 'Escape') inp.value = String(settings[item.k] || '');
      PAL.input.focus();
    });
    const eye = icoBtn('pmv-pal-act', 'eye', 14);
    eye.tabIndex = -1;
    eye.dataset.tip = 'Show or hide the key';
    eye.setAttribute('aria-label', 'Show or hide the key');
    eye.addEventListener('click', e => { e.stopPropagation(); inp.type = inp.type === 'password' ? 'text' : 'password'; });
    holder.append(inp, eye);
    return holder;
  }

  // ---- Finding settings -----------------------------------------------------

  /** Commands, then every setting by section, then the links. Each row shows once. */
  function palCommandGroups() {
    return [
      { label: 'Commands', rows: palCommands() },
      ...palSettingSections().map(s => ({ label: s.title, rows: s.items.map(palSetRow) })),
      { label: 'Go to', links: true, rows: palLinks() },
    ];
  }

  function palRowText(r, group) {
    const item = r.item || r;
    return [group, r.label, r.sub, item.desc, item.words, ...(item.options || []).map(o => o[1])].join(' ').toLowerCase();
  }

  /** Groups for ">": all but the links when nothing is typed, else the rows with every typed word. */
  function palFind(q) {
    const words = q.split(/\s+/).filter(Boolean);
    return palCommandGroups()
      .filter(g => words.length || !g.links)
      .map(g => ({ label: g.label, rows: g.rows.filter(r => words.every(w => palRowText(r, g.label).includes(w))) }));
  }

  /** The best few of them for a plain search, by title first, so they do not bury the videos. */
  function palFindTop(q) {
    const score = r => { const t = r.label.toLowerCase(); return t === q ? 0 : t.startsWith(q) ? 1 : t.includes(q) ? 2 : 3; };
    return palFind(q).flatMap(g => g.rows).sort((a, b) => score(a) - score(b)).slice(0, 4);
  }

  /** X-Ray stats block in the palette, with a Refresh button. */
  function palXrayStats(d) {
    const now = Date.now();
    const cache = GM_getValue(XRAY_CACHE_KEY, {});
    const entries = Object.keys(cache).filter(k => cache[k] && typeof cache[k].ts === 'number');
    const hits = entries.filter(k => cache[k].data && now - cache[k].ts < settings.xrayHitDays * 86400000);
    const misses = entries.filter(k => !cache[k].data && now - cache[k].ts < settings.xrayMissDays * 86400000);
    const oldest = entries.reduce((m, k) => Math.min(m, cache[k].ts), Infinity);
    const kb = JSON.stringify(cache).length / 1024;
    const appear = GM_getValue(XRAY_APPEAR_KEY, {});
    const seen = new Map();
    Object.keys(appear).forEach(k => (appear[k].performers || []).forEach(n => {
      const key = nameKey(n);
      const row = seen.get(key) || { name: n, n: 0 };
      row.n += 1;
      seen.set(key, row);
    }));
    const top = [...seen.values()].sort((a, b) => b.n - a.n).slice(0, 5);
    const picks = Object.keys(GM_getValue(XRAY_PICKS_KEY, {})).length;
    let age = '—';
    if (entries.length && isFinite(oldest)) {
      const days = Math.floor((now - oldest) / 86400000);
      age = days < 1 ? 'today' : days + ' d ago';
    }
    const size = kb < 1024 ? kb.toFixed(1) + ' KB' : (kb / 1024).toFixed(2) + ' MB';

    const grid = palEl('div', 'pmv-pal-stats');
    [
      [hits.length, 'performers cached'],
      [misses.length, 'misses cached'],
      [size, 'cache size'],
      [age, 'oldest entry'],
      [historyEntries().length, 'videos recorded'],
      [picks, 'picks saved'],
    ].forEach(([v, l]) => {
      const c = palEl('div', 'pmv-pal-stat');
      c.append(palEl('b', '', String(v)), palEl('span', '', l));
      grid.appendChild(c);
    });
    d.appendChild(grid);
    if (top.length) {
      d.appendChild(palEl('div', 'pmv-pal-lbl', 'Most seen'));
      top.forEach(r => d.appendChild(palEl('div', 'pmv-pal-setval', r.name + '  ·  ' + r.n + '×')));
    }
  }

  /** Pane of one setting: its name, what it does and a preview of the effect. The control is in the row. */
  function palSettingDetail(d, item) {
    if (item.fullPane) return item.fullPane(d);
    d.appendChild(palEl('div', 'pmv-pal-title', item.label));
    if (item.desc) d.appendChild(palEl('div', 'pmv-pal-hint', item.desc));
    if (item.pane) item.pane(d);
    if (item.preview) d.appendChild(PAL_PREVIEWS[item.preview](item));
  }

  /** Look: save the current accent color as a preset. */
  function palSavePreset() {
    const cur = String(settings.accentColor).toLowerCase();
    const list = getPresets();
    if (list.includes(cur)) return showToast('Color is already a preset', 'palette');
    if (list.length >= PRESET_MAX) return showToast(`Preset limit reached (${PRESET_MAX})`, 'alert');
    GM_setValue('accentPresets', [...list, cur]);
    showToast('Preset saved', 'palette');
    palRender(true);
  }

  /** Quick ThePornDB auth check. */
  async function palTestKey() {
    showToast('Testing ThePornDB key…', 'info');
    try {
      await tpdbFetch('/performers?q=a&per_page=1');
      sfx('ok');
      showToast('ThePornDB key OK', 'info');
    } catch (err) {
      const detail = err && err.message ? ': ' + err.message : '';
      showToast('ThePornDB key failed' + detail, 'alert');
    }
  }

  /** Quick PMVHaven auth check (API key and/or session cookie). */
  async function palTestPmvKey() {
    const hasKey = !!String(settings.pmvApiKey || '').trim();
    showToast('Testing PMVHaven API…', 'info');
    try {
      await siteApiFetch('/api/user/watch-later?page=1&limit=1');
      sfx('ok');
      showToast(hasKey ? 'PMVHaven API key OK' : 'PMVHaven session OK', 'info');
    } catch (err) {
      showToast(apiErrorMessage(err, hasKey), 'alert');
    }
  }

  function palPickSettingsFile() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'application/json,.json';
    inp.addEventListener('change', () => { if (inp.files && inp.files[0]) importSettings(inp.files[0]); });
    inp.click();
  }

  /** Health: value for one page check, from the last run. */
  function palHealthValue(label) {
    if (!healthState.checkedAt) return 'Not checked';
    const r = healthState.results.find(x => x.label === label);
    if (!r) return 'Not on this page';
    return r.ok ? 'Found' : 'Not found';
  }

  function palHealthStatus() {
    if (!healthState.checkedAt) return 'Not checked yet';
    return healthState.failing.length ? healthState.failing.length + ' not found, the site may have changed' : 'Everything was found';
  }

  function palHealthPane(d) {
    const grid = palEl('div', 'pmv-pal-stats');
    HEALTH_CHECKS.forEach(c => {
      const cell = palEl('div', 'pmv-pal-stat');
      cell.append(palEl('b', 'pmv-pal-health', palHealthValue(c.label)), palEl('span', '', c.label));
      grid.appendChild(cell);
    });
    d.appendChild(grid);
  }

  function palInfoPane(d) {
    DS.info(d, {
      icon: palIcon(TOAST_ICONS.info, 30), name: 'PMVHaven Enhancer', version: VERSION,
      lines: ['Performer lookups, a quick command palette and Goon mode controls for PMVHaven.'],
      shortcuts: HOTKEY_HELP.flatMap(([, rows]) => rows.map(([keys, label]) => [keys.split(/ \/ | (?=Space)/), label])),
    });
  }

  function palAchRow(a) {
    const hidden = a.hidden && !isUnlocked(a.id);
    return { t: 'ach', a, label: hidden ? 'Hidden achievement' : a.name, sub: hidden ? 'Keep exploring.' : a.desc };
  }

  /** Achievement row: name, description and progress are always visible. */
  function palAchCard(r, i) {
    const un = isUnlocked(r.a.id);
    let cur = 0;
    try { cur = Number(r.a.value()) || 0; } catch (_) { cur = 0; }
    const target = r.a.target || 1;
    const pct = un ? 100 : Math.max(0, Math.min(100, Math.round((cur / target) * 100)));
    const el = palEl('div', 'pmv-pal-row pmv-pal-ach' + (un ? ' unlocked' : '') + (i === PAL.index ? ' sel' : ''));
    el.dataset.i = String(i);
    const ico = palEl('div', 'pmv-pal-ach-ico');
    ico.appendChild(palIcon(TROPHY_ICON, 16));
    const txt = palEl('div', 'pmv-pal-ach-txt');
    txt.append(palEl('div', 'pmv-pal-ach-t', r.label), palEl('div', 'pmv-pal-ach-d', r.sub));
    const when = un && achStore.unlocked[r.a.id] ? 'Unlocked ' + new Date(achStore.unlocked[r.a.id]).toLocaleDateString() : '';
    const prog = palEl('div', 'pmv-pal-ach-p', un ? when : formatAchProgress(cur, target));
    const bar = palEl('div', 'pmv-pal-ach-bar');
    const fill = palEl('i');
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    txt.append(prog, bar);
    el.append(ico, txt);
    el.addEventListener('click', () => { PAL.touched = true; if (PAL.index === i) palActivate(); else palSelect(i, false); });
    return el;
  }

  /** One achievement tile for the grid: gold when unlocked, gray when locked. */
  function palAchTile(a) {
    const un = isUnlocked(a.id);
    const hidden = a.hidden && !un;
    let cur = 0;
    try { cur = Number(a.value()) || 0; } catch (_) { cur = 0; }
    const target = a.target || 1;
    const pct = un ? 100 : Math.max(0, Math.min(100, Math.round((cur / target) * 100)));
    const el = palEl('div', 'pmv-pal-ach-tile' + (un ? ' unlocked' : ''));
    const ico = palEl('div', 'pmv-pal-ach-ico');
    ico.appendChild(palIcon(TROPHY_ICON, 16));
    const when = un && achStore.unlocked[a.id] ? 'Unlocked ' + new Date(achStore.unlocked[a.id]).toLocaleDateString() : '';
    const bar = palEl('div', 'pmv-pal-ach-bar');
    const fill = palEl('i');
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    el.append(
      ico,
      palEl('div', 'pmv-pal-ach-t', hidden ? 'Hidden achievement' : a.name),
      palEl('div', 'pmv-pal-ach-d', hidden ? 'Keep exploring.' : a.desc),
      palEl('div', 'pmv-pal-ach-p', un ? when : formatAchProgress(cur, target)),
      bar
    );
    return el;
  }

  /** Achievements page in the detail pane: every achievement as a grid card, shown on selection. */
  function palAchGrid(d) {
    const n = ACHIEVEMENTS.filter(x => isUnlocked(x.id)).length;
    d.appendChild(palIcon(TROPHY_ICON, 26));
    d.appendChild(palEl('div', 'pmv-pal-title', 'Achievements'));
    d.appendChild(palEl('div', 'pmv-pal-setval', n + ' of ' + ACHIEVEMENTS.length + ' unlocked'));
    const grid = palEl('div', 'pmv-pal-agrid');
    ACHIEVEMENTS.forEach(a => grid.appendChild(palAchTile(a)));
    d.appendChild(grid);
  }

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

  function palParse(raw) {
    // Prefer the hidden mode state; still strip a leading prefix char if it somehow got into the box
    const s = String(raw || '').replace(/^\s+/, '');
    const c = s.charAt(0);
    if (c === '/' || c === '>' || c === '@' || c === '#' || c === '~') {
      return { prefix: c, text: s.slice(1).trim() };
    }
    return { prefix: PAL.mode || '', text: String(raw || '').trim() };
  }

  function palSlugify(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function palVideoUrl(v) {
    return 'https://pmvhaven.com/video/' + palSlugify(v.title) + '_' + (v.oldId || v._id);
  }

  function palRemember(q) {
    q = String(q || '').trim();
    if (!q) return;
    const list = GM_getValue(SEARCH_HISTORY_KEY, []).filter(x => x.toLowerCase() !== q.toLowerCase());
    list.unshift(q);
    GM_setValue(SEARCH_HISTORY_KEY, list.slice(0, SEARCH_HISTORY_MAX));
  }

  function palKey(r) {
    if (r.t === 'set') return 'set:' + (r.item.id || r.item.k || r.item.label);
    if (r.t === 'video') return 'video:' + (r.v && r.v._id);
    if (r.t === 'more') return 'more:' + r.kind;
    return r.t + ':' + (r.name || r.tag || r.q || r.label || r.url || r.title || '');
  }

  function palModels(q, opts = {}) {
    const home = !!opts.home;
    const filter = opts.filter || PAL.modelFilter || 'recent';
    const favMap = favoritesMap();
    const recent = GM_getValue(MODEL_RECENT_KEY, []);
    const featured = new Map(); // nameKey → count from history performers
    Object.values(GM_getValue(XRAY_APPEAR_KEY, {})).forEach(e => {
      (e.performers || []).forEach(n => {
        const k = nameKey(n);
        if (!k) return;
        featured.set(k, (featured.get(k) || 0) + 1);
      });
    });

    const byKey = new Map();
    const ensure = (name, image) => {
      const k = nameKey(name);
      if (!k) return null;
      let cur = byKey.get(k);
      if (!cur) {
        cur = { name, image: image || null, fav: !!favMap[k], ts: 0, count: featured.get(k) || 0 };
        byKey.set(k, cur);
      }
      if (image && !cur.image) cur.image = image;
      if (favMap[k]) cur.fav = true;
      return cur;
    };

    recent.forEach(r => {
      const cur = ensure(r.name, r.image);
      if (cur) cur.ts = Math.max(cur.ts, r.ts || 0);
    });
    Object.values(favMap).forEach(f => ensure(f.name, f.image || (f.images || [])[0]));
    // X-Ray cache entries are { data: { query, candidates }, ts }: use the picked/best candidate's image
    Object.entries(GM_getValue(XRAY_CACHE_KEY, {})).forEach(([key, c]) => {
      if (!c || !c.data || !Array.isArray(c.data.candidates)) return;
      const hit = resolvePick(c.data, key);
      if (hit && hit.name) ensure(hit.name, hit.image || (hit.images || [])[0] || null);
    });
    featured.forEach((count, k) => {
      // ensure featured names exist even without recent/fav
      if (!byKey.has(k)) {
        // recover a display name from history
        for (const e of Object.values(GM_getValue(XRAY_APPEAR_KEY, {}))) {
          const hit = (e.performers || []).find(n => nameKey(n) === k);
          if (hit) { ensure(hit, null); break; }
        }
      }
      const cur = byKey.get(k);
      if (cur) cur.count = count;
    });

    let list = [...byKey.values()];
    if (q) list = list.filter(m => m.name.toLowerCase().includes(q));

    if (filter === 'favorites') {
      list = list.filter(m => m.fav).sort((a, b) => a.name.localeCompare(b.name));
    } else if (filter === 'found') {
      list = list.filter(m => m.count > 0).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    } else {
      // recent — manually searched or opened models only, most recent first
      list = list.filter(m => m.ts || m.fav);
      list.sort((a, b) => (b.ts || 0) - (a.ts || 0) || a.name.localeCompare(b.name));
    }

    const limit = home ? 3 : (q ? 24 : 30);
    return list.slice(0, limit).map(m => ({
      t: 'model',
      name: m.name,
      image: m.image,
      fav: m.fav,
      sub: m.fav ? 'Favorite' : (m.ts ? 'Recently searched' : (m.count ? 'Found' : 'Model')),
    }));
  }

  function historyMatchesQuery(e, q) {
    if (!q) return true;
    const ql = q.toLowerCase();
    if (String(e.title || '').toLowerCase().includes(ql)) return true;
    if ((e.performers || []).some(n => String(n).toLowerCase().includes(ql))) return true;
    if ((e.starsTags || []).some(n => String(n).toLowerCase().includes(ql))) return true;
    if (videoTagList(e).some(t => t.includes(ql))) return true;
    if (videoMusicList(e).some(m => m.label.toLowerCase().includes(ql))) return true;
    if (String(e.uploader || e.uploaderUsername || '').toLowerCase().includes(ql)) return true;
    return false;
  }

  function historyIsToday(e) {
    const ts = e.ts || 0;
    if (!ts) return false;
    const d = new Date(ts);
    const now = new Date();
    return d.getFullYear() === now.getFullYear()
      && d.getMonth() === now.getMonth()
      && d.getDate() === now.getDate();
  }

  /** Model for a history entry: its performers, falling back to the uploader. */
  function historyModelsOf(e) {
    const names = (e.performers || []).map(n => String(n || '').trim()).filter(Boolean);
    if (names.length) return names;
    const up = String(e.uploader || e.uploaderUsername || '').trim();
    return up ? [up] : [];
  }

  /** Started but not finished (site progress is a percentage). */
  function historyInProgress(e) {
    const p = Number(e.watchProgress) || 0;
    return p > 0 && p < 90;
  }

  /** [name, count] pairs for the history filter dropdowns, most used first. */
  function historyCounts(pick) {
    const counts = new Map();
    historyEntries().forEach(e => pick(e).forEach(k => counts.set(k, (counts.get(k) || 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 40);
  }

  function palHistory(q, opts = {}) {
    const full = !!opts.full;
    const filter = full ? (PAL.historyFilter || 'all') : 'all';
    let list = historyEntries();
    if (filter === 'today') list = list.filter(historyIsToday);
    if (filter === 'resume') list = list.filter(historyInProgress);
    if (full && PAL.historyModel) list = list.filter(e => historyModelsOf(e).includes(PAL.historyModel));
    if (full && PAL.historyTag) list = list.filter(e => videoTagList(e).includes(PAL.historyTag));
    if (full && PAL.historyMusic) list = list.filter(e => videoMusicList(e).length > 0);
    if (q) list = list.filter(e => historyMatchesQuery(e, q));
    const limit = full ? 120 : 5;
    return list.slice(0, limit).map(e => ({ t: 'video', v: e, hist: true }));
  }

  /** Home "Resume" group: in-progress entries, newest first. */
  function palResumeRows() {
    return historyEntries().filter(historyInProgress).slice(0, 5).map(e => ({ t: 'video', v: e, hist: true }));
  }

  /** A <select> inside the palette that does not pass keys or clicks to the palette. */
  function palHistorySelect(label, current, options, onPick) {
    const sel = document.createElement('select');
    sel.className = 'pmv-pal-hsel';
    sel.setAttribute('aria-label', label);
    const all = document.createElement('option');
    all.value = '';
    all.textContent = label + ': all';
    sel.appendChild(all);
    options.forEach(([val, count]) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = val + ' (' + count + ')';
      sel.appendChild(o);
    });
    sel.value = current || '';
    ['mousedown', 'click', 'keydown'].forEach(t => sel.addEventListener(t, e => e.stopPropagation()));
    sel.addEventListener('change', () => {
      onPick(sel.value || null);
      palRender(false);
    });
    return sel;
  }

  function syncSiteHistoryIntoPalette() {
    if (PAL.historySyncing) return;
    PAL.historySyncing = true;
    fetchSiteWatchHistory(1, 100)
      .then(() => {
        PAL.historySyncing = false;
        if (PAL.historyView) palRender(true);
      })
      .catch(() => {
        PAL.historySyncing = false;
        if (PAL.historyView) palRender(true);
      });
  }

  function palMoreRow(kind, label, sub) {
    return { t: 'more', kind, label, sub: sub || '' };
  }

  function videoTagList(v) {
    const raw = Array.isArray(v.allTagsKeyword) ? v.allTagsKeyword
      : (typeof v.allTagsKeyword === 'string' ? v.allTagsKeyword.split(/[,\s]+/) : (v.tags || []));
    return raw.map(t => String(t || '').trim().toLowerCase()).filter(Boolean);
  }

  function palTags(q, forced) {
    const counts = new Map();
    PAL.videos.forEach(v => videoTagList(v).forEach(t => {
      counts.set(t, (counts.get(t) || 0) + 1);
    }));
    let list = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    if (q) list = list.filter(([t]) => t.includes(q));
    const out = list.slice(0, 14).map(([tag, count]) => ({ t: 'tag', tag, count }));
    if (q && forced && !counts.has(q)) out.unshift({ t: 'tag', tag: q, count: 0 });
    return out;
  }


  function palRows() {
    const p = palParse(PAL.input.value);
    const q = p.text.toLowerCase();
    const only = { '/': 'search', '>': 'cmd', '@': 'model', '#': 'tag', '~': 'music' }[p.prefix] || '';
    const out = [];
    const group = (label, rows, extra) => {
      if (!rows.length) return;
      out.push({ skip: true, t: 'hdr', label, extra: extra || null });
      out.push(...rows);
    };

    // Full watched-history list (merged local + GET /user/watch-history)
    if (PAL.historyView) {
      const rows = palHistory(q, { full: true });
      const label = (PAL.historyFilter === 'today') ? 'History · Today' : 'History';
      const status = PAL.historySyncing ? 'Syncing site history…'
        : (rows.length ? null : 'No videos in this filter');
      group(label, rows.length ? rows : [{ skip: true, t: 'status', label: status || 'No watched videos yet' }], { historyFilters: true });
      return out;
    }

    // Full Watch Later queue (GET /user/watch-later)
    if (PAL.watchLaterView) {
      let list = PAL.watchLater.slice();
      if (q) {
        list = list.filter(v => String(v.title || '').toLowerCase().includes(q)
          || String(v.uploader || v.uploaderUsername || '').toLowerCase().includes(q));
      }
      let rows = list.map(v => ({ t: 'video', v, wl: true }));
      if (!rows.length) {
        const status = PAL.watchLaterLoading ? 'Loading Watch Later…'
          : (PAL.watchLaterError ? 'Could not load — set a PMVHaven API key in Settings → API keys'
            : 'Watch Later is empty');
        rows = [{ skip: true, t: 'status', label: status }];
      }
      group('Watch Later', rows);
      return out;
    }

    // Full video Favorites list (GET /user/favorites)
    if (PAL.favoritesView) {
      let list = PAL.favorites.slice();
      if (q) {
        list = list.filter(v => String(v.title || '').toLowerCase().includes(q)
          || String(v.uploader || v.uploaderUsername || '').toLowerCase().includes(q));
      }
      let rows = list.map(v => ({ t: 'video', v, favVideo: true }));
      if (!rows.length) {
        const status = PAL.favoritesLoading ? 'Loading favorites…'
          : (PAL.favoritesError ? 'Could not load favorites — sign in or set an API key'
            : 'No favorite videos yet');
        rows = [{ skip: true, t: 'status', label: status }];
      }
      group('Favorites', rows);
      return out;
    }

    // Music track filter (chip or ~ mode) — GET /videos?musicArtist=&musicSong=
    if (PAL.musicView || only === 'music') {
      const mv = PAL.musicView || parseMusicQuery(p.text);
      const hasQuery = !!(mv.artist || mv.song || p.text);
      if (hasQuery) {
        const label = [mv.artist, mv.song].filter(Boolean).join(' - ') || p.text || 'Music';
        let vrows = PAL.videos.map(v => ({ t: 'video', v }));
        if (!vrows.length && (PAL.vLoading || PAL.vError)) {
          vrows = [{ skip: true, t: 'status', label: PAL.vError ? 'Search failed' : 'Searching…' }];
        } else if (!vrows.length && !PAL.vLoading) {
          vrows = [{ skip: true, t: 'status', label: 'No videos for this track' }];
        }
        group('Music · ' + label, vrows);
      } else {
        // Empty Music mode: popular music tags from GET /tags/popular?type=music
        const pops = (PAL.musicPopular || []).map(t => ({
          t: 'music',
          artist: t.artist,
          song: t.song,
          label: t.label,
          count: t.count,
        }));
        if (pops.length) group('Popular music', pops);
        else if (PAL.musicPopularLoading) group('Popular music', [{ skip: true, t: 'status', label: 'Loading…' }]);
        else group('Music', [{ skip: true, t: 'status', label: 'Type Artist - Song (e.g. Doja Cat - Say So)' }]);
      }
      return out;
    }

    // Pages of the ">" mode. Typing searches from any page; on Achievements it filters them.
    if (only === 'cmd') {
      const back = { t: 'back', label: 'Back', sub: ['font', 'logo'].includes(PAL.view) ? 'Settings' : 'Commands' };
      if (PAL.view === 'ach') {
        out.push(back);
        const hits = ACHIEVEMENTS.filter(x => !q || x.name.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q));
        group('Progress', [{ skip: true, t: 'status', label: `${ACHIEVEMENTS.filter(x => isUnlocked(x.id)).length} of ${ACHIEVEMENTS.length} unlocked` }]);
        group('Unlocked', hits.filter(x => isUnlocked(x.id)).map(palAchRow));
        group('Locked', hits.filter(x => !isUnlocked(x.id)).map(palAchRow));
        return out;
      }
      if (!q && PAL.view) {
        out.push(back);
        if (PAL.view === 'font') group('Fonts', palFontRows());
        if (PAL.view === 'logo') group('Logo fonts', palLogoFontRows());
        else palSettingSections().forEach(s => group(s.title, s.items.map(palSetRow)));
        return out;
      }
      palFind(q).forEach(g => group(g.label, g.rows));
      if (!out.length) out.push({ skip: true, t: 'empty', label: 'No matches' });
      return out;
    }

    // Model profile flow (prototype slide 2)
    if (PAL.modelView && PAL.modelView.name) {
      const mv = PAL.modelView;
      group('Profile', [{
        t: 'model', name: mv.name, image: mv.image || null,
        fav: isFavorite(mv.name), sub: isFavorite(mv.name) ? 'Favorite' : 'Profile',
      }]);
      const hist = historyEntries()
        .filter(e => (e.performers || []).some(n => nameKey(n) === nameKey(mv.name))
          || String(e.title || '').toLowerCase().includes(nameKey(mv.name)))
        .slice(0, 8)
        .map(e => ({ t: 'video', v: e }));
      if (hist.length) group('History', hist);
      let vrows = PAL.videos.map(v => ({ t: 'video', v }));
      if (!vrows.length && (PAL.vLoading || PAL.vError)) {
        vrows = [{ skip: true, t: 'status', label: PAL.vError ? 'Search failed' : 'Loading videos…' }];
      }
      group('Videos with ' + mv.name, vrows);
      return out;
    }

    if (PAL.tagView) {
      const tag = PAL.tagView;
      const hits = PAL.videos
        .filter(v => videoTagList(v).includes(tag))
        .map(v => ({ t: 'video', v }));
      let status = null;
      if (!hits.length) {
        status = PAL.vLoading ? 'Searching…' : (PAL.vError ? 'Search failed' : 'No loaded videos have this tag');
      }
      group('Videos tagged #' + tag.replace(/^#/, ''), hits.length ? hits : [{ skip: true, t: 'status', label: status }]);
      if (!out.some(r => !r.skip)) out.push({ skip: true, t: 'empty', label: 'No matches' });
      return out;
    }

    // Models mode (@) — full list + filter chips via header extra
    if (only === 'model') {
      const rows = palModels(q, { home: false, filter: PAL.modelFilter });
      group('Models', rows, { modelFilters: true });
      if (!out.some(r => !r.skip)) out.push({ skip: true, t: 'empty', label: q ? 'No matches' : 'No models yet' });
      return out;
    }

    // Home (no mode) / free search without "/"
    if (!only) {
      const models = palModels(q, { home: !q });
      if (!q) {
        // Home: 3 recent + More models
        const homeRows = [...models];
        homeRows.push(palMoreRow('models', 'More models', 'Open Model mode'));
        group('Models', homeRows);
        const histRows = [{ t: 'view', id: 'watched', label: 'Watched', sub: palWatchedSub(), icon: watchedIconInner() }];
        const resumeRows = palResumeRows();
        if (resumeRows.length) group('Resume', resumeRows);
        if (histRows.length) group('Watched', histRows);
        // Watch Later preview (cached; refresh in background)
        const wl = (PAL.watchLater || []).slice(0, 5).map(v => ({ t: 'video', v, wl: true }));
        const wlRows = [...wl];
        wlRows.push(palMoreRow('watchlater', 'More Watch Later', 'Open Watch Later queue'));
        group('Watch Later', wlRows);
        if (!PAL.watchLaterLoading && !PAL.watchLater.length && !PAL.watchLaterError) {
          fetchWatchLater(true);
        }
        // Video Favorites preview
        const fav = (PAL.favorites || []).slice(0, 5).map(v => ({ t: 'video', v, favVideo: true }));
        const favRows = [...fav];
        favRows.push(palMoreRow('favorites', 'More favorites', 'Open Favorites'));
        group('Favorites', favRows);
        if (!PAL.favoritesFetched && !PAL.favoritesLoading) {
          fetchFavorites(true);
        }
        // Background: bulk-fill missing preview/music on history entries
        if (!PAL.historyBulkDone && !PAL.historyBulkHydrating) hydrateHistoryBulk();
      } else {
        if (models.length) group('Models', models.slice(0, 5));
        const hist = palHistory(q, { full: false });
        if (hist.length) group('History', hist);
        // `found` rows are never picked by default: Enter on a plain search is for videos
        group('Commands and settings', palFindTop(q).map(r => ({ ...r, found: true })));
      }
    }

    // Video results: free typing with query, or explicit "/" Search mode
    if ((!p.prefix && (q || palFiltersActive())) || only === 'search') {
      let vrows = PAL.videos.map(v => ({ t: 'video', v }));
      if (!vrows.length && (PAL.vLoading || PAL.vError)) {
        vrows = [{ skip: true, t: 'status', label: PAL.vError ? 'Search failed' : 'Searching…' }];
      } else if (!vrows.length && !PAL.vLoading) {
        vrows = [{ skip: true, t: 'status', label: q ? 'No videos match' : 'Type to search videos' }];
      }
      const bits = [];
      const sortLabel = (PAL_SORTS.find(s => s[0] === PAL.filters.sort) || [])[1];
      if (sortLabel && PAL.filters.sort !== '-uploadDate') bits.push(sortLabel);
      group(bits.length ? ('Videos · ' + bits.join(' · ')) : 'Videos', vrows);
    }
    if (only === 'tag' || (!only && q)) group('Tags', palTags(q, only === 'tag'));
    if (!p.prefix && !q) group('Recent searches', GM_getValue(SEARCH_HISTORY_KEY, []).slice(0, 6).map(x => ({ t: 'recent', q: x })), { clear: true });
    if (!out.some(r => !r.skip)) {
      out.push({ skip: true, t: 'empty', label: q || p.prefix ? 'No matches' : 'Start typing to search' });
    }
    return out;
  }

  /** watchProgress is a percentage (0–100) from the site; returns a 0–1 fraction. */
  function palProgressFraction(progress) {
    const n = Number(progress) || 0;
    return Math.min(1, Math.max(0, n / 100));
  }

  function palFill(progress) {
    return (palProgressFraction(progress) * 100) + '%';
  }

  function watchedIconInner() {
    return '<path d="m17 2l-5 5l-5-5"/><rect width="20" height="15" x="2" y="7" rx="2"/>';
  }

  /** Overview numbers from watched-video-ids + the continue feed. */
  function palWatchedStats(idsRes, histRes) {
    const ids = Array.isArray(idsRes) ? idsRes
      : (idsRes && (idsRes.ids || idsRes.data || idsRes.videoIds)) || [];
    const isArr = Array.isArray(histRes);
    const list = isArr ? histRes
      : (histRes && (histRes.data || histRes.videos || histRes.items)) || [];
    const total = (!isArr && histRes && ((histRes.pagination && histRes.pagination.total) || histRes.total)) || list.length;
    const watched = Array.isArray(ids) ? ids.length : 0;
    return {
      watched,
      inProgress: total,
      completed: Math.max(0, watched - total),
    };
  }

  function palWatchedRefresh() {
    if (PAL.watchedLoading) return;
    PAL.watchedLoading = true;
    PAL.watchedError = null;
    Promise.all([
      siteApiFetch('/api/user/watched-video-ids', { auth: false }),
      siteApiFetch('/api/user/history?page=1&limit=32&filter=continue&_t=' + Date.now(), { auth: false }),
    ]).then(([idsRes, histRes]) => {
      const feed = Array.isArray(histRes) ? histRes
        : ((histRes && (histRes.data || histRes.videos || histRes.items)) || []);
      feed.forEach(mergeRemoteHistoryItem);
      PAL.watchedStats = palWatchedStats(idsRes, histRes);
    }).catch(err => {
      PAL.watchedError = (err && err.message) || 'Request failed';
    }).then(() => {
      PAL.watchedLoading = false;
      if (PAL.list) palRender(true);
    });
  }

  function palWatchedSub() {
    const s = PAL.watchedStats;
    return s ? (s.inProgress + ' in progress · ' + s.watched + ' watched') : 'Overview';
  }

  function palWatchedPanel(d) {
    const s = PAL.watchedStats;
    d.appendChild(palIcon(watchedIconInner(), 26));
    d.appendChild(palEl('div', 'pmv-pal-title', 'Watched'));
    d.appendChild(palEl('div', 'pmv-pal-hint', 'Pick up where you left off'));
    if (!s) {
      d.appendChild(palEl('div', 'pmv-pal-hint', PAL.watchedError
        ? 'Could not load watched stats: ' + PAL.watchedError
        : 'Loading watched stats…'));
      if (!PAL.watchedLoading && !PAL.watchedError) palWatchedRefresh();
      return;
    }
    d.appendChild(palEl('div', 'pmv-pal-lbl', 'Overview'));
    const stats = palEl('div', 'pmv-pal-stats');
    [['In progress', s.inProgress], ['Watched', s.watched], ['Completed', s.completed]].forEach(([k, v]) => {
      const c = palEl('div', 'pmv-pal-stat');
      c.append(palEl('b', '', palFmt(v)), palEl('span', '', k));
      stats.appendChild(c);
    });
    d.appendChild(stats);
    const b = palEl('button', 'pmv-pal-btn pmv-pal-btn-ghost', 'Refresh');
    b.type = 'button';
    b.addEventListener('click', e => {
      e.stopPropagation();
      PAL.watchedStats = null;
      PAL.watchedError = null;
      palRender(true);
    });
    d.appendChild(b);
  }

  function palDate(iso) {
    const d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function palFmt(n) {
    return (Number(n) || 0).toLocaleString();
  }

  function palActLabel(r) {
    switch (r.t) {
      case 'video': case 'hist': return 'Open video';
      case 'model': return 'Open profile';
      case 'more': return r.kind === 'history' ? 'Open History'
        : (r.kind === 'watchlater' ? 'Open Watch Later'
          : (r.kind === 'favorites' ? 'Open Favorites' : 'Open Models'));
      case 'tag': return 'Search tag';
      case 'music': return 'Search track';
      case 'cmd': return 'Run';
      case 'view': return 'Open';
      case 'back': return 'Back';
      case 'set': return { bool: 'Toggle', enum: 'Next', color: 'Next', act: r.item.font ? 'Select' : 'Run', page: 'Open', text: 'Edit', custom: 'Pick' }[r.item.t] || '';
      case 'recent': case 'search': return 'Search in palette';
      default: return '';
    }
  }

  // ---- Actions --------------------------------------------------------------

  function palGo(url) {
    closeFloatSearch();
    window.open(url, '_blank', 'noopener');
  }


  function openModelView(name, image) {
    touchRecentModel(name, image);
    PAL.modelView = { name, image: image || null };
    PAL.historyView = false;
    PAL.tagView = null;
    PAL.mode = '@';
    PAL.input.value = name;
    PAL.touched = false;
    PAL.videos = [];
    PAL.alsoPage = 0;
    palModeUi(palParse(PAL.input.value));
    palFetchModelVideos(true);
    palRender(false);
  }

  function openHistoryView() {
    PAL.historyView = true;
    PAL.watchLaterView = false;
    PAL.favoritesView = false;
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.musicView = null;
    PAL.mode = '';
    PAL.input.value = '';
    PAL.touched = false;
    PAL.historyFilter = PAL.historyFilter || 'all';
    palModeUi(palParse(''));
    palRender(false);
    syncSiteHistoryIntoPalette();
    if (!PAL.historyBulkDone && !PAL.historyBulkHydrating) hydrateHistoryBulk();
  }

  function isWatchLater(id) {
    return !!(id && PAL.watchLaterIds[String(id)]);
  }

  function setWatchLaterMembership(list) {
    const ids = {};
    (list || []).forEach(v => {
      if (v && v._id) ids[String(v._id)] = true;
    });
    // Keep previously known ids when appending pages
    PAL.watchLaterIds = Object.assign({}, PAL.watchLaterIds, ids);
  }

  /** Readable text for a PMVHaven API error, by the status codes in the OpenAPI spec. */
  function apiErrorMessage(err, hasKey = true) {
    const st = err && err.status;
    const serverMsg = String((err && err.data && (err.data.message || err.data.statusMessage)) || (err && err.message) || '');
    if (st === 401) return hasKey ? 'PMVHaven rejected the API key (401). Check it at pmvhaven.com/api-keys.' : 'Sign in to PMVHaven or add an API key in Settings.';
    if (st === 403) return 'PMVHaven refused the request (403): ' + (serverMsg || 'permission denied');
    if (st === 404) return 'Not found on PMVHaven (404).';
    if (st === 400) return 'PMVHaven rejected the request (400): ' + (serverMsg || 'bad request');
    if (st === 429) return 'PMVHaven rate limit reached (429). Wait a minute and try again.';
    if (st >= 500) return 'PMVHaven server error (' + st + '). Try again later.';
    if (err && err.name === 'TypeError') return "Can't reach PMVHaven. Check your connection.";
    return 'PMVHaven request failed' + (serverMsg ? ': ' + serverMsg : '.');
  }

  function pmvAuthHint() {
    const key = String(settings.pmvApiKey || '').trim();
    if (!key) return 'Set a PMVHaven API key in Settings → API keys (site requires a key for Watch Later).';
    return 'PMVHaven API key was rejected — check it in Settings → API keys.';
  }

  /** Normalize a video object from WL list responses. */
  function normalizeWatchLaterVideo(v) {
    if (!v) return null;
    // Some responses wrap as { video: {...} }
    if (v.video && (v.video._id || v.video.oldId)) v = v.video;
    if (!v._id && v.oldId) v = Object.assign({}, v, { _id: v.oldId });
    return v && v._id ? v : null;
  }

  /** GET /user/watch-later — API key required by the server. */
  function fetchWatchLater(reset) {
    const page = reset ? 1 : PAL.watchLaterPage + 1;
    PAL.watchLaterLoading = true;
    PAL.watchLaterError = false;
    return siteApiFetch('/api/user/watch-later?page=' + page + '&limit=32')
      .then(j => {
        const raw = Array.isArray(j && j.videos) ? j.videos
          : (Array.isArray(j && j.data) ? j.data : []);
        const list = raw.map(normalizeWatchLaterVideo).filter(Boolean);
        PAL.watchLater = reset ? list : PAL.watchLater.concat(list.filter(v => !PAL.watchLater.some(x => String(x._id) === String(v._id))));
        // Rebuild membership from full list on reset so removals stick
        if (reset) {
          PAL.watchLaterIds = {};
        }
        setWatchLaterMembership(PAL.watchLater);
        PAL.watchLaterPage = page;
        const pag = (j && j.pagination) || {};
        PAL.watchLaterHasNext = !!(pag.hasNext || pag.hasMore
          || (pag.totalPages != null && page < pag.totalPages));
        PAL.watchLaterLoading = false;
        if (PAL.watchLaterView || !PAL.mode) palRender(true);
        return list;
      })
      .catch(err => {
        PAL.watchLaterLoading = false;
        PAL.watchLaterError = true;
        const st = err && err.status;
        if (st === 401 || st === 403 || /api key|auth|401|403/i.test(String(err && err.message || ''))) {
          if (PAL.watchLaterView) showToast(pmvAuthHint(), 'alert');
        }
        if (PAL.watchLaterView || !PAL.mode) palRender(true);
        return [];
      });
  }

  function openWatchLaterView() {
    PAL.watchLaterView = true;
    PAL.historyView = false;
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.musicView = null;
    PAL.mode = '';
    PAL.input.value = '';
    PAL.touched = false;
    palModeUi(palParse(''));
    palRender(false);
    fetchWatchLater(true);
  }

  function watchLaterApiId(videoOrId) {
    if (videoOrId && typeof videoOrId === 'object') {
      return String(videoOrId._id || videoOrId.oldId || '');
    }
    return String(videoOrId || '');
  }

  function toggleWatchLater(videoOrId) {
    const id = watchLaterApiId(videoOrId);
    if (!id) return Promise.resolve();
    const on = isWatchLater(id);
    const method = on ? 'DELETE' : 'POST';
    // The site's own route: POST/DELETE /api/user/watch-later/{id}, session cookie, no body
    return siteApiFetch('/api/user/watch-later/' + encodeURIComponent(id), { method, auth: false, noBody: true })
      .then(() => {
        if (on) {
          delete PAL.watchLaterIds[id];
          PAL.watchLater = PAL.watchLater.filter(v => String(v._id) !== id && String(v.oldId || '') !== id);
          sfx('cut');
          showToast('Removed from Watch Later', 'clock', { undo: () => toggleWatchLater(videoOrId) });
        } else {
          PAL.watchLaterIds[id] = true;
          sfx('link');
          showToast('Added to Watch Later', 'clock');
          // Prefer optimistic membership; refresh list for full metadata
          fetchWatchLater(true);
        }
        palRender(true);
      })
      .catch(err => {
        showToast(apiErrorMessage(err, !!String(settings.pmvApiKey || '').trim()), 'alert');
      });
  }

  function isVideoFavorite(id) {
    return !!(id && PAL.favoriteIds[String(id)]);
  }

  function setFavoriteMembership(list) {
    const ids = {};
    (list || []).forEach(v => {
      if (v && v._id) ids[String(v._id)] = true;
    });
    PAL.favoriteIds = Object.assign({}, PAL.favoriteIds, ids);
  }

  /** GET /user/favorites — session cookie; response uses { favorites: [...] }. */
  function fetchFavorites(reset) {
    if (PAL.favoritesLoading) return Promise.resolve(PAL.favorites);
    const page = reset ? 1 : PAL.favoritesPage + 1;
    PAL.favoritesLoading = true;
    PAL.favoritesError = false;
    return siteApiFetch('/api/user/favorites?page=' + page + '&limit=32&sortBy=added&sortOrder=desc', { auth: false })
      .then(j => {
        const raw = Array.isArray(j && j.favorites) ? j.favorites
          : (Array.isArray(j && j.videos) ? j.videos
            : (Array.isArray(j && j.data) ? j.data : []));
        const list = raw.map(normalizeWatchLaterVideo).filter(Boolean);
        PAL.favorites = reset ? list : PAL.favorites.concat(list.filter(v => !PAL.favorites.some(x => String(x._id) === String(v._id))));
        if (reset) PAL.favoriteIds = {};
        setFavoriteMembership(PAL.favorites);
        PAL.favoritesPage = page;
        PAL.favoritesFetched = true;
        const pag = (j && j.pagination) || {};
        PAL.favoritesHasNext = !!(pag.hasNext || pag.hasMore
          || (pag.totalPages != null && page < pag.totalPages)
          || (pag.total != null && PAL.favorites.length < pag.total));
        PAL.favoritesLoading = false;
        if (PAL.favoritesView || !PAL.mode) palRender(true);
        return list;
      })
      .catch(() => {
        PAL.favoritesLoading = false;
        PAL.favoritesError = true;
        PAL.favoritesFetched = true; // stop home-screen refetch storm
        if (PAL.favoritesView || !PAL.mode) palRender(true);
        return [];
      });
  }

  function openFavoritesView() {
    PAL.favoritesView = true;
    PAL.watchLaterView = false;
    PAL.historyView = false;
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.musicView = null;
    PAL.mode = '';
    PAL.input.value = '';
    PAL.touched = false;
    PAL.openFlyoutId = null;
    palModeUi(palParse(''));
    palRender(false);
    fetchFavorites(true);
  }

  function toggleVideoFavorite(videoOrId) {
    const id = watchLaterApiId(videoOrId);
    if (!id) return Promise.resolve();
    const on = isVideoFavorite(id);
    // Site route: PUT /api/videos/{id}/favorite  body {"action":"favorite"|"unfavorite"}
    return siteApiFetch('/api/videos/' + encodeURIComponent(id) + '/favorite', {
      method: 'PUT',
      auth: false,
      body: JSON.stringify({ action: on ? 'unfavorite' : 'favorite' }),
    })
      .then(j => {
        const favorited = j && j.video && typeof j.video.isFavorited === 'boolean'
          ? j.video.isFavorited
          : !on;
        if (!favorited) {
          delete PAL.favoriteIds[id];
          PAL.favorites = PAL.favorites.filter(v => String(v._id) !== id && String(v.oldId || '') !== id);
          sfx('unfav');
          showToast('Removed from favorites', 'heart', { undo: () => toggleVideoFavorite(videoOrId) });
        } else {
          PAL.favoriteIds[id] = true;
          sfx('fav');
          showToast('Added to favorites', 'heart');
          fetchFavorites(true);
        }
        palRender(true);
      })
      .catch(err => {
        showToast(apiErrorMessage(err, !!String(settings.pmvApiKey || '').trim()), 'alert');
      });
  }

  function openModelsMode() {
    PAL.modelView = null;
    PAL.historyView = false;
    PAL.watchLaterView = false;
    PAL.tagView = null;
    PAL.mode = '@';
    PAL.input.value = '';
    PAL.modelFilter = 'recent';
    palModeUi({ prefix: '@', text: '' });
    palRender(false);
  }

  function palSelectKey(key) {
    const i = PAL.rows.findIndex(r => !r.skip && palKey(r) === key);
    if (i >= 0) palSelect(i, true);
  }

  /** Opens a page of the ">" mode: settings, font or ach. */
  function palOpenView(view) {
    PAL.mode = '>';
    PAL.view = view;
    PAL.input.value = '';
    palOnInput();
    if (view === 'font') palSelectKey('set:font:' + settings.fontFamily);
    if (view === 'logo') { Object.keys(LOGO_FONTS).forEach(loadLogoFont); palSelectKey('set:logo:' + settings.logoFont); }
    if (view === 'settings') palStep(1); // past Back
  }

  /** One page back, to the row that opened it. */
  function palLeaveView() {
    const from = PAL.view;
    PAL.view = ['font', 'logo'].includes(from) ? 'settings' : null;
    palRender(false);
    palSelectKey(from === 'font' ? 'set:fontFamily' : from === 'logo' ? 'set:logoFont' : 'view:' + (from === 'ach' ? 'Achievements' : 'Settings'));
  }

  function palActivate() {
    const r = PAL.rows[PAL.index];
    if (!r || r.skip) return;
    switch (r.t) {
      case 'view':
        if (r.id === 'watched') return openHistoryView();
        return palOpenView(r.id);
      case 'back': return palLeaveView();
      case 'set': {
        const it = r.item;
        const field = PAL.list.querySelector('.pmv-pal-row.sel .ds-row-end input');
        if (it.t === 'bool') return save(it.k, !settings[it.k]);
        if (it.t === 'enum' || it.t === 'color') return palNudge(it, 1, true);
        if (it.t === 'act') return it.run();
        if (it.t === 'page') return palOpenView(it.view);
        if (it.t === 'text') return field.focus();
        if (it.t === 'custom') return field.click();
        return;
      }
      case 'video': return palGo(palVideoUrl(r.v));
      case 'hist': return palGo('https://pmvhaven.com' + r.url);
      case 'tag': {
        PAL.tagView = String(r.tag).toLowerCase();
        PAL.modelView = null;
        PAL.musicView = null;
        PAL.historyView = false;
        PAL.mode = '#';
        PAL.input.value = String(r.tag).replace(/^#/, '');
        PAL.touched = false;
        PAL.videos = [];
        palModeUi(palParse(PAL.input.value));
        palFetch(true);
        palRender(false);
        return;
      }
      case 'music':
        return openMusicView(r.artist, r.song);
      case 'recent':
      case 'search':
        palRemember(r.q);
        PAL.input.value = r.q;
        PAL.mode = '';
        PAL.historyView = false;
        PAL.watchLaterView = false;
        palOnInput();
        return;
      case 'cmd':
        closeFloatSearch(); try { r.run(); } catch (_) {} return;
      case 'model': return openModelView(r.name, r.image);
      case 'more':
        if (r.kind === 'history') return openHistoryView();
        if (r.kind === 'watchlater') return openWatchLaterView();
        if (r.kind === 'favorites') return openFavoritesView();
        return openModelsMode();
    }
  }

  // ---- Rendering ------------------------------------------------------------

  function palFillActs(acts, r) {
    // Video rows: … opens a side flyout with Favorite + Watch Later
    if (r.t !== 'video' || !r.v || !(r.v._id || r.v.oldId)) return;
    const id = String(r.v._id || r.v.oldId);
    const wrap = palEl('div', 'pmv-pal-more-wrap');
    const moreBtn = palEl('button', 'pmv-pal-act more');
    moreBtn.type = 'button';
    moreBtn.dataset.tip = 'Actions';
    moreBtn.appendChild(palIcon('more', 14));
    const fly = palEl('div', 'pmv-pal-flyout');
    const open = PAL.openFlyoutId === id;
    if (!open) fly.hidden = true;

    const favOn = isVideoFavorite(id) || isVideoFavorite(r.v.oldId);
    const favBtn = palEl('button', 'pmv-pal-act fav' + (favOn ? ' on' : ''));
    favBtn.type = 'button';
    favBtn.dataset.tip = favOn ? 'Remove from favorites' : 'Add to favorites';
    favBtn.appendChild(palIcon('heart', 14, favOn));
    favBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleVideoFavorite(r.v);
    });

    const wlOn = isWatchLater(id) || isWatchLater(r.v.oldId);
    const wlBtn = palEl('button', 'pmv-pal-act wl' + (wlOn ? ' on' : ''));
    wlBtn.type = 'button';
    wlBtn.dataset.tip = wlOn ? 'Remove from Watch Later' : 'Add to Watch Later';
    wlBtn.appendChild(palIcon('clock', 14));
    wlBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleWatchLater(r.v);
    });

    fly.append(favBtn, wlBtn);
    moreBtn.addEventListener('click', e => {
      e.stopPropagation();
      PAL.openFlyoutId = open ? null : id;
      palRender(true);
    });
    wrap.append(moreBtn, fly);
    acts.appendChild(wrap);
  }

  function palRowEl(r, i) {
    if (r.t === 'ach') return palAchCard(r, i);
    const el = palEl('div', 'pmv-pal-row' + (i === PAL.index ? ' sel' : ''));
    el.dataset.i = String(i);
    let ico = null;
    let thumb = null;
    let title = '';
    let sub = '';

    switch (r.t) {
      case 'model': {
        ico = palEl('div', 'pmv-pal-ico');
        if (r.image) {
          const im = palEl('img'); im.alt = ''; im.src = r.image;
          im.addEventListener('error', () => { im.remove(); ico.classList.add('av'); ico.textContent = (r.name.charAt(0) || '?').toUpperCase(); });
          ico.appendChild(im);
        } else {
          ico.classList.add('av');
          ico.textContent = (r.name.charAt(0) || '?').toUpperCase();
        }
        title = r.name; sub = r.sub;
        break;
      }
      case 'video': {
        thumb = palEl('div', 'pmv-pal-thumb');
        if (r.v.thumbnailUrl) {
          const im = palEl('img'); im.alt = ''; im.loading = 'lazy'; im.src = r.v.thumbnailUrl;
          im.addEventListener('error', () => im.remove());
          thumb.appendChild(im);
        }
        if (palProgressFraction(r.v.watchProgress) > 0) {
          const seek = palEl('div', 'pmv-pal-bar');
          const seekFill = palEl('i');
          seekFill.style.width = palFill(r.v.watchProgress);
          seek.appendChild(seekFill);
          thumb.appendChild(seek);
        }
        title = r.v.title || 'Untitled';
        const bits = [r.v.uploader || r.v.uploaderUsername, r.v.duration];
        if (PAL.historyView && r.v.ts) {
          const when = new Date(r.v.ts);
          bits.push(historyIsToday(r.v) ? 'Today' : when.toLocaleDateString());
        }
        sub = bits.filter(Boolean).join(' · ');
        break;
      }
      case 'hist': {
        thumb = palEl('div', 'pmv-pal-thumb');
        if (r.thumb) {
          const im = palEl('img'); im.alt = ''; im.loading = 'lazy'; im.src = r.thumb;
          im.addEventListener('error', () => im.remove());
          thumb.appendChild(im);
        }
        title = r.title;
        sub = (r.performers || []).join(', ') || 'Watched ' + new Date(r.ts).toLocaleString();
        break;
      }
      case 'more': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('ext', 16));
        title = r.label;
        sub = r.sub || '';
        break;
      }
      case 'tag': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('tag', 16));
        title = r.tag;
        sub = r.count ? r.count + ' loaded video' + (r.count === 1 ? '' : 's') : 'Search this tag';
        break;
      }
      case 'music': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('music', 16));
        title = r.label;
        sub = r.count ? r.count + ' use' + (r.count === 1 ? '' : 's') : 'Search this track';
        break;
      }
      case 'cmd': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(r.icon || 'cmd', 16));
        title = r.label;
        sub = r.sub || '';
        break;
      }
      case 'back': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('back', 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'set': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(r.item.icon || iconPathsFor(r.item.k), 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'view': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(r.icon || TOAST_ICONS.info, 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'ach': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon(TROPHY_ICON, 16));
        title = r.label;
        sub = r.sub;
        break;
      }
      case 'recent': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('clock', 16));
        title = r.q;
        sub = 'Recent search';
        break;
      }
      case 'search': {
        ico = palEl('div', 'pmv-pal-ico');
        ico.appendChild(palIcon('search', 16));
        title = 'Search PMVHaven for “' + r.q + '”';
        sub = 'Opens results in a new tab';
        break;
      }
      default: {
        // Non-selectable status line
        const st = palEl('div', 'pmv-pal-empty', r.label || '');
        return st;
      }
    }

    if (ico) el.appendChild(ico);
    if (thumb) el.appendChild(thumb);
    const txt = palEl('div', 'pmv-pal-txt');
    txt.appendChild(palEl('div', 'pmv-pal-t', title));
    if (sub) txt.appendChild(palEl('div', 'pmv-pal-s', sub));
    if (r.t === 'set' && r.item.font) txt.firstChild.style.setProperty('font-family', cssFont(r.item.font), 'important');
    el.appendChild(txt);
    if (r.t === 'set') {
      el.appendChild(palControl(r, i));
    } else if (r.t === 'ach') {
      const un = isUnlocked(r.a.id);
      let cur = 0;
      try { cur = Number(r.a.value()) || 0; } catch (_) { cur = 0; }
      el.appendChild(palEl('span', 'pmv-pal-state' + (un ? ' on' : ''), un ? 'Unlocked' : formatAchProgress(cur, r.a.target || 1)));
    }
    if (r.t === 'view' || r.t === 'more') {
      const chev = palIcon('right', 16);
      chev.classList.add('pmv-pal-chev');
      el.appendChild(chev);
    }
    // Action buttons (pin/hide, Watch Later, etc.)
    if (r.t === 'model' || r.t === 'video') {
      el.appendChild(palEl('div', 'pmv-pal-acts'));
    }

    // The search field keeps the focus, so the arrow keys go on working after a click
    el.addEventListener('click', () => {
      PAL.touched = true;
      PAL.input.focus();
      const wasSelected = PAL.index === i;
      if (!wasSelected) palSelect(i, false);
      // Settings and commands run at once, like their controls. A value only changes on its control.
      if (!palAdjustable(r) && (wasSelected || PAL.mode === '>' || r.found)) palActivate();
    });
    return el;
  }

  function palRender(keepSel) {
    if (!PAL.list) return;
    const prev = keepSel && PAL.rows[PAL.index] ? palKey(PAL.rows[PAL.index]) : null;
    PAL.rows = palRows();
    if (PAL.mode === '>') palModeUi({ prefix: '>' }); // the chip names the open page
    let idx = PAL.rows.findIndex(r => !r.skip && !r.found);
    if (prev) {
      const j = PAL.rows.findIndex(r => !r.skip && palKey(r) === prev);
      if (j >= 0) idx = j;
    }
    PAL.index = idx < 0 ? 0 : idx;

    const scroll = PAL.list.scrollTop;
    PAL.list.textContent = '';
    PAL.rows.forEach((r, i) => {
      if (r.t === 'hdr') {
        const h = palEl('div', 'pmv-pal-hdr');
        h.appendChild(palEl('span', '', r.label));
        if (r.extra && r.extra.clear) {
          const b = palEl('button', '', 'Clear');
          b.type = 'button';
          b.addEventListener('click', e => { e.stopPropagation(); GM_setValue(SEARCH_HISTORY_KEY, []); palRender(false); });
          h.appendChild(b);
        }
        if (r.extra && r.extra.modelFilters) {
          const filters = palEl('span', 'pmv-pal-filters');
          [['recent', 'Recent'], ['favorites', 'Favorites'], ['found', 'Found']].forEach(([id, label]) => {
            const b = palEl('button', PAL.modelFilter === id ? 'on' : '', label);
            b.type = 'button';
            b.addEventListener('click', e => {
              e.stopPropagation();
              PAL.modelFilter = id;
              palRender(false);
            });
            filters.appendChild(b);
          });
          h.appendChild(filters);
        }
        if (r.extra && r.extra.historyFilters) {
          const filters = palEl('span', 'pmv-pal-filters');
          [['all', 'All'], ['today', 'Today'], ['resume', 'In progress']].forEach(([id, label]) => {
            const b = palEl('button', (PAL.historyFilter || 'all') === id ? 'on' : '', label);
            b.type = 'button';
            b.addEventListener('click', e => {
              e.stopPropagation();
              PAL.historyFilter = id;
              palRender(false);
            });
            filters.appendChild(b);
          });
          const music = palEl('button', PAL.historyMusic ? 'on' : '', 'Music');
          music.type = 'button';
          music.addEventListener('click', e => {
            e.stopPropagation();
            PAL.historyMusic = !PAL.historyMusic;
            palRender(false);
          });
          filters.appendChild(music);
          filters.appendChild(palHistorySelect('Model', PAL.historyModel, historyCounts(historyModelsOf), v => { PAL.historyModel = v; }));
          filters.appendChild(palHistorySelect('Tag', PAL.historyTag, historyCounts(videoTagList), v => { PAL.historyTag = v; }));
          h.appendChild(filters);
        }
        PAL.list.appendChild(h);
      } else if (r.skip) {
        PAL.list.appendChild(palEl('div', 'pmv-pal-empty', r.label || ''));
      } else {
        PAL.list.appendChild(palRowEl(r, i));
      }
    });
    PAL.list.scrollTop = keepSel ? scroll : 0;
    palSelect(PAL.index, false);
    // Redrawing the control that was just clicked drops the focus; keys belong in the search field
    if (palIsOpen() && document.activeElement === document.body) PAL.input.focus();
  }

  function palSelect(i, scrollIntoView) {
    const r = PAL.rows[i];
    if (!r || r.skip) { palDetail(null); palFoot(null); return; }
    PAL.index = i;
    PAL.list.querySelectorAll('.pmv-pal-row').forEach(el => {
      const on = Number(el.dataset.i) === i;
      el.classList.toggle('sel', on);
      const acts = el.querySelector('.pmv-pal-acts');
      if (acts) {
        acts.textContent = '';
        if (on) palFillActs(acts, r);
      }
    });
    palPlaceHl();
    if (scrollIntoView) {
      const el = PAL.list.querySelector('.pmv-pal-row[data-i="' + i + '"]');
      if (el) el.scrollIntoView({ block: 'nearest' });
    }
    palDetail(r);
    palFoot(r);
  }

  function palStep(d) {
    PAL.touched = true;
    const rows = PAL.rows;
    const n = rows.length;
    if (!rows.some(r => !r.skip)) return;
    let i = PAL.index;
    for (let k = 0; k < n; k++) {
      i = (i + d + n) % n;
      if (!rows[i].skip) break;
    }
    palSelect(i, true);
  }

  // ---- Details pane ---------------------------------------------------------

  function palDetail(r) {
    const d = PAL.detail;
    if (!d) return;
    PAL.detailTok++;
    xrayPaneCard = null;
    d.textContent = '';
    if (!r || r.skip) {
      d.appendChild(palEl('div', 'pmv-pal-hint', r && r.label ? r.label : 'Pick a result to see details.'));
      return;
    }
    switch (r.t) {
      case 'back': {
        if (PAL.view === 'ach') return palAchGrid(d);
        d.append(palEl('div', 'pmv-pal-title', r.label), palEl('div', 'pmv-pal-hint', 'Return to ' + r.sub.toLowerCase() + '.'));
        return;
      }
      case 'view': {
        if (r.id === 'watched') return palWatchedPanel(d);
        if (r.id === 'ach') return palAchGrid(d);
        d.appendChild(palIcon(r.icon || TOAST_ICONS.info, 30));
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', r.desc));
        return;
      }
      case 'ach': {
        const a = r.a;
        const un = isUnlocked(a.id);
        let cur = 0;
        try { cur = Number(a.value()) || 0; } catch (_) { cur = 0; }
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', r.sub));
        d.appendChild(palEl('div', 'pmv-pal-setval', un ? 'Unlocked' : formatAchProgress(cur, a.target || 1)));
        return;
      }
      case 'set': {
        palSettingDetail(d, r.item);
        return;
      }
      case 'video': return palDetailVideo(d, r.v);
      case 'model': return palDetailModel(d, r);
      case 'more': {
        d.appendChild(palIcon('ext', 30));
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', r.sub || (r.kind === 'history' ? 'Full watched history, newest first.' : 'Browse models with filters.')));
        return;
      }
      case 'hist': {
        const cover = palEl('div', 'pmv-pal-cover');
        if (r.thumb) {
          const im = palEl('img'); im.alt = ''; im.src = r.thumb;
          im.addEventListener('error', () => im.remove());
          cover.appendChild(im);
        }
        d.appendChild(cover);
        d.appendChild(palEl('div', 'pmv-pal-title', r.title));
        d.appendChild(palEl('div', 'pmv-pal-meta', (r.performers || []).join(', ')));
        d.appendChild(palEl('div', 'pmv-pal-hint', 'Watched ' + new Date(r.ts).toLocaleString()));
        return;
      }
      case 'tag': {
        const chip = palEl('span', 'pmv-pal-chip-o', r.tag);
        d.appendChild(chip);
        d.appendChild(palEl('div', 'pmv-pal-hint', r.count
          ? r.count + ' loaded video' + (r.count === 1 ? '' : 's') + ' use this tag.'
          : 'Search this tag.'));
        return;
      }
      case 'music': {
        const chip = palEl('span', 'pmv-pal-chip-music');
        chip.append(palIcon('disc', 11), palEl('span', 'pmv-pal-chip-label', r.label));
        d.appendChild(chip);
        d.appendChild(palEl('div', 'pmv-pal-hint',
          'Search this track.'));
        return;
      }
      case 'cmd': {
        d.appendChild(palIcon(r.icon || 'cmd', 30));
        d.appendChild(palEl('div', 'pmv-pal-title', r.label));
        d.appendChild(palEl('div', 'pmv-pal-hint', r.desc));
        return;
      }
      case 'recent':
      case 'search': {
        d.appendChild(palEl('div', 'pmv-pal-title', r.q));
        d.appendChild(palEl('div', 'pmv-pal-hint', 'Search in the palette.'));
        return;
      }
    }
  }

  /** Wire hover preview on a cover element; url may arrive later (history backfill). */
  function palAttachCoverPreview(cover, initialUrl) {
    let previewUrl = initialUrl || null;
    let vid = null;
    let hoverTimer = null;
    let hovering = false;

    const stopPreview = () => {
      clearTimeout(hoverTimer);
      hoverTimer = null;
      cover.classList.remove('is-previewing');
      if (vid) {
        try { vid.pause(); } catch (_) {}
        vid.removeAttribute('src');
        try { vid.load(); } catch (_) {}
        vid.remove();
        vid = null;
      }
    };

    const startPreview = () => {
      if (vid || !previewUrl) return;
      vid = document.createElement('video');
      vid.muted = false;
      vid.volume = 1;
      vid.loop = true;
      vid.playsInline = true;
      vid.setAttribute('playsinline', '');
      vid.preload = 'auto';
      vid.src = previewUrl;
      vid.addEventListener('error', stopPreview);
      cover.insertBefore(vid, cover.firstChild);
      cover.classList.add('is-previewing');
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => stopPreview());
    };

    const enable = (url) => {
      if (!url) return;
      previewUrl = url;
      cover.classList.add('has-preview');
      if (hovering && !vid) startPreview();
    };

    if (previewUrl) cover.classList.add('has-preview');
    cover.addEventListener('mouseenter', () => {
      hovering = true;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(startPreview, 120);
    });
    cover.addEventListener('mouseleave', () => {
      hovering = false;
      stopPreview();
    });

    return { enable };
  }

  /** Patch fields onto an existing history entry (preview, music, …). */
  function historyPatchFields(videoId, fields) {
    if (!videoId || !fields || typeof fields !== 'object') return;
    const key = historyStoreKey(videoId);
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const entry = store[key];
    if (!entry) return;
    let changed = false;
    for (const [k, val] of Object.entries(fields)) {
      if (val == null) continue;
      if (JSON.stringify(entry[k]) === JSON.stringify(val)) continue;
      entry[k] = val;
      changed = true;
    }
    if (!changed) return;
    store[key] = entry;
    GM_setValue(XRAY_APPEAR_KEY, store);
  }

  function historyNeedsEnrichment(v) {
    if (!v || !v._id) return false;
    // Valid music only — ignore corrupted [object Object] entries from older builds
    const hasMusic = videoMusicList(v).length > 0;
    return !v.previewUrl || !hasMusic;
  }

  /**
   * Bulk-hydrate history entries missing previewUrl / music via GET /videos/bulk?ids=
   * Runs once per session (or when history opens if not yet done).
   */
  function hydrateHistoryBulk() {
    if (PAL.historyBulkHydrating || PAL.historyBulkDone) return Promise.resolve();
    const store = GM_getValue(XRAY_APPEAR_KEY, {});
    const need = Object.values(store)
      .filter(historyNeedsEnrichment)
      .map(v => String(v._id))
      .filter(Boolean)
      .slice(0, 100); // API max
    if (!need.length) {
      PAL.historyBulkDone = true;
      return Promise.resolve();
    }
    PAL.historyBulkHydrating = true;
    const url = 'https://pmvhaven.com/api/videos/bulk?ids=' + need.map(encodeURIComponent).join(',');
    return fetch(url, { credentials: 'include', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        const list = Array.isArray(j && j.data) ? j.data
          : (Array.isArray(j && j.videos) ? j.videos : []);
        let patched = 0;
        list.forEach(full => {
          if (!full || !full._id) return;
          const patch = {};
          if (full.previewUrl) patch.previewUrl = full.previewUrl;
          if (Array.isArray(full.music) && full.music.length) {
            patch.music = full.music;
            patch.musicTags = [];
          } else if (Array.isArray(full.musicTags) && full.musicTags.length) {
            const cleaned = full.musicTags.filter(x => typeof x === 'string' && x && !/\[object Object\]/i.test(x));
            if (cleaned.length) patch.musicTags = cleaned;
          }
          if (full.thumbnailUrl) patch.thumbnailUrl = full.thumbnailUrl;
          if (full.title) patch.title = full.title;
          if (Array.isArray(full.tags)) patch.tags = full.tags;
          if (Array.isArray(full.starsTags)) patch.starsTags = full.starsTags;
          if (Object.keys(patch).length) {
            historyPatchFields(full._id, patch);
            patched++;
          }
        });
        PAL.historyBulkHydrating = false;
        PAL.historyBulkDone = true;
        if (patched && (PAL.historyView || !PAL.mode)) palRender(true);
      })
      .catch(() => {
        PAL.historyBulkHydrating = false;
        PAL.historyBulkDone = true; // don't retry-spam this session
      });
  }

  function palDetailVideo(d, v) {
    d.textContent = '';
    const cover = palEl('div', 'pmv-pal-cover');
    if (v.thumbnailUrl) {
      const im = palEl('img'); im.alt = ''; im.src = v.thumbnailUrl;
      im.addEventListener('error', () => im.remove());
      cover.appendChild(im);
    }
    const preview = palAttachCoverPreview(cover, v.previewUrl || null);
    // Old history rows may lack previewUrl / valid music — fetch once and cache
    if (historyNeedsEnrichment(v)) {
      const tok = PAL.detailTok;
      fetchVideoById(v._id).then(full => {
        if (!full || tok !== PAL.detailTok) return;
        const patch = {};
        let needRerender = false;
        if (full.previewUrl && !v.previewUrl) {
          v.previewUrl = full.previewUrl;
          patch.previewUrl = full.previewUrl;
        }
        const before = videoMusicList(v).length;
        if (Array.isArray(full.music) && full.music.length) {
          // Prefer structured API music; drop corrupted musicTags
          v.music = full.music;
          v.musicTags = [];
          patch.music = full.music;
          patch.musicTags = [];
          if (before === 0) needRerender = true;
        } else if (Array.isArray(full.musicTags) && full.musicTags.length) {
          const cleaned = full.musicTags.filter(x => typeof x === 'string' && x && !/\[object Object\]/i.test(x));
          if (cleaned.length) {
            v.musicTags = cleaned;
            patch.musicTags = cleaned;
            if (before === 0) needRerender = true;
          }
        }
        historyPatchFields(v._id, patch);
        const row = PAL.rows[PAL.index];
        if (row && row.t === 'video' && row.v) Object.assign(row.v, patch);
        if (needRerender && tok === PAL.detailTok) {
          palDetailVideo(d, v);
          return;
        }
        if (patch.previewUrl) preview.enable(patch.previewUrl);
      }).catch(() => {});
    }
    cover.appendChild(palEl('span', 'pmv-pal-dur', v.duration || ''));
    const bar = palEl('div', 'pmv-pal-bar');
    const fill = palEl('i');
    fill.style.width = palFill(v.watchProgress);
    bar.appendChild(fill);
    cover.appendChild(bar);
    d.appendChild(cover);

    d.appendChild(palEl('div', 'pmv-pal-title', v.title || 'Untitled'));

    const uploader = v.uploader || v.uploaderUsername || (v.creator || [])[0] || '';
    const meta = palEl('div', 'pmv-pal-meta');
    const av = palEl('span', 'pmv-pal-av2', (uploader.charAt(0) || '?').toUpperCase());
    if (v.uploaderAvatarUrl) {
      const im = palEl('img'); im.alt = ''; im.src = v.uploaderAvatarUrl;
      im.addEventListener('error', () => im.remove());
      av.textContent = '';
      av.appendChild(im);
    }
    meta.append(av, palEl('span', '', uploader), palEl('span', 'pmv-pal-dot', '·'), palEl('span', '', palDate(v.uploadDate)));
    d.appendChild(meta);

    const stats = palEl('div', 'pmv-pal-stats');
    [['Views', v.views], ['Likes', v.likes], ['Dislikes', v.dislikes]].forEach(([label, val]) => {
      const c = palEl('div', 'pmv-pal-stat');
      c.append(palEl('b', '', palFmt(val)), palEl('span', '', label));
      stats.appendChild(c);
    });
    d.appendChild(stats);

    // Tags — site-style orange chips (bold)
    const rawTags = Array.isArray(v.allTagsKeyword) ? v.allTagsKeyword
      : (typeof v.allTagsKeyword === 'string' ? v.allTagsKeyword.split(/[,\s]+/) : (v.tags || []));
    const tags = [...new Set(rawTags.map(t => String(t || '').trim()).filter(Boolean))];
    if (tags.length) {
      const lab = palEl('div', 'pmv-pal-tlab');
      lab.append(palIcon('tag', 15), palEl('span', '', 'Tags'));
      d.appendChild(lab);
      const row = palEl('div', 'pmv-pal-tags');
      tags.forEach(t => {
        const chip = palEl('span', 'pmv-pal-chip-o', t);
        chip.style.cursor = 'pointer';
        chip.dataset.tip = 'Search tag: ' + t;
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          PAL.mode = '#';
          PAL.tagView = null;
          PAL.modelView = null;
          PAL.musicView = null;
          PAL.historyView = false;
          PAL.input.value = t;
          PAL.input.focus();
          palOnInput();
        });
        row.appendChild(chip);
      });
      d.appendChild(row);
    }

    // Music — site-style green song chips + disc icon; opens Music mode
    const tracks = videoMusicList(v);
    if (tracks.length) {
      const lab = palEl('div', 'pmv-pal-tlab');
      lab.append(palIcon('music', 12), palEl('span', '', 'Music'));
      d.appendChild(lab);
      const row = palEl('div', 'pmv-pal-tags');
      tracks.forEach(t => {
        const chip = palEl('span', 'pmv-pal-chip-music');
        chip.dataset.tip = t.label;
        chip.append(palIcon('disc', 11), palEl('span', 'pmv-pal-chip-label', t.label));
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          openMusicView(t.artist, t.song);
        });
        row.appendChild(chip);
      });
      d.appendChild(row);
    }

    // Models (starsTags) — site-style amber chips; open model profile on click
    const stars = videoStarList(v);
    if (stars.length) {
      const lab = palEl('div', 'pmv-pal-tlab');
      lab.append(palIcon('at', 15), palEl('span', '', 'Models'));
      d.appendChild(lab);
      const row = palEl('div', 'pmv-pal-tags pmv-pal-stars');
      const shown = stars.slice(0, 5);
      shown.forEach(name => {
        const chip = palEl('span', 'pmv-pal-chip-star', name);
        chip.style.cursor = 'pointer';
        chip.dataset.tip = 'Open ' + name;
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          openModelView(name, null);
        });
        row.appendChild(chip);
      });
      if (stars.length > 5) {
        const more = palEl('span', 'pmv-pal-chip-star pmv-pal-chip-more', '+' + (stars.length - 5));
        more.style.cursor = 'pointer';
        more.dataset.tip = stars.slice(5).join(', ');
        more.addEventListener('click', (e) => {
          e.stopPropagation();
          row.textContent = '';
          stars.forEach(name => {
            const chip = palEl('span', 'pmv-pal-chip-star', name);
            chip.style.cursor = 'pointer';
            chip.addEventListener('click', (ev) => { ev.stopPropagation(); openModelView(name, null); });
            row.appendChild(chip);
          });
        });
        row.appendChild(more);
      }
      d.appendChild(row);
    }
  }

  /** Model pane — Spotlight-inspired: large photo, multi-image, fav heart, flag, age hierarchy. */
  function palDetailModel(d, r) {
    const initial = (r.name.charAt(0) || '?').toUpperCase();
    const tok = ++PAL.detailTok;
    PAL.modelPhotoIdx = 0;
    palFillModel(d, r, null, initial);
    lookupPerformer(r.name).then(hit => {
      if (tok !== PAL.detailTok) return;
      PAL.modelPhotoIdx = 0;
      palFillModel(d, r, hit, initial);
    }).catch(() => { if (tok === PAL.detailTok) palFillModel(d, r, null, initial, 'X-Ray lookup failed.'); });
  }

  function palFillModel(d, r, hit, initial, note) {
    const p = hit || {};
    const urls = hit ? photosOf(hit) : (r.image ? [r.image] : []);
    const photoIdx = Math.min(PAL.modelPhotoIdx || 0, Math.max(0, urls.length - 1));
    PAL.modelPhotoIdx = photoIdx;

    d.textContent = '';
    const wrap = palEl('div', 'pmv-pal-mdl');

    // ---- Left: photo stage ----
    const left = palEl('div', 'pmv-pal-mdl-l');
    const photo = palEl('div', 'pmv-pal-mdl-photo');
    if (urls.length) {
      const im = palEl('img');
      im.alt = '';
      im.src = urls[photoIdx];
      im.addEventListener('error', () => {
        urls.splice(photoIdx, 1);
        PAL.modelPhotoIdx = 0;
        if (tokStill(d)) palFillModel(d, r, hit, initial, note);
      });
      photo.appendChild(im);
    } else {
      photo.textContent = initial;
    }

    // Flag (top-left)
    if (natOf(p)) {
      const fl = flagEl(natOf(p), 'pmv-pal-mdl-flag');
      if (fl) photo.appendChild(fl);
    }

    // Favorite heart (top-right) — same behaviour as Spotlight
    const heart = palEl('button', 'pmv-pal-mdl-heart' + (isFavorite(r.name) ? ' on' : ''));
    heart.type = 'button';
    heart.dataset.tip = favHeartTitle(r.name);
    heart.setAttribute('aria-label', favHeartTitle(r.name));
    heart.innerHTML = FAV_HEART;
    heart.addEventListener('click', (e) => {
      e.stopPropagation();
      if (hit) toggleFavorite(hit);
      else toggleFavorite({ name: r.name, image: r.image || null, images: r.image ? [r.image] : [] });
      heart.classList.toggle('on', isFavorite(r.name));
      heart.dataset.tip = favHeartTitle(r.name);
    heart.setAttribute('aria-label', favHeartTitle(r.name));
    });
    heart.dataset.favName = r.name;
    photo.appendChild(heart);

    // Multi-photo nav
    if (urls.length > 1) {
      const step = (delta) => (e) => {
        e.stopPropagation();
        PAL.modelPhotoIdx = (photoIdx + delta + urls.length) % urls.length;
        palFillModel(d, r, hit, initial, note);
      };
      const prev = icoBtn('pmv-pal-mdl-nav prev', 'left', 14);
      prev.setAttribute('aria-label', 'Previous picture');
      prev.addEventListener('click', step(-1));
      const next = icoBtn('pmv-pal-mdl-nav next', 'right', 14);
      next.setAttribute('aria-label', 'Next picture');
      next.addEventListener('click', step(1));
      photo.append(prev, next, palEl('span', 'pmv-pal-mdl-counter', (photoIdx + 1) + ' / ' + urls.length));
    }
    left.appendChild(photo);

    // ---- Right: identity + facts + bio ----
    const right = palEl('div', 'pmv-pal-mdl-r');
    const displayName = (hit && hit.name) ? hit.name : r.name;
    const nameEl = palEl('div', 'pmv-pal-mdl-name', displayName);
    bindLongPress(nameEl, () => openNoteEditor(r.name));
    right.appendChild(nameEl);

    // Sub: flag + nationality (no match label)
    const sub = palEl('div', 'pmv-pal-mdl-sub');
    if (note) {
      sub.appendChild(palEl('span', '', note));
    } else if (hit) {
      if (natOf(p)) {
        const natHit = palEl('span', 'pmv-nat-hit');
        natHit.appendChild(palEl('span', '', natOf(p)));
        bindLongPress(natHit, () => openNatEditor(p.name, natOf(p)));
        sub.appendChild(natHit);
      }
    } else {
      sub.appendChild(palEl('span', '', 'Looking up…'));
    }
    right.appendChild(sub);

    buildPerformerInfo(right, p, displayName);
    buildAlsoIn(right, r.name);

    wrap.append(left, right);

    d.appendChild(wrap);
  }

  function tokStill(d) {
    return d && d.isConnected && PAL.detail && PAL.detail.contains(d);
  }

  // ---- Footer ---------------------------------------------------------------

  function palFoot(r) {
    const f = PAL.foot;
    if (!f) return;
    const label = r && !r.skip ? palActLabel(r) : '';
    const left = [[['↑', '↓'], 'Move']];
    if (palAdjustable(r) && !PAL.input.value) left.push([['←', '→'], 'Change']);
    if (label) left.push([['Enter'], label]);
    const nested = PAL.mode || PAL.historyView || PAL.watchLaterView || PAL.favoritesView;
    DS.footer(f, left, [[['Esc'], PAL.input.value ? 'Clear' : nested ? 'Back' : 'Close']]);
  }

  function palModeUi(p) {
    const prefix = p.prefix || PAL.mode || '';
    if (prefix && PAL.mode !== prefix) PAL.mode = prefix;
    const label = { '/': 'Search', '>': 'Commands', '@': 'Models', '#': 'Tags', '~': 'Music' }[prefix] || '';
    const page = prefix === '>' && (PAL.view === 'ach' || !(PAL.input && PAL.input.value)) && { settings: 'Settings', font: 'Site font', logo: 'Logo font', ach: 'Achievements' }[PAL.view];
    PAL.chip.textContent = page || label;
    PAL.chip.hidden = !label;
    // Hide the quick-prefix buttons once a mode is active or the user is typing
    PAL.prefixRow.hidden = !!(PAL.mode || (PAL.input && PAL.input.value));
    const icon = page ? (PAL.view === 'ach' ? TROPHY_ICON : TOAST_ICONS.sliders) : { '/': 'search', '>': 'cmd', '@': 'at', '#': 'tag', '~': 'music' }[prefix] || 'search';
    PAL.modeIco.textContent = '';
    PAL.modeIco.appendChild(palIcon(icon, 18));
  }

  function openMusicView(artist, song) {
    const a = String(artist || '').trim();
    const s = String(song || '').trim();
    PAL.musicView = { artist: a, song: s };
    PAL.modelView = null;
    PAL.tagView = null;
    PAL.historyView = false;
    PAL.mode = '~';
    PAL.input.value = [a, s].filter(Boolean).join(' - ');
    PAL.touched = false;
    PAL.videos = [];
    palModeUi(palParse(PAL.input.value));
    if (a || s) palFetchMusic(true);
    else palFetchMusicPopular();
    palRender(false);
  }

  // ---- Input and data -------------------------------------------------------

  function palOnInput() {
    PAL.touched = false;
    // Typing exits special views unless we're still in @ with the same model name
    const p = palParse(PAL.input.value);
    // Typing filters History / Watch Later; a mode prefix exits them
    if (PAL.historyView && p.prefix) PAL.historyView = false;
    if (PAL.watchLaterView && p.prefix) PAL.watchLaterView = false;
    if (PAL.modelView) {
      const same = nameKey(PAL.modelView.name) === nameKey(p.text) && (p.prefix === '@' || !p.prefix);
      if (!same) {
        PAL.modelView = null;
      }
    }
    if (p.prefix !== '#') PAL.tagView = null;
    if (p.prefix === '~') {
      // Keep musicView in sync with the typed Artist - Song text
      const parsed = parseMusicQuery(p.text);
      if (parsed.artist || parsed.song) PAL.musicView = parsed;
    } else if (PAL.musicView && p.prefix !== '~') {
      PAL.musicView = null;
    }
    palModeUi(p);
    clearTimeout(PAL.timer);
    if (PAL.modelView) {
      PAL.timer = setTimeout(() => palFetchModelVideos(true), 220);
      palRender(false);
      return;
    }
    if (PAL.musicView || p.prefix === '~') {
      if (p.text || (PAL.musicView && (PAL.musicView.artist || PAL.musicView.song))) {
        PAL.timer = setTimeout(() => palFetchMusic(true), 220);
      } else {
        PAL.vReq++;
        PAL.videos = [];
        PAL.vLoading = false;
        PAL.vError = false;
        if (!PAL.musicPopular) palFetchMusicPopular();
      }
      palRender(false);
      return;
    }
    const freeSearch = !p.prefix || p.prefix === '/' || p.prefix === '#';
    const wantsVideos = (p.prefix === '/' || !p.prefix) && p.text;
    if (!wantsVideos) {
      PAL.vReq++;
      if (!p.prefix || p.prefix === '/') {
        if (!p.text) {
          PAL.videos = [];
          PAL.vHasNext = false;
        }
      }
      PAL.vLoading = false;
      PAL.vError = false;
      palRender(false);
      palRenderFiltersBar();
      return;
    }
    PAL.timer = setTimeout(() => palFetch(true), 220);
    palRender(false);
    palRenderFiltersBar();
  }

  /** Merge a videos API page into PAL.videos (dedupe by _id). */
  function palIngestVideoPage(j, reset, page) {
    const list = Array.isArray(j && j.videos) ? j.videos : (Array.isArray(j && j.data) ? j.data : []);
    const seen = new Set(reset ? [] : PAL.videos.map(v => v._id));
    const fresh = list.filter(v => v && v._id && !seen.has(v._id));
    PAL.videos = reset ? fresh : PAL.videos.concat(fresh);
    PAL.vPage = page;
    const pag = (j && j.pagination) || {};
    PAL.vHasNext = !!(pag.hasNext || pag.hasMore
      || (pag.totalPages != null && page < pag.totalPages)
      || (pag.total != null && PAL.videos.length < pag.total));
    PAL.vLoading = false;
  }

  function palVideoFetchFail(req) {
    if (req !== PAL.vReq) return;
    PAL.vLoading = false;
    PAL.vError = true;
    palRender(true);
  }

  /**
   * Free search: GET /videos/search?q=… with the Sort row's value passed along.
   */
  function palFetch(reset) {
    const p = palParse(PAL.input.value);
    const sort = (PAL.filters && PAL.filters.sort) || '-uploadDate';
    if (!p.text) return;

    const req = ++PAL.vReq;
    const page = reset ? 1 : PAL.vPage + 1;
    PAL.vLoading = true;
    PAL.vError = false;

    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('limit', '32');
    params.set('q', p.text);
    // sort is not reliably supported on /search; still send for servers that honor it
    params.set('sort', sort);
    const url = 'https://pmvhaven.com/api/videos/search?' + params.toString();

    fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        if (req !== PAL.vReq) return;
        palIngestVideoPage(j, reset, page);
        palRender(reset ? PAL.touched : true);
        palRenderFiltersBar();
      })
      .catch(err => {
        palVideoFetchFail(req);
        showToast(apiErrorMessage(err, !!String(settings.pmvApiKey || '').trim()), 'alert');
      });
  }

  /** Videos by track per API: GET /videos?musicArtist=&musicSong=&page=&limit=&sort= */
  function palFetchMusic(reset) {
    const p = palParse(PAL.input.value);
    const mv = PAL.musicView || parseMusicQuery(p.text);
    if (!mv.artist && !mv.song) return;
    const req = ++PAL.vReq;
    const page = reset ? 1 : PAL.vPage + 1;
    PAL.vLoading = true;
    PAL.vError = false;
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('limit', '32');
    params.set('sort', '-uploadDate');
    if (mv.artist) params.set('musicArtist', mv.artist);
    if (mv.song) params.set('musicSong', mv.song);
    const url = 'https://pmvhaven.com/api/videos?' + params.toString();
    fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        if (req !== PAL.vReq) return;
        palIngestVideoPage(j, reset, page);
        palRender(reset ? PAL.touched : true);
      })
      .catch(() => palVideoFetchFail(req));
  }

  /** Popular music tags: GET /tags/popular?type=music (API docs). */
  function palFetchMusicPopular() {
    if (PAL.musicPopularLoading) return;
    PAL.musicPopularLoading = true;
    fetch('https://pmvhaven.com/api/tags/popular?type=music&limit=24&page=1', {
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        const list = Array.isArray(j.data) ? j.data : (Array.isArray(j.tags) ? j.tags : []);
        PAL.musicPopular = list.map(t => {
          const name = String((t && (t.name || t.tag)) || '').trim();
          const parsed = parseMusicQuery(name);
          return {
            artist: parsed.artist,
            song: parsed.song || name,
            label: name || [parsed.artist, parsed.song].filter(Boolean).join(' - '),
            count: t.usageCount != null ? t.usageCount : (t.count != null ? t.count : 0),
          };
        }).filter(t => t.label);
        PAL.musicPopularLoading = false;
        if (PAL.mode === '~' && !PAL.input.value) palRender(false);
      })
      .catch(() => {
        PAL.musicPopular = PAL.musicPopular || [];
        PAL.musicPopularLoading = false;
        if (PAL.mode === '~' && !PAL.input.value) palRender(false);
      });
  }

  /** Videos featuring a model via starsTags (same shape as search results). */
  function palFetchModelVideos(reset) {
    const name = PAL.modelView && PAL.modelView.name;
    if (!name) return;
    const req = ++PAL.vReq;
    const page = reset ? 1 : PAL.vPage + 1;
    PAL.vLoading = true;
    PAL.vError = false;
    const url = 'https://pmvhaven.com/api/videos?starsTags=' + encodeURIComponent(name)
      + '&page=' + page + '&limit=32&sort=-uploadDate';
    fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        if (req !== PAL.vReq) return;
        palIngestVideoPage(j, reset, page);
        palRender(reset ? PAL.touched : true);
      })
      .catch(() => palVideoFetchFail(req));
  }

  // ---- Shell ----------------------------------------------------------------

  function palEscape() {
    // Nested views first → clear query/mode → close palette
    if (PAL.mode === '>' && PAL.input.value) {
      PAL.input.value = '';
      palOnInput();
    } else if (PAL.view) {
      palLeaveView();
    } else if (PAL.openFlyoutId) {
      PAL.openFlyoutId = null;
      palRender(true);
    } else if (PAL.modelView || PAL.historyView || PAL.watchLaterView || PAL.favoritesView || PAL.musicView || PAL.tagView) {
      PAL.modelView = null;
      PAL.historyView = false;
      PAL.watchLaterView = false;
      PAL.favoritesView = false;
      PAL.musicView = null;
      PAL.tagView = null;
      PAL.mode = '';
      PAL.input.value = '';
      palOnInput();
    } else if (PAL.input.value || PAL.mode || palFiltersActive()) {
      PAL.input.value = '';
      PAL.mode = '';
      if (palFiltersActive()) palClearFilters();
      palOnInput();
    } else {
      closeFloatSearch();
    }
  }

  function ensureFloatSearch() {
    if (document.getElementById('pmv-float-search-backdrop')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'pmv-float-search-backdrop';
    const box = document.createElement('div');
    box.id = 'pmv-float-search';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'PMVHaven quick search');
    box.innerHTML = `
      <div class="pmv-pal-head">
        <span class="pmv-pal-mode" id="pmv-pal-mode"></span>
        <input id="pmv-search-input" type="text" placeholder="Search, or type / &gt; @ # ~ to pick a mode" autocomplete="off" spellcheck="false">
        <span class="pmv-pal-chip" id="pmv-pal-chip" hidden></span>
      </div>
      <div class="pmv-pal-prefixes" id="pmv-pal-prefixes">
        <button type="button" data-prefix="/"><b>/</b>Search</button>
        <button type="button" data-prefix="&gt;"><b>&gt;</b>Commands</button>
        <button type="button" data-prefix="@"><b>@</b>Models</button>
        <button type="button" data-prefix="#"><b>#</b>Tags</button>
        <button type="button" data-prefix="~"><b>~</b>Music</button>
      </div>
      <div class="pmv-pal-filters-bar ds-root" id="pmv-pal-filters-bar"></div>
      <div class="pmv-pal-body">
        <div class="pmv-pal-list ds-root" id="pmv-pal-list" role="listbox"></div>
        <div class="pmv-pal-detail ds-detail" id="pmv-pal-detail"></div>
      </div>
      <div class="ds-panel-foot" id="pmv-pal-foot"></div>`;
    backdrop.appendChild(box);
    document.body.appendChild(backdrop);

    PAL.input = box.querySelector('#pmv-search-input');
    PAL.list = box.querySelector('#pmv-pal-list');
    PAL.detail = box.querySelector('#pmv-pal-detail');
    PAL.foot = box.querySelector('#pmv-pal-foot');
    PAL.chip = box.querySelector('#pmv-pal-chip');
    PAL.modeIco = box.querySelector('#pmv-pal-mode');
    PAL.prefixRow = box.querySelector('#pmv-pal-prefixes');
    PAL.filtersBar = box.querySelector('#pmv-pal-filters-bar');

    backdrop.addEventListener('mousedown', e => { if (e.target === backdrop) closeFloatSearch(); });

    // Arrow keys move the palette selection wherever focus sits (buttons, rows, Also-in cells)
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      if (e.target === PAL.input) return; // the input's own handler
      if (!backdrop.classList.contains('open')) return;
      if (e.target instanceof Element && e.target.matches('textarea, select, [contenteditable="true"], input:not([type="button"]):not([type="checkbox"])')) return;
      e.preventDefault();
      e.stopPropagation();
      palStep(e.key === 'ArrowDown' ? 1 : -1);
    }, true);

    // Escape works from anywhere in the palette too
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.target === PAL.input || !backdrop.classList.contains('open')) return;
      if (document.querySelector('#pmv-nat-edit, #pmv-note-editor.open')) return; // an editor on top of the palette
      if (e.target !== document.body && !backdrop.contains(e.target)) return;
      if (e.target.matches('textarea, select, input:not([type="range"])')) return;
      e.preventDefault();
      e.stopPropagation();
      palEscape();
      if (backdrop.classList.contains('open')) PAL.input.focus();
    }, true);

    PAL.input.addEventListener('input', () => {
      // If a prefix character somehow lands in the box, absorb it into mode and strip
      const v = PAL.input.value;
      if (!PAL.mode && (v === '/' || v === '>' || v === '@' || v === '#' || v === '~')) {
        PAL.mode = v;
        PAL.input.value = '';
      } else if (!PAL.mode && /^[/>@#~]/.test(v)) {
        PAL.mode = v.charAt(0);
        PAL.input.value = v.slice(1);
      }
      palOnInput();
    });
    PAL.input.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !PAL.input.value) {
        const r = PAL.rows[PAL.index];
        if (palAdjustable(r)) {
          e.preventDefault();
          palNudge(r.item, e.key === 'ArrowLeft' ? -1 : 1);
          return;
        }
      }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        palStep(e.key === 'ArrowDown' ? 1 : -1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        palActivate();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        palEscape();
      } else if (e.key === 'Backspace' && !PAL.input.value) {
        if (PAL.view) {
          e.preventDefault();
          palLeaveView();
        } else if (PAL.modelView || PAL.historyView || PAL.watchLaterView || PAL.favoritesView || PAL.musicView || PAL.mode) {
          e.preventDefault();
          PAL.modelView = null;
          PAL.historyView = false;
          PAL.watchLaterView = false;
          PAL.favoritesView = false;
          PAL.musicView = null;
          PAL.tagView = null;
          PAL.mode = '';
          palOnInput();
        }
      } else if (!PAL.mode && !PAL.input.value && (e.key === '/' || e.key === '>' || e.key === '@' || e.key === '#' || e.key === '~')) {
        // Typing a prefix on an empty field enters the mode without putting the char in the box
        e.preventDefault();
        PAL.modelView = null;
        PAL.historyView = false;
        PAL.watchLaterView = false;
        PAL.favoritesView = false;
        PAL.musicView = null;
        PAL.mode = e.key;
        palOnInput();
      }
    });

    PAL.prefixRow.querySelectorAll('button[data-prefix]').forEach(b => {
      b.addEventListener('click', () => {
        PAL.modelView = null;
        PAL.historyView = false;
        PAL.watchLaterView = false;
        PAL.favoritesView = false;
        PAL.musicView = null;
        PAL.tagView = null;
        PAL.mode = b.dataset.prefix;
        PAL.input.value = '';
        PAL.input.focus();
        palOnInput();
      });
    });

    // Close action flyout when clicking outside it
    box.addEventListener('mousedown', e => {
      if (!PAL.openFlyoutId) return;
      if (e.target.closest && e.target.closest('.pmv-pal-more-wrap')) return;
      PAL.openFlyoutId = null;
      palRender(true);
    });

    // In the ">" mode the pointer selects, so the pane follows it. Achievements keep their grid.
    PAL.list.addEventListener('pointermove', e => {
      if (PAL.mode !== '>' || PAL.view === 'ach' || PAL.dragging || e.buttons || e.pointerType !== 'mouse' || (!e.movementX && !e.movementY)) return;
      const row = e.target.closest('.pmv-pal-row');
      if (row && Number(row.dataset.i) !== PAL.index) palSelect(Number(row.dataset.i), false);
    });
    ['pointerup', 'pointercancel'].forEach(t => window.addEventListener(t, () => { PAL.dragging = false; }, true));

    PAL.list.addEventListener('scroll', () => {
      const nearBottom = PAL.list.scrollTop + PAL.list.clientHeight > PAL.list.scrollHeight - 60;
      if (!nearBottom) return;
      if (PAL.watchLaterView && PAL.watchLaterHasNext && !PAL.watchLaterLoading) {
        fetchWatchLater(false);
        return;
      }
      if (PAL.favoritesView && PAL.favoritesHasNext && !PAL.favoritesLoading) {
        fetchFavorites(false);
        return;
      }
      if (PAL.vHasNext && !PAL.vLoading) {
        if (PAL.modelView) palFetchModelVideos(false);
        else if (PAL.musicView || PAL.mode === '~') palFetchMusic(false);
        else palFetch(false);
      }
    });
  }

  function openFloatSearch() {
    ensureFloatSearch();
    const backdrop = document.getElementById('pmv-float-search-backdrop');
    if (!backdrop.classList.contains('open')) sfx('palOpen');
    backdrop.classList.add('open');
    document.documentElement.classList.add('pmv-palette-open');
    palOnInput(); // keeps whatever was typed last time
    setTimeout(() => { PAL.input.focus(); PAL.input.setSelectionRange(PAL.input.value.length, PAL.input.value.length); }, 50);
  }

  function closeFloatSearch() {
    const backdrop = document.getElementById('pmv-float-search-backdrop');
    if (!backdrop) return;
    clearTimeout(PAL.timer);
    PAL.vReq++;
    PAL.detailTok++;
    xrayPaneCard = null;
    if (backdrop.classList.contains('open')) sfx('palClose');
    backdrop.classList.remove('open');
    document.documentElement.classList.remove('pmv-palette-open');
    PAL.input?.blur();
  }


  // ---------------------------------------------------------------------------
  // Keyboard hint (bottom-left)
  // ---------------------------------------------------------------------------

  function createHintRoot() {
    if (document.getElementById('pmv-hint-root')) return;

    const root = document.createElement('div');
    root.id = 'pmv-hint-root';
    root.innerHTML = `
      <button id="pmv-hint-tab" aria-label="Keyboard shortcuts">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.001M10 8h.001M14 8h.001M18 8h.001M8 12h.001M12 12h.001M16 12h.001M7 16h10"/>
        </svg>
      </button>
      <div id="pmv-hint-panel">
        <div class="pmv-hint-title">Enhancer shortcuts</div>
        <div><b>S</b> Menu · <b>R</b> Recs · <b>H</b> Header</div>
        <div><b>A</b> Ambient · <b>T</b> Theater · <b>G</b> Goon</div>
        <div><b>P</b> Picture-in-picture · <b>Q</b> Queue · <b>/</b> Panel</div>
        <div><b>M</b> Metronome · <b>B</b> Tap BPM</div>
        <div><b>Shift+Space</b> Quick search</div>
        <div class="pmv-hint-note">Site hotkeys are disabled, except F (fullscreen) and Space (pause).</div>
      </div>
    `;
    document.documentElement.appendChild(root);
  }

  // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------

  const DEFAULT_ACCENT = defaults.accentColor;
  const PRESET_DEFAULTS = ['#f97316', '#ff24af', '#22d3ee', '#a78bfa'];
  const PRESET_MAX = 12;
  const HEX_RE = /^#[0-9a-f]{6}$/i;

  function getPresets() {
    const list = GM_getValue('accentPresets', PRESET_DEFAULTS);
    return Array.isArray(list) ? list.filter(h => typeof h === 'string' && HEX_RE.test(h)).map(h => h.toLowerCase()) : PRESET_DEFAULTS.slice();
  }

  const SLIDERS = {
    layout: [
      ['gridColumns', 'Grid Columns', 0, 6, 1, '0 = Site default (Auto)'],
      ['pageMargin', 'Page Margins (L/R)', 0, 500, 10, 'Only applies when recommendations are hidden'],
      ['headerTopMargin', 'Hidden Header Margin', 0, 150, 5],
    ],
    goon: [
      ['goonVideoSize', 'Video Size', 60, 98, 1],
      ['goonActionsScale', 'Action Buttons Scale', 0.5, 2.0, 0.1],
      ['goonAutoHideDelay', 'Auto-hide Delay', 1, 10, 1, 'Idle time before the action bar hides'],
      ['toastGoonOffset', 'Toast Height', 48, 200, 4, 'Distance of the status toast above the action bar'],
    ],
    ambient: [
      ['ambientSpread', 'Spread', 8, 50, 1],
      ['ambientBlur', 'Blur', 20, 120, 2],
      ['ambientBrightness', 'Brightness', 0.3, 1.2, 0.02],
      ['ambientSaturate', 'Saturation', 0.8, 2.5, 0.05],
      ['ambientScale', 'Scale', 0.5, 1.4, 0.02],
    ],
    playlist: [
      ['plWidth', 'Panel Width', 260, 520, 10, 'Playlist panel, collapsed and expanded'],
      ['plGoonOffset', 'Panel Offset', 48, 200, 4, 'Distance of the playlist panel above the action bar'],
    ],
    appearance: [
      ['searchBgBlur', 'Search Backdrop Blur', 0, 30, 1],
      ['debugBlurPx', 'Debug blur strength', 2, 40, 2],
    ],
    metro: [
      ['metroBpm', 'Tempo (BPM)', 40, 200, 1, 'Beats per minute'],
      ['metroVolume', 'Click volume', 0, 1, 0.05],
    ],
    xray: [
      ['xrayPillBottom', 'Pill height', 50, 160, 2, 'Distance of the performer pill above the bottom edge'],
      ['xrayMaxNames', 'Names read per video', 10, 120, 5, 'Most performer names taken from one video'],
      ['xrayConcurrency', 'Parallel lookups', 1, 8, 1, 'Requests in flight at once'],
      ['xrayHitDays', 'Keep found performers (days)', 1, 90, 1, 'How long a found performer stays cached'],
      ['xrayMissDays', 'Keep misses (days)', 1, 30, 1, 'How long a name with no match stays cached'],
      ['xrayCacheMax', 'Cache size limit', 100, 5000, 100, 'Oldest lookups are dropped past this'],
      ['xrayHistoryMax', 'History size limit', 50, 2000, 50, 'Oldest watched videos are dropped past this'],
    ],
    session: [
      ['sessionGoalMin', 'Session goal', 0, 120, 5, '0 = Off · toast + coin when reached'],
    ],
  };


  const BTN_LABELS = [
    ['goonBtnLike', 'Like'],
    ['goonBtnDislike', 'Dislike'],
    ['goonBtnFavorite', 'Favorite'],
    ['goonBtnWatchLater', 'Watch Later'],
    ['goonBtnPlaylist', 'Playlist'],
    ['goonBtnRepost', 'Repost'],
    ['goonBtnDownload', 'Download'],
    ['goonBtnReport', 'Report'],
  ];

  const FONT_OPTIONS = [
    ['system-ui', 'System UI'],
    ['Inter', 'Inter'],
    ['Roboto', 'Roboto'],
    ['Segoe UI', 'Segoe UI'],
    ['Arial', 'Arial'],
    ['Helvetica Neue', 'Helvetica Neue'],
    ['Georgia', 'Georgia'],
    ['monospace', 'Monospace'],
  ];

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

  // ---------------------------------------------------------------------------
  // Shake to preview: wiggle the pointer on a video card to play the video in a small window
  // ---------------------------------------------------------------------------

  // A full video takes seconds to open in the middle, the site's 10 s clip well under one. So the clip
  // plays first, and the full video takes over at the same second once it is ready.
  const SHAKE_CLIP_SEC = 10;
  const SHAKE_HOLD_MS = 500;
  // A shake is a long path that ends near its start: path and net in px, within windowMs.
  const SHAKE_SENS = {
    low: { path: 140, net: 28, windowMs: 380 },
    normal: { path: 100, net: 36, windowMs: 320 },
    high: { path: 70, net: 44, windowMs: 280 },
  };

  // The preview lives in a shadow root, so its videos stay invisible to the code here and on the site
  // that looks for the player with document.querySelector('video') or listens for media events.
  const SHAKE_CSS = `
    :host { position: fixed; inset: 0; z-index: 99980; pointer-events: none; font-family: var(--ds-font); }
    :host([data-launch]) .layer { opacity: 0; }
    * { box-sizing: border-box; font-family: inherit; }
    .layer { position: absolute; inset: 0; background: rgba(6, 6, 8, .45); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
      opacity: 0; transition: opacity calc(280ms * var(--ds-mo)) var(--ds-ease); }
    .open .layer { opacity: 1; }
    .mini { position: absolute; overflow: hidden; pointer-events: auto; cursor: ew-resize; user-select: none; border-radius: 12px; background: var(--ds-bg-media);
      box-shadow: 0 0 0 1px var(--ds-line-glass-strong), 0 32px 80px rgba(0, 0, 0, .65);
      transition: left calc(280ms * var(--ds-mo)) var(--ds-ease), top calc(280ms * var(--ds-mo)) var(--ds-ease), width calc(280ms * var(--ds-mo)) var(--ds-ease),
        height calc(280ms * var(--ds-mo)) var(--ds-ease), border-radius calc(280ms * var(--ds-mo)) var(--ds-ease), transform calc(500ms * var(--ds-mo)) var(--ds-ease), opacity calc(200ms * var(--ds-mo)); }
    .open .mini { border-radius: 16px; }
    .mini.holding { transform: scale(.97); }
    :host([data-still]) * { transition: none !important; }
    img, video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
    .thumb { object-fit: cover; }
    video, .frame { opacity: 0; }
    video.on, .frame.on { opacity: 1; background: var(--ds-bg-media); }
    .foot { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: flex-end; gap: 12px; padding: 32px 14px 14px;
      background: linear-gradient(transparent, rgba(0, 0, 0, .72)); color: var(--ds-text-0); font-size: 13px; font-weight: 600; pointer-events: none; }
    .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .time { font-variant-numeric: tabular-nums; }
    .track { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--ds-veil-3); }
    .track i { display: block; height: 100%; width: 0; background: var(--ds-accent); }
    .btn { position: absolute; top: 10px; display: flex; align-items: center; justify-content: center; height: 28px; padding: 0; border-radius: 999px; cursor: pointer;
      border: 1px solid var(--ds-line-glass-strong); background: var(--ds-glass-btn); color: var(--ds-text-2); font-size: 12px; font-weight: 600; }
    .btn:hover { color: var(--ds-text-0); border-color: var(--ds-accent); }
    .btn[hidden] { display: none; }
    .close { right: 10px; width: 28px; }
    .unmute { left: 10px; padding: 0 12px; }
  `;

  /** The open preview, or null. */
  let shake = null;

  const shakeDetails = new Map(); // video id → Promise of the API's video object

  function shakeVideoDetails(id) {
    if (!shakeDetails.has(id)) {
      const p = fetchVideoById(id);
      p.catch(() => shakeDetails.delete(id));
      shakeDetails.set(id, p);
    }
    return shakeDetails.get(id);
  }

  /** The card under an element: a link to a video, with a thumbnail. */
  function shakeCardOf(target) {
    const card = target instanceof Element ? target.closest('a[href*="/video/"]') : null;
    if (!card || card.closest('#pmv-float-search, #pmv-xray')) return null;
    const img = card.querySelector('img, video');
    const m = /_([a-f0-9]{20,})(?:[?#]|$)/i.exec(card.getAttribute('href'));
    const id = card.dataset.videoId || (m && m[1]);
    return img && id ? { card, id, urlId: m ? m[1] : id } : null; // older videos have another id in the address
  }

  /** The second of the full video that the site's clip starts at; without the field, the site cuts it from the middle. */
  function shakeClipStart(v) {
    if (typeof v.previewClipStartTime === 'number') return v.previewClipStartTime;
    return Math.max(0, ((Number(v.durationSeconds) || 0) - SHAKE_CLIP_SEC) / 2);
  }

  /** The volume last set on the site's own player. */
  function shakeVolume() {
    const v = parseInt(localStorage.getItem('hlsPlayerVolume'), 10);
    return v >= 0 && v <= 100 ? v / 100 : 1;
  }

  function shakeTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60) % 60);
    const ss = String(s % 60).padStart(2, '0');
    return s >= 3600 ? Math.floor(s / 3600) + ':' + mm.padStart(2, '0') + ':' + ss : mm + ':' + ss;
  }

  function shakePlace(s, box) {
    for (const k of ['left', 'top', 'width', 'height']) s.mini.style[k] = box[k] + 'px';
  }

  /** The window for a video of this shape, centered on the card and kept on screen. */
  function shakeBox(s) {
    const pad = 16;
    let width = Math.min(640, innerWidth * 0.5);
    let height = width / s.ratio;
    const maxH = Math.min(640, innerHeight * 0.7);
    if (height > maxH) { height = maxH; width = height * s.ratio; }
    const fit = (center, size, room) => Math.max(pad, Math.min(center - size / 2, room - size - pad));
    return { left: fit(s.from.left + s.from.width / 2, width, innerWidth), top: fit(s.from.top + s.from.height / 2, height, innerHeight), width, height };
  }

  /** Current second in the full video, whichever of the two is showing. */
  function shakeNow(s) {
    if (s.on === s.full) return s.full.currentTime;
    return s.start + (s.on ? s.clip.currentTime : 0);
  }

  /** Plays with sound; when the browser refuses (no click on the page yet), plays muted and offers the sound. */
  function shakePlay(s, v) {
    v.play().catch((e) => {
      if (shake !== s || e.name !== 'NotAllowedError') return;
      s.muted = v.muted = true;
      s.unmute.hidden = false;
      v.play().catch(() => {});
    });
  }

  function shakeUnmute(s) {
    s.muted = false;
    s.unmute.hidden = true;
    if (s.on) s.on.muted = false;
  }

  function shakeShow(s, v) {
    if (s.on === v) return;
    if (s.on) { s.on.pause(); s.on.classList.remove('on'); }
    s.on = v;
    v.muted = s.muted;
    v.classList.add('on');
    if (!s.paused) shakePlay(s, v);
  }

  /** Reads the real shape of the video, which the card's thumbnail does not tell. */
  function shakeShape(s, v) {
    if (!v.videoWidth || s.launching || shake !== s) return;
    const ratio = v.videoWidth / v.videoHeight;
    if (Math.abs(ratio - s.ratio) < 0.01) return;
    s.ratio = ratio;
    shakePlace(s, shakeBox(s));
  }

  function shakeLoad(s, v) {
    s.data = v;
    s.duration = Number(v.durationSeconds) || 0;
    s.start = shakeClipStart(v);
    s.title.textContent = v.title || '';

    // The full video loads after the clip has started, so they don't fight for the connection.
    const loadFull = () => {
      if (shake !== s || s.full.src || !v.videoUrl) return;
      s.full.src = v.videoUrl + '#t=' + (s.want ?? shakeNow(s));
    };
    s.clip.addEventListener('playing', () => { shakeShape(s, s.clip); loadFull(); }, { once: true });
    s.clip.addEventListener('error', loadFull, { once: true });

    // Ready: jump to where the clip is now, and swap when that frame is there.
    s.full.addEventListener('canplay', () => {
      if (shake !== s) return;
      shakeShape(s, s.full);
      s.fullReady = true;
      s.duration = s.full.duration || s.duration;
      s.full.currentTime = s.want ?? (s.on ? shakeNow(s) + 0.1 : s.start);
    }, { once: true });
    s.full.addEventListener('seeked', () => {
      if (shake !== s || !s.fullReady) return;
      s.want = null;
      s.frame.classList.remove('on');
      shakeShow(s, s.full);
    });

    if (v.previewUrl) {
      s.clip.src = v.previewUrl;
      s.clip.addEventListener('loadeddata', () => { if (shake === s && !s.on) shakeShow(s, s.clip); }, { once: true });
    } else loadFull();
  }

  function shakeSeek(s, t) {
    if (!s.duration) return;
    s.want = Math.max(0, Math.min(t, s.duration - 0.5));
    if (s.fullReady) s.full.currentTime = s.want;
  }

  /** The still of the video closest to a second, shown while the real frame loads. */
  function shakeStill(s, t) {
    let best = null;
    for (const f of (s.data && s.data.timelineThumbnails) || []) {
      if (f && f.url && (!best || Math.abs(f.captureTime - t) < Math.abs(best.captureTime - t))) best = f;
    }
    if (!best) return;
    if (s.frame.src !== best.url) s.frame.src = best.url;
    s.frame.classList.add('on');
  }

  function shakeScrub(s, e) {
    if (s.launching || !s.duration) return;
    // The end of the shake itself must not count as scrubbing.
    if (!s.scrubbing) {
      if (performance.now() - s.openedAt < 450) { s.anchorX = e.clientX; return; }
      if (Math.abs(e.clientX - (s.anchorX ??= e.clientX)) < 24) return;
      s.scrubbing = true;
    }
    const r = s.mini.getBoundingClientRect();
    s.hoverT = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * s.duration;
    shakeStill(s, s.hoverT);
    clearTimeout(s.scrubTimer);
    s.scrubTimer = setTimeout(() => {
      if (shake !== s) return;
      shakeSeek(s, s.hoverT);
      s.hoverT = null;
    }, 120);
  }

  function shakeTick(s) {
    if (shake !== s) return;
    const t = s.hoverT ?? s.want ?? shakeNow(s);
    if (s.duration) {
      s.time.textContent = shakeTime(t) + ' / ' + shakeTime(s.duration);
      s.fill.style.width = (t / s.duration) * 100 + '%';
    }
    requestAnimationFrame(() => shakeTick(s));
  }

  function openShake({ card, id, urlId }) {
    if (shake || palIsOpen() || xrayIsOpen()) return;
    const img = card.querySelector('img');
    const from = (img || card).getBoundingClientRect();
    const host = document.createElement('div');
    host.id = 'pmv-shake';
    if (settings.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches) host.dataset.still = '';
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${SHAKE_CSS}</style>
      <div class="wrap"><div class="layer"></div>
        <div class="mini" role="dialog" aria-label="Video preview">
          <img class="thumb" alt="" draggable="false">
          <video class="clip" playsinline loop preload="auto"></video>
          <video class="full" playsinline loop preload="auto"></video>
          <img class="frame" alt="" draggable="false">
          <div class="foot"><span class="title"></span><span class="time"></span></div>
          <div class="track"><i></i></div>
          <button type="button" class="btn unmute" hidden>Turn on sound</button>
          <button type="button" class="btn close" aria-label="Close preview">${palSvg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 14)}</button>
        </div></div>`;
    const $ = (sel) => root.querySelector(sel);
    const s = {
      id, urlId, card, from, host, wrap: $('.wrap'), mini: $('.mini'), clip: $('.clip'), full: $('.full'), frame: $('.frame'),
      title: $('.title'), time: $('.time'), fill: $('.track i'), unmute: $('.unmute'),
      ratio: 16 / 9, start: 0, duration: 0, on: null, want: null, hoverT: null, fullReady: false, muted: false, paused: false,
      openedAt: performance.now(), stopped: [],
    };
    shake = s;
    if (img) $('.thumb').src = img.currentSrc || img.src; else $('.thumb').remove();
    s.clip.volume = s.full.volume = shakeVolume();

    // One soundtrack at a time: whatever plays on the page waits until the preview closes.
    document.querySelectorAll('video').forEach((v) => { if (!v.paused) { v.pause(); s.stopped.push(v); } });

    shakePlace(s, from);
    document.documentElement.appendChild(host);
    void s.mini.offsetWidth; // start the growth from the card
    s.wrap.classList.add('open');
    shakePlace(s, shakeBox(s));
    sfx('viewerOpen');
    shakeTick(s);

    const endHold = () => { clearTimeout(s.holdTimer); s.mini.classList.remove('holding'); };
    s.mini.addEventListener('mousemove', (e) => shakeScrub(s, e));
    s.mini.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || e.target.closest('.btn')) return;
      e.preventDefault();
      s.mini.classList.add('holding');
      s.holdTimer = setTimeout(() => launchShake(s), SHAKE_HOLD_MS);
    });
    s.mini.addEventListener('mouseup', endHold);
    s.mini.addEventListener('mouseleave', endHold);
    s.unmute.addEventListener('click', () => shakeUnmute(s));
    $('.close').addEventListener('click', () => closeShake());

    shakeVideoDetails(id).then((v) => {
      if (shake !== s) return;
      if (!v) throw new Error('no video');
      shakeLoad(s, v);
    }).catch(() => {
      if (shake !== s) return;
      closeShake();
      showToast("Couldn't load the preview", 'alert');
    });
  }

  function closeShake(landed = false) {
    const s = shake;
    if (!s) return;
    shake = null;
    clearTimeout(s.holdTimer);
    clearTimeout(s.scrubTimer);
    clearInterval(s.launchTimer);
    for (const v of [s.clip, s.full]) { v.pause(); v.removeAttribute('src'); v.load(); }
    if (!s.launching) s.stopped.forEach((v) => { if (v.isConnected) v.play().catch(() => {}); });
    if (landed || 'still' in s.host.dataset) { s.host.remove(); return; }
    sfx('viewerClose');
    s.wrap.classList.remove('open');
    s.mini.style.pointerEvents = 'none';
    const img = s.card.isConnected && s.card.querySelector('img');
    if (img) shakePlace(s, img.getBoundingClientRect());
    else s.mini.style.opacity = '0';
    setTimeout(() => s.host.remove(), 300);
  }

  /** The site's player on the page of this video, once it can seek. */
  function shakePagePlayer(s) {
    if (!location.pathname.includes(s.urlId)) return null;
    return [...document.querySelectorAll('.video-player-container video, .hls-player-wrapper video')].find((v) => v.readyState >= 1 && v.duration > 0) || null;
  }

  /** Opens the video's page. The preview keeps playing and lands on the player when that one has reached the same second. */
  function launchShake(s) {
    if (shake !== s || s.launching) return;
    s.launching = true;
    clearTimeout(s.scrubTimer);
    s.hoverT = null;
    s.host.dataset.launch = '';
    s.mini.classList.remove('holding');
    s.mini.style.pointerEvents = 'none';
    sfx('viewerOpen');
    s.card.click();

    const since = performance.now();
    let player = null;
    s.launchTimer = setInterval(() => {
      if (shake !== s) return;
      if (performance.now() - since > 10000) { closeShake(true); return; }
      const v = shakePagePlayer(s);
      if (!v) return;
      const r = v.getBoundingClientRect();
      if (r.width) shakePlace(s, r);
      const now = s.want ?? shakeNow(s);
      if (v !== player || Math.abs(v.currentTime - now) > 2) {
        // Also corrects the site, which seeks to the last watched position when the page opens.
        if (v === player && v.seeking) return;
        player = v;
        v.currentTime = now;
        v.play().catch(() => {});
        return;
      }
      if (v.seeking || v.readyState < 3) return;
      closeShake(true);
    }, 100);
  }

  /** Keys while the preview is open. True when the key was used. */
  function shakeKey(key) {
    const s = shake;
    if (!s || s.launching) return false;
    if (key === 'escape') closeShake();
    else if (key === 'w') toggleWatchLater(s.data || s.id);
    else if (key === 'arrowleft' || key === 'arrowright') shakeSeek(s, (s.want ?? shakeNow(s)) + (key === 'arrowleft' ? -5 : 5));
    else if (key === ' ') {
      s.paused = !s.paused;
      if (s.on) { if (s.paused) s.on.pause(); else shakePlay(s, s.on); }
    } else return false;
    return true;
  }

  function initShake() {
    const pts = [];
    let hover = null;
    let warmTimer = null;

    document.addEventListener('mousemove', (e) => {
      if (!settings.shakePreview || shake || e.buttons) { pts.length = 0; return; }
      const hit = shakeCardOf(e.target);
      if (!hit || !hover || hit.card !== hover.card) {
        pts.length = 0;
        hover = hit;
        clearTimeout(warmTimer);
        // Fetched while the pointer rests on the card, so the clip's address is there when the shake ends.
        if (hit) warmTimer = setTimeout(() => shakeVideoDetails(hit.id).catch(() => {}), 120);
        if (!hit) return;
      }
      const now = performance.now();
      const sens = SHAKE_SENS[settings.shakeSensitivity] || SHAKE_SENS.normal;
      pts.push({ x: e.clientX, y: e.clientY, t: now });
      while (now - pts[0].t > sens.windowMs) pts.shift();
      if (pts.length < 4) return;
      let path = 0;
      for (let i = 1; i < pts.length; i++) path += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (path < sens.path || Math.hypot(e.clientX - pts[0].x, e.clientY - pts[0].y) > sens.net) return;
      pts.length = 0;
      openShake(hit);
    }, { passive: true });

    document.addEventListener('mousedown', (e) => {
      if (shake && !shake.launching && !e.composedPath().includes(shake.mini)) closeShake();
    }, true);
    window.addEventListener('scroll', () => { if (shake && !shake.launching) closeShake(); }, { capture: true, passive: true });
  }

  // ---------------------------------------------------------------------------
  // Settings backup
  // ---------------------------------------------------------------------------

  const EXPORT_FORMAT = 1;

  function exportSettings() {
    const data = {
      pmvEnhancerSettings: EXPORT_FORMAT,
      version: VERSION,
      settings: {},
      profiles: {},
      accentPresets: getPresets(),
    };
    for (const k of Object.keys(defaults)) data.settings[k] = GM_getValue(k, defaults[k]);
    for (const p of ['video', 'playlist']) {
      data.profiles[p] = {};
      for (const k of PROFILE_KEYS) {
        const v = GM_getValue(`${p}:${k}`, undefined);
        if (v !== undefined) data.profiles[p][k] = v;
      }
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `pmvhaven-enhancer-${new Date().toISOString().slice(0, 10)}.json`;
    document.documentElement.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    try { flagSet('exportDone', 1); evaluateAchievements(); } catch(_){}
    showToast('Settings exported', 'download');
  }

  function importSettings(file) {
    file.text().then((text) => {
      const data = JSON.parse(text);
      if (!data || data.pmvEnhancerSettings !== EXPORT_FORMAT || typeof data.settings !== 'object') {
        throw new Error('not a settings file');
      }
      let count = 0;
      for (const [k, v] of Object.entries(data.settings)) {
        if (!(k in defaults) || typeof v !== typeof defaults[k]) continue;
        if (k === 'accentColor' && !HEX_RE.test(v)) continue;
        GM_setValue(k, v);
        count++;
      }
      for (const p of ['video', 'playlist']) {
        const obj = data.profiles && data.profiles[p];
        if (!obj || typeof obj !== 'object') continue;
        for (const [k, v] of Object.entries(obj)) {
          if (PROFILE_KEYS.includes(k) && typeof v === typeof defaults[k]) GM_setValue(`${p}:${k}`, v);
        }
      }
      if (Array.isArray(data.accentPresets)) {
        GM_setValue('accentPresets', data.accentPresets.filter(h => typeof h === 'string' && HEX_RE.test(h)).slice(0, PRESET_MAX));
      }
      loadSettings();
      apply();
      try { flagSet('importDone', 1); evaluateAchievements(); } catch(_){}
      showToast(`Imported ${count} settings`, 'upload');
    }).catch(() => showToast('Import failed: not a settings file', 'alert'));
  }

  /** Seeks the player by a number of seconds (clamped to the video). */
  function seekBy(sec) {
    const v = [...document.querySelectorAll('video')].find(x => Number.isFinite(x.duration) && x.duration > 0);
    if (!v) return showToast('No video to seek', 'alert');
    if (sec < 0) {
      try { achSession.noSeekBack = false; } catch (_) {}
    }
    v.currentTime = Math.max(0, Math.min(v.duration, v.currentTime + sec));
  }

  const toggle = (key) => () => save(key, !settings[key]);

  const HOTKEYS = {
    arrowleft: () => seekBy(-5),
    arrowright: () => seekBy(5),
    s: () => setSiteMenu(!siteMenuOpen()),
    r: toggle('hideRightColumn'),
    h: toggle('hideHeader'),
    a: toggle('ambientMode'),
    t: toggle('theaterMode'),
    c: toggle('showSessionTimer'),
    x: () => {
      if (xrayIsOpen()) return closeXraySpotlight();
      if (!xrayState.performers.length && !xrayState.done) return showToast('No performers on screen', 'alert');
      openXraySpotlight();
    },
    i: () => (vpActive() ? vpToggle() : showToast('Details work on the new video page', 'alert')),
    g: toggle('goonMode'),
    p: () => { try { flagSet('pipUsed', 1); evaluateAchievements(); } catch(_){} togglePiP(); },
    m: () => toggleMetronome(),
    b: () => tapForBpm(),
    '?': () => { try { flagSet('helpOpened', 1); evaluateAchievements(); } catch(_){} toggleHotkeyHelp(); },
    escape: () => { if (siteMenuOpen()) return setSiteMenu(false); if (xrayIsOpen()) return closeXraySpotlight(); if (hotkeyHelpEl) return toggleHotkeyHelp(); vpEscape(); },
    '[': () => { try { flagSet('queueStep', 1); evaluateAchievements(); } catch(_){} stepQueue(-1); },
    ']': () => { try { flagSet('queueStep', 1); evaluateAchievements(); } catch(_){} stepQueue(1); },
    j: () => { try { flagSet('queueTop', 1); evaluateAchievements(); } catch(_){} scrollQueueTop(); },
    q: () => {
      if (!document.querySelector('.playlist-page')) {
        showToast('Queue works on playlist pages only', 'plHidden');
        return;
      }
      save('plHidden', !settings.plHidden);
    },
  };

  for (let i = 1; i <= 8; i++) HOTKEYS[String(i)] = () => clickGoonButton(i - 1);

  // Native keys that still reach the site: fullscreen and pause
  const PASS_THROUGH = new Set(['f', ' ']);

  const TYPING_SELECTOR = 'input, textarea, select, [contenteditable]';

  function isTyping(e) {
    return e.target instanceof Element && e.target.matches(TYPING_SELECTOR);
  }

  window.addEventListener('keydown', (e) => {
    // Leave browser and OS shortcuts (Ctrl+R, Cmd+T, Alt+Left...) alone
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const typing = isTyping(e);

    if (e.shiftKey && (e.code === 'Space' || e.key === ' ')) {
      if (typing) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      try { flagSet('searchUsed', 1); noteHotkeyUsed('shift-space'); evaluateAchievements(); } catch (_) {}
      closeShake();
      openFloatSearch();
      return;
    }

    if (typing) return;
    // The palette has its own handlers for these
    if (palIsOpen() && ['Escape', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;

    const k = e.key.toLowerCase();

    if (shake && shakeKey(k)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    const action = HOTKEYS[k];
    if (action) {
      e.preventDefault();
      e.stopImmediatePropagation();
      try { noteHotkeyUsed(k); } catch (_) {}
      action();
      return;
    }

    if (PASS_THROUGH.has(k)) return;

    // Every other key: keep the site's own hotkeys from seeing it
    e.stopImmediatePropagation();
  }, true);

  window.addEventListener('keyup', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (isTyping(e)) return;
    const k = e.key.toLowerCase();
    if (HOTKEYS[k] || PASS_THROUGH.has(k)) return;
    e.stopImmediatePropagation();
  }, true);

  function registerMenus() {
    [
      ['Toggle recommendations', 'hideRightColumn'],
      ['Toggle header', 'hideHeader'],
      ['Toggle ambient mode', 'ambientMode'],
      ['Toggle theater mode', 'theaterMode'],
      ['Toggle goon mode', 'goonMode'],
      ['Toggle playlist queue', 'plHidden'],
      ['Toggle metronome', null],
    ].forEach(([label, key]) => {
      GM_registerMenuCommand(label, () => {
        if (label === 'Toggle metronome') toggleMetronome();
        else if (key) save(key, !settings[key]);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------

  function init() {
    apply();
    createHintRoot();
    ensureFloatSearch();
    registerMenus();
    initCrossTabSync();
    try {
      evaluateAchievements();
    } catch (_) {}
    initSessionClockSync();
    startSessionTicker();
    countVideoView();
    ensureHistoryTitleObserver();
    document.addEventListener('click', onPlaylistHeaderClick, true);

    // Goon auto-hide: any mouse, touch or key activity brings the bar back
    window.addEventListener('mousemove', onUserActivity, { passive: true });
    window.addEventListener('touchstart', onUserActivity, { passive: true });
    window.addEventListener('keydown', onUserActivity, true);

    initShake();
    syncHeader();

    // X-Ray pause / play
    document.addEventListener('pause', (e) => {
      if (e.target instanceof HTMLVideoElement && !document.hidden && !shake) showXray();
    }, true);
    document.addEventListener('play', (e) => {
      syncAutoPip();
      if (e.target instanceof HTMLVideoElement && Date.now() >= tabResumeUntil) hideXray();
    }, true);
    // Returning to the tab resumes the video; that resume must not close an open X-Ray or Spotlight
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) tabResumeUntil = Date.now() + 1500;
    });

    // Batch DOM-driven work into one frame instead of running on every mutation
    let queued = false;
    const obs = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        syncPlaylistDom();
        syncHeader();
        syncVideoPage();
        if (goonActive()) markGoonActionBar();
        if (settings.ambientMode) handleAmbient();
      });
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });

    // Re-apply and re-check on SPA navigation (guarded so it can't wrap twice)
    const afterNavigate = () => {
      if (pageProfile() !== activeProfile) {
        loadSettings();
      }
      countVideoView();
      hideXray();
      try {
        if (achSession.cleanMetroStopped && settings.goonMode === false) flagSet('cleanExit', 1);
        achSession.cleanMetroStopped = false;
      } catch (_) {}
      stopMetronome(false);
      setTimeout(apply, 400);
      scheduleHealthCheck(2500);
    };
    for (const method of ['pushState', 'replaceState']) {
      const original = history[method];
      if (original.__pmvPatched) continue;
      history[method] = function (...args) {
        const result = original.apply(this, args);
        afterNavigate();
        return result;
      };
      history[method].__pmvPatched = true;
    }
    window.addEventListener('popstate', afterNavigate);

    scheduleHealthCheck(2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();