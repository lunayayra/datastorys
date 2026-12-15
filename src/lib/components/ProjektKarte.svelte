<script>
	// Eine Karte in der Projektliste der Startseite.
	import { asset, resolve } from '$app/paths';
	import { formatDatum } from '#lib/projects.js';

	/** @type {{ projekt: import('#lib/projects.js').Projekt }} */
	let { projekt } = $props();
</script>

<article class="karte">
	<img src={asset(`/${projekt.bild}`)} alt="" loading="lazy" width="640" height="360" />
	<div class="text">
		<p class="meta">
			<time datetime={projekt.datum}>{formatDatum(projekt.datum)}</time>
			{#if projekt.entwurf}<span class="badge">in Arbeit</span>{/if}
		</p>
		<h3>
			<!-- Der Link liegt auf der Überschrift; per CSS wird die ganze Karte klickbar. -->
			<a href={resolve(`/projekte/${projekt.slug}`)}>{projekt.titel}</a>
		</h3>
		<p class="beschreibung">{projekt.beschreibung}</p>
	</div>
</article>

<style>
	.karte {
		position: relative;
		display: flex;
		flex-direction: column;
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 10px;
		overflow: hidden;
		transition:
			transform 0.15s ease,
			box-shadow 0.15s ease;
	}

	.karte:hover,
	.karte:focus-within {
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgb(0 0 0 / 0.08);
	}

	img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		background: var(--accent-soft);
	}

	.text {
		padding: 1rem 1.1rem 1.25rem;
	}

	h3 {
		margin: 0.25rem 0 0.4rem;
		font-size: 1.3rem;
	}

	h3 a {
		color: var(--text);
		text-decoration: none;
	}

	/* "Stretched link": macht die ganze Karte zur Klickfläche */
	h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.meta {
		display: flex;
		gap: 0.5rem;
		align-items: center;
		margin: 0;
		font-size: 0.8rem;
		color: var(--muted);
	}

	.badge {
		background: var(--accent-soft);
		color: var(--accent);
		font-weight: 600;
		padding: 0.05rem 0.5rem;
		border-radius: 999px;
	}

	.beschreibung {
		margin: 0;
		color: var(--muted);
		font-size: 0.95rem;
	}
</style>
