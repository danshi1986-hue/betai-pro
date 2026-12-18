"use strict";

// BetAI Pro – lädt alle Daten aus predictions.json.
// Über einen Server (http/https) wird die echte Datei geladen. Beim direkten
// Öffnen per file:// blockiert der Browser fetch() auf lokale Dateien,
// dann greift der Fallback mit denselben Beispieldaten.
let DATEN = null;
let filterSport = "Alle";
const FALLBACK = {
  "meta": {
    "app": "BetAI Pro",
    "hinweis": "Beispieldaten. Virtuelles Guthaben, keine echten Wetten, keine Wettberatung, keine Gewinn-Garantie.",
    "stand": "2026-12-18",
    "startguthaben": 50,
    "auszahlGrenze": 70
  },
  "tipps": [
    {
      "anstoss": "2026-12-17T19:00:00",
      "begruendung": "Sinner dominiert auf Indoor-Hartplatz mit starkem Return-Spiel und gewann die letzten drei direkten Duelle gegen Medvedev. Die KI sieht ihn in Aufschlag- und Return-Werten klar vorn.",
      "datum": "2026-12-17",
      "einsatz": 25,
      "ergebnis": "2:0 Sätze",
      "gast": "Daniil Medvedev",
      "heim": "Jannik Sinner",
      "id": 1,
      "liga": "ATP Indoor Series",
      "quote": 1.55,
      "sportart": "Tennis",
      "status": "gewonnen",
      "tipp": "Sieg Jannik Sinner",
      "wahrscheinlichkeit": 66
    },
    {
      "anstoss": "2026-12-16T21:00:00",
      "begruendung": "Zwei offensivstarke Teams mit hoher Torerwartung pro Spiel. Gegenrisiko: taktische Vorsicht im Spitzenspiel, was sich am Ende auch gezeigt hat.",
      "datum": "2026-12-16",
      "einsatz": 20,
      "ergebnis": "1:1 (2 Tore)",
      "gast": "Manchester City",
      "heim": "FC Arsenal",
      "id": 2,
      "liga": "Premier League",
      "quote": 1.95,
      "sportart": "Fußball",
      "status": "verloren",
      "tipp": "Über 2,5 Tore",
      "wahrscheinlichkeit": 61
    },
    {
      "anstoss": "2026-12-18T20:30:00",
      "begruendung": "Bayern stellt die stärkste Offensive der Liga und ist zu Hause seit Wochen ungeschlagen. Bremen fehlen mehrere Stammspieler in der Defensive, was die KI als klaren Vorteil für den Favoriten wertet.",
      "datum": "2026-12-18",
      "einsatz": 15,
      "ergebnis": null,
      "gast": "Werder Bremen",
      "heim": "FC Bayern München",
      "id": 3,
      "liga": "Bundesliga",
      "quote": 1.36,
      "sportart": "Fußball",
      "status": "offen",
      "tipp": "Sieg FC Bayern München",
      "wahrscheinlichkeit": 74
    },
    {
      "anstoss": "2026-12-18T18:30:00",
      "begruendung": "Nürnberg ist heimstark und hat die bessere Formkurve der letzten Spiele. Die Draw-No-Bet-Variante sichert den Einsatz bei einem Unentschieden ab, daher der kleinere empfohlene Einsatz.",
      "datum": "2026-12-18",
      "einsatz": 10,
      "ergebnis": null,
      "gast": "VfL Osnabrück",
      "heim": "1. FC Nürnberg",
      "id": 4,
      "liga": "2. Bundesliga",
      "quote": 1.31,
      "sportart": "Fußball",
      "status": "offen",
      "tipp": "Draw No Bet: Sieg 1. FC Nürnberg",
      "wahrscheinlichkeit": 68
    }
  ],
  "kombis": [
    {
      "id": 1,
      "datum": "2026-12-16",
      "name": "Kombi vom 16.12.",
      "einsatz": 10,
      "begruendung": "Zwei Favoriten-/Tor-Tipps kombiniert. Die Kombi ist nur so stark wie ihr schwächstes Bein – das Arsenal-Torbein ist gerissen, damit war die ganze Kombi verloren.",
      "status": "verloren",
      "ergebnis": "Arsenal – Man City nur 1:1, Bein 1 verloren",
      "beine": [
        {
          "sportart": "Fußball",
          "liga": "Premier League",
          "spiel": "FC Arsenal – Manchester City",
          "anstoss": "2026-12-16T21:00:00",
          "tipp": "Über 2,5 Tore",
          "wahrscheinlichkeit": 61,
          "quote": 1.95,
          "status": "verloren"
        },
        {
          "sportart": "Tennis",
          "liga": "ATP Indoor Series",
          "spiel": "Jannik Sinner – Daniil Medvedev",
          "anstoss": "2026-12-16T19:00:00",
          "tipp": "Sieg Jannik Sinner",
          "wahrscheinlichkeit": 66,
          "quote": 1.55,
          "status": "gewonnen"
        }
      ]
    },
    {
      "id": 2,
      "datum": "2026-12-18",
      "name": "Tages-Kombi",
      "einsatz": 10,
      "begruendung": "Drei Beine, Gesamtquote über 2,50. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, der Erwartungswert ist leicht negativ – deshalb nur kleiner Einsatz und als Kombi des Tages gekennzeichnet, nicht als Value-Tipp.",
      "status": "offen",
      "ergebnis": null,
      "beine": [
        {
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "spiel": "FC Bayern München – Werder Bremen",
          "anstoss": "2026-12-18T20:30:00",
          "tipp": "Sieg FC Bayern München",
          "wahrscheinlichkeit": 74,
          "quote": 1.36,
          "status": "offen"
        },
        {
          "sportart": "Fußball",
          "liga": "2. Bundesliga",
          "spiel": "1. FC Nürnberg – VfL Osnabrück",
          "anstoss": "2026-12-18T18:30:00",
          "tipp": "Draw No Bet: Sieg 1. FC Nürnberg",
          "wahrscheinlichkeit": 68,
          "quote": 1.31,
          "status": "offen"
        },
        {
          "sportart": "Tennis",
          "liga": "ATP Finals",
          "spiel": "Carlos Alcaraz – Alex de Minaur",
          "anstoss": "2026-12-18T21:00:00",
          "tipp": "Sieg Carlos Alcaraz",
          "wahrscheinlichkeit": 69,
          "quote": 1.45,
          "status": "offen"
        }
      ]
    },
    {
      "id": 3,
      "datum": "2026-12-18",
      "name": "Tor-Kombi",
      "einsatz": 5,
      "begruendung": "Zwei Beine mit Tor-Fokus. Auch hier gilt ehrlich: Die kombinierte Trefferchance liegt deutlich unter den Einzelwerten, die Quote über 2,50 erkauft man sich mit Risiko.",
      "status": "offen",
      "ergebnis": null,
      "beine": [
        {
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "spiel": "FC Bayern München – Werder Bremen",
          "anstoss": "2026-12-18T20:30:00",
          "tipp": "Über 2,5 Tore",
          "wahrscheinlichkeit": 68,
          "quote": 1.52,
          "status": "offen"
        },
        {
          "sportart": "Fußball",
          "liga": "Eredivisie",
          "spiel": "Telstar – Willem II",
          "anstoss": "2026-12-18T20:00:00",
          "tipp": "Draw No Bet: Sieg Telstar",
          "wahrscheinlichkeit": 70,
          "quote": 1.7,
          "status": "offen"
        }
      ]
    }
  ]
};

