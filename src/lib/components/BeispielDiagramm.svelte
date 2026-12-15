<script>
	// Ein minimales, responsives Balkendiagramm. Muster, das sich für Svelte + D3 bewährt hat:
	//   D3 rechnet (Skalen, Achsenwerte), Svelte zeichnet das SVG.
	// So bleibt der Code deklarativ und Svelte kümmert sich um Updates.
	import { scaleBand, scaleLinear, max } from 'd3';

	/** @type {{ daten: { label: string, wert: number }[], titel: string }} */
	let { daten, titel } = $props();

	// Die Breite des Containers wird live gemessen → Grafik passt sich jedem Bildschirm an.
	let breite = $state(600);
	const hoehe = 280;
	const rand = { oben: 10, rechts: 10, unten: 30, links: 40 };

	let x = $derived(
		scaleBand()
			.domain(daten.map((d) => d.label))
			.range([rand.links, breite - rand.rechts])
			.padding(0.25)
	);

	let y = $derived(
		scaleLinear()
			.domain([0, max(daten, (d) => d.wert) ?? 0])
			.nice()
			.range([hoehe - rand.unten, rand.oben])
	);
</script>

<figure bind:clientWidth={breite}>
	<svg width={breite} height={hoehe} role="img" aria-label={titel}>
		<!-- y-Achse: Gitterlinien + Beschriftung -->
		{#each y.ticks(5) as tick (tick)}
			<g transform="translate(0, {y(tick)})">
				<line x1={rand.links} x2={breite - rand.rechts} class="gitter" />
				<text x={rand.links - 6} dy="0.32em" text-anchor="end">{tick}</text>
			</g>
		{/each}

		<!-- Balken -->
		{#each daten as d (d.label)}
			<rect x={x(d.label)} y={y(d.wert)} width={x.bandwidth()} height={y(0) - y(d.wert)} rx="2" />
			<text x={(x(d.label) ?? 0) + x.bandwidth() / 2} y={hoehe - 10} text-anchor="middle">
				{d.label}
			</text>
		{/each}
	</svg>
	<figcaption>{titel}</figcaption>
</figure>

<style>
	figure {
		margin: 2rem 0;
	}
	svg {
		display: block;
		overflow: visible;
	}
	rect {
		fill: var(--accent);
	}
	.gitter {
		stroke: var(--line);
	}
	text {
		fill: var(--muted);
		font-family: var(--font-mono);
		font-size: 0.7rem;
	}
	figcaption {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--muted);
		margin-top: 0.5rem;
	}
</style>
