/**
 * Title-screen scene: a dark office desk at night. The lamp flickers and, every few
 * seconds, a pale figure runs past, stands in the doorway or appears in the window.
 */
const W = 960, H = 600;
const st = { last: 0, burst: 0, lamp: 1, nextBurst: 3, g: null, nextGhost: 4, order: 0 };
const R = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const hash = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

function figure(g, x, y, s, a, lean = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = a; g.fillStyle = '#d3dbe8';
  g.beginPath(); g.ellipse(0, -150, 13, 16, lean * 0.2, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-14, -134); g.lineTo(14, -134); g.lineTo(22 + lean * 10, -50); g.lineTo(-22 + lean * 10, -50); g.closePath(); g.fill();
  g.fillRect(-12 + lean * 10, -52, 9, 52); g.fillRect(3 + lean * 10, -52, 9, 52);
  g.fillRect(-31, -132, 8, 62 + lean * 8); g.fillRect(23, -132, 8, 62 - lean * 8);
  g.fillStyle = '#000'; g.fillRect(-7, -153, 4, 6); g.fillRect(3, -153, 4, 6);
  g.restore();
}

function scheduleGhost(t) {
  const types = ['run', 'door', 'window', 'behind'];
  st.g = { type: types[st.order++ % types.length], t0: t, dur: 1.1 };
  st.burst = 1.2;
  st.nextGhost = t + 5 + Math.random() * 5;
}

