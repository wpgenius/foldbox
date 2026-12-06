# Foldbox

[![npm](https://img.shields.io/npm/v/foldbox)](https://www.npmjs.com/package/foldbox)
[![npm downloads](https://img.shields.io/npm/dm/foldbox)](https://www.npmjs.com/package/foldbox)
[![jsDelivr hits](https://img.shields.io/jsdelivr/gh/hm/wpgenius/foldbox)](https://www.jsdelivr.com/package/gh/wpgenius/foldbox)
[![Minified and gzipped size](https://img.shields.io/bundlejs/size/foldbox)](https://bundlejs.com/?q=foldbox)
[![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](package.json)
[![TypeScript types included](https://img.shields.io/npm/types/foldbox)](types/foldbox.d.ts)
[![Latest release](https://img.shields.io/github/v/release/wpgenius/foldbox)](https://github.com/wpgenius/foldbox/releases/latest)
[![CI](https://github.com/wpgenius/foldbox/actions/workflows/ci.yml/badge.svg)](https://github.com/wpgenius/foldbox/actions/workflows/ci.yml)
[![MIT licence](https://img.shields.io/github/license/wpgenius/foldbox)](LICENSE)

A small, dependency-free **lightbox** and **filterable grid** for photos and videos. The gallery unfolds from the thumbnail you click; the grid animates between category filters.

**[Live demos](https://wpgenius.github.io/foldbox/)** · **[Documentation](https://wpgenius.github.io/foldbox/docs.html)** · **[Releases](https://github.com/wpgenius/foldbox/releases)**

## Features

- **Images and video in one gallery:** JPG, PNG and WebP (with `srcset`), MP4 and WebM, YouTube and Vimeo.
- **Thumbnail strip**, captions and a counter.
- **Zoom:** double-click, pinch, trackpad pinch or the zoom button; drag to pan.
- **Fullscreen**, **slideshow** with a progress bar, and an optional **download** button.
- **Touch:** swipe between slides, swipe down to close.
- **Themes:** dark, light or automatic, plus CSS custom properties for your own look.
- **Accessible:** dialog semantics, focus trap, keyboard (arrows, Home, End, Esc), respects reduced motion.
- **Privacy friendly:** YouTube and Vimeo players load only when the visitor presses play; YouTube uses `youtube-nocookie.com`.
- **Filterable grid:** cards glide, fade and scale between filters, with any CSS layout.
- **Translatable** and works on right-to-left pages.

No dependencies, about 11 KB minified and gzipped (JS + CSS).

## Install

From npm:

```bash
npm install foldbox
```

```js
import Foldbox from 'foldbox';
import 'foldbox/dist/foldbox.min.css';
```

`import` gets the ES module build (`dist/foldbox.mjs`), which also has named exports (`import { open, bind, grid } from 'foldbox'`), and `require( 'foldbox' )` the UMD build. TypeScript types are included, so editors autocomplete the options and items.

Or from the jsDelivr CDN:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/wpgenius/foldbox@2/dist/foldbox.min.css">
<script src="https://cdn.jsdelivr.net/gh/wpgenius/foldbox@2/dist/foldbox.min.js"></script>
```

`@2` follows the latest 2.x release; pin an exact version (such as `@2.0.0`) in production. Or download `foldbox.min.js` and `foldbox.min.css` from the [latest release](https://github.com/wpgenius/foldbox/releases/latest). Foldbox is a UMD module, so `require( 'foldbox' )` and AMD loaders work too.

## Quick start

### Open a gallery from JavaScript

```js
const items = [
	{ src: 'beach.jpg', thumb: 'beach-thumb.jpg', alt: 'Beach', caption: 'Summer 2026' },
	{ src: 'clip.mp4', poster: 'clip.jpg' },
	{ src: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' },
	{ src: 'https://vimeo.com/1084537', thumb: 'vimeo-thumb.jpg' },
];

button.addEventListener( 'click', () => {
	Foldbox.open( items, { origin: button, theme: 'auto' } );
} );
```

### Turn links into a gallery

```html
<div id="gallery">
	<a href="large-1.jpg" data-caption="First"><img src="small-1.jpg" alt=""></a>
	<a href="large-2.jpg" data-caption="Second"><img src="small-2.jpg" alt=""></a>
	<a href="https://youtu.be/aqz-KE-bpKQ">Video</a>
</div>
<script>
	Foldbox.bind( '#gallery', { download: true } );
</script>
```

### Filter a grid

```js
const grid = Foldbox.grid( '.grid', { itemSelector: ':scope > .card' } );

grid.filter( '.weddings' ); // CSS selector
grid.filter( '*' );         // everything
grid.filter( ( item ) => item.dataset.year === '2026' );
```

Hidden items get the `hidden` attribute, so hide them in your CSS: `.card[hidden] { display: none; }`.

## API at a glance

| | |
|---|---|
| `Foldbox.open( items, options )` | Open a gallery. Returns an object with `next()`, `prev()`, `goTo( i )`, `play()`, `pause()`, `toggleZoom()`, `toggleFullscreen()` and `close()`. |
| `Foldbox.bind( container, options )` | Open the links inside a container in a gallery. Returns an unbind function. |
| `Foldbox.grid( element, options )` | Make a filterable grid with `filter( selector \| fn, instant )`. |
| `Foldbox.close()` | Close the open gallery. |
| `Foldbox.defaults` | Default options for every gallery. |

Commonly used options: `index`, `loop`, `animation` (`'slide'` / `'fade'`), `theme` (`'dark'` / `'light'` / `'auto'`), `thumbnails`, `zoom`, `fullscreen`, `slideshow`, `download`, `captions`, `labels` and the `onOpen` / `onChange` / `onClose` callbacks.

The [documentation](https://wpgenius.github.io/foldbox/docs.html) covers every item field, option, CSS property and translation label.

## Styling

```css
.foldbox {
	--foldbox-bg: rgba(0, 0, 0, 0.9);
	--foldbox-accent: #ffcc00;
	--foldbox-top: 32px; /* leave room for a fixed header */
}
```

See [Themes and styling](https://wpgenius.github.io/foldbox/docs.html#themes) for all properties and how to make your own theme.

## Captions and security

Captions are shown as plain text. To use HTML in captions (headings, links), pass `htmlCaptions: true` to `Foldbox.open()`, and only with content you trust: never put user input into an HTML caption without escaping it. `Foldbox.bind()` keeps captions as text unless its own options say otherwise, because they come from page markup.

### Upgrading from 1.x

The only breaking change in 2.0 is that `Foldbox.open()` no longer inserts captions as HTML by default. If your captions contain HTML, pass `htmlCaptions: true`, or set it once for the whole page with `Foldbox.defaults.htmlCaptions = true`. The CDN link changes from `@1` to `@2`.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide, the [code of conduct](CODE_OF_CONDUCT.md), and [SECURITY.md](SECURITY.md) for reporting vulnerabilities privately.

```bash
npm install
npm run build   # dist/foldbox.min.js, dist/foldbox.mjs and dist/foldbox.min.css
npm run site    # assemble the website into _site/
npm test        # TypeScript types, unit tests and browser tests (run `npx playwright install chromium firefox webkit` once)
npm run size    # check the built files against their size limits
```

Open `demo/index.html` (development demo, uses `src/`) or `_site/index.html` (the website) through a local web server.

- **In a PR, change `src/`, `site/` and docs only.** Don't commit `dist/` or `CHANGELOG.md`, and don't change version numbers; the release workflow does that. CI fails if a PR touches `dist/` or `CHANGELOG.md`.
- **Link your PR to its issue** (`Fixes #12`): the changelog lists one line per issue closed since the previous release.
- **Version:** patch by default. Label the PR `release: minor` or `release: major` for a bigger bump.

### Releases and website

Releases are automatic. When a change to `src/` is merged into `main`, the release workflow bumps the version, rebuilds `dist/`, writes the `CHANGELOG.md` entry, publishes a GitHub release with the minified files and publishes the package to npm. To publish an existing release to npm again, run the **Publish to npm** workflow with its tag. The website in `site/` is published to GitHub Pages when it changes and after every release, so the demos always use the latest version.

## Photo and video credits

The demos on the website and in `demo/` use photos from the [WordPress Photo Directory](https://wordpress.org/photos/), shared under [CC0](https://wordpress.org/photos/license/). Thank you to the photographers:

- [Antonio López Chacón](https://wordpress.org/photos/author/alopcha/): Birds
- [Brandon Zhang](https://wordpress.org/photos/author/heybran/): Birds
- [Mutebi Ivan Junior](https://wordpress.org/photos/author/mutebiivanjunior/): Big animals
- [RawKreative](https://wordpress.org/photos/author/rawkreative/): Big animals
- [Sujata Paul](https://wordpress.org/photos/author/sujatapaul007/): Big animals
- [jose3001](https://wordpress.org/photos/author/jose3001/): Waterfalls & forests
- [dangrijal](https://wordpress.org/photos/author/dangrijal/): Waterfalls & forests
- [jbarquero90228](https://wordpress.org/photos/author/jbarquero90228/): Waterfalls & forests, Beaches & sunsets
- [Jessica Brenes](https://wordpress.org/photos/author/jessicabs4/): Waterfalls & forests, Flowers
- [Mohithcharan V](https://wordpress.org/photos/author/mohithcharan/): Flowers
- [Tawhid Sadman](https://wordpress.org/photos/author/sadmantawhed/): Flowers
- [jdaraya](https://wordpress.org/photos/author/jdaraya/): Mountains & lakes
- [xbullscm](https://wordpress.org/photos/author/xbullscm/): Mountains & lakes
- [vvega27](https://wordpress.org/photos/author/vvega27/): Mountains & lakes
- [Francisco Mora](https://wordpress.org/photos/author/famora/): Mountains & lakes
- [mhernandez10314](https://wordpress.org/photos/author/mhernandez10314/): Beaches & sunsets
- [Keily Nuñez Chaves](https://wordpress.org/photos/author/keilynunezchaves/): Beaches & sunsets
- [Makarand Mane](https://wordpress.org/photos/author/mkrndmane/): Ceremony
- [Anis](https://wordpress.org/photos/author/anish29/): Ceremony, Celebrations
- [Sharankrishna VP](https://wordpress.org/photos/author/sharankrishna/): Celebrations
- [Bibek KC](https://wordpress.org/photos/author/bibekkc/): Celebrations
- [Javier Salinas](https://wordpress.org/photos/author/javisalinas/): Celebrations
- [Snehal Kashid](https://wordpress.org/photos/author/snehal5774/): Indian flavours
- [Tilak Bahadur Karki](https://wordpress.org/photos/author/roshanjung26/): Indian flavours
- [Vishnu Chandra](https://wordpress.org/photos/author/vishnuchandra/): Indian flavours
- [Bigul Malayi](https://wordpress.org/photos/author/mbigul/): Indian flavours
- [David Plaza](https://wordpress.org/photos/author/dsl2020/): Bistro plates
- [Joan Namunina](https://wordpress.org/photos/author/jojo256/): Bistro plates
- [Swetha B Chandran](https://wordpress.org/photos/author/swethabc9/): Bistro plates
- [Alina Kakshapati](https://wordpress.org/photos/author/aleenak19/): Bistro plates

Videos in the demos:

- Blender open movies by the [Blender Foundation / Blender Studio](https://studio.blender.org/), Creative Commons Attribution, embedded from their official channels: *Big Buck Bunny* (Vimeo), *Spring*, *Sintel* and *Coffee Run* (YouTube).
- [Anna's hummingbird (Calypte anna) in the rain](https://commons.wikimedia.org/wiki/File:Anna%27s_hummingbird_(Calypte_anna)_in_the_rain.webm) by Love Star Production, CC0, via Wikimedia Commons (the MP4 example, a trimmed copy hosted in the Coverfold repository).

## Licence

[MIT](LICENSE) © WPGenius
