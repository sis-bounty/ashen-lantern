// Ashen Lantern sound — tiny WebAudio synth, no files: card whooshes, hits, coins,
// a low spire drone under it all. Starts on the first user gesture; M mutes.

let ctx = null;
let muted = false;
let drone = null;

export function setMuted(value) {
  muted = value;
  if (drone) drone.gain.gain.value = muted ? 0 : 0.035;
}
export function isMuted() { return muted; }

function ensure() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  const gain = ctx.createGain(); gain.gain.value = muted ? 0 : 0.035; gain.connect(ctx.destination);
  const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = 55;
  const osc2 = ctx.createOscillator(); osc2.type = 'triangle'; osc2.frequency.value = 82.5;
  const g2 = ctx.createGain(); g2.gain.value = 0.5;
  osc.connect(gain); osc2.connect(g2); g2.connect(gain); osc.start(); osc2.start();
  drone = { gain };
  return ctx;
}

function tone(freq, dur, type = 'sine', vol = 0.16, slide = 0, delay = 0) {
  const ac = ensure(); if (!ac || muted) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator(); const gain = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain); gain.connect(ac.destination); osc.start(t); osc.stop(t + dur + 0.02);
}

function noise(dur, vol = 0.12, freq = 900, delay = 0) {
  const ac = ensure(); if (!ac || muted) return;
  const t = ac.currentTime + delay;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(); src.buffer = buffer;
  const filter = ac.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
  const gain = ac.createGain(); gain.gain.value = vol;
  src.connect(filter); filter.connect(gain); gain.connect(ac.destination); src.start(t);
}

export const sfx = {
  click: () => tone(660, 0.07, 'triangle', 0.1),
  card: () => { noise(0.16, 0.14, 1600); tone(440, 0.12, 'triangle', 0.08, 220); },
  hit: () => { noise(0.14, 0.2, 420); tone(150, 0.18, 'sawtooth', 0.14, -80); },
  hurt: () => { tone(220, 0.25, 'sawtooth', 0.15, -120); noise(0.18, 0.12, 300); },
  block: () => { tone(320, 0.14, 'square', 0.08); tone(480, 0.18, 'square', 0.06, 0, 0.05); },
  burn: () => noise(0.35, 0.14, 700),
  coin: () => { tone(990, 0.1, 'triangle', 0.12); tone(1320, 0.16, 'triangle', 0.12, 0, 0.07); },
  heal: () => { tone(523, 0.22, 'sine', 0.12); tone(784, 0.3, 'sine', 0.12, 0, 0.1); },
  power: () => { tone(392, 0.3, 'triangle', 0.13); tone(587, 0.34, 'triangle', 0.13, 0, 0.09); tone(784, 0.4, 'triangle', 0.13, 0, 0.18); },
  death: () => { tone(330, 0.5, 'sawtooth', 0.13, -200); noise(0.4, 0.1, 240, 0.05); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.42, 'triangle', 0.14, 0, i * 0.13)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.5, 'triangle', 0.13, 0, i * 0.16)),
  turn: () => tone(520, 0.1, 'triangle', 0.09, 130),
};
