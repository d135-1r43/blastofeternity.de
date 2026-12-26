import { getGalleries, getPhotosById } from '$lib/content';

export async function load() {
	const [galleries, photos] = await Promise.all([getGalleries(), getPhotosById('crowd')]);

	return {
		photos,
		galleries: galleries.map(({ year, title, date_label, bands }) => ({
			year,
			title,
			date_label,
			cover: bands[0].photos[0],
			count: bands.reduce((sum, band) => sum + band.photos.length, 0)
		}))
	};
}
