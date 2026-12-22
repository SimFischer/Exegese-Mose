/* ==========================================================================
   ABLAUF DER APP (Texte stehen in inhalte.js, die Zeichnung in illustration.js)
   ========================================================================== */
(() => {
  "use strict";

  const STATIONEN = ["Lesen", "Stolpersteine", "Vermutung", "Schichten", "Hintergründe", "Urteilen", "Zwischenquiz"];
  const TITEL = ["Lesen", "Stolpersteine finden", "Eine Vermutung entwickeln", "Schichten freilegen", "Warum steht das da?", "Urteilen", "Zwischenquiz"];
  const SPEICHER = "spurensuche-im-schilf-v4";
  const STEINE = LESESCHRITTE.filter((s) => s.stein);
  const SCHWESTERVERSE = VERSE.filter((v) => v.schicht === "ergaenzung").map((v) => v.nr);
  const MIN_TEXT = 25;
  /* Mit ?lehrkraft am Ende der Adresse sind alle Stationen sofort offen. */
  const LEHRKRAFT = new URLSearchParams(location.search).has("lehrkraft");
  const wenigBewegung = matchMedia("(prefers-reduced-motion: reduce)");

  const $ = (wahl, wo = document) => wo.querySelector(wahl);
  const $$ = (wahl, wo = document) => [...wo.querySelectorAll(wahl)];
  const buehne = $("#buehne");
  const vers = (nr) => VERSE.find((v) => v.nr === Number(nr));

  /* ---------- Fachbegriffe: aus [[Begriff]] wird ein antippbares Wort -------- */
  const begriffe = (text) => text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, wort, form) =>
    BEGRIFFE[wort] ? `<button type="button" class="begriff" data-begriff="${wort}">${form || wort}</button>` : form || wort);
  (function einsetzen(o) {
    for (const k in o) {
      if (typeof o[k] === "string") o[k] = begriffe(o[k]);
      else if (o[k] && typeof o[k] === "object") einsetzen(o[k]);
    }
  })([VERSE, LESESCHRITTE, AUFGABEN, VERMUTUNG, AUSSAGEN, STREITFALL, KARTEN, URTEILEN, QUIZ]);

  /* ---------- Spielstand ------------------------------------------------ */
  const leererStand = () => ({
    station: 1,
    gelesenBis: 0, eindruck: "",                   // Station 2: erledigte Schritte und erster Eindruck
    vermutung: { schritt: 1, verse: [] },          // Station 3: Schritt 1 bis 4, 5 = geschafft
    geschaltet: false, zugeordnet: [],             // Station 4
    gewichte: STREITFALL.indizien.map(() => null), // Streitfall: 2 = klar ergänzt bis -2 = klar von Anfang an
    gelesen: [],                                   // Station 5
    notizen: { vermutung: "", schichten: "", urteil: "", stellung: "" },
    liste: [],                                     // Station 6: abgehakte Punkte
    quiz: null
  });

  const zahlen = (a, erlaubt) => (Array.isArray(a) ? erlaubt.filter((n) => a.includes(n)) : []);
  const reihe = (n) => Array.from({ length: n }, (_, i) => i);

  const quizGueltig = (q) =>
    q && Array.isArray(q.antworten) && Array.isArray(q.reihenfolge) &&
    q.antworten.length <= QUIZ.length && q.reihenfolge.length === QUIZ.length &&
    q.reihenfolge.every((r, i) => Array.isArray(r) && r.length === QUIZ[i].falsch.length + 1) &&
    Number.isInteger(q.nr) && q.nr >= 0 && q.nr <= QUIZ.length &&
    (q.antworten.length === q.nr || q.antworten.length === q.nr + 1);

  let stand = leererStand();

  function laden() {
    try {
      const alt = JSON.parse(localStorage.getItem(SPEICHER)) || {};
      if (alt.gelesenBis >= 0 && alt.gelesenBis <= LESESCHRITTE.length) stand.gelesenBis = Math.floor(alt.gelesenBis);
      if (["glatt", "seltsam"].includes(alt.eindruck)) stand.eindruck = alt.eindruck;
      const v = alt.vermutung || {};
      if (v.schritt >= 1 && v.schritt <= 5) stand.vermutung.schritt = Math.floor(v.schritt);
      stand.vermutung.verse = zahlen(v.verse, VERSE.map((x) => x.nr));
      stand.geschaltet = alt.geschaltet === true;
      stand.zugeordnet = zahlen(alt.zugeordnet, reihe(AUSSAGEN.length));
      if (Array.isArray(alt.gewichte)) stand.gewichte = stand.gewichte.map((_, i) => ([-2, -1, 0, 1, 2].includes(alt.gewichte[i]) ? alt.gewichte[i] : null));
      stand.gelesen = zahlen(alt.gelesen, reihe(KARTEN.length));
      stand.liste = zahlen(alt.liste, reihe(URTEILEN.pruefliste.length));
      for (const k in stand.notizen) if (typeof (alt.notizen || {})[k] === "string") stand.notizen[k] = alt.notizen[k];
      if (quizGueltig(alt.quiz)) stand.quiz = alt.quiz;
      if (alt.station >= 1 && alt.station <= STATIONEN.length) stand.station = Math.floor(alt.station);
    } catch (e) { /* ohne gespeicherten Stand weiter */ }
    while (!frei(stand.station)) stand.station--;
  }
  function speichern() {
    try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* privater Modus */ }
  }

  /* Was in einer Station noch zu tun ist, bevor es weitergeht ("" = fertig) */
  function offen(station) {
    if (station === 2) {
      const n = LESESCHRITTE.length - stand.gelesenBis;
      return n ? `Noch ${n} ${n === 1 ? "Schritt" : "Schritte"}` : "";
    }
    if (station === 3) return stand.vermutung.schritt < 5 ? "Entwickelt zuerst eure Vermutung" : "";
    if (station === 4) {
      if (!stand.geschaltet) return "Blendet zuerst die Schicht aus";
      const n = AUSSAGEN.length - stand.zugeordnet.length;
      if (n) return `Noch ${n} ${n === 1 ? "Aussage" : "Aussagen"} zuzuordnen`;
      const g = stand.gewichte.filter((x) => x === null).length;
      return g ? `Noch ${g} ${g === 1 ? "Indiz" : "Indizien"} zu gewichten` : "";
    }
    if (station === 5) {
      const n = KARTEN.length - stand.gelesen.length;
      return n ? `Noch ${n} ${n === 1 ? "Karte" : "Karten"} zu lesen` : "";
    }
    return "";
  }
  const frei = (station) => LEHRKRAFT || reihe(station - 1).every((i) => !offen(i + 1));

  /* ---------- Bausteine -------------------------------------------------- */
  const kopf = (nr) => `<h1 tabindex="-1">${TITEL[nr - 1]}</h1>
    <section class="aufgabe"><h2>Aufgabe</h2><p>${AUFGABEN[nr]}</p></section>`;
  const quelle = `<p class="quelle">${BIBEL_QUELLE}</p>`;
  const verstext = (v) => `<sup>${v.nr}</sup>${v.text}`;
  const schild = (text) => `<span class="schildchen">${text}</span>`;

  const SCHLOSS = `<svg viewBox="0 0 13 15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3.5 7V4.5a3 3 0 0 1 6 0V7"/><rect x="1.2" y="7" width="10.6" height="7" rx="1.6" fill="currentColor"/></svg>`;
  const HAKEN = `<svg class="zeichen" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="#6F7F62" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L18 5"/></svg>`;
  const KREUZ = `<svg class="zeichen" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="#9E5646" stroke-width="3" stroke-linecap="round"><path d="M5 5l12 12M17 5L5 17"/></svg>`;
  const STEIN = `<svg class="zeichen" viewBox="0 0 60 50" aria-hidden="true"><path d="M8 34C4 22 14 9 30 8S54 18 52 32S38 43 26 42S10 41 8 34Z" fill="#8C6E54" stroke="#5E5650" stroke-width="3"/></svg>`;

  /* Notizfeld: wird beim Tippen auf diesem Gerät gespeichert */
  const notizfeld = (name, feld, zeilen, titel) =>
    `<textarea data-notiz="${name}" rows="${zeilen}" placeholder="${feld}" aria-label="${titel}"></textarea>`;
  function notizenFuellen(danach) {
    $$("[data-notiz]", buehne).forEach((t) => {
      t.value = stand.notizen[t.dataset.notiz];
      t.oninput = () => { stand.notizen[t.dataset.notiz] = t.value; speichern(); if (danach) danach(); };
    });
  }

  const steinliste = () => STEINE.map((s) => `<li><b>V. ${s.verse[0]}</b> ${s.stein}</li>`).join("");

  /* Karte umdrehen, die unsichtbare Seite ist für Vorleseprogramme verborgen */
  function wenden(karte, auf, sofort = false) {
    karte.classList.toggle("sofort", sofort);
    karte.classList.toggle("offen", auf);
    $(".vorn", karte).inert = auf;
    $(".hinten", karte).inert = !auf;
    if (sofort) { void karte.offsetWidth; karte.classList.remove("sofort"); }
  }
  const hinscrollen = (el) => el.scrollIntoView({ behavior: wenigBewegung.matches ? "auto" : "smooth", block: "nearest" });

  /* ---------- Rahmen: Leiste und Fuß -------------------------------------- */
  function rahmen() {
    $("#stationen").innerHTML = STATIONEN.map((name, i) => {
      const nr = i + 1, auf = frei(nr);
      return `<li><button type="button" data-station="${nr}" ${auf ? "" : "disabled"} ${nr === stand.station ? 'aria-current="step"' : ""}>
        <span class="punkt">${auf ? nr : SCHLOSS}</span><span class="name">${name}</span>${auf ? "" : '<span class="nur-vorlesen">noch gesperrt</span>'}</button></li>`;
    }).join("");
    $("#zurueck").classList.toggle("unsichtbar", stand.station === 1);
    $("#weiter").classList.toggle("unsichtbar", stand.station === STATIONEN.length);
    $("#weiter").disabled = !frei(stand.station + 1);
    $("#fussnotiz").textContent = offen(stand.station) || `Station ${stand.station} von ${STATIONEN.length}`;
  }

  function zeige(station, fokus = true) {
    if (station < 1 || station > STATIONEN.length || !frei(station)) return;
    stand.station = station;
    speichern();
    buehne.className = `s${station}`;
    [station1, station2, station3, station4, station5, station6, station7][station - 1]();
    rahmen();
    scrollTo(0, 0);
    if (fokus) $("h1", buehne).focus({ preventScroll: true });
  }

  function leuchten(ids) {
    const bild = $("#illustration");
    $$(".leuchtet", bild).forEach((g) => g.classList.remove("leuchtet"));
    bild.classList.toggle("fokus", ids.length > 0);
    ids.forEach((id) => $("#" + id, bild).classList.add("leuchtet"));
  }

  /* ---------- Station 1: Lesen --------------------------------------------- */
  function station1() {
    buehne.innerHTML = `<div class="spalten">
      <div class="links">${kopf(1)}<div class="karte bibel">
        ${VERSE.map((v) => `<button type="button" class="vers" data-vers="${v.nr}" aria-expanded="false" aria-controls="e${v.nr}">${verstext(v)}</button>
          <div class="klappe" id="e${v.nr}"><div><div class="erklaerung"><h3>Was steht hier?</h3><p>${v.erklaerung}</p></div></div></div>`).join("")}
        ${quelle}
      </div></div>
      <div class="rechts"><div class="szene">${ILLU.svg}</div></div></div>`;
    buehne.onclick = (e) => {
      const knopf = e.target.closest("[data-vers]");
      if (!knopf) return;
      const auf = knopf.getAttribute("aria-expanded") !== "true";
      $$("[data-vers]", buehne).forEach((k) => {
        const an = auf && k === knopf;
        k.setAttribute("aria-expanded", an);
        k.classList.toggle("aktiv", an);
        k.nextElementSibling.classList.toggle("auf", an);
      });
      leuchten(auf ? vers(knopf.dataset.vers).szene : []);
    };
  }

  /* ---------- Station 2: langsam lesen --------------------------------------
     Runde 1 deckt den Text Schritt für Schritt auf, Runde 2 schaut ins
     Hebräische. Erst die richtige Antwort dreht die Karte um. */
  function station2() {
    const S = LESESCHRITTE;
    buehne.innerHTML = `<div class="spalten">
      <div class="links">${kopf(2)}<div class="karte bibel">
        ${VERSE.map((v) => `<button type="button" class="vers mitzeichen" data-vers="${v.nr}"><span>${verstext(v)}</span><i></i></button>`).join("")}
        ${quelle}
      </div></div>
      <div class="rechts">
        <div class="karte zaehler" aria-live="polite"><span id="z1"></span><span id="z2"></span></div>
        <div class="wende" aria-live="polite"><div class="wende-innen" id="fund"><div class="seite vorn"></div><div class="seite hinten"></div></div></div>
      </div></div>`;
    const karte = $("#fund"), vorn = $(".vorn", karte), hinten = $(".hinten", karte);
    const stellen = (s) => (s.verse.length > 1 ? `Vers ${s.verse[0]}-${s.verse[s.verse.length - 1]}` : `Vers ${s.verse[0]}`);
    let nr = -1;   // gezeigter Schritt, -1 = keiner

    const markieren = () => {
      const fertig = S.slice(0, stand.gelesenBis), s = S[nr];
      const bis = !s || s.runde > 1 || stand.gelesenBis > 6 ? VERSE.length : Math.max(...s.verse, ...fertig.flatMap((x) => x.verse));
      $("#z1").innerHTML = `<b>${stand.gelesenBis} von ${S.length}</b> Schritten`;
      $("#z2").innerHTML = `${STEIN}<b>${fertig.filter((x) => x.stein).length} von ${STEINE.length}</b> Stolpersteinen`;
      $$(".vers", buehne).forEach((k) => {
        const n = Number(k.dataset.vers), da = fertig.filter((x) => x.verse.includes(n)), stein = da.some((x) => x.stein);
        k.classList.toggle("gefunden", stein);
        k.classList.toggle("aktiv", !!s && s.verse.includes(n));
        k.classList.toggle("vergleich", !!s && (s.vergleich || []).includes(n));
        k.classList.toggle("spaeter", n > bis);
        k.disabled = !da.length;
        $("i", k).innerHTML = da.length ? (stein ? STEIN : HAKEN) + `<span class="nur-vorlesen">${stein ? "Stolperstein" : "gelesen"}</span>` : "";
      });
    };
    const zurFrage = () => {
      nr = stand.gelesenBis;
      const s = S[nr];
      vorn.className = "seite vorn frageseite";
      vorn.innerHTML = `<h3>${stellen(s)}</h3>${s.info ? `<p class="info">${s.info}</p>` : ""}<p class="gross">${s.frage}</p>
        <div class="wahlspalte">${s.wahl.map((w, i) => `<button type="button" class="antwort" data-wahl="${i}"><span>${w.text}</span></button>`).join("")}</div><div class="hinweis"></div>`;
      wenden(karte, false);
      markieren();
      const ziel = $(`.vers[data-vers="${s.verse[s.verse.length - 1]}"]`);
      requestAnimationFrame(() => hinscrollen(ziel));   // erst nach dem Seitenwechsel, der nach oben springt
    };
    const zwischen = (inhalt) => {
      nr = -1;
      vorn.className = "seite vorn";
      vorn.innerHTML = inhalt;
      wenden(karte, false);
      markieren();
    };
    const weiter = () => {
      const n = stand.gelesenBis;
      if (!n && !stand.eindruck) zwischen(`<p class="gross">${LESESTART.frage}</p>
        <div class="urteil"><button type="button" class="knopf gross" data-eindruck="glatt">${LESESTART.glatt}</button><button type="button" class="knopf gross" data-eindruck="seltsam">${LESESTART.seltsam}</button></div><p>${LESESTART.text}</p>`);
      else if (n === S.length) zwischen(`<p class="fundtitel">${LESEENDE.titel}</p><p>${LESEENDE[stand.eindruck || "glatt"]}</p>
        <ul class="steinliste">${steinliste()}</ul><p>${LESEENDE.text}</p>`);
      else if (S[n].runde > 1 && S[n - 1].runde === 1) zwischen(`<p class="fundtitel">${HEBRAEISCH.titel}</p><p>${HEBRAEISCH.text}</p>
        <button type="button" class="knopf voll" id="runde2">${HEBRAEISCH.knopf}</button>`);
      else zurFrage();
    };
    const aufdecken = (i) => {
      nr = i;
      const s = S[i];
      hinten.innerHTML = `<h3>${stellen(s)}</h3>
        <p class="ausgang ${s.stein ? "stein" : ""}">${s.stein ? STEIN + "Stolperstein" : HAKEN + "Läuft glatt weiter"}</p>
        ${s.stein ? `<p class="fundtitel">${s.stein}</p>` : ""}<p class="fundtext">${s.text}</p>${s.schritt ? schild(s.schritt) : ""}
        <button type="button" class="knopf voll" id="weiterlesen">${stand.gelesenBis === S.length ? "Zur Übersicht" : "Weiterlesen"}</button>`;
      markieren();
    };

    wenden(karte, false, true);
    weiter();

    buehne.onclick = (e) => {
      const wahl = e.target.closest("[data-wahl]"), eindruck = e.target.closest("[data-eindruck]"), zurueck = e.target.closest("[data-vers]");
      if (eindruck) {
        stand.eindruck = eindruck.dataset.eindruck;
        speichern();
        zurFrage();
      } else if (wahl) {
        const w = S[nr].wahl[wahl.dataset.wahl];
        if (w.richtig) {
          stand.gelesenBis++;
          speichern();
          aufdecken(nr);
          wenden(karte, true);
          rahmen();
        } else {
          $$("[data-wahl]", vorn).forEach((k) => k.classList.toggle("falsch", k === wahl));
          $(".hinweis", vorn).innerHTML = `<p class="denkanstoss erscheint"><b>Schaut noch einmal hin.</b> ${w.tipp}</p>`;
        }
      } else if (e.target.closest("#runde2")) zurFrage();
      else if (e.target.closest("#weiterlesen")) weiter();
      else if (zurueck) {
        const n = Number(zurueck.dataset.vers);
        aufdecken(S.slice(0, stand.gelesenBis).map((s) => s.verse.includes(n)).lastIndexOf(true));
        wenden(karte, true);
      }
    };
  }

  /* ---------- Station 3: eigene Vermutung -------------------------------------
     1 Figur finden, 2 Verse finden, 3 eigene Worte, 4 Erklärung wählen, 5 fertig */
  function station3() {
    const v = stand.vermutung;
    const zeigeSchritt = (fokus) => {
      const s = v.schritt;
      $("#schritte").innerHTML = `
        <section class="karte schritt"><h2>1. Die Figur</h2><p>${VERMUTUNG.figurFrage}</p>
          <div class="wahlreihe">${VERMUTUNG.figuren.map((f) => `<button type="button" class="knopf ${s > 1 && f.richtig ? "stimmt" : ""}" data-figur="${f.id}" ${s > 1 ? "disabled" : ""}>${f.name}</button>`).join("")}</div>
          <div class="antwortfeld" id="a1" aria-live="polite">${s > 1 ? meldung(true, VERMUTUNG.figuren.find((f) => f.richtig).antwort) : ""}</div></section>
        ${s < 2 ? "" : `<section class="karte schritt"><h2>2. Ihre Verse</h2><p>${VERMUTUNG.versFrage}</p>
          <div class="versliste">${VERSE.map((x) => {
            const an = s > 2 ? SCHWESTERVERSE.includes(x.nr) : v.verse.includes(x.nr);
            return `<button type="button" class="vers ${an ? "aktiv" : ""}" data-wahlvers="${x.nr}" aria-pressed="${an}" ${s > 2 ? "disabled" : ""}>${verstext(x)}</button>`;
          }).join("")}</div>
          ${s > 2 ? "" : `<button type="button" class="knopf voll" id="versepruefen">Auswahl prüfen</button>`}
          <div class="antwortfeld" id="a2" aria-live="polite">${s > 2 ? meldung(true, VERMUTUNG.versRichtig) : ""}</div></section>`}
        ${s < 3 ? "" : `<section class="karte schritt"><h2>3. Eure Vermutung</h2><p>${VERMUTUNG.textFrage}</p>
          ${notizfeld("vermutung", VERMUTUNG.textFeld, 3, "Eure Vermutung")}
          ${s > 3 ? "" : `<div class="reihe"><button type="button" class="knopf voll" id="textfertig">Vermutung festhalten</button></div>`}</section>`}
        ${s < 4 ? "" : `<section class="karte schritt"><h2>4. Vergleichen</h2><p>${VERMUTUNG.wahlFrage}</p>
          <div class="wahlspalte">${VERMUTUNG.wahl.map((w, i) => `<button type="button" class="antwort ${s > 4 && w.richtig ? "richtig" : ""}" data-wahl="${i}" ${s > 4 ? "disabled" : ""}><span>${w.text}</span></button>`).join("")}</div>
          <div class="antwortfeld" id="a4" aria-live="polite">${s > 4 ? meldung(true, VERMUTUNG.wahl.find((w) => w.richtig).antwort) : ""}</div></section>`}
        ${s < 5 ? "" : `<section class="karte merksatz erscheint"><h2>Freigeschaltet</h2><p>${VERMUTUNG.geschafft}</p></section>`}`;
      notizenFuellen(textPruefen);
      textPruefen();
      leuchten(s > 1 ? ["schwester"] : []);
      if (fokus) hinscrollen($("#schritte").lastElementChild);
    };
    const meldung = (gut, text) => `<p class="${gut ? "gut" : "schade"} erscheint">${text}</p>`;
    const textPruefen = () => { const k = $("#textfertig"); if (k) k.disabled = stand.notizen.vermutung.trim().length < MIN_TEXT; };
    const weiter = () => { v.schritt++; speichern(); zeigeSchritt(true); rahmen(); };

    buehne.innerHTML = `<div class="spalten">
      <div class="links">${kopf(3)}<div id="schritte"></div></div>
      <div class="rechts"><div class="szene antippbar">${ILLU.svg}</div>
        <section class="karte spuren"><h2>Eure Stolpersteine</h2><ul>${steinliste()}</ul></section></div></div>`;
    zeigeSchritt(false);

    buehne.onclick = (e) => {
      const ziel = e.target;
      const bildfigur = ziel.closest("#mutter, #schwester, #tochter-pharao, #dienerinnen");
      const figur = ziel.closest("[data-figur]") ? ziel.closest("[data-figur]").dataset.figur : bildfigur && bildfigur.id;
      const wahlvers = ziel.closest("[data-wahlvers]"), wahl = ziel.closest("[data-wahl]");
      if (figur && v.schritt === 1) {
        const f = VERMUTUNG.figuren.find((x) => x.id === figur);
        leuchten([figur]);
        if (f.richtig) weiter();
        else $("#a1").innerHTML = meldung(false, f.antwort);
      } else if (wahlvers && v.schritt === 2) {
        const nr = Number(wahlvers.dataset.wahlvers), an = !v.verse.includes(nr);
        v.verse = an ? [...v.verse, nr] : v.verse.filter((n) => n !== nr);
        wahlvers.classList.toggle("aktiv", an);
        wahlvers.setAttribute("aria-pressed", an);
        speichern();
      } else if (ziel.closest("#versepruefen")) {
        const zuviel = v.verse.filter((n) => !SCHWESTERVERSE.includes(n)).sort((a, b) => a - b)[0];
        const fehlt = SCHWESTERVERSE.filter((n) => !v.verse.includes(n));
        if (!zuviel && !fehlt.length) return weiter();
        const text = zuviel === 10 ? VERMUTUNG.versZehn
          : zuviel ? VERMUTUNG.versZuviel.replace("{n}", zuviel)
          : `Es fehlt noch etwas. ${VERMUTUNG.versFehlt[fehlt[0]]}`;
        $("#a2").innerHTML = meldung(false, text);
        hinscrollen($("#a2"));
      } else if (ziel.closest("#textfertig")) {
        weiter();
      } else if (wahl && v.schritt === 4) {
        const w = VERMUTUNG.wahl[wahl.dataset.wahl];
        if (w.richtig) return weiter();
        $$("[data-wahl]", buehne).forEach((k) => k.classList.toggle("falsch", k === wahl));
        $("#a4").innerHTML = meldung(false, w.antwort);
        hinscrollen($("#a4"));
      }
    };
  }

  /* ---------- Station 4: Schichten ------------------------------------------- */
  const SCHICHTFIGUREN = ["schwester", "amme-szene"];
  let blende = 0;

  /* Ausblenden mit leichtem Verschwimmen. Der Weichzeichner ist ein echter
     SVG-Filter, weil Safari CSS-Filter auf SVG-Gruppen nicht zuverlässig zeigt. */
  function figurenBlenden(weg) {
    const bild = $("#illustration");
    const gruppen = SCHICHTFIGUREN.map((id) => $("#" + id, bild));
    const weich = $("#weich feGaussianBlur", bild);
    const lauf = ++blende;
    gruppen.forEach((g) => { g.classList.add("kommt"); g.classList.toggle("weg", weg); });
    if (wenigBewegung.matches) return;
    gruppen.forEach((g) => g.setAttribute("filter", "url(#weich)"));
    const start = performance.now();
    const schritt = (jetzt) => {
      if (lauf !== blende || !bild.isConnected) return;
      const t = Math.min(1, Math.max(0, (jetzt - start) / 600));
      weich.setAttribute("stdDeviation", ((weg ? t : 1 - t) * 7).toFixed(2));
      if (t < 1) requestAnimationFrame(schritt);
      else gruppen.forEach((g) => g.removeAttribute("filter"));
    };
    requestAnimationFrame(schritt);
  }

  /* Streitfall: Indizien gewichten, die Waage zeigt nur die eigene Gewichtung */
  const STUFEN = [[2, "klar für"], [1, "eher für"], [0, "offen"], [-1, "eher für"], [-2, "klar für"]];
  const streitfall = () => {
    const S = STREITFALL;
    const stufe = (i, [wert, wort]) => {
      const name = wert === 0 ? "offen" : `${wort} „${wert > 0 ? S.links : S.rechts}“`;
      return `<button type="button" class="stufe st${Math.abs(wert)}" data-indiz="${i}" data-wert="${wert}" aria-pressed="${stand.gewichte[i] === wert}" aria-label="${name}"><i></i></button>`;
    };
    return `<h2 class="abschnitt">${S.titel}</h2>
      <ol class="regeln">${S.regeln.map((x) => `<li class="karte">${x}</li>`).join("")}</ol>
      <div class="aussagen">${S.indizien.map((x, i) => `<section class="karte indiz"><p class="satz"><b>Indiz ${i + 1}:</b> ${x.text}</p>
        <div class="skala" role="group" aria-label="Gewichtung von Indiz ${i + 1}"><span>${S.links}</span>${STUFEN.map((s) => stufe(i, s)).join("")}<span>${S.rechts}</span></div>
        <details><summary>Argumentationshilfe</summary><p><b>${S.links}:</b> ${x.ergaenzt}</p><p><b>${S.rechts}:</b> ${x.anfang}</p></details></section>`).join("")}</div>
      <div class="zwei"><section class="karte waage"><h2>Eure Waage</h2>
        <svg viewBox="0 0 320 128" aria-hidden="true" fill="none" stroke="#5E5650" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M160 30V112M124 114H196"/><g class="balken"><path d="M50 30H270"/><circle cx="160" cy="30" r="6" fill="#8C6E54"/></g>
          <g class="schale l"><path d="M50 30L24 74M50 30L76 74"/><path d="M18 74H82C80 90 66 96 50 96S20 90 18 74Z" fill="#EBD3B2"/></g>
          <g class="schale r"><path d="M270 30L244 74M270 30L296 74"/><path d="M238 74H302C300 90 286 96 270 96S240 90 238 74Z" fill="#D5DDE0"/></g></svg>
        <p class="seiten"><span>${S.links}</span><span>${S.rechts}</span></p><p id="waagentext" aria-live="polite"></p></section>
      <section class="karte"><h2>Euer stärkstes Indiz</h2><p>${NOTIZ_SCHICHTEN.frage}</p>${notizfeld("schichten", NOTIZ_SCHICHTEN.feld, 4, "Euer stärkstes Indiz")}</section></div>
      <section class="karte merksatz"><h2>Merke</h2><p>${begriffe(MERKSATZ)}</p></section>`;
  };
  const waagenurteil = () => {
    const summe = stand.gewichte.reduce((x, y) => x + (y || 0), 0);
    if (stand.gewichte.some((x) => x === null)) return "Die Waage bewegt sich mit jedem Indiz, das ihr gewichtet.";
    if (!summe) return "Eure Waage ist ausgeglichen. Auch das ist ein mögliches Ergebnis.";
    return `Eure Waage neigt sich ${Math.abs(summe) > 4 ? "deutlich" : "leicht"} zu „${summe > 0 ? STREITFALL.links : STREITFALL.rechts}“. Das ist eure Gewichtung, kein Beweis.`;
  };
  function waage() {
    const summe = stand.gewichte.reduce((x, y) => x + (y || 0), 0);
    const grad = -summe * 1.25, hub = Math.sin((grad * Math.PI) / 180) * 110;
    $(".balken", buehne).style.transform = `rotate(${grad}deg)`;
    $(".schale.l", buehne).style.transform = `translateY(${-hub}px)`;
    $(".schale.r", buehne).style.transform = `translateY(${hub}px)`;
    $("#waagentext").textContent = waagenurteil();
  }

  function station4() {
    const falsch = {};   // Aussage, die zuletzt in das falsche Feld gelegt wurde
    const zuordnung = () => {
      const fertig = stand.zugeordnet.length === AUSSAGEN.length;
      $("#zuordnung").innerHTML = !stand.geschaltet ? "" : `
        <h2 class="abschnitt">Was funktioniert noch, was geht verloren?</h2>
        <div class="aussagen">${AUSSAGEN.map((a, i) => {
          const da = stand.zugeordnet.includes(i);
          const knopf = (ort, name) => `<button type="button" class="knopf ${da && a.ort === ort ? "stimmt" : ""}" data-aussage="${i}" data-ort="${ort}" ${da ? "disabled" : ""}>${name}</button>`;
          return `<section class="karte aussage"><p class="satz">${a.text}</p>
            <div class="wahlreihe">${knopf("bleibt", "Funktioniert noch")}${knopf("fehlt", "Geht verloren")}</div>
            <div aria-live="polite">${da ? `<p class="gut">${a.grund}</p>` : falsch[i] ? `<p class="schade"><b>Prüft das noch einmal.</b> ${a.tipp}</p>` : ""}</div></section>`;
        }).join("")}</div>
        ${fertig ? streitfall() : ""}`;
      if (fertig) waage();
      notizenFuellen();
    };

    buehne.innerHTML = `<div class="spalten">
      <div class="links">${kopf(4)}
        <div class="karte bibel">
          <p class="legende"><span>Grundschicht</span><span class="e">Mögliche Ergänzungsschicht</span></p>
          ${VERSE.map((v) => {
            const text = `<p class="vers"><mark>${verstext(v)}</mark></p>`;
            return v.schicht === "ergaenzung"
              ? `<div class="schicht e klappe auf"><div>${text}</div></div>`
              : `<div class="schicht">${text}</div>`;
          }).join("")}
          ${quelle}
        </div></div>
      <div class="rechts">
        <div class="szene">${ILLU.svg}</div>
        <button type="button" class="schalter" id="schalter" role="switch" aria-checked="false"><span class="schiene"></span><span>Schicht mit der Schwester ausblenden</span></button>
        <p class="hypothese">${HYPOTHESE}</p>
      </div></div>
      <div id="zuordnung"></div>`;
    $("#illustration").insertAdjacentHTML("afterbegin",
      `<defs><filter id="weich" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0"/></filter></defs>`);
    zuordnung();

    buehne.onclick = (e) => {
      const schalter = e.target.closest("#schalter"), knopf = e.target.closest("[data-aussage]"), stufe = e.target.closest("[data-indiz]");
      if (schalter) {
        const weg = schalter.getAttribute("aria-checked") !== "true";
        schalter.setAttribute("aria-checked", weg);
        $(".bibel", buehne).classList.toggle("zu", weg);
        $$(".schicht.e", buehne).forEach((k) => k.classList.toggle("auf", !weg));
        figurenBlenden(weg);
        if (!stand.geschaltet) { stand.geschaltet = true; speichern(); zuordnung(); rahmen(); }
      } else if (knopf) {
        const i = Number(knopf.dataset.aussage);
        falsch[i] = AUSSAGEN[i].ort !== knopf.dataset.ort;
        if (!falsch[i]) { stand.zugeordnet.push(i); speichern(); rahmen(); }
        zuordnung();
      } else if (stufe) {
        stand.gewichte[stufe.dataset.indiz] = Number(stufe.dataset.wert);
        speichern();
        $$(".stufe", stufe.parentNode).forEach((k) => k.setAttribute("aria-pressed", k === stufe));
        waage();
        rahmen();
      }
    };
  }

  /* ---------- Station 5: Hintergründe ------------------------------------------ */
  function station5() {
    let nr = Math.max(0, KARTEN.findIndex((_, i) => !stand.gelesen.includes(i)));
    const absatz = (t) => `<p>${t}</p>`;
    const liste = () => {
      $("#themen").innerHTML = KARTEN.map((k, i) => `<button type="button" class="thema ${i === nr ? "aktiv" : ""}" data-karte="${i}" ${i === nr ? 'aria-current="true"' : ""}>
        ${ILLU.bilder[k.bild] || ""}<span>${k.kurz}</span><i>${stand.gelesen.includes(i) ? HAKEN + '<span class="nur-vorlesen">gelesen</span>' : ""}</i></button>`).join("");
    };
    const karte = (auf) => {
      const k = KARTEN[nr], naechste = KARTEN.findIndex((_, i) => i !== nr && !stand.gelesen.includes(i));
      $("#hintergrund").innerHTML = `<div class="wende-innen">
        <div class="seite vorn">${ILLU.bilder[k.bild] || ""}<p class="kartenfrage">${k.frage}</p><p class="denkt">${k.denkt}</p>
          <button type="button" class="knopf voll" data-wenden="1">Karte umdrehen</button></div>
        <div class="seite hinten"><p class="fundtitel">${k.frage}</p>${k.absaetze.map(absatz).join("")}
          ${k.tabelle ? `<table>${k.tabelle.map((z, i) => `<tr>${z.map((f, j) => (i === 0 || j === 0 ? `<th>${f}</th>` : `<td>${f}</td>`)).join("")}</tr>`).join("")}</table>` : ""}
          ${(k.nachTabelle || []).map(absatz).join("")}
          <p class="merke"><b>Merke:</b> ${k.merke}</p>
          <div class="reihe"><button type="button" class="knopf" data-wenden="0">Zurückdrehen</button>${naechste >= 0 ? `<button type="button" class="knopf voll" data-karte="${naechste}">Nächste Karte</button>` : ""}</div></div></div>`;
      wenden($("#hintergrund .wende-innen"), auf, true);
    };
    buehne.innerHTML = `${kopf(5)}<div class="kartenplatz"><nav id="themen" aria-label="Karten"></nav><div class="wende" id="hintergrund"></div></div>`;
    liste();
    karte(stand.gelesen.includes(nr));

    buehne.onclick = (e) => {
      const wahl = e.target.closest("[data-karte]"), dreh = e.target.closest("[data-wenden]");
      if (wahl) {
        nr = Number(wahl.dataset.karte);
        liste();
        karte(stand.gelesen.includes(nr));
        scrollTo({ top: 0 });
      } else if (dreh) {
        const auf = dreh.dataset.wenden === "1";
        if (auf && !stand.gelesen.includes(nr)) { stand.gelesen.push(nr); speichern(); liste(); rahmen(); karte(false); }
        wenden($("#hintergrund .wende-innen"), auf);
        scrollTo({ top: 0 });
      }
    };
  }

  /* ---------- Station 6: Urteilen ------------------------------------------------- */
  function station6() {
    const U = URTEILEN, felder = ["urteil", "stellung"];
    const notiz = (titel, name) => stand.notizen[name].trim() ? `<div><h4>${titel}</h4><p class="zitat" data-zitat="${name}"></p></div>` : "";
    const gewichtet = stand.gewichte.every((x) => x !== null);
    const eigene = notiz("Eure Vermutung aus Station 3", "vermutung") + (gewichtet ? `<div><h4>Eure Waage aus Station 4</h4><p>${waagenurteil()}</p></div>` : "") + notiz("Euer stärkstes Indiz", "schichten");
    buehne.innerHTML = `<div class="spalten breitlinks">
      <div class="links">${kopf(6)}
        <section class="karte schreiben"><h2>${U.urteil.titel}</h2><p>${U.urteil.aufgabe}</p>${notizfeld("urteil", U.urteil.feld, 7, "Euer Sachurteil")}<p class="woerter"></p></section>
        <section class="karte schreiben"><h2>${U.stellung.titel}</h2><p>${U.stellung.aufgabe}</p>
          <h4>Drei Meinungen, an denen ihr euch reiben könnt</h4><ul class="meinungen">${U.stellung.meinungen.map((m) => `<li>${m}</li>`).join("")}</ul>
          ${notizfeld("stellung", U.stellung.feld, 6, "Eure Stellungnahme")}<p class="woerter"></p>
          <div class="reihe"><p class="klein">Eure Texte bleiben nur auf diesem iPad gespeichert. Mit „Texte kopieren“ könnt ihr sie in eure Notizen einfügen.</p><button type="button" class="knopf" id="kopieren">Texte kopieren</button></div></section>
        <section class="karte merksatz" id="erkenntnis" aria-live="polite"></section></div>
      <div class="rechts">
        ${eigene ? `<section class="karte notizen"><h2>Eure Vorarbeit</h2>${eigene}</section>` : ""}
        <section class="karte"><h2>Satzanfänge</h2><ul class="hilfen">${U.hilfen.map((h) => `<li>${h}</li>`).join("")}</ul></section>
        <section class="karte"><h2>Checkliste</h2>${U.pruefliste.map((p, i) => `<label class="haken"><input type="checkbox" data-punkt="${i}" ${stand.liste.includes(i) ? "checked" : ""}><span>${p}</span></label>`).join("")}</section>
      </div></div>`;
    $$("[data-zitat]", buehne).forEach((p) => { p.textContent = stand.notizen[p.dataset.zitat]; });
    let gezeigt = null;
    const pruefen = () => {
      felder.forEach((f, i) => {
        const t = stand.notizen[f].trim(), n = t ? t.split(/\s+/).length : 0;
        $$(".woerter", buehne)[i].textContent = `${n} ${n === 1 ? "Wort" : "Wörter"}`;
      });
      $("#kopieren").disabled = !felder.some((f) => stand.notizen[f].trim());
      const da = felder.every((f) => stand.notizen[f].trim().length >= 2 * MIN_TEXT);
      if (da === gezeigt) return;
      gezeigt = da;
      $("#erkenntnis").innerHTML = `<h2>Erkenntnis</h2><p class="${da ? "erscheint" : "klein"}">${da ? U.erkenntnis : U.erkenntnisGesperrt}</p>`;
    };
    notizenFuellen(pruefen);
    pruefen();
    buehne.onclick = async (e) => {
      const punkt = e.target.closest("[data-punkt]");
      if (punkt) {
        const i = Number(punkt.dataset.punkt);
        stand.liste = punkt.checked ? [...stand.liste, i] : stand.liste.filter((x) => x !== i);
        speichern();
      } else if (e.target.closest("#kopieren")) {
        const text = felder.filter((f) => stand.notizen[f].trim()).map((f) => `${U[f].titel}\n${stand.notizen[f].trim()}`).join("\n\n");
        let ok = true;
        try { await navigator.clipboard.writeText(text); }
        catch (f) {
          const hilfe = document.createElement("textarea");
          hilfe.value = text;
          document.body.append(hilfe);
          hilfe.select();
          ok = document.execCommand("copy");
          hilfe.remove();
        }
        const k = $("#kopieren");
        if (k) k.textContent = ok ? "Kopiert" : "Bitte von Hand kopieren";
      }
    };
  }

  /* ---------- Station 7: Quiz ---------------------------------------------------- */
  /* Antwort 0 ist immer die richtige, gezeigt wird in gemischter Reihenfolge. */
  function mischen(n) {
    const a = reihe(n);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const neuesQuiz = () => ({ nr: 0, antworten: [], reihenfolge: QUIZ.map((f) => mischen(f.falsch.length + 1)) });
  const punkte = () => stand.quiz.antworten.filter((a) => a === 0).length;

  function station7() {
    buehne.innerHTML = `<div class="quiz">${kopf(7)}<div id="quiz"></div></div>`;
    quizZeigen();
    buehne.onclick = (e) => {
      const antwort = e.target.closest("[data-antwort]");
      const q = stand.quiz;
      let fokus = "#quiz-fokus";
      if (antwort && !antwort.disabled) { q.antworten.push(Number(antwort.dataset.antwort)); fokus = "#naechste"; }
      else if (e.target.closest("#naechste")) q.nr++;
      else if (e.target.closest("#los, #nochmal")) stand.quiz = neuesQuiz();
      else return;
      speichern();
      quizZeigen();
      if (fokus === "#quiz-fokus") scrollTo(0, 0);
      $(fokus).focus({ preventScroll: true });
    };
  }

  /* Fächer aus drei Fragekarten für das Startbild */
  const FAECHER = `<svg class="faecher" viewBox="0 0 260 220" aria-hidden="true" stroke="#5E5650" stroke-width="2.5" stroke-linejoin="round">
    <g transform="rotate(-16 130 230)"><rect x="75" y="34" width="110" height="156" rx="12" fill="#CFBEAC"/></g>
    <g transform="rotate(14 130 230)"><rect x="75" y="34" width="110" height="156" rx="12" fill="#DDD1C3"/></g>
    <rect x="75" y="26" width="110" height="156" rx="12" fill="#FBF8F4"/><rect x="84" y="35" width="92" height="138" rx="7" fill="none" stroke="#9C8F84" stroke-width="1.5"/>
    <path d="M108 86C108 62 152 62 152 88C152 106 130 106 130 124" fill="none" stroke="#8C6E54" stroke-width="10" stroke-linecap="round"/><circle cx="130" cy="146" r="6.5" fill="#8C6E54" stroke="none"/></svg>`;

  function quizZeigen() {
    const q = stand.quiz, feld = $("#quiz");
    $(".aufgabe", buehne).hidden = !!q;
    if (!q) {
      feld.innerHTML = `<section class="quizstart">${FAECHER}<div>
          <h2>${QUIZ_START.titel}</h2><p class="startfrage">${QUIZ_START.frage}</p><p>${QUIZ_START.text}</p>
          <button type="button" class="startknopf" id="los">${QUIZ_START.knopf}</button></div></section>
        <ol class="weg">${QUIZ_START.weg.map((w, i) => `<li class="${i === 1 ? "jetzt" : ""}"><h3>${w.titel}</h3><p>${w.text}</p></li>`).join("")}</ol>`;
      return;
    }
    if (q.nr >= QUIZ.length) {
      const p = punkte(), umfang = 2 * Math.PI * 52;
      feld.innerHTML = `<div class="zwei"><section class="karte ergebnis"><h2 id="quiz-fokus" tabindex="-1">Euer Ergebnis</h2>
          <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="10"><circle cx="60" cy="60" r="52" stroke="#DDD1C3"/>
            ${p ? `<circle class="bogen" cx="60" cy="60" r="52" stroke="#6F7F62" stroke-linecap="round" stroke-dasharray="${(umfang * p) / QUIZ.length} ${umfang}" transform="rotate(-90 60 60)"/>` : ""}</svg>
            <p><b>${p}</b> von ${QUIZ.length}</p></div>
          <p>${EINORDNUNG.find((x) => p >= x.ab).text}</p>
          <div class="mitte"><button type="button" class="knopf" id="nochmal">Quiz wiederholen</button></div></section>
        <section class="karte"><h2>Rückblick</h2><ul class="rueckblick">${QUIZ.map((f, i) => `<li>${q.antworten[i] === 0 ? HAKEN : KREUZ}<span>${f.thema}: <b>${f.richtig}</b></span></li>`).join("")}</ul></section></div>`;
      return;
    }
    const f = QUIZ[q.nr], texte = [f.richtig, ...f.falsch];
    const gewaehlt = q.antworten[q.nr], fertig = gewaehlt !== undefined;
    feld.innerHTML = `<div class="quizkopf"><ol class="punktreihe" aria-label="Fortschritt">${QUIZ.map((_, i) => {
        const x = q.antworten[i], art = x === undefined ? "" : x === 0 ? "gut" : "schade";
        return `<li class="${art} ${i === q.nr ? "dran" : ""}"><span class="nur-vorlesen">Frage ${i + 1}${art ? (x === 0 ? " richtig" : " falsch") : ""}</span></li>`;
      }).join("")}</ol><span>${punkte()} ${punkte() === 1 ? "Punkt" : "Punkte"}</span></div>
      <section class="tafel"><p class="nummer">Frage ${q.nr + 1} von ${QUIZ.length}</p>${schild(f.thema)}
        <p class="frage" id="quiz-fokus" tabindex="-1">${f.frage}</p></section>
      <div class="antworten">${q.reihenfolge[q.nr].map((i, platz) => {
        const art = !fertig ? "" : i === 0 ? "richtig" : i === gewaehlt ? "falsch" : "blass";
        return `<button type="button" class="antwort ${art}" data-antwort="${i}" ${fertig ? "disabled" : ""}><span class="buchstabe">${"ABCD"[platz]}</span><span class="wort">${texte[i]}</span>${art === "richtig" ? HAKEN : art === "falsch" ? KREUZ : ""}</button>`;
      }).join("")}</div>
      <div class="rueckmeldung" aria-live="polite">${fertig ? `
        <p class="${gewaehlt === 0 ? "gut" : "schade"} erscheint"><b>${gewaehlt === 0 ? "Richtig." : "Nicht ganz."}</b> ${f.erklaerung}</p>
        <button type="button" class="knopf voll gross" id="naechste">${q.nr + 1 < QUIZ.length ? "Nächste Frage" : "Zum Ergebnis"}</button>` : ""}</div>`;
  }

  /* ---------- Bedienung des Rahmens ------------------------------------------------ */
  $("#stationen").onclick = (e) => {
    const k = e.target.closest("[data-station]");
    if (k) zeige(Number(k.dataset.station));
  };
  $("#weiter").onclick = () => zeige(stand.station + 1);
  $("#zurueck").onclick = () => zeige(stand.station - 1);

  const lexikon = $("#lexikon");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-begriff]");
    if (b) {
      $("#lexikon-wort").textContent = b.dataset.begriff;
      $("#lexikon-text").textContent = BEGRIFFE[b.dataset.begriff];
      lexikon.hidden = false;
    } else if (!e.target.closest("#lexikon") || e.target.closest("#lexikon-zu")) lexikon.hidden = true;
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lexikon.hidden = true; });

  const dialog = $("#dialog");
  const neuStarten = () => {
    stand = leererStand();
    try { localStorage.removeItem(SPEICHER); } catch (e) { /* nichts gespeichert */ }
    zeige(1);
  };
  $("#neustart").onclick = () => {
    if (dialog.showModal) dialog.showModal();
    else if (confirm("Neu starten? Alle Funde, Notizen und Quizpunkte werden gelöscht.")) neuStarten();
  };
  $("#dialog-nein").onclick = () => dialog.close();
  $("#dialog-ja").onclick = () => { dialog.close(); neuStarten(); };

  laden();
  zeige(stand.station, false);
})();
