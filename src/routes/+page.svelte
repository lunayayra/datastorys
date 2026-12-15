<script>
	// Startseite: kurze Vorstellung + Projektkarten.
	import { resolve } from '$app/paths';
	import ProjektKarte from '#lib/components/ProjektKarte.svelte';
	import { projekte } from '#lib/projects.js';

	// Neueste Projekte zuerst
	const sortiert = [...projekte].sort((a, b) => b.datum.localeCompare(a.datum));
</script>

<svelte:head>
	<title>Datenstorys – interaktive Geschichten mit Daten</title>
	<meta
		name="description"
		content="Interaktive Datenstorys aus der Computational Social Science."
	/>
</svelte:head>

<section class="intro prose">
	<p class="kicker">Computational Social Science</p>
	<h1>Geschichten, die in Daten stecken.</h1>
	<p>
		Hallo! Ich studiere Computational Social Science und erzähle hier gesellschaftliche Fragen mit
		Daten, Code und interaktiven Grafiken. Wie ich arbeite, steht unter
		<a href={resolve('/methoden')}>Methoden &amp; Ethik</a>; mehr über mich unter
		<a href={resolve('/about')}>Über mich</a>.
	</p>
</section>

<section class="wide" aria-labelledby="projekte-titel">
	<h2 id="projekte-titel">Projekte</h2>
	<ul class="raster">
		{#each sortiert as projekt (projekt.slug)}
			<li><ProjektKarte {projekt} /></li>
		{/each}
	</ul>
</section>

<style>
	.intro {
		margin-bottom: 1rem;
	}

	.intro p:last-child {
		font-size: 1.1em;
	}

	/* Responsives Raster: so viele Spalten, wie (mind. 280px breit) hineinpassen. */
	.raster {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
		gap: 1.5rem;
	}
</style>
