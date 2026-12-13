"use strict";
let ctx = null, current = null, volume = 0.7;

const STRINGS = [
  { name: "E", label: "E — corde grave", freq: 41.20 },
  { name: "A", label: "A", freq: 55.00 },
  { name: "D", label: "D", freq: 73.42 },
  { name: "G", label: "G — corde aiguë", freq: 98.00 }
];

const box = document.getElementById("strings");

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function stopTone() {
  if (!current) return;
  const c = getCtx();
  current.gain.gain.cancelScheduledValues(c.currentTime);
  current.gain.gain.setValueAtTime(current.gain.gain.value, c.currentTime);
  current.gain.gain.linearRampToValueAtTime(0, c.currentTime + 0.05);
  current.osc.stop(c.currentTime + 0.08);
  current = null;
  box.querySelectorAll("button").forEach(b => b.classList.remove("active"));
}

function playTone(freq, btn) {
  stopTone();
  const c = getCtx();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, c.currentTime);
  gain.gain.linearRampToValueAtTime(volume, c.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start();
  current = { osc, gain };
  btn.classList.add("active");
}

STRINGS.forEach(s => {
  const b = document.createElement("button");
  b.innerHTML = s.name + "<small>" + s.freq.toFixed(2) + " Hz</small>";
  b.addEventListener("click", () => {
    if (current && current.btn === b) { stopTone(); return; }
    playTone(s.freq, b);
    current.btn = b;
  });
  box.appendChild(b);
});

document.getElementById("stop").addEventListener("click", stopTone);
document.getElementById("vol").addEventListener("input", e => {
  volume = e.target.value / 100;
  if (current) current.gain.gain.linearRampToValueAtTime(volume, getCtx().currentTime + 0.05);
});
