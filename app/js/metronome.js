"use strict";
let ctx = null, master = null, timer = null;
let nextClickTime = 0, clickCount = 0, playing = false, taps = [];
let bpm = 80, beatsPerBar = 4, subdiv = 1, volume = 0.7;

const bpmInput = document.getElementById("bpm");
const bpmValue = document.getElementById("bpm-value");
const startBtn = document.getElementById("start");
const dotsBox = document.getElementById("beat-dots");

function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.connect(ctx.destination);
  }
  return ctx;
}

function clickSound(time, accent) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = accent ? 1500 : 1000;
  gain.gain.setValueAtTime(accent ? 0.9 * volume : 0.5 * volume, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);
  osc.connect(gain);
  gain.connect(master);
  osc.start(time);
  osc.stop(time + 0.08);
}

function drawDots() {
  dotsBox.innerHTML = "";
  for (let i = 0; i < beatsPerBar; i++) dotsBox.appendChild(document.createElement("span"));
}

function pulse(beat) {
  const dots = dotsBox.querySelectorAll("span");
  dots.forEach(d => d.classList.remove("on"));
  if (dots[beat]) dots[beat].classList.add("on");
}

function scheduler() {
  while (nextClickTime < ctx.currentTime + 0.12) {
    const interval = 60 / bpm / subdiv;
    const inBar = clickCount % (beatsPerBar * subdiv);
    clickSound(nextClickTime, inBar === 0);
    const delay = Math.max(0, (nextClickTime - ctx.currentTime) * 1000);
    const beat = Math.floor(inBar / subdiv);
    setTimeout(() => pulse(beat), delay);
    nextClickTime += interval;
    clickCount++;
  }
}

function start() {
  const c = getCtx();
  if (c.state === "suspended") c.resume();
  nextClickTime = c.currentTime + 0.05;
  clickCount = 0;
  playing = true;
  timer = setInterval(scheduler, 25);
  startBtn.textContent = "Stop";
}

function stop() {
  playing = false;
  clearInterval(timer);
  startBtn.textContent = "Démarrer";
  pulse(-1);
}

function setBpm(v) {
  bpm = Math.min(240, Math.max(30, Math.round(v)));
  bpmInput.value = bpm;
  bpmValue.innerHTML = bpm + ' <small style="font-size:1rem;color:#8fa0b0">BPM</small>';
}

bpmInput.addEventListener("input", () => setBpm(bpmInput.value));
document.getElementById("minus").addEventListener("click", () => setBpm(bpm - 5));
document.getElementById("plus").addEventListener("click", () => setBpm(bpm + 5));
document.getElementById("beats").addEventListener("change", e => { beatsPerBar = +e.target.value; drawDots(); });
document.getElementById("subdiv").addEventListener("change", e => { subdiv = +e.target.value; });
document.getElementById("vol").addEventListener("input", e => { volume = e.target.value / 100; });
document.getElementById("tap").addEventListener("click", () => {
  const now = performance.now();
  if (taps.length && now - taps[taps.length - 1] > 2000) taps = [];
  taps.push(now);
  if (taps.length > 6) taps.shift();
  if (taps.length >= 2) {
    let sum = 0;
    for (let i = 1; i < taps.length; i++) sum += taps[i] - taps[i - 1];
    setBpm(60000 / (sum / (taps.length - 1)));
  }
});
startBtn.addEventListener("click", () => (playing ? stop() : start()));
drawDots();
