"use strict";

// Chanti's Wettlounge – lädt alle Daten aus predictions.json.
// Über einen Server (http/https) wird die echte Datei geladen. Beim direkten
// Öffnen per file:// blockiert der Browser fetch() auf lokale Dateien,
// dann greift der Fallback mit denselben Daten (wird vom Tages-Job synchron gehalten).
let DATEN = null;

// Eigene Einsätze: Standard ist der empfohlene Einsatz. Chanti kann pro Kombi
// seinen tatsächlich genommenen Einsatz eintragen (lokal im Browser
// gespeichert); dieser wird virtuell abgezogen und für die Bilanz genutzt.
let MEINE_EINSAETZE = {};
try { MEINE_EINSAETZE = JSON.parse(localStorage.getItem("wl-einsaetze") || "{}"); } catch (e) { MEINE_EINSAETZE = {}; }
function einsatzSchluessel(kombi) { return kombi.datum + "#" + kombi.id; }
function einsatzVon(kombi) {
  const v = MEINE_EINSAETZE[einsatzSchluessel(kombi)];
  return (typeof v === "number" && v > 0) ? v : kombi.einsatz;
}
function speichereEinsaetze() {
  try { localStorage.setItem("wl-einsaetze", JSON.stringify(MEINE_EINSAETZE)); } catch (e) { /* ignorieren */ }
  cloudPush();
}

// Gesetzte Scheine: per „Setzen“-Button wandert eine Kombi in „Meine Scheine“
// und ihr Einsatz wird virtuell vom Guthaben abgezogen (lokal gespeichert).
let GESETZT = {};
try { GESETZT = JSON.parse(localStorage.getItem("wl-gesetzt") || "{}"); } catch (e) { GESETZT = {}; }
function istGesetzt(kombi) { return !!GESETZT[einsatzSchluessel(kombi)]; }
function speichereGesetzt() {
  try { localStorage.setItem("wl-gesetzt", JSON.stringify(GESETZT)); } catch (e) { /* ignorieren */ }
  cloudPush();
}

// Willkommens-Animation: NUR nach Klick auf „Registrieren“ (nicht bei
// „Anmelden“), und pro Konto nur ein einziges Mal.
let WILLKOMMEN_GESEHEN = false;
try { WILLKOMMEN_GESEHEN = localStorage.getItem("wl-willkommen") === "1"; } catch (e) { WILLKOMMEN_GESEHEN = false; }
function speichereWillkommen() {
  try { localStorage.setItem("wl-willkommen", WILLKOMMEN_GESEHEN ? "1" : ""); } catch (e) { /* ignorieren */ }
  cloudPush();
}
function zeigeWillkommen() {
  const overlay = document.getElementById("willkommen-overlay");
  const video = document.getElementById("willkommen-video");
  if (!overlay || !video) return;
  overlay.hidden = false;
  video.currentTime = 0;
  video.play().catch(() => { video.muted = true; video.play().catch(() => {}); });
}
document.getElementById("willkommen-weiter").addEventListener("click", () => {
  const overlay = document.getElementById("willkommen-overlay");
  const video = document.getElementById("willkommen-video");
  if (video) video.pause();
  if (overlay) overlay.hidden = true;
  WILLKOMMEN_GESEHEN = true;
  speichereWillkommen();
});

// Phönix-Tagesanimation: Erscheint nach dem Login, sobald ALLE Scheine eines
// Spieltags ausgewertet sind – Geld-Phönix bei Plus, Stein-Phönix bei Minus.
// Pro Spieltag nur einmal (Datum wird gemerkt).
let ANIM_GESEHEN = null;
try { ANIM_GESEHEN = localStorage.getItem("wl-anim-gesehen") || null; } catch (e) { ANIM_GESEHEN = null; }
function speichereAnim() {
  try { localStorage.setItem("wl-anim-gesehen", ANIM_GESEHEN || ""); } catch (e) { /* ignorieren */ }
  cloudPush();
}
function pruefeTagesAnimation() {
  if (!SB_USER || !DATEN) return;
  const overlay = document.getElementById("anim-overlay");
  if (!overlay || !overlay.hidden) return;
  const kombis = DATEN.kombis || [];
  const tage = [...new Set(kombis.map(k => k.datum))].sort();
  for (let i = tage.length - 1; i >= 0; i--) {
    const tag = tage[i];
    const tagesKombis = kombis.filter(k => k.datum === tag);
    if (!tagesKombis.length || !tagesKombis.every(k => k.status !== "offen")) continue; // erst wenn ALLE ausgewertet sind
    if (ANIM_GESEHEN === tag) return;
    const meine = tagesKombis.filter(k => istGesetzt(k));
    if (!meine.length) { ANIM_GESEHEN = tag; speichereAnim(); return; }
    const netto = meine.reduce((s, k) => s + tippBilanz(k, einsatzVon(k)), 0);
    ANIM_GESEHEN = tag; speichereAnim();
    if (netto === 0) return;
    const video = document.getElementById("anim-video");
    video.src = netto > 0 ? "media/phoenix-geld.mp4" : "media/phoenix-stein.mp4";
    document.getElementById("anim-text").textContent = netto > 0
      ? "Starker Spieltag! " + vorzeichenEuro(netto) + " netto."
      : "Spieltag im Minus: " + vorzeichenEuro(netto) + " netto. Kopf hoch – morgen geht's weiter.";
    overlay.hidden = false;
    video.play().catch(() => {});
    return;
  }
}
document.getElementById("anim-weiter").addEventListener("click", () => {
  const overlay = document.getElementById("anim-overlay");
  const video = document.getElementById("anim-video");
  overlay.hidden = true;
  video.pause();
});

// ---------- Konto & Cloud-Abgleich (Supabase) ----------
// Jeder Nutzer meldet sich mit E-Mail + Passwort an; seine gesetzten Scheine
// und eigenen Einsätze liegen dann in seinem Konto und sind auf allen
// Geräten gleich. Ohne Anmeldung bleibt alles nur lokal auf dem Gerät.
const SB_URL = "https://zvhlzedcilqupoxljivg.supabase.co";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2aGx6ZWRjaWxxdXBveGxqaXZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1ODY0NTAsImV4cCI6MjExMzE2MjQ1MH0.eZfzhSWD60Bowr8djYbyhnwBwz_wjkCBXzpH4lY5zp0";
let SB = null, SB_USER = null, sbTimer = null;
let LETZTER_LOGIN = null;   // wird bei jeder Anmeldung neu gesetzt und mitgespeichert
let MEIN_GESPERRT = false;  // Admin-Sperre des eigenen Kontos (aus der Cloud gelesen)
let NUTZERNAME = null;
try { NUTZERNAME = localStorage.getItem("wl-nutzername") || null; } catch (e) { NUTZERNAME = null; }
let BESTEN_INKOGNITO = false;
try { BESTEN_INKOGNITO = localStorage.getItem("wl-besten-inkognito") === "1"; } catch (e) { BESTEN_INKOGNITO = false; }
let AUSZAHLUNGEN_CACHE = [];
let BESTEN_DATEN = null;
let BESTEN_ZEITRAUM = "gesamt";
let BESTEN_ZULETZT = 0;

function syncText(t) { const el = document.getElementById("konto-sync"); if (el) el.textContent = t; }
function kontoMeldung(t) { const el = document.getElementById("login-meldung"); if (el) el.textContent = t; }
function fehlermeldung(error) {
  const m = (error && error.message) || "";
  if (m.includes("Invalid login credentials")) return "E-Mail oder Passwort ist falsch.";
  if (m.includes("already registered")) return "Diese E-Mail ist schon registriert – bitte einfach anmelden.";
  if (m.includes("at least 6 characters")) return "Das Passwort braucht mindestens 6 Zeichen.";
  if (m.includes("valid email")) return "Bitte eine gültige E-Mail-Adresse eingeben.";
  return m || "Unbekannter Fehler.";
}
function cloudPush() {
  if (!SB || !SB_USER) return;
  clearTimeout(sbTimer);
  sbTimer = setTimeout(async () => {
    try {
      const { error } = await SB.from("user_state").upsert({
        user_id: SB_USER.id,
        data: { einsaetze: MEINE_EINSAETZE, gesetzt: GESETZT, quoten: MEINE_QUOTEN, eigeneScheine: EIGENE_SCHEINE, animGesehen: ANIM_GESEHEN, willkommenGesehen: WILLKOMMEN_GESEHEN, email: SB_USER.email || null, letzterLogin: LETZTER_LOGIN, gesperrt: MEIN_GESPERRT, nutzername: NUTZERNAME, bestenlisteInkognito: BESTEN_INKOGNITO, auszahlungen: DATEN ? simuliereKonto().auszahlungen.map(a => ({ datum: a.datum, betrag: Math.round(a.betrag * 100) / 100 })) : AUSZAHLUNGEN_CACHE },
        updated_at: new Date().toISOString()
      });
      if (error) throw error;
      syncText("✅ Synchronisiert um " + new Date().toLocaleTimeString("de-DE") + " Uhr – deine Scheine sind in deinem Konto gespeichert.");
    } catch (e) {
      syncText("⚠️ Abgleich fehlgeschlagen – deine Scheine bleiben auf diesem Gerät gespeichert.");
    }
  }, 500);
}
async function ladeCloud() {
  if (!SB || !SB_USER) return;
  try {
    const { data, error } = await SB.from("user_state").select("data").eq("user_id", SB_USER.id).maybeSingle();
    if (!error && data && data.data) {
      const cloud = data.data;
      MEINE_EINSAETZE = Object.assign({}, cloud.einsaetze || {}, MEINE_EINSAETZE);
      GESETZT = Object.assign({}, cloud.gesetzt || {}, GESETZT);
      MEINE_QUOTEN = Object.assign({}, cloud.quoten || {}, MEINE_QUOTEN);
      try { localStorage.setItem("wl-quoten", JSON.stringify(MEINE_QUOTEN)); } catch (e) {}
      if (Array.isArray(cloud.eigeneScheine)) {
        const lokaleIds = new Set(EIGENE_SCHEINE.map(s => s.id));
        EIGENE_SCHEINE = EIGENE_SCHEINE.concat(cloud.eigeneScheine.filter(s => !lokaleIds.has(s.id)));
        try { localStorage.setItem("wl-eigene-scheine", JSON.stringify(EIGENE_SCHEINE)); } catch (e) {}
      }
      if (cloud.animGesehen && !ANIM_GESEHEN) {
        ANIM_GESEHEN = cloud.animGesehen;
        try { localStorage.setItem("wl-anim-gesehen", ANIM_GESEHEN); } catch (e) {}
      }
      if (cloud.willkommenGesehen && !WILLKOMMEN_GESEHEN) {
        WILLKOMMEN_GESEHEN = true;
        try { localStorage.setItem("wl-willkommen", "1"); } catch (e) {}
      }
      if (cloud.nutzername && !NUTZERNAME) {
        NUTZERNAME = cloud.nutzername;
        try { localStorage.setItem("wl-nutzername", NUTZERNAME); } catch (e) {}
      }
      if (typeof cloud.bestenlisteInkognito === "boolean") {
        BESTEN_INKOGNITO = cloud.bestenlisteInkognito;
        try { localStorage.setItem("wl-besten-inkognito", BESTEN_INKOGNITO ? "1" : "0"); } catch (e) {}
      }
      if (Array.isArray(cloud.auszahlungen)) AUSZAHLUNGEN_CACHE = cloud.auszahlungen;
      // Admin-Sperre prüfen: gesperrte Konten sehen nur den Sperr-Hinweis.
      MEIN_GESPERRT = !!cloud.gesperrt;
      if (MEIN_GESPERRT && !istAdmin()) {
        document.getElementById("sperr-overlay").hidden = false;
      }
      try { localStorage.setItem("wl-einsaetze", JSON.stringify(MEINE_EINSAETZE)); } catch (e) {}
      try { localStorage.setItem("wl-gesetzt", JSON.stringify(GESETZT)); } catch (e) {}
    }
    cloudPush();
    if (DATEN) zeichneAlles();
  } catch (e) { /* lokal weiterarbeiten */ }
}
// Automatische Abmeldung nach 1 Stunde ohne Aktivität (Chanti-Regel).
const ABMELDUNG_NACH_MS = 60 * 60 * 1000;
let letzteAktivitaet = Date.now();
try { letzteAktivitaet = parseInt(localStorage.getItem("wl-letzte-aktivitaet") || "0", 10) || Date.now(); } catch (e) { /* ignorieren */ }
let letzteAktivitaetSpeichern = 0;
function aktivitaetMerken() {
  letzteAktivitaet = Date.now();
  if (letzteAktivitaet - letzteAktivitaetSpeichern > 10000) {
    letzteAktivitaetSpeichern = letzteAktivitaet;
    try { localStorage.setItem("wl-letzte-aktivitaet", String(letzteAktivitaet)); } catch (e) { /* ignorieren */ }
  }
}
["pointerdown", "keydown", "touchstart", "click"].forEach(ev =>
  document.addEventListener(ev, aktivitaetMerken, { passive: true }));
setInterval(async () => {
  if (SB_USER && Date.now() - letzteAktivitaet > ABMELDUNG_NACH_MS) {
    try { await SB.auth.signOut(); } catch (e) { /* ignorieren */ }
    SB_USER = null;
    kontoUI();
    kontoMeldung("Du wurdest nach 1 Stunde ohne Aktivität automatisch abgemeldet. Bitte melde dich erneut an.");
  }
}, 30000);

// Admin-Bereich: Nur das Admin-Konto (Chanti) sieht alle Nutzerdaten.
// Die Datenbank gibt die fremden Zeilen auch nur an dieses Konto heraus.
const ADMIN_EMAIL = "david.twartz@web.de";
function istAdmin() {
  return !!(SB_USER && (SB_USER.email || "").toLowerCase() === ADMIN_EMAIL);
}
function statistikFuer(einsaetzeMap, gesetztMap, quotenMap, eigeneListe) {
  const start = (DATEN.meta && DATEN.meta.startguthaben) || 50;
  const grenze = (DATEN.meta && DATEN.meta.auszahlGrenze) || 70;
  const key = k => k.datum + "#" + k.id;
  const quoteVon = k => (quotenMap && quotenMap[key(k)] > 1) ? quotenMap[key(k)] : kombiGesamtquote(k);
  const gesetzte = (DATEN.kombis || []).filter(k => gesetztMap[key(k)]);
  const eigeneEntschieden = (eigeneListe || [])
    .filter(s => s.status === "gewonnen" || s.status === "verloren")
    .map(s => ({
      datum: s.datum, anstoss: s.erstelltAm || (s.datum + "T20:00:00"), status: s.status,
      // Wie in tippBilanz/simuliereKonto: eigene Scheine MIT 5,3 % Gebühr
      // (der Nutzer spielt sie real bei Betano) und auf Cent gerundet,
      // damit die Admin-Ansicht exakt zur Nutzer-Bilanz passt.
      bilanz: s.status === "gewonnen" ? rundeCent(auszahlungNachGebuehr(s.einsatz, s.quote) - s.einsatz) : -s.einsatz
    }));
  const entschieden = gesetzte
    .filter(k => k.status === "gewonnen" || k.status === "verloren")
    .map(k => {
      const einsatz = (einsaetzeMap[key(k)] != null ? einsaetzeMap[key(k)] : k.einsatz);
      const bilanz = k.status === "gewonnen"
        ? rundeCent(auszahlungNachGebuehr(einsatz, quoteVon(k)) - einsatz)
        : -einsatz;
      return { datum: k.datum, anstoss: (k.beine[0] && k.beine[0].anstoss) || "", status: k.status, bilanz };
    })
    .concat(eigeneEntschieden)
    .sort((a, b) => (a.datum + a.anstoss).localeCompare(b.datum + b.anstoss));
  let konto = start, ausgezahlt = 0;
  for (const t of entschieden) {
    konto += t.bilanz;
    if (konto > grenze) { ausgezahlt += konto - start; konto = start; }
  }
  const offene = rundeCent(gesetzte.filter(k => k.status === "offen")
    .reduce((s, k) => s + (einsaetzeMap[key(k)] != null ? einsaetzeMap[key(k)] : k.einsatz), 0)
    + (eigeneListe || []).filter(s => s.status === "offen").reduce((s, x) => s + x.einsatz, 0));
  return {
    guthaben: konto, ausgezahlt, offene, frei: konto - offene,
    gesetztAnzahl: gesetzte.length,
    entschiedenAnzahl: entschieden.length,
    gewonnenAnzahl: entschieden.filter(t => t.status === "gewonnen").length,
    gesetzteScheine: gesetzte
  };
}
let ADMIN_ROWS = {};
async function ladeAdmin() {
  zeichneAdminTrend();
  const meldung = document.getElementById("admin-meldung");
  const inhalt = document.getElementById("admin-inhalt");
  if (!istAdmin() || !SB) return;
  meldung.textContent = "Wird geladen …";
  const { data, error } = await SB.from("user_state").select("user_id, data, updated_at").order("updated_at", { ascending: false });
  if (error) { meldung.textContent = "Fehler beim Laden: " + fehlermeldung(error); return; }
  ADMIN_ROWS = {};
  (data || []).forEach(r => { ADMIN_ROWS[r.user_id] = r; });
  meldung.textContent = (data || []).length + " registrierte Nutzer gefunden.";
  inhalt.innerHTML = (data || []).map(row => {
    const d = row.data || {};
    const st = statistikFuer(d.einsaetze || {}, d.gesetzt || {}, d.quoten || {}, d.eigeneScheine || []);
    const email = d.nutzername
      ? d.nutzername + (d.email ? " (" + d.email + ")" : "")
      : (d.email || ("Nutzer " + String(row.user_id).slice(0, 8)));
    const scheine = st.gesetzteScheine.map(k => {
      const key = k.datum + "#" + k.id;
      const einsatz = (d.einsaetze || {})[key] != null ? (d.einsaetze || {})[key] : k.einsatz;
      const statusTxt = k.status === "offen" ? "offen" : k.status === "gewonnen" ? "✓ gewonnen" : "✗ verloren";
      return `<li><span class="bein-spiel">${k.name}</span> <span class="bein-meta">${k.datum} · Einsatz ${euro(einsatz)} · Quote ${quoteFormat((d.quoten || {})[key] > 1 ? (d.quoten || {})[key] : kombiGesamtquote(k))} · ${statusTxt}</span></li>`;
    }).join("");
    return `
    <article class="karte">
      <div class="karte-kopf"><span class="liga">👤 ${email}</span><span class="abzeichen ${st.guthaben >= 50 ? "value-ja" : "value-nein"}">${euro(st.guthaben)}</span></div>
      <div class="tipp-box">
        <div class="kennzahlen-zeile">
          <div class="kz"><span class="wert">${st.gesetztAnzahl}</span><span class="name">Gesetzte Scheine</span></div>
          <div class="kz"><span class="wert">${euro(st.offene)}</span><span class="name">Offen gebunden</span></div>
          <div class="kz"><span class="wert">${st.gewonnenAnzahl}/${st.entschiedenAnzahl}</span><span class="name">Gewonnen / entschieden</span></div>
          <div class="kz"><span class="wert">${euro(st.ausgezahlt)}</span><span class="name">Ausgezahlt</span></div>
        </div>
      </div>
      ${scheine ? `<ul class="beine">${scheine}</ul>` : '<p class="zaehler">Noch keine Scheine gesetzt.</p>'}
      <p class="zaehler">Letzter Login: ${d.letzterLogin ? new Date(d.letzterLogin).toLocaleString("de-DE") : "noch nicht erfasst"} · Zuletzt aktiv: ${new Date(row.updated_at).toLocaleString("de-DE")}${d.gesperrt ? ' · <strong>🚫 GESPERRT</strong>' : ""}${d.bestenlisteInkognito ? " · 🏆 in Bestenliste inkognito" : ""}</p>
      <div class="konto-buttons">
        <button type="button" class="konto-btn sekundaer" data-admin-aktion="${d.gesperrt ? "entsperren" : "sperren"}" data-user-id="${row.user_id}">${d.gesperrt ? "Entsperren" : "🚫 Sperren"}</button>
        <button type="button" class="konto-btn sekundaer" data-admin-aktion="passwort" data-user-id="${row.user_id}" ${d.email ? "" : "disabled"}>Passwort-Mail senden</button>
        <button type="button" class="konto-btn sekundaer" data-admin-aktion="loeschen" data-user-id="${row.user_id}">Daten löschen</button>
      </div>
    </article>`;
  }).join("");
}
document.getElementById("admin-inhalt").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-admin-aktion]");
  if (!btn || !istAdmin()) return;
  const row = ADMIN_ROWS[btn.dataset.userId];
  if (!row) return;
  const meldung = document.getElementById("admin-meldung");
  const aktion = btn.dataset.adminAktion;
  if (aktion === "sperren" || aktion === "entsperren") {
    const neu = Object.assign({}, row.data || {}, { gesperrt: aktion === "sperren" });
    const { error } = await SB.from("user_state").update({ data: neu, updated_at: new Date().toISOString() }).eq("user_id", row.user_id);
    meldung.textContent = error ? "Fehler: " + fehlermeldung(error) : (aktion === "sperren" ? "Konto gesperrt. 🚫" : "Konto entsperrt. ✅");
    if (!error) ladeAdmin();
  } else if (aktion === "passwort") {
    const email = (row.data || {}).email;
    if (!email) { meldung.textContent = "Keine E-Mail gespeichert – Passwort-Mail nicht möglich."; return; }
    const { error } = await SB.auth.resetPasswordForEmail(email, { redirectTo: window.location.href });
    meldung.textContent = error ? "Fehler: " + fehlermeldung(error) : "Passwort-Zurücksetzen-Mail an " + email + " geschickt. ✅";
  } else if (aktion === "loeschen") {
    if (!confirm("Wirklich alle App-Daten dieses Nutzers löschen (Scheine, Einsätze, Kontostand)? Das Konto selbst bleibt bestehen und startet dann bei 50 € neu.")) return;
    const { error } = await SB.from("user_state").delete().eq("user_id", row.user_id);
    meldung.textContent = error ? "Fehler: " + fehlermeldung(error) : "Daten gelöscht. ✅";
    if (!error) ladeAdmin();
  }
});

// ---------- Admin-Statistik: Ersatz gegen Offiziell ----------
// Zeigt ALLE veröffentlichten Scheine und Spiele der Wettlounge
// (DATEN.kombis), getrennt nach Ersatz-Scheinen („ersatz“: true) und
// offiziellen (regulären) Scheinen. Reine Anzeige auf den geladenen Daten –
// predictions.json wird nicht verändert. Gerechnet wird mit den
// empfohlenen Einsätzen, Auszahlungen netto nach 5,3 % Gebühr,
// wie überall in der App.

function scheinBilanzVeroeffentlicht(k) {
  if (k.status === "gewonnen") return rundeCent(auszahlungNachGebuehr(k.einsatz, kombiGesamtquote(k)) - k.einsatz);
  if (k.status === "verloren") return -k.einsatz;
  return 0;
}

function trefferQuoteText(gewonnen, entschieden) {
  if (!entschieden) return "–";
  return (gewonnen / entschieden * 100).toFixed(1).replace(".", ",") + " %";
}

function kategorieWerte(liste) {
  const w = {
    kombis: liste.length, kombisOffen: 0, kombisGewonnen: 0, kombisVerloren: 0,
    spiele: 0, spieleOffen: 0, spieleGewonnen: 0, spieleVerloren: 0,
    einsaetze: 0, auszahlungen: 0, bilanz: 0
  };
  for (const k of liste) {
    w.einsaetze += k.einsatz;
    if (k.status === "offen") w.kombisOffen++;
    else if (k.status === "gewonnen" || k.status === "verloren") {
      if (k.status === "gewonnen") {
        w.kombisGewonnen++;
        w.auszahlungen += rundeCent(auszahlungNachGebuehr(k.einsatz, kombiGesamtquote(k)));
      } else w.kombisVerloren++;
      w.bilanz += scheinBilanzVeroeffentlicht(k);
    }
    for (const b of (k.beine || [])) {
      w.spiele++;
      if (b.status === "gewonnen") w.spieleGewonnen++;
      else if (b.status === "verloren") w.spieleVerloren++;
      else w.spieleOffen++;
    }
  }
  w.einsaetze = rundeCent(w.einsaetze);
  w.auszahlungen = rundeCent(w.auszahlungen);
  w.bilanz = rundeCent(w.bilanz);
  return w;
}

function tagNummerVon(datum) {
  const start = (DATEN && DATEN.meta && DATEN.meta.startDatum) || "2026-12-19";
  const diff = Math.round((new Date(datum + "T00:00:00") - new Date(start + "T00:00:00")) / 86400000);
  return diff + 1;
}

