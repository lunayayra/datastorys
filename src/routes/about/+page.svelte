<script>
	import { reveal } from '#lib/reveal.js';
</script>

<svelte:head>
	<title>Über mich – Datenstorys</title>
</svelte:head>

<article class="seite">
	<header class="wide">
		<p class="label">über mich</p>
		<h1>Hallo,<br />ich bin …</h1>
	</header>

	<!-- Platzhaltertexte: ersetze sie durch deine eigenen. -->
	<div class="prose" use:reveal>
		<p class="lead">
			Ich studiere Computational Social Science und interessiere mich dafür, wie sich
			gesellschaftliche und politische Prozesse mit Daten sichtbar machen lassen.
		</p>

		<h2>Was ich mache</h2>
		<ul>
			<li>Textanalyse (z. B. Parlamentsreden, Medien)</li>
			<li>Datenvisualisierung mit D3 und Svelte</li>
			<li>Auswertungen in R und Python</li>
		</ul>

		<h2>Kontakt</h2>
		<p>GitHub: <a href="https://github.com/lunayayra">github.com/lunayayra</a></p>
	</div>
</article>

<style>
	.seite {
		padding-block: 4rem 6rem;
	}
	.lead {
		font-size: 1.3em;
		line-height: 1.4;
	}
	ul {
		padding-left: 1.2em;
	}
	li::marker {
		color: var(--accent);
	}
</style>
