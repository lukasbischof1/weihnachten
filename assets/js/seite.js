/* Weihnachtsseite LBHB - Logik
   Datenschutz: Es wird erst dann eine Verbindung zu YouTube aufgebaut, wenn
   jemand aktiv auf ein Video klickt (Zwei-Klick-Lösung).
   Eingebettet wird über youtube-nocookie.com (erweiterter Datenschutzmodus).
   Alle Bilder kommen von diesem Server, nicht von YouTube. */

(function () {
  "use strict";

  var cfg = window.WEIHNACHTEN || { team: [] };
  var SVG = "http://www.w3.org/2000/svg";
  var PLAY_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // reproduzierbarer Zufall, damit Sterne immer gleich liegen
  var saat = 20261224;
  function zufall() { saat = (saat * 16807) % 2147483647; return saat / 2147483647; }

  /* ---------- Sterne in Banner und Ausblick ---------- */
  function sterne(id, anzahl, b, h) {
    var g = document.getElementById(id);
    if (!g) return;
    var s = "";
    for (var i = 0; i < anzahl; i++) {
      var x = (zufall() * b).toFixed(1), y = (zufall() * h).toFixed(1);
      var r = (0.6 + zufall() * 1.4).toFixed(2), o = (0.25 + zufall() * 0.6).toFixed(2);
      var dauer = (2.5 + zufall() * 4).toFixed(1), verz = (zufall() * 4).toFixed(1);
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" opacity="' + o + '"' +
        (i % 4 === 0 ? ' class="funkeln" style="animation-duration:' + dauer + "s;animation-delay:" + verz + 's"' : "") + "/>";
    }
    g.innerHTML = s;
  }
  sterne("himmel-sterne", 140, 1440, 420);
  sterne("ausblick-sterne", 70, 1440, 300);

  /* ---------- Girlande mit Christbaumkugeln ---------- */
  (function () {
    var g = document.getElementById("kugeln");
    if (!g) return;
    var farben = ["#F89B13", "#ffffff", "#c8322e", "#1a5a78", "#F89B13", "#ffffff", "#c8322e", "#ffd58a"];
    // Punkte direkt auf der gezeichneten Girlanden-Kurve suchen
    var pfad = document.getElementById("girlande-pfad");
    var gesamt = pfad.getTotalLength();
    function y(x) {
      var lo = 0, hi = gesamt;
      for (var k = 0; k < 30; k++) { var m = (lo + hi) / 2; if (pfad.getPointAtLength(m).x < x) lo = m; else hi = m; }
      return pfad.getPointAtLength(lo).y;
    }
    var s = "";
    for (var i = 0; i < 12; i++) {
      var x = 70 + i * 120;
      var y0 = y(x) + 2;
      var laenge = 22 + (i % 3) * 16;
      var r = 11 + (i % 4) * 2.5;
      var f = farben[i % farben.length];
      s += '<g class="kugel" style="transform-origin:' + x + "px " + y0 + "px;animation-delay:" + (-i * 0.7) + 's">' +
        '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + (y0 + laenge) + '" stroke="#c9a24a" stroke-width="1.2"/>' +
        (i % 3 === 2
          ? '<use href="#stern4" width="20" height="20" x="-10" y="-10" transform="translate(' + x + " " + (y0 + laenge + r) + ") scale(" + (r / 9).toFixed(2) + ')" color="' + (f === "#ffffff" ? "#ffd58a" : f) + '"/>'
          : '<rect x="' + (x - 4) + '" y="' + (y0 + laenge - 3) + '" width="8" height="6" rx="1.5" fill="#c9a24a"/>' +
            '<circle cx="' + x + '" cy="' + (y0 + laenge + r) + '" r="' + r + '" fill="' + f + '"' + (f === "#ffffff" ? ' stroke="#d6e3ea"' : "") + "/>" +
            '<circle cx="' + (x - r * 0.35) + '" cy="' + (y0 + laenge + r * 0.6) + '" r="' + (r * 0.28) + '" fill="#fff" opacity=".55"/>') +
        "</g>";
    }
    g.innerHTML = s;
  })();

  function initialen(name) {
    var teile = String(name).replace(/^(Dr\.|Prof\.)\s*/g, "").trim().split(/\s+/);
    return (teile[0][0] + (teile.length > 1 ? teile[teile.length - 1][0] : "")).toUpperCase();
  }

  function fotoHtml(person, klasse) {
    return (
      '<span class="' + klasse + '" data-initialen="' + esc(initialen(person.name)) + '">' +
      '<img src="' + esc(person.foto) + '" alt="" loading="lazy" decoding="async">' +
      "</span>"
    );
  }

  // Fehlt ein Foto, werden stattdessen die Initialen angezeigt
  function fotoFallback(root) {
    root.querySelectorAll("[data-initialen] img").forEach(function (img) {
      function weg() { img.parentNode.classList.add("ohne-foto"); img.remove(); }
      if (img.complete && img.naturalWidth === 0) weg();
      else img.addEventListener("error", weg);
    });
  }

  /* ---------- Einwilligung für YouTube ----------
     Die Entscheidung (ja/nein) wird im Browser (localStorage) gespeichert, damit der
     Hinweis nicht bei jedem Besuch erscheint. Das ist für die Einwilligungsverwaltung
     technisch erforderlich (§ 25 Abs. 2 TDDDG). Es werden keine Cookies gesetzt. */
  var DS_URL = "https://www.lukasbischof.eu/datenschutz";
  var SPEICHER = "lbhb-weihnachten-youtube";
  function gespeichert() { try { return localStorage.getItem(SPEICHER); } catch (e) { return null; } }
  function speichern(w) { try { localStorage.setItem(SPEICHER, w); } catch (e) {} }
  var zugestimmt = gespeichert() === "ja";
  var DS_LINK = '<a href="' + DS_URL + '" target="_blank" rel="noopener">Datenschutzerklärung</a>';
  var INFO =
    'Unsere Videogrüße liegen bei <strong>YouTube</strong> (Google Ireland Ltd.). Wenn ein Video geladen wird, ' +
    'werden Ihre IP-Adresse und Geräteinformationen an Google übertragen (auch eine Übermittlung in die USA ist möglich), ' +
    'und YouTube speichert Informationen in Ihrem Browser.';

  function einwilligen(ja) {
    zugestimmt = ja;
    speichern(ja ? "ja" : "nein");
    banner.hidden = true;
  }

  // Abfrage auf einem Vorschaubild bzw. im Video-Fenster
  function einwilligungPanel(onOk) {
    var panel = document.createElement("div");
    panel.className = "einwilligung";
    panel.innerHTML =
      '<div class="einwilligung-inhalt">' +
      '<p class="einwilligung-titel">Video von YouTube laden?</p>' +
      "<p>" + INFO + " Mit Klick auf „Video abspielen“ willigen Sie ein. " + DS_LINK + "</p>" +
      '<button type="button" class="btn einwilligung-ok">' + PLAY_SVG + "Video abspielen</button>" +
      "</div>";
    panel.querySelector(".einwilligung-ok").addEventListener("click", function () {
      einwilligen(true);
      onOk();
    });
    return panel;
  }

  // Banner beim Laden der Seite
  var banner = document.createElement("section");
  banner.className = "yt-banner";
  banner.setAttribute("aria-label", "Einwilligung für YouTube-Videos");
  banner.innerHTML =
    '<p class="yt-banner-titel">Videos von YouTube erlauben?</p>' +
    "<p>Unsere Videogrüße liegen bei <strong>YouTube</strong>. Beim Abspielen werden Daten wie Ihre IP-Adresse an Google " +
    "übertragen, auch in die USA. Dafür brauchen wir Ihre Einwilligung. Ohne sie können Sie die Seite trotzdem ansehen. " + DS_LINK + "</p>" +
    '<div class="yt-banner-knoepfe">' +
    '<button type="button" class="btn yt-ja">Videos erlauben</button>' +
    '<button type="button" class="btn btn--zweit yt-nein">Ohne Videos fortfahren</button>' +
    "</div>";
  banner.hidden = gespeichert() !== null;
  document.body.appendChild(banner);
  banner.querySelector(".yt-ja").addEventListener("click", function () { einwilligen(true); });
  banner.querySelector(".yt-nein").addEventListener("click", function () { einwilligen(false); });

  // Entscheidung ändern (Link im Fußbereich)
  var einst = document.getElementById("video-einstellungen");
  if (einst) einst.addEventListener("click", function () {
    banner.hidden = false;
    banner.querySelector(".yt-ja").focus();
  });

  function iframe(id, titel) {
    var f = document.createElement("iframe");
    f.src =
      "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
      "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
    f.title = titel;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    return f;
  }

  /* ---------- Begrüßungsvideo ---------- */
  var b = cfg.begruessung;
  var hero = document.getElementById("begruessung");
  if (b && hero) {
    hero.innerHTML =
      '<div class="video-rahmen">' +
      '<button type="button" class="video-platzhalter"' + (b.youtubeId ? "" : " disabled") +
      ' aria-label="Weihnachtsgruß von ' + esc(b.name) + ' abspielen">' +
      '<svg class="platzhalter-deko" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<g color="#ffffff" opacity=".12">' +
      '<use href="#kristall" width="40" height="40" x="-20" y="-20" transform="translate(80 70) scale(2.2)"/>' +
      '<use href="#kristall" width="40" height="40" x="-20" y="-20" transform="translate(570 280) scale(2.8)"/>' +
      '<use href="#kristall" width="40" height="40" x="-20" y="-20" transform="translate(540 60) scale(1.2)"/></g>' +
      '<g color="#00283d"><use href="#tanne" width="110" height="176" x="-30" y="230"/><use href="#tanne" width="70" height="112" x="50" y="290"/>' +
      '<use href="#tanne" width="120" height="192" x="560" y="220"/></g>' +
      '<path d="M0 340 C 160 320 480 330 640 318 V360 H0Z" fill="#f4f8fa" opacity=".9"/></svg>' +
      fotoHtml(b, "platzhalter-foto") +
      '<span class="play-gross">' + PLAY_SVG + "</span>" +
      '<span class="platzhalter-text">' + (b.youtubeId ? "Video abspielen" : "Video folgt in Kürze") + "</span>" +
      "</button></div>";
    fotoFallback(hero);

    var rahmen = hero.querySelector(".video-rahmen");
    var heroLaden = function () {
      rahmen.innerHTML = "";
      rahmen.appendChild(iframe(b.youtubeId, "Weihnachtsgruß von " + b.name));
    };
    hero.querySelector(".video-platzhalter").addEventListener("click", function () {
      if (!b.youtubeId) return;
      if (zugestimmt) return heroLaden();
      rahmen.innerHTML = "";
      rahmen.appendChild(einwilligungPanel(heroLaden));
      rahmen.querySelector(".einwilligung-ok").focus();
    });
  }

  /* ---------- Team-Kacheln ---------- */
  var grid = document.getElementById("team-grid");
  var personen = (cfg.team || []).filter(function (p) {
    return p.youtubeId || cfg.ohneVideoAnzeigen;
  });

  grid.innerHTML = personen
    .map(function (p, i) {
      var hatVideo = !!p.youtubeId;
      return (
        '<li class="kachel' + (hatVideo ? "" : " kachel--folgt") + '">' +
        '<button type="button" class="kachel-btn" data-index="' + i + '"' +
        (hatVideo ? "" : " disabled") +
        ' aria-label="Videogruß von ' + esc(p.name) + (hatVideo ? " abspielen" : " folgt in Kürze") + '">' +
        '<span class="kachel-bild">' + fotoHtml(p, "kachel-foto") +
        '<span class="play-klein">' + PLAY_SVG + "</span></span>" +
        '<span class="kachel-text">' +
        '<span class="kachel-name">' + esc(p.name) + "</span>" +
        '<span class="kachel-themen">' + esc(p.themen) + "</span>" +
        '<span class="kachel-aktion">' + (hatVideo ? "Gruß ansehen" : "Gruß folgt in Kürze") + "</span>" +
        "</span></button></li>"
      );
    })
    .join("");
  fotoFallback(grid);

  /* ---------- Video-Dialog ---------- */
  var dialog = document.getElementById("video-dialog");
  var dialogVideo = dialog.querySelector(".dialog-video");
  var dialogTitel = dialog.querySelector(".dialog-titel");

  function schliessen() {
    dialogVideo.innerHTML = ""; // stoppt die Wiedergabe und trennt die Verbindung
    if (dialog.open) dialog.close();
  }

  grid.addEventListener("click", function (e) {
    var t = e.target.closest(".kachel-btn");
    if (!t || t.disabled) return;
    var p = personen[+t.getAttribute("data-index")];
    dialogTitel.textContent = "Weihnachtsgruß von " + p.name;
    dialogVideo.innerHTML = "";
    var laden = function () {
      dialogVideo.innerHTML = "";
      dialogVideo.appendChild(iframe(p.youtubeId, "Weihnachtsgruß von " + p.name));
    };
    if (zugestimmt) laden();
    else dialogVideo.appendChild(einwilligungPanel(laden));
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  });

  dialog.querySelector(".dialog-schliessen").addEventListener("click", schliessen);
  dialog.addEventListener("close", function () { dialogVideo.innerHTML = ""; });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) schliessen(); });

  var j = document.getElementById("jahr");
  if (j) j.textContent = new Date().getFullYear();
})();
