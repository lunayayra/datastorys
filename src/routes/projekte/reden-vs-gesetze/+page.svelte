<script>
	import BeispielDiagramm from '#lib/components/BeispielDiagramm.svelte';
	import { formatDatum, projekte } from '#lib/projects.js';
	import { reveal } from '#lib/reveal.js';

	const projekt = projekte.find((p) => p.slug === 'reden-vs-gesetze');

	// ERFUNDENE Beispieldaten – nur um zu zeigen, dass D3 funktioniert.
	// Später: echte Daten als JSON/CSV in static/daten/ ablegen und hier laden.
	const beispiel = [
		{ label: 'A', wert: 12 },
		{ label: 'B', wert: 27 },
		{ label: 'C', wert: 18 },
		{ label: 'D', wert: 33 },
		{ label: 'E', wert: 9 }
	];
</script>

<svelte:head>
	<title>{projekt?.titel} – Datenstorys</title>
	<meta name="description" content={projekt?.beschreibung} />
</svelte:head>

<article class="seite">
	<header class="wide">
		<p class="label">projekt 01 · {projekt && formatDatum(projekt.datum).toLowerCase()}</p>
		<h1>{projekt?.titel}</h1>
		<p class="lead">{projekt?.beschreibung}</p>
	</header>

	<div class="prose">
		<p class="hinweis">
			platzhalter – hier entsteht mein erstes projekt. das diagramm zeigt erfundene beispieldaten.
		</p>

		<p>
			Fließtext steht in der schmalen <code>.prose</code>-Spalte, damit er gut lesbar bleibt.
			Grafiken dürfen breiter werden (<code>.wide</code>).
		</p>
	</div>

	<div class="wide" use:reveal>
		<BeispielDiagramm daten={beispiel} titel="Beispieldiagramm mit erfundenen Werten" />
	</div>
</article>

<style>
	.seite {
		padding-block: 4rem 6rem;
	}
	.lead {
		font-size: clamp(1.2rem, 1rem + 1vw, 1.6rem);
		line-height: 1.35;
		color: var(--muted);
		max-width: 40rem;
		margin-bottom: 4rem;
	}
</style>