async function ladeDaten() {
  try {
    const antwort = await fetch("predictions.json", { cache: "no-store" });
    if (!antwort.ok) throw new Error("HTTP " + antwort.status);
    DATEN = await antwort.json();
  } catch (fehler) {
    console.warn("predictions.json nicht ladbar, nutze Fallback:", fehler);
    DATEN = FALLBACK;
  }
  zeichneAlles();
}

function euro(b) { return b.toFixed(2).replace(".", ",") + " €"; }
function vorzeichenEuro(b) { return (b >= 0 ? "+ " : "− ") + euro(Math.abs(b)); }
function quoteFormat(q) { return q.toFixed(2).replace(".", ","); }

function formatAnstoss(iso) {
  return new Date(iso).toLocaleString("de-DE", {
    weekday: "short", day: "2-digit", month: "2-digit",
    hour: "2-digit", minute: "2-digit"
  }) + " Uhr";
}

function tippBilanz(t) {
  if (t.status === "gewonnen") return t.einsatz * t.quote - t.einsatz;
  if (t.status === "verloren") return -t.einsatz;
  return 0;
}

// Value-Indikator: Erwartungswert = Wahrscheinlichkeit × Quote − 1
function valueInfo(t) {
  const ev = (t.wahrscheinlichkeit / 100) * t.quote - 1;
  const prozent = (ev * 100).toFixed(1).replace(".", ",");
  if (ev >= 0.05) return { klasse: "value-ja", text: "Value +" + prozent + " %" };
  if (ev >= 0) return { klasse: "value-knapp", text: "Grenzwertig +" + prozent + " %" };
  return { klasse: "value-nein", text: "Kein Value " + prozent + " %" };
}