function kategorieKarte(titel, abzeichenHtml, w) {
  const kombiEntschieden = w.kombisGewonnen + w.kombisVerloren;
  const spieleEntschieden = w.spieleGewonnen + w.spieleVerloren;
  const hinweis = spieleEntschieden < STICHPROBEN_GRENZE
    ? `<p class="stichproben-hinweis">⚠️ Stichprobe zu klein – Trend nur vorläufig (${spieleEntschieden} abgerechnete Spiele, belastbar ab ${STICHPROBEN_GRENZE}).</p>`
    : "";
  return `
  <article class="karte">
    <div class="karte-kopf"><span class="liga">${titel}</span>${abzeichenHtml}</div>
    <div class="kennzahlen-zeile">
      <div class="kz"><span class="wert">${w.kombis}</span><span class="name">Kombis gesamt</span></div>
      <div class="kz"><span class="wert">${w.kombisGewonnen} / ${w.kombisVerloren}</span><span class="name">Kombis gewonnen / verloren</span></div>
      <div class="kz"><span class="wert">${w.kombisOffen}</span><span class="name">Kombis offen</span></div>
      <div class="kz"><span class="wert">${trefferQuoteText(w.kombisGewonnen, kombiEntschieden)}</span><span class="name">Kombi-Trefferquote</span></div>
    </div>
    <div class="kennzahlen-zeile trend-kz">
      <div class="kz"><span class="wert">${w.spiele}</span><span class="name">Spiele gesamt</span></div>
      <div class="kz"><span class="wert">${w.spieleGewonnen} / ${w.spieleVerloren}</span><span class="name">Spiele gewonnen / verloren</span></div>
      <div class="kz"><span class="wert">${w.spieleOffen}</span><span class="name">Spiele offen</span></div>
      <div class="kz"><span class="wert">${trefferQuoteText(w.spieleGewonnen, spieleEntschieden)}</span><span class="name">Spiele-Trefferquote</span></div>
    </div>
    <div class="kennzahlen-zeile trend-kz">
      <div class="kz"><span class="wert">${euro(w.einsaetze)}</span><span class="name">Einsätze gesamt</span></div>
      <div class="kz"><span class="wert">${euro(w.auszahlungen)}</span><span class="name">Auszahlungen netto</span></div>
      <div class="kz"><span class="wert ${w.bilanz > 0 ? "positiv" : w.bilanz < 0 ? "negativ" : ""}">${vorzeichenEuro(w.bilanz)}</span><span class="name">Netto-Bilanz (abgerechnet)</span></div>
    </div>
    ${hinweis}
  </article>`;
}

function zeichneAdminTrend() {
  const box = document.getElementById("admin-trend");
  if (!box) return;
  if (!istAdmin() || !DATEN) { box.innerHTML = ""; return; }
  const kombis = DATEN.kombis || [];
  const wOff = kategorieWerte(kombis.filter(k => !k.ersatz));
  const wErs = kategorieWerte(kombis.filter(k => k.ersatz));

  // Trend je Spieltag, getrennt nach Kategorie.
  const leerTag = () => ({ anzahl: 0, gewonnen: 0, verloren: 0, offen: 0, bilanz: 0 });
  const tageMap = {};
  for (const k of kombis) {
    const tag = tageMap[k.datum] || (tageMap[k.datum] = { off: leerTag(), ers: leerTag() });
    const ziel = k.ersatz ? tag.ers : tag.off;
    ziel.anzahl++;
    if (k.status === "gewonnen") { ziel.gewonnen++; ziel.bilanz += scheinBilanzVeroeffentlicht(k); }
    else if (k.status === "verloren") { ziel.verloren++; ziel.bilanz += scheinBilanzVeroeffentlicht(k); }
    else ziel.offen++;
  }
  const gwText = (z) => z.anzahl
    ? z.gewonnen + " / " + z.verloren + (z.offen ? " (" + z.offen + " offen)" : "")
    : "–";
  const bilanzZelle = (z) => z.anzahl
    ? `<span class="${z.bilanz > 0 ? "positiv" : z.bilanz < 0 ? "negativ" : ""}">${vorzeichenEuro(rundeCent(z.bilanz))}</span>`
    : "–";
  const zeilen = Object.keys(tageMap).sort().map(d => {
    const t = tageMap[d];
    return `<tr>
      <td>Tag ${tagNummerVon(d)}</td>
      <td>${new Date(d + "T00:00:00").toLocaleDateString("de-DE")}</td>
      <td class="zahl">${gwText(t.off)}</td>
      <td class="zahl">${bilanzZelle(t.off)}</td>
      <td class="zahl">${gwText(t.ers)}</td>
      <td class="zahl">${bilanzZelle(t.ers)}</td>
    </tr>`;
  }).join("");

  box.innerHTML = `
    <div class="karten">
      ${kategorieKarte("Offizielle Scheine (regulär)", '<span class="abzeichen offiziell-abzeichen">Offiziell</span>', wOff)}
      ${kategorieKarte("Ersatz-Scheine", '<span class="abzeichen ersatz-abzeichen">🔄 ERSATZ</span>', wErs)}
    </div>
    <h4 class="bereich-titel">📅 Trend je Tag</h4>
    <p class="zaehler">Gewonnene / verlorene Kombis und die Tages-Netto-Bilanz je Kategorie – so siehst du, ob Ersatz über die Tage besser oder schlechter läuft als Offiziell.</p>
    <div class="transparenz-wrap">
    <table class="transparenz-tabelle">
      <thead><tr><th>Tag</th><th>Datum</th><th class="zahl">Offiziell gew. / verl.</th><th class="zahl">Offiziell Bilanz</th><th class="zahl">Ersatz gew. / verl.</th><th class="zahl">Ersatz Bilanz</th></tr></thead>
      <tbody>${zeilen}</tbody>
    </table>
    </div>`;
}

function kontoUI() {
  // Login-Sperre: Inhalte und Navigation nur, wenn angemeldet.
  document.body.classList.toggle("eingeloggt", !!SB_USER);
  if (SB_USER) {
    const anzeige = document.getElementById("konto-email-anzeige");
    if (anzeige) anzeige.textContent = SB_USER.email || "";
  }
  const navAdmin = document.getElementById("nav-admin");
  if (navAdmin) navAdmin.hidden = !istAdmin();
  const nameAnzeige = document.getElementById("nutzername-anzeige");
  if (nameAnzeige) nameAnzeige.textContent = NUTZERNAME
    ? "Dein Nutzername: " + NUTZERNAME + " – damit kannst du dich auch anmelden."
    : "Noch kein Nutzername festgelegt – lege einen fest, dann geht die Anmeldung auch per Nutzername.";
  const chkInkognito = document.getElementById("chk-inkognito");
  if (chkInkognito) chkInkognito.checked = BESTEN_INKOGNITO;
}

// ---- Bestenliste (Auszahlungen: Woche / Monat / Gesamt) ----
async function ladeBestenliste() {
  if (!SB_USER) return;
  if (BESTEN_DATEN && Date.now() - BESTEN_ZULETZT < 60000) { zeichneBestenliste(); return; }
  const { data, error } = await SB.rpc("bestenliste");
  if (error) return;
  BESTEN_DATEN = data || [];
  BESTEN_ZULETZT = Date.now();
  zeichneBestenliste();
}

