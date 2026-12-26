import { error } from '@sveltejs/kit';
import { getGalleries } from '$lib/content';
import type { EntryGenerator } from './$types';

/** One page per gallery in Directus, whether or not anything links to it. */
export const entries: EntryGenerator = async () =>
	(await getGalleries()).map(({ year }) => ({ year: String(year) }));

export async function load({ params }) {
	const galleries = await getGalleries();
	const gallery = galleries.find(({ year }) => String(year) === params.year);
	if (!gallery) error(404, 'Galerie nicht gefunden');

	return { gallery, years: galleries.map(({ year }) => year) };
}
