<script>
	// Startseite: bildschirmfüllender Hero mit D3-Partikelfeld + Projektliste.
	import { resolve } from '$app/paths';
	import Partikelfeld from '#lib/components/Partikelfeld.svelte';
	import ProjektListe from '#lib/components/ProjektListe.svelte';
	import { projekte } from '#lib/projects.js';
	import { reveal } from '#lib/reveal.js';

	const sortiert = [...projekte].sort((a, b) => b.datum.localeCompare(a.datum));

	// Die Überschrift wird Zeile für Zeile eingeblendet.
	const zeilen = ['Ich mache', 'Daten', 'sichtbar.'];
</script>

<svelte:head>
	<title>Datenstorys – interaktive Geschichten mit Daten</title>
	<meta
		name="description"
		content="Interaktive Datenstorys aus der Computational Social Science."
	/>
</svelte:head>

<section class="hero">
	<Partikelfeld />
	<div class="hero-inhalt wide">
		<p class="label einblenden" style:--i="0">portfolio · computational social science</p>
		<h1>
			{#each zeilen as zeile, i (zeile)}
				<span class="zeile"><span class="einblenden" style:--i={i + 1}>{zeile}</span></span>{' '}
			{/each}
		</h1>
		<p class="unterzeile einblenden" style:--i="4">
			Hi! Hier sammle ich meine Datenstorys, Experimente und Visualisierungen.
		</p>
	</div>
	<a class="runter" href="#projekte" aria-label="Zu den Projekten">↓</a>
</section>

<section id="projekte" class="wide projekte">
	<div class="kopf" use:reveal>
		<p class="label">projekte</p>
		<p class="label">{String(sortiert.length).padStart(2, '0')} storys</p>
	</div>
	<ProjektListe projekte={sortiert} />
</section>

<section class="wide ueber" use:reveal>
	<p class="label">über</p>
	<p class="gross">
		Ich studiere Computational Social Science und interessiere mich dafür, wie sich
		gesellschaftliche Prozesse mit Daten <em>sichtbar</em> machen lassen.
	</p>
	<p class="links">
		<a href={resolve('/about')}>Mehr über mich →</a>
		<a href={resolve('/methoden')}>Methoden &amp; Ethik →</a>
	</p>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100svh; /* volle Bildschirmhöhe, auch auf dem Handy korrekt */
		display: flex;
		align-items: flex-end;
		margin-top: calc(-1 * var(--kopf-hoehe, 4.5rem)); /* hinter die Kopfzeile ziehen */
		padding-bottom: clamp(4rem, 12vh, 8rem);
		overflow: hidden;
	}

	.hero-inhalt {
		position: relative; /* über dem Partikelfeld */
		width: 100%;
		pointer-events: none; /* Maus erreicht die Partikel */
	}

	h1 {
		font-size: clamp(2.4rem, 0.4rem + 8vw, 9.5rem);
		line-height: 0.88;
		margin: 0;
	}

	/* Jede Zeile ist eine "Maske", aus der der Text nach oben herausgleitet */
	.zeile {
		display: block;
		overflow: hidden;
		padding-bottom: 0.04em;
	}
	.zeile .einblenden {
		display: inline-block;
	}

	.einblenden {
		animation: hoch 1.1s var(--ease) both;
		animation-delay: calc(var(--i) * 110ms + 150ms);
	}
	@keyframes hoch {
		from {
			transform: translateY(105%);
			opacity: 0;
		}
	}

	.unterzeile {
		max-width: 30rem;
		margin: 2rem 0 0;
		color: var(--muted);
	}

	.runter {
		position: absolute;
		right: var(--pad);
		bottom: clamp(4rem, 12vh, 8rem);
		font-size: 1.5rem;
		text-decoration: none;
		animation: wippen 2s ease-in-out infinite;
	}
	@keyframes wippen {
		50% {
			transform: translateY(0.4rem);
		}
	}

	.projekte {
		padding-block: 6rem 4rem;
		scroll-margin-top: 4rem;
	}

	.kopf {
		display: flex;
		justify-content: space-between;
	}

	.ueber {
		padding-block: 4rem 6rem;
	}

	.gross {
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 1rem + 2vw, 2.6rem);
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.01em;
		max-width: 52rem;
		margin: 0 0 2rem;
	}
	.gross em {
		font-style: normal;
		color: var(--accent);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2rem;
		font-family: var(--font-mono);
		font-size: 0.9rem;
	}
</style>
