"use strict";

// Chanti's Wettlounge – Analyse-Wetten (Neubau, Version 1.0)
// Reine Anzeige-App: keine Anmeldung, keine eigenen Scheine.
// Daten: analyse.json (FALLBACK unten ist eine exakte Kopie davon).

const FALLBACK = {
  "meta": {
    "app": "Chanti's Wettlounge",
    "system": "Analyse-Wetten",
    "version": "1.0",
    "stand": "2027-01-02",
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
    "datum": "2027-01-02",
    "testtag": 7,
    "hinweis": "Testtag 7 (Samstag) – Abrechnung Tag 6: 3 von 10 Scheinen gewonnen (Favoriten-Mix, Halbzeit-Variante, Sieg-und-Tore-Variante), Tagesziel (mindestens 3 von 10) erreicht, Tages-Netto +7,20 €, Gesamtstand −2,44 €. Spielplan heute weltweit: 83 Spiele in 18 Wettbewerben (Quelle: FotScore-Tagesübersicht; dazu kommen in anderen Übersichten weitere unterklassige und Jugend-Spiele). Betano-Pool nach dem verschärften Nachweis-Standard: 25 geprüfte Spiele, bei denen Betano.de in der Buchmacherliste von OddsPortal für genau dieses Spiel steht (Nachweis je Quote im Feld quoteQuelle, geprüft heute Morgen im Live-Browser, für alle Märkte inklusive Doppelte Chance, Draw No Bet und Halbzeit) – Premier League, La Liga, Serie A, Ligue 1, Primeira Liga und schottische Premiership. Streuung: 22 der 25 Betano-Spiele werden genutzt, kein Spiel steht in mehr als 2 Scheinen, verschiedene Märkte je Spiel; ungenutzt bleiben Dundee FC – Dundee United, Falkirk – Hibernian und Motherwell – St Johnstone. Heute wieder alle 10 Varianten mit je einem Schein. Ziel-Quote 5,00 wird ehrlich nicht von jedem Schein erreicht (Spanne 3,97 bis 5,37). Einsatz 5,00 € je Schein. Keine Aussortierung: Heute ist kein Montag, die erste Wochen-Auswertung ist am Montag, 04.01.2027.",
    "scheine": [
      {
        "id": 88,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "tor",
        "varianteName": "Tor-Variante",
        "einsatz": 5,
        "gesamtquote": 4.81,
        "status": "offen",
        "begruendung": "Tor-Fakten: Brighton hat 37 Tore erzielt (Torverhältnis +25) und trifft auf Manchester United mit 35 Gegentoren, das auswärts noch sieglos ist (0 Siege, 3 Unentschieden, 6 Niederlagen). Tabellenführer Arsenal empfängt Schlusslicht Ipswich (39 Gegentore). Coventry steht bei einem Torverhältnis von −21, Brentford hat 32 Tore erzielt.",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Brighton & Hove Albion – Manchester United",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T13:30:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.5,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Arsenal – Ipswich Town",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.44,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Liverpool – Coventry City",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.35,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Brentford – Crystal Palace",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.65,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 89,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "favoriten",
        "varianteName": "Favoriten-Mix",
        "einsatz": 5,
        "gesamtquote": 5.15,
        "status": "offen",
        "begruendung": "Tabellen-Favoriten: Arsenal ist Erster (41 Punkte, nur 1 Niederlage) gegen den Letzten Ipswich (13 Punkte). Liverpool (Fünfter, 33 Punkte) gegen Coventry (17., 16 Punkte). Barcelona ist Erster (51 Punkte, 17 Siege, 71 Tore) bei Espanyol (10., 21 Punkte). Roma ist Vierter (33 Punkte, 41:17 Tore). Lazio ist Tabellenführer und noch ungeschlagen (13 Siege, 3 Unentschieden) bei Fiorentina (17., nur 12 Punkte).",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Arsenal – Ipswich Town",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Arsenal",
            "quote": 1.17,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Liverpool – Coventry City",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Liverpool",
            "quote": 1.25,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Espanyol – FC Barcelona",
            "liga": "La Liga (Spanien)",
            "anstoss": "2027-01-02T21:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg FC Barcelona",
            "quote": 1.21,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "AS Roma – Frosinone",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T18:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg AS Roma",
            "quote": 1.44,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Fiorentina – Lazio",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T15:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Lazio",
            "quote": 2.02,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 90,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "btts",
        "varianteName": "Beide-treffen-Variante",
        "einsatz": 5,
        "gesamtquote": 5.13,
        "status": "offen",
        "begruendung": "Beide-treffen-Märkte in vier torreichen Paarungen: Brighton (37 Tore) gegen Manchester United (25 Tore, aber 35 Gegentore), Bournemouth gegen Aston Villa (33 Tore), Fiorentina gegen Lazio (40 Tore) und Brest gegen Marseille – in allen vier Spielen ist „Ja“ bei Betano der favorisierte Ausgang (Quoten 1,47 bis 1,55). Für diese Ligen liegen keine verlässlichen öffentlichen xG-Werte je Spiel vor; genutzt werden Tor-Bilanzen und Tabellenstände.",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Brighton & Hove Albion – Manchester United",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T13:30:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.47,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Bournemouth – Aston Villa",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T18:30:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.5,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Fiorentina – Lazio",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T15:00:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.5,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Brest – Olympique Marseille",
            "liga": "Ligue 1 (Frankreich)",
            "anstoss": "2027-01-02T17:00:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.55,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 91,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "halbzeit",
        "varianteName": "Halbzeit-Variante",
        "einsatz": 5,
        "gesamtquote": 4.68,
        "status": "offen",
        "begruendung": "Halbzeit-Führung der Favoriten: Roma (Vierter, 41:17 Tore) gegen Frosinone, Barcelona (71 Tore in 18 Spielen) bei Espanyol und Heart of Midlothian als klarer Betano-Favorit (Sieg-Quote 1,33) gegen Kilmarnock. Halbzeit-Märkte sind erfahrungsgemäß der unsicherste Teil dieses Scheins.",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "AS Roma – Frosinone",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T18:00:00+01:00",
            "markt": "Halbzeit-Ergebnis",
            "tipp": "Sieg AS Roma zur Halbzeit",
            "quote": 1.8,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Espanyol – FC Barcelona",
            "liga": "La Liga (Spanien)",
            "anstoss": "2027-01-02T21:00:00+01:00",
            "markt": "Halbzeit-Ergebnis",
            "tipp": "Sieg FC Barcelona zur Halbzeit",
            "quote": 1.53,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Heart of Midlothian – Kilmarnock",
            "liga": "Premiership (Schottland)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Halbzeit-Ergebnis",
            "tipp": "Sieg Heart of Midlothian zur Halbzeit",
            "quote": 1.7,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 92,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "doppelte-chance",
        "varianteName": "Doppelte-Chance-Variante",
        "einsatz": 5,
        "gesamtquote": 4.86,
        "status": "offen",
        "begruendung": "Doppelte Chance in engen Spielen: Rayo ist zu Hause unbequem und Atlético (Dritter) schwankte zuletzt in der Form (Sieg, Niederlage, Niederlage, Unentschieden, Sieg). Cagliari – Genua ist bei Betano fast völlig ausgeglichen (2,72 zu 2,85), ebenso das Valencia-Derby Levante – Valencia (2,75 zu 2,67) – dort schützt X2 den leichten Auswärts-Favoriten.",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Rayo Vallecano – Atlético Madrid",
            "liga": "La Liga (Spanien)",
            "anstoss": "2027-01-02T14:00:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Rayo Vallecano oder Unentschieden",
            "quote": 2.22,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Cagliari – Genua",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T12:30:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Cagliari oder Unentschieden",
            "quote": 1.44,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Levante – FC Valencia",
            "liga": "La Liga (Spanien)",
            "anstoss": "2027-01-02T16:15:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "FC Valencia oder Unentschieden",
            "quote": 1.52,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 93,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "sieg-tore",
        "varianteName": "Sieg-und-Tore-Variante",
        "einsatz": 5,
        "gesamtquote": 5.37,
        "status": "offen",
        "begruendung": "Sieg plus Tore: Toulouse ist gegen Angers der klare Heim-Favorit (Betano 1,52). Dazu zwei Tor-Märkte: das Derby Monaco – Nice (Über 2,5 bei 1,75) und Torino – Venezia, wo die Über-Linie mit 2,02 am höchsten dieser Auswahl bezahlt wird – das ist der Risiko-Teil des Scheins.",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Toulouse – Angers",
            "liga": "Ligue 1 (Frankreich)",
            "anstoss": "2027-01-02T21:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Toulouse",
            "quote": 1.52,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Monaco – Nice",
            "liga": "Ligue 1 (Frankreich)",
            "anstoss": "2027-01-02T21:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.75,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Torino – Venezia",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T15:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 2.02,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 94,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "unter",
        "varianteName": "Unter-Variante",
        "einsatz": 5,
        "gesamtquote": 4.09,
        "status": "offen",
        "begruendung": "Unter-Linien bei torarmen Teams: Sunderland hat mit 16 Toren die schwächste Offensive dieser Auswahl, Nottingham Forest (19 Tore) trifft auf Fulham (16 Tore, Tabellen-18.). Bei Cagliari – Genua ist Unter 2,5 bei Betano klar favorisiert (1,53 gegenüber 2,45 für Über).",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Sunderland – Hull City",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.5,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Nottingham Forest – Fulham",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.78,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Cagliari – Genua",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T12:30:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.53,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 95,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "remis-schutz",
        "varianteName": "Remis-Schutz-Variante",
        "einsatz": 5,
        "gesamtquote": 5.12,
        "status": "offen",
        "begruendung": "Fünf Favoriten mit Remis-Schutz (bei Unentschieden zählt das Spiel mit Quote 1,00): Real Sociedad als Heim-Favorit, Atlético (Dritter) bei Rayo, AC Milan (Dritter, 35 Punkte) bei Monza, Brentford (Sechster, 29 Punkte) gegen Crystal Palace (19., 13 Punkte) und Marseille als Auswärts-Favorit bei Brest. Weil die Draw-No-Bet-Quoten niedrig sind, braucht dieser Schein ehrlich fünf Spiele, um in die Nähe der Ziel-Quote zu kommen.",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Real Sociedad – Osasuna",
            "liga": "La Liga (Spanien)",
            "anstoss": "2027-01-02T18:30:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg Real Sociedad (bei Remis Geld zurück)",
            "quote": 1.28,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Rayo Vallecano – Atlético Madrid",
            "liga": "La Liga (Spanien)",
            "anstoss": "2027-01-02T14:00:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg Atlético Madrid (bei Remis Geld zurück)",
            "quote": 1.3,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Monza – AC Milan",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T20:45:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg AC Milan (bei Remis Geld zurück)",
            "quote": 1.4,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Brentford – Crystal Palace",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg Brentford (bei Remis Geld zurück)",
            "quote": 1.22,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Brest – Olympique Marseille",
            "liga": "Ligue 1 (Frankreich)",
            "anstoss": "2027-01-02T17:00:00+01:00",
            "markt": "Sieg (bei Remis Geld zurück)",
            "tipp": "Sieg Olympique Marseille (bei Remis Geld zurück)",
            "quote": 1.8,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 96,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "risiko",
        "varianteName": "Risiko-Variante",
        "einsatz": 5,
        "gesamtquote": 3.97,
        "status": "offen",
        "begruendung": "Risiko-Teil ist das Unentschieden im Valencia-Derby: Levante und Valencia sind bei Betano fast gleichauf (2,75 zu 2,67), ein Remis ist dort ein realistisches Szenario. Abgesichert wird mit Nottingham Forest oder Unentschieden – Fulham ist Tabellen-18. mit nur 13 Punkten. Ein Remis-Tipp bleibt der unsicherste Teil des Tages.",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Levante – FC Valencia",
            "liga": "La Liga (Spanien)",
            "anstoss": "2027-01-02T16:15:00+01:00",
            "markt": "Unentschieden",
            "tipp": "Unentschieden",
            "quote": 3.2,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Nottingham Forest – Fulham",
            "liga": "Premier League (England)",
            "anstoss": "2027-01-02T16:00:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Nottingham Forest oder Unentschieden",
            "quote": 1.24,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
      },
      {
        "id": 97,
        "datum": "2027-01-02",
        "testtag": 7,
        "variante": "mix",
        "varianteName": "Bunter Mix",
        "einsatz": 5,
        "gesamtquote": 4.59,
        "status": "offen",
        "begruendung": "Mix aus drei Heim- und Auswärts-Favoriten: Sporting CP ist gegen Santa Clara der klarste Favorit dieser Auswahl (Betano 1,37), AC Milan ist Dritter der Serie A (35 Punkte) und spielt bei Monza, und Lorient ist gegen Auxerre der Heim-Favorit (1,72).",
        "auszahlung": null,
        "gewinn": null,
        "spiele": [
          {
            "spiel": "Sporting CP – Santa Clara",
            "liga": "Primeira Liga (Portugal)",
            "anstoss": "2027-01-02T21:30:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Sporting CP",
            "quote": 1.37,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Monza – AC Milan",
            "liga": "Serie A (Italien)",
            "anstoss": "2027-01-02T20:45:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg AC Milan",
            "quote": 1.95,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Lorient – Auxerre",
            "liga": "Ligue 1 (Frankreich)",
            "anstoss": "2027-01-02T21:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg Lorient",
            "quote": 1.72,
            "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 02.01.2027)",
            "status": "offen",
            "ergebnis": null
          }
        ]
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
    },
    {
      "id": 41,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "tor",
      "varianteName": "Tor-Variante",
      "einsatz": 5,
      "gesamtquote": 5.26,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "CS Marítimo – SC Braga",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.83,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "verloren",
          "ergebnis": "0:2"
        },
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 2.1,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "verloren",
          "ergebnis": "1:1"
        },
        {
          "spiel": "FC Porto – CD Nacional",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T21:45:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.37,
          "quoteQuelle": "Betano (über Tipara geprüft)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        }
      ],
      "begruendung": "Drei Tor-Märkte mit Betano-Quoten: Marítimo – SC Braga: Modell-xG 1,36 zu 2,20 (TipsKick), Braga mit 13 Toren in den letzten 6 Spielen. Gil Vicente – FC Arouca: völlig ausgeglichene Tor-Linie bei Betano (Über 2,5 zu 2,10, Unter zu 1,78) – in 9 der letzten 20 Spiele beider Teams wurde die Über-Linie geknackt. FC Porto – CD Nacional: Porto mit 18 Toren in 7 Heimspielen (alle gewonnen), erwartete Tore gesamt über 3 – Über 2,5 zu 1,37. Korrektur 17:40 Uhr: Ironi Nesher (gibt es bei Betano nicht) und Maccabi Ironi Ashdod (Betano-Angebot nicht belegbar) wurden entfernt und durch die Gil-Vicente- und Porto-Tor-Märkte ersetzt. Quellen: SingleBet, Tipara, TipsKick.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 42,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "favoriten",
      "varianteName": "Favoriten-Mix",
      "einsatz": 5,
      "gesamtquote": 3.09,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "CS Marítimo – SC Braga",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg SC Braga",
          "quote": 1.65,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "0:2"
        },
        {
          "spiel": "Maccabi Yavne – Hapoel Mahane Yehuda",
          "liga": "Liga Alef South (Israel)",
          "anstoss": "2026-12-28T19:40:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Maccabi Yavne",
          "quote": 1.67,
          "quoteQuelle": "Betano (über OddsFilter geprüft)",
          "status": "gewonnen",
          "ergebnis": "2:0"
        },
        {
          "spiel": "FC Porto – CD Nacional",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T21:45:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Porto",
          "quote": 1.12,
          "quoteQuelle": "Betano (über Tipara geprüft)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        }
      ],
      "begruendung": "Die drei klarsten Favoriten des Betano-Abends: Braga ist bei Marítimo Favorit (bessere Form: 3 Siege aus den letzten 6 Spielen gegen 1; 6 der letzten 10 direkten Duelle gewonnen; keine Ausfälle gemeldet). Maccabi Yavne ist zu Hause Favorit gegen Hapoel Mahane Yehuda (Betano um 1,62 bis 1,67; zusätzlich über OddSmith belegt). FC Porto ist gegen Nacional der größte Favorit des Abends (Betano 1,12; alle 7 Heimspiele gewonnen, 18:4 Tore). Korrektur 17:40 Uhr: Ironi Nesher wurde durch den Porto-Sieg ersetzt – Chanti hat in seiner Betano-App geprüft: Ironi Nesher gibt es bei Betano nicht. Quellen: SingleBet, OddsFilter, Tipara.",
      "auszahlung": 14.63,
      "gewinn": 9.63
    },
    {
      "id": 43,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "btts",
      "varianteName": "Beide-treffen-Variante",
      "einsatz": 5,
      "gesamtquote": 5.12,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "CS Marítimo – SC Braga",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:00:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.83,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "verloren",
          "ergebnis": "0:2"
        },
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.83,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        },
        {
          "spiel": "FC Porto – CD Nacional",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T21:45:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Nein",
          "quote": 1.53,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "verloren",
          "ergebnis": "3:1"
        }
      ],
      "begruendung": "Marítimo trifft zu Hause regelmäßig (Modell-xG 1,36) und Braga fast immer – beide Teams treffen ist plausibel. Gil Vicente – FC Arouca: Das Modell erwartet 3,22 Tore gesamt und eine BTTS-Wahrscheinlichkeit von 64 % (PredictLix). Gegen CD Nacional bleibt Porto zu Hause meist ohne Gegentor (alle 7 Heimspiele gewonnen, 18:4 Tore) – deshalb dort „Nein“. Quellen: SingleBet, PredictLix, TipsKick.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 44,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "halbzeit",
      "varianteName": "Halbzeit-Variante",
      "einsatz": 5,
      "gesamtquote": 4.15,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "CS Marítimo – SC Braga",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:00:00+01:00",
          "markt": "Halbzeit-Sieg",
          "tipp": "Sieg SC Braga zur Halbzeit",
          "quote": 2.18,
          "quoteQuelle": "Betano (über SkorGol geprüft)",
          "status": "verloren",
          "ergebnis": "0:2"
        },
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Über Tore 1. Halbzeit",
          "tipp": "Unter 1,5 Tore in der 1. Halbzeit",
          "quote": 1.42,
          "quoteQuelle": "Betano (über PredictLix geprüft)",
          "status": "verloren",
          "ergebnis": "1:1"
        },
        {
          "spiel": "FC Porto – CD Nacional",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T21:45:00+01:00",
          "markt": "Halbzeit-Sieg",
          "tipp": "Sieg FC Porto zur Halbzeit",
          "quote": 1.34,
          "quoteQuelle": "Betano (über SkorGol geprüft)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        }
      ],
      "begruendung": "Braga startet auswärts druckvoll und führt gegen Marítimo oft schon zur Pause (Betano-Halbzeitquote 2,18 über SkorGol). Gil Vicente – FC Arouca beginnt erfahrungsgemäß verhalten (Modell: Unter 1,5 Tore in der 1. Halbzeit bei 66 % Wahrscheinlichkeit, PredictLix). Porto führt gegen Nacional meist schon zur Pause (alle 7 Heimspiele gewonnen). Die Gesamtquote bleibt mit 4,15 ehrlich unter der Ziel-Quote 5,00 – mehr Halbzeit-Märkte gibt der Betano-Pool heute nicht her. Quellen: SkorGol, PredictLix (jeweils Betano-Preise).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 45,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "doppelte-chance",
      "varianteName": "Doppelte-Chance-Variante",
      "einsatz": 5,
      "gesamtquote": 4.13,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "CS Marítimo – SC Braga",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:00:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "CS Marítimo oder Unentschieden",
          "quote": 2.32,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "verloren",
          "ergebnis": "0:2"
        },
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "FC Arouca oder Unentschieden",
          "quote": 1.78,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Zwei Doppelte-Chance-Absicherungen: Marítimo ist zu Hause unbequem – Braga gewann zwar 6 der letzten 10 Duelle, verlor aber auch 3 davon; 1X zu 2,32. Bei Gil Vicente – FC Arouca spricht die direkte Bilanz klar gegen den Heimfavoriten: Gil Vicente gewann keines der letzten 10 Duelle (5 Arouca-Siege, 5 Unentschieden); X2 zu 1,78. Nur zwei Spiele, weil die Vergleichsportale für die übrigen Betano-Spiele des Tages keine Doppelte-Chance-Preise von Betano ausweisen; Gesamtquote ehrlich 4,13 statt 5,00. Quellen: SingleBet, TipsKick.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 46,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "sieg-tore",
      "varianteName": "Sieg-und-Tore-Variante",
      "einsatz": 5,
      "gesamtquote": 5.65,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "CS Marítimo – SC Braga",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg SC Braga",
          "quote": 1.65,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "0:2"
        },
        {
          "spiel": "FC Porto – CD Nacional",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T21:45:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 3,5 Tore",
          "quote": 1.88,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        },
        {
          "spiel": "Maccabi Yavne – Hapoel Mahane Yehuda",
          "liga": "Liga Alef South (Israel)",
          "anstoss": "2026-12-28T19:40:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.82,
          "quoteQuelle": "Betano (über OddsFilter geprüft)",
          "status": "verloren",
          "ergebnis": "2:0"
        }
      ],
      "begruendung": "Sieg plus Tore aus drei Spielen: Braga ist bei Marítimo Favorit (Form und direkte Duelle klar pro Braga, keine Ausfälle). Porto erzielte in den letzten 6 Spielen 15 Tore und gewann alle 7 Heimspiele (18:4 Tore) – gegen Nacional sind über 3,5 Tore drin. Maccabi Yavne – Hapoel Mahane Yehuda: Betano setzt Über/Unter 2,5 völlig ausgeglichen bei 1,82/1,82 an, Yavne traf in den letzten 10 Spielen 14-mal. Quellen: SingleBet, OddsFilter, TipsKick.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 47,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "unter",
      "varianteName": "Unter-Variante",
      "einsatz": 5,
      "gesamtquote": 4.92,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "CS Bamako – Afrique Football Élite",
          "liga": "Première Division (Mali)",
          "anstoss": "2026-12-28T19:30:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.52,
          "quoteQuelle": "Betano (über OddsFilter geprüft)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        },
        {
          "spiel": "Maccabi Yavne – Hapoel Mahane Yehuda",
          "liga": "Liga Alef South (Israel)",
          "anstoss": "2026-12-28T19:40:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.82,
          "quoteQuelle": "Betano (über OddsFilter geprüft)",
          "status": "gewonnen",
          "ergebnis": "2:0"
        },
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.78,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Drei torarme Paarungen: CS Bamako erzielte in 7 Spielen nur 5 Tore (erwartete Tore gesamt 2,2; Tabellen-12. gegen den 8.). Maccabi Yavne – Hapoel Mahane Yehuda hat mit 2,0 erwarteten Toren (letzte 5 Spiele) den niedrigsten Wert des Abends. Gil Vicente – FC Arouca: Modell-xG nur 1,27 zu 0,98 (TipsKick), die direkten Duelle enden oft knapp. Quellen: OddsFilter, SingleBet, TipsKick.",
      "auszahlung": 23.3,
      "gewinn": 18.3
    },
    {
      "id": 48,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "remis-schutz",
      "varianteName": "Remis-Schutz-Variante",
      "einsatz": 5,
      "gesamtquote": 1.26,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg FC Arouca (bei Remis Geld zurück)",
          "quote": 2.55,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        },
        {
          "spiel": "CS Marítimo – SC Braga",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:00:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg SC Braga (bei Remis Geld zurück)",
          "quote": 1.26,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "0:2"
        }
      ],
      "begruendung": "Remis-Schutz über Draw No Bet: Arouca verlor keines der letzten 10 Duelle gegen Gil Vicente (5 Siege, 5 Unentschieden) – Sieg Arouca mit Geld-zurück-Absicherung bei Unentschieden zu 2,55. Braga ist bei Marítimo Favorit, die Absicherung kostet Quote (1,26). Mehr Draw-No-Bet-Preise von Betano weisen die Vergleichsportale für heute nicht aus – die Gesamtquote bleibt deshalb ehrlich bei 3,21 statt 5,00. Quellen: SingleBet, TipsKick. Abrechnung: Das Draw-No-Bet-Spiel FC Arouca endete unentschieden (Push) und zählt mit Quote 1,00 – die Gesamtquote wurde ehrlich von 3,21 auf 1,26 korrigiert.",
      "auszahlung": 5.97,
      "gewinn": 0.97
    },
    {
      "id": 49,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "risiko",
      "varianteName": "Risiko-Variante",
      "einsatz": 5,
      "gesamtquote": 3.7,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Arouca",
          "quote": 3.7,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "verloren",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Der Risiko-Schein setzt gegen den Markt: Gil Vicente ist bei Betano Favorit (2,10), aber die direkte Bilanz spricht eine andere Sprache – Gil Vicente gewann keines der letzten 10 Duelle gegen Arouca (5 Arouca-Siege, 5 Unentschieden), das letzte Duell endete 1:3 für Arouca. Auswärtssieg Arouca zu 3,70 als einzelner Risiko-Tipp. Quellen: SingleBet, TipsKick.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 50,
      "datum": "2026-12-28",
      "testtag": 2,
      "variante": "mix",
      "varianteName": "Bunter Mix",
      "einsatz": 5,
      "gesamtquote": 4.49,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "CS Bamako – Afrique Football Élite",
          "liga": "Première Division (Mali)",
          "anstoss": "2026-12-28T19:30:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg CS Bamako",
          "quote": 2.27,
          "quoteQuelle": "Betano (über OddSmith geprüft)",
          "status": "verloren",
          "ergebnis": "1:1"
        },
        {
          "spiel": "Gil Vicente – FC Arouca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T19:45:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Gil Vicente oder Unentschieden",
          "quote": 1.3,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        },
        {
          "spiel": "FC Porto – CD Nacional",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-28T21:45:00+01:00",
          "markt": "Über Tore",
          "tipp": "FC Porto über 2,5 Tore (Team-Tore)",
          "quote": 1.52,
          "quoteQuelle": "Betano (über SingleBet geprüft)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        }
      ],
      "begruendung": "Gemischte Märkte aus drei Spielen: CS Bamako ist gegen Afrique Football Élite der Heimfavorit (Betano 2,27; zusätzlich über OddSmith mit Betano-Zeile belegt; die Modelle sehen Bamako leicht vorn). Porto trifft zu Hause fast immer mehrfach (18 Tore in 7 Heimspielen) – über 2,5 Team-Tore zu 1,52. Gil Vicente oder Unentschieden sichert das formstarke Heimteam ab (4 Siege aus den letzten 6 Spielen) – trotz der schwachen direkten Bilanz gegen Arouca. Korrektur 17:40 Uhr: Der Ashdod-Sieg wurde durch den Bamako-Sieg ersetzt, weil ein Betano-Angebot für Maccabi Ironi Ashdod nicht belegbar war (nur OddsFilter, kein zweites Portal). Quellen: OddSmith, SingleBet, TipsKick.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 51,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "tor",
      "varianteName": "Tor-Variante",
      "einsatz": 5,
      "gesamtquote": 5,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Birmingham City – Cardiff City",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T21:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.39,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:4"
        },
        {
          "spiel": "FC Southampton – West Ham United",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T21:15:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.57,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "0:3"
        },
        {
          "spiel": "FC Everton – Manchester City",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-29T21:15:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 1,5 Tore",
          "quote": 1.2,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:0"
        },
        {
          "spiel": "FC Burnley – Lincoln City",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.91,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "1:0"
        }
      ],
      "begruendung": "Vier Tor-Märkte mit Betano-Quoten: Birmingham – Cardiff hat die höchste Torerwartung des englischen Tages (3,54, Lightspeed) und Über 1,5 Tore in 100 % der letzten 10 Spiele. Southampton ist zu Hause seit 5+ Spielen ungeschlagen (Torerwartung 3,25). Everton – Man City: City mit Haaland (16 Saisontore) – schon Über 1,5 Tore ist dort fast Pflichtprogramm, dazu Burnley – Lincoln mit ausgeglichener Über-Linie (1,91/1,87). Quellen: OddsPortal (Betano.de-Zeile), Lightspeed Stats.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 52,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "favoriten",
      "varianteName": "Favoriten-Mix",
      "einsatz": 5,
      "gesamtquote": 5.37,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "FC Everton – Manchester City",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-29T21:15:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Manchester City",
          "quote": 1.65,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:0"
        },
        {
          "spiel": "Norwich City – Charlton Athletic",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Norwich City",
          "quote": 1.57,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:0"
        },
        {
          "spiel": "West Bromwich Albion – Preston North End",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg West Bromwich Albion",
          "quote": 1.44,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:6"
        },
        {
          "spiel": "MC Alger – JS Saoura",
          "liga": "Ligue 1 (Algerien)",
          "anstoss": "2026-12-29T20:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg MC Alger",
          "quote": 1.44,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "3:3"
        }
      ],
      "begruendung": "Die vier klarsten Favoriten des Betano-Tages: Man City (2., Haaland 16 Tore, in 6 Liga-Spielen in Folge getroffen) bei Everton (7 Liga-Spiele sieglos, zuletzt 0:2 zu Hause; Grealish gegen seinen Stammklub nicht spielberechtigt). Norwich (1,57), West Brom (1,44) und MC Alger (1,44) sind zu Hause jeweils deutliche Favoriten – ehrlich vermerkt: MC Alger verlor vor 4 Tagen das Derby 0:2, Saoura gewann zuletzt 4:1. Quellen: OddsPortal (Betano.de-Zeile), Sports Mole, Foot Africa.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 53,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "btts",
      "varianteName": "Beide-treffen-Variante",
      "einsatz": 5,
      "gesamtquote": 4.16,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Birmingham City – Cardiff City",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T21:00:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.34,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:4"
        },
        {
          "spiel": "FC Southampton – West Ham United",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T21:15:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.5,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:3"
        },
        {
          "spiel": "Modern Sport – Al Masry",
          "liga": "Premier League (Ägypten)",
          "anstoss": "2026-12-29T19:00:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 2.07,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:0"
        }
      ],
      "begruendung": "Birmingham – Cardiff: Tageshöchstwert Torerwartung 3,54, Betano setzt Beide treffen: Ja bei nur 1,34 an. Southampton – West Ham ist bei Betano völlig offen (2,57/2,55) mit Über-Linie 1,57 – beide treffen ist plausibel. Modern Sport – Al Masry: Masry kann mit einem Sieg bis auf einen Punkt an Modern Sport heranrücken – beide Teams müssen spielen. Quellen: OddsPortal (Betano.de-Zeile), Lightspeed Stats, Foot Africa.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 54,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "halbzeit",
      "varianteName": "Halbzeit-Variante",
      "einsatz": 5,
      "gesamtquote": 5.13,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "SL Benfica – Sporting CP",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-29T21:45:00+01:00",
          "markt": "Halbzeit-Ergebnis",
          "tipp": "Sieg SL Benfica zur Halbzeit",
          "quote": 2.12,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        },
        {
          "spiel": "West Bromwich Albion – Preston North End",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Halbzeit-Ergebnis",
          "tipp": "Unentschieden zur Halbzeit",
          "quote": 2.42,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:6"
        }
      ],
      "begruendung": "Lissabon-Derby: Benfica ist zu Hause ungeschlagen (6 Siege, 1 Unentschieden), kommt mit 8 Liga-Siegen in Folge und führt seine Heimspiele früh – Halbzeit-Sieg zu 2,12. West Brom – Preston beginnt erfahrungsgemäß verhalten: Halbzeit-Unentschieden zu 2,42 als Gegenpol. Quellen: OddsPortal (Betano.de-Zeile), Tagesvorschauen (Bueon/Lightspeed).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 55,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "doppelte-chance",
      "varianteName": "Doppelte-Chance-Variante",
      "einsatz": 5,
      "gesamtquote": 4.15,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Hull City – Leeds United",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-29T20:30:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Hull City oder Unentschieden",
          "quote": 1.95,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:5"
        },
        {
          "spiel": "Tottenham Hotspur – Brighton & Hove Albion",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-29T20:30:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Brighton & Hove Albion oder Unentschieden",
          "quote": 1.37,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        },
        {
          "spiel": "AFC Wrexham – Blackburn Rovers",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T19:00:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "AFC Wrexham oder Unentschieden",
          "quote": 1.22,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:1"
        },
        {
          "spiel": "Norwich City – Charlton Athletic",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Norwich City oder Unentschieden",
          "quote": 1.18,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:0"
        },
        {
          "spiel": "MC Alger – JS Saoura",
          "liga": "Ligue 1 (Algerien)",
          "anstoss": "2026-12-29T20:00:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "MC Alger oder Unentschieden",
          "quote": 1.08,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:3"
        }
      ],
      "begruendung": "Fünf Absicherungen: Hull ist zu Hause seit 9 Spielen ungeschlagen (davon 6 Unentschieden) – 1X zu 1,95 gegen Leeds. Brighton ist seit 7 Spielen ungeschlagen, stellt den besten Angriff (36 Tore) und die beste Abwehr (11 Gegentore) – X2 bei Tottenham zu 1,37. Dazu die Heimfavoriten Wrexham, Norwich und MC Alger jeweils mit Remis-Schutz. Die Gesamtquote bleibt ehrlich bei 4,15 – kleine DC-Quoten geben nicht mehr her. Quellen: OddsPortal (Betano.de-Zeile), GoalMath, Foot Africa.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 56,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "sieg-tore",
      "varianteName": "Sieg-und-Tore-Variante",
      "einsatz": 5,
      "gesamtquote": 4.7,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Hull City – Leeds United",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-29T20:30:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Leeds United",
          "quote": 1.88,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "0:5"
        },
        {
          "spiel": "Modern Sport – Al Masry",
          "liga": "Premier League (Ägypten)",
          "anstoss": "2026-12-29T19:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 2.5,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:0"
        }
      ],
      "begruendung": "Sieg plus Tore: Leeds ist bei Hull Favorit (1,88), auch wenn Hull zu Hause seit 9 Spielen ungeschlagen ist – ein Leeds-Sieg würde Hull in der Tabelle hinter sich lassen, Leeds muss also liefern. Modern Sport – Al Masry ist ein direktes Verfolgerduell (Masry bis auf 1 Punkt heran) – Über 2,5 Tore zu 2,50. Quellen: OddsPortal (Betano.de-Zeile), Foot Africa.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 57,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "unter",
      "varianteName": "Unter-Variante",
      "einsatz": 5,
      "gesamtquote": 4.06,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Casa Pia AC – FC Famalicão",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-29T19:45:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.72,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "2:2"
        },
        {
          "spiel": "ZED FC – Smouha",
          "liga": "Premier League (Ägypten)",
          "anstoss": "2026-12-29T19:00:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.35,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:0"
        },
        {
          "spiel": "Bristol City – Stoke City",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.75,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:3"
        }
      ],
      "begruendung": "Drei torarme Paarungen: Casa Pia hat in 15 Liga-Spielen nur 10 Tore erzielt – Unter 2,5 zu 1,72. Bei ZED – Smouha setzt Betano die Über-Linie mit 2,95 sehr hoch an (Unter nur 1,35) – der Markt erwartet ein zähes Spiel, ein Smouha-Sieg würde Smouha an ZED vorbeiziehen lassen. Bristol City – Stoke: Unter 2,5 zu 1,75 bei ausgeglichener Über-Linie. Quellen: OddsPortal (Betano.de-Zeile), Foot Africa.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 58,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "remis-schutz",
      "varianteName": "Remis-Schutz-Variante",
      "einsatz": 5,
      "gesamtquote": 3.8,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "SL Benfica – Sporting CP",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-29T21:45:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg SL Benfica (bei Remis Geld zurück)",
          "quote": 1.3,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        },
        {
          "spiel": "AFC Wrexham – Blackburn Rovers",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T19:00:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg AFC Wrexham (bei Remis Geld zurück)",
          "quote": 1.33,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "verloren",
          "ergebnis": "0:1"
        },
        {
          "spiel": "Tottenham Hotspur – Brighton & Hove Albion",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-29T20:30:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Tottenham Hotspur (bei Remis Geld zurück)",
          "quote": 2.2,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ],
      "begruendung": "Remis-Schutz über Draw No Bet: Benfica (8 Liga-Siege in Folge, heim ungeschlagen) gegen Sporting abgesichert zu 1,30. Wrexham als Heimfavorit gegen Blackburn zu 1,33. Tottenham ist zu Hause seit 6 Spielen ungeschlagen, trifft aber auf das formstarke Brighton (7 Spiele ungeschlagen) – deshalb dort der Schutz statt des reinen Siegs, zu 2,20. Bei Unentschieden zählt das jeweilige Spiel mit Quote 1,00. Quellen: OddsPortal (Betano.de-Zeile), Lightspeed Stats.",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 59,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "risiko",
      "varianteName": "Risiko-Variante",
      "einsatz": 5,
      "gesamtquote": 3.3,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "Casa Pia AC – FC Famalicão",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-29T19:45:00+01:00",
          "markt": "Unentschieden",
          "tipp": "Unentschieden",
          "quote": 3.3,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:2"
        }
      ],
      "begruendung": "Bewusster Risiko-Einzeltipp: Casa Pia – Famalicão ist bei Betano fast ausgeglichen (2,85/3,30/2,52), und Casa Pia ist mit nur 10 Toren in 15 Spielen das torärmste Team der Liga – ein zähes Unentschieden ist das Gegen-Szenario zum knappen Famalicão-Favoriten. Die Quote bleibt ehrlich bei 3,30 statt der Ziel-Quote 5,00. Quellen: OddsPortal (Betano.de-Zeile), Foot Africa.",
      "auszahlung": 15.63,
      "gewinn": 10.63
    },
    {
      "id": 60,
      "datum": "2026-12-29",
      "testtag": 3,
      "variante": "mix",
      "varianteName": "Bunter Mix",
      "einsatz": 5,
      "gesamtquote": 4.32,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "FC Burnley – Lincoln City",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Burnley",
          "quote": 2.3,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:0"
        },
        {
          "spiel": "Bristol City – Stoke City",
          "liga": "Championship (England)",
          "anstoss": "2026-12-29T20:45:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Nein",
          "quote": 1.88,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 29.12.2026)",
          "status": "gewonnen",
          "ergebnis": "0:3"
        }
      ],
      "begruendung": "Mix aus den übrigen starken Signalen: Burnley ist zu Hause Favorit gegen Lincoln City (Sieg 2,30). Bristol City – Stoke ist ein enges, eher torarmes Duell (Unter-Linie ausgeglichen) – Beide Teams treffen: Nein zu 1,88. Quellen: OddsPortal (Betano.de-Zeile).",
      "auszahlung": 20.46,
      "gewinn": 15.46
    },
    {
      "id": 61,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "tor",
      "varianteName": "Tor-Variante",
      "einsatz": 5,
      "gesamtquote": 4.64,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "Aston Villa – FC Liverpool",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T21:15:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.45,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:5"
        },
        {
          "spiel": "Maccabi Tel Aviv – Hapoel Be'er Sheva",
          "liga": "Ligat Ha'al (Israel)",
          "anstoss": "2026-12-30T19:30:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.47,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        },
        {
          "spiel": "Coventry City – FC Brentford",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.6,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:3"
        },
        {
          "spiel": "Rangers – FC Dundee",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-30T20:45:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.36,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:0"
        }
      ],
      "begruendung": "Vier Über-Märkte mit belegten Betano-Quoten: Aston Villa – Liverpool hat die klarste Über-Linie des Tages (Betano Über 1,45 zu Unter 2,70), Maccabi Tel Aviv – Hapoel Be'er Sheva ähnlich (1,47 zu 2,50). Coventry – Brentford (1,60) und Rangers – Dundee (1,36, Rangers klarer Favorit mit Sieg-Quote 1,15) ergänzen. Quellen: OddsPortal (Betano.de-Zeile je Spiel), Spielplan-Scan.",
      "auszahlung": 21.97,
      "gewinn": 16.97
    },
    {
      "id": 62,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "favoriten",
      "varianteName": "Favoriten-Mix",
      "einsatz": 5,
      "gesamtquote": 4.73,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "Fulham – FC Arsenal",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Arsenal",
          "quote": 1.57,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:2"
        },
        {
          "spiel": "Ipswich Town – FC Chelsea",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T21:15:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg FC Chelsea",
          "quote": 1.72,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "0:4"
        },
        {
          "spiel": "Hibernian – St Mirren",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-30T20:45:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Hibernian",
          "quote": 1.75,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:0"
        }
      ],
      "begruendung": "Die drei tragfähigsten Auswärts- bzw. Heimfavoriten aus dem belegten Pool: Arsenal bei Fulham (1,57), Chelsea bei Ipswich (1,72) und Hibernian zu Hause gegen St Mirren (1,75). Rangers (1,15) und Celtic (1,55) geben als Einzelquoten zu wenig für diese Variante her. Quellen: OddsPortal (Betano.de-Zeile je Spiel).",
      "auszahlung": 22.4,
      "gewinn": 17.4
    },
    {
      "id": 63,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "btts",
      "varianteName": "Beide-treffen-Variante",
      "einsatz": 5,
      "gesamtquote": 5.31,
      "status": "gewonnen",
      "spiele": [
        {
          "spiel": "Aston Villa – FC Liverpool",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T21:15:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.38,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:5"
        },
        {
          "spiel": "Newcastle United – Nottingham Forest",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.65,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:2"
        },
        {
          "spiel": "Estoril – Alverca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-30T21:15:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.62,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        },
        {
          "spiel": "Maccabi Tel Aviv – Hapoel Be'er Sheva",
          "liga": "Ligat Ha'al (Israel)",
          "anstoss": "2026-12-30T19:30:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.44,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        }
      ],
      "begruendung": "Beide-treffen-Quoten von Betano sind bei Villa – Liverpool (1,38) und Maccabi Tel Aviv (1,44) auffällig kurz – der Markt erwartet dort Tore auf beiden Seiten. Newcastle – Forest (1,65) und Estoril – Alverca (1,62) sind ausgeglichene Paarungen mit Trefferpotenzial beidseitig. Quellen: OddsPortal (Betano.de-Zeile je Spiel).",
      "auszahlung": 25.14,
      "gewinn": 20.14
    },
    {
      "id": 64,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "halbzeit",
      "varianteName": "Halbzeit-Variante",
      "einsatz": 5,
      "gesamtquote": 4.24,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Manchester United – Sunderland",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Halbzeit-Ergebnis",
          "tipp": "Sieg Manchester United zur Halbzeit",
          "quote": 2.12,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:0"
        },
        {
          "spiel": "Dundee United – Celtic Glasgow",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-30T20:45:00+01:00",
          "markt": "Halbzeit-Ergebnis",
          "tipp": "Sieg Celtic Glasgow zur Halbzeit",
          "quote": 2,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "1:2"
        }
      ],
      "begruendung": "Halbzeit-Märkte wurden für vier Spiele gesondert bei Betano belegt (OddsPortal-Zusatzmärkte): Manchester United führt gegen Sunderland zur Halbzeit zu 2,12, Celtic bei Dundee United zu 2,00 – beide Favoriten mit früher Führung als Szenario. Nur zwei Spiele, weil nur für diese vier Spiele Halbzeit-Betano-Quoten belegt sind und die übrigen beiden (Fulham, Rangers) schon in anderen Varianten an der Wiederverwendungs-Grenze stehen. Quellen: OddsPortal (Betano.de-Zeile, Halbzeit-Markt).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 65,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "doppelte-chance",
      "varianteName": "Doppelte-Chance-Variante",
      "einsatz": 5,
      "gesamtquote": 5.85,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Fulham – FC Arsenal",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Fulham oder Unentschieden",
          "quote": 2.47,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "1:2"
        },
        {
          "spiel": "Manchester United – Sunderland",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Sunderland oder Unentschieden",
          "quote": 2.37,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "2:0"
        }
      ],
      "begruendung": "Doppelte Chance nur aus den vier gesondert belegten Spielen: Fulham ist zu Hause gegen Arsenal der Außenseiter mit Schutz (1X zu 2,47), Sunderland bei Manchester United ebenso (X2 zu 2,37). Ehrlich: Das sind Außenseiter-Absicherungen, keine Favoriten-Quoten – die belegten DC-Quoten der Favoriten (z. B. Arsenal X2 1,16) geben für diese Variante nichts her. Quellen: OddsPortal (Betano.de-Zeile, Doppelte-Chance-Markt).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 66,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "sieg-tore",
      "varianteName": "Sieg-und-Tore-Variante",
      "einsatz": 5,
      "gesamtquote": 4.85,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Estoril – Alverca",
          "liga": "Primeira Liga (Portugal)",
          "anstoss": "2026-12-30T21:15:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Estoril",
          "quote": 2.62,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "1:1"
        },
        {
          "spiel": "Newcastle United – Nottingham Forest",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.85,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:2"
        }
      ],
      "begruendung": "Sieg plus Tore: Estoril ist gegen Alverca leichter Heimfavorit (2,62) in einem ausgeglichenen portugiesischen Duell, dazu Über 2,5 Tore bei Newcastle – Forest (1,85), wo Betano die Über-Linie leicht favorisiert. Quellen: OddsPortal (Betano.de-Zeile je Spiel).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 67,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "unter",
      "varianteName": "Unter-Variante",
      "einsatz": 5,
      "gesamtquote": 4.35,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Crystal Palace – AFC Bournemouth",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 2.12,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "0:2"
        },
        {
          "spiel": "Ipswich Town – FC Chelsea",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T21:15:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 2.05,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "0:4"
        }
      ],
      "begruendung": "Zwei Unter-Märkte als Gegenpol zu den vielen Über-Linien des Tages: Crystal Palace – Bournemouth Unter 2,5 zu 2,12 und Ipswich – Chelsea Unter 2,5 zu 2,05 – bei beiden setzt Betano die Unter-Seite über 2,00 an, ein torärmeres Szenario ist dort eingepreist. Nur zwei Spiele, weil die übrigen Unter-Quoten des Pools (z. B. Villa – Liverpool 2,70) mit den Über-Scheinen desselben Spiels kollidieren würden. Quellen: OddsPortal (Betano.de-Zeile je Spiel).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 68,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "remis-schutz",
      "varianteName": "Remis-Schutz-Variante",
      "einsatz": 5,
      "gesamtquote": 4.02,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Dundee United – Celtic Glasgow",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-30T20:45:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Dundee United (bei Remis Geld zurück)",
          "quote": 3.9,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "1:2"
        },
        {
          "spiel": "Rangers – FC Dundee",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-30T20:45:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Rangers (bei Remis Geld zurück)",
          "quote": 1.03,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "3:0"
        }
      ],
      "begruendung": "Remis-Schutz über Draw No Bet – nur für vier Spiele belegt: Dundee United zu Hause gegen Celtic per DNB zu 3,90 ist die einzige belegte Schutz-Quote mit Substanz, dazu der klare Favorit Rangers per DNB zu 1,03 als Anker. Bei Unentschieden zählt das jeweilige Spiel mit Quote 1,00. Die Gesamtquote bleibt ehrlich bei 4,02. Quellen: OddsPortal (Betano.de-Zeile, Draw-No-Bet-Markt).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 69,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "risiko",
      "varianteName": "Risiko-Variante",
      "einsatz": 5,
      "gesamtquote": 4.25,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Coventry City – FC Brentford",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Unentschieden",
          "tipp": "Unentschieden",
          "quote": 4.25,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "1:3"
        }
      ],
      "begruendung": "Bewusster Risiko-Einzeltipp: Coventry – Brentford ist bei Betano mit 4,55 / 4,25 / 1,75 ungewöhnlich aufgestellt – die Remis-Quote 4,25 ist die höchste des englischen Abends und das Gegen-Szenario zum klaren Brentford-Favoriten. Die Quote bleibt ehrlich bei 4,25 statt der Ziel-Quote 5,00. Quellen: OddsPortal (Betano.de-Zeile).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 70,
      "datum": "2026-12-30",
      "testtag": 4,
      "variante": "mix",
      "varianteName": "Bunter Mix",
      "einsatz": 5,
      "gesamtquote": 3.27,
      "status": "verloren",
      "spiele": [
        {
          "spiel": "Hibernian – St Mirren",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-30T20:45:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.62,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "verloren",
          "ergebnis": "1:0"
        },
        {
          "spiel": "Crystal Palace – AFC Bournemouth",
          "liga": "Premier League (England)",
          "anstoss": "2026-12-30T20:30:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg AFC Bournemouth",
          "quote": 2.02,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 30.12.2026)",
          "status": "gewonnen",
          "ergebnis": "0:2"
        }
      ],
      "begruendung": "Mix aus den übrigen belegten Signalen: Hibernian – St Mirren Beide treffen Ja (1,62) und Bournemouth als Auswärtsfavorit bei Crystal Palace (2,02). Nur zwei Spiele, weil alle 12 belegten Spiele sonst an der Grenze von höchstens 2 Scheinen je Spiel stehen – die Gesamtquote bleibt ehrlich bei 3,27. Quellen: OddsPortal (Betano.de-Zeile je Spiel).",
      "auszahlung": 0,
      "gewinn": -5
    },
    {
      "id": 71,
      "datum": "2026-12-31",
      "testtag": 5,
      "variante": "tor",
      "varianteName": "Tor-Variante",
      "einsatz": 5,
      "gesamtquote": 4.2,
      "status": "gewonnen",
      "begruendung": "Drei Saudi-Spiele mit hohen Tor-Schnitten: Al Khlood (27:32 Tore in 16 Spielen) und Al Hazem (22:31) kassieren beide viele Gegentore, Al Ettifaq – Al Fayha bringt 22:25 gegen 22:28 mit, Al Ittihad stellt mit 31 Toren die stärkste Offensive dieser Auswahl. Für diese kleineren Ligen liegen keine verlässlichen öffentlichen xG-Werte vor; genutzt werden Tor-Schnitte und Tabellenstände (Quellen: Ligatabellen/Formübersichten, OddsPortal-Betano-Zeile).",
      "auszahlung": 19.89,
      "gewinn": 14.89,
      "spiele": [
        {
          "spiel": "Al Khlood – Al Hazem",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T16:10:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.65,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:3"
        },
        {
          "spiel": "Al Ettifaq – Al Fayha",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T14:10:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.62,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Al Ittihad – Al Taawoun",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T18:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.57,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:2"
        }
      ]
    },
    {
      "id": 72,
      "datum": "2026-12-31",
      "testtag": 5,
      "variante": "favoriten",
      "varianteName": "Favoriten-Mix",
      "einsatz": 5,
      "gesamtquote": 5.66,
      "status": "verloren",
      "begruendung": "Tabellen-Favoriten: Al Ittihad ist Fünfter (33 Punkte, nur 1 Niederlage in 16 Spielen) gegen den Sechzehnten Al Taawoun (12 Punkte, erst 11 Tore). Zakho ist bei Al Karkh Auswärtsfavorit (Betano 1,91). Al Ettifaq (9., 22 Punkte) steht klar vor Al Fayha (12., 15 Punkte), hat aber eine wacklige Form – das ist das größte Risiko dieses Scheins.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Al Ittihad – Al Taawoun",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T18:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Al Ittihad",
          "quote": 1.52,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "2:2"
        },
        {
          "spiel": "Al Karkh – Zakho",
          "liga": "Stars League (Irak)",
          "anstoss": "2026-12-31T12:15:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Zakho",
          "quote": 1.91,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:2"
        },
        {
          "spiel": "Al Ettifaq – Al Fayha",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T14:10:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Al Ettifaq",
          "quote": 1.95,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        }
      ]
    },
    {
      "id": 73,
      "datum": "2026-12-31",
      "testtag": 5,
      "variante": "btts",
      "varianteName": "Beide-treffen-Variante",
      "einsatz": 5,
      "gesamtquote": 4.58,
      "status": "verloren",
      "begruendung": "Beide-treffen-Märkte in torreichen Paarungen: Al Khlood und Al Hazem treffen regelmäßig, kassieren aber auch viel (Tor-Schnitte 27:32 und 22:31); Al Ettifaq – Al Fayha ähnlich offen (22:25 gegen 22:28). Felgueiras (Zweitligist) empfängt im Pokal den Erstligisten Estrela – Pokal-Heimspiel mit Treffern auf beiden Seiten ist die Annahme, abgesichert ist hier nichts.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Al Khlood – Al Hazem",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T16:10:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.53,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:3"
        },
        {
          "spiel": "Al Ettifaq – Al Fayha",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T14:10:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.55,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "FC Felgueiras 1932 – Estrela Amadora",
          "liga": "Taça de Portugal (Portugal)",
          "anstoss": "2026-12-31T12:00:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.93,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "2:0"
        }
      ]
    },
    {
      "id": 74,
      "datum": "2026-12-31",
      "testtag": 5,
      "variante": "sieg-tore",
      "varianteName": "Sieg-und-Tore-Variante",
      "einsatz": 5,
      "gesamtquote": 4.64,
      "status": "verloren",
      "begruendung": "Al Khlood ist formstark (zuletzt W-D-D-W-W in der Formübersicht, 8. mit 23 Punkten) gegen Al Hazem (14., 13 Punkte, Form L-L-W-L-L). Felgueiras – Estrela als Pokalspiel mit Über-Linie. The New Saints sind Tabellenführer (59 Punkte aus 21 Spielen, 19-2-0) gegen den sieglosen Letzten Holywell (3 Punkte, 0-3-18; erstes Duell 6:1 für TNS) – die Sieg-Quote 1,01 trägt kaum zur Gesamtquote bei und wird ehrlich so benannt.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Al Khlood – Al Hazem",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T16:10:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Al Khlood",
          "quote": 2.07,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "1:3"
        },
        {
          "spiel": "FC Felgueiras 1932 – Estrela Amadora",
          "liga": "Taça de Portugal (Portugal)",
          "anstoss": "2026-12-31T12:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 2.22,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "2:0"
        },
        {
          "spiel": "The New Saints – Holywell Town",
          "liga": "Cymru Premier (Wales)",
          "anstoss": "2026-12-31T13:30:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg The New Saints",
          "quote": 1.01,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "4:1"
        }
      ]
    },
    {
      "id": 75,
      "datum": "2026-12-31",
      "testtag": 5,
      "variante": "unter",
      "varianteName": "Unter-Variante",
      "einsatz": 5,
      "gesamtquote": 3.64,
      "status": "verloren",
      "begruendung": "Gegenstück zur Tor-Variante aus dem kleinen Pool: Al Karkh – Zakho hat die niedrigste Über-Quote des Tages (2,20) und damit das torärmste Profil der belegten Spiele. Al Taawoun stellt mit nur 11 Toren in 16 Spielen die schwächste Offensive der Saudi-Auswahl – Unter bei Al Ittihad ist trotzdem der riskante Teil, weil Al Ittihad selbst torgefährlich ist.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Al Karkh – Zakho",
          "liga": "Stars League (Irak)",
          "anstoss": "2026-12-31T12:15:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.55,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "1:2"
        },
        {
          "spiel": "Al Ittihad – Al Taawoun",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T18:00:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 2.35,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "2:2"
        }
      ]
    },
    {
      "id": 76,
      "datum": "2026-12-31",
      "testtag": 5,
      "variante": "risiko",
      "varianteName": "Risiko-Variante",
      "einsatz": 5,
      "gesamtquote": 3.89,
      "status": "verloren",
      "begruendung": "Risiko-Teil ist das Unentschieden bei Al Ettifaq – Al Fayha: zwei Teams aus dem Mittelfeld (22 bzw. 15 Punkte) mit vielen Remis in der Bilanz (Al Ettifaq 4, Al Fayha 6 Unentschieden in 16 Spielen). The New Saints (19-2-0) gegen Holywell (0-3-18) ist der klare Favoriten-Anker mit Quote 1,01 – die Gesamtquote bleibt ehrlich unter der Ziel-Quote.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Al Ettifaq – Al Fayha",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2026-12-31T14:10:00+01:00",
          "markt": "Unentschieden",
          "tipp": "Unentschieden",
          "quote": 3.85,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "2:1"
        },
        {
          "spiel": "The New Saints – Holywell Town",
          "liga": "Cymru Premier (Wales)",
          "anstoss": "2026-12-31T13:30:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg The New Saints",
          "quote": 1.01,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "4:1"
        }
      ]
    },
    {
      "id": 77,
      "datum": "2026-12-31",
      "testtag": 5,
      "variante": "mix",
      "varianteName": "Bunter Mix",
      "einsatz": 5,
      "gesamtquote": 4.95,
      "status": "verloren",
      "begruendung": "Mix aus Pokal-Favorit und Tor-Linie: Estrela Amadora spielt eine Liga über Felgueiras und ist bei Betano Favorit (2,25). Al Karkh – Zakho Über 2,5 (2,20) ist die Gegenannahme zur Unter-Variante – beide Varianten werden im Test unabhängig voneinander geführt.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "FC Felgueiras 1932 – Estrela Amadora",
          "liga": "Taça de Portugal (Portugal)",
          "anstoss": "2026-12-31T12:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Estrela Amadora",
          "quote": 2.25,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "verloren",
          "ergebnis": "2:0"
        },
        {
          "spiel": "Al Karkh – Zakho",
          "liga": "Stars League (Irak)",
          "anstoss": "2026-12-31T12:15:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 2.2,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 31.12.2026)",
          "status": "gewonnen",
          "ergebnis": "1:2"
        }
      ]
    },
    {
      "id": 78,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "tor",
      "varianteName": "Tor-Variante",
      "einsatz": 5,
      "gesamtquote": 4.51,
      "status": "verloren",
      "begruendung": "Tor-Fakten: West Ham stellt mit 48 Toren die stärkste Offensive dieser Auswahl und trifft auf Bristol City (Letzter der Auswärts-/Formgruppe, Torverhältnis −24). Norwich hat 46 Tore erzielt und empfängt den Zwanzigsten Lincoln City. Al Nassr (37 Tore) gegen Al Hilal (45 Tore) ist das Duell der beiden torstärksten Saudi-Teams (Platz 2 gegen Platz 1).",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Bristol City – West Ham United",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.82,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "1:2"
        },
        {
          "spiel": "Norwich City – Lincoln City",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.72,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "3:0"
        },
        {
          "spiel": "Al Nassr – Al Hilal",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2027-01-01T17:30:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.44,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "0:1"
        }
      ]
    },
    {
      "id": 79,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "favoriten",
      "varianteName": "Favoriten-Mix",
      "einsatz": 5,
      "gesamtquote": 3.9,
      "status": "gewonnen",
      "begruendung": "Tabellen-Favoriten: Middlesbrough ist Tabellenführer (48 Punkte aus 24 Spielen), Swansea Siebter (37 Punkte). Leeds ist Fünfter (30 Punkte, Form zuletzt 3 Siege, 1 Unentschieden, 1 Niederlage, 10:3 Tore) und zu Hause in der Liga ungeschlagen; Everton ist Vierzehnter (19 Punkte) und in den letzten fünf Liga-Spielen sieglos.",
      "auszahlung": 18.47,
      "gewinn": 13.47,
      "spiele": [
        {
          "spiel": "Middlesbrough – Preston North End",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Middlesbrough",
          "quote": 1.32,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "7:1"
        },
        {
          "spiel": "Swansea City – Charlton Athletic",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Swansea City",
          "quote": 1.57,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        },
        {
          "spiel": "Leeds United – Everton",
          "liga": "Premier League (England)",
          "anstoss": "2027-01-01T21:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Leeds United",
          "quote": 1.88,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        }
      ]
    },
    {
      "id": 80,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "btts",
      "varianteName": "Beide-treffen-Variante",
      "einsatz": 5,
      "gesamtquote": 4.6,
      "status": "verloren",
      "begruendung": "Beide-treffen-Märkte in Championship-Paarungen mit Toren auf beiden Seiten in der Saisonbilanz: Millwall (35 Tore) gegen die Wolves (40 Tore, Tabellendritter), Derby gegen Blackburn (32 Tore) und Watford gegen QPR (34 Tore). Für die Championship liegen keine verlässlichen öffentlichen xG-Werte je Spiel vor; genutzt werden Tor-Bilanzen und Tabellenstände.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Millwall – Wolverhampton Wanderers",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T13:30:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.67,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "2:0"
        },
        {
          "spiel": "Derby County – Blackburn Rovers",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.7,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        },
        {
          "spiel": "Watford – Queens Park Rangers",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Beide Teams treffen",
          "tipp": "Beide Teams treffen: Ja",
          "quote": 1.62,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "0:1"
        }
      ]
    },
    {
      "id": 81,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "halbzeit",
      "varianteName": "Halbzeit-Variante",
      "einsatz": 5,
      "gesamtquote": 4.38,
      "status": "gewonnen",
      "begruendung": "Halbzeit-Führung der beiden Heim-Favoriten: Tabellenführer Middlesbrough (48 Punkte) und Leeds (zu Hause in der Liga ungeschlagen, zuletzt 5:0 bei Hull und 3:0 gegen Fulham) sollen ihre Überlegenheit schon vor der Pause zeigen. Halbzeit-Märkte sind erfahrungsgemäß der unsicherste Teil dieses Scheins.",
      "auszahlung": 20.74,
      "gewinn": 15.74,
      "spiele": [
        {
          "spiel": "Middlesbrough – Preston North End",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Halbzeit-Ergebnis",
          "tipp": "Sieg Middlesbrough zur Halbzeit",
          "quote": 1.75,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "7:1 (Halbzeit 4:0)"
        },
        {
          "spiel": "Leeds United – Everton",
          "liga": "Premier League (England)",
          "anstoss": "2027-01-01T21:00:00+01:00",
          "markt": "Halbzeit-Ergebnis",
          "tipp": "Sieg Leeds United zur Halbzeit",
          "quote": 2.5,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "3:1 (Halbzeit 3:0)"
        }
      ]
    },
    {
      "id": 82,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "doppelte-chance",
      "varianteName": "Doppelte-Chance-Variante",
      "einsatz": 5,
      "gesamtquote": 5.64,
      "status": "verloren",
      "begruendung": "Doppelte Chance mit einem ehrlichen Risiko-Teil: Al Nassr hat alle acht Heim-Liga-Spiele gewonnen (1X gegen Tabellenführer Al Hilal, der auswärts noch ungeschlagen ist – das direkte Duell ist offen). Bristol City oder Unentschieden gegen das formstarke West Ham ist der riskante Teil dieses Scheins; Sheffield United (Neunter, 36 Punkte) soll bei Burnley nicht verlieren.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Bristol City – West Ham United",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Bristol City oder Unentschieden",
          "quote": 2.2,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "1:2"
        },
        {
          "spiel": "Al Nassr – Al Hilal",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2027-01-01T17:30:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Al Nassr oder Unentschieden",
          "quote": 1.87,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "0:1"
        },
        {
          "spiel": "Burnley – Sheffield United",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T18:30:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Sheffield United oder Unentschieden",
          "quote": 1.37,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "4:2"
        }
      ]
    },
    {
      "id": 83,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "sieg-tore",
      "varianteName": "Sieg-und-Tore-Variante",
      "einsatz": 5,
      "gesamtquote": 3.8,
      "status": "gewonnen",
      "begruendung": "Southampton hat die zweitbeste Heim-Bilanz der Liga (9 Siege, 2 Unentschieden, 1 Niederlage zu Hause) gegen Cardiff (15., 31 Punkte), schwächelt aber zuletzt in der Form (nur 1 Sieg aus den letzten 5) – das ist das Risiko. Wrexham (28:26 Tore) gegen Bolton (38 Tore) bringt zwei torgefährliche Teams zusammen.",
      "auszahlung": 17.99,
      "gewinn": 12.99,
      "spiele": [
        {
          "spiel": "Southampton – Cardiff City",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Southampton",
          "quote": 1.95,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Wrexham – Bolton Wanderers",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Über Tore",
          "tipp": "Über 2,5 Tore",
          "quote": 1.95,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "1:2"
        }
      ]
    },
    {
      "id": 84,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "unter",
      "varianteName": "Unter-Variante",
      "einsatz": 5,
      "gesamtquote": 5.95,
      "status": "verloren",
      "begruendung": "Unter-Linien in drei engen Championship-Paarungen: West Brom (Vierter, 43 Punkte) gegen Stoke (Zweiter, 45 Punkte) ist ein Spitzenspiel zweier defensiv organisierter Teams; auch bei Burnley – Sheffield United und Derby – Blackburn deuten die Betano-Unter-Quoten (1,72 bis 1,87) auf eine torärmere Erwartung hin als in den Tor-Spielen des Tages.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "West Bromwich Albion – Stoke City",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.72,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "1:0"
        },
        {
          "spiel": "Burnley – Sheffield United",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T18:30:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.85,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "4:2"
        },
        {
          "spiel": "Derby County – Blackburn Rovers",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Unter Tore",
          "tipp": "Unter 2,5 Tore",
          "quote": 1.87,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "1:1"
        }
      ]
    },
    {
      "id": 85,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "remis-schutz",
      "varianteName": "Remis-Schutz-Variante",
      "einsatz": 5,
      "gesamtquote": 4.46,
      "status": "verloren",
      "begruendung": "Fünf Heim-Favoriten mit Remis-Schutz (bei Unentschieden zählt das Spiel mit Quote 1,00): Norwich (Achter) gegen den Zwanzigsten Lincoln, Birmingham (Fünfter, 39 Punkte) gegen Portsmouth, Swansea (Siebter), Southampton mit starker Heim-Bilanz und Wrexham. Weil die Draw-No-Bet-Quoten niedrig sind, braucht dieser Schein ehrlich fünf Spiele, um in die Nähe der Ziel-Quote zu kommen.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Norwich City – Lincoln City",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Norwich City (bei Remis Geld zurück)",
          "quote": 1.29,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "3:0"
        },
        {
          "spiel": "Birmingham City – Portsmouth",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Birmingham City (bei Remis Geld zurück)",
          "quote": 1.33,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Swansea City – Charlton Athletic",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Swansea City (bei Remis Geld zurück)",
          "quote": 1.22,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "3:1"
        },
        {
          "spiel": "Southampton – Cardiff City",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Southampton (bei Remis Geld zurück)",
          "quote": 1.5,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        },
        {
          "spiel": "Wrexham – Bolton Wanderers",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Sieg (bei Remis Geld zurück)",
          "tipp": "Sieg Wrexham (bei Remis Geld zurück)",
          "quote": 1.42,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "1:2"
        }
      ]
    },
    {
      "id": 86,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "risiko",
      "varianteName": "Risiko-Variante",
      "einsatz": 5,
      "gesamtquote": 4.12,
      "status": "verloren",
      "begruendung": "Risiko-Teil ist das Unentschieden im engen Spitzenspiel West Brom (Vierter, 43 Punkte) gegen Stoke (Zweiter, 45 Punkte) – nur zwei Punkte und zwei Plätze trennen beide. Abgesichert wird mit Birmingham City oder Unentschieden (Birmingham ist Fünfter mit 39 Punkten, Portsmouth steht in der unteren Tabellenhälfte). Ein Remis-Tipp bleibt der unsicherste Teil des Tages.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "West Bromwich Albion – Stoke City",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Unentschieden",
          "tipp": "Unentschieden",
          "quote": 3.35,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "1:0"
        },
        {
          "spiel": "Birmingham City – Portsmouth",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T16:00:00+01:00",
          "markt": "Doppelte Chance",
          "tipp": "Birmingham City oder Unentschieden",
          "quote": 1.23,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "gewonnen",
          "ergebnis": "2:1"
        }
      ]
    },
    {
      "id": 87,
      "datum": "2027-01-01",
      "testtag": 6,
      "variante": "mix",
      "varianteName": "Bunter Mix",
      "einsatz": 5,
      "gesamtquote": 4.62,
      "status": "verloren",
      "begruendung": "Mix aus zwei Auswärts-Favoriten: Die Wolves sind Tabellendritter (44 Punkte) bei Millwall (16., 30 Punkte). Al Ahli ist bei NEOM der Betano-Favorit (Quote 2,20); für dieses Saudi-Spiel werden ehrlich keine weiteren Form-Zahlen behauptet, die nicht geprüft wurden.",
      "auszahlung": 0,
      "gewinn": -5,
      "spiele": [
        {
          "spiel": "Millwall – Wolverhampton Wanderers",
          "liga": "Championship (England)",
          "anstoss": "2027-01-01T13:30:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Wolverhampton Wanderers",
          "quote": 2.1,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "2:0"
        },
        {
          "spiel": "NEOM – Al Ahli",
          "liga": "Pro League (Saudi-Arabien)",
          "anstoss": "2027-01-01T15:00:00+01:00",
          "markt": "Sieg",
          "tipp": "Sieg Al Ahli",
          "quote": 2.2,
          "quoteQuelle": "Betano.de (OddsPortal-Buchmacherliste für dieses Spiel geprüft, 01.01.2027)",
          "status": "verloren",
          "ergebnis": "2:2"
        }
      ]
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
