<script lang="ts">
	/** All gallery pictures come from the club's own concert photography. */
	type Props = { photographer?: string | null };
	let { photographer = null }: Props = $props();
</script>

<p class="dim">
	Fotos: {photographer ? `${photographer} · ` : ''}<a
		class="link"
		href="https://lux-in-tenebris.de/"
		rel="noopener"
		target="_blank"
	>
		Lux In Tenebris
	</a>, Konzertfotografie im CVJM Jugendkultur und Musik e.V.
</p>
