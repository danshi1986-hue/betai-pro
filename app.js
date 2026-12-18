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
        data: { einsaetze: MEINE_EINSAETZE, gesetzt: GESETZT, animGesehen: ANIM_GESEHEN, willkommenGesehen: WILLKOMMEN_GESEHEN, email: SB_USER.email || null, letzterLogin: LETZTER_LOGIN, gesperrt: MEIN_GESPERRT, nutzername: NUTZERNAME },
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
function statistikFuer(einsaetzeMap, gesetztMap) {
  const start = (DATEN.meta && DATEN.meta.startguthaben) || 50;
  const grenze = (DATEN.meta && DATEN.meta.auszahlGrenze) || 70;
  const key = k => k.datum + "#" + k.id;
  const gesetzte = (DATEN.kombis || []).filter(k => gesetztMap[key(k)]);
  const entschieden = gesetzte
    .filter(k => k.status === "gewonnen" || k.status === "verloren")
    .map(k => {
      const einsatz = (einsaetzeMap[key(k)] != null ? einsaetzeMap[key(k)] : k.einsatz);
      const bilanz = k.status === "gewonnen"
        ? auszahlungNachGebuehr(einsatz, kombiGesamtquote(k)) - einsatz
        : -einsatz;
      return { datum: k.datum, anstoss: (k.beine[0] && k.beine[0].anstoss) || "", status: k.status, bilanz };
    })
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
    const st = statistikFuer(d.einsaetze || {}, d.gesetzt || {});
    const email = d.nutzername
      ? d.nutzername + (d.email ? " (" + d.email + ")" : "")
      : (d.email || ("Nutzer " + String(row.user_id).slice(0, 8)));
    const scheine = st.gesetzteScheine.map(k => {
      const key = k.datum + "#" + k.id;
      const einsatz = (d.einsaetze || {})[key] != null ? (d.einsaetze || {})[key] : k.einsatz;
      const statusTxt = k.status === "offen" ? "offen" : k.status === "gewonnen" ? "✓ gewonnen" : "✗ verloren";
      return `<li><span class="bein-spiel">${k.name}</span> <span class="bein-meta">${k.datum} · Einsatz ${euro(einsatz)} · Quote ${quoteFormat(kombiGesamtquote(k))} · ${statusTxt}</span></li>`;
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
      <p class="zaehler">Letzter Login: ${d.letzterLogin ? new Date(d.letzterLogin).toLocaleString("de-DE") : "noch nicht erfasst"} · Zuletzt aktiv: ${new Date(row.updated_at).toLocaleString("de-DE")}${d.gesperrt ? ' · <strong>🚫 GESPERRT</strong>' : ""}</p>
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
  "meta": {
    "app": "Chanti's Wettlounge",
    "auszahlGrenze": 70,
    "hinweis": "Beispieldaten. Virtuelles Guthaben, keine echten Wetten, keine Wettberatung, keine Gewinn-Garantie.",
    "stand": "2026-12-18",
    "startguthaben": 50
  },
  "tipps": [],
  "kombis": [
    {
      "begruendung": "Drei Favoriten-Beine, Gesamtquote ca. 2,55. Korrektur gegenueber der alten Version: Das frueher eingetragene Tennis-Bein Alcaraz - de Minaur findet heute nach Pruefung gar nicht statt (naechstes Duell erst Ende Dezember) und wurde durch Inter ersetzt. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt deutlich unter den Einzelwerten - deshalb nur kleiner Einsatz, keine Garantie. Geschaetzte Kombi-Chance ca. 33 %.",
      "beine": [
        {
          "anstoss": "2026-12-18T20:30:00",
          "liga": "Bundesliga",
          "quote": 1.36,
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
          "anstoss": "2026-12-18T18:00:00",
          "liga": "Süper Lig",
          "quote": 1.44,
          "spiel": "Kasımpaşa – Fenerbahçe",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Fenerbahçe",
          "wahrscheinlichkeit": 60
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 6,
      "ergebnis": null,
      "id": 1,
      "name": "Tages-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Drei Beine, Gesamtquote ca. 2,51. Korrektur: Die Telstar-Quote wurde von 1,70 auf die am Markt bestaetigten ca. 1,45 (Sieg mit Geld zurück bei Remis) gesenkt. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt deutlich unter den Einzelwerten - deshalb nur kleiner Einsatz, keine Garantie. Geschaetzte Kombi-Chance ca. 38 %.",
      "beine": [
        {
          "anstoss": "2026-12-18T20:30:00",
          "liga": "Bundesliga",
          "quote": 1.52,
          "spiel": "FC Bayern München – Werder Bremen",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 2,5 Tore",
          "wahrscheinlichkeit": 68
        },
        {
          "anstoss": "2026-12-18T20:00:00",
          "liga": "Eredivisie",
          "quote": 1.45,
          "spiel": "Telstar – Willem II",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Telstar (bei Remis Geld zurück)",
          "wahrscheinlichkeit": 69
        },
        {
          "anstoss": "2026-12-18T18:30:00",
          "liga": "2. Bundesliga",
          "quote": 1.14,
          "spiel": "Energie Cottbus – Holstein Kiel",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 82
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 8,
      "ergebnis": null,
      "id": 2,
      "name": "Tor-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Drei Beine, Gesamtquote ca. 2,51. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt deutlich unter den Einzelwerten - deshalb nur kleiner Einsatz, keine Garantie. Geschaetzte Kombi-Chance ca. 29 %.",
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
          "anstoss": "2026-12-18T18:30:00",
          "liga": "Serie A",
          "quote": 1.33,
          "spiel": "Frosinone – Lazio Rom",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 2,5 Tore",
          "wahrscheinlichkeit": 71
        },
        {
          "anstoss": "2026-12-18T18:00:00",
          "liga": "Süper Lig",
          "quote": 1.44,
          "spiel": "Kasımpaşa – Fenerbahçe",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Fenerbahçe",
          "wahrscheinlichkeit": 60
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 5,
      "ergebnis": null,
      "id": 3,
      "name": "Favoriten-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier eher defensive Beine, Gesamtquote ca. 2,57. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt deutlich unter den Einzelwerten - deshalb nur kleiner Einsatz, keine Garantie. Geschaetzte Kombi-Chance ca. 31 %.",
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
          "anstoss": "2026-12-18T18:30:00",
          "liga": "Serie A",
          "quote": 1.33,
          "spiel": "Frosinone – Lazio Rom",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 2,5 Tore",
          "wahrscheinlichkeit": 71
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 6,
      "ergebnis": null,
      "id": 4,
      "name": "Absicherungs-Kombi",
      "status": "offen"
    },
    {
      "begruendung": "Vier Beine aus vier Ligen, Gesamtquote ca. 2,82. Ehrlich gerechnet: Kombis vervielfachen die Buchmacher-Marge, die echte Kombi-Chance liegt deutlich unter den Einzelwerten - deshalb nur kleiner Einsatz, keine Garantie. Geschaetzte Kombi-Chance ca. 29 %.",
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
          "liga": "Serie A",
          "quote": 1.3,
          "spiel": "US Lecce – Inter Mailand",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Inter Mailand",
          "wahrscheinlichkeit": 74
        },
        {
          "anstoss": "2026-12-18T20:00:00",
          "liga": "Eredivisie",
          "quote": 1.45,
          "spiel": "Telstar – Willem II",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Sieg Telstar (bei Remis Geld zurück)",
          "wahrscheinlichkeit": 69
        },
        {
          "anstoss": "2026-12-18T18:30:00",
          "liga": "2. Bundesliga",
          "quote": 1.14,
          "spiel": "Energie Cottbus – Holstein Kiel",
          "sportart": "Fußball",
          "status": "offen",
          "tipp": "Über 1,5 Tore",
          "wahrscheinlichkeit": 82
        }
      ],
      "datum": "2026-12-18",
      "einsatz": 5,
      "ergebnis": null,
      "id": 5,
      "name": "Mix-Kombi",
      "status": "offen"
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
    <p class="ev-zeile">Chancen der Beine: ${kette}<br>= Kombi-Chance: <strong>${chanceTxt} %</strong></p>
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
function kombiAlsTipp(k) {
  // Für Bilanz/Verlauf wird eine Kombi wie ein Tipp mit Gesamtquote behandelt.
  return {
    id: "K" + k.id, datum: k.datum, anstoss: k.beine[0].anstoss,
    einsatz: einsatzVon(k), quote: kombiGesamtquote(k), status: k.status, istKombi: true, kombi: k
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
  // Offene Einsätze werden virtuell vom Guthaben abgezogen (gebunden),
  // damit die Summe der Empfehlungen nie das Guthaben übersteigt.
  const offeneEinsaetze =
    DATEN.tipps.filter(t => t.status === "offen").reduce((s, t) => s + t.einsatz, 0) +
    (DATEN.kombis || []).filter(k => k.status === "offen" && istGesetzt(k)).reduce((s, k) => s + einsatzVon(k), 0);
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
  const gq = kombiGesamtquote(k);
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
  const beineHTML = k.beine.map(b => `
    <li>
      <span class="bein-status ${b.status}">${b.status === "gewonnen" ? "✓" : b.status === "verloren" ? "✗" : "•"}</span>
      <span class="bein-spiel">${b.spiel}</span>
      <span class="bein-meta">${b.sportart} · ${b.liga} · ${formatAnstoss(b.anstoss)}<br>Tipp: ${b.tipp} · Quote ${quoteFormat(b.quote)} · ${b.wahrscheinlichkeit} %${b.fehler ? '<br><span class="fehler-hinweis">🔥 BUCHMACHER-FEHLER: Quote über dem fairen Preis!</span>' : ""}${b.ergebnis ? "<br>Ergebnis: " + b.ergebnis : ""}</span>
    </li>`).join("");
  return `
  <article class="karte">
    <div class="karte-kopf">
      <span class="liga">🧾 Kombi · ${k.beine.length} Beine</span>
      ${k.beine.some(b => b.fehler) ? '<span class="abzeichen fehler-abzeichen">🔥 BUCHMACHER-FEHLER</span>' : ""}
      <button type="button" class="abzeichen abzeichen-knopf ${v.klasse}" data-ev-key="${einsatzSchluessel(k)}" title="Tippen: Rechnung anzeigen">${v.text} ⓘ</button>
    </div>
    <div class="teams">${k.name}</div>
    <ul class="beine">${beineHTML}</ul>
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
      ${modus === "scheine"
        ? (k.status === "offen"
            ? `<button type="button" class="zurueck-btn" data-kombi-schluessel="${einsatzSchluessel(k)}">↩ Zurücknehmen (Einsatz wird wieder frei)</button>`
            : `<p class="schein-status ${k.status}">${k.status === "gewonnen" ? "✓ Gewonnen" : "✗ Verloren"}${k.ergebnis ? " · Ergebnis: " + k.ergebnis : ""}</p>`)
        : ""}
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
      const ausz = auszahlungNachGebuehr(e, kombiGesamtquote(k));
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

  // Tab Verlauf
  const vergangene = DATEN.tipps.concat((DATEN.kombis || []).filter(istGesetzt).map(kombiAlsTipp))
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
