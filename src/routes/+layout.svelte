<script>
	// Das Layout umschließt JEDE Seite: Kopfzeile, Inhalt, Fußzeile.
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let { children } = $props();

	const nav = [
		{ href: resolve('/'), label: 'Projekte' },
		{ href: resolve('/methoden'), label: 'Methoden & Ethik' },
		{ href: resolve('/about'), label: 'Über mich' }
	];

	/** Markiert den aktuellen Menüpunkt (wichtig für Screenreader: aria-current). */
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

<header class="wide">
	<a class="logo" href={resolve('/')}>Datenstorys</a>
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
	<p>
		© {new Date().getFullYear()} · Gebaut mit
		<a href="https://svelte.dev">SvelteKit</a> &amp; <a href="https://d3js.org">D3</a> ·
		<a href={resolve('/methoden')}>Methoden &amp; Ethik</a>
	</p>
</footer>

<style>
	.skip {
		position: absolute;
		left: -999px;
	}
	.skip:focus {
		left: 1rem;
		top: 1rem;
		background: var(--bg);
		padding: 0.5rem 1rem;
		z-index: 10;
	}

	header {
		display: flex;
		flex-wrap: wrap; /* auf dem Handy bricht die Navigation in eine zweite Zeile um */
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		padding-block: 1.25rem;
		border-bottom: 1px solid var(--line);
	}

	.logo {
		font-family: var(--font-serif);
		font-size: 1.35rem;
		font-weight: 700;
		color: var(--text);
		text-decoration: none;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.25rem;
		font-size: 0.95rem;
	}

	nav a {
		color: var(--muted);
		text-decoration: none;
		padding-block: 0.25rem; /* größere Tippfläche auf Touchscreens */
	}

	nav a:hover,
	nav a[aria-current='page'] {
		color: var(--text);
		text-decoration: underline;
		text-decoration-color: var(--accent);
		text-decoration-thickness: 2px;
	}

	main {
		padding-block: 2.5rem 4rem;
		min-height: 70vh;
	}

	footer {
		border-top: 1px solid var(--line);
		padding-block: 1.5rem 2.5rem;
		font-size: 0.875rem;
		color: var(--muted);
	}
</style>
