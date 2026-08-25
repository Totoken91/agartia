/* ============================================================
   AGARTIA — comportement du site
   Aucune dépendance. Fonctionne en file:// comme en https://.
   ============================================================ */
(function () {
  "use strict";

  var D = window.AGARTIA;
  var body = document.body;
  var page = body.dataset.page;
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ordre = ["archives", "corps", "acceleration", "racines", "agartha", "contact", "bazar"];

  /* ---------- utilitaires ---------- */
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function auHasard(liste) {
    return liste[Math.floor(Math.random() * liste.length)];
  }
  function hote(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); }
    catch (e) { return ""; }
  }
  function jauge(niveau) {
    var j = el("span", "jauge");
    j.setAttribute("role", "img");
    j.setAttribute("aria-label", "Niveau d'étrangeté : " + niveau + " sur 5");
    for (var i = 0; i < 5; i++) j.appendChild(el("i", i < niveau ? "on" : ""));
    return j;
  }

  /* ---------- 1. Barre : compteur depuis le signal Wow! ---------- */
  function horloge() {
    var cible = document.querySelector("[data-horloge]");
    if (!cible) return;
    var wow = Date.UTC(1977, 7, 15, 22, 16, 0); // 15 août 1977, 22h16 UTC
    function tic() {
      var d = Date.now() - wow;
      var s = Math.floor(d / 1000);
      var jours = Math.floor(s / 86400);
      var h = String(Math.floor(s / 3600) % 24).padStart(2, "0");
      var m = String(Math.floor(s / 60) % 60).padStart(2, "0");
      var sec = String(s % 60).padStart(2, "0");
      cible.textContent = jours.toLocaleString("fr-FR") + " j " + h + ":" + m + ":" + sec;
    }
    tic();
    setInterval(tic, 1000);
  }

  /* ---------- 2. Écran d'amorçage ---------- */
  function amorcage() {
    var ecran = document.getElementById("amorcage");
    if (!ecran) return;

    // une seule fois par onglet, et jamais en mouvement réduit
    if (reduit || sessionStorage.getItem("agartia-amorce")) {
      ecran.hidden = true;
      return;
    }

    var sortie = ecran.querySelector(".amorcage__texte");
    var curseur = el("span", "amorcage__curseur");
    var lignes = [
      "AGARTIA v0.7 — terminal d'indexation",
      "",
      "> montage des archives .............. OK",
      "> vérification du fil rouge ......... TENDU",
      "> sondage sismique .................. AUCUNE CAVITÉ",
      "> écoute bande 1420 MHz ............. SILENCE",
      "> cohérence éditoriale .............. NON REQUISE",
      "",
      "7 dossiers disponibles. Aucun n'est classé secret.",
      "Ouverture de l'index..."
    ];

    var texte = "";
    var li = 0, ci = 0;
    var fini = false;

    function terminer() {
      if (fini) return;
      fini = true;
      sessionStorage.setItem("agartia-amorce", "1");
      ecran.hidden = true;
    }

    function frappe() {
      if (fini) return;
      if (li >= lignes.length) { setTimeout(terminer, 420); return; }
      var ligne = lignes[li];
      if (ci <= ligne.length) {
        sortie.textContent = texte + ligne.slice(0, ci);
        sortie.appendChild(curseur);
        ci++;
        setTimeout(frappe, ligne.length ? 14 : 0);
      } else {
        texte += ligne + "\n";
        li++; ci = 0;
        setTimeout(frappe, 90);
      }
    }
    frappe();

    ecran.querySelector(".amorcage__passer").addEventListener("click", terminer);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") terminer();
    }, { once: true });
  }

  /* compte réel des liens, pour ne rien affirmer de faux */
  function compterLiens() {
    var cible = document.querySelector("[data-compte-liens]");
    if (!cible) return;
    var n = 0;
    ordre.forEach(function (id) {
      D.dossiers[id].sections.forEach(function (s) { n += s.liens.length; });
    });
    cible.textContent = n;
  }

  /* ---------- 3. Tableau d'enquête (accueil) ---------- */
  function construireGrille() {
    var grille = document.getElementById("grille");
    if (!grille) return;

    ordre.forEach(function (id) {
      var d = D.dossiers[id];
      var a = el("a", "fiche");
      a.href = d.slug + ".html";
      a.dataset.teinte = d.teinte;

      var tete = el("div", "fiche__tete");
      tete.appendChild(el("span", "fiche__code", d.code));
      tete.appendChild(el("span", "fiche__icone", d.icone));
      a.appendChild(tete);

      a.appendChild(el("h2", "fiche__titre", d.titre));
      a.appendChild(el("p", "fiche__accroche", d.accroche));

      var pied = el("div", "fiche__pied");
      var g = el("span", "");
      g.appendChild(document.createTextNode("étrangeté "));
      g.appendChild(jauge(d.menace));
      pied.appendChild(g);
      pied.appendChild(el("span", "fiche__ouvrir", "ouvrir"));
      a.appendChild(pied);

      grille.appendChild(a);
    });

    tracerFils();
    window.addEventListener("resize", tracerFils, { passive: true });
  }

  /* fils rouges reliant chaque punaise au centre du tableau */
  function tracerFils() {
    var svg = document.getElementById("fils");
    var grille = document.getElementById("grille");
    if (!svg || !grille) return;

    var boite = grille.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + boite.width + " " + boite.height);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var cx = boite.width / 2;
    var cy = boite.height / 2;

    Array.prototype.forEach.call(grille.children, function (fiche) {
      var b = fiche.getBoundingClientRect();
      var x = b.left - boite.left + b.width / 2;
      var y = b.top - boite.top;
      var l = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l.setAttribute("x1", cx); l.setAttribute("y1", cy);
      l.setAttribute("x2", x);  l.setAttribute("y2", y);
      svg.appendChild(l);
    });

    // le noeud où tout converge (et n'explique rien)
    var c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", 4);
    c.setAttribute("class", "noeud");
    svg.appendChild(c);
  }

  /* ---------- 4. Page dossier ---------- */
  function construireDossier() {
    var id = body.dataset.dossier;
    var d = D.dossiers[id];
    if (!d) return;

    body.dataset.teinte = d.teinte;
    document.title = d.titre + " — AGARTIA";

    var tete = document.getElementById("dossier-tete");
    tete.appendChild(el("div", "dossier-tete__code", d.code));
    var h1 = el("h1", "dossier-tete__titre", d.titre);
    tete.appendChild(h1);
    tete.appendChild(el("p", "dossier-tete__accroche", "« " + d.accroche + " »"));
    tete.appendChild(el("p", "dossier-tete__resume", d.resume));
    var tampon = el("div", "tampon", d.classification);
    tete.appendChild(tampon);

    /* blocs de liens */
    var principal = document.getElementById("blocs");
    d.sections.forEach(function (sec) {
      var bloc = el("section", "bloc");
      bloc.appendChild(el("h2", "bloc__titre", sec.titre));
      sec.liens.forEach(function (lien) {
        var a = el("a", "lien");
        a.href = lien.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(el("span", "lien__fleche", "↗"));
        a.appendChild(el("span", "lien__nom", lien.nom));
        a.appendChild(el("span", "lien__note", lien.note));
        a.appendChild(el("span", "lien__hote", hote(lien.url)));
        bloc.appendChild(a);
      });
      principal.appendChild(bloc);
    });

    /* carnet de notes */
    var marge = document.getElementById("marge");
    var carnet = el("aside", "carnet");
    carnet.appendChild(el("h3", "", "Notes en marge"));
    var ul = el("ul");
    d.notes.forEach(function (n) { ul.appendChild(el("li", "", n)); });
    carnet.appendChild(ul);
    marge.appendChild(carnet);

    var encart = el("div", "encart");
    var t = el("strong", "", "Niveau d'étrangeté");
    encart.appendChild(t);
    var ligne = el("div");
    ligne.appendChild(jauge(d.menace));
    ligne.appendChild(document.createTextNode("  " + d.menace + " / 5"));
    encart.appendChild(ligne);
    var p = el("p", "", d.menace >= 4
      ? "Dossier spéculatif. Les liens pointent vers des sources réelles, les théories restent des théories."
      : "Dossier documenté. Sources primaires et institutionnelles.");
    p.style.margin = ".7rem 0 0";
    encart.appendChild(p);
    marge.appendChild(encart);

    /* navigation entre dossiers */
    var nav = document.getElementById("nav-dossiers");
    if (nav) {
      ordre.forEach(function (autre) {
        var o = D.dossiers[autre];
        var a = el("a", "", o.titre);
        a.href = o.slug + ".html";
        a.dataset.teinte = o.teinte;
        if (autre === id) a.setAttribute("aria-current", "page");
        nav.appendChild(a);
      });
    }
  }

  /* ---------- 5. L'oracle ---------- */
  function oracle() {
    var zone = document.getElementById("oracle-sortie");
    var bouton = document.getElementById("oracle-bouton");
    if (!zone || !bouton) return;
    var o = D.oracle;

    function tirer() {
      var phrase = auHasard(o.sujets) + " " + auHasard(o.verbes) + " " +
                   auHasard(o.objets) + ". ";
      zone.textContent = phrase;
      var em = el("em", "", auHasard(o.chutes));
      zone.appendChild(em);
    }
    bouton.addEventListener("click", tirer);
    tirer();
  }

  /* ---------- 6. Bandeau de transmissions ---------- */
  function transmissions() {
    var piste = document.getElementById("piste");
    if (!piste) return;
    var liste = D.transmissions.slice().sort(function () { return Math.random() - .5; });
    // doublé pour un défilement sans couture (l'animation translate de -50 %)
    liste.concat(liste).forEach(function (t) {
      piste.appendChild(el("span", "", "◆  " + t));
    });
  }

  /* ---------- 7. Code Konami → mode Terre creuse ---------- */
  function konami() {
    var suite = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
    var pos = 0;
    document.addEventListener("keydown", function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = (k === suite[pos]) ? pos + 1 : (k === suite[0] ? 1 : 0);
      if (pos !== suite.length) return;
      pos = 0;
      body.classList.toggle("creux");
      var msg = el("div", "annonce-creux",
        body.classList.contains("creux")
          ? "ACCÈS SOUTERRAIN — vous êtes de l'autre côté de la croûte"
          : "REMONTÉE — retour en surface");
      document.body.appendChild(msg);
      setTimeout(function () { msg.remove(); }, 2600);
    });
  }

  /* ---------- démarrage ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    horloge();
    transmissions();
    konami();
    if (page === "hub") { amorcage(); compterLiens(); construireGrille(); oracle(); }
    if (page === "dossier") { construireDossier(); }
  });
})();
