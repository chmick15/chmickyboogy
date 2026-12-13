"use strict";
const DONE_KEY = "cbj_done";
const NOTES_KEY = "cbj_notes";
const CUSTOM_KEY = "cbj_custom_ex";
const SEANCE_KEY = "cbj_seance";

function loadJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

let done = new Set(loadJSON(DONE_KEY, []));
let notes = loadJSON(NOTES_KEY, {});
let custom = loadJSON(CUSTOM_KEY, {});

function persistDone() { saveJSON(DONE_KEY, Array.from(done)); }

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function allItems(module) {
  const base = []
    .concat(module.lecons.map(l => ({ id: l.id, type: "leçon" })))
    .concat(module.exercices.map(e => ({ id: e.id, type: "exercice" })))
    .concat(module.miniTests.map((t, i) => ({ id: module.id + "-t" + i, type: "mini-test" })));
  const extra = (custom[module.id] || []).map(c => ({ id: c.id, type: "exercice perso" }));
  return base.concat(extra);
}

function moduleProgress(module) {
  const items = allItems(module);
  const n = items.filter(i => done.has(i.id)).length;
  return { n: n, total: items.length, pct: items.length ? Math.round((n / items.length) * 100) : 0 };
}

function overallProgress() {
  let n = 0, total = 0;
  PHASE1.modules.forEach(m => { const p = moduleProgress(m); n += p.n; total += p.total; });
  return total ? Math.round((n / total) * 100) : 0;
}

function renderGlobalBar() {
  const pct = overallProgress();
  document.getElementById("global-pct").textContent = pct + " %";
  document.getElementById("global-bar").style.width = pct + "%";
}

