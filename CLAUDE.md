# PMVHaven Enhancer

- Edit `src/`, never `pmvhaven-enhancer.user.js`. `python3 build.py` joins `src/*.js` in name order. The pieces are one IIFE, so a single file is not valid JavaScript.
- `pmvhaven-enhancer.user.js` on `main` is the address installed copies update from. Do not move or rename it.
- Every delivered build bumps the version (strict SemVer): minor only for new features; patch for fixes, removals and tweaks. Change both `@version` and `VERSION` in `src/00-header.js`.
- `src/02-enhancer-ui.js` is a copy of the built file of the enhancer-ui repo, the UI that three scripts share. Change it there. The `--pmv-*` tokens in `src/10-styles.js` are old names for its `--ds-*` tokens; use the `--ds-*` names in new CSS.
- The "Also in" CSS block (`.pmv-pal-also*` in `src/10-styles.js`) must stay byte-identical. The build checks it.
- Run `npm test` before pushing. Set `CHROME_PATH` to use an installed Chrome.
- Never commit API keys, settings backups or X-Ray exports.