function scene(g, t) {
  // wall + floor
  const wall = g.createLinearGradient(0, 0, 0, 400); wall.addColorStop(0, '#0b0f1a'); wall.addColorStop(1, '#1a2132');
  g.fillStyle = wall; g.fillRect(0, 0, W, 400);
  // window with moon and skyline
  R(g, 56, 56, 212, 198, '#0a0e18'); R(g, 62, 62, 200, 186, '#101a3a');
  g.fillStyle = '#dfe6f5'; g.beginPath(); g.arc(215, 105, 17, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { const bx = 62 + i * 23, bh = 40 + hash(i) * 70; R(g, bx, 248 - bh, 20, bh, '#070b16');
    for (let k = 0; k < 4; k++) if (hash(i * 7 + k + Math.floor(t / 3)) > 0.7) R(g, bx + 4 + (k % 2) * 8, 248 - bh + 8 + (k >> 1) * 14, 4, 5, '#e8c46a'); }
  R(g, 160, 58, 4, 194, '#0a0e18'); R(g, 58, 150, 208, 4, '#0a0e18');
  // door + green exit sign
  R(g, 750, 96, 140, 300, '#1b1410'); R(g, 760, 106, 120, 290, '#241a14'); R(g, 856, 250, 8, 8, '#b89a5a'); R(g, 750, 392, 140, 5, '#c9b27055');
  R(g, 790, 62, 60, 22, '#04100a'); g.fillStyle = hash(Math.floor(t * 9)) > 0.15 ? '#27d46b' : '#0d3a1f'; g.font = '700 14px monospace'; g.fillText('EXIT', 805, 78);
  // wall clock
  g.fillStyle = '#d9d4c8'; g.beginPath(); g.arc(480, 96, 26, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 3; g.beginPath(); g.moveTo(480, 96); g.lineTo(480, 78); g.moveTo(480, 96); g.lineTo(492, 106); g.stroke();
  // desk
  const desk = g.createLinearGradient(0, 400, 0, H); desk.addColorStop(0, '#5a3d27'); desk.addColorStop(1, '#2d1c10');
  g.fillStyle = desk; g.beginPath(); g.moveTo(0, 420); g.lineTo(W, 420); g.lineTo(W, H); g.lineTo(0, H); g.fill(); R(g, 0, 414, W, 8, '#7a5535');
  // monitor
  R(g, 330, 180, 300, 190, '#07080c'); R(g, 342, 192, 276, 166, '#0b1a22'); R(g, 462, 370, 36, 40, '#0c0d12'); R(g, 420, 404, 120, 12, '#0c0d12');
  const n = Math.floor(t * 3);
  for (let i = 0; i < 9; i++) R(g, 356, 206 + i * 16, 40 + hash(n + i * 3) * 190, 5, i === 3 ? '#e0584f' : '#3d9aa8');
  if (hash(n * 2) > 0.8) R(g, 342, 192 + hash(n) * 150, 276, 6, '#9fe6ef');
  // keyboard, mug, papers
  R(g, 350, 470, 260, 44, '#16171d'); for (let i = 0; i < 4; i++) R(g, 356, 476 + i * 9, 248, 5, '#2a2c36');
  g.fillStyle = '#e8e8e8'; g.beginPath(); g.ellipse(690, 488, 26, 10, 0, 0, 7); g.fill(); R(g, 664, 470, 52, 20, '#e8e8e8'); R(g, 666, 472, 48, 6, '#3a2418');
  [[730, 470, -.2, 130], [800, 500, .15, 120], [90, 480, .1, 140], [210, 520, -.12, 120], [640, 540, .3, 110]].forEach(([x, y, r, w]) => {
    g.save(); g.translate(x, y); g.rotate(r); R(g, 0, 0, w, 74, '#e7e1d2'); for (let k = 0; k < 6; k++) R(g, 10, 12 + k * 10, w - 30 - (k % 3) * 14, 2, '#8a8576'); g.restore(); });
  R(g, 160, 430, 12, 90, '#15161b');  // lamp pole
  g.fillStyle = '#15161b'; g.beginPath(); g.moveTo(166, 430); g.lineTo(236, 322); g.lineTo(246, 328); g.lineTo(176, 436); g.fill();
  g.beginPath(); g.moveTo(214, 318); g.lineTo(292, 318); g.lineTo(270, 352); g.lineTo(236, 352); g.fill();
}

export function draw(g, t) {
  const dt = Math.min(0.1, t - st.last || 0); st.last = t;
  if (!st.g && t >= st.nextGhost) scheduleGhost(t);
  if (st.burst > 0) { st.burst -= dt; st.lamp = Math.random() < 0.5 ? 0.06 : 1; }
  else { st.lamp = 0.9 + 0.08 * Math.sin(t * 40); if (t > st.nextBurst) { st.burst = 0.15 + Math.random() * 0.4; st.nextBurst = t + 1.5 + Math.random() * 3; } }
  scene(g, t);
  // darkness, then warm lamp light
  g.fillStyle = 'rgba(2,3,9,' + (0.52 + (1 - st.lamp) * 0.42) + ')'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter';
  const lg = g.createRadialGradient(256, 350, 10, 256, 420, 330); lg.addColorStop(0, 'rgba(255,200,120,' + 0.55 * st.lamp + ')'); lg.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = lg; g.fillRect(0, 150, 700, 450);
  const mg = g.createRadialGradient(480, 280, 20, 480, 300, 260); mg.addColorStop(0, 'rgba(60,170,190,.22)'); mg.addColorStop(1, 'rgba(60,170,190,0)');
  g.fillStyle = mg; g.fillRect(200, 100, 560, 420);
  g.globalCompositeOperation = 'source-over';
  // the figure
  const e = st.g;
  if (e) {
    const p = (t - e.t0) / e.dur; if (p >= 1) st.g = null;
    else {
      const a = (0.25 + 0.7 * (1 - st.lamp)) * (Math.random() < 0.12 ? 0.3 : 1);
      if (e.type === 'run') for (let k = 0; k < 4; k++) figure(g, -60 + (p - k * 0.03) * 1100, 398, 0.85, a * (1 - k * 0.22), 1);
      else if (e.type === 'door') figure(g, 820, 396, 0.95, a * Math.min(1, p * 6) * (1 - Math.max(0, p - 0.8) * 5), 0);
      else if (e.type === 'window') figure(g, 164, 252, 0.75, a * (p < 0.85 ? 1 : 0), 0);
      else figure(g, 480, 372, 0.9, a * (p < 0.6 ? 1 : 0), 0);
    }
  }
  // vignette + film grain
  const v = g.createRadialGradient(480, 300, 230, 480, 300, 640); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,' + Math.random() * 0.07 + ')'; g.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
}
