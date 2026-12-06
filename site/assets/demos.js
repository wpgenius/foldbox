/* Live demos on the Foldbox home page. Photos and videos: assets/photos.js. */
( function () {
	'use strict';

	if ( ! window.Foldbox || ! window.FoldboxDemo ) {
		return;
	}

	const demo = window.FoldboxDemo;
	const item = demo.item;
	const photo = function ( title ) {
		return item( demo.photo( title ) );
	};
	const videos = demo.videos;

	/* 1. Albums with an animated filter. */
	const albums = demo.albums.map( function ( album ) {
		const items = album.photos.map( item );
		if ( album.video ) {
			items.push( album.video );
		}
		return { title: album.title, cat: album.cat, cover: album.photos[ 0 ].large, items: items };
	} );

	const grid = document.getElementById( 'album-grid' );
	if ( grid ) {
		albums.forEach( function ( album ) {
			const btn = document.createElement( 'button' );
			btn.type = 'button';
			btn.className = 'album';
			btn.setAttribute( 'data-cat', album.cat );
			btn.innerHTML =
				'<span class="cover"><img loading="lazy" width="600" height="400" alt=""><span class="count"></span></span>' +
				'<span class="title"></span><span class="meta"></span>';
			btn.querySelector( 'img' ).src = album.cover;
			btn.querySelector( '.count' ).textContent = album.items.length + ( album.items.length === 1 ? ' item' : ' items' );
			btn.querySelector( '.title' ).textContent = album.title;
			btn.querySelector( '.meta' ).textContent = album.cat.charAt( 0 ).toUpperCase() + album.cat.slice( 1 );
			btn.setAttribute( 'aria-label', 'Open album: ' + album.title );
			btn.addEventListener( 'click', function () {
				window.Foldbox.open( album.items, {
					htmlCaptions: true, // The demo captions are our own HTML.
					origin: btn.querySelector( 'img' ),
					theme: window.FoldboxSite.lightboxTheme(),
					download: true,
				} );
			} );
			grid.appendChild( btn );
		} );

		const filterGrid = window.Foldbox.grid( grid, { itemSelector: ':scope > .album' } );
		const chips = document.querySelectorAll( '#album-filters button' );
		chips.forEach( function ( chip ) {
			chip.addEventListener( 'click', function () {
				chips.forEach( function ( c ) {
					c.setAttribute( 'aria-pressed', c === chip ? 'true' : 'false' );
				} );
				const cat = chip.getAttribute( 'data-filter' );
				filterGrid.filter( cat === '*' ? '*' : '[data-cat="' + cat + '"]' );
			} );
		} );
	}

	/* 2. Every media type in one gallery. */
	const media = [ photo( 'Collared aracari' ), videos.mp4, videos.spring, videos.bunny, photo( 'Bengal tiger resting' ) ];
	const mediaRow = document.getElementById( 'media-row' );
	if ( mediaRow ) {
		const labels = [ 'Image', 'MP4', 'YouTube', 'Vimeo', 'Image' ];
		const thumbs = [
			demo.photo( 'Collared aracari' ).medium,
			videos.mp4.thumb,
			'https://i.ytimg.com/vi/WhWc3b3KhnY/mqdefault.jpg',
			videos.bunny.thumb,
			demo.photo( 'Bengal tiger resting' ).medium,
		];
		media.forEach( function ( item, i ) {
			const btn = document.createElement( 'button' );
			btn.type = 'button';
			btn.setAttribute( 'aria-label', 'Open ' + labels[ i ] + ' in the gallery' );
			btn.innerHTML = '<img loading="lazy" width="300" height="300" alt=""><span class="badge"></span>';
			btn.querySelector( 'img' ).src = thumbs[ i ];
			btn.querySelector( '.badge' ).textContent = labels[ i ];
			btn.addEventListener( 'click', function () {
				window.Foldbox.open( media, { htmlCaptions: true, index: i, origin: btn.querySelector( 'img' ), theme: window.FoldboxSite.lightboxTheme() } );
			} );
			mediaRow.appendChild( btn );
		} );
	}

	/* 3. Plain links with bind(). */
	if ( document.getElementById( 'bind-demo' ) ) {
		// bind() reads its options once, so bind again when the page theme changes.
		const bindDemo = function () {
			return window.Foldbox.bind( '#bind-demo', { animation: 'fade', theme: window.FoldboxSite.lightboxTheme() } );
		};
		let unbind = bindDemo();
		const rebind = function () {
			unbind();
			unbind = bindDemo();
		};
		document.addEventListener( 'foldbox-site-theme', rebind );
		window.matchMedia( '(prefers-color-scheme: dark)' ).addEventListener( 'change', rebind );
	}

	/* 4. Playground. */
	const form = document.getElementById( 'playground' );
	if ( form ) {
		const out = document.getElementById( 'playground-code' );
		const defaults = window.Foldbox.defaults;
		const sample = [ photo( 'Lake Garda' ), photo( 'Alps over the lake' ), videos.sintel, photo( 'Guatapé lakes' ), videos.mp4, photo( 'Beach at sunset' ) ];

		const read = function () {
			const opts = {};
			form.querySelectorAll( 'input[type="checkbox"]' ).forEach( function ( input ) {
				opts[ input.name ] = input.checked;
			} );
			form.querySelectorAll( 'select' ).forEach( function ( select ) {
				opts[ select.name ] = /^\d+$/.test( select.value ) ? Number( select.value ) : select.value;
			} );
			return opts;
		};

		const render = function () {
			const opts = read();
			const changed = Object.keys( opts ).filter( function ( key ) {
				return opts[ key ] !== defaults[ key ];
			} );
			let text = 'Foldbox.open( items';
			if ( changed.length ) {
				text +=
					', {\n' +
					changed
						.map( function ( key ) {
							const v = opts[ key ];
							return '\t' + key + ': ' + ( typeof v === 'string' ? "'" + v + "'" : String( v ) ) + ',';
						} )
						.join( '\n' ) +
					'\n}';
			}
			text += ' );';
			out.querySelector( 'code' ).textContent = text;
			window.FoldboxSite.enhanceCode( out );
		};

		form.addEventListener( 'change', render );
		form.addEventListener( 'submit', function ( e ) {
			e.preventDefault();
			const opts = read();
			opts.origin = document.getElementById( 'playground-open' );
			opts.htmlCaptions = true; // The sample captions are our own HTML.
			window.Foldbox.open( sample, opts );
		} );
		render();
	}
} )();
