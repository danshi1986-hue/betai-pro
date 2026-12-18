"use strict";

// BetAI Pro – lädt alle Daten aus predictions.json.
// Über einen Server (http/https) wird die echte Datei geladen. Beim direkten
// Öffnen per file:// blockiert der Browser fetch() auf lokale Dateien,
// dann greift der Fallback mit denselben Beispieldaten.
let DATEN = null;
const FALLBACK = {
  "meta": {
    "app": "BetAI Pro",
    "hinweis": "Beispieldaten. Virtuelles Guthaben, keine echten Wetten, keine Wettberatung, keine Gewinn-Garantie.",
    "stand": "2026-12-18",
    "startguthaben": 1000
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

function berechneStatistik() {
  const start = (DATEN.meta && DATEN.meta.startguthaben) || 1000;
  const entschieden = DATEN.tipps.filter(t => t.status === "gewonnen" || t.status === "verloren");
  const gewonnen = entschieden.filter(t => t.status === "gewonnen");
  const bilanz = entschieden.reduce((s, t) => s + tippBilanz(t), 0);
  const einsaetze = entschieden.reduce((s, t) => s + t.einsatz, 0);
  return {
    start,
    guthaben: start + bilanz,
    bilanz,
    roi: einsaetze > 0 ? (bilanz / einsaetze) * 100 : 0,
    treffer: entschieden.length ? Math.round((gewonnen.length / entschieden.length) * 100) : 0,
    entschieden: entschieden.length,
    gesamt: DATEN.tipps.length
  };
}

function karteHeute(t) {
  return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">${t.sportart} · ${t.liga}</span>
      <span class="abzeichen status-offen">offen</span>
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

function karteVerlauf(t) {
  const bilanz = tippBilanz(t);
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

function zeichneAlles() {
  const heute = new Date().toLocaleDateString("en-CA");
  const statistik = berechneStatistik();

  // Kopf-Chip
  document.getElementById("chip-guthaben").textContent = euro(statistik.guthaben);

  // Tab Heute
  const heutige = DATEN.tipps.filter(t => t.datum === heute);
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
  document.getElementById("st-guthaben").textContent = euro(statistik.guthaben);
  const gewinnEl = document.getElementById("st-gewinn");
  gewinnEl.textContent = vorzeichenEuro(statistik.bilanz);
  gewinnEl.classList.toggle("positiv", statistik.bilanz >= 0);
  gewinnEl.classList.toggle("negativ", statistik.bilanz < 0);
  document.getElementById("st-treffer").textContent =
    statistik.entschieden ? statistik.treffer + " %" : "–";
  const roiEl = document.getElementById("st-roi");
  roiEl.textContent = statistik.entschieden
    ? (statistik.roi >= 0 ? "+" : "−") + " " + Math.abs(statistik.roi).toFixed(1).replace(".", ",") + " %"
    : "–";
  roiEl.classList.toggle("positiv", statistik.roi >= 0 && statistik.entschieden > 0);
  roiEl.classList.toggle("negativ", statistik.roi < 0);
  document.getElementById("st-tipps").textContent = statistik.entschieden + " / " + statistik.gesamt;

  // Tab Verlauf
  const vergangene = DATEN.tipps
    .filter(t => t.status === "gewonnen" || t.status === "verloren")
    .sort((a, b) => b.datum.localeCompare(a.datum));
  document.getElementById("verlauf-leer").hidden = vergangene.length > 0;
  document.getElementById("verlauf-liste").innerHTML = vergangene.map(karteVerlauf).join("");
}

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
