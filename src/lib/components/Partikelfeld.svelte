<script>
	// Hintergrund für den Hero: hunderte Punkte in "Datenwolken", die der Maus ausweichen.
	// Gezeichnet auf <canvas> (schneller als SVG bei vielen Punkten), Zeitsteuerung mit d3.timer.
	import { timer, randomNormal, randomUniform } from 'd3';
	import { onMount } from 'svelte';

	let canvas = $state();
	let breite = $state(0);
	let hoehe = $state(0);

	onMount(() => {
		const ctx = canvas.getContext('2d');
		const dpr = Math.min(window.devicePixelRatio || 1, 2); // scharf auf Retina-Displays
		const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const stil = getComputedStyle(document.documentElement);
		const farbe = stil.getPropertyValue('--text').trim();
		const akzent = stil.getPropertyValue('--accent').trim();

		const maus = { x: -9999, y: -9999 };
		/** @type {{x:number,y:number,vx:number,vy:number,hx:number,hy:number,r:number,akzent:boolean,phase:number}[]} */
		let punkte = [];

		function aufbauen() {
			canvas.width = breite * dpr;
			canvas.height = hoehe * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			// Ein paar "Cluster" – wie Gruppen in einem Datensatz – mit normalverteilten Punkten.
			const anzahl = breite < 700 ? 260 : 650;
			const cluster = Array.from({ length: 5 }, () => ({
				x: randomUniform(0.1, 0.9)() * breite,
				y: randomUniform(0.15, 0.85)() * hoehe,
				s: randomUniform(0.08, 0.2)() * Math.min(breite, hoehe)
			}));
			punkte = Array.from({ length: anzahl }, (_, i) => {
				const c = cluster[i % cluster.length];
				const hx = randomNormal(c.x, c.s)();
				const hy = randomNormal(c.y, c.s)();
				return {
					x: hx,
					y: hy,
					vx: 0,
					vy: 0,
					hx,
					hy,
					r: randomUniform(0.6, 2.2)(),
					akzent: Math.random() < 0.06,
					phase: Math.random() * Math.PI * 2
				};
			});
		}

		/** @param {number} t Millisekunden seit Start */
		function zeichnen(t) {
			ctx.clearRect(0, 0, breite, hoehe);
			for (const p of punkte) {
				// 1) leichte Eigenbewegung: Zielpunkt kreist langsam
				const zx = p.hx + Math.cos(t / 2400 + p.phase) * 6;
				const zy = p.hy + Math.sin(t / 2000 + p.phase) * 6;
				// 2) Feder zurück zum Zielpunkt
				p.vx += (zx - p.x) * 0.012;
				p.vy += (zy - p.y) * 0.012;
				// 3) Maus stößt ab
				const dx = p.x - maus.x;
				const dy = p.y - maus.y;
				const d2 = dx * dx + dy * dy;
				const radius = 120;
				if (d2 < radius * radius) {
					const d = Math.sqrt(d2) || 1;
					const kraft = (1 - d / radius) * 2.2;
					p.vx += (dx / d) * kraft;
					p.vy += (dy / d) * kraft;
				}
				// 4) Reibung + Bewegung
				p.vx *= 0.88;
				p.vy *= 0.88;
				p.x += p.vx;
				p.y += p.vy;

				const tempo = Math.min(1, Math.hypot(p.vx, p.vy) / 3);
				ctx.globalAlpha = p.akzent ? 1 : 0.35 + tempo * 0.65;
				ctx.fillStyle = p.akzent || tempo > 0.5 ? akzent : farbe;
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r + tempo * 1.5, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.globalAlpha = 1;
		}

		aufbauen();

		/** @type {import('d3').Timer | null} */
		let laeufer = null;
		const start = () => {
			if (!laeufer && !ruhig) laeufer = timer(zeichnen);
		};
		const stopp = () => {
			laeufer?.stop();
			laeufer = null;
		};
		if (ruhig) zeichnen(0);

		// Animation nur, wenn der Hero sichtbar ist – spart Akku.
		const sicht = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stopp()));
		sicht.observe(canvas);

		/** @param {PointerEvent} e */
		const bewegen = (e) => {
			const box = canvas.getBoundingClientRect();
			maus.x = e.clientX - box.left;
			maus.y = e.clientY - box.top;
		};
		const weg = () => {
			maus.x = maus.y = -9999;
		};
		window.addEventListener('pointermove', bewegen);
		document.addEventListener('pointerleave', weg);

		// Bei Größenänderung neu verteilen
		let letzteBreite = breite;
		const groesse = new ResizeObserver(() => {
			if (Math.abs(breite - letzteBreite) > 40) {
				letzteBreite = breite;
				aufbauen();
				if (ruhig) zeichnen(0);
			}
		});
		groesse.observe(canvas);

		return () => {
			stopp();
			sicht.disconnect();
			groesse.disconnect();
			window.removeEventListener('pointermove', bewegen);
			document.removeEventListener('pointerleave', weg);
		};
	});
</script>

<div class="feld" bind:clientWidth={breite} bind:clientHeight={hoehe} aria-hidden="true">
	<canvas bind:this={canvas} style:width="{breite}px" style:height="{hoehe}px"></canvas>
</div>

<style>
	.feld {
		position: absolute;
		inset: 0;
		overflow: hidden;
	}
	canvas {
		display: block;
	}
</style>
