# Datenstorys – Portfolio

Interaktive Datenstorys, gebaut mit [SvelteKit](https://svelte.dev/docs/kit) und [D3](https://d3js.org),
als statische Seite auf GitHub Pages.

## Lokal starten

```bash
npm install        # einmalig: Abhängigkeiten installieren
npm run dev        # Entwicklungsserver auf http://localhost:5173 (lädt bei Änderungen neu)
npm run build      # fertige Seite in build/ erzeugen
npm run preview    # build/ lokal ansehen
npm run format     # Code einheitlich formatieren (Prettier)
```

## Wo liegt was?

| Pfad                                    | Inhalt                                                    |
| --------------------------------------- | --------------------------------------------------------- |
| `src/routes/+page.svelte`               | Startseite (Vorstellung + Projektkarten)                  |
| `src/routes/about/`                     | Über mich                                                 |
| `src/routes/methoden/`                  | Methoden & Ethik                                          |
| `src/routes/projekte/reden-vs-gesetze/` | erstes Projekt                                            |
| `src/routes/+layout.svelte`             | Kopf- und Fußzeile für alle Seiten                        |
| `src/lib/projects.js`                   | **Liste aller Projekte** (steuert die Karten)             |
| `src/lib/components/`                   | wiederverwendbare Bausteine (Karte, Beispieldiagramm)     |
| `src/app.css`                           | globale Farben, Schriften, Breiten                        |
| `static/`                               | Dateien, die 1:1 veröffentlicht werden (Bilder, Daten)    |
| `analysis/`                             | R/Python-Notebooks (wird nicht veröffentlicht)            |
| `.github/workflows/deploy.yml`          | baut & veröffentlicht automatisch bei jedem Push auf main |

## Neues Projekt hinzufügen

1. Eintrag in `src/lib/projects.js` ergänzen.
2. Ordner `src/routes/projekte/<slug>/` mit einer `+page.svelte` anlegen.
3. Vorschaubild nach `static/vorschau/<slug>.svg` (oder `.png`/`.jpg`) legen.

## Veröffentlichen

Jeder Push auf `main` startet den Workflow unter `.github/workflows/deploy.yml`. Einmalig muss
in GitHub unter **Settings → Pages → Source** „GitHub Actions“ ausgewählt werden.
