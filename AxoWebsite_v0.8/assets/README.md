# Assets-Ordner

**Wichtig:** Dieser Ordner wird NICHT mehr komplett ersetzt oder gelöscht.
Neue Dateien werden nur ergänzt, damit bestehende Pfade im Code (`assets/...`)
immer gültig bleiben.

## Struktur

- `logo/` – AXO Studios Logo (`logo.png`), aktuell in der Navbar verwendet
- `products/` – Vorschaubilder für Produktkarten (aktuell noch Emoji-Platzhalter in data/products.js)
- `portfolio/` – Bilder für die Portfolio-Sektion (aktuell noch Farbverlauf-Platzhalter)
- `backgrounds/` – Hintergrundgrafiken/-texturen
- `icons/` – einzelne Icons (außerhalb der bereits genutzten Emojis)
- `thumbnails/` – kleine Vorschaubilder, z.B. für Suchergebnisse
- `images/`, `videos/`, `fonts/` – bereits vorhandene, noch ungenutzte Ordner aus früheren Versionen

## Neue Bilder einbinden

1. Datei in den passenden Unterordner legen
2. Pfad in `index.html` bzw. `data/products.js` referenzieren, z.B.:
   `<img src="assets/products/hud-starter-kit.png" alt="...">`

Die `.gitkeep`-Dateien sorgen nur dafür, dass leere Ordner beim Zippen/Commiten
erhalten bleiben – sie können ignoriert werden, sobald echte Dateien drin liegen.