function linkHtml(lien) {
  const ext = /^https?:/.test(lien.url);
  return '<a class="lien" href="' + esc(lien.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(lien.label) + "</a>";
}

function renderModule(module) {
  const p = moduleProgress(module);
  const h = [];
  h.push('<div class="card module" id="' + module.id + '">');
  h.push('<div class="mod-head"><h2>' + esc(module.num) + " — " + esc(module.titre) +
    '<span class="badge">Semaine ' + module.semaine + "</span></h2>" +
    '<div class="mod-prog"><span class="pct">' + p.n + "/" + p.total + "</span></div></div>");
  h.push('<div class="bar"><div style="width:' + p.pct + '%"></div></div>');
  h.push('<p class="objectif">' + esc(module.objectif) + "</p>");

  h.push('<h3>Leçons</h3>');
  module.lecons.forEach(l => {
    const isDone = done.has(l.id) ? " checked" : "";
    const noteVal = notes[l.id] || "";
    h.push('<div class="lecon">');
    h.push('<label class="chk"><input type="checkbox" data-id="' + l.id + '"' + isDone + "> <strong>" + esc(l.titre) + "</strong></label>");
    h.push('<p class="texte">' + esc(l.texte) + "</p>");
    if (l.points && l.points.length) {
      h.push('<p class="lbl">Points clés</p><ul class="pts">' + l.points.map(p => "<li>" + esc(p) + "</li>").join("") + "</ul>");
    }
    if (l.etapes && l.etapes.length) {
      h.push('<p class="lbl">Comment faire</p><ol class="pts">' + l.etapes.map(p => "<li>" + esc(p) + "</li>").join("") + "</ol>");
    }
    if (l.astuce) h.push('<p class="astuce">💡 ' + esc(l.astuce) + "</p>");
    h.push('<p class="lbl lbl-support">Supports (facultatifs)</p><div class="liens">' + l.liens.map(linkHtml).join("") + "</div>");
    h.push('<div class="note-zone"><button class="ghost note-btn" data-note="' + l.id + '">📝 ' +
      (noteVal ? "Note enregistrée" : "Prendre des notes") + "</button>" +
      '<textarea class="note" data-note="' + l.id + '" rows="3" style="display:' + (noteVal ? "block" : "none") + '">' +
      esc(noteVal) + "</textarea></div>");
    h.push("</div>");
  });

  h.push('<h3>Exercices</h3>');
  module.exercices.forEach(e => {
    h.push('<div class="exo"><label class="chk"><input type="checkbox" data-id="' + e.id + '"' +
      (done.has(e.id) ? " checked" : "") + "> <strong>" + esc(e.titre) + '</strong> <span class="duree">' +
      esc(e.duree) + '</span></label><p class="texte">' + esc(e.consigne) + '</p></div>');
  });

  (custom[module.id] || []).forEach(c => {
    h.push('<div class="exo perso"><label class="chk"><input type="checkbox" data-id="' + c.id + '"' +
      (done.has(c.id) ? " checked" : "") + "> <strong>" + esc(c.titre) + '</strong> <span class="duree">' +
      esc(c.duree) + '</span></label><p class="texte">' + esc(c.consigne) +
      '</p><button class="ghost del-btn" data-del="' + c.id + '" data-mod="' + module.id + '">✕ supprimer</button></div>');
  });

  h.push('<form class="add-exo" data-mod="' + module.id + '">');
  h.push('<div class="row"><input type="text" name="titre" placeholder="Nouvel exercice — titre" required style="flex:1;min-width:180px">' +
    '<input type="text" name="duree" placeholder="Durée (ex. 5 min)" style="width:110px"></div>');
  h.push('<input type="text" name="consigne" placeholder="Consigne (comment le faire)" style="width:100%;margin-top:8px" required>');
  h.push('<button type="submit" style="margin-top:8px">+ Ajouter cet exercice</button></form>');

  h.push('<h3>Mini-test (2 réussites d&apos;affilée)</h3>');
  module.miniTests.forEach((t, i) => {
    const id = module.id + "-t" + i;
    h.push('<label class="chk test"><input type="checkbox" data-id="' + id + '"' + (done.has(id) ? " checked" : "") + "> " + esc(t) + "</label>");
  });

  h.push('<p class="morceau">🎵 Morceau du module : <strong>' + esc(module.morceau) + "</strong></p>");
  h.push("</div>");
  return h.join("");
}

function renderAll() {
  const root = document.getElementById("modules");
  root.innerHTML = PHASE1.modules.map(renderModule).join("");
  renderGlobalBar();
  bindModuleEvents(root);
  renderSeance();
}

function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

let seance = loadJSON(SEANCE_KEY, null);
if (!seance || seance.date !== todayStr()) seance = { date: todayStr(), checks: [false, false, false, false, false] };

function currentModule() {
  for (const m of PHASE1.modules) {
    const p = moduleProgress(m);
    if (p.n < p.total) return m;
  }
  return PHASE1.modules[PHASE1.modules.length - 1];
}

function firstTodo(list) {
  const next = list.find(x => !done.has(x.id));
  return next || list[list.length - 1];
}

function renderSeance() {
  const m = currentModule();
  const lecon = firstTodo(m.lecons);
  const exo = firstTodo(m.exercices);
  const p = moduleProgress(m);
  const blocs = [
    { t: "Mise en route", d: "5 min", txt: "Accorde les 4 cordes (re-vérifie à la fin), règle sangle et posture. <a href=\"accordeur.html\">.accordeur local</a>" },
    { t: "\u00c9chauffement", d: "10 min", txt: "Routines des modules déjà vus, au m\u00e9tronome : croches régulières, notes à nommer. <a href=\"metronome.html\">.métronome local</a>" },
    { t: "Leçon", d: "15 min", txt: "Leçon du jour : <strong>" + esc(lecon.titre) + "</strong>. Lis le texte, les points clés, puis fais les étapes avec ta basse." },
    { t: "Application", d: "25 min", txt: "Exercice prioritaire : <strong>" + esc(exo.titre) + "</strong> (" + esc(exo.duree) + "). Puis le morceau du module : <strong>" + esc(m.morceau) + "</strong>." },
    { t: "Cl\u00f4ture", d: "5 min", txt: "Enregistre-toi 30 s, note UNE chose à corriger, coche ce qui est fait, inscrit la séance au <a href=\"suivi.html\">journal</a>." }
  ];
  const n = seance.checks.filter(Boolean).length;
  const h = [];
  h.push('<div class="card seance">');
  h.push('<div class="row" style="justify-content:space-between"><h2 style="margin:0">\u25b6 S\u00e9ance du jour</h2><span class="badge">' + n + "/5 \u00b7 60 min</span></div>");
  h.push('<p class="objectif">Bloc actuel : <a href="' + m.id + '"><strong>' + esc(m.num + " \u2014 " + m.titre) + "</strong></a> (" + p.n + "/" + p.total + " faits). C'est le premier module qui n'est pas termin\u00e9 — tout le reste attend son tour.</p>");
  blocs.forEach((b, i) => {
    const chk = seance.checks[i] ? " checked" : "";
    h.push('<label class="sblock' + chk + '"><input type="checkbox" data-sb="' + i + '"' + chk + '>' +
      '<span class="s-time">' + esc(b.d) + '</span><span class="s-body"><strong>' + esc(b.t) + '</strong> <span class="s-txt">' + b.txt + '</span></span></label>');
  });
  h.push('<p class="foot">Nouveau jour = nouveau panneau (tout se remet \u00e0 z\u00e9ro automatiquement). La le\u00e7on et l\'exercice affich\u00e9s suivent ta progression r\u00e9elle.</p>');
  h.push("</div>");
  const root = document.getElementById("seance-jour");
  root.innerHTML = h.join("");
  root.querySelectorAll("input[data-sb]").forEach(cb => {
    cb.addEventListener("change", () => {
      seance.checks[Number(cb.dataset.sb)] = cb.checked;
      saveJSON(SEANCE_KEY, seance);
      cb.closest(".sblock").classList.toggle("checked", cb.checked);
      const n2 = seance.checks.filter(Boolean).length;
      root.querySelector(".badge").textContent = n2 + "/5 \u00b7 60 min";
    });
  });
}

function bindModuleEvents(root) {
  root.querySelectorAll("input[type=checkbox][data-id]").forEach(cb => {
    cb.addEventListener("change", () => {
      if (cb.checked) done.add(cb.dataset.id); else done.delete(cb.dataset.id);
      persistDone();
      renderAll();
    });
  });
  root.querySelectorAll(".note-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const ta = root.querySelector('textarea[data-note="' + btn.dataset.note + '"]');
      ta.style.display = ta.style.display === "none" ? "block" : "none";
      ta.focus();
    });
  });
  root.querySelectorAll("textarea.note").forEach(ta => {
    ta.addEventListener("input", () => {
      notes[ta.dataset.note] = ta.value;
      saveJSON(NOTES_KEY, notes);
      const btn = root.querySelector('button[data-note="' + ta.dataset.note + '"]');
      btn.textContent = ta.value ? "📝 Note enregistrée" : "📝 Prendre des notes";
    });
  });
  root.querySelectorAll("form.add-exo").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const mod = form.dataset.mod;
      const ex = {
        id: "c-" + Date.now(),
        titre: form.titre.value.trim(),
        duree: form.duree.value.trim() || "—",
        consigne: form.consigne.value.trim()
      };
      if (!ex.titre || !ex.consigne) return;
      if (!custom[mod]) custom[mod] = [];
      custom[mod].push(ex);
      saveJSON(CUSTOM_KEY, custom);
      renderAll();
    });
  });
  root.querySelectorAll(".del-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const mod = btn.dataset.mod;
      custom[mod] = (custom[mod] || []).filter(c => c.id !== btn.dataset.del);
      done.delete(btn.dataset.del);
      persistDone();
      saveJSON(CUSTOM_KEY, custom);
      renderAll();
    });
  });
}

document.getElementById("titre-phase").textContent = PHASE1.titre;
document.getElementById("sous-titre").textContent = PHASE1.sousTitre;
renderAll();