// Kombi-Helfer: Gesamtquote = Produkt der Bein-Quoten,
// Kombi-Chance = Produkt der Bein-Wahrscheinlichkeiten (Näherung).
function kombiGesamtquote(k) {
  return k.beine.reduce((p, b) => p * b.quote, 1);
}
function kombiChance(k) {
  return k.beine.reduce((p, b) => p * (b.wahrscheinlichkeit / 100), 1) * 100;
}
function kombiAlsTipp(k) {
  // Für Bilanz/Verlauf wird eine Kombi wie ein Tipp mit Gesamtquote behandelt.
  return {
    id: "K" + k.id, datum: k.datum, anstoss: k.beine[0].anstoss,
    einsatz: k.einsatz, quote: kombiGesamtquote(k), status: k.status, istKombi: true, kombi: k
  };
}

// Simuliert das Konto chronologisch und wendet die Auszahl-Regel an:
// Steigt das Guthaben nach einer Abrechnung über die Grenze (Standard 70 €),
// wird der Überschuss über das Startguthaben (50 €) als Auszahlung verbucht
// und das Konto startet wieder bei 50 €.
function simuliereKonto() {
  const start = (DATEN.meta && DATEN.meta.startguthaben) || 50;
  const grenze = (DATEN.meta && DATEN.meta.auszahlGrenze) || 70;
  const kombisAlsTipps = (DATEN.kombis || []).map(kombiAlsTipp);
  const entschieden = DATEN.tipps.concat(kombisAlsTipps)
    .filter(t => t.status === "gewonnen" || t.status === "verloren")
    .sort((a, b) => (a.datum + a.anstoss).localeCompare(b.datum + b.anstoss));
  let konto = start;
  let ausgezahlt = 0;
  const auszahlungen = [];
  const verlauf = [{ label: "Start", wert: start }];
  for (const t of entschieden) {
    konto += tippBilanz(t);
    if (konto > grenze) {
      const ueberschuss = konto - start;
      auszahlungen.push({ datum: t.datum, betrag: ueberschuss, nachTipp: t.id });
      ausgezahlt += ueberschuss;
      konto = start;
    }
    verlauf.push({ label: t.datum, wert: konto });
  }
  const gewonnen = entschieden.filter(t => t.status === "gewonnen");
  const einsaetze = entschieden.reduce((s, t) => s + t.einsatz, 0);
  const reingewinn = (konto - start) + ausgezahlt;
  return {
    start, grenze, guthaben: konto, ausgezahlt, auszahlungen, verlauf,
    reingewinn,
    roi: einsaetze > 0 ? (reingewinn / einsaetze) * 100 : 0,
    treffer: entschieden.length ? Math.round((gewonnen.length / entschieden.length) * 100) : 0,
    entschieden: entschieden.length,
    gesamt: DATEN.tipps.length + (DATEN.kombis || []).length
  };
}

