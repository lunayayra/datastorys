// Svelte-"Action": <div use:reveal> blendet ein Element ein, sobald es in den Bildschirm scrollt.
// Optional mit Verzögerung in ms: <div use:reveal={200}>

/**
 * @param {HTMLElement} node
 * @param {number} [verzoegerung]
 */
export function reveal(node, verzoegerung = 0) {
	node.classList.add('reveal');
	node.style.transitionDelay = `${verzoegerung}ms`;

	const beobachter = new IntersectionObserver(
		([eintrag]) => {
			if (eintrag.isIntersecting) {
				node.classList.add('sichtbar');
				beobachter.disconnect(); // nur einmal einblenden
			}
		},
		{ threshold: 0.15 }
	);
	beobachter.observe(node);

	return { destroy: () => beobachter.disconnect() };
}
