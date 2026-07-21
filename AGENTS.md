# AGENTS.md

## Cursor Cloud specific instructions

Refined GitHub is a **client-side browser extension** (WebExtension, Manifest V3). There is **no backend, database, or server** to run — its only "backend" is the live `github.com` / `api.github.com`. "Running the app" means building the extension into `distribution/` and loading it into a browser pointed at GitHub.

Node 20+ is required (`.nvmrc` = 20; Node 22 also works). Standard commands live in `package.json` `scripts` — use those rather than duplicating them here:
- Dev build (watch): `npm run watch` (webpack `--watch` + `tsc --noEmit --watch`) → outputs to `distribution/`.
- One-off dev build: `npx webpack --mode=development`.
- Tests: `npm run vitest`. Lint: `npm run lint`. Types: `npm run build:typescript`. Prod build: `npm run build`.

Non-obvious gotchas:
- `npm run lint` prints `unicorn/expiring-todo-comments` **warnings** but still **exits 0** — warnings are not failures.
- CI runs vitest in two passes (see `.github/workflows/test.yml`): the main pass excludes `build/features*` and `**/selectors*`; the `selectors` suite runs separately with `continue-on-error` because it depends on the live GitHub DOM.
- The webpack-generated `distribution/manifest.json` intentionally contains **both** `background.service_worker` and `background.scripts` (cross-browser source). **Chrome MV3 rejects `background.scripts`**, so before loading in Chrome run `npm run manifest distribution 3` (removes `scripts`); use `npm run manifest distribution 2` for Firefox MV2.
- **Loading the extension for manual testing:** branded Google Chrome 137+ removed the `--load-extension` flag (and the `DisableLoadExtensionCommandLineSwitch` workaround was dropped in 142), so `--load-extension` silently does nothing on the VM's `google-chrome`. Use **Playwright's bundled Chromium** (or Chrome for Testing), which still supports `--load-extension`, via `chromium.launchPersistentContext(userDataDir, { headless:false, args:['--disable-extensions-except=<dist>','--load-extension=<dist>'] })` on `DISPLAY=:1`. Playwright + its Chromium are **not** part of the update script (heavy, test-only); install on demand outside the repo, e.g. `npm i playwright && npx playwright install chromium` in a scratch dir like `/tmp`.
- To confirm the content script activated on a GitHub page, check `document.documentElement.hasAttribute('refined-github')`; each active feature also adds a `rgh-<id>` attribute to `<html>` and `.rgh-<id>` elements to the page. The extension's own options UI is at `chrome-extension://<id>/assets/options.html`.
- Safari packaging (`npm run pack:safari`) requires macOS + Xcode and is not runnable on Linux.