function zeichneBestenliste() {
  const box = document.getElementById("besten-liste");
  if (!box) return;
  document.querySelectorAll("[data-besten]").forEach(b =>
    b.classList.toggle("aktiv", b.dataset.besten === BESTEN_ZEITRAUM));
  if (!BESTEN_DATEN) { box.innerHTML = '<p class="leer">Bestenliste wird geladen …</p>'; return; }
  const zeilen = BESTEN_DATEN
    .map(r => ({ name: r.anzeigename, betrag: Number(r[BESTEN_ZEITRAUM] || 0) }))
    .filter(r => r.betrag > 0)
    .sort((a, b) => b.betrag - a.betrag);
  if (!zeilen.length) {
    box.innerHTML = '<p class="leer">Noch keine Auszahlungen in diesem Zeitraum. Die erste Auszahlung gibt es, sobald ein Konto über 70 € steigt.</p>';
    return;
  }
  box.innerHTML = zeilen.map((r, i) => `
    <div class="szenario-zeile rahmen-gruen">
      <span>${i + 1}. ${i === 0 ? "👑 " : ""}${r.name}</span>
      <strong>${euro(r.betrag)}</strong>
    </div>`).join("");
}
function initKonto() {
  if (!window.supabase) {
    kontoMeldung("Der Anmelde-Dienst ist gerade nicht erreichbar. Deine Scheine bleiben lokal auf diesem Gerät gespeichert.");
    return;
  }
  SB = window.supabase.createClient(SB_URL, SB_KEY);
  SB.auth.getSession().then(async ({ data }) => {
    SB_USER = (data.session && data.session.user) || null;
    // War das Gerät länger als 1 Stunde ohne Aktivität, gilt die Anmeldung nicht mehr.
    if (SB_USER && Date.now() - letzteAktivitaet > ABMELDUNG_NACH_MS) {
      try { await SB.auth.signOut(); } catch (e) { /* ignorieren */ }
      SB_USER = null;
      kontoMeldung("Du wurdest nach 1 Stunde ohne Aktivität automatisch abgemeldet. Bitte melde dich erneut an.");
    }
    if (SB_USER) LETZTER_LOGIN = new Date().toISOString();
    kontoUI();
    if (SB_USER) { aktivitaetMerken(); ladeCloud(); }
  });
  SB.auth.onAuthStateChange((_ereignis, session) => {
    SB_USER = (session && session.user) || null;
    kontoUI();
    if (SB_USER) ladeCloud();
  });
  document.getElementById("btn-login2").addEventListener("click", async () => {
    const eingabe = document.getElementById("login-email").value.trim();
    const pw = document.getElementById("login-passwort").value;
    if (!eingabe || !pw) { kontoMeldung("Bitte Nutzername oder E-Mail und Passwort eingeben."); return; }
    kontoMeldung("Anmeldung läuft …");
    let email = eingabe;
    if (!eingabe.includes("@")) {
      // Anmeldung per Nutzername: E-Mail über die Datenbank-Funktion auflösen.
      const { data, error: rpcFehler } = await SB.rpc("finde_email_zum_nutzernamen", { p_name: eingabe });
      if (rpcFehler || !data) { kontoMeldung("Nutzername nicht gefunden. Prüfe die Schreibweise oder nimm deine E-Mail."); return; }
      email = data;
    }
    const { error } = await SB.auth.signInWithPassword({ email, password: pw });
    kontoMeldung(error ? "Anmeldung fehlgeschlagen: " + fehlermeldung(error) : "");
  });
  document.getElementById("btn-register2").addEventListener("click", async () => {
    const email = document.getElementById("login-email").value.trim();
    const pw = document.getElementById("login-passwort").value;
    const nameFeld = document.getElementById("login-nutzername");
    if (nameFeld.hidden) {
      nameFeld.hidden = false;
      kontoMeldung("Bitte oben deine E-Mail lassen, hier einen Nutzernamen wählen und dann erneut auf „Registrieren“ tippen.");
      nameFeld.focus();
      return;
    }
    const nutzername = nameFeld.value.trim();
    if (!email.includes("@") || !pw) { kontoMeldung("Bitte eine gültige E-Mail und ein Passwort (mind. 6 Zeichen) eingeben."); return; }
    if (!/^[A-Za-z0-9_.-]{3,20}$/.test(nutzername)) { kontoMeldung("Nutzername: 3 bis 20 Zeichen, nur Buchstaben, Zahlen, Punkt, Unterstrich oder Bindestrich."); return; }
    kontoMeldung("Konto wird erstellt …");
    const { data: vorhandene } = await SB.rpc("finde_email_zum_nutzernamen", { p_name: nutzername });
    if (vorhandene) { kontoMeldung("Dieser Nutzername ist schon vergeben. Bitte einen anderen wählen."); return; }
    const { error } = await SB.auth.signUp({ email, password: pw });
    if (error) { kontoMeldung("Registrierung fehlgeschlagen: " + fehlermeldung(error)); return; }
    NUTZERNAME = nutzername;
    try { localStorage.setItem("wl-nutzername", nutzername); } catch (e) { /* ignorieren */ }
    kontoMeldung("Konto erstellt – du bist angemeldet. ✅");
    cloudPush();
    // Willkommens-Animation nur hier: nach Registrieren, nie nach Anmelden, nur einmal pro Konto.
    if (!WILLKOMMEN_GESEHEN) zeigeWillkommen();
  });
  document.getElementById("btn-logout").addEventListener("click", async () => {
    await SB.auth.signOut();
    SB_USER = null;
    kontoUI();
  });
  document.getElementById("sperr-abmelden").addEventListener("click", async () => {
    await SB.auth.signOut();
    SB_USER = null;
    document.getElementById("sperr-overlay").hidden = true;
    kontoUI();
  });
  document.querySelectorAll("[data-besten]").forEach(b =>
    b.addEventListener("click", () => { BESTEN_ZEITRAUM = b.dataset.besten; zeichneBestenliste(); }));
  document.getElementById("chk-inkognito").addEventListener("change", (e) => {
    BESTEN_INKOGNITO = e.target.checked;
    try { localStorage.setItem("wl-besten-inkognito", BESTEN_INKOGNITO ? "1" : "0"); } catch (err) { /* ignorieren */ }
    BESTEN_DATEN = null;
    cloudPush();
  });
  const eigDatumFeld = document.getElementById("eig-datum");
  if (eigDatumFeld) {
    const heuteFeld = new Date().toLocaleDateString("en-CA");
    eigDatumFeld.value = heuteFeld;
    eigDatumFeld.max = heuteFeld;
  }
  document.getElementById("btn-eigener").addEventListener("click", () => {
    const meldung = document.getElementById("eig-meldung");
    const name = document.getElementById("eig-name").value.trim();
    const quote = parseFloat(String(document.getElementById("eig-quote").value).replace(",", "."));
    const einsatz = parseFloat(String(document.getElementById("eig-einsatz").value).replace(",", "."));
    if (!name) { meldung.textContent = "Bitte einen Namen oder die Spiele eintragen."; return; }
    if (!(quote > 1)) { meldung.textContent = "Bitte eine Gesamtquote über 1,00 eintragen, z. B. 2,85."; return; }
    if (!(einsatz > 0)) { meldung.textContent = "Bitte einen Einsatz über 0 € eintragen."; return; }
    const heuteStr = new Date().toLocaleDateString("en-CA");
    const datumFeldWert = document.getElementById("eig-datum").value;
    const datum = datumFeldWert || heuteStr;
    if (datum > heuteStr) { meldung.textContent = "Das Datum darf nicht in der Zukunft liegen."; return; }
    if (DATEN && einsatz > simuliereKonto().frei) { meldung.textContent = "Der Einsatz ist höher als dein freies Guthaben – das Konto darf nicht unter 0 fallen."; return; }
    EIGENE_SCHEINE.push({
      id: Date.now(),
      datum, erstelltAm: new Date().toISOString(),
      name, quote: Math.round(quote * 100) / 100, einsatz: Math.round(einsatz * 100) / 100,
      status: "offen"
    });
    speichereEigeneScheine();
    document.getElementById("eig-name").value = "";
    document.getElementById("eig-quote").value = "";
    document.getElementById("eig-einsatz").value = "";
    document.getElementById("eig-datum").value = heuteStr;
    meldung.textContent = "Eigener Schein eingetragen ✅ – nach dem Spiel oben auf „Gewonnen“ oder „Verloren“ stellen.";
    if (DATEN) zeichneAlles();
  });
  document.getElementById("btn-nutzername").addEventListener("click", async () => {
    const feld = document.getElementById("nutzername-neu");
    const meldung = document.getElementById("pw-meldung");
    const name = feld.value.trim();
    if (!/^[A-Za-z0-9_.-]{3,20}$/.test(name)) { meldung.textContent = "Nutzername: 3 bis 20 Zeichen, nur Buchstaben, Zahlen, Punkt, Unterstrich oder Bindestrich."; return; }
    const { data: vorhandene } = await SB.rpc("finde_email_zum_nutzernamen", { p_name: name });
    if (vorhandene && vorhandene.toLowerCase() !== (SB_USER.email || "").toLowerCase()) {
      meldung.textContent = "Dieser Nutzername ist schon vergeben.";
      return;
    }
    NUTZERNAME = name;
    try { localStorage.setItem("wl-nutzername", name); } catch (e) { /* ignorieren */ }
    cloudPush();
    kontoUI();
    meldung.textContent = "Nutzername gespeichert: " + name + " ✅";
    feld.value = "";
  });
  document.getElementById("btn-passwort-aendern").addEventListener("click", async () => {
    const feld = document.getElementById("eigenes-passwort-neu");
    const meldung = document.getElementById("pw-meldung");
    const pw = feld.value;
    if (!pw || pw.length < 6) { meldung.textContent = "Das neue Passwort braucht mindestens 6 Zeichen."; return; }
    const { error } = await SB.auth.updateUser({ password: pw });
    meldung.textContent = error ? "Fehler: " + fehlermeldung(error) : "Passwort geändert. ✅";
    if (!error) feld.value = "";
  });
  document.getElementById("btn-passwort-vergessen").addEventListener("click", async () => {
    const email = document.getElementById("login-email").value.trim();
    if (!email) { kontoMeldung("Bitte oben deine E-Mail-Adresse eingeben, dann hier tippen."); return; }
    kontoMeldung("E-Mail zum Zurücksetzen wird geschickt …");
    const { error } = await SB.auth.resetPasswordForEmail(email, { redirectTo: window.location.href });
    kontoMeldung(error
      ? "Zurücksetzen fehlgeschlagen: " + fehlermeldung(error)
      : "E-Mail ist unterwegs. Öffne den Link in der E-Mail auf diesem Gerät – danach kannst du hier ein neues Passwort setzen.");
  });
  document.getElementById("btn-passwort-speichern").addEventListener("click", async () => {
    const pw = document.getElementById("neues-passwort").value;
    if (!pw || pw.length < 6) { kontoMeldung("Das neue Passwort braucht mindestens 6 Zeichen."); return; }
    const { error } = await SB.auth.updateUser({ password: pw });
    if (error) { kontoMeldung("Speichern fehlgeschlagen: " + fehlermeldung(error)); return; }
    document.getElementById("neues-passwort-box").hidden = true;
    document.body.classList.remove("passwort-modus");
    kontoMeldung("Neues Passwort gespeichert – du bist angemeldet. ✅");
  });
  SB.auth.onAuthStateChange((ereignis) => {
    if (ereignis === "PASSWORD_RECOVERY") {
      document.body.classList.add("passwort-modus");
      const box = document.getElementById("neues-passwort-box");
      if (box) box.hidden = false;
      kontoMeldung("Bitte setze jetzt dein neues Passwort.");
    }
  });
}
// Auszahlung nach Abzug der 5,3 % Gebühr auf die gesamte Auszahlung
// und möglicher Gewinn nach Gebühr und Einsatz.
function auszahlungNachGebuehr(einsatz, gesamtquote) { return einsatz * gesamtquote * 0.947; }
// Auf Cent runden – jede Schein-Bilanz wird gerundet, bevor sie ins Konto
// läuft, damit Summen und Einzelwerte nie um 1 Cent auseinanderlaufen.
function rundeCent(x) { return Math.round(x * 100) / 100; }
const FALLBACK = {
  "meta": {
    "app": "Chanti's Wettlounge",
    "auszahlGrenze": 70,
    "hinweis": "Aktuelle Daten der Wettlounge, täglich um 09:00 Uhr erneuert. Virtuelles Guthaben, keine echten Wetten, keine Wettberatung, keine Gewinn-Garantie.",
    "stand": "2026-12-27",
    "startguthaben": 50,
    "startDatum": "2026-12-19",
    "tag": 9
  },
  "tipps": [],
  "kombis": [
    {
      "id": 1,
      "datum": "2026-12-19",
      "name": "Ersatz-Kombi 1",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "FC Utrecht – SC Heerenveen 0:0, Bein verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle). FC Barcelona schießt 4,00 Tore pro Spiel (68 Tore in 17 Spielen, Ligabestwert) und Real Sociedad kassiert 2,00 pro Spiel; dazu Über 2,5 Tore als Marktquote 1,17 (keine Betano-Quote auffindbar, Markt-Schätzung). FC Utrecht kassiert 2,75 Tore pro Spiel, der SC Heerenveen schießt 2,12 pro Spiel, und alle letzten 6 direkten Duelle hatten mindestens 2 Tore – Über 1,5 Tore (Quote 1,17, Markt-Schätzung, aus der Über-2,5-Linie des Marktes abgeleitet). Ehrlich: Ohne Mehrwert-Prüfung ist die Buchmacher-Marge nicht geschlagen, und die Kombi-Chance (ca. 69 %) liegt deutlich unter den Einzel-Chancen.",
      "beine": [
        {
          "spiel": "FC Barcelona – Real Sociedad",
          "sportart": "Fußball",
          "liga": "La Liga",
          "anstoss": "2026-12-19T21:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.17,
          "wahrscheinlichkeit": 82,
          "status": "gewonnen",
          "ergebnis": "3:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.17
            },
            {
              "zeit": "2026-12-19T23:03:40+01:00",
              "quote": 1.17
            }
          ],
          "form": "Barcelona: 4,00 Tore/Spiel geschossen · Real Sociedad: 2,00/Spiel kassiert",
          "quoteSchluss": 1.17
        },
        {
          "spiel": "FC Utrecht – SC Heerenveen",
          "sportart": "Fußball",
          "liga": "Eredivisie",
          "anstoss": "2026-12-19T21:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.17,
          "wahrscheinlichkeit": 84,
          "status": "verloren",
          "ergebnis": "0:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.17
            },
            {
              "zeit": "2026-12-19T23:03:40+01:00",
              "quote": 1.14
            }
          ],
          "form": "Utrecht: 2,75 Tore/Spiel kassiert · Heerenveen: 2,12/Spiel geschossen · letzte 6 Duelle alle über 1,5 Tore",
          "quoteSchluss": 1.14
        }
      ]
    },
    {
      "id": 2,
      "datum": "2026-12-19",
      "name": "Ersatz-Kombi 2",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "RB Leipzig – Borussia Dortmund 2:0, Bein verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle). Bayer Leverkusen schießt 2,46 Tore pro Spiel, Eintracht Frankfurt kassiert 1,92 pro Spiel; alle letzten 6 direkten Duelle endeten mit mindestens 3 Toren und Leverkusen gewann alle 6 (klarer Lieblingsgegner) – Über 2,5 Tore (Marktquote 1,21, keine Betano-Quote auffindbar, Markt-Schätzung). RB Leipzigs Spiele haben im Schnitt 4,54 Tore (2,77 geschossen, 1,77 kassiert), und 4 der letzten 6 Duelle gegen Borussia Dortmund gingen über 2,5 Tore – Über 2,5 Tore (Marktquote 1,23, Markt-Schätzung). Ehrlich: Ohne Mehrwert-Prüfung ist die Marge nicht geschlagen; Kombi-Chance ca. 61 %.",
      "beine": [
        {
          "spiel": "Bayer 04 Leverkusen – Eintracht Frankfurt",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-19T15:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.21,
          "wahrscheinlichkeit": 79,
          "status": "gewonnen",
          "ergebnis": "4:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.21
            },
            {
              "zeit": "2026-12-19T18:00:35",
              "quote": 1.21
            }
          ],
          "form": "Leverkusen: 2,46 Tore/Spiel geschossen · Frankfurt: 1,92/Spiel kassiert · letzte 6 Duelle alle über 2,5 Tore",
          "quoteSchluss": 1.21
        },
        {
          "spiel": "RB Leipzig – Borussia Dortmund",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-19T18:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.23,
          "wahrscheinlichkeit": 77,
          "status": "verloren",
          "ergebnis": "2:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.23
            },
            {
              "zeit": "2026-12-19T20:29:32",
              "quote": 1.25
            }
          ],
          "form": "Leipzig: 4,54 Tore je Spiel (2,77 geschossen, 1,77 kassiert) · 4 der letzten 6 Duelle über 2,5 Tore",
          "quoteSchluss": 1.25
        }
      ]
    },
    {
      "id": 3,
      "datum": "2026-12-19",
      "name": "Ersatz-Kombi 3",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "1. FSV Mainz 05 – 1. FC Köln 2:2, Bein gewonnen",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle). Der FC Augsburg schießt 2,38 und kassiert 1,92 Tore pro Spiel (4,31 Tore je Spiel, zweithöchster Wert der Liga), Paderborn kassiert 1,62 pro Spiel – Über 2,5 Tore (Marktquote 1,35, keine Betano-Quote auffindbar, Markt-Schätzung). Mainz' Spiele haben 4,08 Tore im Schnitt (1,92 geschossen, 2,15 kassiert), und 4 der letzten 6 Duelle gegen Köln hatten mindestens 2 Tore – Über 1,5 Tore (Quote 1,20, Markt-Schätzung, aus der Über-2,5-Linie abgeleitet). Ehrlich: Kombi-Chance nur ca. 57 %, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "FC Augsburg – SC Paderborn 07",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-19T15:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.35,
          "wahrscheinlichkeit": 70,
          "status": "gewonnen",
          "ergebnis": "3:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.35
            },
            {
              "zeit": "2026-12-19T18:00:35",
              "quote": 1.4
            }
          ],
          "form": "Augsburg: 2,38 Tore/Spiel geschossen, 1,92 kassiert · Paderborn: 1,62/Spiel kassiert",
          "quoteSchluss": 1.4
        },
        {
          "spiel": "1. FSV Mainz 05 – 1. FC Köln",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-19T15:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.2,
          "wahrscheinlichkeit": 81,
          "status": "gewonnen",
          "ergebnis": "2:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.2
            },
            {
              "zeit": "2026-12-19T18:00:35",
              "quote": 1.14
            }
          ],
          "form": "Mainz: 4,08 Tore je Spiel (1,92 geschossen, 2,15 kassiert) · 4 der letzten 6 Duelle über 1,5 Tore",
          "quoteSchluss": 1.14
        }
      ]
    },
    {
      "id": 4,
      "datum": "2026-12-19",
      "name": "Ersatz-Kombi 4",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Norwich City – Wolverhampton Wanderers 3:1, Bein gewonnen",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle). Manchester City (Tabellenplatz 2, 2,00 Tore pro Spiel) gegen Hull City (Platz 6) – Sieg Manchester City (Marktquote 1,21, keine Betano-Quote auffindbar, Markt-Schätzung). Norwich Citys Spiele haben 3,48 Tore im Schnitt (1,95 geschossen, 1,52 kassiert), die der Wolverhampton Wanderers 2,76 – Über 1,5 Tore (Quote 1,21, Markt-Schätzung, aus der Über-2,5-Linie abgeleitet). Ehrlich: Kombi-Chance ca. 63 %, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "Manchester City – Hull City",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-19T16:00:00",
          "tipp": "Sieg Manchester City",
          "quote": 1.21,
          "wahrscheinlichkeit": 79,
          "status": "gewonnen",
          "ergebnis": "2:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.21
            },
            {
              "zeit": "2026-12-19T18:00:35",
              "quote": 1.22
            }
          ],
          "form": "Man City: Platz 2, 2,00 Tore/Spiel · Hull: Platz 6",
          "quoteSchluss": 1.22
        },
        {
          "spiel": "Norwich City – Wolverhampton Wanderers",
          "sportart": "Fußball",
          "liga": "Championship",
          "anstoss": "2026-12-19T16:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.21,
          "wahrscheinlichkeit": 80,
          "status": "gewonnen",
          "ergebnis": "3:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.21
            },
            {
              "zeit": "2026-12-19T18:00:35",
              "quote": 1.21
            }
          ],
          "form": "Norwich: 3,48 Tore je Spiel (1,95 geschossen, 1,52 kassiert) · Wolves: 2,76 Tore je Spiel",
          "quoteSchluss": 1.21
        }
      ]
    },
    {
      "id": 5,
      "datum": "2026-12-19",
      "name": "Ersatz-Kombi 5",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "SV 07 Elversberg – Hamburger SV 1:1, Bein verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle). Elversbergs Spiele haben 4,08 Tore im Schnitt (2,00 geschossen, 2,08 kassiert) und der Hamburger SV kassiert 2,15 Tore pro Spiel – Über 2,5 Tore (Marktquote 1,50, keine Betano-Quote auffindbar, Markt-Schätzung). Coventry City kassiert 2,20 Tore pro Spiel, und Bournemouth ist in den letzten 4 direkten Duellen ungeschlagen (3 Siege, 1 Unentschieden) – Sieg AFC Bournemouth (Marktquote 1,41, Markt-Schätzung). Ehrlich: Das ist der schwächste der fünf Ersatz-Scheine (Kombi-Chance nur ca. 43 %).",
      "beine": [
        {
          "spiel": "SV 07 Elversberg – Hamburger SV",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-19T15:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.5,
          "wahrscheinlichkeit": 63,
          "status": "verloren",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.5
            },
            {
              "zeit": "2026-12-19T18:00:35",
              "quote": 1.5
            }
          ],
          "form": "Elversberg: 4,08 Tore je Spiel (2,00 geschossen, 2,08 kassiert) · HSV: 2,15/Spiel kassiert",
          "quoteSchluss": 1.5
        },
        {
          "spiel": "AFC Bournemouth – Coventry City",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-19T16:00:00",
          "tipp": "Sieg AFC Bournemouth",
          "quote": 1.41,
          "wahrscheinlichkeit": 68,
          "status": "verloren",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-19T13:14:05",
              "quote": 1.41
            },
            {
              "zeit": "2026-12-19T18:00:35",
              "quote": 1.4
            }
          ],
          "form": "Coventry: 2,20 Tore/Spiel kassiert · Bournemouth in den letzten 4 Duellen ungeschlagen (3 Siege)",
          "quoteSchluss": 1.4
        }
      ]
    },
    {
      "id": 6,
      "datum": "2026-12-20",
      "name": "Ersatz-Kombi 1",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "SC Freiburg – VfB Stuttgart 1:1, Spiel verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle). SC Freiburg schießt 2,15 Tore pro Spiel und der VfB Stuttgart kassiert 1,77 pro Spiel; Freiburgs Spiele haben 3,23 Tore im Schnitt, Stuttgarts 3,38 – Über 2,5 Tore (beste Marktquote 1,64, keine Betano-Quote auffindbar, Markt-Schätzung). Union Berlins Spiele haben 3,31 Tore im Schnitt, Hoffenheims 3,38, und die direkten Duelle waren torreich: 3,5 bis 3,7 Tore pro Duell, 71 bis 80 Prozent über 2,5 Tore – Über 2,5 Tore (beste Marktquote 1,42, Markt-Schätzung). Ehrlich: Ohne Mehrwert-Prüfung ist die Buchmacher-Marge nicht geschlagen; Kombi-Chance nur ca. 42 Prozent.",
      "beine": [
        {
          "spiel": "SC Freiburg – VfB Stuttgart",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-20T15:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.64,
          "wahrscheinlichkeit": 62,
          "status": "verloren",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.64
            },
            {
              "zeit": "2026-12-20T17:26:38+01:00",
              "quote": 1.6
            }
          ],
          "form": "Freiburg: 2,15 Tore/Spiel geschossen, 1,08 kassiert · Stuttgart: 1,62 geschossen, 1,77 kassiert",
          "quoteSchluss": 1.6
        },
        {
          "spiel": "1. FC Union Berlin – TSG Hoffenheim",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-20T17:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.42,
          "wahrscheinlichkeit": 68,
          "status": "gewonnen",
          "ergebnis": "1:5",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.42
            },
            {
              "zeit": "2026-12-20T19:28:20+01:00",
              "quote": 1.4
            }
          ],
          "form": "Union: 3,31 Tore je Spiel, 2,46/Spiel kassiert · Hoffenheim: 3,38 Tore je Spiel · direkte Duelle 3,5–3,7 Tore pro Spiel",
          "quoteSchluss": 1.4
        }
      ]
    },
    {
      "id": 7,
      "datum": "2026-12-20",
      "name": "Ersatz-Kombi 2",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "FC Arsenal – Manchester United 3:2, Spiel gewonnen",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt. Brighton schießt 1,87 Tore pro Spiel und Ipswich kassiert 2,07 pro Spiel; mehrere Prognose-Modelle erwarten 3,1 bis 3,3 Tore in diesem Spiel – Über 2,5 Tore (beste Marktquote 1,54, keine Betano-Quote auffindbar, Markt-Schätzung). Manchester United kassiert 2,13 Tore pro Spiel, Arsenals Spiele und Uniteds Spiele (3,40 Tore im Schnitt) sind torreich, eine Vorschau sagt 3:1 für Arsenal voraus – Über 2,5 Tore (beste Marktquote 1,45, Markt-Schätzung). Ehrlich: Kombi-Chance nur ca. 38 Prozent, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "Brighton & Hove Albion – Ipswich Town",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-20T15:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.54,
          "wahrscheinlichkeit": 60,
          "status": "gewonnen",
          "ergebnis": "4:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.54
            },
            {
              "zeit": "2026-12-20T17:26:38+01:00",
              "quote": 1.49
            }
          ],
          "form": "Brighton: 1,87 Tore/Spiel geschossen, 0,73 kassiert · Ipswich: 2,07/Spiel kassiert · Modelle erwarten 3,1–3,3 Tore",
          "quoteSchluss": 1.49
        },
        {
          "spiel": "FC Arsenal – Manchester United",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-20T17:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.45,
          "wahrscheinlichkeit": 63,
          "status": "gewonnen",
          "ergebnis": "3:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.45
            },
            {
              "zeit": "2026-12-20T19:28:20+01:00",
              "quote": 1.41
            }
          ],
          "form": "Arsenal: 1,67 Tore/Spiel geschossen · Man United: 3,40 Tore je Spiel, 2,13/Spiel kassiert",
          "quoteSchluss": 1.41
        }
      ]
    },
    {
      "id": 8,
      "datum": "2026-12-20",
      "name": "Ersatz-Kombi 3",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Deportivo La Coruña – Real Madrid 0:3, Spiel gewonnen",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik, Tabelle und direkten Duellen ausgewählt. Málaga ist Tabellenletzter, noch ohne Sieg (0 Siege, 5 Unentschieden, 11 Niederlagen, 5 Punkte) und kassiert 2,50 Tore pro Spiel; Rayo Vallecano hat 18 Punkte – Sieg Rayo Vallecano (beste Marktquote 1,56, keine Betano-Quote auffindbar, Markt-Schätzung; ehrlich: Rayo schießt selbst nur 1,13 Tore pro Spiel). Real Madrid ist Zweiter mit 40 Punkten, schießt 2,59 Tore pro Spiel und hat die letzten 10 direkten Duelle gegen Deportivo alle gewonnen (8 davon über 2,5 Tore) – Sieg Real Madrid (beste Marktquote 1,19, Markt-Schätzung). Ehrlich: Kombi-Chance ca. 52 Prozent, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "Rayo Vallecano – FC Málaga",
          "sportart": "Fußball",
          "liga": "La Liga",
          "anstoss": "2026-12-20T14:00:00",
          "tipp": "Sieg Rayo Vallecano",
          "quote": 1.56,
          "wahrscheinlichkeit": 62,
          "status": "gewonnen",
          "ergebnis": "3:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.56
            },
            {
              "zeit": "2026-12-20T15:56:01+01:00",
              "quote": 1.5
            }
          ],
          "form": "Rayo: Platz 14, 18 Punkte · Málaga: Platz 20, 5 Punkte, 0 Siege, 2,50 Tore/Spiel kassiert",
          "quoteSchluss": 1.5
        },
        {
          "spiel": "Deportivo La Coruña – Real Madrid",
          "sportart": "Fußball",
          "liga": "La Liga",
          "anstoss": "2026-12-20T21:00:00",
          "tipp": "Sieg Real Madrid",
          "quote": 1.19,
          "wahrscheinlichkeit": 84,
          "status": "gewonnen",
          "ergebnis": "0:3",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.19
            },
            {
              "zeit": "2026-12-20T22:59:53+01:00",
              "quote": 1.22
            }
          ],
          "form": "Real Madrid: Platz 2, 40 Punkte, 2,59 Tore/Spiel · letzte 10 direkten Duelle alle gewonnen",
          "quoteSchluss": 1.22
        }
      ]
    },
    {
      "id": 9,
      "datum": "2026-12-20",
      "name": "Ersatz-Kombi 4",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Atalanta Bergamo – SSC Neapel 2:2, Spiel gewonnen",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt. Atalantas Spiele haben 3,67 Tore im Schnitt, Atalanta schießt 1,87 Tore pro Spiel – Über 2,5 Tore (beste Marktquote 1,42, keine Betano-Quote auffindbar, Markt-Schätzung). Borussia Mönchengladbachs Spiele haben 4,00 Tore im Schnitt und Gladbach kassiert 2,62 Tore pro Spiel – Über 1,5 Tore (Quote 1,25, Markt-Schätzung, aus der Über-2,5-Linie des Marktes abgeleitet; ehrlich: Schalke schießt nur 0,69 Tore pro Spiel, das Tor-Signal kommt fast nur von Gladbach). Ehrlich: Kombi-Chance ca. 53 Prozent, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "Atalanta Bergamo – SSC Neapel",
          "sportart": "Fußball",
          "liga": "Serie A",
          "anstoss": "2026-12-20T20:45:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.42,
          "wahrscheinlichkeit": 66,
          "status": "gewonnen",
          "ergebnis": "2:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.42
            },
            {
              "zeit": "2026-12-20T22:59:53+01:00",
              "quote": 1.44
            }
          ],
          "form": "Atalanta: 3,67 Tore je Spiel, 1,87/Spiel geschossen · Neapel: 1,33 geschossen, 1,07 kassiert",
          "quoteSchluss": 1.44
        },
        {
          "spiel": "FC Schalke 04 – Borussia Mönchengladbach",
          "sportart": "Fußball",
          "liga": "Bundesliga",
          "anstoss": "2026-12-20T19:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.25,
          "wahrscheinlichkeit": 80,
          "status": "gewonnen",
          "ergebnis": "2:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.25
            },
            {
              "zeit": "2026-12-20T21:29:21+01:00",
              "quote": 1.2
            }
          ],
          "form": "Gladbach: 4,00 Tore je Spiel, 2,62/Spiel kassiert · Schalke: 0,69/Spiel geschossen",
          "quoteSchluss": 1.2
        }
      ]
    },
    {
      "id": 10,
      "datum": "2026-12-20",
      "name": "Ersatz-Kombi 5",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Deportivo Alavés – FC Elche 2:0, Spiel gewonnen",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik und Tabelle ausgewählt. Deportivo Alavés steht mit 21 Punkten auf Platz 10, Elche mit 12 Punkten auf Platz 19; Elche kassiert 1,63 Tore pro Spiel, Alavés schießt 1,56 – Sieg Deportivo Alavés (beste Marktquote 1,85, keine Betano-Quote auffindbar, Markt-Schätzung). Monzas Spiele haben 3,60 Tore im Schnitt und Monza kassiert 2,00 Tore pro Spiel, Venedigs Spiele 2,40 – Über 1,5 Tore (Quote 1,28, Markt-Schätzung, aus der Über-2,5-Linie abgeleitet). Ehrlich: Das ist der schwächste Ersatz-Schein (Kombi-Chance ca. 44 Prozent), Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "Deportivo Alavés – FC Elche",
          "sportart": "Fußball",
          "liga": "La Liga",
          "anstoss": "2026-12-20T18:30:00",
          "tipp": "Sieg Deportivo Alavés",
          "quote": 1.85,
          "wahrscheinlichkeit": 56,
          "status": "gewonnen",
          "ergebnis": "2:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.85
            },
            {
              "zeit": "2026-12-20T20:29:15+01:00",
              "quote": 1.74
            }
          ],
          "form": "Alavés: Platz 10, 21 Punkte, 1,56 Tore/Spiel · Elche: Platz 19, 12 Punkte, 1,63/Spiel kassiert",
          "quoteSchluss": 1.74
        },
        {
          "spiel": "FC Venedig – AC Monza",
          "sportart": "Fußball",
          "liga": "Serie A",
          "anstoss": "2026-12-20T15:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.28,
          "wahrscheinlichkeit": 78,
          "status": "gewonnen",
          "ergebnis": "1:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-20T08:03:29+00:00",
              "quote": 1.28
            },
            {
              "zeit": "2026-12-20T17:26:38+01:00",
              "quote": 1.28
            }
          ],
          "form": "Monza: 3,60 Tore je Spiel, 2,00/Spiel kassiert · Venedig: 2,40 Tore je Spiel",
          "quoteSchluss": 1.28
        }
      ]
    },
    {
      "id": 11,
      "datum": "2026-12-21",
      "name": "Ersatz-Kombi 1",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Trabzonspor – Kocaelispor 0:1, Spiel verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle). Benfica schießt 41 Tore in dieser Saison, in den letzten 8 Spielen 3,25 Tore pro Spiel, Rio Ave kassiert 1,38 pro Spiel; die Modelle erwarten 3,5 bis 3,9 Tore in diesem Spiel – Über 2,5 Tore (Betano-Quote 1,33). Trabzonspor hat die letzten 5 Heimspiele alle gewonnen (12:0 Tore, 2,4 Tore pro Spiel) und die Modelle erwarten 2,6 bis 3,1 Tore – Über 1,5 Tore (beste Marktquote 1,20, keine Betano-Quote auffindbar, Markt-Schätzung). Ehrlich: Ohne Mehrwert-Prüfung ist die Buchmacher-Marge nicht geschlagen; Kombi-Chance nur ca. 56 Prozent.",
      "beine": [
        {
          "spiel": "Rio Ave FC – SL Benfica",
          "sportart": "Fußball",
          "liga": "Liga Portugal",
          "anstoss": "2026-12-21T19:45:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.33,
          "wahrscheinlichkeit": 74,
          "status": "gewonnen",
          "ergebnis": "2:5",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.33
            },
            {
              "zeit": "2026-12-21T21:43:20+01:00",
              "quote": 1.28
            }
          ],
          "form": "Benfica: 41 Saisontore, 3,25 Tore/Spiel in den letzten 8 Spielen · Rio Ave: 1,38/Spiel kassiert · Modelle erwarten 3,5–3,9 Tore",
          "quoteSchluss": 1.28
        },
        {
          "spiel": "Trabzonspor – Kocaelispor",
          "sportart": "Fußball",
          "liga": "Süper Lig",
          "anstoss": "2026-12-21T18:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.2,
          "wahrscheinlichkeit": 76,
          "status": "verloren",
          "ergebnis": "0:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.2
            },
            {
              "zeit": "2026-12-21T19:56:21+01:00",
              "quote": 1.22
            }
          ],
          "form": "Trabzonspor: letzte 5 Heimspiele alle gewonnen, 12:0 Tore · Modelle erwarten 2,6–3,1 Tore",
          "quoteSchluss": 1.22
        }
      ]
    },
    {
      "id": 12,
      "datum": "2026-12-21",
      "name": "Ersatz-Kombi 2",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Maccabi Haifa – Maccabi Tel Aviv 0:1, Spiel verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt. Wolfsburg schießt 2,83 Tore pro Spiel (34 Tore in 12 Spielen, Platz 2) und Union Berlin kassiert 1,83 pro Spiel (22 in 12); die letzten beiden direkten Duelle endeten 3:3 und 4:1 – Über 2,5 Tore (beste Marktquote 1,28, keine Betano-Quote auffindbar, Markt-Schätzung). Bei Maccabi Haifa gegen Maccabi Tel Aviv erwarten die Modelle 3,6 Tore (erwartete Tore 1,47 zu 2,18) und geben Über 2,5 Tore 68 bis 70 Prozent – Über 2,5 Tore (beste Marktquote 1,44, Markt-Schätzung). Ehrlich: Kombi-Chance nur ca. 50 Prozent, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "VfL Wolfsburg (Frauen) – 1. FC Union Berlin (Frauen)",
          "sportart": "Fußball",
          "liga": "Frauen-Bundesliga",
          "anstoss": "2026-12-21T18:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.28,
          "wahrscheinlichkeit": 73,
          "status": "gewonnen",
          "ergebnis": "4:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.28
            },
            {
              "zeit": "2026-12-21T19:56:21+01:00",
              "quote": 1.28
            }
          ],
          "form": "Wolfsburg: 34:14 Tore in 12 Spielen, Platz 2 · Union: 15:22, Platz 10 · letzte Duelle 3:3 und 4:1",
          "quoteSchluss": 1.28
        },
        {
          "spiel": "Maccabi Haifa – Maccabi Tel Aviv",
          "sportart": "Fußball",
          "liga": "Ligat ha'Al",
          "anstoss": "2026-12-21T19:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.44,
          "wahrscheinlichkeit": 69,
          "status": "verloren",
          "ergebnis": "0:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.44
            },
            {
              "zeit": "2026-12-21T21:43:20+01:00",
              "quote": 1.44
            }
          ],
          "form": "Modelle erwarten 3,6 Tore (erwartete Tore 1,47 zu 2,18) · Über 2,5 Tore bei 68–70 Prozent in zwei Modellen",
          "quoteSchluss": 1.44
        }
      ]
    },
    {
      "id": 13,
      "datum": "2026-12-21",
      "name": "Ersatz-Kombi 3",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "FC Chelsea – Aston Villa 0:2, Spiel verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik und Tabelle ausgewählt. Chelseas Spiele haben 3,80 Tore im Schnitt (30 geschossen, 27 kassiert in 15 Spielen), Aston Villas 3,33 (27 zu 23); die Modelle erwarten 3,2 bis 3,8 Tore – Über 2,5 Tore (beste Marktquote 1,53, keine Betano-Quote auffindbar, Markt-Schätzung). Universitatea Craiova hat die letzten 5 Heimspiele alle gewonnen (16:2 Tore, 3,2 Tore pro Spiel) und führt die Torbilanz 44:13 gegen 21:29 von Otelul an – Sieg Universitatea Craiova (beste Marktquote 1,35, Markt-Schätzung). Ehrlich: Kombi-Chance nur ca. 47 Prozent, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "FC Chelsea – Aston Villa",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-21T21:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.53,
          "wahrscheinlichkeit": 64,
          "status": "verloren",
          "ergebnis": "0:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.53
            },
            {
              "zeit": "2026-12-21T23:01:01+01:00",
              "quote": 1.57
            }
          ],
          "form": "Chelsea: 3,80 Tore je Spiel (30:27) · Aston Villa: 3,33 Tore je Spiel (27:23) · Modelle erwarten 3,2–3,8 Tore",
          "quoteSchluss": 1.57
        },
        {
          "spiel": "Universitatea Craiova – Otelul Galati",
          "sportart": "Fußball",
          "liga": "Liga I (Rumänien)",
          "anstoss": "2026-12-21T19:00:00",
          "tipp": "Sieg Universitatea Craiova",
          "quote": 1.35,
          "wahrscheinlichkeit": 73,
          "status": "gewonnen",
          "ergebnis": "6:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.35
            },
            {
              "zeit": "2026-12-21T21:43:20+01:00",
              "quote": 1.25
            }
          ],
          "form": "Craiova: letzte 5 Heimspiele alle gewonnen, 16:2 Tore · Torbilanz 44:13 gegen 21:29",
          "quoteSchluss": 1.25
        }
      ]
    },
    {
      "id": 14,
      "datum": "2026-12-21",
      "name": "Ersatz-Kombi 4",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "FC Famalicao – FC Porto 3:4, Spiel gewonnen",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik und Tabelle ausgewählt. Athletic Bilbao schießt 1,63 Tore pro Spiel, Real Betis 1,75, und Betis kassiert 1,44 pro Spiel; die Modelle erwarten 3,0 Tore – Über 2,5 Tore (beste Marktquote 1,70, keine Betano-Quote auffindbar, Markt-Schätzung). Der FC Porto ist Tabellenführer, ungeschlagen (13 Siege, 1 Unentschieden) mit 2,43 Toren pro Spiel, Famalicao kassiert 1,50 pro Spiel und hat in 9 direkten Duellen noch nie gegen Porto gewonnen (6 Porto-Siege) – Sieg FC Porto (beste Marktquote 1,42, Markt-Schätzung). Ehrlich: Das ist der schwächste Ersatz-Schein, Kombi-Chance nur ca. 39 Prozent.",
      "beine": [
        {
          "spiel": "Athletic Bilbao – Real Betis Sevilla",
          "sportart": "Fußball",
          "liga": "La Liga",
          "anstoss": "2026-12-21T21:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.7,
          "wahrscheinlichkeit": 58,
          "status": "gewonnen",
          "ergebnis": "2:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.7
            },
            {
              "zeit": "2026-12-21T23:01:01+01:00",
              "quote": 1.57
            }
          ],
          "form": "Athletic: 26:17 Tore in 16 Spielen · Betis: 28:23 · Modelle erwarten 3,0 Tore",
          "quoteSchluss": 1.57
        },
        {
          "spiel": "FC Famalicao – FC Porto",
          "sportart": "Fußball",
          "liga": "Liga Portugal",
          "anstoss": "2026-12-21T21:45:00",
          "tipp": "Sieg FC Porto",
          "quote": 1.42,
          "wahrscheinlichkeit": 67,
          "status": "gewonnen",
          "ergebnis": "3:4",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.42
            },
            {
              "zeit": "2026-12-21T23:45:34+01:00",
              "quote": 1.36
            }
          ],
          "form": "Porto: Platz 1, 40 Punkte, 13 Siege in 14 Spielen, 34:9 Tore · Famalicao: Platz 10, 20:21 Tore · 9 Duelle ohne Famalicao-Sieg",
          "quoteSchluss": 1.36
        }
      ]
    },
    {
      "id": 15,
      "datum": "2026-12-21",
      "name": "Ersatz-Kombi 5",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "FK Safa Baku – Qarabag FK 2:2, Spiel verloren",
      "ersatz": true,
      "begruendung": "ERSATZ-Schein – ohne Mehrwert-Nachweis, nur nach Tor-Statistik ausgewählt. Bei HamKam gegen Kongsvinger (Aufstiegs-Endspiel, Hinspiel 1:1) erwarten zwei Modelle 3,4 bis 3,5 Tore und geben Über 2,5 Tore 63 bis 66 Prozent – Über 2,5 Tore (beste Marktquote 1,48, keine Betano-Quote auffindbar, Markt-Schätzung; ehrlich: Es ist ein Endspiel, das kann vorsichtig werden). Qarabag steht mit 23:12 Toren auf Platz 3, Safa Baku mit 11:25 auf Platz 11 und ist zu Hause seit 7 Spielen ohne Sieg; die Modelle erwarten 3,15 Tore und geben Qarabag 73 Prozent – Sieg Qarabag FK (beste Marktquote 1,28, Markt-Schätzung). Ehrlich: Kombi-Chance nur ca. 48 Prozent, Marge nicht geschlagen.",
      "beine": [
        {
          "spiel": "HamKam – Kongsvinger IL",
          "sportart": "Fußball",
          "liga": "Eliteserien (Aufstiegs-Endspiel)",
          "anstoss": "2026-12-21T18:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.48,
          "wahrscheinlichkeit": 66,
          "status": "verloren",
          "ergebnis": "1:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.48
            },
            {
              "zeit": "2026-12-21T19:56:21+01:00",
              "quote": 1.48
            }
          ],
          "form": "Modelle erwarten 3,4–3,5 Tore · Über 2,5 Tore bei 63–66 Prozent · Hinspiel 1:1",
          "quoteSchluss": 1.48
        },
        {
          "spiel": "FK Safa Baku – Qarabag FK",
          "sportart": "Fußball",
          "liga": "Premyer Liqa (Aserbaidschan)",
          "anstoss": "2026-12-21T15:00:00",
          "tipp": "Sieg Qarabag FK",
          "quote": 1.28,
          "wahrscheinlichkeit": 73,
          "status": "verloren",
          "ergebnis": "2:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-21T09:01:55+01:00",
              "quote": 1.28
            },
            {
              "zeit": "2026-12-21T16:59:58+01:00",
              "quote": 1.25
            }
          ],
          "form": "Qarabag: Platz 3, 23:12 Tore · Safa: Platz 11, 11:25 Tore, zu Hause 7 Spiele ohne Sieg",
          "quoteSchluss": 1.25
        }
      ]
    },
    {
      "id": 16,
      "datum": "2026-12-22",
      "name": "Kombi 1",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Sporting Lissabon – GD Estoril Praia 3:1, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Inter Mailand schießt 3,00 Tore pro Spiel (48 Tore in 16 Ligaspielen) und kassiert 1,56; Lazio Rom schießt 2,50 pro Spiel (40:15) und ist als Tabellenführer ungeschlagen; Über 2,5 Tore kam in 13 von 16 Inter-Spielen und 12 von 16 Lazio-Spielen, die Modelle erwarten 3,1 bis 3,2 Tore – Über 2,5 Tore (Quote 1,56, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 65 Prozent. Sporting Lissabon schießt 2,36 Tore pro Spiel (33 in 14), Estoril kassiert 1,77 pro Spiel (23 in 13) und steht auf Platz 18; die letzten 5 direkten Duelle gewann alle Sporting, die Modelle erwarten 3,3 bis 3,9 Tore – Über 2,5 Tore (Quote 1,35 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 70 Prozent. Ehrlich: Die vervielfachte Buchmacher-Marge drückt die Kombi-Chance auf nur etwa 46 Prozent.",
      "beine": [
        {
          "spiel": "Inter Mailand – Lazio Rom",
          "sportart": "Fußball",
          "liga": "Italienischer Supercup",
          "anstoss": "2026-12-22T21:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.56,
          "wahrscheinlichkeit": 65,
          "status": "gewonnen",
          "ergebnis": "1:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.56
            },
            {
              "zeit": "2026-12-22T23:43:14+01:00",
              "quote": 1.5
            }
          ],
          "form": "Inter: 48 Tore in 16 Ligaspielen (3,00/Spiel), 25 kassiert · Lazio: 40:15 Tore, Platz 1, ungeschlagen · Über 2,5 in 13 von 16 Inter-Spielen",
          "quoteSchluss": 1.5
        },
        {
          "spiel": "Sporting Lissabon – GD Estoril Praia",
          "sportart": "Fußball",
          "liga": "Liga Portugal",
          "anstoss": "2026-12-22T21:45:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.35,
          "wahrscheinlichkeit": 70,
          "status": "gewonnen",
          "ergebnis": "3:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.35
            },
            {
              "zeit": "2026-12-22T23:43:14+01:00",
              "quote": 1.33
            }
          ],
          "form": "Sporting: 33 Tore in 14 Spielen (2,36/Spiel) · Estoril: 7:23 in 13 Spielen, Platz 18 · letzte 5 Duelle alle Sporting-Siege",
          "quoteSchluss": 1.33
        }
      ]
    },
    {
      "id": 17,
      "datum": "2026-12-22",
      "name": "Kombi 2",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Istanbul Başakşehir – Bursaspor 2:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Fenerbahçe schießt zu Hause 2,9 Tore pro Spiel, Erzincanspor schießt 2,0 bis 2,4 pro Spiel; die Spiele beider Teams haben im Schnitt 3,2 bis 3,3 Tore und 75 Prozent der letzten Spiele beider Teams gingen über 2,5 Tore – Über 2,5 Tore (Quote 1,33, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 72 Prozent. Die Spiele von Başakşehir und Bursaspor haben im Schnitt je 3,5 Tore; Başakşehir schießt zu Hause 2,8 Tore pro Spiel und kassiert 1,4, Bursaspor schießt auswärts 2,5 pro Spiel; zwei Modelle erwarten rund 4,0 Tore – Über 2,5 Tore (Quote 1,62, Markt-Schätzung), ehrliche Chance etwa 65 Prozent. Ehrlich: Pokalspiele können durch Wechsel in der Startelf anders laufen; die Kombi-Chance liegt nur bei etwa 47 Prozent.",
      "beine": [
        {
          "spiel": "Fenerbahçe Istanbul – 24 Erzincanspor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-22T18:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.33,
          "wahrscheinlichkeit": 72,
          "status": "gewonnen",
          "ergebnis": "6:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.33
            },
            {
              "zeit": "2026-12-22T20:28:00+01:00",
              "quote": 1.17
            }
          ],
          "form": "Fenerbahçe: 2,9 Tore/Spiel zu Hause · Erzincanspor: 2,0 Tore/Spiel · Spiele beider Teams im Schnitt 3,2–3,3 Tore",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.17
        },
        {
          "spiel": "Istanbul Başakşehir – Bursaspor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-22T16:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.62,
          "wahrscheinlichkeit": 65,
          "status": "verloren",
          "ergebnis": "2:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.62
            },
            {
              "zeit": "2026-12-22T18:30:17+01:00",
              "quote": 1.6
            }
          ],
          "form": "Başakşehir: Spiele im Schnitt 3,5 Tore, 2,8 Tore/Spiel zu Hause · Bursaspor: 2,5 Tore/Spiel auswärts · Modelle erwarten rund 4,0 Tore",
          "quoteSchluss": 1.6
        }
      ]
    },
    {
      "id": 18,
      "datum": "2026-12-22",
      "name": "Kombi 3",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Sporting Braga – Académico Viseu 3:2, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. ES Tunis ist Zweiter mit 21 Punkten, hat die letzten 5 Heimspiele alle gewonnen und in 35 direkten Duellen 21-mal gegen Zarzis gewonnen; Zarzis ist Dreizehnter mit 10 Punkten und hat die letzten 5 Auswärtsspiele alle verloren – Sieg ES Tunis (Quote 1,27, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 72 Prozent. Braga schießt zu Hause 2,2 Tore pro Spiel und nimmt 2,0 Punkte pro Heimspiel; mehrere Modelle erwarten 2,0 Tore von Braga und 2,7 bis 3,0 Tore gesamt gegen den Aufsteiger Académico Viseu – Sieg Sporting Braga (Quote 1,41 aus dem Quotenvergleich mit mehreren Anbietern, Markt-Schätzung), ehrliche Chance etwa 62 Prozent; ehrlich: Einzelne Modelle geben Braga nur 43 bis 56 Prozent, deshalb ist das das unsicherste Spiel des Scheins. Kombi-Chance nur etwa 45 Prozent.",
      "beine": [
        {
          "spiel": "ES Tunis – ES Zarzis",
          "sportart": "Fußball",
          "liga": "Ligue 1 (Tunesien)",
          "anstoss": "2026-12-22T14:00:00",
          "tipp": "Sieg ES Tunis",
          "quote": 1.27,
          "wahrscheinlichkeit": 72,
          "status": "gewonnen",
          "ergebnis": "3:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.27
            },
            {
              "zeit": "2026-12-22T16:28:06+01:00",
              "quote": 1.27
            }
          ],
          "form": "ES Tunis: Platz 2, 21 Punkte, letzte 5 Heimspiele alle gewonnen · Zarzis: Platz 13, 10 Punkte, letzte 5 Auswärtsspiele alle verloren · 21 Tunis-Siege in 35 Duellen",
          "quoteSchluss": 1.27
        },
        {
          "spiel": "Sporting Braga – Académico Viseu",
          "sportart": "Fußball",
          "liga": "Liga Portugal",
          "anstoss": "2026-12-22T19:45:00",
          "tipp": "Sieg Sporting Braga",
          "quote": 1.41,
          "wahrscheinlichkeit": 62,
          "status": "gewonnen",
          "ergebnis": "3:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.41
            },
            {
              "zeit": "2026-12-22T21:42:01+01:00",
              "quote": 1.42
            }
          ],
          "form": "Braga: 2,2 Tore/Spiel zu Hause, 2,0 Punkte pro Heimspiel · Modelle erwarten 2,0 Braga-Tore, gesamt 2,7–3,0 Tore",
          "quoteSchluss": 1.42
        }
      ]
    },
    {
      "id": 19,
      "datum": "2026-12-22",
      "name": "Kombi 4",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "FC Goa – Mohun Bagan Super Giant 2:1, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Die Spiele von Yeşilyurt Belediyespor haben im Schnitt 4,2 Tore, das Team schießt 2,8 Tore pro Spiel; Kasımpaşa schießt 1,7 pro Spiel und die Modelle erwarten 3,1 bis 3,2 Tore gesamt – Über 2,5 Tore (Quote 1,50, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 62 Prozent. Goa schießt 1,89 Tore pro Spiel (17 in 9) und kassiert 1,44; in den letzten 5 Goa-Spielen fielen 12:8 Tore, Mohun Bagan steht mit 15:11 Toren auf Platz 2; die Modelle erwarten 2,9 Tore – Über 1,5 Tore (Quote 1,19, Markt-Schätzung), ehrliche Chance etwa 78 Prozent. Ehrlich: Die Kombi-Chance liegt trotz der hohen Einzel-Chance bei Goa nur bei etwa 48 Prozent.",
      "beine": [
        {
          "spiel": "Kasımpaşa Istanbul – Malatya Yeşilyurtspor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-22T14:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.5,
          "wahrscheinlichkeit": 62,
          "status": "gewonnen",
          "ergebnis": "5:3",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.5
            },
            {
              "zeit": "2026-12-22T16:28:06+01:00",
              "quote": 1.5
            }
          ],
          "form": "Yeşilyurt: Spiele im Schnitt 4,2 Tore, 2,8 Tore/Spiel · Kasımpaşa: 1,7 Tore/Spiel · Modelle erwarten 3,1–3,2 Tore",
          "quoteSchluss": 1.5
        },
        {
          "spiel": "FC Goa – Mohun Bagan Super Giant",
          "sportart": "Fußball",
          "liga": "Indian Super League",
          "anstoss": "2026-12-22T15:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.19,
          "wahrscheinlichkeit": 78,
          "status": "gewonnen",
          "ergebnis": "2:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.19
            },
            {
              "zeit": "2026-12-22T18:30:17+01:00",
              "quote": 1.18
            }
          ],
          "form": "Goa: 17:13 Tore in 9 Spielen, letzte 5 Spiele 12:8 Tore · Mohun Bagan: 15:11 in 10 Spielen, Platz 2 · Modelle erwarten 2,9 Tore",
          "quoteSchluss": 1.18
        }
      ]
    },
    {
      "id": 20,
      "datum": "2026-12-22",
      "name": "Kombi 5",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Bengaluru FC – Punjab FC 0:0, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Bei Konyaspor gegen Ümraniyespor erwarten die Modelle 2,85 bis 3,5 Tore gesamt und geben Über 1,5 Tore 71 bis 78 Prozent – Über 1,5 Tore (Quote 1,20, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 76 Prozent. Bengaluru ist Tabellenführer und ungeschlagen (6 Siege, 2 Unentschieden, 16:8 Tore) gegen Punjab auf Platz 8 (12 Punkte, 9:10 Tore); in 14 direkten Duellen gewann Bengaluru 8-mal bei nur 2 Punjab-Siegen – Sieg oder Unentschieden Bengaluru (Quote 1,25, Markt-Schätzung), ehrliche Chance etwa 79 Prozent; ehrlich als Warnung: Punjab gewann die letzten zwei Gastspiele in Bengaluru. Kombi-Chance etwa 60 Prozent, der stärkste Schein des Tages, aber keine Garantie.",
      "beine": [
        {
          "spiel": "Konyaspor – Ümraniyespor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-22T12:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.2,
          "wahrscheinlichkeit": 76,
          "status": "gewonnen",
          "ergebnis": "2:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.2
            },
            {
              "zeit": "2026-12-22T14:28:08+01:00",
              "quote": 1.22
            }
          ],
          "form": "Modelle erwarten 2,85–3,5 Tore gesamt · Über 1,5 Tore bei 71–78 Prozent in drei Modellen",
          "quoteSchluss": 1.22
        },
        {
          "spiel": "Bengaluru FC – Punjab FC",
          "sportart": "Fußball",
          "liga": "Indian Super League",
          "anstoss": "2026-12-22T12:30:00",
          "tipp": "Sieg oder Unentschieden Bengaluru FC",
          "quote": 1.25,
          "wahrscheinlichkeit": 79,
          "status": "gewonnen",
          "ergebnis": "0:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-22T09:02:57+01:00",
              "quote": 1.25
            },
            {
              "zeit": "2026-12-22T14:28:08+01:00",
              "quote": 1.22
            }
          ],
          "form": "Bengaluru: Platz 1, ungeschlagen (6 Siege, 2 Unentschieden), 16:8 Tore · Punjab: Platz 8, 12 Punkte, 9:10 Tore · 8 Bengaluru-Siege in 14 Duellen",
          "warnung": "Punjab gewann die letzten zwei Gastspiele in Bengaluru",
          "quoteSchluss": 1.22
        }
      ]
    },
    {
      "id": 21,
      "datum": "2026-12-23",
      "name": "Kombi 1",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Johor Darul Ta'zim – Selangor FC 4:0, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Johor Darul Ta'zim schießt 4,0 Tore pro Spiel (36 Tore in 9 Spielen, 0 kassiert) und Selangor 3,3 pro Spiel (30 in 9); beide Teams gingen in 8 von 9 Spielen über 2,5 Tore, die letzten 5 direkten Duelle gewann alle Johor mit insgesamt 18 Toren, die Modelle erwarten 3,7 bis 4,0 Tore – Über 2,5 Tore (Quote 1,36 aus dem Quotenvergleich, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 71 Prozent. Galatasaray: Die Spiele haben im Schnitt 3,8 Tore, die Modelle erwarten 3,5 bis 3,6 Tore und geben Über 2,5 Tore 70 bis 75 Prozent – Über 2,5 Tore (Quote 1,27 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 71 Prozent. Ehrlich: Die vervielfachte Buchmacher-Marge drückt die Kombi-Chance auf nur etwa 50 Prozent.",
      "beine": [
        {
          "spiel": "Johor Darul Ta'zim – Selangor FC",
          "sportart": "Fußball",
          "liga": "Super League (Malaysia)",
          "anstoss": "2026-12-23T13:15:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.36,
          "wahrscheinlichkeit": 71,
          "status": "gewonnen",
          "ergebnis": "4:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.36
            },
            {
              "zeit": "2026-12-23T22:27:44+01:00",
              "quote": 1.36
            }
          ],
          "form": "Johor: 36:0 Tore in 9 Spielen, 8 von 9 Spielen über 2,5 Tore · Selangor: 30:10 Tore · letzte 5 Duelle alle Johor-Siege, 18 Tore",
          "quoteSchluss": 1.36
        },
        {
          "spiel": "Galatasaray Istanbul – Muşspor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-23T18:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.27,
          "wahrscheinlichkeit": 71,
          "status": "gewonnen",
          "ergebnis": "7:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.27
            },
            {
              "zeit": "2026-12-23T20:57:24+01:00",
              "quote": 1.2
            }
          ],
          "form": "Galatasaray-Spiele: 3,8 Tore im Schnitt · Modelle erwarten 3,5–3,6 Tore, Über 2,5 Tore bei 70–75 Prozent",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.2
        }
      ]
    },
    {
      "id": 22,
      "datum": "2026-12-23",
      "name": "Kombi 2",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Uthai Thani FC – Buriram United 1:1, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Buriram United schießt 2,1 Tore pro Spiel (21 in den letzten 10 Spielen), Uthai Thani kassiert 1,7 pro Spiel (17 in 10); die Modelle erwarten 3,2 bis 3,3 Tore und geben Über 2,5 Tore 61 bis 72 Prozent – Über 2,5 Tore (Quote 1,57 aus dem Quotenvergleich, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 63 Prozent. PAOK ist klarer Lieblingsgegner von Larissa: 13 Siege und 5 Unentschieden in 18 direkten Duellen, noch keine Niederlage; die Modelle geben PAOK 63 bis 83 Prozent und erwarten 1,8 PAOK-Tore – Sieg PAOK Thessaloniki (Quote 1,15 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 74 Prozent. Ehrlich: Die Kombi-Chance liegt nur bei etwa 47 Prozent.",
      "beine": [
        {
          "spiel": "Uthai Thani FC – Buriram United",
          "sportart": "Fußball",
          "liga": "Thai League 1",
          "anstoss": "2026-12-23T13:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.57,
          "wahrscheinlichkeit": 63,
          "status": "verloren",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.57
            },
            {
              "zeit": "2026-12-23T14:59:28+01:00",
              "quote": 1.57
            }
          ],
          "form": "Buriram: 21:10 Tore in den letzten 10 Spielen · Uthai Thani: 11:17 · Modelle erwarten 3,2–3,3 Tore",
          "quoteSchluss": 1.57
        },
        {
          "spiel": "PAOK Thessaloniki – AE Larissa",
          "sportart": "Fußball",
          "liga": "Griechischer Pokal",
          "anstoss": "2026-12-23T18:00:00",
          "tipp": "Sieg PAOK Thessaloniki",
          "quote": 1.15,
          "wahrscheinlichkeit": 74,
          "status": "gewonnen",
          "ergebnis": "4:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.15
            },
            {
              "zeit": "2026-12-23T20:57:24+01:00",
              "quote": 1.14
            }
          ],
          "form": "PAOK in 18 direkten Duellen ungeschlagen (13 Siege, 5 Unentschieden) · Modelle: PAOK bei 63–83 Prozent",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.14
        }
      ]
    },
    {
      "id": 23,
      "datum": "2026-12-23",
      "name": "Kombi 3",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Al-Ahli – Al-Nassr 1:3, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Aris Thessaloniki wird mit 2,67 erwarteten Toren gegen Niki Volou gerechnet, Über 1,5 Tore liegt in den Modellen bei 82 Prozent und auch die Statistik-Seite sieht mindestens 2 Tore – Über 1,5 Tore (Quote 1,18, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 80 Prozent; ehrlich: Eine Quelle sieht ein Unentschieden fast gleichauf mit einem Aris-Sieg, deshalb hier nur die Tor-Linie. Al-Ahli gegen Al-Nassr: Die direkten Duelle haben 3,5 Tore im Schnitt, 60 Prozent gingen über 2,5 Tore, das Endspiel im Vorjahr endete 2:2, und die Modelle erwarten 3,0 bis 3,2 Tore – Über 2,5 Tore (Quote 1,53 aus dem Quotenvergleich mit Bet365 bei 1,57, Markt-Schätzung), ehrliche Chance etwa 62 Prozent. Ehrlich: Es ist ein Endspiel und kann vorsichtig beginnen; die Kombi-Chance liegt nur bei etwa 50 Prozent.",
      "beine": [
        {
          "spiel": "Aris Thessaloniki – Niki Volou",
          "sportart": "Fußball",
          "liga": "Griechischer Pokal",
          "anstoss": "2026-12-23T14:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.18,
          "wahrscheinlichkeit": 80,
          "status": "gewonnen",
          "ergebnis": "2:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.18
            },
            {
              "zeit": "2026-12-23T16:00:47+01:00",
              "quote": 1.2
            }
          ],
          "form": "Aris: 2,67 erwartete Tore · Über 1,5 Tore bei 82 Prozent in den Modellen",
          "quoteSchluss": 1.2
        },
        {
          "spiel": "Al-Ahli – Al-Nassr",
          "sportart": "Fußball",
          "liga": "Saudi Supercup (Finale)",
          "anstoss": "2026-12-23T17:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.53,
          "wahrscheinlichkeit": 62,
          "status": "gewonnen",
          "ergebnis": "1:3",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.53
            },
            {
              "zeit": "2026-12-23T18:58:36+01:00",
              "quote": 1.57
            }
          ],
          "form": "Direkte Duelle: 3,5 Tore im Schnitt, 60 Prozent über 2,5 Tore · Modelle erwarten 3,0–3,2 Tore · Vorjahres-Endspiel 2:2",
          "quoteSchluss": 1.57
        }
      ]
    },
    {
      "id": 24,
      "datum": "2026-12-23",
      "name": "Kombi 4",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Persib Bandung – Bhayangkara FC 0:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Persib Bandung ist zu Hause in den letzten 10 Heimspielen ungeschlagen (8 Siege, 2 Unentschieden), Bhayangkara auswärts in 10 Spielen ohne Sieg; Über 2,5 Tore kam bei 60 Prozent der Persib-Heimspiele und 70 Prozent der Bhayangkara-Auswärtsspiele, die Modelle erwarten 2,8 bis 3,1 Tore – Über 2,5 Tore (Quote 1,54 aus dem Quotenvergleich, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 60 Prozent. Arbroath hatte in 6 Heimspielen in Folge mindestens 3 Tore, Inverness in 8 von 10 Auswärtsspielen; die Modelle erwarten 2,7 bis 2,8 Tore und geben Über 1,5 Tore 74 bis 76 Prozent – Über 1,5 Tore (Quote 1,22 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 75 Prozent. Ehrlich: Die Kombi-Chance liegt nur bei etwa 45 Prozent.",
      "beine": [
        {
          "spiel": "Persib Bandung – Bhayangkara FC",
          "sportart": "Fußball",
          "liga": "Liga 1 (Indonesien)",
          "anstoss": "2026-12-23T13:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.54,
          "wahrscheinlichkeit": 60,
          "status": "verloren",
          "ergebnis": "0:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.54
            },
            {
              "zeit": "2026-12-23T14:59:28+01:00",
              "quote": 1.57
            }
          ],
          "form": "Persib: zu Hause 8 Siege, 2 Unentschieden in 10 Spielen · Über 2,5 Tore in 60 Prozent der Heim- und 70 Prozent der Bhayangkara-Auswärtsspiele",
          "quoteSchluss": 1.57
        },
        {
          "spiel": "FC Arbroath – Inverness CT",
          "sportart": "Fußball",
          "liga": "Championship (Schottland)",
          "anstoss": "2026-12-23T20:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.22,
          "wahrscheinlichkeit": 75,
          "status": "verloren",
          "ergebnis": "0:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.22
            },
            {
              "zeit": "2026-12-23T22:27:44+01:00",
              "quote": 1.22
            }
          ],
          "form": "Arbroath: 6 Heimspiele in Folge mit mindestens 3 Toren · Inverness: 8 von 10 Auswärtsspielen mit mindestens 3 Toren · Über 1,5 Tore bei 74–76 Prozent",
          "quoteSchluss": 1.22
        }
      ]
    },
    {
      "id": 25,
      "datum": "2026-12-23",
      "name": "Kombi 5",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Zamalek SC – Talaea El Gaish 1:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Al Masry gegen El Gouna: In 85 Prozent der Al-Masry-Spiele und 77 Prozent der El-Gouna-Spiele fielen über 1,5 Tore, die Modelle erwarten 2,3 Tore und geben Über 1,5 Tore 66 bis 67 Prozent – Über 1,5 Tore (Quote 1,36 aus dem Quotenvergleich, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 67 Prozent. Zamalek gegen Talaea El Gaish: Die Modelle erwarten nur 2,1 Tore und geben Über 1,5 Tore 63 Prozent – Über 1,5 Tore (Quote 1,43 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 63 Prozent; ehrlich: Das ist das schwächste Spiel des Tages, weil beide Teams torarm spielen. Die Kombi-Chance liegt nur bei etwa 42 Prozent.",
      "beine": [
        {
          "spiel": "Al Masry – El Gouna FC",
          "sportart": "Fußball",
          "liga": "Premier League (Ägypten)",
          "anstoss": "2026-12-23T16:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.36,
          "wahrscheinlichkeit": 67,
          "status": "gewonnen",
          "ergebnis": "5:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.36
            },
            {
              "zeit": "2026-12-23T18:58:36+01:00",
              "quote": 1.4
            }
          ],
          "form": "Über 1,5 Tore in 85 Prozent der Al-Masry- und 77 Prozent der El-Gouna-Spiele · Modelle erwarten 2,3 Tore",
          "quoteSchluss": 1.4
        },
        {
          "spiel": "Zamalek SC – Talaea El Gaish",
          "sportart": "Fußball",
          "liga": "Premier League (Ägypten)",
          "anstoss": "2026-12-23T19:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.43,
          "wahrscheinlichkeit": 63,
          "status": "verloren",
          "ergebnis": "1:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-23T09:00:50+01:00",
              "quote": 1.43
            },
            {
              "zeit": "2026-12-23T20:57:24+01:00",
              "quote": 1.44
            }
          ],
          "form": "Modelle erwarten 2,1 Tore, Über 1,5 Tore bei 63 Prozent · schwächstes Tor-Signal des Tages",
          "quoteSchluss": 1.44
        }
      ]
    },
    {
      "id": 26,
      "datum": "2026-12-24",
      "name": "Kombi 1",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Beşiktaş Istanbul – Eskişehirspor 5:0, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Beşiktaş schießt in den letzten 10 Spielen 2,6 Tore pro Spiel (26 Tore), 8 dieser 10 Spiele gingen über 2,5 Tore, und die Modelle erwarten 3,6 bis 4,8 Tore gesamt – Über 2,5 Tore (Quote 1,16 aus dem Quotenvergleich mit mehreren Anbietern, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 80 Prozent. Kocaelispor schießt 2,0 Tore pro Spiel und ist in 6 direkten Duellen gegen Keçiörengücü ungeschlagen (5 Siege, 1 Unentschieden), Keçiörengücü schießt 1,7 pro Spiel, die Modelle erwarten 2,9 Tore und geben Über 1,5 Tore 79 bis 86 Prozent – Über 1,5 Tore (Quote 1,15, Markt-Schätzung), ehrliche Chance etwa 80 Prozent. Ehrlich: Die vervielfachte Buchmacher-Marge drückt die Kombi-Chance auf nur etwa 64 Prozent.",
      "beine": [
        {
          "spiel": "Beşiktaş Istanbul – Eskişehirspor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-24T18:30:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.16,
          "wahrscheinlichkeit": 80,
          "status": "gewonnen",
          "ergebnis": "5:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.16
            },
            {
              "zeit": "2026-12-24T20:30:06+01:00",
              "quote": 1.11
            }
          ],
          "form": "Beşiktaş: 26 Tore in den letzten 10 Spielen (2,6/Spiel), 8 von 10 über 2,5 Tore · Modelle erwarten 3,6–4,8 Tore",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.11
        },
        {
          "spiel": "Keçiörengücü – Kocaelispor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-24T13:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.15,
          "wahrscheinlichkeit": 80,
          "status": "gewonnen",
          "ergebnis": "2:4",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.15
            },
            {
              "zeit": "2026-12-24T14:57:40+01:00",
              "quote": 1.14
            }
          ],
          "form": "Kocaelispor: 2,0 Tore/Spiel, in 6 Duellen ungeschlagen (5 Siege) · Keçiörengücü: 1,7 Tore/Spiel · Modelle erwarten 2,9 Tore",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.14
        }
      ]
    },
    {
      "id": 27,
      "datum": "2026-12-24",
      "name": "Kombi 2",
      "einsatz": 0.5,
      "status": "gewonnen",
      "ergebnis": "Trabzonspor – Sebat Gençlikspor 4:1, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Trabzonspor gewann 7 der letzten 8 Heimspiele (19:1 Tore), Sebat kassierte 7 Tore in den letzten 2 Spielen und Sebats Ligaspiele haben 4,12 Tore im Schnitt; die Modelle erwarten 3,3 bis 3,9 Tore und geben Über 2,5 Tore 73 bis 82 Prozent – Über 2,5 Tore (Quote 1,14 aus dem Quotenvergleich, Bet365 bei 1,14, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 76 Prozent. Lamphun kassiert 2,8 Tore pro Spiel, Ratchaburi schießt 1,5 pro Spiel, die Modelle erwarten 3,2 Tore und geben Über 1,5 Tore 80 bis 84 Prozent – Über 1,5 Tore (Quote 1,20, Markt-Schätzung), ehrliche Chance etwa 81 Prozent. Ehrlich: Die Kombi-Chance liegt trotz der hohen Einzel-Chancen nur bei etwa 62 Prozent.",
      "beine": [
        {
          "spiel": "Trabzonspor – Sebat Gençlikspor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-24T17:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.14,
          "wahrscheinlichkeit": 76,
          "status": "gewonnen",
          "ergebnis": "4:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.14
            },
            {
              "zeit": "2026-12-24T19:45:16+01:00",
              "quote": 1.1
            }
          ],
          "form": "Trabzonspor: 7 der letzten 8 Heimspiele gewonnen, 19:1 Tore · Sebat: 4,12 Tore je Ligaspiel, 7 Gegentore in 2 Spielen · Modelle erwarten 3,3–3,9 Tore",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.1
        },
        {
          "spiel": "Lamphun Warrior – Ratchaburi FC",
          "sportart": "Fußball",
          "liga": "Thai League 1",
          "anstoss": "2026-12-24T13:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.2,
          "wahrscheinlichkeit": 81,
          "status": "gewonnen",
          "ergebnis": "2:3",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.2
            },
            {
              "zeit": "2026-12-24T14:57:40+01:00",
              "quote": 1.2
            }
          ],
          "form": "Lamphun: 2,8 Gegentore/Spiel · Ratchaburi: 1,5 Tore/Spiel · Modelle erwarten 3,2 Tore, Über 1,5 Tore bei 80–84 Prozent",
          "quoteSchluss": 1.2
        }
      ]
    },
    {
      "id": 28,
      "datum": "2026-12-24",
      "name": "Kombi 3",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Al Kuwait SC – Al Fahaheel 2:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Al Kuwait schießt 2,4 Tore pro Spiel, Al Fahaheel kassiert 2,1 bis 2,8 pro Spiel; die letzten 5 bis 6 direkten Duelle hatten 4,2 bis 4,3 Tore im Schnitt (zuletzt 4:1 für Al Kuwait am 14. Dezember), die Modelle erwarten 4,0 bis 4,1 Tore und geben Über 2,5 Tore 70 bis 78 Prozent – Über 2,5 Tore (Quote 1,44 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 72 Prozent. Khorfakkan kassiert 2,4 Tore pro Spiel (auswärts 2,5), Al Nasr schießt zu Hause 1,7 pro Spiel, die Modelle erwarten 3,2 bis 3,4 Tore und geben Über 1,5 Tore 83 bis 85 Prozent – Über 1,5 Tore (Quote 1,14, Markt-Schätzung), ehrliche Chance etwa 83 Prozent. Ehrlich: Die Kombi-Chance liegt nur bei etwa 60 Prozent.",
      "beine": [
        {
          "spiel": "Al Kuwait SC – Al Fahaheel",
          "sportart": "Fußball",
          "liga": "Emir Cup (Kuwait)",
          "anstoss": "2026-12-24T17:45:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.44,
          "wahrscheinlichkeit": 72,
          "status": "verloren",
          "ergebnis": "2:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.44
            },
            {
              "zeit": "2026-12-24T20:30:06+01:00",
              "quote": 1.5
            }
          ],
          "form": "Al Kuwait: 2,4 Tore/Spiel · Al Fahaheel: 2,1–2,8 Gegentore/Spiel · letzte Duelle 4,2–4,3 Tore im Schnitt, zuletzt 4:1 · Modelle erwarten 4,0–4,1 Tore",
          "quoteSchluss": 1.5
        },
        {
          "spiel": "Al Nasr Dubai – Khorfakkan",
          "sportart": "Fußball",
          "liga": "Pro League (Vereinigte Arabische Emirate)",
          "anstoss": "2026-12-24T13:50:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.14,
          "wahrscheinlichkeit": 83,
          "status": "gewonnen",
          "ergebnis": "3:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.14
            },
            {
              "zeit": "2026-12-24T15:51:19+01:00",
              "quote": 1.14
            }
          ],
          "form": "Khorfakkan: 2,4 Gegentore/Spiel, auswärts 2,5 · Al Nasr: 1,7 Tore/Spiel zu Hause · Modelle erwarten 3,2–3,4 Tore, Über 1,5 Tore bei 83–85 Prozent",
          "quoteSchluss": 1.14
        }
      ]
    },
    {
      "id": 29,
      "datum": "2026-12-24",
      "name": "Kombi 4",
      "einsatz": 0.5,
      "status": "verloren",
      "ergebnis": "Göztepe Izmir – Çorum FK 0:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Gaziantep schießt 1,5 Tore pro Spiel und kassiert 1,5, Balıkesirspor schießt auswärts 2,2 pro Spiel und ging in 8 der letzten 10 Auswärtsspiele mit Toren an beiden Enden vom Platz; die Modelle erwarten 3,5 bis 3,6 Tore und geben Über 2,5 Tore 62 bis 83 Prozent – Über 2,5 Tore (Quote 1,22 aus dem Quotenvergleich, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 68 Prozent. Çorum kassiert 2,1 bis 2,3 Tore pro Spiel und ging in 80 bis 90 Prozent seiner Spiele über 2,5 Tore, Göztepe schießt 1,5 bis 1,75 pro Spiel und gewann das letzte Duell am 25. Oktober 2:0; die Modelle erwarten 3,4 Tore – Über 2,5 Tore (Quote 1,52, Markt-Schätzung), ehrliche Chance etwa 64 Prozent. Ehrlich: Das ist der schwächste Schein des Tages, die Kombi-Chance liegt nur bei etwa 44 Prozent.",
      "beine": [
        {
          "spiel": "Gaziantep FK – Balıkesirspor",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-24T11:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.22,
          "wahrscheinlichkeit": 68,
          "status": "gewonnen",
          "ergebnis": "5:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.22
            },
            {
              "zeit": "2026-12-24T12:57:21+01:00",
              "quote": 1.28
            }
          ],
          "form": "Gaziantep: 1,5 Tore/Spiel geschossen und kassiert · Balıkesirspor: 2,2 Tore/Spiel auswärts · Modelle erwarten 3,5–3,6 Tore",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.28
        },
        {
          "spiel": "Göztepe Izmir – Çorum FK",
          "sportart": "Fußball",
          "liga": "Türkischer Pokal",
          "anstoss": "2026-12-24T15:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.52,
          "wahrscheinlichkeit": 64,
          "status": "verloren",
          "ergebnis": "0:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-24T09:01:40+01:00",
              "quote": 1.52
            },
            {
              "zeit": "2026-12-24T17:00:00+01:00",
              "quote": 1.52
            }
          ],
          "form": "Çorum: 2,1–2,3 Gegentore/Spiel, 80–90 Prozent der Spiele über 2,5 Tore · Göztepe: 1,5–1,75 Tore/Spiel, letztes Duell 2:0 gewonnen · Modelle erwarten 3,4 Tore",
          "warnung": "Wechsel in der Startelf im Pokal möglich",
          "quoteSchluss": 1.52
        }
      ]
    },
    {
      "id": 30,
      "datum": "2026-12-25",
      "name": "Kombi 1",
      "einsatz": 0.48,
      "status": "verloren",
      "ergebnis": "Al-Jazira Abu Dhabi – Al-Dhafra FC 2:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Maccabi Netanya schießt in den letzten 5 Spielen 2,2 bis 2,5 Tore pro Spiel (11 Tore in 5 Spielen), die Modelle erwarten 3,3 bis 3,7 Tore gesamt und geben Über 2,5 Tore 66 bis 70 Prozent – Über 2,5 Tore (Quote 1,38 aus dem Quotenvergleich mit mehreren Anbietern, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 68 Prozent. Al-Jazira ist Tabellenführer (19:7 Tore in 10 Spielen, 1,90 Tore pro Spiel), Al-Dhafra kassiert 1,82 Tore pro Spiel (13:20 in 11 Spielen); die letzten 5 direkten Duelle hatten im Schnitt 4,4 Tore, die Modelle erwarten 3,0 bis 3,6 Tore – Über 2,5 Tore (Quote 1,44, Bet365-Quote aus dem Quotenvergleich, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 65 Prozent. Ehrlich: Die vervielfachte Buchmacher-Marge drückt die Kombi-Chance auf nur etwa 44 Prozent. Feiertags-Spieltag mit dünnem Programm – deshalb heute nur 2 statt 5 Scheine.",
      "beine": [
        {
          "spiel": "Maccabi Netanya – Hapoel Kfar Saba",
          "sportart": "Fußball",
          "liga": "Israelischer Pokal",
          "anstoss": "2026-12-25T13:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.38,
          "wahrscheinlichkeit": 68,
          "status": "gewonnen",
          "ergebnis": "3:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-25T09:01:15+01:00",
              "quote": 1.38
            },
            {
              "zeit": "2026-12-25T15:15:11+01:00",
              "quote": 1.44
            }
          ],
          "form": "Netanya: 11 Tore in den letzten 5 Spielen (2,2/Spiel) · Modelle erwarten 3,3–3,7 Tore gesamt",
          "quoteSchluss": 1.44
        },
        {
          "spiel": "Al-Jazira Abu Dhabi – Al-Dhafra FC",
          "sportart": "Fußball",
          "liga": "Pro League (Vereinigte Arabische Emirate)",
          "anstoss": "2026-12-25T13:50:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.44,
          "wahrscheinlichkeit": 65,
          "status": "verloren",
          "ergebnis": "2:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-25T09:01:15+01:00",
              "quote": 1.44
            },
            {
              "zeit": "2026-12-25T15:53:00+01:00",
              "quote": 1.44
            }
          ],
          "form": "Al-Jazira: 19:7 Tore in 10 Spielen, Platz 1 · Al-Dhafra: 13:20 in 11 Spielen · letzte 5 Duelle im Schnitt 4,4 Tore",
          "quoteSchluss": 1.44
        }
      ]
    },
    {
      "id": 31,
      "datum": "2026-12-25",
      "name": "Kombi 2",
      "einsatz": 0.48,
      "status": "gewonnen",
      "ergebnis": "Shabab Al-Ahli Dubai – Al-Wahda FC 1:2, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Persepolis ist Zweiter (28:9 Tore in 16 Spielen, 1,75 Tore pro Spiel), Chadormalu kassiert 1,50 Tore pro Spiel (17:24); in 5 direkten Duellen gewann Persepolis 3-mal und verlor nie – Sieg Persepolis FC (Betano-Quote 1,23 aus dem Quotenvergleich), ehrliche Chance etwa 73 Prozent; ehrlich dazu: Die direkten Duelle waren torarm (im Schnitt nur 1,0 Tore), deshalb hier kein Tor-Markt. Cong An Ha Noi ist Zweiter (21:9 Tore in 12 Spielen) und schießt in den letzten 5 Spielen 1,8 Tore pro Spiel bei 1,7 kassierten; Bac Ninh schießt nur 0,8 pro Spiel – Über 1,5 Tore (Quote 1,14 aus dem Quotenvergleich, keine Betano-Quote auffindbar, Markt-Schätzung), ehrliche Chance etwa 76 Prozent. Shabab Al-Ahli gegen Al-Wahda: Die direkten Duelle haben im Schnitt 3,07 Tore, 79 Prozent gingen über 1,5 Tore, und in den letzten Spielen beider Teams gingen 90 Prozent über 1,5 Tore – Über 1,5 Tore (Quote 1,19 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 77 Prozent. Ehrlich: Mit 3 Spielen liegt die Kombi-Chance nur bei etwa 43 Prozent, und die vervielfachte Marge ist nicht geschlagen.",
      "beine": [
        {
          "spiel": "Persepolis FC – Chadormalu SC",
          "sportart": "Fußball",
          "liga": "Persian Gulf Pro League (Iran)",
          "anstoss": "2026-12-25T13:45:00",
          "tipp": "Sieg Persepolis FC",
          "quote": 1.23,
          "wahrscheinlichkeit": 73,
          "status": "gewonnen",
          "ergebnis": "1:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-25T09:01:15+01:00",
              "quote": 1.23
            },
            {
              "zeit": "2026-12-25T15:53:00+01:00",
              "quote": 1.23
            }
          ],
          "form": "Persepolis: Platz 2, 28:9 Tore in 16 Spielen · Chadormalu: 17:24 Tore · 3 Persepolis-Siege in 5 Duellen, keine Niederlage",
          "quoteSchluss": 1.23
        },
        {
          "spiel": "Cong An Ha Noi – Bac Ninh FC",
          "sportart": "Fußball",
          "liga": "V.League 1 (Vietnam)",
          "anstoss": "2026-12-25T13:15:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.14,
          "wahrscheinlichkeit": 76,
          "status": "gewonnen",
          "ergebnis": "5:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-25T09:01:15+01:00",
              "quote": 1.14
            },
            {
              "zeit": "2026-12-25T15:15:11+01:00",
              "quote": 1.14
            }
          ],
          "form": "Cong An: Platz 2, 21:9 Tore in 12 Spielen, letzte 5 Spiele 1,8 geschossen und 1,7 kassiert pro Spiel · Bac Ninh: Platz 11, 9:12 Tore",
          "quoteSchluss": 1.14
        },
        {
          "spiel": "Shabab Al-Ahli Dubai – Al-Wahda FC",
          "sportart": "Fußball",
          "liga": "Pro League (Vereinigte Arabische Emirate)",
          "anstoss": "2026-12-25T16:35:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.19,
          "wahrscheinlichkeit": 77,
          "status": "gewonnen",
          "ergebnis": "1:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-25T09:01:15+01:00",
              "quote": 1.19
            },
            {
              "zeit": "2026-12-25T18:36:01+01:00",
              "quote": 1.2
            }
          ],
          "form": "Direkte Duelle: 3,07 Tore im Schnitt, 79 Prozent über 1,5 Tore · letzte Spiele beider Teams zu 90 Prozent über 1,5 Tore",
          "quoteSchluss": 1.2
        }
      ]
    },
    {
      "id": 32,
      "datum": "2026-12-26",
      "name": "Kombi 1",
      "einsatz": 0.48,
      "status": "verloren",
      "ergebnis": "Celtic Glasgow – FC Motherwell 1:1, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Club Brügge schießt 2,47 Tore pro Spiel und kassiert 1,07, Charleroi schießt 2,00 und kassiert 1,40; Brügge gewann 23 der 37 direkten Duelle, letztes Duell 1:2 für Brügge – Sieg Club Brügge (Quote 1,34, Marktdurchschnitt aus dem Quotenvergleich, Markt-Schätzung, keine Betano-Quote auffindbar), ehrliche Chance etwa 70 Prozent. Celtic schießt 2,44 Tore pro Spiel, Motherwell nur 1,16 und kassiert 1,47; Über 2,5 Tore in 67 Prozent der Celtic-Spiele – Sieg Celtic Glasgow (Betano-Quote 1,23), ehrliche Chance etwa 80 Prozent. Ehrlich: Die vervielfachte Buchmacher-Marge drückt die Kombi-Chance auf etwa 56 Prozent.",
      "beine": [
        {
          "spiel": "Club Brügge – SC Charleroi",
          "sportart": "Fußball",
          "liga": "Jupiler Pro League (Belgien)",
          "anstoss": "2026-12-26T13:30:00",
          "tipp": "Sieg Club Brügge",
          "quote": 1.34,
          "wahrscheinlichkeit": 70,
          "status": "verloren",
          "ergebnis": "2:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.34
            },
            {
              "zeit": "2026-12-26T15:28:49+01:00",
              "quote": 1.33
            }
          ],
          "form": "Brügge: 37:16 Tore in 15 Spielen (2,47/Spiel), Platz 2 · Charleroi: 30:21, Platz 5 · 23 Brügge-Siege in 37 Duellen",
          "quoteSchluss": 1.33
        },
        {
          "spiel": "Celtic Glasgow – FC Motherwell",
          "sportart": "Fußball",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-26T16:00:00",
          "tipp": "Sieg Celtic Glasgow",
          "quote": 1.23,
          "wahrscheinlichkeit": 80,
          "status": "verloren",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.23
            },
            {
              "zeit": "2026-12-26T17:59:05+01:00",
              "quote": 1.2
            }
          ],
          "form": "Celtic: 44:16 Tore in 18 Spielen (2,44/Spiel), Platz 2 · Motherwell: 22:28, Platz 8 · Über 2,5 in 67 % der Celtic-Spiele",
          "quoteSchluss": 1.2
        }
      ]
    },
    {
      "id": 33,
      "datum": "2026-12-26",
      "name": "Kombi 2",
      "einsatz": 0.48,
      "status": "verloren",
      "ergebnis": "Ipswich Town – FC Brentford 0:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Ipswich kassiert 2,19 Tore pro Spiel, Brentford schießt 1,81; Ipswich-Spiele haben 3,31 Tore im Schnitt – Über 1,5 Tore (Quote 1,20, beste Marktquote, Markt-Schätzung), ehrliche Chance etwa 80 Prozent. Newcastle-Spiele haben 2,88 Tore im Schnitt, Manchester-City-Spiele 3,31; 4 der letzten 5 direkten Liga-Duelle gingen über 2,5 Tore, zwei Modelle geben Über 2,5 Tore 61 bis 63 Prozent – Über 2,5 Tore (Quote 1,53 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 62 Prozent. Ehrlich: Kombi-Chance nur etwa 50 Prozent, die Marge vervielfacht sich.",
      "beine": [
        {
          "spiel": "Ipswich Town – FC Brentford",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-26T16:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.2,
          "wahrscheinlichkeit": 80,
          "status": "verloren",
          "ergebnis": "0:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.2
            },
            {
              "zeit": "2026-12-26T17:59:05+01:00",
              "quote": 1.17
            }
          ],
          "form": "Ipswich: 1,13 geschossen, 2,19 kassiert pro Spiel · Brentford: 1,81 geschossen · Ipswich-Spiele 3,31 Tore im Schnitt",
          "quoteSchluss": 1.17
        },
        {
          "spiel": "Newcastle United – Manchester City",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-26T21:00:00",
          "tipp": "Über 2,5 Tore",
          "quote": 1.53,
          "wahrscheinlichkeit": 62,
          "status": "gewonnen",
          "ergebnis": "1:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.53
            },
            {
              "zeit": "2026-12-26T23:00:50+01:00",
              "quote": 1.55
            }
          ],
          "form": "Newcastle: Spiele 2,88 Tore im Schnitt · Man City: 2,00 Tore/Spiel, Spiele 3,31 im Schnitt · 4 der letzten 5 Liga-Duelle über 2,5 Tore",
          "quoteSchluss": 1.55
        }
      ]
    },
    {
      "id": 34,
      "datum": "2026-12-26",
      "name": "Kombi 3",
      "einsatz": 0.48,
      "status": "gewonnen",
      "ergebnis": "Standard Lüttich – Union Saint-Gilloise 0:3, Spiel gewonnen",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Kilmarnock ist Letzter und kassiert 2,00 Tore pro Spiel, die Rangers sind Tabellenführer mit 2,06 Toren pro Spiel und 5 Siegen in Folge – Sieg Glasgow Rangers (Betano-Quote 1,32), ehrliche Chance etwa 74 Prozent. Union Saint-Gilloise ist ungeschlagen Tabellenführer (40:10 Tore, 2,67 pro Spiel) und gewann 7 der 11 direkten Duelle gegen Standard Lüttich, die letzten beiden Auswärtsduelle dort 3:0 – Sieg Union Saint-Gilloise (Quote 1,53, beste Marktquote, Markt-Schätzung), ehrliche Chance etwa 63 Prozent. Ehrlich: Kombi-Chance nur etwa 47 Prozent.",
      "beine": [
        {
          "spiel": "FC Kilmarnock – Glasgow Rangers",
          "sportart": "Fußball",
          "liga": "Premiership (Schottland)",
          "anstoss": "2026-12-26T18:45:00",
          "tipp": "Sieg Glasgow Rangers",
          "quote": 1.32,
          "wahrscheinlichkeit": 74,
          "status": "gewonnen",
          "ergebnis": "1:4",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.32
            },
            {
              "zeit": "2026-12-26T23:00:50+01:00",
              "quote": 1.3
            }
          ],
          "form": "Kilmarnock: Platz 12, 24:38 Tore, 2,00 kassiert/Spiel · Rangers: Platz 1, 37:15, 5 Siege in Folge",
          "quoteSchluss": 1.3
        },
        {
          "spiel": "Standard Lüttich – Union Saint-Gilloise",
          "sportart": "Fußball",
          "liga": "Jupiler Pro League (Belgien)",
          "anstoss": "2026-12-26T20:45:00",
          "tipp": "Sieg Union Saint-Gilloise",
          "quote": 1.53,
          "wahrscheinlichkeit": 63,
          "status": "gewonnen",
          "ergebnis": "0:3",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.53
            },
            {
              "zeit": "2026-12-26T23:00:50+01:00",
              "quote": 1.48
            }
          ],
          "form": "Union: Platz 1, ungeschlagen, 40:10 Tore (2,67/Spiel) · Standard: 25:24 · 7 Union-Siege in 11 Duellen",
          "quoteSchluss": 1.48
        }
      ]
    },
    {
      "id": 35,
      "datum": "2026-12-26",
      "name": "Kombi 4",
      "einsatz": 0.48,
      "status": "verloren",
      "ergebnis": "Hull City – FC Liverpool 1:1, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Hull City steht auf Platz 9, Liverpool auf Platz 4 und ist in der direkten Duell-Bilanz klar vorn; Modelle geben Liverpool-oder-Unentschieden 84 Prozent – Sieg FC Liverpool (Quote 1,48 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 65 Prozent. Brighton ist Dritter mit 2,00 Toren pro Spiel und der besten Abwehr (0,69 kassiert pro Spiel), Fulham ist Siebzehnter mit nur 0,94 Toren pro Spiel – Sieg oder Unentschieden Brighton (Quote 1,26, Markt-Schätzung), ehrliche Chance etwa 78 Prozent. Ehrlich: Kombi-Chance nur etwa 51 Prozent.",
      "beine": [
        {
          "spiel": "Hull City – FC Liverpool",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-26T18:30:00",
          "tipp": "Sieg FC Liverpool",
          "quote": 1.48,
          "wahrscheinlichkeit": 65,
          "status": "verloren",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.48
            },
            {
              "zeit": "2026-12-26T20:27:30+01:00",
              "quote": 1.56
            }
          ],
          "form": "Hull: Platz 9, 1,38 Tore/Spiel · Liverpool: Platz 4, 1,44 Tore/Spiel · Modelle: Liverpool oder Remis 84 %",
          "quoteSchluss": 1.56
        },
        {
          "spiel": "FC Fulham – Brighton & Hove Albion",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-26T16:00:00",
          "tipp": "Sieg oder Unentschieden Brighton & Hove Albion",
          "quote": 1.26,
          "wahrscheinlichkeit": 78,
          "status": "gewonnen",
          "ergebnis": "0:4",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.26
            },
            {
              "zeit": "2026-12-26T17:59:05+01:00",
              "quote": 1.22
            }
          ],
          "form": "Brighton: Platz 3, 2,00 Tore/Spiel, nur 0,69 kassiert/Spiel · Fulham: Platz 17, 0,94 Tore/Spiel",
          "quoteSchluss": 1.22
        }
      ]
    },
    {
      "id": 36,
      "datum": "2026-12-26",
      "name": "Kombi 5",
      "einsatz": 0.48,
      "status": "verloren",
      "ergebnis": "Queens Park Rangers – Bristol City 1:1, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Bristol City kassiert 1,86 Tore pro Spiel und hat 5 Spiele in Folge verloren, die Queens Park Rangers schießen 1,41 Tore pro Spiel – Sieg Queens Park Rangers (Quote 1,67 aus dem Quotenvergleich, Markt-Schätzung), ehrliche Chance etwa 58 Prozent. Western Sydney ist Dritter (15:12 Tore, zu Hause 11 Tore in 4 Spielen), Newcastle Jets sind Elfter mit nur 3 Punkten und 1,83 kassierten Toren pro Spiel – Sieg Western Sydney Wanderers (Quote 1,72, Markt-Schätzung), ehrliche Chance etwa 58 Prozent. Ehrlich: Das ist der schwächste Schein des Tages, Kombi-Chance nur etwa 34 Prozent.",
      "beine": [
        {
          "spiel": "Queens Park Rangers – Bristol City",
          "sportart": "Fußball",
          "liga": "Championship",
          "anstoss": "2026-12-26T16:00:00",
          "tipp": "Sieg Queens Park Rangers",
          "quote": 1.67,
          "wahrscheinlichkeit": 58,
          "status": "verloren",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.67
            },
            {
              "zeit": "2026-12-26T17:59:05+01:00",
              "quote": 1.62
            }
          ],
          "form": "QPR: 1,41 Tore/Spiel · Bristol: 1,86 kassiert/Spiel, 5 Niederlagen in Folge",
          "quoteSchluss": 1.62
        },
        {
          "spiel": "Western Sydney Wanderers – Newcastle Jets",
          "sportart": "Fußball",
          "liga": "A-League (Australien)",
          "anstoss": "2026-12-26T09:40:00",
          "tipp": "Sieg Western Sydney Wanderers",
          "quote": 1.72,
          "wahrscheinlichkeit": 58,
          "status": "gewonnen",
          "ergebnis": "4:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-26T09:02:55+01:00",
              "quote": 1.72
            },
            {
              "zeit": "2026-12-26T11:40:50+01:00",
              "quote": 1.75
            }
          ],
          "form": "Western Sydney: Platz 3, 15:12 Tore, heim 11 Tore in 4 Spielen · Newcastle: Platz 11, 3 Punkte, 1,83 kassiert/Spiel",
          "quoteSchluss": 1.75
        }
      ]
    },
    {
      "id": 37,
      "datum": "2026-12-27",
      "name": "Kombi 1",
      "einsatz": 0.47,
      "status": "verloren",
      "ergebnis": "Heart of Midlothian – Hibernian Edinburgh 1:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. KRC Genk gegen Lommel SK: Das Modell von BankoZeka gibt Über 1,5 Tore 89 Prozent (Quote 1,13, Markt-Schätzung, keine Betano-Quote auffindbar) und Genk 71 Prozent Siegchance – klarer Tabellen- und Stärkeunterschied als zweites Signal. Heart of Midlothian gegen Hibernian Edinburgh (Edinburgh-Derby): Über 1,5 Tore bei 82 Prozent im selben Modell (Quote 1,20, Markt-Schätzung), dazu ist Hearts bei FDVS der stärkste Tipp des Tages (Sieg-Quote 1,55) und der Markt gibt Hearts 59,6 Prozent Siegchance (Sportspred). Ehrlich: Die vervielfachte Buchmacher-Marge drückt die Kombi-Chance auf etwa 73 Prozent; beide Quoten sind Markt-Schätzungen.",
      "beine": [
        {
          "spiel": "KRC Genk – Lommel SK",
          "sportart": "Fußball",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T16:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.13,
          "wahrscheinlichkeit": 89,
          "status": "offen",
          "ergebnis": null,
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.13
            }
          ],
          "form": "Genk: 71 % Siegchance im Modell · Über 1,5 Tore bei 89 % (BankoZeka)"
        },
        {
          "spiel": "Heart of Midlothian – Hibernian Edinburgh",
          "sportart": "Fußball",
          "liga": "Scottish Premiership",
          "anstoss": "2026-12-27T13:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.2,
          "wahrscheinlichkeit": 82,
          "status": "verloren",
          "ergebnis": "1:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.2
            },
            {
              "zeit": "2026-12-27T15:25:44+01:00",
              "quote": 1.16
            }
          ],
          "form": "Hearts: 59,6 % Siegchance im Markt-Modell · Über 1,5 Tore bei 82 % · FDVS-Tipp des Tages",
          "quoteSchluss": 1.16
        }
      ]
    },
    {
      "id": 38,
      "datum": "2026-12-27",
      "name": "Kombi 2",
      "einsatz": 0.47,
      "status": "offen",
      "ergebnis": null,
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. RSC Anderlecht gegen Sint-Truiden: Über 1,5 Tore bei 84 Prozent im Modell von BankoZeka (Quote 1,19, Markt-Schätzung, keine Betano-Quote auffindbar). Manchester United gegen Nottingham Forest: Über 1,5 Tore bei 84 Prozent im selben Modell (Quote 1,21, Markt-Schätzung); Uniteds Spiele hatten im Schlusskurs-Archiv der Vorsaison 3,13 Tore im Schnitt (1,82 geschossen, 1,32 kassiert je Spiel) als zweite Quelle. Ehrlich: FDVS stuft United gegen Forest als uneinheitlich ein (Heim-, Auswärts- und Marktmeinung widersprechen sich) – deshalb nur der Tor-Markt, kein Sieg-Tipp. Kombi-Chance etwa 71 Prozent, Marge vervielfacht sich.",
      "beine": [
        {
          "spiel": "RSC Anderlecht – K. Sint-Truidense VV",
          "sportart": "Fußball",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T13:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.19,
          "wahrscheinlichkeit": 84,
          "status": "gewonnen",
          "ergebnis": "2:2",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.19
            },
            {
              "zeit": "2026-12-27T15:25:44+01:00",
              "quote": 1.17
            }
          ],
          "form": "Anderlecht: Über 1,5 Tore bei 84 % (BankoZeka) · 50,8 % Siegchance im Markt-Modell",
          "quoteSchluss": 1.17
        },
        {
          "spiel": "Manchester United – Nottingham Forest",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-27T17:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.21,
          "wahrscheinlichkeit": 84,
          "status": "offen",
          "ergebnis": null,
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.21
            }
          ],
          "form": "Man United: 3,13 Tore je Spiel im Archiv (Vorsaison) · Über 1,5 Tore bei 84 % (BankoZeka)"
        }
      ]
    },
    {
      "id": 39,
      "datum": "2026-12-27",
      "name": "Kombi 3",
      "einsatz": 0.47,
      "status": "offen",
      "ergebnis": null,
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Coventry City gegen FC Chelsea: Über 1,5 Tore bei 79 Prozent im Modell von BankoZeka (Quote 1,19, Markt-Schätzung, keine Betano-Quote auffindbar); Chelseas Spiele hatten im Archiv 2,89 Tore im Schnitt. Crystal Palace gegen FC Arsenal: Arsenal ist Tabellenführer (37 Punkte, 28:14 Tore in 16 Spielen, also 1,75 geschossene Tore je Spiel), das Modell gibt Arsenal 72 Prozent Siegchance – Sieg FC Arsenal (Quote 1,40, Markt-Schätzung). Ehrlich: Palace ist heimstark, die Kombi-Chance liegt nur bei etwa 57 Prozent, und die Marge vervielfacht sich.",
      "beine": [
        {
          "spiel": "Coventry City – FC Chelsea",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-27T15:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.19,
          "wahrscheinlichkeit": 79,
          "status": "gewonnen",
          "ergebnis": "1:3",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.19
            },
            {
              "zeit": "2026-12-27T16:57:12+01:00",
              "quote": 1.23
            }
          ],
          "form": "Chelsea: 2,89 Tore je Spiel im Archiv (Vorsaison) · Über 1,5 Tore bei 79 % (BankoZeka)",
          "quoteSchluss": 1.23
        },
        {
          "spiel": "Crystal Palace – FC Arsenal",
          "sportart": "Fußball",
          "liga": "Premier League",
          "anstoss": "2026-12-27T20:00:00",
          "tipp": "Sieg FC Arsenal",
          "quote": 1.4,
          "wahrscheinlichkeit": 72,
          "status": "offen",
          "ergebnis": null,
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.4
            }
          ],
          "form": "Arsenal: Platz 1, 37 Punkte, 28:14 Tore in 16 Spielen · 72 % Siegchance im Modell"
        }
      ]
    },
    {
      "id": 40,
      "datum": "2026-12-27",
      "name": "Kombi 4",
      "einsatz": 0.47,
      "status": "verloren",
      "ergebnis": "US Catanzaro 1929 – FC Empoli 0:0, Spiel verloren",
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. Mantova gegen Padova: Über 1,5 Tore bei 81 Prozent im Modell von BankoZeka, dazu gibt das Modell Mantova 63 Prozent Siegchance (Quote 1,23, Markt-Schätzung, keine Betano-Quote auffindbar). US Catanzaro gegen Empoli: Über 1,5 Tore bei 80 Prozent im selben Modell und 52 Prozent Siegchance für Catanzaro (Quote 1,26, Markt-Schätzung). Ehrlich: Für die Serie B liegen keine belastbaren eigenen Tor-Schnittwerte aus zwei Archiven vor – die Auswahl stützt sich auf zwei unabhängige Prognose-Modelle (BankoZeka und Sportspred-Marktwerte); Kombi-Chance etwa 65 Prozent, Marge vervielfacht sich.",
      "beine": [
        {
          "spiel": "Mantova 1911 – Calcio Padova",
          "sportart": "Fußball",
          "liga": "Serie B",
          "anstoss": "2026-12-27T15:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.23,
          "wahrscheinlichkeit": 81,
          "status": "verloren",
          "ergebnis": "1:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.23
            },
            {
              "zeit": "2026-12-27T16:57:12+01:00",
              "quote": 1.21
            }
          ],
          "form": "Mantova: 63 % Siegchance im Modell · Über 1,5 Tore bei 81 % (BankoZeka)",
          "quoteSchluss": 1.21
        },
        {
          "spiel": "US Catanzaro 1929 – FC Empoli",
          "sportart": "Fußball",
          "liga": "Serie B",
          "anstoss": "2026-12-27T15:00:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.26,
          "wahrscheinlichkeit": 80,
          "status": "verloren",
          "ergebnis": "0:0",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.26
            },
            {
              "zeit": "2026-12-27T16:57:12+01:00",
              "quote": 1.22
            }
          ],
          "form": "Catanzaro: 52 % Siegchance im Modell · Über 1,5 Tore bei 80 % (BankoZeka)",
          "quoteSchluss": 1.22
        }
      ]
    },
    {
      "id": 41,
      "datum": "2026-12-27",
      "name": "Kombi 5",
      "einsatz": 0.47,
      "status": "offen",
      "ergebnis": null,
      "begruendung": "Hauptmodus Tor-Statistik: nach Tor- und Duell-Daten ausgewählt – ohne Mehrwert-Nachweis. KAA Gent gegen Royal Antwerpen: Über 1,5 Tore bei 81 Prozent im Modell von BankoZeka und 57 Prozent Siegchance für Gent (Quote 1,29, Markt-Schätzung, keine Betano-Quote auffindbar). Modena gegen Palermo: Über 1,5 Tore bei 75 Prozent im selben Modell (Quote 1,30, Markt-Schätzung) – das schwächste Tor-Signal des Tages, deshalb als fünfter Schein ehrlich gekennzeichnet. Ehrlich: Kombi-Chance nur etwa 61 Prozent, die Buchmacher-Marge vervielfacht sich, keine Garantie.",
      "beine": [
        {
          "spiel": "KAA Gent – Royal Antwerp FC",
          "sportart": "Fußball",
          "liga": "Jupiler Pro League",
          "anstoss": "2026-12-27T18:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.29,
          "wahrscheinlichkeit": 81,
          "status": "offen",
          "ergebnis": null,
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.29
            }
          ],
          "form": "Gent: 57 % Siegchance im Modell · Über 1,5 Tore bei 81 % (BankoZeka)"
        },
        {
          "spiel": "Modena FC 2018 – Palermo FC",
          "sportart": "Fußball",
          "liga": "Serie B",
          "anstoss": "2026-12-27T12:30:00",
          "tipp": "Über 1,5 Tore",
          "quote": 1.3,
          "wahrscheinlichkeit": 75,
          "status": "gewonnen",
          "ergebnis": "1:1",
          "quoteVerlauf": [
            {
              "zeit": "2026-12-27T09:02:47+01:00",
              "quote": 1.3
            },
            {
              "zeit": "2026-12-27T15:25:44+01:00",
              "quote": 1.22
            }
          ],
          "form": "Modena: Über 1,5 Tore bei 75 % (BankoZeka) · enges Spiel im Modell (38/33/29)",
          "quoteSchluss": 1.22
        }
      ]
    }
  ],
  "systemSchatten": [],
  "einzelSchatten": [
    {
      "datum": "2026-12-24",
      "spiel": "Al Kuwait SC – Al Fahaheel",
      "liga": "Emir Cup (Kuwait)",
      "sportart": "Fußball",
      "tipp": "Über 2,5 Tore",
      "quote": 1.44,
      "einsatzSchatten": 1.0,
      "status": "verloren",
      "ergebnis": "2:0",
      "bilanzSchatten": -1.0
    },
    {
      "datum": "2026-12-27",
      "spiel": "KAA Gent – Royal Antwerp FC",
      "liga": "Jupiler Pro League",
      "sportart": "Fußball",
      "tipp": "Über 1,5 Tore",
      "quote": 1.29,
      "einsatzSchatten": 1.0,
      "status": "offen",
      "ergebnis": null,
      "bilanzSchatten": null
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
  if (t.status === "gewonnen") {
    // Kombis und eigene Scheine werden netto abgerechnet: Auszahlung nach
    // 5,3 % Gebühr minus Einsatz. Eigene Scheine spielt der Nutzer real bei
    // Betano, dort fällt die Gebühr genauso an (Entscheidung 18.12.2026).
    if (t.istKombi || t.istEigener) return auszahlungNachGebuehr(t.einsatz, t.quote) - t.einsatz;
    return t.einsatz * t.quote - t.einsatz;
  }
  if (t.status === "verloren") return -t.einsatz;
  return 0;
}

// Value-Indikator: Erwartungswert = Wahrscheinlichkeit × Quote − 1
function valueInfo(t) {
  const ev = (t.wahrscheinlichkeit / 100) * t.quote - 1;
  const prozent = (ev * 100).toFixed(1).replace(".", ",");
  if (ev >= 0.05) return { klasse: "value-ja", text: "Mehrwert +" + prozent + " %" };
  if (ev >= 0) return { klasse: "value-knapp", text: "Grenzwertig +" + prozent + " %" };
  return { klasse: "value-nein", text: "Kein Mehrwert " + prozent + " %" };
}

// Kombi-Helfer: Gesamtquote = Produkt der Bein-Quoten,
// Kombi-Chance = Produkt der Bein-Wahrscheinlichkeiten (Näherung).
// Mehrwert-Erklärung: Klick aufs Abzeichen zeigt die kleine Rechnung dazu.
function zeigeEvErklaerung(key) {
  if (!DATEN) return;
  const k = (DATEN.kombis || []).find(x => einsatzSchluessel(x) === key);
  if (!k) return;
  const gq = kombiGesamtquote(k);
  const chance = kombiChance(k);
  const ev = (chance / 100) * gq - 1;
  const evProzent = (ev * 100).toFixed(1).replace(".", ",");
  const noetig = (100 / gq).toFixed(1).replace(".", ",");
  const chanceTxt = chance.toFixed(1).replace(".", ",");
  const kette = k.beine.map(b => b.wahrscheinlichkeit + " %").join(" × ");
  const pro10 = Math.abs(ev * 10).toFixed(2).replace(".", ",");
  let fazit;
  if (ev >= 0.05) {
    fazit = "✅ <strong>Mehrwert:</strong> Die Quote ist höher, als die Chance rechtfertigt. Auf lange Sicht würdest du mit solchen Scheinen im Schnitt gewinnen – pro 10 € Einsatz etwa +" + pro10 + " €.";
  } else if (ev >= 0) {
    fazit = "🟡 <strong>Grenzwertig:</strong> Chance und Quote sind fast ausgeglichen. Auf lange Sicht bleibt pro 10 € Einsatz nur etwa +" + pro10 + " € übrig – kaum Puffer.";
  } else {
    fazit = "🔴 <strong>Kein Mehrwert:</strong> Die Quote ist zu klein für die Chance. Damit der Schein fair wäre, bräuchte er eine Chance von mindestens " + noetig + " % – geschätzt sind es nur " + chanceTxt + " %. Der Buchmacher hat seine Marge schon eingerechnet: Auf lange Sicht verlierst du mit solchen Scheinen im Schnitt " + pro10 + " € pro 10 € Einsatz.";
  }
  document.getElementById("ev-inhalt").innerHTML = `
    <p><strong>Mehrwert</strong> heißt: Die Quote ist höher, als die echte Treffer-Chance rechtfertigt. Dann lohnt sich ein Schein auf lange Sicht. Ist die Quote zu klein für die Chance, heißt es <strong>Kein Mehrwert</strong>.</p>
    <p class="ev-zeile">Chancen der Spiele: ${kette}<br>= Kombi-Chance: <strong>${chanceTxt} %</strong></p>
    <p class="ev-zeile">Rechnung: Chance als Zahl ${(chance / 100).toFixed(3).replace(".", ",")} × Gesamtquote ${quoteFormat(gq)} − 1<br>= <strong>${evProzent} %</strong> Erwartungswert</p>
    <p>${fazit}</p>
    <p class="ev-klein">So wird eingeteilt: ab +5 % = Mehrwert · 0 % bis +5 % = Grenzwertig · unter 0 % = Kein Mehrwert.</p>`;
  document.getElementById("ev-overlay").hidden = false;
}
document.addEventListener("click", (e) => {
  const knopf = e.target.closest("[data-ev-key]");
  if (knopf) { zeigeEvErklaerung(knopf.dataset.evKey); return; }
  if (e.target.id === "ev-schliessen" || e.target.id === "ev-overlay") {
    document.getElementById("ev-overlay").hidden = true;
  }
});

function kombiGesamtquote(k) {
  return k.beine.reduce((p, b) => p * b.quote, 1);
}
function kombiChance(k) {
  return k.beine.reduce((p, b) => p * (b.wahrscheinlichkeit / 100), 1) * 100;
}
// Eigene Gesamtquote je gesetztem Schein: Trägt der Nutzer seine echte
// Betano-Quote ein, zählt DIESE für seine Bilanz – nicht die App-Quote.
let MEINE_QUOTEN = {};
try { MEINE_QUOTEN = JSON.parse(localStorage.getItem("wl-quoten") || "{}"); } catch (e) { MEINE_QUOTEN = {}; }
function effektiveQuote(k) {
  const q = MEINE_QUOTEN[einsatzSchluessel(k)];
  return (typeof q === "number" && q > 1) ? q : kombiGesamtquote(k);
}
function speichereQuoten() {
  try { localStorage.setItem("wl-quoten", JSON.stringify(MEINE_QUOTEN)); } catch (e) { /* ignorieren */ }
  cloudPush();
}

// Eigene Scheine: Nutzer trägt selbst gespielte Scheine mit eigener
// Gesamtquote und eigenem Einsatz ein – sie zählen voll in Statistik,
// Verlauf und Bestenliste mit (echte Ergebnisse statt App-Schätzung).
let EIGENE_SCHEINE = [];
try { EIGENE_SCHEINE = JSON.parse(localStorage.getItem("wl-eigene-scheine") || "[]"); } catch (e) { EIGENE_SCHEINE = []; }
function speichereEigeneScheine() {
  try { localStorage.setItem("wl-eigene-scheine", JSON.stringify(EIGENE_SCHEINE)); } catch (e) { /* ignorieren */ }
  cloudPush();
}
function eigenerAlsTipp(s) {
  // Sortier-Zeit: echte Eintragungszeit (erstelltAm), wenn vorhanden;
  // Altbestand ohne erstelltAm bleibt pauschal bei 20:00 Uhr.
  return { id: "E" + s.id, datum: s.datum, anstoss: s.erstelltAm || (s.datum + "T20:00:00"), einsatz: s.einsatz, quote: s.quote, status: s.status, istEigener: true, eigener: s };
}

function kombiAlsTipp(k) {
  // Für Bilanz/Verlauf wird eine Kombi wie ein Tipp mit Gesamtquote behandelt.
  return {
    id: "K" + k.id, datum: k.datum, anstoss: k.beine[0].anstoss,
    einsatz: einsatzVon(k), quote: effektiveQuote(k), status: k.status, istKombi: true, kombi: k
  };
}

// Simuliert das Konto chronologisch und wendet die Auszahl-Regel an:
// Steigt das Guthaben nach einer Abrechnung über die Grenze (Standard 70 €),
// wird der Überschuss über das Startguthaben (50 €) als Auszahlung verbucht
// und das Konto startet wieder bei 50 €.
function simuliereKonto() {
  const start = (DATEN.meta && DATEN.meta.startguthaben) || 50;
  const grenze = (DATEN.meta && DATEN.meta.auszahlGrenze) || 70;
  const kombisAlsTipps = (DATEN.kombis || []).filter(istGesetzt).map(kombiAlsTipp);
  const entschieden = DATEN.tipps.concat(kombisAlsTipps).concat(EIGENE_SCHEINE.map(eigenerAlsTipp))
    .filter(t => t.status === "gewonnen" || t.status === "verloren")
    .sort((a, b) => (a.datum + a.anstoss).localeCompare(b.datum + b.anstoss));
  let konto = start;
  let ausgezahlt = 0;
  const auszahlungen = [];
  const verlauf = [{ label: "Start", wert: start }];
  for (const t of entschieden) {
    konto += rundeCent(tippBilanz(t));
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
  // Offene Einsätze werden virtuell vom Guthaben abgezogen (gebunden),
  // damit die Summe der Empfehlungen nie das Guthaben übersteigt.
  const offeneEinsaetze = rundeCent(
    DATEN.tipps.filter(t => t.status === "offen").reduce((s, t) => s + t.einsatz, 0) +
    (DATEN.kombis || []).filter(k => k.status === "offen" && istGesetzt(k)).reduce((s, k) => s + einsatzVon(k), 0) +
    EIGENE_SCHEINE.filter(s => s.status === "offen").reduce((s, x) => s + x.einsatz, 0));
  return {
    start, grenze, guthaben: konto, ausgezahlt, auszahlungen, verlauf,
    reingewinn,
    offeneEinsaetze,
    frei: konto - offeneEinsaetze,
    roi: einsaetze > 0 ? (reingewinn / einsaetze) * 100 : 0,
    treffer: entschieden.length ? Math.round((gewonnen.length / entschieden.length) * 100) : 0,
    entschieden: entschieden.length,
    gesamt: DATEN.tipps.length + (DATEN.kombis || []).length
  };
}

// ---------- Auswertungen: Preisqualität, Segmente, Kalibrierung ----------
// Alle abgerechneten Spiele (Beine) der gesetzten Kombis – gemeinsame Basis
// für CLV, Segment-Auswertung und Kalibrierung.
function abgerechneteBeine() {
  const liste = [];
  (DATEN.kombis || []).filter(istGesetzt).forEach(k => {
    (k.beine || []).forEach(b => {
      if (b.status === "gewonnen" || b.status === "verloren") liste.push({ kombi: k, bein: b });
    });
  });
  return liste;
}
// CLV (Closing Line Value): eigene Quote gegen die Schlussquote kurz vor
// Anpfiff. Positiv = bessere Quote bekommen als der Schlusskurs.
function clvWert(bein) {
  if (!(bein.quote > 0) || !(bein.quoteSchluss > 0)) return null;
  return bein.quote / bein.quoteSchluss - 1;
}
// Anteil (z. B. 0,052) als deutscher Prozent-Text mit Vorzeichen ("+5,2 %").
function prozentText(anteil, stellen) {
  const v = anteil * 100;
  const t = Math.abs(v).toFixed(stellen == null ? 1 : stellen).replace(".", ",");
  return (v > 0 ? "+" : v < 0 ? "−" : "") + t + " %";
}

// Stichproben-Ehrlichkeit (Punkt 5): Kennzahlen, die aus weniger als 100
// abgerechneten Spielen eines Segments berechnet sind, werden sichtbar
// gekennzeichnet und ohne Best-/Schlechtest-Hervorhebung (grün/rot)
// gezeigt – die Kennzahl selbst bleibt stehen.
const STICHPROBEN_GRENZE = 100;
function stichprobenHinweis(n) {
  return n < STICHPROBEN_GRENZE
    ? "Stichprobe zu klein (n = " + n + ") – noch keine belastbare Aussage"
    : "";
}

// Punkt 1: Preisqualität – durchschnittliche CLV aller abgerechneten Spiele
// gesetzter Scheine und der Anteil mit positiver CLV.
// Dazu der Schein-CLV: ganze Kombi statt einzelner Spiele – die effektive
// Quote des Nutzers (eigene Betano-Quote, sonst App-Quote) gegen das Produkt
// aller Schlussquoten des Scheins. Zählt nur Scheine, bei denen JEDES Spiel
// eine Schlussquote hat.
function zeichnePreisqualitaet() {
  const box = document.getElementById("st-preisqualitaet");
  if (!box || !DATEN) return;
  const werte = abgerechneteBeine().map(e => clvWert(e.bein)).filter(v => v !== null);
  if (!werte.length) {
    box.innerHTML = '<p class="leer">Noch keine Schlussquoten vorhanden. Sobald abgerechnete Spiele eine Schlussquote haben, siehst du hier, ob deine Quoten besser waren als der Marktpreis kurz vor Anpfiff.</p>';
    return;
  }
  const schnitt = werte.reduce((s, v) => s + v, 0) / werte.length;
  const positiv = werte.filter(v => v > 0).length;
  const scheinWerte = [];
  (DATEN.kombis || []).filter(istGesetzt)
    .filter(k => k.status === "gewonnen" || k.status === "verloren")
    .forEach(k => {
      const bs = k.beine || [];
      if (!bs.length || !bs.every(b => b.quoteSchluss > 0)) return;
      const prodSchluss = bs.reduce((p, b) => p * b.quoteSchluss, 1);
      scheinWerte.push({
        clv: effektiveQuote(k) / prodSchluss - 1,
        eigeneQuote: (MEINE_QUOTEN[einsatzSchluessel(k)] || 0) > 1
      });
    });
  let scheinBlock = "";
  if (scheinWerte.length) {
    const sSchnitt = scheinWerte.reduce((s, w) => s + w.clv, 0) / scheinWerte.length;
    const mitEigener = scheinWerte.filter(w => w.eigeneQuote).length;
    const kleinSchein = scheinWerte.length < STICHPROBEN_GRENZE;
    scheinBlock = `
    <div class="kennzahlen">
      <div class="kennzahl"><span class="wert ${kleinSchein ? "" : (sSchnitt >= 0 ? "positiv" : "negativ")}">${prozentText(sSchnitt)}</span><span class="name">Ø Schein-CLV (deine Quote)</span></div>
      <div class="kennzahl"><span class="wert">${scheinWerte.length}</span><span class="name">${scheinWerte.length === 1 ? "Schein" : "Scheine"} mit Schlussquoten für alle Spiele</span></div>
    </div>${kleinSchein ? '<p class="fussnote">' + stichprobenHinweis(scheinWerte.length) + "</p>" : ""}
    <p class="fussnote">Unterschied der beiden Werte: Die CLV oben vergleicht jedes Spiel einzeln – App-Quote gegen Schlussquote des Spiels. Der Schein-CLV hier vergleicht den ganzen Schein auf einmal: deine effektive Gesamtquote gegen das Produkt aller Schlussquoten des Scheins. ${mitEigener ? "Bei " + mitEigener + " von " + scheinWerte.length + " Scheinen zählt deine eingetragene Betano-Quote, sonst die App-Quote." : "Es zählt die App-Quote, weil du noch keine eigene Betano-Quote eingetragen hast – mit deiner echten Quote wird der Wert für dich persönlich genauer."}</p>`;
  }
  const kleinSpiel = werte.length < STICHPROBEN_GRENZE;
  box.innerHTML = `
    <div class="kennzahlen">
      <div class="kennzahl"><span class="wert ${kleinSpiel ? "" : (schnitt >= 0 ? "positiv" : "negativ")}">${prozentText(schnitt)}</span><span class="name">Ø CLV (Schlussquoten-Vergleich)</span></div>
      <div class="kennzahl"><span class="wert">${positiv} von ${werte.length}</span><span class="name">Spiele besser als der Schlusskurs</span></div>
      <div class="kennzahl"><span class="wert">${Math.round(positiv / werte.length * 100)} %</span><span class="name">Anteil Spiele mit positiver CLV</span></div>
    </div>${kleinSpiel ? '<p class="fussnote">' + stichprobenHinweis(werte.length) + "</p>" : ""}${scheinBlock}
    <p class="fussnote">So liest du das: Die Schlussquote ist der Marktpreis kurz vor Anpfiff – sie enthält bereits alle Informationen (Aufstellungen, Nachrichten, Wetter). Wer regelmäßig eine bessere Quote bekommt als diese Schlussquote (positive CLV), schlägt den Markt an seiner stärksten Stelle. Das gilt als ehrlichstes Qualitätszeichen überhaupt – ehrlicher als die Trefferquote, weil es nicht vom Zufall einzelner Ergebnisse abhängt.</p>`;
}

// Transparenz nach Zeitraum (Punkt 4): Bilanz der eigenen abgerechneten
// Scheine – gesetzte System-Scheine plus eigene eingetragene Scheine – für
// die laufende Kalenderwoche (ab Montag), den laufenden Kalendermonat und
// gesamt. Der Zeitraum zählt nach dem Datum des Scheins. CLV-Schnitt und
// Brier-Wert kommen aus den abgerechneten Spielen der gesetzten
// System-Scheine (eigene Scheine haben keine Einzelspiele mit
// Schlussquoten/Wahrscheinlichkeiten). Nicht berechenbare Werte zeigt die
// Tabelle als „–“ statt als 0.
function zeitraumGrenzen() {
  const jetzt = new Date();
  const iso = (d) => d.toLocaleDateString("en-CA");
  const montag = new Date(jetzt.getFullYear(), jetzt.getMonth(),
    jetzt.getDate() - ((jetzt.getDay() + 6) % 7));
  const monatsStart = new Date(jetzt.getFullYear(), jetzt.getMonth(), 1);
  return [
    { name: "Woche", von: iso(montag), bis: iso(jetzt) },
    { name: "Monat", von: iso(monatsStart), bis: iso(jetzt) },
    { name: "Gesamt", von: null, bis: null }
  ];
}
function transparenzZeile(grenze) {
  const imZeitraum = (datum) => !grenze.von || (datum >= grenze.von && datum <= grenze.bis);
  const kombis = (DATEN.kombis || []).filter(k => istGesetzt(k) &&
    (k.status === "gewonnen" || k.status === "verloren") && imZeitraum(k.datum));
  const eigene = EIGENE_SCHEINE.filter(s =>
    (s.status === "gewonnen" || s.status === "verloren") && imZeitraum(s.datum));
  const alle = kombis.map(kombiAlsTipp).concat(eigene.map(eigenerAlsTipp));
  const einsaetze = alle.reduce((s, t) => s + t.einsatz, 0);
  const bilanz = alle.reduce((s, t) => s + rundeCent(tippBilanz(t)), 0);
  const clvWerte = [];
  let brierSumme = 0, brierAnzahl = 0;
  kombis.forEach(k => (k.beine || []).forEach(b => {
    if (b.status !== "gewonnen" && b.status !== "verloren") return;
    const clv = clvWert(b);
    if (clv !== null) clvWerte.push(clv);
    const p = (b.wahrscheinlichkeit || 0) / 100;
    const y = b.status === "gewonnen" ? 1 : 0;
    brierSumme += (p - y) * (p - y);
    brierAnzahl++;
  }));
  return {
    name: grenze.name,
    anzahl: alle.length,
    trefferquote: alle.length ? alle.filter(t => t.status === "gewonnen").length / alle.length * 100 : null,
    bilanz: alle.length ? bilanz : null,
    ertrag: einsaetze > 0 ? bilanz / einsaetze : null,
    clv: clvWerte.length ? clvWerte.reduce((s, v) => s + v, 0) / clvWerte.length : null,
    brier: brierAnzahl ? brierSumme / brierAnzahl : null
  };
}
function zeichneTransparenz() {
  const box = document.getElementById("st-transparenz");
  if (!box || !DATEN) return;
  const zeilen = zeitraumGrenzen().map(transparenzZeile);
  if (!zeilen[zeilen.length - 1].anzahl) {
    box.innerHTML = '<p class="leer">Noch keine abgerechneten Scheine – sobald dein erster Schein entschieden ist, siehst du hier deine Bilanz nach Woche, Monat und Gesamt.</p>';
    return;
  }
  const zeileHtml = (z) => `
    <tr>
      <td>${z.name}</td>
      <td class="zahl">${z.anzahl}</td>
      <td class="zahl">${z.trefferquote === null ? "–" : Math.round(z.trefferquote) + " %"}</td>
      <td class="zahl">${z.bilanz === null ? "–" : `<span class="${z.bilanz >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(z.bilanz)}</span>`}</td>
      <td class="zahl">${z.ertrag === null ? "–" : prozentText(z.ertrag)}</td>
      <td class="zahl">${z.clv === null ? "–" : prozentText(z.clv)}</td>
      <td class="zahl">${z.brier === null ? "–" : z.brier.toFixed(3).replace(".", ",")}</td>
    </tr>`;
  box.innerHTML = `
    <div class="transparenz-wrap">
    <table class="transparenz-tabelle">
      <thead><tr><th>Zeitraum</th><th class="zahl">Scheine</th><th class="zahl">Trefferquote</th><th class="zahl">Bilanz</th><th class="zahl">Ertrag</th><th class="zahl">CLV-Schnitt</th><th class="zahl">Brier-Wert</th></tr></thead>
      <tbody>${zeilen.map(zeileHtml).join("")}</tbody>
    </table>
    </div>
    <p class="fussnote">So wird gerechnet: Bilanz ist der Reingewinn nach Abzug der 5,3 % Gebühr, Ertrag ist die Bilanz geteilt durch die Summe der Einsätze. CLV-Schnitt und Brier-Wert stammen aus den Spielen der gesetzten System-Scheine, weil nur diese Schlussquoten und Wahrscheinlichkeiten haben. Ein „–“ heißt: Für diesen Zeitraum gibt es dafür noch keine Daten.</p>`;
}

// Punkt 2: Segment-Auswertung. Die Bilanz eines abgerechneten Scheins wird
// gleichmäßig auf seine Spiele verteilt, damit Sportart, Liga und Markt je
// Segment eine ehrliche Netto-Bilanz bekommen. Dazu: Anzahl Spiele,
// Trefferquote der Spiele und der Zähler „an genau einem Spiel gescheitert“.
function marktVon(tipp) {
  const t = (tipp || "").toLowerCase();
  if (t.includes("doppelte chance")) return "Doppelte Chance";
  if (t.includes("bei remis geld zurück")) return "Sieg (bei Remis Geld zurück)";
  if (t.includes("über") || t.includes("unter")) return "Tore Über/Unter";
  if (t.includes("beide teams treffen") || t.includes("beide treffen")) return "Beide Teams treffen";
  if (t.includes("handicap")) return "Handicap";
  if (t.startsWith("sieg")) return "Sieg (Spielausgang)";
  return "Sonstiger Markt";
}
function segmentZeilen(schluesselFn) {
  const seg = {};
  (DATEN.kombis || []).filter(istGesetzt)
    .filter(k => k.status === "gewonnen" || k.status === "verloren")
    .forEach(k => {
      const anteil = tippBilanz(kombiAlsTipp(k)) / Math.max(1, (k.beine || []).length);
      (k.beine || []).forEach(b => {
        if (b.status !== "gewonnen" && b.status !== "verloren") return;
        const key = schluesselFn(b) || "Unbekannt";
        if (!seg[key]) seg[key] = { name: key, n: 0, treffer: 0, bilanz: 0 };
        seg[key].n++;
        if (b.status === "gewonnen") seg[key].treffer++;
        seg[key].bilanz += anteil;
      });
    });
  return Object.values(seg).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
}
function segmentTabelle(titel, zeilen) {
  if (!zeilen.length) return "";
  return `<h4 class="auswertung-titel">${titel}</h4><div class="szenarien">` + zeilen.map(z => {
    // Stichproben-Ehrlichkeit: Segmente mit weniger als 100 Spielen ohne
    // Grün/Rot-Betonung zeigen und in der Zeile sichtbar kennzeichnen.
    const klein = z.n < STICHPROBEN_GRENZE;
    const rahmen = klein ? "" : (z.bilanz < 0 ? "sz-minus" : z.bilanz > 0 ? "sz-plus" : "sz-mix");
    return `
    <div class="szenario-zeile ${rahmen}">
      <span class="sz-name">${z.name}<span class="sz-detail">${z.n} ${z.n === 1 ? "Spiel" : "Spiele"} · Trefferquote ${Math.round(z.treffer / z.n * 100)} %${klein ? " · " + stichprobenHinweis(z.n) : ""}</span></span>
      <span class="sz-wert ${klein ? "" : (z.bilanz >= 0 ? "positiv" : "negativ")}">${vorzeichenEuro(z.bilanz)}</span>
    </div>`;
  }).join("") + "</div>";
}
function zeichneAuswertung() {
  const box = document.getElementById("st-auswertung");
  if (!box || !DATEN) return;
  const nachSport = segmentZeilen(b => b.sportart);
  if (!nachSport.length) {
    box.innerHTML = '<p class="leer">Noch keine abgerechneten gesetzten Scheine – die Auswertung erscheint mit dem ersten Ergebnis.</p>';
    return;
  }
  const killer = (DATEN.kombis || []).filter(istGesetzt).filter(k =>
    k.status === "verloren" &&
    (k.beine || []).length > 0 &&
    k.beine.every(b => b.status === "gewonnen" || b.status === "verloren") &&
    k.beine.filter(b => b.status === "verloren").length === 1).length;
  const eigeneEntschieden = EIGENE_SCHEINE.filter(s => s.status === "gewonnen" || s.status === "verloren");
  const eigeneBilanz = eigeneEntschieden.reduce((s, x) => s + tippBilanz(eigenerAlsTipp(x)), 0);
  const eigeneText = eigeneEntschieden.length
    ? `<p class="fussnote">Eigene Scheine (ohne Spiel-Aufteilung): ${eigeneEntschieden.length} abgerechnet · Trefferquote ${Math.round(eigeneEntschieden.filter(s => s.status === "gewonnen").length / eigeneEntschieden.length * 100)} % · Bilanz ${vorzeichenEuro(eigeneBilanz)}</p>`
    : "";
  box.innerHTML =
    `<div class="kennzahlen"><div class="kennzahl"><span class="wert">${killer}</span><span class="name">Scheine an genau einem Spiel gescheitert</span></div></div>` +
    segmentTabelle("Nach Sportart", nachSport) +
    segmentTabelle("Nach Liga", segmentZeilen(b => b.liga)) +
    segmentTabelle("Nach Markt", segmentZeilen(b => marktVon(b.tipp))) +
    eigeneText +
    '<p class="fussnote">So wird gerechnet: Die Bilanz eines Scheins wird gleichmäßig auf seine Spiele verteilt (ein verlorener 4er-Schein verteilt seinen Verlust auf alle 4 Spiele). So siehst du ehrlich, welche Sportarten, Ligen und Märkte dir Geld bringen – und welche dich Geld kosten.</p>';
}

// Punkt 3: Kalibrierung – stimmen die vorhergesagten Wahrscheinlichkeiten
// mit der Wirklichkeit überein? Buckets plus Brier-Wert (0 = perfekt,
// 0,25 = so gut wie Münzwurf-Raten bei 50 %).
function kalibrierung() {
  const beine = abgerechneteBeine();
  const buckets = [
    { name: "50–60 %", von: 50, bis: 60 },
    { name: "60–70 %", von: 60, bis: 70 },
    { name: "70–80 %", von: 70, bis: 80 },
    { name: "80 % und mehr", von: 80, bis: 100.01 }
  ].map(bk => ({ name: bk.name, von: bk.von, bis: bk.bis, n: 0, prognoseSumme: 0, treffer: 0 }));
  let brierSumme = 0;
  beine.forEach(({ bein }) => {
    const p = (bein.wahrscheinlichkeit || 0) / 100;
    const y = bein.status === "gewonnen" ? 1 : 0;
    brierSumme += (p - y) * (p - y);
    const bk = buckets.find(x => bein.wahrscheinlichkeit >= x.von && bein.wahrscheinlichkeit < x.bis);
    if (bk) { bk.n++; bk.prognoseSumme += bein.wahrscheinlichkeit; bk.treffer += y; }
  });
  return { anzahl: beine.length, brier: beine.length ? brierSumme / beine.length : null, buckets };
}
function zeichneKalibrierung() {
  const box = document.getElementById("st-kalibrierung");
  if (!box || !DATEN) return;
  const k = kalibrierung();
  if (!k.anzahl) {
    box.innerHTML = '<p class="leer">Noch keine abgerechneten Spiele – der Wahrscheinlichkeits-Check erscheint mit dem ersten Ergebnis.</p>';
    return;
  }
  const zeilen = k.buckets.filter(bk => bk.n > 0).map(bk => {
    const prognose = bk.prognoseSumme / bk.n;
    const ist = bk.treffer / bk.n * 100;
    const abweichung = ist - prognose;
    // Stichproben-Ehrlichkeit: Buckets mit weniger als 100 Spielen ohne
    // Grün/Rot-Betonung zeigen und in der Zeile sichtbar kennzeichnen.
    const klein = bk.n < STICHPROBEN_GRENZE;
    return `
    <div class="szenario-zeile ${klein ? "" : (Math.abs(abweichung) <= 10 ? "sz-plus" : "sz-mix")}">
      <span class="sz-name">Vorhersage ${bk.name}<span class="sz-detail">${bk.n} ${bk.n === 1 ? "Spiel" : "Spiele"} · vorhergesagt Ø ${prognose.toFixed(1).replace(".", ",")} % · tatsächlich getroffen ${ist.toFixed(1).replace(".", ",")} %${klein ? " · " + stichprobenHinweis(bk.n) : ""}</span></span>
      <span class="sz-wert ${klein ? "" : (abweichung >= 0 ? "positiv" : "negativ")}">${abweichung >= 0 ? "+" : "−"}${Math.abs(abweichung).toFixed(1).replace(".", ",")} %</span>
    </div>`;
  }).join("");
  box.innerHTML = `
    <div class="kennzahlen">
      <div class="kennzahl"><span class="wert">${k.brier.toFixed(3).replace(".", ",")}</span><span class="name">Brier-Wert (0 = perfekt, kleiner = besser)</span></div>
      <div class="kennzahl"><span class="wert">${k.anzahl}</span><span class="name">Spiele mit Ergebnis ausgewertet</span></div>
    </div>${k.anzahl < STICHPROBEN_GRENZE ? '<p class="fussnote">' + stichprobenHinweis(k.anzahl) + "</p>" : ""}
    <div class="szenarien">${zeilen}</div>
    <p class="fussnote">So liest du das: Steht bei „Vorhersage 70–80 %“ auch tatsächlich ungefähr 70–80 % Trefferquote, sind die Prozentzahlen der App ehrlich. Liegt die Wirklichkeit deutlich darunter, sind die Vorhersagen zu optimistisch.${k.anzahl < 30 ? " Achtung: Erst " + k.anzahl + " Spiele ausgewertet – unter 30 Spielen ist dieser Check noch wenig aussagekräftig." : ""}</p>`;
}

// Punkt 5: Verlustphasen – längste Verlustserie (in Datum-Reihenfolge der
// abgerechneten Scheine) und größter Rückgang des Guthabens (max. Drawdown
// aus der Verlaufskurve der Konto-Simulation).
function verlustAnalyse(sim) {
  const entschieden = (DATEN.tipps || [])
    .concat((DATEN.kombis || []).filter(istGesetzt).map(kombiAlsTipp))
    .concat(EIGENE_SCHEINE.map(eigenerAlsTipp))
    .filter(t => t.status === "gewonnen" || t.status === "verloren")
    .sort((a, b) => (a.datum + a.anstoss).localeCompare(b.datum + b.anstoss));
  let serie = 0, laengste = 0;
  entschieden.forEach(t => {
    if (t.status === "verloren") { serie++; if (serie > laengste) laengste = serie; }
    else serie = 0;
  });
  let hoch = -Infinity, maxRueckgang = 0;
  (sim.verlauf || []).forEach(p => {
    if (p.wert > hoch) hoch = p.wert;
    if (hoch - p.wert > maxRueckgang) maxRueckgang = hoch - p.wert;
  });
  return { laengsteSerie: laengste, maxRueckgang, anzahl: entschieden.length };
}
function zeichneVerlustphasen(sim) {
  const box = document.getElementById("st-verlustphasen");
  if (!box || !DATEN) return;
  const v = verlustAnalyse(sim);
  if (!v.anzahl) {
    box.innerHTML = '<p class="leer">Noch keine abgerechneten Scheine – Verlustserien und Drawdown erscheinen mit dem ersten Ergebnis.</p>';
    return;
  }
  box.innerHTML = `
    <div class="kennzahlen">
      <div class="kennzahl"><span class="wert ${v.laengsteSerie > 0 ? "negativ" : ""}">${v.laengsteSerie}</span><span class="name">Längste Verlustserie (Scheine in Folge verloren)</span></div>
      <div class="kennzahl"><span class="wert ${v.maxRueckgang > 0 ? "negativ" : ""}">${euro(v.maxRueckgang)}</span><span class="name">Größter Rückgang des Guthabens (max. Drawdown)</span></div>
    </div>
    <p class="fussnote">Ehrlich dazu: Ob ein Vorgehen wirklich Können ist oder nur Glück, lässt sich erst nach sehr vielen Scheinen beurteilen. Bei kleinen Vorteilen braucht es oft tausende Scheine, bis sich Können statistisch von Glück trennen lässt. Einzelne Wochen – auch schlechte – sagen fast nichts aus. Deshalb hier keine Panik-Kennzahlen, sondern nur die nackten Fakten.</p>`;
}

// Punkt 7: Dezente Hinweise statt Verbote – sehr niedrige Einzelquoten
// (mögliches Füll-Spiel) und dieselbe Mannschaft in mehreren Spielen
// desselben Scheins (Korrelation: ein schlechter Tag des Teams kippt
// gleich mehrere Spiele).
function kombiWarnungen(k) {
  const hinweise = [];
  const teams = {};
  (k.beine || []).forEach(b => {
    if (b.quote > 0 && b.quote < 1.25) {
      hinweise.push("Schwaches Füll-Spiel? „" + b.spiel + "“ hat nur Quote " + quoteFormat(b.quote) + " – es bringt kaum Quote, kann den Schein aber trotzdem kippen.");
    }
    (b.spiel || "").split("–").map(s => s.trim()).filter(Boolean)
      .forEach(t => { teams[t] = (teams[t] || 0) + 1; });
  });
  Object.keys(teams).forEach(t => {
    if (teams[t] > 1) {
      hinweise.push("Zusammenhang: „" + t + "“ kommt in mehreren Spielen dieses Scheins vor – läuft es für diese Mannschaft schlecht, trifft das den Schein gleich mehrfach.");
    }
  });
  return hinweise;
}

// Punkt 8: Einsatz-Vergleich aus echten Daten – tatsächliches Netto der
// abgerechneten gesetzten Scheine gegen das hypothetische Ergebnis, wenn
// jeder Schein denselben Einsatz (Durchschnitt) bekommen hätte.
function zeichneEinsatzVergleich() {
  const box = document.getElementById("st-einsatz-vergleich");
  if (!box || !DATEN) return;
  const scheine = (DATEN.kombis || []).filter(k =>
    istGesetzt(k) && (k.status === "gewonnen" || k.status === "verloren"));
  if (!scheine.length) {
    box.innerHTML = '<p class="leer">Noch keine abgerechneten gesetzten Scheine – der Vergleich erscheint mit dem ersten Ergebnis.</p>';
    return;
  }
  const tatsaechlich = scheine.reduce((s, k) => s + tippBilanz(kombiAlsTipp(k)), 0);
  const schnitt = scheine.reduce((s, k) => s + einsatzVon(k), 0) / scheine.length;
  const flach = scheine.reduce((s, k) => s + (k.status === "gewonnen"
    ? auszahlungNachGebuehr(schnitt, effektiveQuote(k)) - schnitt
    : -schnitt), 0);
  const diff = tatsaechlich - flach;
  box.innerHTML = `
    <div class="szenarien">
      <div class="szenario-zeile ${tatsaechlich < 0 ? "sz-minus" : tatsaechlich > 0 ? "sz-plus" : "sz-mix"}">
        <span class="sz-name">Tatsächlich (mit risiko-gewichteten Einsätzen)<span class="sz-detail">${scheine.length} abgerechnete gesetzte Scheine</span></span>
        <span class="sz-wert ${tatsaechlich >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(tatsaechlich)}</span>
      </div>
      <div class="szenario-zeile ${flach < 0 ? "sz-minus" : flach > 0 ? "sz-plus" : "sz-mix"}">
        <span class="sz-name">Zum Vergleich: gleicher Einsatz auf jedem Schein<span class="sz-detail">Ø ${euro(schnitt)} je Schein, gleiche Scheine, gleiche Quoten</span></span>
        <span class="sz-wert ${flach >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(flach)}</span>
      </div>
      <div class="szenario-zeile ${diff < 0 ? "sz-minus" : diff > 0 ? "sz-plus" : "sz-mix"}">
        <span class="sz-name">Unterschied durch die Einsatz-Gewichtung</span>
        <span class="sz-wert ${diff >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(diff)}</span>
      </div>
    </div>
    <p class="fussnote">Ehrlich dazu: Ob die Gewichtung wirklich besser ist als stur derselbe Einsatz, zeigt sich erst nach vielen Scheinen – der Vergleich oben wächst einfach ehrlich mit deinen echten Ergebnissen mit.</p>`;
}

// Punkt 12: CSV-Export – alle gesetzten Kombis (mit effektiver Quote) und
// eigenen Scheine als Datei, z. B. für Excel. Der Verlauf bleibt unverändert.
function csvErstellen() {
  const zahl = v => (Math.round(v * 100) / 100).toFixed(2).replace(".", ",");
  const zeilen = [["Datum", "Name", "Quote", "Einsatz (€)", "Status", "Bilanz (€)"]];
  (DATEN.kombis || []).filter(istGesetzt).forEach(k => {
    const entschieden = k.status === "gewonnen" || k.status === "verloren";
    zeilen.push([k.datum, k.name, zahl(effektiveQuote(k)), zahl(einsatzVon(k)), k.status,
      entschieden ? zahl(tippBilanz(kombiAlsTipp(k))) : ""]);
  });
  EIGENE_SCHEINE.forEach(s => {
    const entschieden = s.status === "gewonnen" || s.status === "verloren";
    zeilen.push([s.datum, s.name + " (eigener Schein)", zahl(s.quote), zahl(s.einsatz), s.status,
      entschieden ? zahl(tippBilanz(eigenerAlsTipp(s))) : ""]);
  });
  return "\ufeff" + zeilen
    .map(z => z.map(f => '"' + String(f).replace(/"/g, '""') + '"').join(";"))
    .join("\r\n");
}
function csvDownload() {
  if (!DATEN) return;
  const blob = new Blob([csvErstellen()], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "wettlounge-scheine.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
document.getElementById("btn-csv").addEventListener("click", csvDownload);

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

function karteKombi(k, modus) {
  const gq = effektiveQuote(k);
  const meinEinsatz = einsatzVon(k);
  const auszahlung = auszahlungNachGebuehr(meinEinsatz, gq);
  const moeglicherGewinn = auszahlung - meinEinsatz;
  const chance = kombiChance(k);
  const ev = (chance / 100) * gq - 1;
  const prozent = (ev * 100).toFixed(1).replace(".", ",");
  const v = ev >= 0.05
    ? { klasse: "value-ja", text: "Mehrwert +" + prozent + " %" }
    : ev >= 0
      ? { klasse: "value-knapp", text: "Grenzwertig +" + prozent + " %" }
      : { klasse: "value-nein", text: "Kein Mehrwert " + prozent + " %" };
  const beineHTML = k.beine.map(b => {
    const clv = clvWert(b);
    return `
    <li>
      <span class="bein-status ${b.status}">${b.status === "gewonnen" ? "✓" : b.status === "verloren" ? "✗" : "•"}</span>
      <span class="bein-spiel">${b.spiel}</span>
      <span class="bein-meta">${b.sportart} · ${b.liga} · ${formatAnstoss(b.anstoss)}<br>Tipp: ${b.tipp} · Quote ${quoteFormat(b.quote)} · ${b.wahrscheinlichkeit} %${b.fehler ? '<br><span class="fehler-hinweis">🔥 BUCHMACHER-FEHLER: Quote über dem fairen Preis!</span>' : ""}${b.ergebnis ? "<br>Ergebnis: " + b.ergebnis : ""}${typeof b.quoteSchluss === "number" && b.quoteSchluss > 0 ? "<br>Schlussquote " + quoteFormat(b.quoteSchluss) + (clv !== null ? ' · CLV <span class="' + (clv >= 0 ? "positiv" : "negativ") + '">' + prozentText(clv) + "</span>" : "") : ""}${Array.isArray(b.quoteVerlauf) && b.quoteVerlauf.length ? "<br>Quote: " + b.quoteVerlauf.map(v => quoteFormat(v.quote)).join(" → ") : ""}${b.form ? "<br>" + b.form : ""}${b.warnung ? '<br><span class="spiel-warnung">⚠️ ' + b.warnung + "</span>" : ""}</span>
    </li>`;
  }).join("");
  return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">🧾 Kombi · ${k.beine.length} Spiele</span>
      ${k.beine.some(b => b.fehler) ? '<span class="abzeichen fehler-abzeichen">🔥 BUCHMACHER-FEHLER</span>' : ""}
      ${k.ersatz ? '<span class="abzeichen ersatz-abzeichen">🔄 ERSATZ</span>' : ""}
      ${k.beine.some(b => b.warnung) ? '<span class="abzeichen warn-abzeichen">⚠️ Warnung</span>' : ""}
      <button type="button" class="abzeichen abzeichen-knopf ${v.klasse}" data-ev-key="${einsatzSchluessel(k)}" title="Tippen: Rechnung anzeigen">${v.text} ⓘ</button>
    </div>
    <div class="teams">${k.name}</div>
    ${k.ersatz ? '<p class="ersatz-hinweis">Ersatz-Schein: nach Tor-Statistik ausgewählt (Tore, Tabelle, direkte Duelle) – ohne Mehrwert-Nachweis.</p>' : ""}
    <ul class="beine">${beineHTML}</ul>
    ${kombiWarnungen(k).map(w => `<p class="kombi-warnung">⚠️ ${w}</p>`).join("")}
    <div class="tipp-box">
      <div class="kennzahlen-zeile">
        <div class="kz"><span class="wert">${quoteFormat(gq)}</span><span class="name">Gesamtquote</span></div>
        <div class="kz"><span class="wert">${chance.toFixed(1).replace(".", ",")} %</span><span class="name">Kombi-Chance (Schätzung)</span></div>
        <div class="kz"><span class="wert">${euro(k.einsatz)}</span><span class="name">Empf. Einsatz</span></div>
      </div>
      <div class="kennzahlen-zeile">
        <div class="kz"><span class="wert">${euro(auszahlung)}</span><span class="name">Auszahlung (nach 5,3 % Gebühr)</span></div>
        <div class="kz"><span class="wert ${moeglicherGewinn >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(moeglicherGewinn)}</span><span class="name">Möglicher Gewinn (nach Gebühr & Einsatz)</span></div>
      </div>
      <div class="einsatz-zeile">
        <label class="einsatz-feld">Mein Einsatz:
          <input type="number" class="einsatz-input" min="1" step="1" inputmode="numeric"
                 value="${meinEinsatz}" data-kombi-schluessel="${einsatzSchluessel(k)}" data-kombi-id="${k.id}"> €
          <span class="einsatz-hinweis">${meinEinsatz !== k.einsatz ? "von dir geändert" : "Standard: empfohlener Einsatz"} – wird beim Setzen virtuell abgezogen</span>
        </label>
        ${modus === "heute" ? `<button type="button" class="setzen-btn" data-kombi-schluessel="${einsatzSchluessel(k)}">🎯 Setzen</button>` : ""}
      </div>
      ${istGesetzt(k) ? `<div class="einsatz-zeile">
        <label class="einsatz-feld">Meine Gesamtquote (von Betano):
          <input type="number" class="quote-input" min="1.01" step="0.01" inputmode="decimal"
                 value="${gq.toFixed(2)}" data-kombi-schluessel="${einsatzSchluessel(k)}">
          <span class="einsatz-hinweis">${MEINE_QUOTEN[einsatzSchluessel(k)] ? "von dir angepasst – diese Quote zählt für deine Bilanz" : "App-Quote – trage deine echte Betano-Quote ein, dann zählt sie für deine Bilanz"}</span>
        </label>
      </div>` : ""}
      ${modus === "scheine"
        ? (k.status === "offen"
            ? `<button type="button" class="zurueck-btn" data-kombi-schluessel="${einsatzSchluessel(k)}">↩ Zurücknehmen (Einsatz wird wieder frei)</button>`
            : `<p class="schein-status ${k.status}">${k.status === "gewonnen" ? "✓ Gewonnen" : "✗ Verloren"}${k.ergebnis ? " · Ergebnis: " + k.ergebnis : ""}</p>`)
        : ""}
      ${modus === "scheine" ? `<div class="betano-zeile">
            <a class="betano-btn" href="https://www.betano.de/" target="_blank" rel="noopener">🎯 Zu Betano</a>
          </div>
          <p class="zaehler">Bei Betano loggst du dich selbst ein und tippst die Spiele dort an, z. B. über die Betano-KI. Prüfen und Abgeben machst du selbst.</p>`
        : ""}
      <div class="balken" aria-hidden="true"><div style="width:${Math.min(100, chance).toFixed(0)}%"></div></div>
    </div>
    <button type="button" class="begruendung-toggle" aria-expanded="false">Begründung anzeigen ▾</button>
    <p class="begruendung" hidden>${k.begruendung}</p>
  </article>`;
}

function karteVerlauf(t) {
  const bilanz = tippBilanz(t);
  if (t.istEigener) {
    const s = t.eigener;
    return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">✍️ Eigener Schein · ${new Date(t.datum + "T00:00:00").toLocaleDateString("de-DE")}</span>
      <span class="abzeichen status-${t.status}">${t.status === "gewonnen" ? "✓ Gewonnen" : "✗ Verloren"}</span>
    </div>
    <div class="teams">${s.name}</div>
    <div class="kennzahlen-zeile">
      <div class="kz"><span class="wert">${quoteFormat(t.quote)}</span><span class="name">Gesamtquote (deine)</span></div>
      <div class="kz"><span class="wert">${euro(t.einsatz)}</span><span class="name">Einsatz</span></div>
      <div class="kz"><span class="wert ${bilanz >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(bilanz)}</span><span class="name">Bilanz</span></div>
    </div>
  </article>`;
  }
  if (t.istKombi) {
    const k = t.kombi;
    return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">🧾 Kombi · ${k.beine.length} Spiele · ${new Date(t.datum + "T00:00:00").toLocaleDateString("de-DE")}</span>
      ${k.ersatz ? '<span class="abzeichen ersatz-abzeichen">🔄 ERSATZ</span>' : ""}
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
  ladeBestenliste();

  // Kopf-Chip oben rechts: zeigt das frei verfügbare Guthaben – sobald ein
  // Schein gesetzt wird, zieht der Chip den Einsatz sofort ab.
  document.getElementById("chip-guthaben").textContent = euro(sim.frei);
  document.querySelector(".guthaben-chip").title =
    "Frei verfügbar: " + euro(sim.frei) + " (Guthaben " + euro(sim.guthaben) +
    ", davon in gesetzten Scheinen gebunden: " + euro(sim.offeneEinsaetze) + ")";

  // Tab Heute – nur Kombis (Einzelwetten wurden auf Chanties Wunsch entfernt)
  document.getElementById("heute-datum").textContent =
    "(" + new Date().toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "2-digit" }) + ")";

  // Begründung auf-/zuklappen (Event-Delegation für die Kombi-Karten)
  const begruendungUmschalten = (e) => {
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
  // Reingewinn: Wie der Chip oben rechts zieht er gesetzte, noch offene
  // Einsätze sofort ab – nach dem Setzen sinkt der Reingewinn um den Einsatz.
  const angezeigterGewinn = sim.reingewinn - sim.offeneEinsaetze;
  const gewinnEl = document.getElementById("st-gewinn");
  gewinnEl.textContent = vorzeichenEuro(angezeigterGewinn);
  gewinnEl.classList.toggle("positiv", angezeigterGewinn >= 0);
  gewinnEl.classList.toggle("negativ", angezeigterGewinn < 0);
  document.getElementById("st-gewinn-detail").textContent = sim.offeneEinsaetze > 0
    ? "nach Abzug offener gesetzter Einsätze: −" + euro(sim.offeneEinsaetze)
    : "";
  const gewinnKachel = gewinnEl.closest(".kennzahl");
  if (gewinnKachel) {
    gewinnKachel.style.border = "2px solid " + (angezeigterGewinn < 0 ? "var(--rot)" : angezeigterGewinn > 0 ? "var(--akzent)" : "var(--rand)");
  }
  // Auffüll-Ziel (Chanti-Regel): Steht das eigene Konto unter 50 €, ist das
  // Ziel, es wieder auf 50 € zu füllen – besonders nach einem Tag, an dem
  // ALLE eigenen gesetzten Scheine verloren gingen (dann zählt erhöhte
  // Chance statt vieler Scheine). Wirkt pro Nutzer anders, weil jeder nur
  // seine eigenen gesetzten Scheine sieht.
  const auffuellBanner = document.getElementById("auffuell-banner");
  if (sim.guthaben < 50) {
    const meineEntschieden = (DATEN.kombis || []).filter(k =>
      istGesetzt(k) && (k.status === "gewonnen" || k.status === "verloren"));
    const tage = [...new Set(meineEntschieden.map(k => k.datum))].sort();
    const letzterTag = tage.length ? tage[tage.length - 1] : null;
    const alleVerloren = letzterTag &&
      meineEntschieden.filter(k => k.datum === letzterTag).every(k => k.status === "verloren");
    document.getElementById("auffuell-text").textContent =
      "Dein Konto steht bei " + euro(sim.guthaben) + " – es fehlen noch " + euro(50 - sim.guthaben) + "." +
      (alleVerloren
        ? " Am letzten Spieltag sind alle deine gesetzten Scheine verloren gegangen. Heute zählt deshalb erhöhte Chance statt vieler Scheine, bis die 50 € wieder voll sind."
        : " Ziel ist, das Konto wieder auf 50,00 € zu füllen.");
    auffuellBanner.hidden = false;
  } else {
    auffuellBanner.hidden = true;
  }
  document.getElementById("st-ausgezahlt").textContent = euro(sim.ausgezahlt);
  document.getElementById("st-gebunden").textContent = euro(sim.offeneEinsaetze);
  const freiEl = document.getElementById("st-frei");
  freiEl.textContent = euro(sim.frei);
  freiEl.classList.toggle("negativ", sim.frei < 0);
  const budgetEl = document.getElementById("budget-zeile");
  budgetEl.innerHTML = sim.frei < 0
    ? `Gesetzte Einsätze: <strong>${euro(sim.offeneEinsaetze)}</strong> von ${euro(sim.guthaben)} Guthaben – <span class="warnung">über dem Guthaben! Einsätze bitte kürzen.</span>`
    : `Gesetzte Einsätze: <strong>${euro(sim.offeneEinsaetze)}</strong> von ${euro(sim.guthaben)} Guthaben · Frei verfügbar: <strong>${euro(sim.frei)}</strong> · Tippe auf „Setzen“, um eine Kombi zu übernehmen.`;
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

  // Statistik: gesetzte Scheine mit möglichen Gewinnen (netto nach Gebühr)
  // und Szenarien „k von n Scheinen gewinnen“ mit Von-bis-Spannen.
  const gesetzteOffene = (DATEN.kombis || []).filter(k => k.status === "offen" && istGesetzt(k));
  const scheineBox = document.getElementById("st-scheine");
  const szenarienBox = document.getElementById("st-szenarien");
  const szenarienLeer = document.getElementById("st-szenarien-leer");
  szenarienLeer.hidden = gesetzteOffene.length > 0;
  if (gesetzteOffene.length) {
    const einzel = gesetzteOffene.map(k => {
      const e = einsatzVon(k);
      const ausz = auszahlungNachGebuehr(e, effektiveQuote(k));
      return { name: k.name, einsatz: e, auszahlung: ausz, gewinn: ausz - e };
    });
    scheineBox.innerHTML = einzel.map(s => `
      <div class="szenario-zeile ${s.gewinn >= 0 ? "sz-plus" : "sz-minus"}">
        <span class="sz-name">${s.name}<span class="sz-detail">Einsatz ${euro(s.einsatz)} · Auszahlung netto ${euro(s.auszahlung)}</span></span>
        <span class="sz-wert ${s.gewinn >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(s.gewinn)}</span>
      </div>`).join("");
    const gesamtEinsatz = einzel.reduce((sum, s) => sum + s.einsatz, 0);
    const n = einzel.length;
    const zeilen = [];
    for (let k = 0; k <= n; k++) {
      let min = Infinity, max = -Infinity;
      // Alle Teilmengen der Größe k durchprobieren (n ist klein, max. 5–6)
      const kombisIdx = [];
      const waehle = (start, tiefe) => {
        if (tiefe === k) {
          const netto = kombisIdx.reduce((sum, i) => sum + einzel[i].auszahlung, 0) - gesamtEinsatz;
          if (netto < min) min = netto;
          if (netto > max) max = netto;
          return;
        }
        for (let i = start; i < n; i++) { kombisIdx.push(i); waehle(i + 1, tiefe + 1); kombisIdx.pop(); }
      };
      waehle(0, 0);
      const wert = (min === max)
        ? `<span class="sz-wert ${min >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(min)}</span>`
        : `<span class="sz-wert">von <span class="${min >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(min)}</span> bis <span class="${max >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(max)}</span></span>`;
      const rahmen = max < 0 ? "sz-minus" : (min >= 0 ? "sz-plus" : "sz-mix");
      zeilen.push(`
      <div class="szenario-zeile ${rahmen}">
        <span class="sz-name">${k === 0 ? "Kein Schein gewinnt" : k === n ? "Alle " + n + " Scheine gewinnen" : k + " von " + n + " Scheinen gewinnt/gewinnen"}<span class="sz-detail">Reingewinn nach Gebühr und allen Einsätzen (${euro(gesamtEinsatz)})</span></span>
        ${wert}
      </div>`);
    }
    szenarienBox.innerHTML = zeilen.join("");
  } else {
    scheineBox.innerHTML = "";
    szenarienBox.innerHTML = "";
  }

  zeichneKurve(sim);
  zeichneTransparenz();
  zeichnePreisqualitaet();
  zeichneAuswertung();
  zeichneKalibrierung();
  zeichneVerlustphasen(sim);
  zeichneEinsatzVergleich();
  pruefeTagesAnimation();

  // Kombis von heute (Sport-Filter: Kombi zählt, wenn ein Bein passt).
  // Gesetzte Kombis sind hier raus – sie stehen unter „Meine Scheine“.
  const kombisHeute = (DATEN.kombis || []).filter(k =>
    k.datum === heute && k.status === "offen" && !istGesetzt(k));
  document.getElementById("kombi-leer").hidden = kombisHeute.length > 0;
  document.getElementById("kombi-karten").innerHTML = kombisHeute.map(k => karteKombi(k, "heute")).join("");
  document.getElementById("kombi-karten").onclick = begruendungUmschalten;

  // Tab Meine Scheine: alle gesetzten Kombis, offene zuerst
  const meineScheine = (DATEN.kombis || []).filter(istGesetzt)
    .sort((a, b) => (a.status === "offen" ? 0 : 1) - (b.status === "offen" ? 0 : 1) || b.datum.localeCompare(a.datum));
  document.getElementById("scheine-leer").hidden = meineScheine.length > 0;
  document.getElementById("scheine-karten").innerHTML = meineScheine.map(k => karteKombi(k, "scheine")).join("");
  document.getElementById("scheine-karten").onclick = begruendungUmschalten;
  zeichneEigene();

  // Tab Verlauf
  const vergangene = DATEN.tipps.concat((DATEN.kombis || []).filter(istGesetzt).map(kombiAlsTipp)).concat(EIGENE_SCHEINE.map(eigenerAlsTipp))
    .filter(t => t.status === "gewonnen" || t.status === "verloren")
    .sort((a, b) => b.datum.localeCompare(a.datum));
  document.getElementById("verlauf-leer").hidden = vergangene.length > 0;
  document.getElementById("verlauf-liste").innerHTML = vergangene.map(karteVerlauf).join("");
}

// Sport-Filter im Heute-Tab
// Eigener Einsatz pro Kombi: wird gespeichert, virtuell abgezogen und durch
// eine Schutz-Regel begrenzt – die offenen Einsätze dürfen das Guthaben nie
// übersteigen, damit das verfügbare Geld nicht unter 0 fällt.
function einsatzAenderung(e) {
  const inp = e.target.closest(".einsatz-input");
  if (!inp || !DATEN) return;
  const kombi = (DATEN.kombis || []).find(k => einsatzSchluessel(k) === inp.dataset.kombiSchluessel);
  if (!kombi) return;
  let wert = parseFloat(String(inp.value).replace(",", "."));
  if (isNaN(wert) || wert < 1) wert = kombi.einsatz;
  const sim = simuliereKonto();
  const andereOffene = sim.offeneEinsaetze - (istGesetzt(kombi) && kombi.status === "offen" ? einsatzVon(kombi) : 0);
  const maxErlaubt = Math.max(1, Math.floor(sim.guthaben - andereOffene));
  if (wert > maxErlaubt) wert = maxErlaubt;
  MEINE_EINSAETZE[einsatzSchluessel(kombi)] = wert;
  speichereEinsaetze();
  zeichneAlles();
}
document.getElementById("kombi-karten").addEventListener("change", einsatzAenderung);
document.getElementById("scheine-karten").addEventListener("change", einsatzAenderung);

// Eigene Gesamtquote je gesetztem Schein ändern (zählt für die Bilanz).
function quoteAenderung(e) {
  const inp = e.target.closest(".quote-input");
  if (!inp || !DATEN) return;
  const key = inp.dataset.kombiSchluessel;
  const kombi = (DATEN.kombis || []).find(k => einsatzSchluessel(k) === key);
  if (!kombi) return;
  const wert = parseFloat(String(inp.value).replace(",", "."));
  if (wert > 1 && Math.abs(wert - kombiGesamtquote(kombi)) > 0.0001) {
    MEINE_QUOTEN[key] = Math.round(wert * 100) / 100;
  } else {
    delete MEINE_QUOTEN[key];
  }
  speichereQuoten();
  zeichneAlles();
}
document.getElementById("kombi-karten").addEventListener("change", quoteAenderung);
document.getElementById("scheine-karten").addEventListener("change", quoteAenderung);

// „Setzen“: Kombi wandert in „Meine Scheine“, Einsatz wird virtuell abgezogen.
document.getElementById("kombi-karten").addEventListener("click", (e) => {
  const btn = e.target.closest(".setzen-btn");
  if (!btn || !DATEN) return;
  const kombi = (DATEN.kombis || []).find(k => einsatzSchluessel(k) === btn.dataset.kombiSchluessel);
  if (!kombi) return;
  // Schutz: nur setzen, wenn das freie Guthaben den Einsatz deckt.
  const sim = simuliereKonto();
  if (einsatzVon(kombi) > sim.guthaben - sim.offeneEinsaetze) {
    btn.textContent = "Nicht genug freies Guthaben";
    return;
  }
  GESETZT[einsatzSchluessel(kombi)] = true;
  speichereGesetzt();
  zeichneAlles();
});

// „Zurücknehmen“: Schein geht zurück in die Empfehlungen, Einsatz wird frei.
document.getElementById("scheine-karten").addEventListener("click", (e) => {
  const btn = e.target.closest(".zurueck-btn");
  if (!btn) return;
  delete GESETZT[btn.dataset.kombiSchluessel];
  speichereGesetzt();
  if (DATEN) zeichneAlles();
});

// Eigene Scheine des Nutzers anzeigen (mit Status-Knöpfen).
function zeichneEigene() {
  const box = document.getElementById("eigene-liste");
  if (!box) return;
  box.innerHTML = EIGENE_SCHEINE.map(s => {
    const ausz = auszahlungNachGebuehr(s.einsatz, s.quote);
    const statusTxt = s.status === "gewonnen" ? "✓ Gewonnen" : s.status === "verloren" ? "✗ Verloren" : "• Offen";
    return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">✍️ Eigener Schein · ${new Date(s.datum + "T00:00:00").toLocaleDateString("de-DE")}</span>
      <span class="abzeichen status-${s.status}">${statusTxt}</span>
    </div>
    <div class="teams">${s.name}</div>
    <div class="kennzahlen-zeile">
      <div class="kz"><span class="wert">${quoteFormat(s.quote)}</span><span class="name">Gesamtquote (deine)</span></div>
      <div class="kz"><span class="wert">${euro(s.einsatz)}</span><span class="name">Einsatz</span></div>
      <div class="kz"><span class="wert">${euro(ausz)}</span><span class="name">Auszahlung bei Gewinn (nach Gebühr)</span></div>
    </div>
    <div class="betano-zeile">
      <button type="button" class="eig-btn gut" data-eig-aktion="gewonnen" data-eig-id="${s.id}">✓ Gewonnen</button>
      <button type="button" class="eig-btn" data-eig-aktion="verloren" data-eig-id="${s.id}">✗ Verloren</button>
      ${s.status !== "offen" ? `<button type="button" class="eig-btn" data-eig-aktion="offen" data-eig-id="${s.id}">↩ Offen</button>` : ""}
      <button type="button" class="eig-btn" data-eig-aktion="loeschen" data-eig-id="${s.id}">🗑 Löschen</button>
    </div>
  </article>`;
  }).join("");
}
document.getElementById("eigene-liste").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-eig-aktion]");
  if (!btn) return;
  const s = EIGENE_SCHEINE.find(x => String(x.id) === btn.dataset.eigId);
  if (!s) return;
  if (btn.dataset.eigAktion === "loeschen") {
    if (!confirm("Eigenen Schein „" + s.name + "“ wirklich löschen?")) return;
    EIGENE_SCHEINE = EIGENE_SCHEINE.filter(x => x.id !== s.id);
  } else {
    s.status = btn.dataset.eigAktion;
  }
  speichereEigeneScheine();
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
  if (ziel === "admin") ladeAdmin();
  window.scrollTo({ top: 0 });
});
document.getElementById("admin-aktualisieren").addEventListener("click", ladeAdmin);

// Service Worker registrieren (PWA, Offline-Fähigkeit)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(fehler =>
      console.warn("Service Worker nicht registriert:", fehler));
  });
}

ladeDaten();
initKonto();
