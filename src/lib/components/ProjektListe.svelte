<script>
	// Projektliste als große Zeilen (wie bei Design-Studios).
	// Desktop: Beim Überfahren folgt das Vorschaubild der Maus.
	// Handy (kein Hover): Vorschaubild steht direkt in der Zeile.
	import { asset, resolve } from '$app/paths';
	import { reveal } from '#lib/reveal.js';

	/** @type {{ projekte: import('#lib/projects.js').Projekt[] }} */
	let { projekte } = $props();

	let aktiv = $state(/** @type {string | null} */ (null));
	let x = $state(0);
	let y = $state(0);

	/** @param {PointerEvent} e */
	function folgen(e) {
		x = e.clientX;
		y = e.clientY;
	}
</script>

<ol class="liste" onpointermove={folgen}>
	{#each projekte as projekt, i (projekt.slug)}
		<li use:reveal={i * 80}>
			<a
				href={resolve(`/projekte/${projekt.slug}`)}
				onpointerenter={() => (aktiv = projekt.slug)}
				onpointerleave={() => (aktiv = null)}
			>
				<span class="nr">{String(i + 1).padStart(2, '0')}</span>
				<img class="mini" src={asset(projekt.bild)} alt="" loading="lazy" />
				<span class="titel">{projekt.titel}</span>
				<span class="beschreibung">{projekt.beschreibung}</span>
				<span class="meta">
					<time datetime={projekt.datum}>{projekt.datum.slice(0, 4)}</time>
					{#if projekt.entwurf}<span class="badge">in arbeit</span>{/if}
				</span>
				<span class="pfeil" aria-hidden="true">→</span>
			</a>
		</li>
	{/each}
</ol>

<!-- Schwebendes Vorschaubild (nur Desktop) -->
{#each projekte as projekt (projekt.slug)}
	<img
		class="schwebe"
		class:an={aktiv === projekt.slug}
		src={asset(projekt.bild)}
		alt=""
		style:translate="{x}px {y}px"
	/>
{/each}

<style>
	.liste {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--line);
	}

	li {
		border-bottom: 1px solid var(--line);
	}

	a {
		display: grid;
		grid-template-columns: 3rem 1fr auto 2rem;
		grid-template-areas: 'nr titel meta pfeil' '. beschreibung meta pfeil';
		align-items: baseline;
		column-gap: 1rem;
		padding: 1.6rem 0.5rem;
		text-decoration: none;
		color: var(--text);
		position: relative;
		transition:
			background-color 0.3s var(--ease),
			color 0.3s var(--ease),
			padding 0.4s var(--ease);
	}

	a:hover,
	a:focus-visible {
		background: var(--accent-tief);
		color: var(--text);
		padding-inline: 1.25rem;
	}

	.nr {
		grid-area: nr;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		opacity: 0.6;
	}

	.titel {
		grid-area: titel;
		font-family: var(--font-display);
		font-weight: 800;
		font-stretch: 112%;
		text-transform: uppercase;
		letter-spacing: -0.02em;
		line-height: 1;
		font-size: clamp(1.7rem, 1rem + 3.5vw, 4rem);
	}

	.beschreibung {
		grid-area: beschreibung;
		margin-top: 0.6rem;
		font-size: 0.95rem;
		opacity: 0.7;
	}

	.meta {
		grid-area: meta;
		display: flex;
		gap: 0.75rem;
		align-items: baseline;
		font-family: var(--font-mono);
		font-size: 0.8rem;
	}

	.badge {
		border: 1px solid currentColor;
		padding: 0 0.45rem;
		border-radius: 999px;
	}

	.pfeil {
		grid-area: pfeil;
		justify-self: end;
		font-size: 1.5rem;
		transition: transform 0.4s var(--ease);
	}
	a:hover .pfeil {
		transform: translateX(0.3rem) rotate(-45deg);
	}

	.mini {
		display: none;
	}

	.schwebe {
		position: fixed;
		left: 0;
		top: 0;
		width: min(24rem, 30vw);
		aspect-ratio: 16 / 9;
		object-fit: cover;
		pointer-events: none;
		z-index: 50;
		margin: 1.25rem 0 0 1.25rem; /* etwas versetzt zum Mauszeiger */
		opacity: 0;
		scale: 0.85;
		transition:
			opacity 0.3s var(--ease),
			scale 0.4s var(--ease);
	}
	.schwebe.an {
		opacity: 1;
		scale: 1;
	}

	/* Handy & Tablets ohne Maus */
	@media (hover: none), (max-width: 700px) {
		.schwebe {
			display: none;
		}
		a {
			grid-template-columns: 1fr auto;
			grid-template-areas: 'mini mini' 'nr meta' 'titel titel' 'beschreibung beschreibung';
			row-gap: 0.5rem;
		}
		.mini {
			display: block;
			grid-area: mini;
			width: 100%;
			aspect-ratio: 16 / 9;
			object-fit: cover;
			margin-bottom: 0.5rem;
		}
		.pfeil {
			display: none;
		}
		.beschreibung {
			margin-top: 0;
		}
	}
</style>
