"use strict";
const KEY = "chmickyboogy_sessions";

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function save(sessions) { localStorage.setItem(KEY, JSON.stringify(sessions)); }

function today() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function dayKey(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function streak(sessions) {
  const days = new Set(sessions.map(s => s.date));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let count = 0;
  while (days.has(dayKey(d))) { count++; d.setDate(d.getDate() - 1); }
  return count;
}

function render() {
  const sessions = load().slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  document.getElementById("st-stat").innerHTML = streak(sessions) + "<small> chaîne (jours)</small>";
  document.getElementById("total-stat").innerHTML = sessions.length + "<small> séances</small>";
  const totalMin = sessions.reduce((n, s) => n + (s.minutes || 0), 0);
  document.getElementById("min-stat").innerHTML = totalMin + "<small> minutes totales</small>";

  const chart = document.getElementById("chart");
  const labels = document.getElementById("chart-lbl");
  chart.innerHTML = "";
  labels.innerHTML = "";
  const max = Math.max(60, ...sessions.map(s => s.minutes || 0));
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    const day = sessions.filter(s => s.date === key);
    const min = day.reduce((n, s) => n + (s.minutes || 0), 0);
    const bar = document.createElement("div");
    bar.style.height = Math.max(2, Math.round((min / max) * 80)) + "px";
    bar.title = key + " : " + min + " min";
    chart.appendChild(bar);
    const lbl = document.createElement("span");
    lbl.textContent = d.getDate();
    labels.appendChild(lbl);
  }

  const list = document.getElementById("list");
  list.innerHTML = "<tr><th>Date</th><th>Min</th><th>Module</th><th>Note</th></tr>";
  sessions.slice(0, 10).forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td>" + s.date + "</td><td>" + s.minutes + "</td><td>" + s.module + "</td><td>" + (s.note || "") + "</td>";
    list.appendChild(tr);
  });
}

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const sessions = load();
  sessions.push({
    date: document.getElementById("date").value || today(),
    minutes: +document.getElementById("minutes").value,
    module: document.getElementById("module").value,
    note: document.getElementById("note").value.trim()
  });
  save(sessions);
  document.getElementById("note").value = "";
  render();
});

document.getElementById("export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(load(), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "chmickyboogy-suivi.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("import").addEventListener("click", () => document.getElementById("file").click());
document.getElementById("file").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (Array.isArray(data)) { save(data); render(); }
    } catch { alert("Fichier invalide"); }
  };
  reader.readAsText(file);
});

document.getElementById("date").value = today();
render();
