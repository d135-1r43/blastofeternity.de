<script lang="ts">
	import PhotoCredit from '$lib/components/PhotoCredit.svelte';
	import PageHead from '$lib/components/PageHead.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { directusAsset, directusSrcset } from '$lib/directus';
	import { reveal } from '$lib/reveal';

	let { data } = $props();
	const { galleries, photos } = $derived(data);
</script>

<Seo
	site={data.site}
	title="Galerie"
	description="Bilder vom Blast of Eternity Festival in Heilbronn — jedes Jahr eine eigene Galerie."
/>

<PageHead eyebrow="Rückblick" title="Galerie" photo={photos[0]}>
	<p>Bilder vom Festival, Jahr für Jahr.</p>
	<PhotoCredit />
</PageHead>

<section class="section">
	<ul class="page years">
		{#each galleries as gallery (gallery.year)}
			<li use:reveal>
				<a href="/galerie/{gallery.year}">
					<img
						src={directusAsset(gallery.cover.url, 800)}
						srcset={directusSrcset(gallery.cover, [500, 800, 1400])}
						sizes="(max-width: 48rem) 90vw, 36rem"
						width={gallery.cover.width}
						height={gallery.cover.height}
						alt=""
						loading="lazy"
					/>
					<h2 class="numeral">{gallery.year}</h2>
					<p class="dim">
						{[gallery.date_label, `${gallery.count} ${gallery.count === 1 ? 'Bild' : 'Bilder'}`]
							.filter(Boolean)
							.join(' · ')}
					</p>
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	.years {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr));
		gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 2.5rem);
		margin-block: 0;
		list-style: none;
	}

	a {
		display: block;
		text-decoration: none;
	}

	img {
		width: 100%;
		height: auto;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		background: var(--ink-sunk);
		filter: brightness(0.85);
		transition: filter 0.4s var(--ease);
	}

	a:hover img,
	a:focus-visible img {
		filter: none;
	}

	h2 {
		margin-top: 1.25rem;
		font-size: var(--step-3);
	}

	p {
		margin-top: 0.4rem;
	}
</style>
