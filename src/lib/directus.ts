/** Nothing on the site needs more pixels, and originals can be far larger. */
const MAX_WIDTH = 2048;

/** A Directus asset scaled to `width`, never past its own size. */
export const directusAsset = (url: string, width: number) =>
	`${url}?width=${Math.min(width, MAX_WIDTH)}&quality=75&fit=inside&format=auto&withoutEnlargement=true`;

/**
 * A `srcset` for a Directus asset. Never asks for more than the original: past
 * it, Directus answers with a broken AVIF instead of the full-size image.
 */
export const directusSrcset = (image: { url: string; width: number }, widths: number[]) => {
	const largest = Math.min(image.width, MAX_WIDTH);
	return [...widths.filter((w) => w < largest), largest]
		.map((w) => `${directusAsset(image.url, w)} ${w}w`)
		.join(', ');
};
