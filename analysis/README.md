# analysis/

Hier liegen die Auswertungen (R und Python), aus denen die Grafiken der Website entstehen.
Dieser Ordner wird **nicht** auf der Website veröffentlicht – nur `static/` und `src/` landen dort.

## Struktur

```
analysis/
├── daten/
│   ├── roh/          # Originaldaten, unverändert (große Dateien NICHT committen, s. .gitignore)
│   └── aufbereitet/  # bereinigte Zwischenstände
├── notebooks/        # Jupyter (.ipynb) und Quarto/R Markdown (.qmd/.Rmd)
├── r/                # wiederverwendbare R-Skripte
└── python/           # wiederverwendbare Python-Skripte
```

## Von der Analyse zur Grafik

1. Analyse im Notebook durchführen.
2. Das, was die Grafik braucht, **klein** exportieren – z. B. als JSON oder CSV nach
   `static/daten/<projekt>/…` (R: `jsonlite::write_json()`, Python: `df.to_json(orient="records")`).
3. In der Svelte-Seite laden, z. B. mit `d3.csv(asset('/daten/<projekt>/datei.csv'))` oder
   direkt per `import daten from '$lib/daten/datei.json'`.

## Reproduzierbarkeit

- Python: Abhängigkeiten in `requirements.txt` (oder `pyproject.toml`) festhalten.
- R: `renv::init()` legt eine `renv.lock` an.
- Notebook-Ausgaben vor dem Commit möglichst leeren (kleinere Diffs, keine versehentlich
  veröffentlichten Daten).
