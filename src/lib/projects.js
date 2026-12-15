// Die Liste deiner Projekte. Für ein neues Projekt:
// 1. hier einen Eintrag ergänzen,
// 2. einen Ordner src/routes/projekte/<slug>/ mit einer +page.svelte anlegen,
// 3. ein Vorschaubild nach static/vorschau/<slug>.svg (oder .png/.jpg) legen.

/**
 * @typedef {Object} Projekt
 * @property {string} slug        URL-Teil, z. B. "reden-vs-gesetze"
 * @property {string} titel
 * @property {string} datum       ISO-Format JJJJ-MM-TT (wird hübsch formatiert)
 * @property {string} beschreibung  eine Zeile
 * @property {string} bild        Pfad relativ zum static/-Ordner
 * @property {boolean} [entwurf]  true = als "in Arbeit" markieren
 */

/** @type {Projekt[]} */
export const projekte = [
	{
		slug: 'reden-vs-gesetze',
		titel: 'Reden vs. Gesetze',
		datum: '2026-12-15',
		beschreibung: 'Was im Bundestag gesagt wird – und was am Ende beschlossen wird.',
		bild: 'vorschau/reden-vs-gesetze.svg',
		entwurf: true
	}
];

/** @param {string} iso */
export function formatDatum(iso) {
	return new Date(iso).toLocaleDateString('de-DE', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});
}
