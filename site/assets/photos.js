/* Demo photos and videos, shared by the home page demos and demo/index.html.
 *
 * Photos: WordPress Photo Directory (https://wordpress.org/photos/), CC0, loaded
 * from its CDN (pd.w.org). Each photo has a 150×150 crop for thumbnails, a
 * medium size (fits 300×300) and a large one (768 wide), and the lightbox shows
 * the ~1024 px size. Videos: Blender open movies (CC BY, Blender Foundation /
 * Blender Studio) and a CC0 hummingbird clip. Credits are in the README.
 */
( function () {
	'use strict';

	const CDN = 'https://pd.w.org/';

	// [ title, photographer, path stem, extension, full size, large size, medium size ]
	const photo = function ( p ) {
		const base = CDN + p[ 2 ] + '-';
		return {
			title: p[ 0 ],
			author: p[ 1 ],
			full: base + p[ 4 ] + '.' + p[ 3 ],
			large: base + p[ 5 ] + '.' + p[ 3 ],
			medium: base + p[ 6 ] + '.' + p[ 3 ],
			thumb: base + '150x150.' + p[ 3 ],
		};
	};
	const videos = {
		mp4: {
			sources: [ { src: 'https://raw.githubusercontent.com/wpgenius/coverfold/main/demo/hummingbird-rain.mp4', type: 'video/mp4' } ],
			poster: 'https://raw.githubusercontent.com/wpgenius/coverfold/main/demo/hummingbird-rain.jpg',
			thumb: 'https://raw.githubusercontent.com/wpgenius/coverfold/main/demo/hummingbird-rain.jpg',
			alt: "Anna's hummingbird in the rain",
			caption: "<strong>Anna's hummingbird in the rain</strong> · MP4, native player",
		},
		bunny: {
			src: 'https://vimeo.com/1084537',
			thumb: 'https://i.vimeocdn.com/video/20963649-f02817456fc48e7c317ef4c07ba259cd4b40a3649bd8eb50a4418b59ec3f5af5-d_640',
			alt: 'Big Buck Bunny',
			caption: '<strong>Big Buck Bunny</strong> · Blender Studio · Vimeo, loads when you press play',
		},
		spring: {
			src: 'https://www.youtube.com/watch?v=WhWc3b3KhnY',
			alt: 'Spring',
			caption: '<strong>Spring</strong> · Blender Studio · YouTube, loads when you press play',
		},
		sintel: {
			src: 'https://www.youtube.com/watch?v=eRsGyueVLvQ',
			alt: 'Sintel',
			caption: '<strong>Sintel</strong> · Blender Foundation · YouTube, loads when you press play',
		},
		coffee: {
			src: 'https://www.youtube.com/watch?v=PVGeM40dABA',
			alt: 'Coffee Run',
			caption: '<strong>Coffee Run</strong> · Blender Studio · YouTube, loads when you press play',
		},
	};

	const albums = [
		{ title: 'Birds', cat: 'wildlife', video: 'mp4', photos: [
			[ 'Collared aracari', 'Antonio López Chacón', '2026/11/3186b0af30d6dd0c2.78196582', 'jpg', '1024x682', '768x512', '300x200' ],
			[ 'Flame-rumped tanager', 'Antonio López Chacón', '2026/11/6556b089161545f81.43747342', 'jpg', '1024x682', '768x512', '300x200' ],
			[ 'Daurian redstart', 'Brandon Zhang', '2026/11/5676b0509a92801a0.01307673', 'jpg', '1024x683', '768x512', '300x200' ],
			[ 'Blue-gray tanager', 'Antonio López Chacón', '2026/11/5636b0af5e9030365.95931489', 'jpg', '1024x682', '768x512', '300x200' ],
		] },
		{ title: 'Big animals', cat: 'wildlife', video: 'bunny', photos: [
			[ 'Bengal tiger resting', 'Mutebi Ivan Junior', '2026/06/4446a210e040d9f38.11828914', 'jpg', '1024x575', '768x432', '300x169' ],
			[ 'Tiger on the move', 'RawKreative', '2024/11/519673339c48a5b65.12018993', 'jpg', '1024x683', '768x512', '300x200' ],
			[ 'African elephant', 'Mutebi Ivan Junior', '2026/03/14969c52a70e65255.90766996', 'jpg', '1024x575', '768x432', '300x169' ],
			[ 'One-horned rhinoceros', 'Sujata Paul', '2026/11/3066b013c70b48239.10566021', 'jpg', '1024x683', '768x512', '300x200' ],
		] },
		{ title: 'Waterfalls & forests', cat: 'nature', video: 'spring', photos: [
			[ 'Waterfall panorama', 'jose3001', '2026/11/7026ae7fc09f2c982.65117447', 'jpeg', '1024x768', '768x576', '300x225' ],
			[ 'Bajos del Toro falls', 'dangrijal', '2026/11/7366aefb9207240e7.88669856', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Jungle waterfall', 'jbarquero90228', '2026/11/8716afd0247d808f6.16998440', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Forest path', 'Jessica Brenes', '2026/11/4966b0511b24c8d06.37482136', 'jpg', '1024x768', '768x576', '300x225' ],
		] },
		{ title: 'Flowers', cat: 'nature', video: null, photos: [
			[ 'Amaryllis', 'Jessica Brenes', '2026/11/8986b032e85d9e826.63826561', 'jpg', '1024x461', '768x345', '300x135' ],
			[ 'Red roses', 'Mohithcharan V', '2026/11/8786b012cc1e52612.70578509', 'jpeg', '1024x768', '768x576', '300x225' ],
			[ 'Passion flower', 'Tawhid Sadman', '2026/11/1346b0032eca273b8.21705644', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Ixora', 'Tawhid Sadman', '2026/11/1986b02efc56ace46.67454118', 'jpg', '1024x768', '768x576', '300x225' ],
		] },
		{ title: 'Mountains & lakes', cat: 'travel', video: 'sintel', photos: [
			[ 'Alps over the lake', 'jdaraya', '2026/11/6876affe43f1ef155.02640324', 'jpg', '1024x461', '768x346', '300x135' ],
			[ 'Lake Garda', 'xbullscm', '2026/11/3966af4b78e7ec6d1.39351608', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Guatapé lakes', 'vvega27', '2026/11/8236b025c3eabe644.23495045', 'jpeg', '1024x768', '768x576', '300x225' ],
			[ 'Green ridges', 'Francisco Mora', '2026/11/1186b04da90d3ecf2.34924740', 'jpeg', '1024x768', '768x576', '300x225' ],
		] },
		{ title: 'Beaches & sunsets', cat: 'travel', video: null, photos: [
			[ 'Beach at sunset', 'jbarquero90228', '2026/11/2766af51e70a74578.26768602', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Fiery sky', 'mhernandez10314', '2026/11/8966af89f7429f3f6.72510188', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Island cove', 'Keily Nuñez Chaves', '2026/11/3236afbb5b21a1517.86731526', 'jpeg', '1024x768', '768x576', '300x225' ],
			[ 'Evening glow', 'jbarquero90228', '2026/11/7926afe5f4a725f84.05920433', 'jpg', '1024x767', '768x575', '300x225' ],
		] },
		{ title: 'Ceremony', cat: 'wedding', video: null, photos: [
			[ "Groom's turban", 'Makarand Mane', '2024/02/10165c1f41d0eecd8.57651225', 'jpg', '1024x822', '768x617', '300x241' ],
			[ 'Mandap', 'Makarand Mane', '2024/02/21265cdae975b27d5.09884334', 'jpg', '1024x616', '768x462', '300x181' ],
			[ 'Joined hands', 'Anis', '2024/02/31665bf0c7deea3b1.73996044', 'jpg', '1024x683', '768x512', '300x200' ],
			[ "Bride's hands", 'Anis', '2024/02/20865bf0b4ff03543.00309362', 'jpg', '1024x683', '768x512', '300x200' ],
		] },
		{ title: 'Celebrations', cat: 'wedding', video: null, photos: [
			[ 'Ring exchange', 'Anis', '2024/02/45865bf0909330290.03157696', 'jpg', '1024x683', '768x512', '300x200' ],
			[ 'Wedding attire', 'Sharankrishna VP', '2023/11/4654c336373d194.67522351', 'jpg', '1024x683', '768x512', '300x200' ],
			[ 'Mehendi', 'Bibek KC', '2026/05/416a11c7f05b4113.76348265', 'jpg', '1024x819', '768x614', '300x240' ],
			[ 'Banquet table', 'Javier Salinas', '2023/07/6064a19bf19214a2.44480961', 'jpg', '1024x683', '768x512', '300x200' ],
		] },
		{ title: 'Indian flavours', cat: 'food', video: null, photos: [
			[ 'Mutton thali', 'Snehal Kashid', '2026/06/9096a221a51a01cb0.27903386', 'jpg', '1024x1024', '768x768', '300x300' ],
			[ 'Kerala platter', 'Tilak Bahadur Karki', '2026/06/7966a2a486794c019.60720715', 'jpg', '938x1024', '768x839', '275x300' ],
			[ 'Spiced prawns', 'Vishnu Chandra', '2026/05/23769f70cbb981e94.95163034', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Fried fish', 'Bigul Malayi', '2025/03/60967ea6a91c63677.08372510', 'jpg', '1152x1536', '768x1024', '225x300' ],
		] },
		{ title: 'Bistro plates', cat: 'food', video: 'coffee', photos: [
			[ 'Seafood paella', 'David Plaza', '2024/12/511674de778af36b0.43630750', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Grilled tilapia', 'Joan Namunina', '2026/07/3096a5bde86c9be25.93330742', 'jpg', '1024x768', '768x576', '300x225' ],
			[ 'Burger and fries', 'Swetha B Chandran', '2026/11/7666aec7b0f6d0a68.69965264', 'jpeg', '1024x768', '768x576', '300x225' ],
			[ 'Avocado salad', 'Alina Kakshapati', '2025/08/65968a213bbe8b527.90787245', 'jpg', '1152x1536', '768x1024', '225x300' ],
		] },
	];

	window.FoldboxDemo = {
		videos: videos,
		albums: albums.map( function ( album ) {
			return { title: album.title, cat: album.cat, video: album.video ? videos[ album.video ] : null, photos: album.photos.map( photo ) };
		} ),
		// A photo by title, from any album.
		photo: function ( title ) {
			for ( const album of window.FoldboxDemo.albums ) {
				for ( const p of album.photos ) {
					if ( p.title === title ) {
						return p;
					}
				}
			}
			throw new Error( 'No demo photo named ' + title );
		},
		// A photo as a Foldbox item, with the photographer in the caption.
		item: function ( p ) {
			return { src: p.full, thumb: p.thumb, alt: p.title, caption: '<strong>' + p.title + '</strong> · ' + p.author };
		},
	};
} )();
