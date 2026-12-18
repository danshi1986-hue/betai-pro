"use strict";

// Chanti's Wettlounge – lädt alle Daten aus predictions.json.
// Über einen Server (http/https) wird die echte Datei geladen. Beim direkten
// Öffnen per file:// blockiert der Browser fetch() auf lokale Dateien,
// dann greift der Fallback mit denselben Beispieldaten.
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
      datum: s.datum, anstoss: s.datum + "T20:00:00", status: s.status,
      bilanz: s.status === "gewonnen" ? auszahlungNachGebuehr(s.einsatz, s.quote) - s.einsatz : -s.einsatz
    }));
  const entschieden = gesetzte
    .filter(k => k.status === "gewonnen" || k.status === "verloren")
    .map(k => {
      const einsatz = (einsaetzeMap[key(k)] != null ? einsaetzeMap[key(k)] : k.einsatz);
      const bilanz = k.status === "gewonnen"
        ? auszahlungNachGebuehr(einsatz, quoteVon(k)) - einsatz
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
  const offene = gesetzte.filter(k => k.status === "offen")
    .reduce((s, k) => s + (einsaetzeMap[key(k)] != null ? einsaetzeMap[key(k)] : k.einsatz), 0);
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
  document.getElementById("btn-eigener").addEventListener("click", () => {
    const meldung = document.getElementById("eig-meldung");
    const name = document.getElementById("eig-name").value.trim();
    const quote = parseFloat(String(document.getElementById("eig-quote").value).replace(",", "."));
    const einsatz = parseFloat(String(document.getElementById("eig-einsatz").value).replace(",", "."));
    if (!name) { meldung.textContent = "Bitte einen Namen oder die Spiele eintragen."; return; }
    if (!(quote > 1)) { meldung.textContent = "Bitte eine Gesamtquote über 1,00 eintragen, z. B. 2,85."; return; }
    if (!(einsatz > 0)) { meldung.textContent = "Bitte einen Einsatz über 0 € eintragen."; return; }
    if (DATEN && einsatz > simuliereKonto().frei) { meldung.textContent = "Der Einsatz ist höher als dein freies Guthaben – das Konto darf nicht unter 0 fallen."; return; }
    EIGENE_SCHEINE.push({
      id: Date.now(),
      datum: new Date().toLocaleDateString("en-CA"),
      name, quote: Math.round(quote * 100) / 100, einsatz: Math.round(einsatz * 100) / 100,
      status: "offen"
    });
    speichereEigeneScheine();
    document.getElementById("eig-name").value = "";
    document.getElementById("eig-quote").value = "";
    document.getElementById("eig-einsatz").value = "";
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
const FALLBACK = {
  "kombis": [
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 3.10. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 30 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -8 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Korrektur der Nachprüfung: Ottawa-Quote von 1,45 auf den besten gefundenen Marktpreis 1,33 gesenkt (fair ca. 1,34) – die 1,45 bietet kein Anbieter an. Gesamtquote jetzt ca. 2.85, Kombi-Chance ca. 32 %, Erwartungswert ca. -10 %. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T20:30:00",
          "liga": "Bundesliga",
          "quote": 1.35,
          "spiel": "FC Bayern München – Werder Bremen",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg FC Bayern München",
          "wahrscheinlichkeit": 74
        },
        {
          "anstoss": "2026-12-18T20:45:00",
          "liga": "Serie A",
          "quote": 1.3,
          "spiel": "US Lecce – Inter Mailand",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Inter Mailand",
          "wahrscheinlichkeit": 74
        },
        {
          "anstoss": "2026-12-19T01:30:00",
          "liga": "NBA",
          "quote": 1.22,
          "spiel": "Boston Celtics – Utah Jazz",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Boston Celtics",
          "wahrscheinlichkeit": 80
        },
        {
          "anstoss": "2026-12-18T19:00:00",
          "liga": "NHL",
          "quote": 1.33,
          "spiel": "Ottawa Senators – Chicago Blackhawks",
          "sportart": "Eishockey",
          "status": "offen",
          "tipp": "Sieg Ottawa Senators (inkl. Verlängerung)",
          "wahrscheinlichkeit": 72
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 10,
      "ergebnis": null,
      "id": 1,
      "name": "Favoriten-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 3.08. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 27 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -15 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. Korrektur der Nachprüfung: Olympiakos-Quote von 1,35 auf Marktpreis 1,23 und Schindler-Quote von 1,35 auf 1,25 gesenkt (beide 1,35-Preise bietet kein Anbieter an); Oklahoma-Wahrscheinlichkeit auf 64 % gesenkt (Modelle 62–65 %, Team stark ersatzgeschwächt, freie Quellen raten bei der Geldlinie zur Vorsicht). Warnung: Mehrere freie Modelle widersprechen einem Lazio-Sieg in Frosinone deutlich (Remis/Frosinone vorn) – nur der Schutz „bei Remis Geld zurück“ macht das Spiel vertretbar. Gesamtquote jetzt ca. 2.59, Kombi-Chance ca. 24 %, Erwartungswert ca. -38 %; Einsatz auf 3 € gesenkt. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T18:30:00",
          "liga": "Serie A",
          "quote": 1.35,
          "spiel": "Frosinone Calcio – Lazio Rom",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Lazio Rom (bei Remis Geld zurück)",
          "wahrscheinlichkeit": 68
        },
        {
          "anstoss": "2026-12-18T19:30:00",
          "liga": "EuroLeague",
          "quote": 1.23,
          "spiel": "Olympiakos Piräus – Partizan Belgrad",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Olympiakos Piräus",
          "wahrscheinlichkeit": 72
        },
        {
          "anstoss": "2026-12-19T01:00:00",
          "liga": "NBA",
          "quote": 1.25,
          "spiel": "Charlotte Hornets – Oklahoma City Thunder",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Oklahoma City Thunder",
          "wahrscheinlichkeit": 64
        },
        {
          "anstoss": "2026-12-18T16:30:00",
          "liga": "Weltmeisterschaft",
          "quote": 1.25,
          "spiel": "Martin Schindler – Mario Vandenbogaerde",
          "sportart": "Darts",
          "status": "offen",
          "tipp": "Sieg Martin Schindler",
          "wahrscheinlichkeit": 76
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 3,
      "ergebnis": null,
      "id": 2,
      "name": "Europa-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 3.10. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 27 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -17 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. Korrektur der Nachprüfung: Wahrscheinlichkeiten ehrlich gesenkt – Barcelona auf 65 % (Modelle 62–68 %, ein Modell sieht sogar Virtus vorn, Barcelona mit Niederlagenserie), Knicks auf 69 %, Minnesota auf 64 % (Kaprizov fällt aus). Kombi-Chance jetzt nur ca. 20 %, Erwartungswert ca. -40 % – der unsicherste Schein des Tages, Einsatz bleibt beim Minimum von 3 €. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T18:30:00",
          "liga": "2. Bundesliga",
          "quote": 1.31,
          "spiel": "1. FC Nürnberg – VfL Osnabrück",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg 1. FC Nürnberg (bei Remis Geld zurück)",
          "wahrscheinlichkeit": 68
        },
        {
          "anstoss": "2026-12-18T20:45:00",
          "liga": "EuroLeague",
          "quote": 1.3,
          "spiel": "FC Barcelona – Virtus Bologna",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg FC Barcelona",
          "wahrscheinlichkeit": 65
        },
        {
          "anstoss": "2026-12-19T01:00:00",
          "liga": "NBA",
          "quote": 1.3,
          "spiel": "Washington Wizards – New York Knicks",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg New York Knicks",
          "wahrscheinlichkeit": 69
        },
        {
          "anstoss": "2026-12-19T02:00:00",
          "liga": "NHL",
          "quote": 1.4,
          "spiel": "Minnesota Wild – Anaheim Ducks",
          "sportart": "Eishockey",
          "status": "offen",
          "tipp": "Sieg Minnesota Wild (inkl. Verlängerung)",
          "wahrscheinlichkeit": 64
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 3,
      "ergebnis": null,
      "id": 3,
      "name": "Heimvorteil-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 3.04. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 27 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -17 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. WICHTIGE Korrektur der Nachprüfung: Das Darts-Spiel war falsch herum – Peter Wright ist klarer Außenseiter (Markt 2,92–3,25), Favorit ist Henry Coates (Markt 1,34–1,40); alle freien Quellen tippen Coates. Tipp ersetzt durch „Sieg Henry Coates“ zu 1,37 (Markt-Schätzung), Wahrscheinlichkeit 69 %. San-antonio-Quote von 1,25 auf den besten Marktpreis 1,19 gesenkt. Gesamtquote jetzt ca. 3.05, Kombi-Chance ca. 26 %, Erwartungswert ca. -22 %. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T18:30:00",
          "liga": "Frauen-Bundesliga",
          "quote": 1.3,
          "spiel": "Eintracht Frankfurt (Frauen) – SC Freiburg (Frauen)",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Eintracht Frankfurt (Frauen)",
          "wahrscheinlichkeit": 72
        },
        {
          "anstoss": "2026-12-18T18:00:00",
          "liga": "Süper Lig",
          "quote": 1.44,
          "spiel": "Kasımpaşa – Fenerbahçe",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Fenerbahçe",
          "wahrscheinlichkeit": 65
        },
        {
          "anstoss": "2026-12-19T02:00:00",
          "liga": "NBA",
          "quote": 1.19,
          "spiel": "San Antonio Spurs – Chicago Bulls",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg San Antonio Spurs",
          "wahrscheinlichkeit": 79
        },
        {
          "anstoss": "2026-12-18T15:30:00",
          "liga": "Weltmeisterschaft",
          "quote": 1.37,
          "spiel": "Peter Wright – Henry Coates",
          "sportart": "Darts",
          "status": "offen",
          "tipp": "Sieg Henry Coates",
          "wahrscheinlichkeit": 69
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 3,
      "ergebnis": null,
      "id": 4,
      "name": "Freitag-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 2.71. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 31 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -17 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. WICHTIGE Korrektur der Nachprüfung: Das Cluj-Spiel war falsch herum – CFR Cluj ist Außenseiter (Markt 2,73–2,80, Modelle nur 32–36 %), Favorit ist Corvinul Hunedoara (Tabellenfünfter, 6 Siege in Serie). Tipp ersetzt durch „Doppelte Chance X2“ zu 1,40 (Markt-Schätzung), Wahrscheinlichkeit 67 %. Roter-Stern-Wahrscheinlichkeit auf 80 % angehoben (Modelle 81–84 %). Gesamtquote jetzt ca. 2.82, Kombi-Chance ca. 33 %, Erwartungswert ca. -6 %. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T18:30:00",
          "liga": "2. Bundesliga",
          "quote": 1.14,
          "spiel": "Energie Cottbus – Holstein Kiel",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 82
        },
        {
          "anstoss": "2026-12-18T21:00:00",
          "liga": "Championship",
          "quote": 1.26,
          "spiel": "West Bromwich Albion – Sheffield United",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Doppelte Chance 1X: West Bromwich oder Unentschieden",
          "wahrscheinlichkeit": 76
        },
        {
          "anstoss": "2026-12-18T20:30:00",
          "liga": "EuroLeague",
          "quote": 1.4,
          "spiel": "Roter Stern Belgrad – Beşiktaş Istanbul",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Roter Stern Belgrad",
          "wahrscheinlichkeit": 80
        },
        {
          "anstoss": "2026-12-18T19:00:00",
          "liga": "Superliga (Rumänien)",
          "quote": 1.4,
          "spiel": "CFR Cluj – Corvinul Hunedoara",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Doppelte Chance X2: Corvinul Hunedoara oder Unentschieden",
          "wahrscheinlichkeit": 67
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 5,
      "ergebnis": null,
      "id": 5,
      "name": "Tor-und-Heim-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 3.11. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 28 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -12 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. Korrektur der Nachprüfung: Telstar-Quote von 1,45 auf den besten gefundenen Preis 1,34 und Miami-Quote von 1,30 auf 1,23 gesenkt (beide Altpreise bietet kein Anbieter an). Gesamtquote jetzt ca. 2.72, Kombi-Chance ca. 28 %, Erwartungswert ca. -23 %; Einsatz auf 3 € gesenkt. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T20:45:00",
          "liga": "Jupiler Pro League",
          "quote": 1.18,
          "spiel": "Royal Antwerp – OH Leuven",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 79
        },
        {
          "anstoss": "2026-12-18T20:00:00",
          "liga": "Eredivisie",
          "quote": 1.34,
          "spiel": "Telstar – Willem II",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Telstar (bei Remis Geld zurück)",
          "wahrscheinlichkeit": 69
        },
        {
          "anstoss": "2026-12-19T02:00:00",
          "liga": "NBA",
          "quote": 1.23,
          "spiel": "Miami Heat – Los Angeles Clippers",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Miami Heat",
          "wahrscheinlichkeit": 74
        },
        {
          "anstoss": "2026-12-18T17:45:00",
          "liga": "Europameisterschaft Frauen",
          "quote": 1.4,
          "spiel": "Ungarn (Frauen) – Deutschland (Frauen)",
          "sportart": "Handball",
          "status": "offen",
          "tipp": "Sieg Deutschland (Frauen)",
          "wahrscheinlichkeit": 70
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 3,
      "ergebnis": null,
      "id": 6,
      "name": "Abend-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 3.05. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 27 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -16 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. Korrektur der Nachprüfung: Viktoria-Quote auf den Betano-Preis 1,13, Hellas-Quote auf 1,27 und Norwegen-Quote von 1,45 auf 1,32 gesenkt (Marktpreise). Orlando-Wahrscheinlichkeit auf 60 % gesenkt – Orlando spielt ohne Wagner und Banchero, Markt sieht nur 57–59 %. Gesamtquote jetzt ca. 2.56, Kombi-Chance ca. 23 %, Erwartungswert ca. -41 %. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T19:00:00",
          "liga": "3. Liga",
          "quote": 1.13,
          "spiel": "FC Viktoria Köln – SV Waldhof Mannheim",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 78
        },
        {
          "anstoss": "2026-12-18T20:30:00",
          "liga": "Serie B",
          "quote": 1.27,
          "spiel": "Hellas Verona – US Cremonese",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Doppelte Chance 1X: Hellas Verona oder Unentschieden",
          "wahrscheinlichkeit": 72
        },
        {
          "anstoss": "2026-12-19T01:30:00",
          "liga": "NBA",
          "quote": 1.35,
          "spiel": "Brooklyn Nets – Orlando Magic",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Orlando Magic",
          "wahrscheinlichkeit": 60
        },
        {
          "anstoss": "2026-12-18T20:30:00",
          "liga": "Europameisterschaft Frauen",
          "quote": 1.32,
          "spiel": "Norwegen (Frauen) – Frankreich (Frauen)",
          "sportart": "Handball",
          "status": "offen",
          "tipp": "Sieg Norwegen (Frauen)",
          "wahrscheinlichkeit": 68
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 3,
      "ergebnis": null,
      "id": 7,
      "name": "Pokal-und-Liga-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 2.94. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 28 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -17 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. Korrektur der Nachprüfung: New-Orleans-Quote von 1,45 auf den besten gefundenen Marktpreis 1,35 gesenkt. Ehrlich: Die 1,45 läge rechnerisch über dem fairen Preis (ca. 1,33–1,37) – aber kein Anbieter bietet sie an, deshalb KEIN Buchmacher-Fehler-Abzeichen. Nizza-Wahrscheinlichkeit auf 68 % gesenkt (Modelle 65–71 %, zwei Quellen sehen Toulouse vorn). Gesamtquote jetzt ca. 2.74, Kombi-Chance ca. 26 %, Erwartungswert ca. -29 %. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T18:00:00",
          "liga": "HNL (Kroatien)",
          "quote": 1.22,
          "spiel": "NK Istra 1961 – NK Osijek",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 77
        },
        {
          "anstoss": "2026-12-18T18:00:00",
          "liga": "Pokal (Frankreich)",
          "quote": 1.28,
          "spiel": "OGC Nizza – FC Toulouse",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Doppelte Chance 1X: Nizza oder Unentschieden",
          "wahrscheinlichkeit": 68
        },
        {
          "anstoss": "2026-12-19T02:00:00",
          "liga": "NBA",
          "quote": 1.35,
          "spiel": "New Orleans Pelicans – Sacramento Kings",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg New Orleans Pelicans",
          "wahrscheinlichkeit": 68
        },
        {
          "anstoss": "2026-12-19T01:00:00",
          "liga": "NHL",
          "quote": 1.3,
          "spiel": "Philadelphia Flyers – Detroit Red Wings",
          "sportart": "Eishockey",
          "status": "offen",
          "tipp": "Über 4,5 Tore",
          "wahrscheinlichkeit": 73
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 4,
      "ergebnis": null,
      "id": 8,
      "name": "International-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 3.10. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 27 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -16 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. WICHTIGE Korrektur der Nachprüfung: Das Warriors-Spiel war entgegen dem Markt eingetragen – Toronto ist Favorit (Markt und fast alle freien Modelle für Toronto, Golden State nur ca. 49 %). Tipp ersetzt durch „Sieg Toronto Raptors“ zu 1,90 (Markt-Schätzung aus dem Pinnacle-Preis), Wahrscheinlichkeit 54 % – ehrlich ein Münzwurf-Spiel. Gesamtquote jetzt ca. 3.80, Kombi-Chance ca. 23 %, Erwartungswert ca. -14 %. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T18:00:00",
          "liga": "Süper Lig",
          "quote": 1.22,
          "spiel": "Amedspor – Göztepe",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 77
        },
        {
          "anstoss": "2026-12-18T18:30:00",
          "liga": "EuroLeague",
          "quote": 1.28,
          "spiel": "Anadolu Efes Istanbul – Olimpia Mailand",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Über 155,5 Punkte",
          "wahrscheinlichkeit": 74
        },
        {
          "anstoss": "2026-12-19T01:00:00",
          "liga": "NBA",
          "quote": 1.9,
          "spiel": "Toronto Raptors – Golden State Warriors",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Toronto Raptors",
          "wahrscheinlichkeit": 54
        },
        {
          "anstoss": "2026-12-19T03:00:00",
          "liga": "NHL",
          "quote": 1.28,
          "spiel": "Colorado Avalanche – Carolina Hurricanes",
          "sportart": "Eishockey",
          "status": "offen",
          "tipp": "Über 4,5 Tore",
          "wahrscheinlichkeit": 74
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 3,
      "ergebnis": null,
      "id": 9,
      "name": "Punkte-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Spiele aus mehreren Sportarten, Gesamtquote ca. 2.92. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt mit ca. 29 % deutlich unter den Einzelwerten – deshalb Einsatz nach Risiko gewichtet, keine Garantie. Erwartungswert ca. -16 %; Quoten bis auf die verbriefte Betano-Quote bei Bayern (1,35) sind als Markt-Schätzung aus dem Quotenvergleich mehrerer Anbieter gekennzeichnet. Quellen je Spiel: Spielpläne/Statistiken von mindestens zwei Seiten (u. a. FBref, kicker, Sky Sports, NBA-/NHL-/EuroLeague-Pläne, Sportradar) plus Quotenvergleich. Hinweis: Der Erwartungswert liegt deutlich unter null, der Einsatz wurde deshalb auf das Minimum der Verteilung gedrückt. Korrektur der Nachprüfung: Cambridge-Wahrscheinlichkeit auf 70 % (Modelle 68–71 %) und Detroit-Wahrscheinlichkeit auf 54 % gesenkt (Markt nur ca. 51 %, Detroits bester Spieler Cunningham fällt aus – ehrlich ein Münzwurf). Kombi-Chance jetzt ca. 23 %, Erwartungswert ca. -34 %; Einsatz auf 3 € gesenkt. Nachprüfung 14:17 Uhr mit freien Wett-Apps und Quotenvergleichen (u. a. Forebet, PredictZ, SoccerVista, Sports Mole, FanDuel/numberFire, Pinnacle-Anker): Heute wurde KEIN belegter Buchmacher-Fehler gefunden – kein „fehler“-Feld gesetzt. Zwei rechnerische Kandidaten (New Orleans 1,45 und Roter Stern Belgrad 1,40, jeweils über dem fairen Preis) bietet kein Anbieter tatsächlich an; ihre Quoten wurden auf die besten gefundenen Marktpreise gesenkt statt ein Fehler-Abzeichen zu vergeben.",
      "beine": [
        {
          "anstoss": "2026-12-18T20:45:00",
          "liga": "League One",
          "quote": 1.24,
          "spiel": "Cambridge United – Stevenage FC",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 70
        },
        {
          "anstoss": "2026-12-18T20:00:00",
          "liga": "Eerste Divisie",
          "quote": 1.15,
          "spiel": "De Graafschap – Heracles Almelo",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 83
        },
        {
          "anstoss": "2026-12-19T01:30:00",
          "liga": "NBA",
          "quote": 1.55,
          "spiel": "Detroit Pistons – Cleveland Cavaliers",
          "sportart": "Basketball",
          "status": "offen",
          "tipp": "Sieg Detroit Pistons",
          "wahrscheinlichkeit": 54
        },
        {
          "anstoss": "2026-12-19T01:00:00",
          "liga": "NHL",
          "quote": 1.32,
          "spiel": "Pittsburgh Penguins – Seattle Kraken",
          "sportart": "Eishockey",
          "status": "offen",
          "tipp": "Über 4,5 Tore",
          "wahrscheinlichkeit": 72
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 3,
      "ergebnis": null,
      "id": 10,
      "name": "Nacht-Kombi",
      "status": "offen"
    }
  ],
  "meta": {
    "app": "Chanti's Wettlounge",
    "auszahlGrenze": 70,
    "hinweis": "Beispieldaten. Virtuelles Guthaben, keine echten Wetten, keine Wettberatung, keine Gewinn-Garantie.",
    "stand": "2026-12-18",
    "startguthaben": 50
  },
  "tipps": []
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
    // Kombis werden netto abgerechnet: Auszahlung nach 5,3 % Gebühr minus Einsatz.
    if (t.istKombi) return auszahlungNachGebuehr(t.einsatz, t.quote) - t.einsatz;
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
  return { id: "E" + s.id, datum: s.datum, anstoss: s.datum + "T20:00:00", einsatz: s.einsatz, quote: s.quote, status: s.status, istEigener: true, eigener: s };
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
  // Offene Einsätze werden virtuell vom Guthaben abgezogen (gebunden),
  // damit die Summe der Empfehlungen nie das Guthaben übersteigt.
  const offeneEinsaetze =
    DATEN.tipps.filter(t => t.status === "offen").reduce((s, t) => s + t.einsatz, 0) +
    (DATEN.kombis || []).filter(k => k.status === "offen" && istGesetzt(k)).reduce((s, k) => s + einsatzVon(k), 0) +
    EIGENE_SCHEINE.filter(s => s.status === "offen").reduce((s, x) => s + x.einsatz, 0);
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

// Punkt 1: Preisqualität – durchschnittliche CLV aller abgerechneten Spiele
// gesetzter Scheine und der Anteil mit positiver CLV.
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
  box.innerHTML = `
    <div class="kennzahlen">
      <div class="kennzahl"><span class="wert ${schnitt >= 0 ? "positiv" : "negativ"}">${prozentText(schnitt)}</span><span class="name">Ø CLV (Schlussquoten-Vergleich)</span></div>
      <div class="kennzahl"><span class="wert">${positiv} von ${werte.length}</span><span class="name">Spiele besser als der Schlusskurs</span></div>
      <div class="kennzahl"><span class="wert">${Math.round(positiv / werte.length * 100)} %</span><span class="name">Anteil Spiele mit positiver CLV</span></div>
    </div>
    <p class="fussnote">So liest du das: Die Schlussquote ist der Marktpreis kurz vor Anpfiff – sie enthält bereits alle Informationen (Aufstellungen, Nachrichten, Wetter). Wer regelmäßig eine bessere Quote bekommt als diese Schlussquote (positive CLV), schlägt den Markt an seiner stärksten Stelle. Das gilt als ehrlichstes Qualitätszeichen überhaupt – ehrlicher als die Trefferquote, weil es nicht vom Zufall einzelner Ergebnisse abhängt.</p>`;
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
  return `<h4 class="auswertung-titel">${titel}</h4><div class="szenarien">` + zeilen.map(z => `
    <div class="szenario-zeile ${z.bilanz < 0 ? "sz-minus" : z.bilanz > 0 ? "sz-plus" : "sz-mix"}">
      <span class="sz-name">${z.name}<span class="sz-detail">${z.n} ${z.n === 1 ? "Spiel" : "Spiele"} · Trefferquote ${Math.round(z.treffer / z.n * 100)} %</span></span>
      <span class="sz-wert ${z.bilanz >= 0 ? "positiv" : "negativ"}">${vorzeichenEuro(z.bilanz)}</span>
    </div>`).join("") + "</div>";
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
    return `
    <div class="szenario-zeile ${Math.abs(abweichung) <= 10 ? "sz-plus" : "sz-mix"}">
      <span class="sz-name">Vorhersage ${bk.name}<span class="sz-detail">${bk.n} ${bk.n === 1 ? "Spiel" : "Spiele"} · vorhergesagt Ø ${prognose.toFixed(1).replace(".", ",")} % · tatsächlich getroffen ${ist.toFixed(1).replace(".", ",")} %</span></span>
      <span class="sz-wert ${abweichung >= 0 ? "positiv" : "negativ"}">${abweichung >= 0 ? "+" : "−"}${Math.abs(abweichung).toFixed(1).replace(".", ",")} %</span>
    </div>`;
  }).join("");
  box.innerHTML = `
    <div class="kennzahlen">
      <div class="kennzahl"><span class="wert">${k.brier.toFixed(3).replace(".", ",")}</span><span class="name">Brier-Wert (0 = perfekt, kleiner = besser)</span></div>
      <div class="kennzahl"><span class="wert">${k.anzahl}</span><span class="name">Spiele mit Ergebnis ausgewertet</span></div>
    </div>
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
      ${k.beine.some(b => b.warnung) ? '<span class="abzeichen warn-abzeichen">⚠️ Warnung</span>' : ""}
      <button type="button" class="abzeichen abzeichen-knopf ${v.klasse}" data-ev-key="${einsatzSchluessel(k)}" title="Tippen: Rechnung anzeigen">${v.text} ⓘ</button>
    </div>
    <div class="teams">${k.name}</div>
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
