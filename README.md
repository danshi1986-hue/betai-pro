# Chanti's Wettlounge (PWA)

Mobilfreundliche Progressive Web App im Dark Mode mit unterer Navigation
(Heute · Meine Scheine · Statistik · Verlauf, plus Admin-Tab nur für den
Admin). Alle Daten kommen aus der `predictions.json`.
Virtuelles Guthaben (Start: 50 €, Auszahl-Grenze: 70 €) – keine echten Wetten.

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

- `index.html` – App-Gerüst mit den Tabs
- `style.css` – Dark-Mode, Mobile-First, untere Navigationsleiste
- `app.js` – Tabs, Karten, Statistik-Berechnung, Service-Worker-Registrierung
- `sw.js` – Service Worker: App-Shell offline, `predictions.json` network-first
- `manifest.json` – PWA-Manifest inkl. Icons (`icons/icon-192-v3.png`, `icons/icon-512-v3.png`)
- `predictions.json` – Datenquelle (Tipps + Startguthaben in `meta`)

## Datenformat

`predictions.json` enthält `meta` (startguthaben 50, auszahlGrenze 70,
stand) und `kombis` (Einzel-Tipps gibt es nicht mehr, `tipps` bleibt leer).
Jede Kombi: `id, datum, name, einsatz, begruendung, status, ergebnis,
beine[]` mit je `sportart, liga, spiel, anstoss, tipp, wahrscheinlichkeit,
quote, status, ergebnis` und optional `quoteSchluss, quoteVerlauf, form,
warnung, fehler`.

Statistik: Das Konto wird chronologisch simuliert, Kombi-Gewinne netto
nach 5,3 % Gebühr (Auszahlung = Einsatz × Gesamtquote × 0,947). Steigt
das Guthaben über 70 €, wird der Überschuss über 50 € als Auszahlung
verbucht und das Konto startet wieder bei 50 €.

## Tägliche Aktualisierung

Eine Hintergrundaufgabe rechnet jeden Morgen um 09:00 Uhr (Europe/Berlin)
die Kombis von gestern mit exakten Ergebnissen ab und trägt genau 5 neue
Kombis für den heutigen Tag ein (alle Sportarten weltweit, Betano als
Referenz). Ergebnis-Updates laufen zusätzlich je Spieltag gruppiert zu
Anstoß + 120 Minuten. Danach einfach die App neu öffnen – sie lädt die
`predictions.json` immer frisch.