function karteHeute(t) {
  const v = valueInfo(t);
  return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">${t.sportart} · ${t.liga}</span>
      <span class="abzeichen ${v.klasse}">${v.text}</span>
    </div>
    <div class="teams">${t.heim} – ${t.gast}</div>
    <div class="anstoss">Anstoß: ${formatAnstoss(t.anstoss)}</div>
    <div class="tipp-box">
      <span class="tipp">💡 ${t.tipp}</span>
      <div class="kennzahlen-zeile">
        <div class="kz"><span class="wert">${t.wahrscheinlichkeit} %</span><span class="name">KI-Wahrscheinlichkeit</span></div>
        <div class="kz"><span class="wert">${quoteFormat(t.quote)}</span><span class="name">Quote</span></div>
        <div class="kz"><span class="wert">${euro(t.einsatz)}</span><span class="name">Empf. Einsatz</span></div>
      </div>
      <div class="balken" aria-hidden="true"><div style="width:${t.wahrscheinlichkeit}%"></div></div>
    </div>
    <button type="button" class="begruendung-toggle" aria-expanded="false">Begründung anzeigen ▾</button>
    <p class="begruendung" hidden>${t.begruendung}</p>
  </article>`;
}

function karteKombi(k) {
  const gq = kombiGesamtquote(k);
  const chance = kombiChance(k);
  const ev = (chance / 100) * gq - 1;
  const prozent = (ev * 100).toFixed(1).replace(".", ",");
  const v = ev >= 0.05
    ? { klasse: "value-ja", text: "Value +" + prozent + " %" }
    : ev >= 0
      ? { klasse: "value-knapp", text: "Grenzwertig +" + prozent + " %" }
      : { klasse: "value-nein", text: "Kein Value " + prozent + " %" };
  const beineHTML = k.beine.map(b => `
    <li>
      <span class="bein-status ${b.status}">${b.status === "gewonnen" ? "✓" : b.status === "verloren" ? "✗" : "•"}</span>
      <span class="bein-spiel">${b.spiel}</span>
      <span class="bein-meta">${b.sportart} · ${b.liga} · ${formatAnstoss(b.anstoss)}<br>Tipp: ${b.tipp} · Quote ${quoteFormat(b.quote)} · ${b.wahrscheinlichkeit} %</span>
    </li>`).join("");
  return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">🧾 Kombi · ${k.beine.length} Beine</span>
      <span class="abzeichen ${v.klasse}">${v.text}</span>
    </div>
    <div class="teams">${k.name}</div>
    <ul class="beine">${beineHTML}</ul>
    <div class="tipp-box">
      <div class="kennzahlen-zeile">
        <div class="kz"><span class="wert">${quoteFormat(gq)}</span><span class="name">Gesamtquote</span></div>
        <div class="kz"><span class="wert">${chance.toFixed(1).replace(".", ",")} %</span><span class="name">Kombi-Chance (Schätzung)</span></div>
        <div class="kz"><span class="wert">${euro(k.einsatz)}</span><span class="name">Empf. Einsatz</span></div>
      </div>
      <div class="balken" aria-hidden="true"><div style="width:${Math.min(100, chance).toFixed(0)}%"></div></div>
    </div>
    <button type="button" class="begruendung-toggle" aria-expanded="false">Begründung anzeigen ▾</button>
    <p class="begruendung" hidden>${k.begruendung}</p>
  </article>`;
}

