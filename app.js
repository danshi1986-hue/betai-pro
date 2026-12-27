"use strict";

// Chanti's Wettlounge – Analyse-Wetten (Neubau, Version 1.0)
// Reine Anzeige-App: keine Anmeldung, keine eigenen Scheine.
// Daten: analyse.json (FALLBACK unten ist eine exakte Kopie davon).

const FALLBACK = {
  "meta": {
    "app": "Chanti's Wettlounge",
    "system": "Analyse-Wetten",
    "version": "1.0",
    "stand": "2026-12-27",
    "testStart": "2026-12-27",
    "testEnde": "2027-01-26",
    "testTage": 31,
    "endauswertungAm": "2027-01-27",
    "einsatz": 10,
    "gebuehrProzent": 5.3,
    "zielQuote": 5,
    "zielGewinnProTagProzent": 50,
    "status": "laeuft",
    "hinweis": "Ein Monat Test: Jeden Tag Testscheine aus allen Wett-Arten, Einsatz immer 10 € (virtuelles Testgeld), Ziel-Gesamtquote etwa 5,00. Was Scheine oft zerstört, wird montags aussortiert. Keine echten Wetten, keine Wettberatung, keine Gewinn-Garantie."
  },
  "heute": {
    "datum": "2026-12-27",
    "testtag": 1,
    "hinweis": "Testtag 1 komplett neu gebaut nach Fakten-Auswahl (xG, Verletzungen, Form – wie in den Begründungen je Schein belegt). Heute Abend stehen nur 3 Spiele an (Premier League, Jupiler Pro League, Serie B). Die Varianten Halbzeit, Sieg+Tore, Remis-Schutz und Doppelte Chance waren heute nicht sinnvoll bespielbar (Halbzeit-/Kombi-Märkte nicht verfügbar, Doppelte-Chance- und Remis-Schutz-Quoten bei nur 3 Spielen zu niedrig für die Ziel-Quote) – ab morgen volles Programm.",
    "scheine": [
      {
        "id": 1,
        "datum": "2026-12-27",
        "testtag": 1,
        "variante": "tor",
        "varianteName": "Tor-Variante",
        "einsatz": 10,
        "gesamtquote": 4.88,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Crystal Palace – FC Arsenal",
            "liga": "Premier League",
            "anstoss": "2026-12-27T20:00:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 3,5 Tore",
            "quote": 2.49,
            "quoteQuelle": "Markt-Quote (Marathon Bet)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "KV Mechelen – SV Zulte-Waregem",
            "liga": "Jupiler Pro League",
            "anstoss": "2026-12-27T19:15:00+01:00",
            "markt": "Über Tore",
            "tipp": "Über 2,5 Tore",
            "quote": 1.96,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Fakten: Crystal Palace stellt die schwächste Abwehr der Liga (xGA 2,06 pro Spiel, 38 Gegentore, 13 davon nach der 75. Minute), der direkte Vergleich mit Arsenal bringt im Schnitt 3,5 Tore. Mechelen kassierte in den letzten 5 Ligaspielen 15 Gegentore, Zulte traf in 6 Spielen in Folge – Modell-xG dort 1,57 zu 1,52 (rund 3,1 Tore erwartet). Quellen: Understat/xG-Statistiken, CalcioIQ.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 2,
        "datum": "2026-12-27",
        "testtag": 1,
        "variante": "favoriten",
        "varianteName": "Favoriten-Mix",
        "einsatz": 10,
        "gesamtquote": 3.4,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Crystal Palace – FC Arsenal",
            "liga": "Premier League",
            "anstoss": "2026-12-27T20:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg FC Arsenal",
            "quote": 1.44,
            "quoteQuelle": "Markt-Quote (Betfair)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "KV Mechelen – SV Zulte-Waregem",
            "liga": "Jupiler Pro League",
            "anstoss": "2026-12-27T19:15:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg SV Zulte-Waregem",
            "quote": 2.36,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Fakten: Arsenal ist Tabellenführer (37 Punkte, seit 11 Ligaspielen ungeschlagen, xG 1,77 zu 1,32) und Palace steckt in einer Verletzungsmisere – Topscorer Mateta, Sarr, Chilwell, Riad, Ahanor, Doucouré und Q. Timber fallen aus, nur Saka fehlt bei Arsenal. Zulte ist seit 4 Ligaspielen ungeschlagen (zuletzt 4:2 und 3:3, Topscorer Hedl mit 8 Toren), Mechelen seit 5 Ligaspielen sieglos (3:15 Tore). Quellen: ESPN/Arsenal.com (Team-News), CalcioIQ/TurfBuzz (Form).",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 3,
        "datum": "2026-12-27",
        "testtag": 1,
        "variante": "btts",
        "varianteName": "Beide-treffen-Variante",
        "einsatz": 10,
        "gesamtquote": 6.12,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Crystal Palace – FC Arsenal",
            "liga": "Premier League",
            "anstoss": "2026-12-27T20:00:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.89,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "KV Mechelen – SV Zulte-Waregem",
            "liga": "Jupiler Pro League",
            "anstoss": "2026-12-27T19:15:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.77,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Sampdoria Genua – Hellas Verona",
            "liga": "Serie B",
            "anstoss": "2026-12-27T19:30:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.83,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Fakten: Bei Palace trafen in 78 % der Saisonspiele beide Teams, Arsenal ist seit 8 Pflichtspielen ohne weiße Weste. Mechelen kassierte zu Hause 20 Gegentore in 7 Spielen, Zulte auswärts 15 in 8 – beide treffen aber regelmäßig (Zulte 6-mal in Folge). Sampdoria–Verona: In 5 der letzten 6 direkten Duelle trafen beide Teams, Verona traf in 5 seiner letzten 6 Spiele. Quellen: DeepPreviews, PreviaXI, Sportmetrics.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 4,
        "datum": "2026-12-27",
        "testtag": 1,
        "variante": "unter",
        "varianteName": "Unter-Variante",
        "einsatz": 10,
        "gesamtquote": 4.51,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Crystal Palace – FC Arsenal",
            "liga": "Premier League",
            "anstoss": "2026-12-27T20:00:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 2.49,
            "quoteQuelle": "Markt-Quote (1xBet)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Sampdoria Genua – Hellas Verona",
            "liga": "Serie B",
            "anstoss": "2026-12-27T19:30:00+01:00",
            "markt": "Unter Tore",
            "tipp": "Unter 2,5 Tore",
            "quote": 1.81,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Fakten: Arsenal ist auswärts deutlich torärmer als zu Hause (nur 9 Tore in 8 Auswärtsspielen), das xG-Modell erwartet 0,93 zu 1,96 Tore. Sampdoria spielt zu Hause eng (zuletzt 1:0 und 2:1, nur 4 eigene Tore in den letzten 5 Ligaspielen) – Mittelfeld-Duell in der Serie B (23 zu 22 Punkte), Verona auswärts schwach (1 Sieg in 8 Spielen). Quellen: xG-Modelle (SportEdge), CalcioIQ.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 5,
        "datum": "2026-12-27",
        "testtag": 1,
        "variante": "risiko",
        "varianteName": "Risiko-Variante",
        "einsatz": 10,
        "gesamtquote": 5.2,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Crystal Palace – FC Arsenal",
            "liga": "Premier League",
            "anstoss": "2026-12-27T20:00:00+01:00",
            "markt": "Unentschieden",
            "tipp": "Unentschieden",
            "quote": 5.2,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Fakten: Das 1:1 ist im xG-Modell das wahrscheinlichste Einzelergebnis dieses Spiels (rund 11 %). Palace kämpft zu Hause gegen den Abstieg und hat zuletzt bei Sunderland einen 2-Tore-Vorsprung noch verspielt; Arsenal ist auswärts deutlich weniger treffsicher als daheim (9 Tore in 8 Auswärtsspielen). Bewusst mutiger Einzeltipp der Risiko-Variante. Quellen: SportEdge-Modell, ESPN.",
        "auszahlung": null,
        "gewinn": null
      },
      {
        "id": 6,
        "datum": "2026-12-27",
        "testtag": 1,
        "variante": "mix",
        "varianteName": "Bunter Mix",
        "einsatz": 10,
        "gesamtquote": 3.62,
        "status": "offen",
        "spiele": [
          {
            "spiel": "Crystal Palace – FC Arsenal",
            "liga": "Premier League",
            "anstoss": "2026-12-27T20:00:00+01:00",
            "markt": "Sieg",
            "tipp": "Sieg FC Arsenal",
            "quote": 1.44,
            "quoteQuelle": "Markt-Quote (Betfair)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "KV Mechelen – SV Zulte-Waregem",
            "liga": "Jupiler Pro League",
            "anstoss": "2026-12-27T19:15:00+01:00",
            "markt": "Beide Teams treffen",
            "tipp": "Beide Teams treffen: Ja",
            "quote": 1.77,
            "quoteQuelle": "Markt-Quote (Matchbook)",
            "status": "offen",
            "ergebnis": null
          },
          {
            "spiel": "Sampdoria Genua – Hellas Verona",
            "liga": "Serie B",
            "anstoss": "2026-12-27T19:30:00+01:00",
            "markt": "Doppelte Chance",
            "tipp": "Doppelte Chance 1X (Sampdoria oder Unentschieden)",
            "quote": 1.42,
            "quoteQuelle": "Markt-Quote (1xBet)",
            "status": "offen",
            "ergebnis": null
          }
        ],
        "begruendung": "Fakten-Mix der stärksten Signale des Abends: Arsenal-Sieg (klare xG-Differenz plus Palace-Verletzungsmisere mit 7 Ausfällen), beide Teams treffen in Mechelen (beide Abwehrreihen löchrig, Zulte in Torlaune) und Sampdoria verliert nicht (zu Hause 5 Siege, 0 Remis, 3 Niederlagen; direkte Duelle klar pro Sampdoria: 4 Siege aus den letzten 6). Quellen: Understat/xG, Team-News ESPN, Sportmetrics.",
        "auszahlung": null,
        "gewinn": null
      }
    ]
  },
  "scheine": [],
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
    zielProzentProTag: daten.meta.zielGewinnProTagProzent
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
      "<strong>Ziel von Chanti:</strong> +" + st.zielProzentProTag + " % Gewinn pro Tag (bezogen auf die Einsätze des Tages) – <strong>aktuell: " +
      (st.istProzentProTag > 0 ? "+" : "") + st.istProzentProTag.toFixed(2).replace(".", ",") + " %</strong>. " +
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
