/* Révisions Green Belt : application locale, sans serveur ni internet. */
(function () {
  "use strict";

  // ---------- Données ----------
  const Q = window.QUESTIONS || [];
  const BYID = Object.fromEntries(Q.map(q => [q.id, q]));
  const PHASES = [
    { id: "MGT", nom: "Management", n: 19, min: 34 },
    { id: "DEF", nom: "Define", n: 17, min: 31 },
    { id: "MES", nom: "Measure", n: 26, min: 47 },
    { id: "ANA", nom: "Analyse", n: 15, min: 27 },
    { id: "IMP", nom: "Improve", n: 14, min: 25 },
    { id: "CTL", nom: "Control", n: 9, min: 16 }
  ];
  const PNOM = Object.fromEntries(PHASES.map(p => [p.id, p.nom]));
  const PDFS = [
    { f: "Green Belt-1-175.pdf", de: 1, a: 175 },
    { f: "Green Belt-176-350.pdf", de: 176, a: 350 },
    { f: "Green Belt-351-700.pdf", de: 351, a: 700 },
    { f: "Green Belt-701-1043.pdf", de: 701, a: 1043 }
  ];
  const EXAM_MIN = 180;

  // ---------- Stockage ----------
  const KEY = "gb-revisions-v1";
  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
    if (!s) s = { stats: {}, erreurs: {}, exams: [], exam: null };
    s.stats = s.stats || {}; s.erreurs = s.erreurs || {}; s.exams = s.exams || [];
    // v2 : options des questions N1 à N110 mélangées, on convertit l'examen en cours et le dernier résultat
    if ((s.v || 1) < 2) {
      const ordre = window.ORDRE_V2 || {};
      [s.exam, s.dernierExam].forEach(e => {
        const rep = (e && e.rep) || {};
        Object.keys(rep).forEach(id => { if (ordre[id]) rep[id] = rep[id].map(i => ordre[id][i]).sort(); });
      });
      s.v = 2;
    }
    return s;
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* stockage plein ou désactivé */ }
    majBadge();
  }

  // ---------- Outils ----------
  const $ = sel => document.querySelector(sel);
  const app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = i => String.fromCharCode(97 + i);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function pdfUrl(p) {
    const d = PDFS.find(x => p >= x.de && p <= x.a);
    if (!d) return "#";
    return "../" + encodeURIComponent(d.f) + "#page=" + (p - d.de + 1);
  }
  const lienPage = p => `<a class="pg" href="${pdfUrl(p)}" target="_blank" rel="noopener" title="Ouvrir le cours à la page ${p}">p. ${p}</a>`;
  // Transforme « p. 123 », « p. 12-15 » et « p. 3, 45 » d'un texte en liens.
  function lierPages(txt) {
    return esc(txt).replace(/p\. ((?:\d+(?:-\d+)?)(?:, \d+(?:-\d+)?)*)/g, (m, grp) =>
      grp.split(", ").map(part => {
        const [a, b] = part.split("-").map(Number);
        return b ? `${lienPage(a)}<a class="pg" href="${pdfUrl(b)}" target="_blank" rel="noopener">-${b}</a>` : lienPage(a);
      }).join(", "));
  }
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Notation : chaque question vaut 1 point ; une case fausse cochée retire des points (hypothèse façon Moodle).
  function noter(q, choix) {
    const n = q.o.length, k = q.a.length;
    const bons = choix.filter(c => q.a.includes(c)).length;
    const faux = choix.length - bons;
    if (!choix.length) return 0;
    let s = bons / k - (n > k ? faux / (n - k) : 0);
    return Math.max(0, Math.min(1, s));
  }
  const juste = (q, choix) => choix.length === q.a.length && q.a.every(c => choix.includes(c));

  function tags(q) {
    let t = `<span class="tag">${PNOM[q.phase]}</span><span class="tag">${q.id}</span>`;
    if (q.src === "AJOUT") t += `<span class="tag aj" title="Question écrite à partir des cours, page citée">Ajoutée (cours)</span>`;
    if (q.dur) t += `<span class="tag dur" title="Question plus difficile que l'examen">Difficile</span>`;
    if (q.calc) t += `<span class="tag aj">Calcul</span>`;
    if (q.src === "EXAMEN 2023") t += `<span class="tag ex">Exemple d'examen 2023</span>`;
    if (q.hc) t += `<span class="tag hc" title="Sujet non détaillé dans les cours">Non couvert par les cours</span>`;
    if (q.e.includes("⚠")) t += `<span class="tag hc">⚠ à noter</span>`;
    return t;
  }

  function rendreQuestion(q, choix, opts) {
    // opts: {corrige:bool, nom:string}
    const type = q.a.length > 1 ? "checkbox" : "radio";
    const consigne = q.a.length > 1 ? "Veuillez choisir au moins une réponse" : "Veuillez choisir une réponse";
    let h = `<div class="meta">${tags(q)}</div><p class="q">${esc(q.q)}</p>`;
    if (q.img) h += `<img class="fig" src="${q.img}" alt="Sortie Minitab de la question">`;
    if (q.sortie) h += `<pre class="sortie">${esc(q.sortie)}</pre>`;
    h += `<div class="muted">${consigne}</div>`;
    q.o.forEach((o, i) => {
      let cls = "";
      if (opts.corrige) {
        const pris = choix.includes(i), bon = q.a.includes(i);
        cls = pris && bon ? "good" : pris && !bon ? "bad" : !pris && bon ? "miss" : "";
      }
      h += `<label class="opt ${cls}"><input type="${type}" name="${opts.nom}" value="${i}" ${choix.includes(i) ? "checked" : ""} ${opts.corrige ? "disabled" : ""}><span><b>${L(i)})</b> ${esc(o)}</span></label>`;
    });
    if (opts.corrige) {
      const ok = juste(q, choix), sc = noter(q, choix);
      h += `<div class="expl ${ok ? "" : "ko"}"><div class="res">${ok ? "✔ Juste" : "✘ " + (sc > 0 ? "Partiel" : "Faux")} — ${sc.toFixed(2).replace(".", ",")} pt · Réponse : ${q.a.map(L).join(", ")}</div>
        <div>${lierPages(q.e)}</div>${q.p.length ? `<div class="muted">Pages du cours : ${q.p.map(lienPage).join(" ")}</div>` : ""}</div>`;
    }
    return h;
  }
  const lireChoix = nom => Array.from(document.querySelectorAll(`input[name="${nom}"]:checked`)).map(i => +i.value);

  function enregistrer(q, choix, mode) {
    const ok = juste(q, choix);
    const st = S.stats[q.id] || { ok: 0, ko: 0 };
    ok ? st.ok++ : st.ko++;
    st.last = ok ? 1 : 0; st.t = Date.now();
    S.stats[q.id] = st;
    if (!ok) S.erreurs[q.id] = S.erreurs[q.id] || "site";
    else if (mode === "erreurs") delete S.erreurs[q.id];
    save();
    return ok;
  }

  function majBadge() {
    const n = Object.keys(S.erreurs).filter(id => BYID[id]).length;
    const b = $("#nbErr"); if (b) b.textContent = n ? n : "";
  }

  // ---------- Pages ----------
  function accueil() {
    const vues = Q.filter(q => S.stats[q.id]).length;
    const reussies = Q.filter(q => S.stats[q.id] && S.stats[q.id].last).length;
    const nErr = Object.keys(S.erreurs).filter(id => BYID[id]).length;
    const jours = Math.ceil((new Date(2027, 1, 8) - new Date()) / 864e5);
    let h = `<h1>Révisions Green Belt Lean Six Sigma</h1>
    <div class="grid">
      <div class="tile"><div class="v">${jours > 0 ? jours : "—"}</div><div class="l">jours avant l'examen (8 février 2027)</div></div>
      <div class="tile"><div class="v">${vues}/${Q.length}</div><div class="l">questions travaillées</div></div>
      <div class="tile"><div class="v">${reussies}</div><div class="l">réussies à la dernière tentative</div></div>
      <div class="tile"><div class="v">${nErr}</div><div class="l">dans « Mes erreurs »</div></div>
    </div>
    <h2>Progression par phase</h2><div class="card">`;
    PHASES.forEach(p => {
      const qs = Q.filter(q => q.phase === p.id);
      const ok = qs.filter(q => S.stats[q.id] && S.stats[q.id].last).length;
      h += `<div style="margin:.4rem 0"><div style="display:flex;justify-content:space-between"><span>${p.nom}</span><span class="muted">${ok}/${qs.length}</span></div><div class="bar"><i style="width:${100 * ok / qs.length}%"></i></div></div>`;
    });
    h += `</div>`;
    if (S.exams.length) {
      h += `<h2>Examens blancs</h2><div class="card"><table><tr><th>Date</th><th>Total</th>${PHASES.map(p => `<th>${p.nom.slice(0, 4)}.</th>`).join("")}<th></th></tr>`;
      S.exams.slice(-8).reverse().forEach(e => {
        h += `<tr><td>${new Date(e.date).toLocaleDateString("fr-FR")}</td><td><b>${e.total.toFixed(1)}</b></td>${PHASES.map(p => `<td class="${e.pct[p.id] >= 50 ? "" : "fail"}">${Math.round(e.pct[p.id])} %</td>`).join("")}<td class="${e.recu ? "pass" : "fail"}">${e.recu ? "Reçu" : "Ajourné"}</td></tr>`;
      });
      h += `</table></div>`;
    }
    h += `<div class="card"><b>Rappel de l'épreuve.</b> 6 QCM (Management, Define, Measure, Analyse, Improve, Control), 100 questions en 3 h, tous documents autorisés, pas d'internet. Une case fausse cochée retire des points. Il faut <b>70 % au total</b> et <b>au moins 50 % à chaque QCM</b>.</div>
    <a class="btn" href="#entrainement">S'entraîner</a><a class="btn sec" href="#examen">Examen blanc</a><a class="btn sec" href="#erreurs">Mes erreurs</a>
    <p class="muted" style="margin-top:1.5rem">Les liens « p. N » ouvrent le cours PDF à la page N (le dossier <code>site</code> doit rester à côté des PDF). <button class="btn sec" id="reset" style="font-size:.8rem;padding:.3rem .6rem">Effacer ma progression</button></p>`;
    app.innerHTML = h;
    $("#reset").onclick = () => {
      if (confirm("Effacer toute la progression (statistiques, erreurs, examens) ?")) { localStorage.removeItem(KEY); S = load(); save(); accueil(); }
    };
  }

  function fiches(id) {
    const F = window.FICHES || [];
    const cur = F.find(f => f.id === id) || F[0];
    const ph = cur.phase || cur.id, complete = F.filter(f => f.phase === cur.id);
    const lien = complete.map(f => `<a class="btn" href="#fiches/${f.id}">Ouvrir « ${esc(f.titre)} »</a>`).join(" ") || (cur.phase ? `<button class="btn sec" id="imprimer">Imprimer ou enregistrer en PDF</button>` : "");
    let h = `<h1 class="noprint">Fiches de révision</h1><div class="tabs">${F.map(f => `<button data-f="${f.id}" class="${f.id === cur.id ? "on" : ""}">${esc(f.titre)}</button>`).join("")}</div>
      ${lien ? `<p class="noprint">${lien}</p>` : ""}<div class="card fiche"><h2>${esc(cur.titre)}</h2>${cur.html.replace(/\{p:(\d+)\}/g, (m, p) => lienPage(+p))}
      <p class="muted">Contenu tiré uniquement des cours. Les liens « p. N » ouvrent la page correspondante.</p></div>
      ${PNOM[ph] ? `<div class="noprint"><a class="btn" href="#entrainement/${ph}">S'entraîner sur ${esc(PNOM[ph])}</a><a class="btn sec" href="#questions/${ph}">Voir la liste des questions ${esc(PNOM[ph])}</a></div>` : ""}`;
    app.innerHTML = h;
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { location.hash = "#fiches/" + b.dataset.f; });
    if ($("#imprimer")) $("#imprimer").onclick = () => { app.querySelectorAll(".fiche details").forEach(d => { d.open = true; }); window.print(); };
  }

  // Entraînement / révision des erreurs : une question à la fois, correction immédiate.
  let serie = null;
  function entrainement(phase) {
    const filtres = { phase: phase || "TOUT", quoi: "toutes" };
    let h = `<h1>Entraînement</h1><div class="card">
      <label>Phase<select id="fPhase"><option value="TOUT">Toutes les phases</option>${PHASES.map(p => `<option value="${p.id}" ${p.id === filtres.phase ? "selected" : ""}>${p.nom} (${Q.filter(q => q.phase === p.id).length})</option>`).join("")}</select></label>
      <label style="display:block;margin-top:.6rem">Questions<select id="fQuoi">
        <option value="toutes">Toutes</option><option value="nonvues">Jamais travaillées</option><option value="ratees">Ratées à la dernière tentative</option>
        <option value="arche">Test ARCHE uniquement</option><option value="ajout">Questions ajoutées (cours) uniquement</option><option value="dur">Difficiles uniquement (${Q.filter(q => q.dur).length})</option><option value="calc">Calculs uniquement (${Q.filter(q => q.calc).length})</option><option value="minitab">Avec sortie Minitab ou figure à lire (${Q.filter(q => q.sortie || q.img).length})</option></select></label>
      <p><button class="btn" id="go">Commencer</button></p></div>`;
    app.innerHTML = h;
    $("#go").onclick = () => {
      const ph = $("#fPhase").value, quoi = $("#fQuoi").value;
      let qs = Q.filter(q => ph === "TOUT" || q.phase === ph);
      if (quoi === "nonvues") qs = qs.filter(q => !S.stats[q.id]);
      if (quoi === "ratees") qs = qs.filter(q => S.stats[q.id] && !S.stats[q.id].last);
      if (quoi === "arche") qs = qs.filter(q => q.src === "ARCHE");
      if (quoi === "ajout") qs = qs.filter(q => q.src === "AJOUT");
      if (quoi === "dur") qs = qs.filter(q => q.dur);
      if (quoi === "calc") qs = qs.filter(q => q.calc);
      if (quoi === "minitab") qs = qs.filter(q => q.sortie || q.img);
      if (!qs.length) { alert("Aucune question pour ce choix."); return; }
      serie = { ids: shuffle(qs.map(q => q.id)), i: 0, ok: 0, fait: 0, mode: "entrainement", titre: "Entraînement" };
      afficherSerie();
    };
  }

  function erreurs() {
    const ids = Object.keys(S.erreurs).filter(id => BYID[id]);
    let h = `<h1>Mes erreurs</h1>`;
    if (!ids.length) { app.innerHTML = h + `<div class="card">Aucune erreur en attente. Bravo !</div>`; return; }
    h += `<div class="card"><p>${ids.length} question(s) à rejouer. Ce sont les questions que vous avez ratées sur le site. Une question juste en mode « Rejouer » sort de la liste.</p>
      <button class="btn" id="rejouer">Rejouer mes erreurs</button></div><div class="card"><table><tr><th>Question</th><th>Phase</th><th></th></tr>`;
    ids.forEach(id => {
      const q = BYID[id];
      h += `<tr><td>${esc(q.q.length > 90 ? q.q.slice(0, 90) + "…" : q.q)}</td><td>${PNOM[q.phase]}</td><td><button class="btn sec" data-rm="${id}" style="font-size:.75rem;padding:.2rem .5rem">Retirer</button></td></tr>`;
    });
    app.innerHTML = h + `</table></div>`;
    $("#rejouer").onclick = () => { serie = { ids: shuffle(ids), i: 0, ok: 0, fait: 0, mode: "erreurs", titre: "Mes erreurs" }; afficherSerie(); };
    app.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { delete S.erreurs[b.dataset.rm]; save(); erreurs(); });
  }

  function afficherSerie(corrige, choix) {
    const s = serie, q = BYID[s.ids[s.i]];
    let h = `<h1>${s.titre}</h1><div class="muted">Question ${s.i + 1} / ${s.ids.length} · ${s.ok} juste(s) sur ${s.fait}</div><div class="bar" style="margin:.4rem 0 1rem"><i style="width:${100 * s.i / s.ids.length}%"></i></div>
      <div class="card">${rendreQuestion(q, choix || [], { corrige: !!corrige, nom: "c" })}</div>`;
    if (!corrige) h += `<button class="btn" id="valider">Valider</button><button class="btn sec" id="passer">Passer</button>`;
    else h += s.i + 1 < s.ids.length ? `<button class="btn" id="suivant">Question suivante</button>` : `<button class="btn" id="fin">Terminer</button>`;
    h += `<button class="btn sec" id="stop">Arrêter</button>`;
    app.innerHTML = h;
    window.scrollTo(0, 0);
    const v = $("#valider");
    if (v) v.onclick = () => {
      const c = lireChoix("c");
      if (!c.length) { alert("Cochez au moins une réponse."); return; }
      s.fait++; if (enregistrer(q, c, s.mode)) s.ok++;
      afficherSerie(true, c);
    };
    const p = $("#passer"); if (p) p.onclick = () => { if (s.i + 1 < s.ids.length) { s.i++; afficherSerie(); } else finSerie(); };
    const n = $("#suivant"); if (n) n.onclick = () => { s.i++; afficherSerie(); };
    const f = $("#fin"); if (f) f.onclick = finSerie;
    $("#stop").onclick = finSerie;
  }
  function finSerie() {
    const s = serie;
    app.innerHTML = `<h1>${s.titre} : bilan</h1><div class="card"><p><b>${s.ok}</b> juste(s) sur <b>${s.fait}</b> question(s) répondue(s).</p>
      <a class="btn" href="#erreurs">Voir mes erreurs</a><a class="btn sec" href="#entrainement">Nouvelle série</a></div>`;
    serie = null;
  }

  // ---------- Liste des questions ----------
  function questions(phase) {
    const f = { phase: phase || "TOUT", src: "TOUT", txt: "", rep: false };
    app.innerHTML = `<h1>Liste des questions</h1><div class="card">
      <div class="grid">
        <label>Phase<select id="lPhase"><option value="TOUT">Toutes (${Q.length})</option>${PHASES.map(p => `<option value="${p.id}" ${p.id === f.phase ? "selected" : ""}>${p.nom} (${Q.filter(q => q.phase === p.id).length})</option>`).join("")}</select></label>
        <label>Origine<select id="lSrc"><option value="TOUT">Toutes</option><option value="ARCHE">Test ARCHE</option><option value="AJOUT">Ajoutées (cours)</option><option value="EXAMEN 2023">Exemples d'examen 2023</option></select></label>
      </div>
      <input type="search" id="lTxt" placeholder="Filtrer par mot (ex. : capabilité, kanban, R&R…)" style="margin-top:.6rem">
      <p><label class="chk"><input type="checkbox" id="lRep"> Afficher les réponses et explications</label></p>
      <p class="muted">Liste non exhaustive : questions du test ARCHE, exemples officiels 2023 et questions ajoutées à partir des cours. Cliquez sur une question pour voir sa réponse.</p></div>
      <div id="lOut"></div>`;
    const rendre = () => {
      f.phase = $("#lPhase").value; f.src = $("#lSrc").value; f.txt = norm($("#lTxt").value.trim()); f.rep = $("#lRep").checked;
      const qs = Q.filter(q => (f.phase === "TOUT" || q.phase === f.phase) && (f.src === "TOUT" || q.src === f.src) &&
        (!f.txt || norm(q.q + " " + q.o.join(" ") + " " + q.e).includes(f.txt)));
      let h = `<p class="muted">${qs.length} question(s)</p>`;
      PHASES.forEach(p => {
        const sub = qs.filter(q => q.phase === p.id);
        if (!sub.length) return;
        h += `<h2>${p.nom} <span class="muted">(${sub.length})</span></h2>`;
        sub.forEach(q => {
          h += `<details class="card liste" ${f.rep ? "open" : ""}><summary><div class="meta">${tags(q)}</div><span class="q">${esc(q.q)}</span></summary>
            ${q.img ? `<img class="fig" src="${q.img}" alt="Figure de la question">` : ""}
            ${q.sortie ? `<pre class="sortie">${esc(q.sortie)}</pre>` : ""}
            <ol type="a">${q.o.map((o, i) => `<li class="${q.a.includes(i) ? "bonne" : ""}">${esc(o)}${q.a.includes(i) ? " ✔" : ""}</li>`).join("")}</ol>
            <div class="expl">${lierPages(q.e)}${q.p.length ? `<div class="muted">Pages : ${q.p.map(lienPage).join(" ")}</div>` : ""}</div></details>`;
        });
      });
      $("#lOut").innerHTML = h;
    };
    ["#lPhase", "#lSrc", "#lRep"].forEach(id => $(id).onchange = rendre);
    let to = null; $("#lTxt").oninput = () => { clearTimeout(to); to = setTimeout(rendre, 200); };
    rendre();
  }

  // ---------- Examen blanc ----------
  function tirerExamen() {
    const qcm = {};
    PHASES.forEach(p => {
      const pool = shuffle(Q.filter(q => q.phase === p.id));
      qcm[p.id] = pool.slice(0, p.n).map(q => q.id);
    });
    return { debut: Date.now(), fin: Date.now() + EXAM_MIN * 60e3, qcm, rep: {}, cur: "MGT", idx: 0 };
  }
  let tick = null;
  function examen() {
    clearInterval(tick);
    if (!S.exam) {
      app.innerHTML = `<h1>Examen blanc</h1><div class="card">
        <p>Même format que la certification : <b>6 QCM, 100 questions, 3 h</b>, au choix de la navigation entre les QCM.</p>
        <table><tr><th>QCM</th><th>Questions</th><th>Durée indicative</th><th>Questions disponibles</th></tr>
        ${PHASES.map(p => `<tr><td>${p.nom}</td><td>${p.n}</td><td>${p.min} min</td><td>${Q.filter(q => q.phase === p.id).length}</td></tr>`).join("")}</table>
        <p class="muted">Tirage au hasard dans la banque : questions du test ARCHE, exemples d'examen 2023 et questions ajoutées à partir des cours.
        Notation : 1 point par question ; une case fausse cochée retire une part de point, sans passer sous 0 par question.
        Le barème exact de l'examen n'est pas publié : celui-ci est une hypothèse. Reçu si total ≥ 70 et chaque QCM ≥ 50 %.</p>
        <p class="muted">Vos réponses sont enregistrées à chaque clic : vous pouvez fermer la page et reprendre.</p>
        <button class="btn" id="start">Commencer l'examen (3 h)</button></div>`;
      $("#start").onclick = () => { S.exam = tirerExamen(); save(); examen(); };
      return;
    }
    vueExamen();
    tick = setInterval(() => {
      if (!S.exam || !location.hash.startsWith("#examen")) { clearInterval(tick); return; }
      const t = $("#chrono"); if (!t) return;
      const r = S.exam.fin - Date.now();
      if (r <= 0) { clearInterval(tick); alert("Temps écoulé : envoi automatique."); terminerExamen(); return; }
      t.textContent = fmt(r);
      $(".timer").classList.toggle("low", r < 15 * 60e3);
    }, 1000);
  }
  const fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };

  function vueExamen() {
    const E = S.exam, ids = E.qcm[E.cur], id = ids[E.idx], q = BYID[id];
    const nbRep = ph => E.qcm[ph].filter(i => (E.rep[i] || []).length).length;
    let h = `<div class="timer"><span>Examen blanc</span><span>⏱ <b id="chrono">${fmt(E.fin - Date.now())}</b></span></div>
      <div class="tabs">${PHASES.map(p => `<button data-qcm="${p.id}" class="${p.id === E.cur ? "on" : ""}">${p.nom} <span class="s">${nbRep(p.id)}/${p.n}</span></button>`).join("")}</div>
      <div class="qnav">${ids.map((x, i) => `<button data-i="${i}" class="${(E.rep[x] || []).length ? "done" : ""} ${i === E.idx ? "cur" : ""}">${i + 1}</button>`).join("")}</div>
      <div class="card"><div class="muted">QCM ${PNOM[E.cur]}, question ${E.idx + 1} / ${ids.length}</div>${rendreQuestion(q, E.rep[id] || [], { corrige: false, nom: "x" }).replace(/<span class="tag (aj|ex|hc|r|dur)"[^>]*>[^<]*<\/span>/g, "")}</div>
      <button class="btn sec" id="prev" ${E.idx === 0 ? "disabled" : ""}>← Précédente</button><button class="btn" id="next">${E.idx + 1 < ids.length ? "Suivante →" : "QCM suivant →"}</button>
      <button class="btn sec" id="effacer">Effacer ma réponse</button>
      <p style="margin-top:1.5rem"><button class="btn ko" id="envoyer">Tout envoyer et terminer</button> <button class="btn sec" id="abandon">Abandonner</button></p>`;
    app.innerHTML = h;
    app.querySelectorAll('input[name="x"]').forEach(i => i.onchange = () => { E.rep[id] = lireChoix("x"); save(); vueExamenNav(); });
    app.querySelectorAll("[data-qcm]").forEach(b => b.onclick = () => { E.cur = b.dataset.qcm; E.idx = 0; save(); vueExamen(); });
    app.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { E.idx = +b.dataset.i; save(); vueExamen(); });
    $("#prev").onclick = () => { E.idx--; save(); vueExamen(); };
    $("#next").onclick = () => {
      if (E.idx + 1 < ids.length) E.idx++;
      else { const k = PHASES.findIndex(p => p.id === E.cur); E.cur = PHASES[(k + 1) % PHASES.length].id; E.idx = 0; }
      save(); vueExamen(); window.scrollTo(0, 0);
    };
    $("#effacer").onclick = () => { delete E.rep[id]; save(); vueExamen(); };
    $("#envoyer").onclick = () => {
      const vides = Object.values(E.qcm).flat().filter(i => !(E.rep[i] || []).length).length;
      if (confirm(vides ? `${vides} question(s) sans réponse. Tout envoyer et terminer ?` : "Tout envoyer et terminer ?")) terminerExamen();
    };
    $("#abandon").onclick = () => { if (confirm("Abandonner cet examen sans le noter ?")) { S.exam = null; save(); examen(); } };
  }
  function vueExamenNav() {
    const E = S.exam;
    app.querySelectorAll("[data-i]").forEach(b => b.classList.toggle("done", (E.rep[E.qcm[E.cur][+b.dataset.i]] || []).length > 0));
    app.querySelectorAll("[data-qcm]").forEach(b => { const p = PHASES.find(x => x.id === b.dataset.qcm); b.querySelector(".s").textContent = `${E.qcm[p.id].filter(i => (E.rep[i] || []).length).length}/${p.n}`; });
  }

  function terminerExamen() {
    clearInterval(tick);
    const E = S.exam; if (!E) return;
    const pct = {}, pts = {}; let total = 0;
    PHASES.forEach(p => {
      let s = 0;
      E.qcm[p.id].forEach(id => {
        const q = BYID[id], c = E.rep[id] || [];
        s += noter(q, c);
        if (c.length) enregistrer(q, c, "examen"); else S.erreurs[id] = S.erreurs[id] || "site";
      });
      pts[p.id] = s; pct[p.id] = 100 * s / p.n; total += s;
    });
    const recu = total >= 70 && PHASES.every(p => pct[p.id] >= 50);
    const res = { date: Date.now(), total, pct, pts, recu, duree: Date.now() - E.debut, qcm: E.qcm, rep: E.rep };
    S.exams.push({ date: res.date, total, pct, recu });
    S.dernierExam = res; S.exam = null; save();
    location.hash = "#resultat";
  }

  function resultat(ph) {
    const R = S.dernierExam;
    if (!R) { location.hash = "#examen"; return; }
    let h = `<h1>Résultat de l'examen blanc</h1><div class="card">
      <p style="font-size:1.3rem">Total : <b>${R.total.toFixed(1).replace(".", ",")} / 100</b> → <span class="${R.recu ? "pass" : "fail"}">${R.recu ? "Reçu" : "Ajourné"}</span></p>
      <p class="muted">Durée : ${fmt(R.duree)}. Conditions : total ≥ 70 et chaque QCM ≥ 50 %.</p>
      <table><tr><th>QCM</th><th>Points</th><th>%</th><th></th></tr>${PHASES.map(p => `<tr><td>${p.nom}</td><td>${R.pts[p.id].toFixed(1).replace(".", ",")} / ${p.n}</td><td>${Math.round(R.pct[p.id])} %</td><td class="${R.pct[p.id] >= 50 ? "pass" : "fail"}">${R.pct[p.id] >= 50 ? "≥ 50 %" : "< 50 %"}</td></tr>`).join("")}</table>
      <p class="muted">Les questions fausses ou sans réponse ont été ajoutées à « Mes erreurs ».</p></div>
      <h2>Corrigé détaillé</h2><div class="tabs">${PHASES.map(p => `<button data-r="${p.id}" class="${p.id === (ph || "MGT") ? "on" : ""}">${p.nom}</button>`).join("")}</div>`;
    const cur = ph || "MGT";
    R.qcm[cur].forEach((id, i) => { h += `<div class="card"><div class="muted">Question ${i + 1}</div>${rendreQuestion(BYID[id], R.rep[id] || [], { corrige: true, nom: "r" + i })}</div>`; });
    h += `<a class="btn" href="#erreurs">Rejouer mes erreurs</a><a class="btn sec" href="#examen">Nouvel examen</a>`;
    app.innerHTML = h;
    app.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { location.hash = "#resultat/" + b.dataset.r; });
  }

  // ---------- Recherche dans les cours ----------
  let PN = null;
  function recherche(init) {
    app.innerHTML = `<h1>Recherche dans les cours</h1><div class="card">
      <input type="search" id="rq" placeholder="Ex. : capabilité, takt time, Seiketsu, %R&R…" value="${esc(init || "")}" autofocus>
      <p class="muted">Recherche dans le texte des 1 043 pages, sans internet. Plusieurs mots = pages contenant tous les mots ; "entre guillemets" = expression exacte. Les pages faites surtout d'images (schémas, Minitab) ne contiennent pas toujours de texte.</p></div><div id="rr"></div>`;
    const inp = $("#rq");
    let to = null;
    inp.oninput = () => { clearTimeout(to); to = setTimeout(() => chercher(inp.value), 200); };
    if (init) chercher(init);
    inp.focus();
  }
  function chercher(txt) {
    const out = $("#rr"); if (!out) return;
    const P = window.PAGES || [];
    if (!PN) PN = P.map(norm);
    const termes = [];
    txt.replace(/"([^"]+)"|(\S+)/g, (m, a, b) => { const t = norm((a || b).trim()); if (t.length >= 2) termes.push(t); });
    if (!termes.length) { out.innerHTML = ""; return; }
    const hits = [];
    for (let i = 0; i < PN.length; i++) {
      const t = PN[i];
      if (!termes.every(w => t.includes(w))) continue;
      let sc = 0; termes.forEach(w => { sc += t.split(w).length - 1; });
      hits.push({ p: i + 1, sc });
    }
    hits.sort((a, b) => b.sc - a.sc || a.p - b.p);
    let h = `<p class="muted">${hits.length} page(s) trouvée(s)${hits.length > 80 ? ", 80 premières affichées (les plus pertinentes)" : ""}.</p><div class="card">`;
    hits.slice(0, 80).forEach(x => {
      const brut = P[x.p - 1], t = PN[x.p - 1];
      const pos = t.indexOf(termes[0]);
      const a = Math.max(0, pos - 90), b = Math.min(brut.length, pos + 160);
      let ext = esc((a > 0 ? "…" : "") + brut.slice(a, b).replace(/\n/g, " · ") + (b < brut.length ? "…" : ""));
      termes.forEach(w => {
        const re = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").split("").map(c => /[a-z]/.test(c) ? `[${c}${accents(c)}]` : c).join(""), "gi");
        ext = ext.replace(re, m => `<mark>${m}</mark>`);
      });
      h += `<div class="hit">${lienPage(x.p)} <span class="muted">(${x.sc} occurrence${x.sc > 1 ? "s" : ""})</span><p>${ext}</p></div>`;
    });
    out.innerHTML = h + `</div>`;
  }
  function accents(c) { return ({ a: "àâä", e: "éèêë", i: "îï", o: "ôö", u: "ùûü", c: "ç" })[c] || ""; }

  // ---------- Rapport de vérification ----------
  function rapport() {
    const r = s => lierPages(s);
    app.innerHTML = `<h1>Vérifications corrigé / cours</h1>
    <div class="card"><h3>Contradiction</h3><ul>
      <li><b>Q78</b> « Entreprise Lean » : le corrigé ARCHE donne « agile », alors que les cours disent « produire au plus juste » ${r("(p. 633, 644)")}. <b>Le site suit les cours.</b></li></ul>
    <h3>Nuances</h3><ul>
      <li><b>Q11</b> Poka Yoke : le corrigé dit Contrôler, comme ${r("p. 268, 434")}, mais ${r("p. 39, 432")} le placent en Améliorer. Le site garde Contrôler, avec une note.</li>
      <li><b>Q77</b> 1,5σ : ${r("p. 1034")} parle d'un déréglage de ±1,5σ « non détectable » (convention DPMO) ; les courbes d'efficacité ${r("p. 817")} : n = 5, un décalage de 1σ échappe à un point environ 77 % du temps.</li>
      <li><b>Q86</b> Stock de sécurité : le délai fournisseur compte aussi en théorie ; les cours ne permettent pas de trancher.</li>
      <li>%R&R : les seuils varient selon la source. ${r("p. 471")} : &lt; 10 % souhaitable, 10-20 % acceptable, 20-30 % acceptable selon l'application et les coûts, &gt; 30 % à améliorer. ${r("p. 910")} : 10-20 % « limite ». Minitab ${r("p. 911")} : 10-30 % « limite ». Tous s'accordent sur &lt; 10 % bon et &gt; 30 % inacceptable.</li>
      <li>Exemple d'examen 2023, Q1 (Kano) : la réponse officielle est « catégoriser les fonctions du produit », comme la fiche ${r("p. 643")}. Les notes personnelles ${r("p. 54")} parlent d'« évaluer les attentes des clients ».</li>
      <li>Exemple d'examen 2023, Q4 (R&R) : le corrigé officiel répond « non capable » d'après « 85,26 % ». Or 85,26 = √(78,9² + 32,3²) est une valeur, pas un pourcentage ; rapportée à TV (344,13), elle donne environ 24,8 %, dans la zone 20-30 % ${r("(p. 471)")}. Le site garde la réponse officielle, avec une note.</li>
      <li>Exemple d'examen 2023, Q2 (répétabilité) : le corrigé officiel retient b. La définition complète de la norme ajoute pourtant « pendant un court intervalle de temps » (proposition a). Le site garde la réponse officielle, avec une note.</li>
      <li>Cp et Pp : ${r("p. 788")} calcule Cp avec la dispersion court terme et Pp avec la dispersion globale ; ${r("p. 1033")} calcule Cp avec la dispersion globale (« parfois nommé Pp »).</li>
      <li>CTQ : ${r("p. 433")} les classe dans les livrables de Définir, ${r("p. 543")} et ${r("p. 556")} dans ceux de Mesurer.</li>
      <li>Ratio signal/bruit : le cours écrit « réduire » ${r("(p. 518, 552)")} ; la méthode Taguchi cherche à l'augmenter.</li>
      <li>Seuil « capable » : 1,33 (ISO 9000) ou 1,66 (QS 9000) ${r("(p. 1033)")}.</li></ul>
    <h3>Thème officiel absent des cours</h3>
      <p>Le <b>COPIL</b> (comité de pilotage) figure dans la liste des thèmes de l'examen, mais le terme n'a pas été trouvé dans le texte des cours. Le site n'a donc ni question ni fiche dessus : à compléter avec votre formateur.</p>
    <h3>Sujets du corrigé non couverts par les cours</h3>
      <p>Double boîte, méthode périodique, PDP, CBN, PIC, données techniques, lot économique, Wilson, stock de sécurité et taux de service (Q15-17, 52-58, 86-90). Les cours ne font que les citer ${r("(p. 28, 650, 661, 672)")}. Ces questions sont gardées avec la mention « Non couvert par les cours » et la réponse du corrigé.</p>
    <h3>Explications reprises du corrigé</h3>
      <p>Pour Q40 (difficulté du SPC : l'adhésion des opérateurs), Q95 (postes en série et variabilité) et Q105 (addition des variances), je n'ai pas trouvé d'explication directe dans les cours : l'explication donnée suit le corrigé.</p>
    <h3>Questions [FIGURE]</h3>
      <p>Les figures des questions 5, 6, 7, 8, 9, 13, 14, 52 et 98 ont été fournies à part et sont intégrées. Les réponses du corrigé sont cohérentes avec les figures et avec les cours. La 52 (MRP) reste « non couverte par les cours ». Les questions 97 et 106 décrivent leur figure dans le texte. Les images des exemples d'examen Q5 et Q6 viennent du PDF d'exemple 2023.</p>
    <h3>Questions ajoutées</h3>
      <p>${Q.filter(q => q.src === "AJOUT").length} questions ont été écrites à partir des cours pour compléter l'examen blanc, surtout en Define et Improve. Chacune cite sa page source et porte l'étiquette « Ajoutée (cours) ». ${Q.filter(q => q.dur).length} d'entre elles, étiquetées « Difficile », sont volontairement plus dures que l'examen.</p></div>`;
  }

  // ---------- Routeur ----------
  function route() {
    const [page, arg] = (location.hash.slice(1) || "accueil").split("/");
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
    $("#nav").classList.remove("open");
    if (page !== "examen") clearInterval(tick);
    const pages = { accueil, questions: () => questions(arg), fiches: () => fiches(arg), entrainement: () => entrainement(arg), examen, erreurs, recherche: () => recherche(arg ? decodeURIComponent(arg) : ""), rapport, resultat: () => resultat(arg) };
    (pages[page] || accueil)();
    if (page !== "examen") window.scrollTo(0, 0);
  }
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
  window.addEventListener("hashchange", route);
  save();
  route();
})();