function karteVerlauf(t) {
  const bilanz = tippBilanz(t);
  if (t.istKombi) {
    const k = t.kombi;
    return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">🧾 Kombi · ${k.beine.length} Beine · ${new Date(t.datum + "T00:00:00").toLocaleDateString("de-DE")}</span>
      <span class="abzeichen status-${t.status}">${t.status === "gewonnen" ? "✓ Gewonnen" : "✗ Verloren"}</span>
    </div>
    <div class="teams">${k.name}</div>
    <div class="anstoss">${k.beine.map(b => b.spiel + ": " + b.tipp).join(" · ")}<br>Ergebnis: ${k.ergebnis || "–"}</div>
    <div class="kennzahlen-zeile">
      <div class="kz"><span class="wert">${quoteFormat(t.quote)}</span><span class="name">Gesamtquote</span></div>
      <div class="kz"><span class="wert">${euro(t.einsatz)}</span><span class="name">Einsatz</span></div>
      <div class="kz"><span class="wert ${bilanz >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(bilanz)}</span><span class="name">Bilanz</span></div>
    </div>
  </article>`;
  }
  return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">${t.sportart} · ${t.liga} · ${new Date(t.datum + "T00:00:00").toLocaleDateString("de-DE")}</span>
      <span class="abzeichen status-${t.status}">${t.status === "gewonnen" ? "✓ Gewonnen" : "✗ Verloren"}</span>
    </div>
    <div class="teams">${t.heim} – ${t.gast}</div>
    <div class="anstoss">Tipp: ${t.tipp} · Ergebnis: ${t.ergebnis || "–"}</div>
    <div class="kennzahlen-zeile">
      <div class="kz"><span class="wert">${quoteFormat(t.quote)}</span><span class="name">Quote</span></div>
      <div class="kz"><span class="wert">${euro(t.einsatz)}</span><span class="name">Einsatz</span></div>
      <div class="kz"><span class="wert ${bilanz >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(bilanz)}</span><span class="name">Bilanz</span></div>
    </div>
  </article>`;
}

// Guthaben-Kurve als SVG-Linie (inkl. 70-€-Auszahl-Linie)
function zeichneKurve(sim) {
  const box = document.getElementById("kurve");
  const punkte = sim.verlauf;
  if (punkte.length < 2) {
    box.innerHTML = '<p class="leer">Noch keine abgerechneten Tipps – die Kurve startet mit dem ersten Ergebnis.</p>';
    return;
  }
  const W = 320, H = 140, PAD = 10;
  const werte = punkte.map(p => p.wert).concat([sim.grenze, sim.start]);
  const min = Math.min(...werte) - 5;
  const max = Math.max(...werte) + 5;
  const x = i => PAD + (i * (W - 2 * PAD)) / (punkte.length - 1);
  const y = w => H - PAD - ((w - min) / (max - min)) * (H - 2 * PAD);
  const linie = punkte.map((p, i) => `${x(i).toFixed(1)},${y(p.wert).toFixed(1)}`).join(" ");
  const kreise = punkte.map((p, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(p.wert).toFixed(1)}" r="3.5" fill="#22c55e"><title>${p.label}: ${euro(p.wert)}</title></circle>`).join("");
  box.innerHTML = `
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Guthaben-Verlauf" preserveAspectRatio="none" class="kurve-svg">
    <line x1="${PAD}" y1="${y(sim.grenze).toFixed(1)}" x2="${W - PAD}" y2="${y(sim.grenze).toFixed(1)}" stroke="#e3b341" stroke-dasharray="5 4" stroke-width="1"/>
    <text x="${W - PAD}" y="${(y(sim.grenze) - 4).toFixed(1)}" fill="#e3b341" font-size="9" text-anchor="end">Auszahl-Grenze ${sim.grenze} €</text>
    <polyline points="${linie}" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linejoin="round"/>
    ${kreise}
  </svg>
  <div class="kurve-legende"><span>Start: ${euro(sim.start)}</span><span>Aktuell: ${euro(sim.guthaben)}</span></div>`;
}

function zeichneAlles() {
  const heute = new Date().toLocaleDateString("en-CA");
  const sim = simuliereKonto();

  // Kopf-Chip
  document.getElementById("chip-guthaben").textContent = euro(sim.guthaben);

  // Tab Heute (mit Sport-Filter)
  const heutige = DATEN.tipps.filter(t =>
    t.datum === heute && (filterSport === "Alle" || t.sportart === filterSport));
  document.getElementById("heute-datum").textContent =
    "(" + new Date().toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "2-digit" }) + ")";
  document.getElementById("heute-leer").hidden = heutige.length > 0;
  document.getElementById("heute-karten").innerHTML = heutige.map(karteHeute).join("");

  // Begründung auf-/zuklappen (Event-Delegation)
  document.getElementById("heute-karten").onclick = (e) => {
    const btn = e.target.closest(".begruendung-toggle");
    if (!btn) return;
    const text = btn.nextElementSibling;
    const offen = text.hidden;
    text.hidden = !offen;
    btn.setAttribute("aria-expanded", String(offen));
    btn.textContent = offen ? "Begründung ausblenden ▴" : "Begründung anzeigen ▾";
  };

  // Tab Statistik
  document.getElementById("st-guthaben").textContent = euro(sim.guthaben);
  const gewinnEl = document.getElementById("st-gewinn");
  gewinnEl.textContent = vorzeichenEuro(sim.reingewinn);
  gewinnEl.classList.toggle("positiv", sim.reingewinn >= 0);
  gewinnEl.classList.toggle("negativ", sim.reingewinn < 0);
  document.getElementById("st-ausgezahlt").textContent = euro(sim.ausgezahlt);
  document.getElementById("st-treffer").textContent =
    sim.entschieden ? sim.treffer + " %" : "–";
  const roiEl = document.getElementById("st-roi");
  roiEl.textContent = sim.entschieden
    ? (sim.roi >= 0 ? "+" : "−") + " " + Math.abs(sim.roi).toFixed(1).replace(".", ",") + " %"
    : "–";
  roiEl.classList.toggle("positiv", sim.roi >= 0 && sim.entschieden > 0);
  roiEl.classList.toggle("negativ", sim.roi < 0);
  document.getElementById("st-tipps").textContent = sim.entschieden + " / " + sim.gesamt;

  // Auszahl-Banner (zeigt die letzte Auszahlung, falls es eine gab)
  const banner = document.getElementById("auszahlung-banner");
  if (sim.auszahlungen.length) {
    const letzte = sim.auszahlungen[sim.auszahlungen.length - 1];
    document.getElementById("auszahlung-text").textContent =
      `Überschuss von ${euro(letzte.betrag)} auszahlen – Konto startet wieder bei ${euro(sim.start)}.`;
    banner.hidden = false;
  } else {
    banner.hidden = true;
  }

  zeichneKurve(sim);

  // Kombis von heute (Sport-Filter: Kombi zählt, wenn ein Bein passt)
  const kombisHeute = (DATEN.kombis || []).filter(k =>
    k.datum === heute && k.status === "offen" &&
    (filterSport === "Alle" || k.beine.some(b => b.sportart === filterSport)));
  document.getElementById("kombi-leer").hidden = kombisHeute.length > 0;
  document.getElementById("kombi-karten").innerHTML = kombisHeute.map(karteKombi).join("");
  document.getElementById("kombi-karten").onclick = document.getElementById("heute-karten").onclick;

  // Tab Verlauf
  const vergangene = DATEN.tipps.concat((DATEN.kombis || []).map(kombiAlsTipp))
    .filter(t => t.status === "gewonnen" || t.status === "verloren")
    .sort((a, b) => b.datum.localeCompare(a.datum));
  document.getElementById("verlauf-leer").hidden = vergangene.length > 0;
  document.getElementById("verlauf-liste").innerHTML = vergangene.map(karteVerlauf).join("");
}

// Sport-Filter im Heute-Tab
document.getElementById("sport-filter").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-sport]");
  if (!btn) return;
  filterSport = btn.dataset.sport;
  document.querySelectorAll("#sport-filter button").forEach(b =>
    b.classList.toggle("aktiv", b === btn));
  if (DATEN) zeichneAlles();
});

// Tab-Navigation
document.querySelector(".unten-nav").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-tab]");
  if (!btn) return;
  const ziel = btn.dataset.tab;
  document.querySelectorAll(".unten-nav button").forEach(b =>
    b.classList.toggle("aktiv", b === btn));
  document.querySelectorAll(".tab").forEach(sec =>
    sec.hidden = sec.id !== "tab-" + ziel);
  window.scrollTo({ top: 0 });
});

// Service Worker registrieren (PWA, Offline-Fähigkeit)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(fehler =>
      console.warn("Service Worker nicht registriert:", fehler));
  });
}

ladeDaten();
