"use strict";
try {
  const sessions = JSON.parse(localStorage.getItem("chmickyboogy_sessions")) || [];
  if (sessions.length) {
    const totalMin = sessions.reduce((n, s) => n + (s.minutes || 0), 0);
    const days = new Set(sessions.map(s => s.date));
    const d = new Date();
    const key = x => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
    if (!days.has(key(d))) d.setDate(d.getDate() - 1);
    let streak = 0;
    while (days.has(key(d))) { streak++; d.setDate(d.getDate() - 1); }
    document.getElementById("resume-txt").innerHTML =
      "<strong>" + streak + "</strong> jour(s) de chaîne · <strong>" + sessions.length +
      "</strong> séance(s) · <strong>" + totalMin + "</strong> minutes jouées. Continue.";
  }
} catch (e) { /* pas de données : résumé par défaut */ }
