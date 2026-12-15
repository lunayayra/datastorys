<script>
	// Das Layout umschließt JEDE Seite: Kopfzeile, Inhalt, Fußzeile.
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let { children } = $props();

	const nav = [
		{ href: resolve('/'), label: 'projekte' },
		{ href: resolve('/methoden'), label: 'methoden' },
		{ href: resolve('/about'), label: 'über mich' }
	];

	/** Markiert den aktuellen Menüpunkt (für Screenreader: aria-current). */
	/** @param {string} href */
	function aktiv(href) {
		const pfad = page.url.pathname;
		return href === resolve('/') ? pfad === href : pfad.startsWith(href);
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="skip" href="#inhalt">Zum Inhalt springen</a>

<header>
	<a class="logo" href={resolve('/')}>Datenstorys<sup>™</sup></a>
	<nav aria-label="Hauptnavigation">
		{#each nav as item (item.href)}
			<a href={item.href} aria-current={aktiv(item.href) ? 'page' : undefined}>{item.label}</a>
		{/each}
	</nav>
</header>

<main id="inhalt">
	{@render children()}
</main>

<footer class="wide">
	<p class="gross">Daten erzählen<br />Geschichten.</p>
	<div class="spalten">
		<div>
			<p class="label">kontakt</p>
			<!-- Trage hier deine Links ein -->
			<a href="https://github.com/lunayayra">github</a>
		</div>
		<div>
			<p class="label">seiten</p>
			<a href={resolve('/about')}>über mich</a><br />
			<a href={resolve('/methoden')}>methoden &amp; ethik</a>
		</div>
		<div>
			<p class="label">gebaut mit</p>
			<a href="https://svelte.dev">sveltekit</a><br />
			<a href="https://d3js.org">d3</a>
		</div>
	</div>
	<p class="copy">© {new Date().getFullYear()} datenstorys</p>
</footer>

<style>
	.skip {
		position: absolute;
		left: -999px;
	}
	.skip:focus {
		left: 1rem;
		top: 1rem;
		background: var(--accent);
		color: var(--accent-ink);
		padding: 0.5rem 1rem;
		z-index: 200;
	}

	/* Kopfzeile schwebt über dem Inhalt; mix-blend-mode hält sie auf jedem Hintergrund lesbar */
	header {
		position: sticky;
		top: 0;
		z-index: 60;
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.25rem var(--pad);
		height: var(--kopf-hoehe, 4.5rem);
		mix-blend-mode: difference;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		text-transform: uppercase;
	}

	header a {
		color: #fff;
		text-decoration: none;
	}

	.logo {
		font-family: var(--font-display);
		font-weight: 800;
		font-stretch: 112%;
		font-size: 0.95rem;
		letter-spacing: 0.01em;
	}
	.logo sup {
		font-size: 0.55em;
	}

	nav {
		display: flex;
		gap: 0.25rem 1.5rem;
		flex-wrap: wrap;
		justify-content: flex-end;
	}

	nav a {
		position: relative;
		padding-block: 0.25rem; /* größere Tippfläche */
	}

	/* Unterstrich wächst beim Überfahren von links nach rechts */
	nav a::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 1px;
		background: currentColor;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.4s var(--ease);
	}
	nav a:hover::after,
	nav a[aria-current='page']::after {
		transform: scaleX(1);
	}

	main {
		min-height: 70vh;
	}

	footer {
		border-top: 1px solid var(--line);
		padding-block: 5rem 2rem;
	}

	.gross {
		font-family: var(--font-display);
		font-weight: 800;
		font-stretch: 112%;
		text-transform: uppercase;
		letter-spacing: -0.02em;
		line-height: 0.9;
		font-size: clamp(2.5rem, 1rem + 7vw, 7.5rem);
		margin: 0 0 4rem;
	}

	.spalten {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
		gap: 2rem;
		font-family: var(--font-mono);
		font-size: 0.85rem;
		text-transform: uppercase;
		line-height: 2;
	}

	.spalten a {
		text-decoration: none;
	}

	.copy {
		margin: 4rem 0 0;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--muted);
		text-transform: uppercase;
	}
</style>
