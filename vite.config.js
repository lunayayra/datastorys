import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Auf GitHub Pages liegt die Seite unter https://<name>.github.io/<repo>/.
// BASE_PATH wird im GitHub-Actions-Workflow gesetzt (z. B. "/portfolio").
// Lokal bleibt er leer, damit `npm run dev` unter http://localhost:5173/ läuft.
const base = process.env.BASE_PATH ?? '';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Runes-Modus (Svelte 5) für den eigenen Code erzwingen.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-static erzeugt reine HTML/CSS/JS-Dateien im Ordner build/ –
			// genau das, was GitHub Pages ausliefern kann (kein Server nötig).
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html' // GitHub Pages zeigt diese Datei bei unbekannten URLs
			}),

			paths: { base }
		})
	]
});
