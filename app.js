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
    "hinweis": "Testtag 2 (Montag) – um 16:20 Uhr ERNEUT NEU GEBAUT nach Chanties Streuungs-Regel vom 28.12.2026 (16:10 Uhr): verschiedene Varianten UND verschiedene Spiele, nicht auf wenige Spiele konzentrieren. Kompletter Neu-Scan (Flashscore-Tagesfeed und ESPN): 120 Spiele am 28.12. weltweit, davon 25 mit Anstoß nach 16:10 Uhr in 12 Wettbewerben. Genutzt werden jetzt 17 verschiedene Spiele aus 7 Wettbewerben (Primeira Liga 3, Ägypten Premier League 2, Première Division Mali 3, GFA League Gambia 4, Liga Alef North 1, Liga Alef South 2, dazu 2 mexikanische Vereins-Freundschaftsspiele) – kein Spiel kommt in mehr als 2 der 10 Scheine vor, kein Schein hat mehr als 4 Spiele. Ehrlich zu den Ausnahmen: Die fünf 16:30-Spiele (Elfenbeinküste Ligue 1 ×2, Katar QSL Cup ×2, Liga Alef South ×1) waren vor der Veröffentlichung bereits angepfiffen bzw. nicht mehr rechtzeitig vor Anstoß veröffentlichbar und bleiben deshalb außen vor – nicht wegen fehlender Fakten, die Tabellen lagen vor. Das Sudan-Spiel Al Taqadom – Al Merreikh Port Sudan (angeblich 17:00 Uhr) wurde nicht bespielt, weil die Anstoßzeit widersprüchlich gemeldet war (14:00 Uhr UTC bei zwei Portalen gegen 16:00 Uhr UTC bei Flashscore) – ein möglicherweise schon laufendes Spiel wird nicht gesetzt. Die englische Baller League (2 Spiele) ist kein normaler Ligafußball und bleibt wie bisher außen vor. Quoten: 10 der 31 Einzelquoten sind echte Markt-Quoten (Primeira Liga und Ägypten, u. a. Bet365, GTbets, Matchbook, Smarkets). Die übrigen 21 Quoten sind Markt-Schätzungen (eigene Berechnung) aus Tabellen, Form und Modell-Wahrscheinlichkeiten der Prognose-Portale, weil für Mali, Gambia, die Liga Alef und die Freundschaftsspiele keine Buchmacher-Quoten auffindbar sind – jede Schätzung ist am Spiel gekennzeichnet und in der Begründung je Schein erklärt. Die Anstoßzeiten aller 17 genutzten Spiele wurden vor der Veröffentlichung erneut geprüft und lagen alle noch in der Zukunft (17:00 bis 22:00 Uhr). Einsatz 5,00 € je Schein. Keine Aussortierung heute: Die erste Wochen-Auswertung ist erst am Montag, 04.01.2027.",
    "scheine": [
      {
        "id": 31,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "tor",
        "varianteName": "Tor-Variante",
        "einsatz": 5,
        "gesamtquote": 5.26,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Maccabi Ironi Ashdod – Hapoel Azor",
            "liga": "Liga Alef South (Israel)",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.95,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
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
        "begruendung": "Tor-Signale aus drei Wettbewerben: Maccabi Ironi Ashdod war in der Vorsaison mit 37:35 Toren in 21 Spielen die torreichste Mannschaft der Liga Alef South, Hapoel Azor steht laufend bei 23:18 Toren – Über 2,5 als Markt-Schätzung. Al Ahly kommt mit Modell-xG 1,93, der Markt sieht Über 2,5 Tore bei 1,90 (Bet365). In Tijuana erwarten die Prognose-Modelle rund 3,2 Tore – Markt-Schätzung, weil kein Buchmacher das Freundschaftsspiel führt. Quellen: Flashscore, verdict.football, TipsKick, Liga-Alef-Tabellen (xgoalspro, golmetro).",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 32,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "favoriten",
        "varianteName": "Favoriten-Mix",
        "einsatz": 5,
        "gesamtquote": 5.87,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Djoliba AC – AS Bakaridjan",
            "liga": "Première Division (Mali)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Djoliba AC",
            "quote": 1.5,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Stade Malien – AS Kayes",
            "liga": "Première Division (Mali)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Stade Malien",
            "quote": 1.45,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Bombada FC – Hawks FC",
            "liga": "GFA League (Gambia)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Bombada FC",
            "quote": 1.9,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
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
          }
        ],
        "begruendung": "Vier Favoriten aus vier Wettbewerben: Djoliba (2. in Mali, 17 Punkte, zu Hause 4-1-0 mit 9:2 Toren, Prognose-Modell 63 % Heimsieg) gegen Bakaridjan (9., 9 Punkte). Stade Malien ist Tabellenführer und ungeschlagen (5-3-0, 13:4 Tore) gegen AS Kayes aus der unteren Tabellenhälfte. Bombada war Vorsaison-Vierter in Gambia (44 Punkte) gegen die Hawks (13., 33 Punkte), ein Modell-Portal sieht Bombada bei 1,91. Al Ahly ist klarer Markt-Favorit (Bet365 1,42). Drei der vier Quoten sind Markt-Schätzungen (eigene Berechnung), weil für Mali und Gambia keine Buchmacher-Quoten auffindbar sind. Quellen: Flashscore, scoreprob, Winning Arena, Global Sports Archive, TipsKick.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 33,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "btts",
        "varianteName": "Beide-treffen-Variante",
        "einsatz": 5,
        "gesamtquote": 5.83,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Maccabi Ironi Ashdod – Hapoel Azor",
            "liga": "Liga Alef South (Israel)",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.85,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Stade Malien – AS Kayes",
            "liga": "Première Division (Mali)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Nein",
            "quote": 1.8,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "CS Bamako – Afrique Football Élite",
            "liga": "Première Division (Mali)",
            "anstoss": "2026-12-28T19:30:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Nein",
            "quote": 1.75,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Ashdod traf in der Vorsaison selbst fast immer und kassierte fast immer (37:35 Tore in 21 Spielen) – Beide Teams treffen: Ja. Stade Malien kassierte in 8 Spielen nur 4 Gegentore und AS Kayes ist offensiv schwach – Nein. CS Bamako erzielte nur 5 Tore in 7 Spielen, Foot Élite steht bei 9:9 Toren – auch hier Nein. Alle drei Quoten sind Markt-Schätzungen (eigene Berechnung), für diese Ligen sind keine Buchmacher-Quoten auffindbar. Quellen: Flashscore, Tabellen Mali und Liga Alef (Winning Arena, golmetro, live4sport).",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 34,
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
        "begruendung": "Halbzeit-Märkte aus der Primeira Liga mit echten Quoten (GTbets über die Odds API): Braga führt gegen Marítimo regelmäßig schon zur Pause, Porto startet gegen Nacional druckvoll (über 1,5 Tore in der 1. Halbzeit), und bei Gil Vicente – Arouca fällt fast immer ein früher Treffer (über 0,5 Tore in der 1. Halbzeit). Quellen: Odds API (GTbets), Flashscore.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 35,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "doppelte-chance",
        "varianteName": "Doppelte-Chance-Variante",
        "einsatz": 5,
        "gesamtquote": 4.77,
        "status": "offen",
        "spiele": [
          {
            "spiel": "CS Bamako – Afrique Football Élite",
            "liga": "Première Division (Mali)",
            "anstoss": "2026-12-28T19:30:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Afrique Football Élite oder Unentschieden",
            "quote": 1.55,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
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
          },
          {
            "spiel": "Ironi Nesher – Hapoel Beit Shean",
            "liga": "Liga Alef North (Israel)",
            "anstoss": "2026-12-28T19:35:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Ironi Nesher oder Unentschieden",
            "quote": 1.38,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Hart Academy – Dutch Lions",
            "liga": "GFA League (Gambia)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Dutch Lions oder Unentschieden",
            "quote": 1.55,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Vier doppelte Chancen aus vier Wettbewerben: Foot Élite (8., 9 Punkte, Form W D L D D) ist beim Zwölften CS Bamako (6 Punkte, nur 1 Sieg) mindestens gleichauf. Petrojet ist in Ägypten auswärts stabil (echte Markt-Quote, Bet365 1,44). Ironi Nesher ist in der laufenden Liga-Alef-North-Saison Vierter (9-2-3, 40:17 Tore) und heimstark. Die Dutch Lions starteten in Gambia mit einem 3:0-Sieg, Hart Academy war Vorsaison nur Achter. Drei der vier Quoten sind Markt-Schätzungen (eigene Berechnung). Die Gesamtquote bleibt ehrlich unter 5,00, weil doppelte Chancen in den Kleinstligen niedrig quotiert sind. Quellen: Flashscore, nerdytips, Global Sports Archive, TipSavanna.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 36,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "sieg-tore",
        "varianteName": "Sieg-und-Tore-Variante",
        "einsatz": 5,
        "gesamtquote": 5.4,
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
            "spiel": "Club Tijuana – Puebla FC",
            "liga": "Vereins-Freundschaftsspiel",
            "anstoss": "2026-12-28T22:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Club Tijuana",
            "quote": 1.6,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Braga ist bei Marítimo klarer Favorit (Smarkets 1,67; 13 Tore in den letzten 6 Spielen gegen Marítimos löchrige Abwehr). Porto zerlegt Nacional regelmäßig – über 3,5 Tore (Matchbook 2,02). Tijuana ist im Freundschaftsspiel gegen Puebla laut mehreren Prognose-Modellen der klare Favorit; die Sieg-Quote ist eine Markt-Schätzung (eigene Berechnung), weil kein Buchmacher das Spiel führt. Quellen: Odds API, Matchbook, Modell-Portale, Flashscore.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 37,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "unter",
        "varianteName": "Unter-Variante",
        "einsatz": 5,
        "gesamtquote": 4.81,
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
            "spiel": "Gil Vicente – FC Arouca",
            "liga": "Primeira Liga",
            "anstoss": "2026-12-28T19:45:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.8,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Hart Academy – Dutch Lions",
            "liga": "GFA League (Gambia)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.65,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Drei torarme Paarungen: El Qanah – Petrojet ist in Ägypten ein klassisches Unter-Spiel (Bet365 1,62). Gil Vicente – Arouca endete zuletzt fast immer knapp (Matchbook 1,80). Die GFA League in Gambia ist extrem torarm (in der Vorsaison hatten die meisten Teams 10 bis 15 Unentschieden in 30 Spielen, viele 0:0 und 1:0) – Unter 2,5 Tore als Markt-Schätzung (eigene Berechnung). Quellen: Flashscore, TipSavanna, Matchbook, Global Sports Archive.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 38,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "remis-schutz",
        "varianteName": "Remis-Schutz-Variante",
        "einsatz": 5,
        "gesamtquote": 4.97,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Necaxa – Atlético Morelia",
            "liga": "Vereins-Freundschaftsspiel",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg Necaxa",
            "quote": 1.7,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Colley Stars – BST Galaxy",
            "liga": "GFA League (Gambia)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg BST Galaxy",
            "quote": 1.5,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Maccabi Yavne – Hapoel Mahane Yehuda",
            "liga": "Liga Alef South (Israel)",
            "anstoss": "2026-12-28T19:40:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg Maccabi Yavne",
            "quote": 1.95,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Drei Sieg-Tipps mit Remis-Schutz (bei Unentschieden Geld zurück): Necaxa (Liga MX, erste Liga) ist gegen den Zweitliga-Meister Atlético Morelia laut Power-Ratings Favorit (Modell 49 % Heimsieg) – Freundschaftsspiel, daher mit Schutz. BST Galaxy startete in Gambia mit einem 2:0-Sieg und war Vorsaison Siebter, Colley Stars ist Aufsteiger und begann mit 0:0. Maccabi Yavne war Vorsaison-Vierter der Liga Alef South (36 Punkte, 42:28 Tore) und spielt zu Hause. Alle drei Quoten sind Markt-Schätzungen (eigene Berechnung), für diese Spiele führt kein Buchmacher Quoten. Quellen: Flashscore, ESPN, Footy Ferret, Global Sports Archive, xgoalspro.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 39,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "risiko",
        "varianteName": "Risiko-Variante",
        "einsatz": 5,
        "gesamtquote": 5.79,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Ironi Nesher – Hapoel Beit Shean",
            "liga": "Liga Alef North (Israel)",
            "anstoss": "2026-12-28T19:35:00+01:00",
            "markt": "Unentschieden",
            "tipp": "Unentschieden",
            "quote": 3.05,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Bombada FC – Hawks FC",
            "liga": "GFA League (Gambia)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Bombada FC",
            "quote": 1.9,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Risiko-Schein mit zwei Schätz-Quoten: Hapoel Beit Shean ist defensivstark (laufend nur 10 Gegentore in 14 Spielen) und remislastig (5 Unentschieden), Ironi Nesher zu Hause zwar stark, aber Beit Shean ist schwer zu schlagen – das Unentschieden ist hier der Wert-Tipp. Dazu Bombada als Favorit in Gambia (Vorsaison-Vierter gegen den Dreizehnten, Modell-Portal 1,91). Beide Quoten sind Markt-Schätzungen (eigene Berechnung). Quellen: nerdytips, Flashscore, Global Sports Archive, soccerprob.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 40,
        "datum": "2026-12-28",
        "testtag": 2,
        "variante": "mix",
        "varianteName": "Bunter Mix",
        "einsatz": 5,
        "gesamtquote": 5.65,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Necaxa – Atlético Morelia",
            "liga": "Vereins-Freundschaftsspiel",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Necaxa",
            "quote": 1.95,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Maccabi Yavne – Hapoel Mahane Yehuda",
            "liga": "Liga Alef South (Israel)",
            "anstoss": "2026-12-28T19:40:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Maccabi Yavne oder Unentschieden",
            "quote": 1.45,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Kanifing East – Brikama United",
            "liga": "GFA League (Gambia)",
            "anstoss": "2026-12-28T17:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Brikama United",
            "quote": 2.0,
            "quoteQuelle": "Markt-Schätzung (eigene Berechnung)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Mix aus drei Wettbewerben, alle Quoten als Markt-Schätzungen (eigene Berechnung): Necaxa als Erstligist gegen Morelia (Modell 49 % Heimsieg). Maccabi Yavne verliert zu Hause selten (Vorsaison 10-6-6, Platz 4) – doppelte Chance 1X. Brikama United startete in Gambia mit einem 3:1-Sieg und war Vorsaison Fünfter, Kanifing East ist neu in der ersten Liga. Quellen: Footy Ferret, Flashscore, xgoalspro, Global Sports Archive.",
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
