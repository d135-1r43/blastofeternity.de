<script lang="ts">
	import Lightbox from '$lib/components/Lightbox.svelte';
	import PageHead from '$lib/components/PageHead.svelte';
	import PhotoCredit from '$lib/components/PhotoCredit.svelte';
	import SectionHead from '$lib/components/SectionHead.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { directusAsset, directusSrcset } from '$lib/directus';

	let { data } = $props();
	const { gallery, years } = $derived(data);

	const slides = $derived(
		gallery.bands.flatMap(({ name, photos }) => photos.map((photo) => ({ ...photo, band: name })))
	);
	const cover = $derived(slides[0]);

	let lightbox: Lightbox;

	function open(event: MouseEvent, id: string) {
		// Leave "open in a new tab" and friends to the browser.
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
			return;
		event.preventDefault();
		lightbox.show(slides.findIndex((slide) => slide.id === id));
	}
</script>

<Seo
	site={data.site}
	title="Galerie {gallery.year}"
	description="Bilder vom {gallery.title}: {gallery.bands.map(({ name }) => name).join(', ')}."
	image="{cover.url}?width=1200&height=630&fit=cover&quality=80&format=jpg"
/>

<PageHead eyebrow="Galerie" title={gallery.title}>
	{#snippet meta()}
		{#if gallery.date_label}<p class="dim">{gallery.date_label}</p>{/if}
		<PhotoCredit photographer={gallery.photographer} />
		{#if years.length > 1}
			<nav class="years" aria-label="Weitere Jahre">
				{#each years as year (year)}
					<a
						class="link numeral"
						href="/galerie/{year}"
						aria-current={year === gallery.year ? 'page' : undefined}
					>
						{year}
					</a>
				{/each}
			</nav>
		{/if}
	{/snippet}
</PageHead>

{#each gallery.bands as band (band.name)}
	<section class="section--tight">
		<div class="page">
			<SectionHead title={band.name} />
			<ul class="photos">
				{#each band.photos as photo (photo.id)}
					<li style:--ratio={photo.width / photo.height}>
						<!-- A plain link to the picture, so it opens without JavaScript too. -->
						<a
							href={directusAsset(photo.url, photo.width)}
							data-sveltekit-reload
							onclick={(event) => open(event, photo.id)}
						>
							<img
								src={directusAsset(photo.url, 800)}
								srcset={directusSrcset(photo, [500, 800, 1400])}
								sizes="(max-width: 40rem) 90vw, 30rem"
								width={photo.width}
								height={photo.height}
								alt={photo.alt}
								loading="lazy"
								decoding="async"
							/>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/each}

<Lightbox bind:this={lightbox} {slides} />

<style>
	.years {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		margin-top: 1.25rem;
	}

	.years [aria-current] {
		color: var(--steel);
	}

	/* Rows of equal height: every picture grows in proportion to its aspect
	   ratio, so nothing is cropped. The trailing item soaks up what is left of
	   the last row, which would otherwise be blown up to full width. */
	.photos {
		--row: clamp(11rem, 19vw, 15rem);
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.photos::after {
		content: '';
		flex: 1000 0 0;
	}

	li {
		flex: var(--ratio) 1 calc(var(--ratio) * var(--row));
		min-width: 0;
	}

	a {
		display: block;
	}

	li a {
		background: var(--ink-sunk);
	}

	img {
		width: 100%;
		height: auto;
		transition: filter 0.4s var(--ease);
	}

	li a:hover img {
		filter: brightness(1.12);
	}

	@media (max-width: 40rem) {
		li {
			flex: 1 1 100%;
		}
	}
</style>
