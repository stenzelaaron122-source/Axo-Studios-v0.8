# Downloads-Ordner

Hier liegen die ZIP-Dateien für die "Free Stuff"-Sektion.

Aktuell enthalten:
- `stud_style_shop_pack.zip` – **Platzhalter**, muss durch das echte Produkt ersetzt werden
- `leaderboard_system.zip` – **Platzhalter**, muss durch das echte Produkt ersetzt werden

## Neue Free-Downloads hinzufügen

1. ZIP-Datei hier in `downloads/` ablegen
2. In `index.html` innerhalb von `<section id="free">` eine neue Karte ergänzen:

```html
<div class="free-card reveal"
     data-file="downloads/dein-datei-name.zip"
     data-type="RBXM • Assets • UI"
     data-title="Titel des Produkts"
     data-desc="Kurze Beschreibung, die im Download-Modal erscheint.">
    <h3>Titel des Produkts</h3>
    <p>Kurzer Teaser-Text auf der Karte.</p>
</div>
```

Der Rest (Modal öffnen, Titel/Beschreibung/Includes einsetzen, Datei-Existenz-Check,
Download auslösen) passiert automatisch über `js/download.js` – keine weitere
Anpassung nötig.
