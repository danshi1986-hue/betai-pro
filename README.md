# Chanti's Wettlounge (PWA)

Mobilfreundliche Progressive Web App im Dark Mode mit unterer Navigation
(Heute · Statistik · Verlauf). Alle Daten kommen aus der `predictions.json`.
Virtuelles Guthaben (Start: 1.000 €) – keine echten Wetten.

## Auf dem Smartphone installieren

Eine PWA braucht eine Auslieferung über http(s) oder localhost. Wege:

1. **Gleiches WLAN (Entwickler-Weg):** Auf einem PC im selben Netzwerk im
   Projektordner `python3 -m http.server 8000` starten, dann auf dem Handy
   `http://<IP-des-PCs>:8000` öffnen. Hinweis: Für die volle
   Installation („Zum Startbildschirm hinzufügen“ inkl. Service Worker)
   verlangt Android Chrome eine sichere Verbindung (https oder localhost);
   über eine reine http-IP-Adresse läuft die App im Browser, lässt sich aber
   ggf. nur als Verknüpfung ablegen.
2. **Hosting:** Den Ordner `betai-app` auf einen beliebigen
   https-Webspace legen (z. B. Netlify Drop, GitHub Pages, eigener Server)
   und die Adresse auf dem Handy öffnen → Menü → „App installieren“ /
   „Zum Startbildschirm hinzufügen“.
3. **Nur Dateien ansehen:** Die ZIP-Datei `betai-app.zip` enthält das
   komplette Projekt.

## Dateien

- `index.html` – App-Gerüst mit den 3 Tabs
- `style.css` – Dark-Mode, Mobile-First, untere Navigationsleiste
- `app.js` – Tabs, Karten, Statistik-Berechnung, Service-Worker-Registrierung
- `sw.js` – Service Worker: App-Shell offline, `predictions.json` network-first
- `manifest.json` – PWA-Manifest inkl. Icons (`icons/icon-192.png`, `icons/icon-512.png`)
- `predictions.json` – Datenquelle (Tipps + Startguthaben in `meta`)

## Datenformat pro Tipp

`id, datum (YYYY-MM-DD), sportart, liga, heim, gast, anstoss (ISO), tipp,
wahrscheinlichkeit (%), quote, einsatz (€), begruendung,
status (offen|gewonnen|verloren), ergebnis`

Statistik: Guthaben = Startguthaben + Summe aller entschiedenen Tipps
(gewonnen: Einsatz × Quote − Einsatz; verloren: −Einsatz).
ROI = Reingewinn ÷ entschiedene Einsätze.

## Tägliche Aktualisierung

Eine Hintergrundaufgabe prüft jeden Morgen um 09:00 Uhr (Europe/Berlin)
die Ergebnisse von gestern, rechnet offene Tipps in der `predictions.json`
ab und trägt 3–5 neue KI-Value-Tipps für den heutigen Tag ein
(Fußball & Tennis). Danach einfach die App neu öffnen – sie lädt die
`predictions.json` immer frisch.
