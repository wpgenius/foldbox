# Foldbox

Dependency-free lightbox and filterable grid (`src/foldbox.js`, `src/foldbox.css`), published to npm as `foldbox` and to GitHub Pages. Setup, commands and folder layout are in [CONTRIBUTING.md](CONTRIBUTING.md); this file covers what isn't obvious from it.

## Changes and releases

- Never commit `dist/` or `CHANGELOG.md`: CI fails the PR. After `npm run build` for testing, restore with `git checkout -- dist`.
- A merge that touches `src/**` or `types/**` releases automatically: `.github/scripts/release.sh` bumps `package.json`, the `VERSION` constant and the banner, rebuilds `dist/`, tags, publishes the GitHub release and then npm (trusted publishing, provenance). Never bump versions or tag by hand.
- Patch by default. Label the PR `release: minor` for new public API and `release: major` for breaking changes.
- Site, docs, demo, CI and README-only changes make no release; changes to `site/**` redeploy Pages.
- The `npm-publish.yml` workflow republishes an existing tag to npm if the release step failed.
- Pages sometimes can't find its own artifact right after upload; `pages.yml` waits and retries once. If a run still fails, start a fresh run (`workflow_dispatch`); re-running the failed job finds two artifacts and fails again.
- `gh` GraphQL calls (`gh pr checks`, some `gh pr` commands) time out now and then; `gh api` (REST) works. Check state before retrying anything that creates items.

## Public API

Adding to the public API means changing all of these together:

- `src/foldbox.js` (the returned object)
- `src/foldbox.esm.js` (named ES module exports)
- `types/foldbox.d.ts`
- `test/types.ts` and `test/types-esm.mts`
- the README and `site/docs.html`

Other rules:

- Captions are plain text by default since 2.0 (`htmlCaptions: false`). `bind()` keeps markup captions as text even when `Foldbox.defaults.htmlCaptions` is on. Never make HTML the default again.
- Public methods do nothing on a closed or unopened lightbox (`isOpen` guard). Wrong arguments throw a `TypeError` with a clear message, and out-of-range numeric options fall back to `DEFAULTS`. New public functions follow the same rules.
- Size budget (`test/size.mjs`): the ES module build is about 9.6 KB of its 9.75 KB gzip limit. Raise a limit only on purpose, in the PR that needs it.

## Tests

- Every bug fix gets a test that fails on the old code. Check it by running the test against `git show main:src/foldbox.js` before committing.
- `npm test` runs types, the Node unit tests (`test/unit/`, item and option handling with no DOM) and Playwright in Chromium, Firefox and WebKit. All three browsers must pass.
- Browser-test traps:
  - WebKit doesn't focus links on click, so focus tests open the gallery from the keyboard (`focus()` then Enter).
  - The mouse's `pointerId` differs between browsers, so read it from a real event before sending synthetic pointer events.
  - A closed gallery stays in the DOM while it fades out (`.is-closing`), so scope locators to `.foldbox:not(.is-closing)`.
  - Video tests stub YouTube and Vimeo with `page.route`; tests never load a real player.

## Site and demos

- Demo photos and videos live in `site/assets/photos.js`, shared by `site/assets/demos.js` and `demo/index.html`.
- Photos are CC0 from the WordPress Photo Directory, loaded from `pd.w.org`. When you add a photographer, credit them in the README's "Photo and video credits" section. Don't go back to stock or placeholder services.
- The demos use HTML captions, so their `Foldbox.open()` calls pass `htmlCaptions: true`.
- To preview, serve `_site/` (after `npm run build && npm run site`) or the repo root (`demo/index.html`) over HTTP, not `file://`.
- The Claude desktop app's built-in browser can't play some protected Vimeo videos that work in Chrome. Check video playback problems in a second browser before you blame Foldbox.
- `demo/pr29-test.js` is an old copy of the library left from an earlier PR test, not used by anything.

## Downstream

wpgenius/coverfold (the Coverfold WordPress plugin) installs Foldbox from npm and copies it into the plugin with its `vendor:foldbox` script. After a release Coverfold needs, its package range must allow the new version (a major needs a manual bump) and the copy must be refreshed. Breaking changes need a matching change there.
