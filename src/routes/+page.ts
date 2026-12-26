import {
	getFestival,
	getFestivalAnnouncements,
	getPages,
	getPhotosById,
	getPodcast,
	getUpcomingConcerts
} from '$lib/content';
import { directusAsset, directusSrcset } from '$lib/directus';
import type { HeroSlide } from '$lib/types';

export async function load() {
	const [festival, announcements, concerts, podcast, pages, photos] = await Promise.all([
		getFestival(),
		getFestivalAnnouncements(),
		getUpcomingConcerts(),
		getPodcast(),
		getPages(),
		Promise.all([
			getPhotosById('crowd', 'guitar', 'headbang', 'stage'),
			getPhotosById('hands', 'stagedive')
		])
	]);

	const [festivalPhotos, plates] = photos;

	// While a festival is on sale the hero cycles through the festival photos;
	// between editions it shows one picture from the last one and says thank you.
	const { image } = pages.home.thanks;
	const heroPhotos: HeroSlide[] = festival
		? festivalPhotos.map((p) => ({
				id: p.id,
				src: `${p.src}-${p.widths[p.widths.length - 1]}.jpg`,
				srcset: p.widths.map((w) => `${p.src}-${w}.jpg ${w}w`).join(', '),
				width: p.width,
				height: p.height
			}))
		: [
				{
					id: 'thanks',
					src: directusAsset(image.url, 1800),
					srcset: directusSrcset(image, [800, 1400, 1800]),
					width: image.width,
					height: image.height,
					position: image.position
				}
			];

	return {
		festival,
		announcement: announcements[0] ?? null,
		concert: concerts[0] ?? null,
		podcast,
		pages,
		heroPhotos,
		plates
	};
}
