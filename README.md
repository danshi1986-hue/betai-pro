# Chanti's Wettlounge – Analyse-Wetten (PWA)

Kompletter Neubau vom 27.12.2026. Das alte Kombi-System (Tage 1–9) wurde auf
Chanties ausdrückliche Anweisung gelöscht und wird nicht übernommen.

## Was die App macht

Ein Monat Test aller Wett-Arten („Analyse-Wetten“):

- **Testzeitraum:** 27.12.2026 (Testtag 1) bis 26.01.2027 (Testtag 31),
  Endauswertung am 27.01.2027.
- **Jeden Tag** erzeugt der 09:00-Uhr-Lauf neue Testscheine aus den Spielen
  des Tages – je eine Variante pro Schein-Typ (Tor-Variante, Favoriten-Mix,
  Beide-treffen, Halbzeit, Doppelte Chance, Sieg + Tore, Unter, Remis-Schutz,
  Risiko, Bunter Mix).
- **Ziel-Gesamtquote je Schein: etwa 5,00.** Einsatz immer **10,00 €**
  (virtuelles Testgeld). Auszahlung netto nach **5,3 % Gebühr**
  (Auszahlung = Einsatz × Quote × 0,947).
- **Statistik:** einfache Liste – nur ✅ gewonnen / ❌ verloren; Antippen
  zeigt Spiele, Wetten, Quoten, Einzelergebnisse und Gewinn/Verlust.
- **Aussortieren:** Montags (ab 04.01.2027) wertet der Lauf die
  Schein-Zerstörer-Zähler aus und nimmt die schlechtesten Varianten/Märkte
  mit ehrlicher Begründung aus dem aktiven Pool (in der App sichtbar).
- **Ziel-Anzeige:** Chanties Ziel „+50 % Gewinn pro Tag“ wird als IST gegen
  ZIEL gezeigt – als Ziel, nicht als Versprechen.

Reine Anzeige-App: keine Anmeldung, keine eigenen Scheine, kein Setzen.

## Dateien

- `index.html` – App-Gerüst mit den Tabs Heute · Statistik · Varianten
- `style.css` – Dark Mode, Mobile-First, untere Navigationsleiste
- `app.js` – Anzeige + reine Logik-Funktionen (Abrechnung, Statistik,
  Zähler, Aussortier-Regel). Enthält den FALLBACK-Block = exakte Kopie der
  `analyse.json` (wird bei jedem Lauf synchronisiert).
- `sw.js` – Service Worker: App-Shell offline, `analyse.json` network-first
- `manifest.json` – PWA-Manifest inkl. Icons
- `analyse.json` – einzige Datenquelle des neuen Systems

## Datenformat `analyse.json`

- `meta`: System, Version, Testzeitraum, Einsatz 10, Gebühr 5,3 %,
  Ziel-Quote 5,0, Ziel +50 %/Tag, Status (`laeuft`/`beendet`)
- `heute`: `{ datum, testtag, hinweis, scheine[] }` – alle Scheine des Tages.
  Schein: `id, datum, testtag, variante, varianteName, einsatz,
  gesamtquote, status (offen/gewonnen/verloren), spiele[], begruendung,
  auszahlung, gewinn`. Spiel: `spiel, liga, anstoss, markt, tipp, quote,
  quoteQuelle, status, ergebnis`.
- `scheine[]`: abgerechnete Scheine vergangener Tage (gleiche Struktur).
- `varianten[]`: `{ id, name, beschreibung, aktiv, ausgesortiertAm,
  begruendung }`
- `aussortierungen[]`, `endauswertung` (null bis 27.01.2027)

Abrechnung: Ein Schein ist gewonnen, wenn alle Spiele gewonnen sind.
„Alleiniger Schein-Zerstörer“ (je Wett-Art gezählt): verlorene Scheine, bei
denen genau ein Spiel das einzige verlorene war.

## Täglicher Lauf (09:00 Uhr, Europe/Berlin)

Cron-Job `wettlounge-analyse-taeglich-9-uhr`: rechnet die Scheine von
gestern mit echten Ergebnissen (mind. 2 Quellen) ab, sortiert montags aus,
baut die neuen Scheine für heute, synchronisiert den FALLBACK, pusht und
schickt Chanti eine kurze Tagesmeldung. Nach dem 26.01.2027 keine neuen
Scheine mehr; am 27.01.2027 Endauswertung, danach deaktiviert sich der Job.
