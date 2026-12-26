<script lang="ts">
	import { directusAsset, directusSrcset } from '$lib/directus';
	import type { GalleryPhoto } from '$lib/types';

	/** Full-screen view of a gallery. Escape and focus come with `<dialog>`. */
	type Props = { slides: (GalleryPhoto & { band: string })[] };
	let { slides }: Props = $props();

	let dialog: HTMLDialogElement;
	let index = $state<number | null>(null);
	const slide = $derived(index === null ? null : slides[index]);

	export function show(at: number) {
		index = at;
		dialog.showModal();
	}

	const step = (by: number) => {
		if (index !== null) index = (index + by + slides.length) % slides.length;
	};

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowLeft') step(-1);
		else if (event.key === 'ArrowRight') step(1);
	}
</script>

<dialog bind:this={dialog} aria-label="Bildansicht" {onkeydown} onclose={() => (index = null)}>
	{#if slide && index !== null}
		{#key slide.id}
			<img
				src={directusAsset(slide.url, slide.width)}
				srcset={directusSrcset(slide, [800, 1400])}
				sizes="100vw"
				width={slide.width}
				height={slide.height}
				alt={slide.alt}
			/>
		{/key}
		<div class="bar">
			<p aria-live="polite">
				{slide.band} <span class="dim numeral">{index + 1} / {slides.length}</span>
			</p>
			<div class="buttons">
				<button type="button" aria-label="Vorheriges Bild" onclick={() => step(-1)}>←</button>
				<button type="button" aria-label="Nächstes Bild" onclick={() => step(1)}>→</button>
				<button type="button" onclick={() => dialog.close()}>Schließen</button>
			</div>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		width: 100vw;
		height: 100dvh;
		max-width: none;
		max-height: none;
		padding: 0;
		border: 0;
		background: var(--ink-sunk);
		color: var(--silver);
	}

	dialog[open] {
		display: grid;
		grid-template-rows: minmax(0, 1fr) auto;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 2rem;
		padding: 0.75rem var(--gutter);
	}

	p {
		margin: 0;
	}

	.dim {
		margin-left: 0.75rem;
	}

	.buttons {
		display: flex;
		gap: 0.5rem;
	}

	button {
		min-width: 2.75rem;
		min-height: 2.75rem;
		padding: 0 0.9rem;
		border: 1px solid var(--hairline-strong);
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}

	button:hover {
		border-color: var(--silver);
	}
</style>
