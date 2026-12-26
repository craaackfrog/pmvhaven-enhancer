// ==UserScript==
// @name         PMVHaven Enhancer
// @namespace    pmvhaven-enhancer
// @version      4.10.3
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

  const VERSION = '4.10.3';

