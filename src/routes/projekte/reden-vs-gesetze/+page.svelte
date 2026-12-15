<script>
	import BeispielDiagramm from '#lib/components/BeispielDiagramm.svelte';
	import { formatDatum, projekte } from '#lib/projects.js';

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

<article>
	<header class="prose">
		<p class="kicker">Projekt · {projekt && formatDatum(projekt.datum)}</p>
		<h1>{projekt?.titel}</h1>
		<p class="lead">{projekt?.beschreibung}</p>
	</header>

	<div class="prose">
		<p class="hinweis">
			Platzhalter – hier entsteht mein erstes Projekt. Das Diagramm unten zeigt erfundene
			Beispieldaten.
		</p>

		<p>
			Fließtext steht in der schmalen <code>.prose</code>-Spalte, damit er gut lesbar bleibt.
			Grafiken dürfen breiter werden (<code>.wide</code>).
		</p>
	</div>

	<div class="wide">
		<BeispielDiagramm daten={beispiel} titel="Beispieldiagramm mit erfundenen Werten" />
	</div>
</article>

<style>
	.lead {
		font-size: 1.2em;
		color: var(--muted);
	}
	code {
		font-size: 0.9em;
		background: var(--accent-soft);
		padding: 0.1em 0.35em;
		border-radius: 4px;
	}
</style>
