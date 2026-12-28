"use strict";

// Chanti's Wettlounge – Analyse-Wetten (Neubau, Version 1.0)
// Reine Anzeige-App: keine Anmeldung, keine eigenen Scheine.
// Daten: analyse.json (FALLBACK unten ist eine exakte Kopie davon).

const FALLBACK = {
  "meta": {
    "app": "Chanti's Wettlounge",
    "system": "Analyse-Wetten",
    "version": "1.0",
    "stand": "2026-12-28",
    "testStart": "2026-12-27",
    "testEnde": "2027-01-26",
    "testTage": 31,
    "endauswertungAm": "2027-01-27",
    "einsatz": 5,
    "gebuehrProzent": 5.3,
    "zielQuote": 5,
    "zielGewinnProTagProzent": 50,
    "zielGewonnenProTag": 3,
    "zielScheineProTag": 10,
    "status": "laeuft",
    "hinweis": "Ein Monat Test (27.12.2026–26.01.2027): Jeden Tag Testscheine in 10 Varianten aus allen Wett-Arten, Ziel-Gesamtquote etwa 5,00. Einsatz: 10,00 € am 27.12.2026, ab 28.12.2026 immer 5,00 € je Schein (virtuelles Testgeld). Tagesziel: Mindestens 3 von 10 Scheinen gewinnen (magische 30 %). Oberstes Gesetz: Gewinn erzielen ist das oberste Gesetz. Was Scheine oft zerstört, wird montags aussortiert. Keine echten Wetten, keine Wettberatung, keine Gewinn-Garantie."
  },
  "heute": {
    "datum": "2026-12-28",
    "testtag": 2,
    "hinweis": "Testtag 2 (Montag) – um 15:56 Uhr NEU GEBAUT nach Chanties Quoten-Regel vom 28.12.2026: Alle Quoten noch einmal über alle auffindbaren Quellen geprüft, Spiele ohne Quote werden nicht mehr aussortiert. Spielpool heute (kompletter Scan über Flashscore-Tagesfeed, ESPN, Odds API und football-data.org): 111 Spiele am 28.12. – davon waren um 15:51 Uhr 26 schon beendet oder liefen, 85 standen noch aus, aber 60 davon mit Anstoß um 16:00 Uhr (vor der Veröffentlichung schon angepfiffen, nicht bespielbar). Ab 16:30 Uhr blieben 25 Spiele in 11 Ligen. Ergebnis des Quoten-Checks: Die Odds API führt heute nur die 3 Primeira-Liga-Spiele. Die beiden ägyptischen Abendspiele (Al Ahly – Al Ittihad Alexandria und Olympic El Qanah – Petrojet, je 19:00 Uhr) fehlen dort komplett, haben aber echte Quoten auf Wettvergleichs-Portalen (TipsKick, verdict.football, TipSavanna – Buchmacher-Preise u. a. von Bet365, Pinnacle, Betano, Betfair) und sind jetzt dabei. Für das Freundschaftsspiel Club Tijuana – Puebla FC (22:00 Uhr) führt nachweislich KEIN Buchmacher Quoten (mehrere Portale: „keine Quoten“) – dort gilt die neue Schätz-Regel: Markt-Schätzung (eigene Berechnung) aus den Modell-Wahrscheinlichkeiten mehrerer Prognose-Portale (2 Schätz-Quoten: Tijuana Über 2,5 Tore und Tijuana-Sieg). Dazu eine dritte Schätzung im Remis-Schutz-Schein: Die Petrojet-Quote (Sieg bei Remis Geld zurück) wurde aus den echten 1X2-Marktpreisen desselben Spiels abgeleitet. Insgesamt also 3 Schätz-Quoten in 3 Scheinen, jeweils gekennzeichnet. Für die übrigen Kleinstligen (u. a. Israel Liga Alef, Mali, Gambia, Sudan, Katar-Pokal, Elfenbeinküste, englische Amateurligen ab der 6. Liga) waren weder Quoten noch belastbare Fakten (Tabellen/Form) auffindbar – sie bleiben ehrlich außen vor, weil eine Schätzung ohne Faktenbasis erfunden wäre. Genutzt werden 6 Spiele aus 3 Wettbewerben, alle 10 Varianten sind bespielt, kein Schein hat mehr als 3 Spiele. Einsatz ab heute: 5,00 € je Schein. Keine Aussortierung heute: Die erste Wochen-Auswertung ist erst am Montag, 04.01.2027. Auswahl nach Fakten (Tabelle, Form, xG/Modell-xG, direkte Duelle) – steht in der Begründung je Schein. Nachprüfung um 16:05 Uhr auf Chanties Anweisung: Alle 10 Scheine einzeln nachgeprüft (Anstoßzeiten noch alle in der Zukunft, Gesamtquoten als Produkte nachgerechnet, Regeln 2–5 Spiele/Einsatz 5,00 €/Quellenangaben, Quoten-Stichproben gegen Vergleichsportale) – außer dieser Klarstellung zur Schätz-Zählung war keine Änderung nötig.",
    "scheine": [
      {
        "id": 21,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "tor",
        "varianteName": "Tor-Variante",
        "einsatz": 5,
        "gesamtquote": 5.13,
        "status": "offen",
        "spiele": [
          {
            "spiel": "CS Marítimo – SC Braga",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.9,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Al Ahly – Al Ittihad Alexandria",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.9,
            "quoteQuelle": "Markt-Quote (Bet365, Vergleich OddsSmith)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Club Tijuana – Puebla FC",
            "liga": "Vereins-Freundschaftsspiel",
            "anstoss": "2026-12-28T22:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.42,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Tor-Signale in allen drei Spielen aus drei Wettbewerben: Braga erzielte 13 Tore in den letzten 6 Spielen gegen Marítimos löchrige Abwehr (15 Gegentore in 6 Spielen, Modell-xG gesamt rund 3,2). Al Ahly kommt mit Modell-xG 1,93 (verdict.football), Al Ittihad traf in der Liga regelmäßig, der Markt sieht Über 2,5 Tore bei 48–58 %. In Tijuana erwarten die Modelle im Schnitt rund 3,2 Tore (Über-2,5-Modellwerte 53–72 %) – diese Quote ist eine Markt-Schätzung (eigene Berechnung), weil kein Buchmacher das Freundschaftsspiel führt. Quellen: Sportmetrics, verdict.football, TipsKick, Modell-Portale.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 22,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "favoriten",
        "varianteName": "Favoriten-Mix",
        "einsatz": 5,
        "gesamtquote": 5.22,
        "status": "offen",
        "spiele": [
          {
            "spiel": "CS Marítimo – SC Braga",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg SC Braga",
            "quote": 1.67,
            "quoteQuelle": "Markt-Quote (Smarkets)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Al Ahly – Al Ittihad Alexandria",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Al Ahly",
            "quote": 1.42,
            "quoteQuelle": "Markt-Quote (Bet365, Vergleich TipsKick)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Gil Vicente – FC Arouca",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Gil Vicente",
            "quote": 2.2,
            "quoteQuelle": "Markt-Quote (Smarkets)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Die drei klarsten Sieg-Favoriten des Abends nach Tabelle und Form: Braga (5. gegen den 17., 13 Punkte aus den letzten 6 Spielen), Al Ahly (2. mit 27 Punkten, Modell-xG 1,93 zu 0,69, Markt-Wahrscheinlichkeit 66 %) und Gil Vicente (6., Formteam zu Hause gegen das seit 5 Ligaspielen sieglose Arouca). Porto (Sieg-Quote nur 1,12) wurde bewusst weggelassen – der Baustein trägt kaum etwas zur Gesamtquote bei. Quellen: Sportmetrics, DeepPreviews, verdict.football, TipsKick.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 23,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "btts",
        "varianteName": "Beide-treffen-Variante",
        "einsatz": 5,
        "gesamtquote": 6.08,
        "status": "offen",
        "spiele": [
          {
            "spiel": "CS Marítimo – SC Braga",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.92,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Olympic El Qanah – Petrojet",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.93,
            "quoteQuelle": "Markt-Quote (Gamdom, Vergleich verdict.football)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "FC Porto – CD Nacional",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T21:45:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Nein",
            "quote": 1.64,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Beide Teams treffen in Funchal (Marítimo traf zuletzt regelmäßig selbst, u. a. mit xG 1,80 bei Estrela; Braga kassiert auswärts Tore) und in Ismailia (El Qanah und Petrojet mit schwachen Abwehrreihen, 13 bzw. 23 Gegentore; BTTS-Modellwerte 49–57 %). Dazu das Gegen-Signal in Porto: Nacional kommt auswärts nur auf xG 0,73 und blieb in den letzten 3 direkten Duellen mit Porto ohne Tor – deshalb dort „Nein“. Quellen: Sportmetrics, DeepPreviews, verdict.football.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 24,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "halbzeit",
        "varianteName": "Halbzeit-Variante",
        "einsatz": 5,
        "gesamtquote": 5.81,
        "status": "offen",
        "spiele": [
          {
            "spiel": "CS Marítimo – SC Braga",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Halbzeit-Sieg",
            "tipp": "Sieg SC Braga zur Halbzeit",
            "quote": 2.21,
            "quoteQuelle": "Markt-Quote (GTbets)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "FC Porto – CD Nacional",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T21:45:00+01:00",
            "markt": "Über Tore 1. Halbzeit",
            "tipp": "Über 1,5 Tore in der 1. Halbzeit",
            "quote": 1.85,
            "quoteQuelle": "Markt-Quote (GTbets)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Gil Vicente – FC Arouca",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Über Tore 1. Halbzeit",
            "tipp": "Über 0,5 Tore in der 1. Halbzeit",
            "quote": 1.42,
            "quoteQuelle": "Markt-Quote (GTbets)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Halbzeit-Märkte aus der Odds API (Einzelspiel-Abruf, EU-/UK-Buchmacher): Braga soll seine Formstärke (13 Tore in den letzten 6 Spielen) gegen Marítimo auch früh zeigen. Porto startet zu Hause fast immer druckvoll (7 Heimsiege aus 7, 18:4 Tore) – Über 1,5 Tore schon zur Halbzeit wird mit 1,85 bezahlt. Gil Vicente gegen Arouca ist das engste Spiel des Abends, aber torlos zur Pause ist bei der Duell-Historie (beide Teams trafen in den letzten 5 direkten Duellen) nicht der Erwartungswert – Über 0,5 Tore zur Halbzeit als Baustein. Quellen: Odds API (GTbets), Sportmetrics.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 25,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "doppelte-chance",
        "varianteName": "Doppelte-Chance-Variante",
        "einsatz": 5,
        "gesamtquote": 5.73,
        "status": "offen",
        "spiele": [
          {
            "spiel": "CS Marítimo – SC Braga",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "CS Marítimo oder Unentschieden",
            "quote": 2.3,
            "quoteQuelle": "Markt-Quote (William Hill)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Gil Vicente – FC Arouca",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "FC Arouca oder Unentschieden",
            "quote": 1.73,
            "quoteQuelle": "Markt-Quote (William Hill)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Olympic El Qanah – Petrojet",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Petrojet oder Unentschieden",
            "quote": 1.44,
            "quoteQuelle": "Markt-Quote (Bet365, Vergleich TipSavanna)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Bewusst gegen die Favoriten abgesichert: Marítimo zeigte beim 1:1 bei Estrela mit xG 1,80 zu 0,77 seine beste Leistung seit Wochen. Arouca ist Gil Vicentes Angstgegner – kein Gil-Vicente-Sieg in den letzten 10 Liga-Duellen (4 Arouca-Siege, 6 Unentschieden). Und Petrojet-oder-Unentschieden stützen mehrere Modelle mit 62–74 %, obwohl Petrojet Tabellen-18. ist: Gastgeber El Qanah ist selbst seit 5 Spielen sieglos, das Spiel ist laut Markt und Modellen völlig offen (wahrscheinlichstes Ergebnis 1:1). Quellen: Sportmetrics, Scoutpicks, verdict.football, TipSavanna.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 26,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "sieg-tore",
        "varianteName": "Sieg-und-Tore-Variante",
        "einsatz": 5,
        "gesamtquote": 5.45,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Al Ahly – Al Ittihad Alexandria",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Al Ahly",
            "quote": 1.42,
            "quoteQuelle": "Markt-Quote (Bet365, Vergleich TipsKick)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "FC Porto – CD Nacional",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T21:45:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 3,5 Tore",
            "quote": 2.02,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "CS Marítimo – SC Braga",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.9,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Al Ahly als Sieg-Anker (Markt-Wahrscheinlichkeit 66 %, Modell-xG 1,93 zu 0,69 gegen den Liga-Vierten Al Ittihad), dazu Tore in den beiden torreichsten Spielen des Abends: Porto erwartet der Markt mit rund 3,5 Toren (Modell-xG Porto allein 1,97, zuletzt 4:3 bei Famalicão), und in Funchal trifft Bragas Form (13 Tore in 6 Spielen) auf Marítimos Abwehr (15 Gegentore in 6 Spielen). Quellen: Sportmetrics, DeepPreviews, verdict.football.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 27,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "unter",
        "varianteName": "Unter-Variante",
        "einsatz": 5,
        "gesamtquote": 5.42,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Olympic El Qanah – Petrojet",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.62,
            "quoteQuelle": "Markt-Quote (Bet365, Vergleich TipSavanna)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Al Ahly – Al Ittihad Alexandria",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.86,
            "quoteQuelle": "Markt-Quote (1Win, Vergleich verdict.football)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Gil Vicente – FC Arouca",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.8,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Die drei torärmsten Profile des Abends: El Qanah–Petrojet ist das klarste Unter-Spiel (Modell-Tore gesamt 2,34, Markt zahlt für Unter 2,5 nur 1,56–1,62, wahrscheinlichstes Ergebnis 1:1, beide Teams sieglos und offensiv schwach). Al Ittihad kommt auswärts nur auf Modell-xG 0,69, und Al Ahly kontrolliert seine Heimspiele (zuletzt 1:0, 2:0, 2:2) – auch ein Wettportal-Tipp des Tages war Unter 2,5 in Kairo. Gil Vicente (15:14 Tore) und Arouca (17:13) spielen die torärmste Partie in Portugal. Quellen: verdict.football, FCwager, Sportmetrics.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 28,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "remis-schutz",
        "varianteName": "Remis-Schutz-Variante",
        "einsatz": 5,
        "gesamtquote": 5.59,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Gil Vicente – FC Arouca",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg FC Arouca",
            "quote": 2.55,
            "quoteQuelle": "Markt-Quote (LiveScore Bet)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Olympic El Qanah – Petrojet",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg Petrojet",
            "quote": 2.15,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "FC Porto – CD Nacional",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T21:45:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg FC Porto",
            "quote": 1.02,
            "quoteQuelle": "Markt-Quote (William Hill)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Alle drei Spiele per „Sieg (bei Remis Geld zurück)“ abgesichert – bei Unentschieden zählt das Spiel mit Quote 1,00 statt zu verlieren: Arouca wegen der direkten Bilanz (Gil Vicente ohne Sieg in 10 Liga-Duellen), Porto als Anker (in der Liga noch ungeschlagen). Für Petrojet führt keiner der geprüften Wettvergleiche einen Draw-No-Bet-Preis – die Quote 2,15 ist eine Markt-Schätzung (eigene Berechnung), abgeleitet aus den echten 1X2-Marktpreisen desselben Spiels (Pinnacle/Betano 2,56/3,05/3,14 ergibt eine faire DNB-Quote von 2,23, abzüglich üblicher Marge). Quellen: Odds API, TipsKick, TipSavanna.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 29,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "risiko",
        "varianteName": "Risiko-Variante",
        "einsatz": 5,
        "gesamtquote": 5.04,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Al Ahly – Al Ittihad Alexandria",
            "liga": "Ägypten Premier League",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Unentschieden",
            "tipp": "Unentschieden",
            "quote": 4.5,
            "quoteQuelle": "Markt-Quote (Betfair, Vergleich TipsKick)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "FC Porto – CD Nacional",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T21:45:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg FC Porto",
            "quote": 1.12,
            "quoteQuelle": "Markt-Quote (Coral)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Bewusst mutig: Al Ittihad ist als 4. der ägyptischen Liga kein Kanonenfutter, Al Ahly spielte in 12 Ligaspielen dreimal Unentschieden (zuletzt 2:2 gegen Ceramica Cleopatra am 24.12.) und hat nur eines seiner letzten Heimspiele mit mehr als einem Tor Vorsprung gewonnen – der Markt zahlt für das Remis bis 4,50 (Betfair). Porto-Sieg als Anker dazu (7 Heimsiege aus 7, 18:4 Tore). Quellen: TipsKick, calcioxg, Odds API.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 30,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "mix",
        "varianteName": "Bunter Mix",
        "einsatz": 5,
        "gesamtquote": 5.08,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Club Tijuana – Puebla FC",
            "liga": "Vereins-Freundschaftsspiel",
            "anstoss": "2026-12-28T22:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Club Tijuana",
            "quote": 1.6,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Gil Vicente – FC Arouca",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.9,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "CS Marítimo – SC Braga",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg SC Braga",
            "quote": 1.67,
            "quoteQuelle": "Markt-Quote (Smarkets)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Der Mix aus den stärksten Signalen des Tages: Bragas Form (13 Tore in den letzten 6 Spielen, Sieg beim Tabellen-17. in Funchal), Beide Teams treffen im ausgeglichensten Portugal-Spiel (beide trafen in den letzten 5 direkten Duellen, BTTS-Modellwert 59 %) und Club Tijuana als Favorit des späten Freundschaftsspiels – dessen Sieg-Quote ist eine Markt-Schätzung (eigene Berechnung) aus den Modell-Wahrscheinlichkeiten von 6 Prognose-Portalen (Tijuana-Sieg 42–66 %), weil nachweislich kein Buchmacher dieses Freundschaftsspiel führt. Ehrlich: Bei Freundschaftsspielen sind Aufstellungen und Rotation unbekannt. Quellen: Sportmetrics, Sportytrader, Modell-Portale (u. a. getressq, scoreprob, soccersfinest).",
        "auszahlung": null,
        "gewinn": null
      }
    ]
  },
  "scheine": [
    {
      "id": 1,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "tor",
      "varianteName": "Tor-Variante",
      "einsatz": 10,
      "gesamtquote": 5.14,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.96,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 3,5 Tore",
          "quote": 2.62,
          "quoteQuelle": "Markt-Quote (Marathon Bet)",
          "status": "verloren",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Mechelen kassierte in den letzten 5 Ligaspielen 15 Gegentore und zu Hause 20 in 7 Spielen, Zulte traf in 6 Spielen in Folge – Modell-xG 1,57 zu 1,52 (rund 3,1 Tore erwartet). Crystal Palace stellt die schwächste Abwehr der Premier League (xGA 2,06 pro Spiel, 38 Gegentore), Arsenal kommt mit xG 1,77, der direkte Vergleich bringt im Schnitt 3,5 Tore. Quellen: Understat/xG-Statistiken, Accurena-Modell, CalcioIQ.",
      "auszahlung": 0,
      "gewinn": -10
    },
    {
      "id": 2,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "favoriten",
      "varianteName": "Favoriten-Mix",
      "einsatz": 10,
      "gesamtquote": 3.47,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Arsenal",
          "quote": 1.46,
          "quoteQuelle": "Markt-Quote (1xBet)",
          "status": "verloren",
          "ergebnis": "1:1"
        },
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg SV Zulte-Waregem",
          "quote": 2.38,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "verloren",
          "ergebnis": "2:1"
        }
      ],
      "begruendung": "Fakten: Arsenal ist Tabellenführer (37 Punkte, seit 11 Ligaspielen ungeschlagen) und Palace steckt in einer Verletzungsmisere – Topscorer Mateta, Sarr, Chilwell, Riad, Ahanor, Doucouré und Q. Timber fallen aus, bei Arsenal fehlt nur Saka. Zulte ist seit 4 Ligaspielen ungeschlagen (Topscorer Hedl, 8 Tore), Mechelen seit 5 Ligaspielen sieglos (3:15 Tore). Ehrlich: Die Favoriten-Preise geben heute nicht mehr her – die Gesamtquote bleibt unter der Ziel-Quote. Quellen: ESPN/Arsenal.com (Team-News), CalcioIQ/TurfBuzz (Form).",
      "auszahlung": 0,
      "gewinn": -10
    },
    {
      "id": 3,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "btts",
      "varianteName": "Beide-treffen-Variante",
      "einsatz": 10,
      "gesamtquote": 6.19,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.76,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Sampdoria – Hellas Verona",
          "liga": "Serie B",
          "anstoss": "2026-12-27T19:30:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.84,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "gewonnen",
          "ergebnis": "2:3"
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.91,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Beide Teams trafen in 4 der letzten 6 Mechelen-Zulte-Duelle, Mechelen kassierte zu Hause 20 Gegentore in 7 Spielen und traf selbst regelmäßig. In Genua trafen beide in 5 der letzten 6 direkten Duelle, Verona traf in 5 seiner letzten 6 Spiele (Topscorer Mosquera, 12 Tore). Palace hat eine BTTS-Quote von 78 %, und Arsenal ist seit 8 Pflichtspielen ohne weiße Weste. Quellen: CalcioIQ, Sportmetrics, direkte Duelle.",
      "auszahlung": 58.62,
      "gewinn": 48.62
    },
    {
      "id": 4,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "halbzeit",
      "varianteName": "Halbzeit-Variante",
      "einsatz": 10,
      "gesamtquote": 5.27,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Halbzeit-Sieg",
          "tipp": "Sieg SV Zulte-Waregem zur Halbzeit",
          "quote": 2.7,
          "quoteQuelle": "Markt-Quote (Coral)",
          "status": "verloren",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Halbzeit-Sieg",
          "tipp": "Sieg FC Arsenal zur Halbzeit",
          "quote": 1.95,
          "quoteQuelle": "Markt-Quote (GTbets)",
          "status": "verloren",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Zulte geht als Formteam (4 Spiele ungeschlagen) gegen die wacklige Mechelen-Abwehr (15 Gegentore in 5 Spielen) auch früh in Führung – Halbzeit-Quote 2,70. Arsenal dominiert seine Spiele von Beginn an (Tabellenführer, xG 1,77), Palace ist personell geschwächt und defensiv ligaweit am anfälligsten (xGA 2,06). Halbzeit-Märkte wurden diesmal eigens mit abgerufen (vorher nicht verfügbar). Quellen: Odds API (Halbzeit-Märkte Coral/GTbets), Understat.",
      "auszahlung": 0,
      "gewinn": -10
    },
    {
      "id": 5,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "doppelte-chance",
      "varianteName": "Doppelte-Chance-Variante",
      "einsatz": 10,
      "gesamtquote": 6.04,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "SV Zulte-Waregem oder Unentschieden",
          "quote": 1.36,
          "quoteQuelle": "Markt-Quote (1xBet)",
          "status": "verloren",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Sampdoria – Hellas Verona",
          "liga": "Serie B",
          "anstoss": "2026-12-27T19:30:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Hellas Verona oder Unentschieden",
          "quote": 1.47,
          "quoteQuelle": "Markt-Quote (Codere)",
          "status": "gewonnen",
          "ergebnis": "2:3"
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Crystal Palace oder Unentschieden",
          "quote": 3.02,
          "quoteQuelle": "Markt-Quote (Pinnacle)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Zulte ist seit 4 Ligaspielen ungeschlagen (DC als Absicherung des Formteams). Verona ist das Remis-Team der Serie B – zuletzt dreimal 2:2 in Folge, auswärts schwer zu schlagen. Die große Quote trägt der Palace-Schutz: Arsenal ist auswärts deutlich torärmer (nur 9 Tore in 8 Auswärtsspielen), Palace punktet zu Hause gegen den Abstieg. Quellen: CalcioIQ, Sportmetrics, Odds API (Doppelte Chance).",
      "auszahlung": 0,
      "gewinn": -10
    },
    {
      "id": 6,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "sieg-tore",
      "varianteName": "Sieg-und-Tore-Variante",
      "einsatz": 10,
      "gesamtquote": 4.64,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Arsenal",
          "quote": 1.46,
          "quoteQuelle": "Markt-Quote (1xBet)",
          "status": "verloren",
          "ergebnis": "1:1"
        },
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 3,5 Tore",
          "quote": 3.18,
          "quoteQuelle": "Markt-Quote (Pinnacle)",
          "status": "verloren",
          "ergebnis": "2:1"
        }
      ],
      "begruendung": "Fakten: Der Arsenal-Sieg ist der Anker (Tabellenführer gegen Palace mit 7 Ausfällen in der Startelf-Region). Dazu das Torfestival in Mechelen: Modell-xG rund 3,1 Tore, beide Abwehrreihen löchrig (Mechelen 15 Gegentore in 5 Spielen, Zulte auswärts 15 Gegentore in 8, aber 6 Spiele in Folge getroffen) – Über 3,5 wird mit 3,18 bezahlt. Quellen: Understat, Accurena-Modell, ESPN (Team-News).",
      "auszahlung": 0,
      "gewinn": -10
    },
    {
      "id": 7,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "unter",
      "varianteName": "Unter-Variante",
      "einsatz": 10,
      "gesamtquote": 4.21,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Sampdoria – Hellas Verona",
          "liga": "Serie B",
          "anstoss": "2026-12-27T19:30:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.79,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "verloren",
          "ergebnis": "2:3"
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 2.35,
          "quoteQuelle": "Markt-Quote (Tipico)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Sampdoria spielt zu Hause kontrolliert (13:9 Tore in 8 Heimspielen, letzte Heimspiele 1:0 und 2:1), Verona kommt auswärts nur auf 1 Sieg in 8 Spielen. In London fehlt Palace mit Mateta und Sarr die komplette Tor-Gefahr, und Arsenal ist auswärts torarm (9 Tore in 8 Auswärtsspielen) – die Unter-Quote von 2,35 ist dafür hoch. Quellen: Sportmetrics, CalcioIQ, ESPN (Team-News).",
      "auszahlung": 0,
      "gewinn": -10
    },
    {
      "id": 8,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "remis-schutz",
      "varianteName": "Remis-Schutz-Variante",
      "einsatz": 10,
      "gesamtquote": 4.83,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg SV Zulte-Waregem",
          "quote": 1.6,
          "quoteQuelle": "Markt-Quote (William Hill)",
          "status": "verloren",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Crystal Palace oder Unentschieden",
          "quote": 3.02,
          "quoteQuelle": "Markt-Quote (Pinnacle)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Beide Spiele sind gegen das Unentschieden abgesichert: Zulte als Formteam per ‚Sieg (bei Remis Geld zurück)‘ (Draw No Bet, Quote 1,60) – bei Remis zählt das Spiel mit Quote 1,00 statt zu verlieren. Dazu der Palace-Heimschutz per Doppelter Chance (1X, 3,02), weil Arsenal auswärts nur 9 Tore in 8 Spielen erzielt hat und Palace zu Hause jeden Punkt braucht. Quellen: Odds API (Draw No Bet/Doppelte Chance), CalcioIQ.",
      "auszahlung": 0,
      "gewinn": -10
    },
    {
      "id": 9,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "risiko",
      "varianteName": "Risiko-Variante",
      "einsatz": 10,
      "gesamtquote": 5,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Unentschieden",
          "tipp": "Unentschieden",
          "quote": 5,
          "quoteQuelle": "Markt-Quote (Unibet)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Bewusster Risiko-Einzeltipp zur Ziel-Quote 5,00: Arsenal ist auswärts torarm (9 Tore in 8 Auswärtsspielen) und seit 8 Pflichtspielen ohne weiße Weste, Palace trifft in 78 % seiner Spiele und kämpft zu Hause gegen den Abstieg – eine Punkteteilung ist gegen den Tabellenführer das Value-Szenario, auch wenn Arsenal klarer Favorit ist (Sieg-Quote 1,46). Quellen: Understat, ESPN.",
      "auszahlung": 47.35,
      "gewinn": 37.35
    },
    {
      "id": 10,
      "datum": "2026-12-27",
      "testtag": 1,
      "variante": "mix",
      "varianteName": "Bunter Mix",
      "einsatz": 10,
      "gesamtquote": 5.27,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "KV Mechelen – SV Zulte-Waregem",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T19:15:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.96,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Sampdoria – Hellas Verona",
          "liga": "Serie B",
          "anstoss": "2026-12-27T19:30:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.84,
          "quoteQuelle": "Markt-Quote (Matchbook)",
          "status": "gewonnen",
          "ergebnis": "2:3"
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Arsenal",
          "quote": 1.46,
          "quoteQuelle": "Markt-Quote (1xBet)",
          "status": "verloren",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Fakten: Der Mix aus den drei stärksten Fakten-Signalen des Abends: Tore in Mechelen (Modell-xG rund 3,1, beide Abwehrreihen löchrig), Beide Teams treffen in Genua (5 der letzten 6 direkten Duelle, Verona traf in 5 von 6 Spielen) und der Arsenal-Sieg als Anker (Tabellenführer gegen Palace mit großer Verletztenliste). Quellen: Accurena-Modell, CalcioIQ, ESPN.",
      "auszahlung": 0,
      "gewinn": -10
    }
  ],
  "varianten": [
    {
      "id": "tor",
      "name": "Tor-Variante",
      "beschreibung": "Nur Über-Tore-Linien (1,5 / 2,5 / 3,5) kombiniert.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "favoriten",
      "name": "Favoriten-Mix",
      "beschreibung": "Klare Sieg-Favoriten (1X2) kombiniert.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "btts",
      "name": "Beide-treffen-Variante",
      "beschreibung": "Beide Teams treffen (Ja/Nein) kombiniert.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "halbzeit",
      "name": "Halbzeit-Variante",
      "beschreibung": "Halbzeit-Märkte: Tore in der 1. Halbzeit, Halbzeit-Ergebnis.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "doppelte-chance",
      "name": "Doppelte-Chance-Variante",
      "beschreibung": "Doppelte Chance (1X / 12 / X2) kombiniert – kleine Quoten, viele Spiele nötig.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "sieg-tore",
      "name": "Sieg-und-Tore-Variante",
      "beschreibung": "Kombi-Märkte im selben Spiel: Sieg + Über Tore.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "unter",
      "name": "Unter-Variante",
      "beschreibung": "Nur Unter-Tore-Linien kombiniert.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "remis-schutz",
      "name": "Remis-Schutz-Variante",
      "beschreibung": "Sieg bei Remis Geld zurück (Draw No Bet) kombiniert.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "risiko",
      "name": "Risiko-Variante",
      "beschreibung": "Wenige, mutige Spiele mit hoher Quote (z. B. Unentschieden, Außenseiter).",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    },
    {
      "id": "mix",
      "name": "Bunter Mix",
      "beschreibung": "Beste Signale des Tages aus allen Wett-Arten gemischt.",
      "aktiv": true,
      "ausgesortiertAm": null,
      "begruendung": null
    }
  ],
  "aussortierungen": [],
  "endauswertung": null
};

const GEBUEHR_FAKTOR = 0.947; // 5,3 % Gebühr auf die Auszahlung

// ---------- Reine Logik (auch in Node testbar) ----------

function runde2(x) { return Math.round(x * 100) / 100; }

function testtagFuer(datumStr, meta) {
  const start = new Date(meta.testStart + "T00:00:00+01:00");
  const d = new Date(datumStr + "T00:00:00+01:00");
  const tag = Math.round((d - start) / 86400000) + 1;
  return tag >= 1 && tag <= meta.testTage ? tag : null;
}

function scheinAbrechnen(schein) {
  // Setzt status/auszahlung/gewinn aus den Spiel-Status. Gibt den Schein zurück.
  const alleFertig = schein.spiele.every((s) => s.status === "gewonnen" || s.status === "verloren");
  if (!alleFertig) { schein.status = "offen"; schein.auszahlung = null; schein.gewinn = null; return schein; }
  const verloren = schein.spiele.some((s) => s.status === "verloren");
  if (verloren) {
    schein.status = "verloren";
    schein.auszahlung = 0;
    schein.gewinn = -schein.einsatz;
  } else {
    schein.status = "gewonnen";
    schein.auszahlung = runde2(schein.einsatz * schein.gesamtquote * GEBUEHR_FAKTOR);
    schein.gewinn = runde2(schein.auszahlung - schein.einsatz);
  }
  return schein;
}

function alleScheine(daten) {
  const liste = (daten.scheine || []).slice();
  if (daten.heute && Array.isArray(daten.heute.scheine)) liste.push(...daten.heute.scheine);
  return liste;
}

function statistik(daten) {
  const alle = alleScheine(daten);
  const abgerechnet = alle.filter((s) => s.status === "gewonnen" || s.status === "verloren");
  const gewonnen = abgerechnet.filter((s) => s.status === "gewonnen");
  const einsaetze = abgerechnet.reduce((a, s) => a + s.einsatz, 0);
  const gewinnGesamt = runde2(abgerechnet.reduce((a, s) => a + (s.gewinn || 0), 0));
  const tage = new Set(abgerechnet.map((s) => s.datum)).size;
  const schnittTag = tage > 0 ? runde2(gewinnGesamt / tage) : 0;
  const einsatzTag = tage > 0 ? einsaetze / tage : 0;
  const istProzent = einsatzTag > 0 ? runde2((schnittTag / einsatzTag) * 100) : 0;
  // Tagesziel „magische 30 %“: mindestens X von Y Scheinen pro Tag gewinnen.
  const zielGewonnen = daten.meta.zielGewonnenProTag || 3;
  const zielScheine = daten.meta.zielScheineProTag || 10;
  const proTag = {};
  for (const s of abgerechnet) {
    const t = (proTag[s.datum] = proTag[s.datum] || { gewonnen: 0 });
    if (s.status === "gewonnen") t.gewonnen++;
  }
  const tageZielErreicht = Object.values(proTag).filter((t) => t.gewonnen >= zielGewonnen).length;
  const gewonnenSchnitt = tage > 0 ? runde2(gewonnen.length / tage) : 0;
  return {
    scheineGesamt: alle.length,
    offen: alle.length - abgerechnet.length,
    abgerechnet: abgerechnet.length,
    gewonnen: gewonnen.length,
    verloren: abgerechnet.length - gewonnen.length,
    trefferquote: abgerechnet.length ? runde2((gewonnen.length / abgerechnet.length) * 100) : 0,
    einsaetzeGesamt: runde2(einsaetze),
    gewinnGesamt,
    tageMitAbrechnung: tage,
    schnittProTag: schnittTag,
    istProzentProTag: istProzent,
    zielProzentProTag: daten.meta.zielGewinnProTagProzent,
    zielGewonnenProTag: zielGewonnen,
    zielScheineProTag: zielScheine,
    gewonnenProTag: gewonnenSchnitt,
    tageZielErreicht
  };
}

function marktZaehler(daten) {
  // Je Wett-Art: Spiele gesamt/gewonnen/verloren, dazu "Schein-Zerstörer":
  // alleinigerZerstoerer = verlorene Scheine, bei denen genau dieses eine Spiel
  // das einzige verlorene war; beteiligt = verlorene Spiele auf verlorenen Scheinen.
  const map = {};
  for (const s of alleScheine(daten)) {
    if (s.status !== "gewonnen" && s.status !== "verloren") continue;
    const verloreneSpiele = s.spiele.filter((x) => x.status === "verloren");
    for (const sp of s.spiele) {
      if (sp.status !== "gewonnen" && sp.status !== "verloren") continue;
      const z = (map[sp.markt] = map[sp.markt] || { markt: sp.markt, spiele: 0, gewonnen: 0, verloren: 0, alleinigerZerstoerer: 0, beteiligt: 0 });
      z.spiele++;
      if (sp.status === "gewonnen") z.gewonnen++;
      else {
        z.verloren++;
        if (s.status === "verloren") {
          z.beteiligt++;
          if (verloreneSpiele.length === 1) z.alleinigerZerstoerer++;
        }
      }
    }
  }
  return Object.values(map).sort((a, b) => b.alleinigerZerstoerer - a.alleinigerZerstoerer || b.beteiligt - a.beteiligt);
}

function variantenZaehler(daten) {
  const map = {};
  for (const v of daten.varianten || []) {
    map[v.id] = { id: v.id, name: v.name, aktiv: v.aktiv, scheine: 0, gewonnen: 0, verloren: 0, offen: 0, netto: 0 };
  }
  for (const s of alleScheine(daten)) {
    const z = map[s.variante] || (map[s.variante] = { id: s.variante, name: s.varianteName || s.variante, aktiv: true, scheine: 0, gewonnen: 0, verloren: 0, offen: 0, netto: 0 });
    z.scheine++;
    if (s.status === "gewonnen") { z.gewonnen++; z.netto = runde2(z.netto + (s.gewinn || 0)); }
    else if (s.status === "verloren") { z.verloren++; z.netto = runde2(z.netto + (s.gewinn || 0)); }
    else z.offen++;
  }
  for (const z of Object.values(map)) {
    const ab = z.gewonnen + z.verloren;
    z.trefferquote = ab ? runde2((z.gewonnen / ab) * 100) : null;
  }
  return Object.values(map);
}

function aussortierVorschlaege(daten) {
  // Dokumentierte Regel für die Montags-Auswertung: Eine aktive Variante ist
  // Aussortier-Kandidat, wenn sie mindestens 5 abgerechnete Scheine hat und
  // ihre Trefferquote unter 30 % liegt. Ein Markt ist Kandidat, wenn er
  // mindestens 10 abgerechnete Spiele hat und mindestens 3-mal der alleinige
  // Schein-Zerstörer war. Die endgültige Entscheidung trifft der Wochen-Lauf
  // und trägt die Begründung in die Daten ein.
  const vorschlaege = [];
  for (const z of variantenZaehler(daten)) {
    const ab = z.gewonnen + z.verloren;
    if (z.aktiv && ab >= 5 && z.trefferquote !== null && z.trefferquote < 30) {
      vorschlaege.push({ art: "variante", id: z.id, name: z.name, grund: "Trefferquote " + z.trefferquote + " % bei " + ab + " abgerechneten Scheinen (unter 30 %)" });
    }
  }
  for (const z of marktZaehler(daten)) {
    if (z.spiele >= 10 && z.alleinigerZerstoerer >= 3) {
      vorschlaege.push({ art: "markt", id: z.markt, name: z.markt, grund: z.alleinigerZerstoerer + "-mal alleiniger Schein-Zerstörer bei " + z.spiele + " abgerechneten Spielen" });
    }
  }
  return vorschlaege;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { FALLBACK, GEBUEHR_FAKTOR, runde2, testtagFuer, scheinAbrechnen, alleScheine, statistik, marktZaehler, variantenZaehler, aussortierVorschlaege };
}

// ---------- Anzeige (nur im Browser) ----------

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const eur = (x) => (x > 0 ? "+" : "") + Number(x).toFixed(2).replace(".", ",") + " €";
  const eurNeutral = (x) => Number(x).toFixed(2).replace(".", ",") + " €";
  const quote = (q) => Number(q).toFixed(2).replace(".", ",");
  const datumDE = (d) => { const [j, m, t] = d.split("-"); return t + "." + m + "." + j; };

  let DATEN = FALLBACK;

  function statusZeile(s) {
    if (s.status === "gewonnen") return '<span class="badge gut">✅ gewonnen</span>';
    if (s.status === "verloren") return '<span class="badge schlecht">❌ verloren</span>';
    return '<span class="badge offen">⏳ noch nicht abgerechnet</span>';
  }

  function spieleHTML(s) {
    return s.spiele.map((sp) => {
      const icon = sp.status === "gewonnen" ? "✅" : sp.status === "verloren" ? "❌" : "⏳";
      const erg = sp.ergebnis ? ' · <span class="ergebnis">' + esc(sp.ergebnis) + "</span>" : "";
      const zeit = sp.anstoss ? new Date(sp.anstoss).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) + " Uhr · " : "";
      return '<div class="spiel-zeile"><span class="spiel-icon">' + icon + '</span><div><div class="spiel-name">' + esc(sp.spiel) + '</div>' +
        '<div class="spiel-meta">' + esc(zeit) + esc(sp.liga) + " · " + esc(sp.markt) + ": <strong>" + esc(sp.tipp) + "</strong> · Quote " + quote(sp.quote) + erg + "</div>" +
        '<div class="spiel-meta quelle">Quelle: ' + esc(sp.quoteQuelle || "Markt-Quote") + "</div></div></div>";
    }).join("");
  }

  function scheinKarte(s) {
    const gewinnZeile = s.status === "gewonnen" || s.status === "verloren"
      ? '<div class="schein-gewinn ' + (s.gewinn >= 0 ? "plus" : "minus") + '">' + (s.status === "gewonnen" ? "Gewinn " + eur(s.gewinn) + " (Auszahlung " + eurNeutral(s.auszahlung) + " nach 5,3 % Gebühr)" : "Verlust " + eur(s.gewinn)) + "</div>"
      : '<div class="schein-offen-hinweis">⏳ noch nicht abgerechnet</div>';
    return '<article class="karte schein"><button type="button" class="schein-kopf" data-aufklappen>' +
      '<span class="schein-titel">' + esc(s.varianteName) + "</span>" + statusZeile(s) +
      '<span class="schein-meta">Quote ' + quote(s.gesamtquote) + " · Einsatz " + eurNeutral(s.einsatz) + "</span></button>" +
      '<div class="schein-details" hidden>' + spieleHTML(s) +
      (s.begruendung ? '<p class="begruendung">' + esc(s.begruendung) + "</p>" : "") + gewinnZeile + "</div></article>";
  }

  function renderHeute() {
    const m = DATEN.meta;
    const heute = DATEN.heute || { scheine: [] };
    const tag = heute.testtag || testtagFuer(heute.datum || m.stand, m);
    $("test-info").innerHTML =
      '<div class="kennzahl gross"><span class="wert">Testtag ' + (tag || "–") + " von " + m.testTage + '</span><span class="name">Testzeitraum: ' + datumDE(m.testStart) + " – " + datumDE(m.testEnde) + " · Endauswertung am " + datumDE(m.endauswertungAm) + "</span></div>" +
      '<p class="zaehler">' + esc(m.hinweis) + "</p>" +
      (m.status === "beendet" ? '<p class="badge schlecht">Der Test ist beendet – die Endauswertung steht unten auf dieser Seite.</p>' : "");
    $("heute-datum").textContent = heute.datum ? "· " + datumDE(heute.datum) : "";
    $("heute-hinweis").textContent = heute.hinweis || "";
    $("heute-hinweis").hidden = !heute.hinweis;
    $("heute-scheine").innerHTML = (heute.scheine || []).map((s) => scheinKarte(s)).join("");
    $("heute-leer").hidden = (heute.scheine || []).length > 0;
    if (DATEN.endauswertung) {
      $("endauswertung-box").hidden = false;
      $("endauswertung-text").textContent = DATEN.endauswertung.text || "";
    }
  }

  function renderStatistik() {
    const st = statistik(DATEN);
    $("st-summen").innerHTML =
      '<div class="kennzahl"><span class="wert">' + st.scheineGesamt + '</span><span class="name">Scheine gesamt (davon ' + st.offen + ' offen)</span></div>' +
      '<div class="kennzahl"><span class="wert">' + st.gewonnen + " ✅ / " + st.verloren + ' ❌</span><span class="name">Gewonnen / Verloren</span></div>' +
      '<div class="kennzahl"><span class="wert">' + st.trefferquote.toFixed(0) + ' %</span><span class="name">Trefferquote</span></div>' +
      '<div class="kennzahl"><span class="wert">' + eurNeutral(st.einsaetzeGesamt) + '</span><span class="name">Einsätze gesamt (abgerechnet)</span></div>' +
      '<div class="kennzahl"><span class="wert ' + (st.gewinnGesamt >= 0 ? "plus" : "minus") + '">' + eur(st.gewinnGesamt) + '</span><span class="name">Gewinn / Verlust gesamt (netto)</span></div>' +
      '<div class="kennzahl"><span class="wert ' + (st.schnittProTag >= 0 ? "plus" : "minus") + '">' + eur(st.schnittProTag) + '</span><span class="name">Durchschnitt pro Tag (' + st.tageMitAbrechnung + ' Tage mit Abrechnung)</span></div>';
    $("ziel-anzeige").innerHTML =
      "<strong>Ziel von Chanti:</strong> Mindestens " + st.zielGewonnenProTag + " von " + st.zielScheineProTag + " Scheinen gewinnen (magische 30 %) – <strong>aktuell: " +
      (st.tageMitAbrechnung > 0
        ? "im Schnitt " + String(st.gewonnenProTag).replace(".", ",") + " gewonnene Scheine pro Tag · Ziel an " + st.tageZielErreicht + " von " + st.tageMitAbrechnung + " Tagen erreicht"
        : "noch keine Abrechnung – die erste kommt morgen früh um 09:00 Uhr") +
      "</strong>. Oberstes Gesetz: Gewinn erzielen ist das oberste Gesetz. " +
      "Das ist ein Ziel, kein Versprechen: Der Test zeigt ehrlich, was am Ende herauskommt.";
    const abgerechnet = alleScheine(DATEN)
      .filter((s) => s.status === "gewonnen" || s.status === "verloren")
      .sort((a, b) => (b.datum + String(b.id).padStart(4, "0")).localeCompare(a.datum + String(a.id).padStart(4, "0")));
    $("statistik-liste").innerHTML = abgerechnet.map((s) =>
      '<article class="karte schein"><button type="button" class="schein-kopf" data-aufklappen>' +
      '<span class="schein-titel">' + (s.status === "gewonnen" ? "✅" : "❌") + " " + esc(s.varianteName) + "</span>" +
      '<span class="schein-meta">' + datumDE(s.datum) + " · Quote " + quote(s.gesamtquote) + "</span></button>" +
      '<div class="schein-details" hidden>' + spieleHTML(s) +
      '<div class="schein-gewinn ' + (s.gewinn >= 0 ? "plus" : "minus") + '">' + (s.status === "gewonnen" ? "Gewinn " + eur(s.gewinn) + " (Auszahlung " + eurNeutral(s.auszahlung) + " nach 5,3 % Gebühr)" : "Verlust " + eur(s.gewinn)) + "</div>" +
      "</div></article>").join("");
    $("statistik-leer").hidden = abgerechnet.length > 0;
  }

  function renderVarianten() {
    const zaehler = variantenZaehler(DATEN);
    const perId = {};
    for (const z of zaehler) perId[z.id] = z;
    const aktiv = (DATEN.varianten || []).filter((v) => v.aktiv);
    const raus = (DATEN.varianten || []).filter((v) => !v.aktiv);
    $("varianten-aktiv").innerHTML = aktiv.map((v) => {
      const z = perId[v.id] || { scheine: 0, gewonnen: 0, verloren: 0, netto: 0, trefferquote: null };
      return '<article class="karte"><h3>' + esc(v.name) + '</h3><p class="zaehler">' + esc(v.beschreibung) + "</p>" +
        '<p class="variante-zahlen">Scheine: ' + z.scheine + " · ✅ " + z.gewonnen + " · ❌ " + z.verloren +
        (z.trefferquote !== null ? " · Trefferquote " + z.trefferquote.toFixed(0) + " %" : "") +
        ' · Netto: <span class="' + (z.netto >= 0 ? "plus" : "minus") + '">' + eur(z.netto) + "</span></p></article>";
    }).join("") || '<p class="leer">Keine aktiven Varianten.</p>';
    $("varianten-raus-titel").hidden = raus.length === 0;
    const rausBox = $("varianten-raus");
    rausBox.hidden = raus.length === 0;
    rausBox.innerHTML = raus.map((v) =>
      '<article class="karte"><h3>' + esc(v.name) + '</h3><p class="zaehler">Ausgesortiert am ' + (v.ausgesortiertAm ? datumDE(v.ausgesortiertAm) : "–") + "</p>" +
      '<p class="begruendung">' + esc(v.begruendung || "") + "</p></article>").join("");
    const mz = marktZaehler(DATEN);
    $("markt-tabelle").innerHTML = mz.length ? '<table class="tabelle"><thead><tr><th>Wett-Art</th><th>Spiele</th><th>✅</th><th>❌</th><th>Alleiniger Schein-Zerstörer</th><th>An verlorenen Scheinen beteiligt</th></tr></thead><tbody>' +
      mz.map((z) => "<tr><td>" + esc(z.markt) + "</td><td>" + z.spiele + "</td><td>" + z.gewonnen + "</td><td>" + z.verloren + "</td><td>" + z.alleinigerZerstoerer + "</td><td>" + z.beteiligt + "</td></tr>").join("") + "</tbody></table>"
      : '<p class="leer">Noch keine abgerechneten Spiele – die Zähler füllen sich ab der ersten Abrechnung morgen früh.</p>';
  }

  function render() { renderHeute(); renderStatistik(); renderVarianten(); }

  document.addEventListener("click", (e) => {
    const kopf = e.target.closest("[data-aufklappen]");
    if (kopf) {
      const details = kopf.parentElement.querySelector(".schein-details");
      if (details) details.hidden = !details.hidden;
      return;
    }
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("aktiv", b === tabBtn));
      document.querySelectorAll(".tab").forEach((t) => { t.hidden = t.id !== "tab-" + tabBtn.dataset.tab; });
    }
  });

  fetch("analyse.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
    .then((d) => { DATEN = d; render(); })
    .catch(() => { DATEN = FALLBACK; render(); });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}
