/* Drawing for the ten LUGHA arcade cabinets. The rules live in arcade-engine.mjs (and are re-checked by the server);
   this file only turns a board into pictures. Everything is drawn from interpolated positions, so movement is smooth. */

export const T = 64, COLS = 11, ROWS = 7, W = COLS * T, H = ROWS * T;
export const OPT = ['#2f9bff', '#ff4f93', '#2fbf6a', '#ff9f1c'];
const TAU = Math.PI * 2;
const px = p => [p[0] * T + T / 2, p[1] * T + T / 2];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const isAr = s => /[؀-ۿ]/.test(s);

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function lin(ctx, x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function ball(ctx, x, y, r, c1, c2) { const g = ctx.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
function halo(ctx, x, y, r, color, a = .55) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
function shade(ctx, x, y, w, a = .28) { ctx.fillStyle = `rgba(10,8,30,${a})`; ctx.beginPath(); ctx.ellipse(x, y, w, w * .32, 0, 0, TAU); ctx.fill(); }
function star(ctx, x, y, r, rot, fill) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, d = i % 2 ? r * .45 : r; ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d); } ctx.closePath(); ctx.fill(); ctx.restore(); }
function sky(ctx, a, b) { ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, a], [1, b]]); ctx.fillRect(0, 0, W, H); }
function cloud(ctx, x, y, s, a = .85) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fff'; [[0, 0, 26], [24, 6, 20], [-24, 8, 18], [46, 12, 14]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }); ctx.restore(); }
function palm(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t / 900 + x) * .03); ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(6 * s, -40 * s, -2 * s, -78 * s); ctx.stroke(); ctx.translate(-2 * s, -78 * s); [[-1, .2], [-1, -.3], [1, .2], [1, -.3], [0, -.8]].forEach(([d, a], i) => { ctx.save(); ctx.rotate(a * d + (d ? 0 : 0)); ctx.fillStyle = i % 2 ? '#2f9e5b' : '#38b26a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(d * 30 * s, -26 * s, d * 56 * s, 4 * s); ctx.quadraticCurveTo(d * 28 * s, -8 * s, 0, 0); ctx.fill(); ctx.restore(); }); ctx.restore(); }

/* A word bubble. Each answer is drawn on its target, colour-coded A to D like the answer list under the game. */
export function pill(ctx, x, y, label, i, { scale = 1, t = 0, maxW = T * 2.1, bob = true } = {}) {
 const text = String(label || ''); if (!text) return;
 ctx.save(); ctx.scale(1, 1);
 let size = 24; const font = s => `700 ${s}px "Noto Naskh Arabic","Segoe UI",system-ui,sans-serif`;
 ctx.font = font(size); let w = ctx.measureText(text).width; const room = maxW - 44;
 if (w > room) { size = Math.max(12, Math.floor(size * room / w)); ctx.font = font(size); w = ctx.measureText(text).width; }
 const bw = Math.max(58, w + 46), bh = 38;
 /* keep the bubble inside the picture */
 x = clamp(x, bw * scale / 2 + 6, W - bw * scale / 2 - 6); y = clamp(y, 26, H - 26);
 ctx.translate(x, y + (bob ? Math.sin(t / 420 + i * 1.7) * 2.5 : 0)); ctx.scale(scale, scale);
 ctx.fillStyle = 'rgba(8,6,28,.3)'; rr(ctx, -bw / 2 + 2, -bh / 2 + 5, bw, bh, 19); ctx.fill();
 ctx.fillStyle = '#fff'; rr(ctx, -bw / 2, -bh / 2, bw, bh, 19); ctx.fill();
 ctx.lineWidth = 3.5; ctx.strokeStyle = OPT[i % 4]; ctx.stroke();
 ctx.fillStyle = OPT[i % 4]; ctx.beginPath(); ctx.arc(-bw / 2 + 18, 0, 11.5, 0, TAU); ctx.fill();
 ctx.fillStyle = '#fff'; ctx.font = '800 14px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr'; ctx.fillText('ABCD'[i % 4], -bw / 2 + 18, 1);
 ctx.fillStyle = '#1d1535'; ctx.font = font(size); ctx.direction = isAr(text) ? 'rtl' : 'ltr'; ctx.fillText(text, 12, 1.5);
 ctx.restore();
}

/* ---------- characters and props ---------- */
function runner(ctx, x, y, s, t, pose, sx = 0) {
 const bob = pose === 'slide' ? 0 : Math.sin(t / 110) * 2 * s, leg = Math.sin(t / 95) * 7 * s;
 ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
 if (pose === 'jump') { shade(ctx, 0, 34, 14, .2); } else shade(ctx, 0, 30, 15, .3);
 if (pose === 'slide') { ctx.rotate(-1.2); ctx.translate(0, 8); }
 ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-6, 14); ctx.lineTo(-6 + leg, 30); ctx.moveTo(6, 14); ctx.lineTo(6 - leg, 30); ctx.stroke();
 ctx.fillStyle = '#e63b8a'; ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-17 - sx * 4, -22 + Math.sin(t / 80) * 3); ctx.lineTo(-6, -14); ctx.fill();
 ctx.fillStyle = lin(ctx, 0, -12, 0, 18, [[0, '#ffd23f'], [1, '#f08a3c']]); rr(ctx, -12, -12, 24, 30, 9); ctx.fill();
 ball(ctx, 0, -20, 12, '#ffe0b8', '#d99a63'); ctx.fillStyle = '#2b2140'; ctx.beginPath(); ctx.arc(-4, -21, 1.9, 0, TAU); ctx.arc(4, -21, 1.9, 0, TAU); ctx.fill();
 ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-12, -26); ctx.quadraticCurveTo(0, -40, 12, -26); ctx.quadraticCurveTo(0, -30, -12, -26); ctx.fill();
 if (pose === 'jump') { ctx.strokeStyle = '#ffe0b8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-20, -18); ctx.moveTo(12, -6); ctx.lineTo(20, -18); ctx.stroke(); }
 ctx.restore();
}
function hopper(ctx, x, y, t, up = 0) {
 ctx.save(); ctx.translate(x, y - up); shade(ctx, 0, 24 + up, 14, .26 - up / 200);
 ball(ctx, 0, 6, 16, '#ffb35c', '#e0761c'); ball(ctx, 0, -8, 14, '#ffc47d', '#e0761c');
 ctx.fillStyle = '#ee8f33'; ctx.beginPath(); ctx.moveTo(-11, -16); ctx.lineTo(-16, -33); ctx.lineTo(-3, -21); ctx.moveTo(11, -16); ctx.lineTo(16, -33); ctx.lineTo(3, -21); ctx.fill();
 ctx.fillStyle = '#fff6e6'; ctx.beginPath(); ctx.ellipse(0, -2, 8, 6, 0, 0, TAU); ctx.fill();
 ctx.fillStyle = '#2b2140'; ctx.beginPath(); ctx.arc(-5.5, -10, 2.6, 0, TAU); ctx.arc(5.5, -10, 2.6, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(0, -3, 2.2, 0, TAU); ctx.fill();
 ctx.restore();
}
function car(ctx, x, y, color, angle = 0, s = 1) {
 ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(s, s); shade(ctx, 0, 6, 26, .3);
 ctx.fillStyle = '#17141f'; [[-16, -13], [-16, 11], [14, -13], [14, 11]].forEach(([a, b]) => { rr(ctx, a - 6, b - 3.5, 12, 7, 3); ctx.fill(); });
 ctx.fillStyle = lin(ctx, 0, -15, 0, 15, [[0, '#fff'], [.25, color], [1, color]]); rr(ctx, -27, -13, 54, 26, 9); ctx.fill();
 ctx.fillStyle = 'rgba(20,24,60,.85)'; rr(ctx, -9, -10, 20, 20, 6); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, -6, -8, 6, 9, 3); ctx.fill();
 ctx.fillStyle = '#fff3b8'; ctx.beginPath(); ctx.arc(25, -8, 3, 0, TAU); ctx.arc(25, 8, 3, 0, TAU); ctx.fill();
 ctx.restore();
}
function carTop(ctx, x, y, color, s = 1, flame = false, t = 0) {
 ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shade(ctx, 0, 24, 18, .3);
 ctx.fillStyle = '#17141f'; [[-13, -16], [13, -16], [-13, 14], [13, 14]].forEach(([a, b]) => { rr(ctx, a - 4, b - 7, 8, 14, 3); ctx.fill(); });
 ctx.fillStyle = lin(ctx, -14, 0, 14, 0, [[0, '#fff'], [.3, color], [1, color]]); rr(ctx, -13, -28, 26, 56, 10); ctx.fill();
 ctx.fillStyle = 'rgba(20,24,60,.85)'; rr(ctx, -8, -12, 16, 16, 5); ctx.fill();
 ctx.fillStyle = '#fff3b8'; ctx.beginPath(); ctx.arc(-8, -26, 2.6, 0, TAU); ctx.arc(8, -26, 2.6, 0, TAU); ctx.fill();
 if (flame) { ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(-6, 28); ctx.lineTo(0, 40 + Math.sin(t / 50) * 6); ctx.lineTo(6, 28); ctx.fill(); }
 ctx.restore();
}
function ship(ctx, x, y, t, s = 1) {
 ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shade(ctx, 0, 30, 18, .22);
 ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(-6, 16); ctx.lineTo(0, 30 + Math.sin(t / 40) * 5); ctx.lineTo(6, 16); ctx.fill();
 ctx.fillStyle = lin(ctx, -22, 0, 22, 0, [[0, '#9fb4e8'], [.5, '#f3f7ff'], [1, '#7f93d4']]); ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(10, -4); ctx.lineTo(26, 14); ctx.lineTo(8, 12); ctx.lineTo(0, 18); ctx.lineTo(-8, 12); ctx.lineTo(-26, 14); ctx.lineTo(-10, -4); ctx.closePath(); ctx.fill();
 ball(ctx, 0, -4, 7, '#c6f3ff', '#2a88c7'); ctx.fillStyle = '#ff4f93'; ctx.beginPath(); ctx.moveTo(-26, 14); ctx.lineTo(-20, 4); ctx.lineTo(-14, 13); ctx.moveTo(26, 14); ctx.lineTo(20, 4); ctx.lineTo(14, 13); ctx.fill();
 ctx.restore();
}
function ufo(ctx, x, y, t, i) {
 ctx.save(); ctx.translate(x, y + Math.sin(t / 300 + i) * 3);
 ctx.fillStyle = 'rgba(120,255,255,.14)'; ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(-30, 44); ctx.lineTo(30, 44); ctx.lineTo(14, 10); ctx.fill();
 ctx.fillStyle = lin(ctx, 0, -10, 0, 12, [[0, '#dfe6ff'], [1, '#6f7ac9']]); ctx.beginPath(); ctx.ellipse(0, 4, 32, 11, 0, 0, TAU); ctx.fill();
 ball(ctx, 0, -4, 15, 'rgba(190,250,255,.95)', 'rgba(70,160,230,.8)');
 for (let k = -2; k <= 2; k++) { ctx.fillStyle = (Math.floor(t / 180) + k) % 2 ? '#ffd23f' : '#ff4f93'; ctx.beginPath(); ctx.arc(k * 11, 6, 2.6, 0, TAU); ctx.fill(); }
 ctx.restore();
}
function rock(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shade(ctx, 0, 14, 18, .3); ctx.fillStyle = lin(ctx, -18, -14, 18, 14, [[0, '#cfa77a'], [1, '#6e4a2e']]); ctx.beginPath(); ctx.moveTo(-20, 12); ctx.lineTo(-14, -8); ctx.lineTo(-2, -16); ctx.lineTo(12, -10); ctx.lineTo(22, 12); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(60,30,10,.35)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
function pedestal(ctx, x, y, w = 52) { ctx.fillStyle = 'rgba(8,6,28,.25)'; rr(ctx, x - w / 2 + 3, y + 8, w, 14, 5); ctx.fill(); ctx.fillStyle = lin(ctx, 0, y, 0, y + 22, [[0, '#e8d6b0'], [1, '#a58a5c']]); rr(ctx, x - w / 2, y + 2, w, 20, 5); ctx.fill(); ctx.fillStyle = '#f7ead0'; rr(ctx, x - w / 2 - 4, y - 4, w + 8, 9, 4); ctx.fill(); }

/* ---------- the ten scenes ---------- */
const SCENES = {
 maze(ctx, v) {
  const { board, now: t } = v;
  ctx.fillStyle = lin(ctx, 0, 0, W, H, [[0, '#0a1030'], [1, '#1d1050']]); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(160,190,255,${.25 + .25 * Math.sin(t / 700 + i)})`; ctx.fillRect((i * 97) % W, (i * 53) % H, 2, 2); }
  board.map.forEach((row, y) => [...row].forEach((c, x) => {
   const l = x * T, tp = y * T;
   if (c === '#') {
    ctx.save(); ctx.shadowColor = '#5b8cff'; ctx.shadowBlur = 12; rr(ctx, l + 6, tp + 6, T - 12, T - 12, 13); ctx.fillStyle = '#15216e'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#78a2ff'; ctx.stroke(); ctx.restore();
    rr(ctx, l + 16, tp + 16, T - 32, T - 32, 7); ctx.strokeStyle = '#3c5bd1'; ctx.lineWidth = 2; ctx.stroke();
   } else if (!board.dots.has(y * COLS + x)) { halo(ctx, l + T / 2, tp + T / 2, 9, '#ffe9a8', .5); ctx.fillStyle = '#ffeab0'; ctx.beginPath(); ctx.arc(l + T / 2, tp + T / 2, 3.2, 0, TAU); ctx.fill(); }
  }));
  board.targets.forEach((_, i) => { const [x, y] = px(board.targets[i]); halo(ctx, x, y, 46, OPT[i], .55); ctx.save(); ctx.translate(x, y + Math.sin(t / 300 + i) * 2); ctx.rotate(Math.PI / 4); ctx.fillStyle = lin(ctx, -14, -14, 14, 14, [[0, '#fff'], [1, OPT[i]]]); rr(ctx, -13, -13, 26, 26, 6); ctx.fill(); ctx.restore(); pill(ctx, x, y + (y < H / 2 ? 38 : -38), v.labels[i], i, { t, maxW: T * 1.9 }); });
  if (!board.orbUsed) { const [x, y] = px(board.orb), r = 11 + Math.sin(t / 220) * 3; halo(ctx, x, y, 34, '#7df9ff', .6); ball(ctx, x, y, r, '#eaffff', '#0aa3d4'); }
  if (!board.assist) { const [x, y] = v.enemy ? px(v.enemy) : px(board.enemy), [ex, ey] = px(v.p), look = Math.atan2(ey - y, ex - x);
   ctx.save(); ctx.translate(x, y + Math.sin(t / 160) * 2); shade(ctx, 0, 26, 20, .3);
   ctx.fillStyle = lin(ctx, 0, -22, 0, 22, [[0, '#ff8a5c'], [1, '#c92f3a']]); ctx.beginPath(); ctx.arc(0, -3, 22, Math.PI, 0); ctx.lineTo(22, 22); for (let k = 0; k < 4; k++) ctx.lineTo(22 - (k + .5) * 11, 14 + (k % 2 ? 0 : 8)); ctx.lineTo(-22, 22); ctx.closePath(); ctx.fill();
   [-8, 8].forEach(dx => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(dx, -6, 6, 7.5, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#1d1535'; ctx.beginPath(); ctx.arc(dx + Math.cos(look) * 2.6, -6 + Math.sin(look) * 2.6, 3.2, 0, TAU); ctx.fill(); });
   ctx.restore(); }
  const [x, y] = px(v.p), face = { e: 0, s: Math.PI / 2, w: Math.PI, n: -Math.PI / 2 }[board.direction] || 0;
  if (board.shield) { halo(ctx, x, y, 40, '#8ff3ff', .7); ctx.strokeStyle = 'rgba(160,250,255,.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 27 + Math.sin(t / 90) * 1.5, 0, TAU); ctx.stroke(); }
  ctx.save(); ctx.translate(x, y); shade(ctx, 0, 24, 18, .3); ctx.rotate(face); const bite = .06 + .3 * Math.abs(Math.sin(t / 95 * (v.moving ? 1 : .3)));
  ctx.fillStyle = lin(ctx, -20, -20, 18, 20, [[0, '#ffe9a8'], [1, '#e9902f']]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 22, bite, TAU - bite); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2a1f'; ctx.beginPath(); ctx.arc(3, -11, 3, 0, TAU); ctx.fill(); ctx.restore();
 },

 dash(ctx, v) {
  const { board, now: t } = v, off = (t * .14) % T;
  sky(ctx, '#ffd9a0', '#ffb27a'); halo(ctx, W * .5, 50, 150, '#fff2b8', .8); ball(ctx, W * .5, 44, 34, '#fff7cf', '#ffd35a');
  ctx.fillStyle = '#e9a860'; ctx.beginPath(); ctx.moveTo(0, 130); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 100 + Math.sin(x / 90) * 22); ctx.lineTo(W, 140); ctx.lineTo(0, 140); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 130, 0, H, [[0, '#f0bf7e'], [1, '#d99a55']]); ctx.fillRect(0, 130, W, H);
  for (const sx of [.45 * T, W - .45 * T]) for (let k = -1; k < 7; k++) { const y = k * 110 + off * 1.7; if (k % 2) rock(ctx, sx, y, .6); else palm(ctx, sx, y + 40, .6, t); }
  ctx.fillStyle = lin(ctx, 0, 0, W, 0, [[0, '#7a5a3a'], [.5, '#8c6a46'], [1, '#7a5a3a']]); ctx.beginPath(); ctx.moveTo(1.1 * T, H); ctx.lineTo(1.9 * T, 130); ctx.lineTo(W - 1.9 * T, 130); ctx.lineTo(W - 1.1 * T, H); ctx.fill();
  ctx.strokeStyle = 'rgba(255,238,200,.75)'; ctx.lineWidth = 4; ctx.setLineDash([22, 24]); ctx.lineDashOffset = -off * 2;
  [4, 7].forEach(c => { ctx.beginPath(); ctx.moveTo(c * T + (c - 5.5) * .5 * T * .3, 130); ctx.lineTo(c * T + (c - 5.5) * T * .35, H); ctx.stroke(); }); ctx.setLineDash([]);
  const lane = i => [2.5, 5.5, 8.5][i] * T, depth = y => .8 + .35 * (y / 6), ys = y => 150 + y * 56;
  board.targets.forEach((_, i) => { const [, gy] = v.targets[i] || board.targets[i], s = depth(gy), x = lane(i), y = ys(gy); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#6b4a2a'; rr(ctx, -52, -64, 14, 64, 4); ctx.fill(); rr(ctx, 38, -64, 14, 64, 4); ctx.fill(); ctx.fillStyle = lin(ctx, -52, 0, 52, 0, [[0, '#e63b8a'], [1, '#fdb913']]); rr(ctx, -58, -76, 116, 20, 9); ctx.fill(); ctx.restore(); pill(ctx, x, y - 66 * s, v.labels[i], i, { scale: Math.max(1, s), t, bob: false, maxW: T * 2.7 }); });
  (v.hazards || []).forEach(([hx, hy]) => { const x = hx * T + T / 2, s = depth(hy), y = ys(hy); if (board.position % 2) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#6b4a2a'; rr(ctx, -44, -30, 10, 46, 3); ctx.fill(); rr(ctx, 34, -30, 10, 46, 3); ctx.fill(); ctx.fillStyle = lin(ctx, 0, -34, 0, -20, [[0, '#ffd23f'], [1, '#e8590c']]); rr(ctx, -50, -36, 100, 14, 4); ctx.fill(); ctx.restore(); } else rock(ctx, x, y, s * 1.25); });
  const pose = board.pose === 'n' && board.tick < board.poseUntil ? 'jump' : board.pose === 's' && board.tick < board.poseUntil ? 'slide' : 'run';
  runner(ctx, v.p[0] * T + T / 2, v.p[1] * T + (pose === 'jump' ? -10 : 8), 1.15, t, pose);
 },

 invaders(ctx, v) {
  const { board, now: t } = v;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#050722'], [.6, '#16154d'], [1, '#2b1b66']]); ctx.fillRect(0, 0, W, H);
  halo(ctx, W * .75, H * .3, 190, '#6c3bd1', .35); halo(ctx, W * .2, H * .6, 150, '#1b78d6', .28);
  for (let i = 0; i < 70; i++) { const sp = .02 + (i % 3) * .02, y = ((i * 61) % H + t * sp * 1) % H; ctx.fillStyle = `rgba(210,225,255,${.35 + (i % 4) * .14})`; ctx.fillRect((i * 137) % W, y, 1.5 + (i % 3), 1.5 + (i % 3)); }
  (v.hazards || []).forEach(p => { const [x, y] = px(p); halo(ctx, x, y - 14, 34, '#ff9a3c', .5); ball(ctx, x, y, 17, '#c9a27a', '#5b3b27'); ctx.fillStyle = 'rgba(0,0,0,.25)'; [[-5, -4, 4], [6, 5, 3]].forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(x + a, y + b, r, 0, TAU); ctx.fill(); }); });
  board.targets.forEach((_, i) => { const [x, y] = px(v.targets[i] || board.targets[i]); ufo(ctx, x, y, t, i); pill(ctx, x, y + 52, v.labels[i], i, { t, maxW: T * 1.9 }); });
  if (v.projectile) { const [x, y] = px(v.projectile); halo(ctx, x, y, 28, '#9ff', .8); ctx.fillStyle = '#e8ffff'; rr(ctx, x - 3, y - 14, 6, 28, 3); ctx.fill(); star(ctx, x, y - 14, 9, t / 120, '#fff7a8'); }
  const [x, y] = px(v.p); ship(ctx, x, y + 4, t);
 },

 snake(ctx, v) {
  const { board, now: t } = v;
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { ctx.fillStyle = (x + y) % 2 ? '#93d35e' : '#86c955'; ctx.fillRect(x * T, y * T, T, T); }
  board.map.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '#') return; const l = x * T, tp = y * T; shade(ctx, l + T / 2, tp + T - 8, 26, .25); ctx.fillStyle = lin(ctx, 0, tp, 0, tp + T, [[0, '#6fbf4a'], [1, '#2f7d32']]); rr(ctx, l + 5, tp + 5, T - 10, T - 12, 16); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; rr(ctx, l + 12, tp + 10, T - 30, 12, 6); ctx.fill(); }));
  const fruit = ['#ff5a5a', '#ffd23f', '#ff9f1c', '#c77dff'];
  board.targets.forEach((_, i) => { const [x, y] = px(board.targets[i]); halo(ctx, x, y, 38, '#fff6c8', .5); shade(ctx, x, y + 20, 16, .3); ball(ctx, x, y + 2 + Math.sin(t / 260 + i) * 2, 17, '#ffffff', fruit[i % 4]); ctx.strokeStyle = '#5b3b1d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.lineTo(x + 3, y - 22); ctx.stroke(); ctx.fillStyle = '#3fb34f'; ctx.beginPath(); ctx.ellipse(x + 9, y - 20, 8, 4, -.5, 0, TAU); ctx.fill(); pill(ctx, x, y - 42 < 24 ? y + 44 : y - 42, v.labels[i], i, { t, maxW: T * 1.9 }); });
  const pts = [v.p, ...(v.trail || [])].map(px);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (pts.length > 1) { ctx.strokeStyle = '#1f6b3d'; ctx.lineWidth = 34; ctx.beginPath(); pts.forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.strokeStyle = lin(ctx, 0, 0, W, H, [[0, '#7ee081'], [1, '#2bb673']]); ctx.lineWidth = 27; ctx.beginPath(); pts.forEach(([x, y], k) => k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); pts.slice(1).forEach(([x, y], k) => { ctx.fillStyle = k % 2 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.1)'; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill(); }); }
  const [x, y] = pts[0], ang = { e: 0, s: Math.PI / 2, w: Math.PI, n: -Math.PI / 2 }[board.direction] || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); shade(ctx, 0, 22, 18, .25);
  if (Math.floor(t / 400) % 3 === 0) { ctx.strokeStyle = '#ff3d71'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(32, 0); ctx.lineTo(37, -5); ctx.moveTo(32, 0); ctx.lineTo(37, 5); ctx.stroke(); }
  ball(ctx, 0, 0, 21, '#a6f2a0', '#26a65b'); [-9, 9].forEach(d => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(7, d, 6.5, 0, TAU); ctx.fill(); ctx.fillStyle = '#1d1535'; ctx.beginPath(); ctx.arc(9, d, 3.2, 0, TAU); ctx.fill(); });
  ctx.restore();
 },

 blocks(ctx, v) {
  const { board, now: t } = v;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#2a3b66'], [1, '#17203d']]); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(140,170,255,.1)'; ctx.lineWidth = 1; for (let x = 0; x <= W; x += T) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y <= H; y += T) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const col = Math.round(v.p[0]);
  ctx.fillStyle = 'rgba(120,200,255,.12)'; ctx.fillRect(col * T, 0, T, H);
  board.targets.forEach((_, i) => { const [x] = px(board.targets[i]), top = 5.15 * T; ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, x - 40, top, 80, 1.85 * T - 4, 10); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OPT[i]; ctx.setLineDash([10, 7]); rr(ctx, x - 40, top, 80, 1.85 * T - 4, 10); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = OPT[i]; ctx.globalAlpha = .18 + .1 * Math.sin(t / 300 + i); rr(ctx, x - 38, top + 2, 76, 1.85 * T - 8, 9); ctx.fill(); ctx.globalAlpha = 1; pill(ctx, x, 6.1 * T, v.labels[i], i, { t, maxW: T * 1.9, bob: false }); });
  const [x, y] = px(v.p), horizontal = !board.rotated, w = horizontal ? 74 : 40, h = horizontal ? 40 : 74;
  const gy = 4.2 * T; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.setLineDash([6, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x, gy); ctx.stroke(); ctx.setLineDash([]);
  halo(ctx, x, y, 70, '#7fd8ff', .4); shade(ctx, x, y + h / 2 + 8, w / 2, .3);
  ctx.fillStyle = lin(ctx, x, y - h / 2, x, y + h / 2, [[0, '#bff3ff'], [1, '#2a7fc7']]); rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#e9fbff'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.55)'; [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(x + a * w * .8, y + b * h * .8, 3.5, 0, TAU); ctx.fill(); });
 },

 cross(ctx, v) {
  const { board, now: t } = v;
  for (let y = 0; y < ROWS; y++) { const road = y === 2 || y === 4; ctx.fillStyle = y === 0 ? '#e9d3a3' : road ? '#40454f' : y === 6 ? '#e2c995' : (y % 2 ? '#8bd06a' : '#7cc45c'); ctx.fillRect(0, y * T, W, T);
   if (road) { ctx.strokeStyle = 'rgba(255,240,200,.8)'; ctx.lineWidth = 3; ctx.setLineDash([22, 20]); ctx.beginPath(); ctx.moveTo(0, y * T + T / 2); ctx.lineTo(W, y * T + T / 2); ctx.stroke(); ctx.setLineDash([]); } else if (y > 0 && y < 6) { for (let k = 0; k < 14; k++) { ctx.fillStyle = ['#ffd23f', '#ff6b9a', '#fff'][k % 3]; ctx.beginPath(); ctx.arc((k * 83 + y * 31) % W, y * T + 12 + (k * 17) % 40, 3, 0, TAU); ctx.fill(); } } }
  palm(ctx, 20, T - 6, .7, t); palm(ctx, W - 22, T - 6, .7, t);
  board.targets.forEach((_, i) => { const [x] = px(board.targets[i]); pedestal(ctx, x, 30); halo(ctx, x, 20, 40, '#fff1b8', .5); ball(ctx, x, 16, 13, '#fff7d6', '#e0b24a'); pill(ctx, x, 84, v.labels[i], i, { t, maxW: T * 1.9, bob: false }); });
  const colors = ['#d9485f', '#3b9cff', '#ffa21f', '#8b5cf6'];
  (v.hazards || []).forEach(([x, y], k) => { const [cx, cy] = px([x, y]); car(ctx, cx, cy, colors[k % 4], 0, .95); });
  const [x, y] = px(v.p), hop = Math.sin((v.f ?? 1) * Math.PI) * (v.moving ? 14 : 0); hopper(ctx, x, y, t, hop);
 },

 ninja(ctx, v) {
  const { board, now: t } = v;
  sky(ctx, '#3b2a73', '#e86f8c'); halo(ctx, W * .5, H * .62, 260, '#ffb36b', .6); ball(ctx, W * .72, 70, 36, '#fff6d8', '#ffd76a');
  ctx.fillStyle = '#2d2058'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 250); [[70, 190], [150, 250], [250, 170], [340, 250], [430, 190], [520, 250], [620, 200], [W, 260], [W, H]].forEach(([x, y]) => ctx.lineTo(x, y)); ctx.fill();
  ctx.fillStyle = '#1d1540'; [[40, 0], [W - 50, 0]].forEach(([x]) => { for (let k = 0; k < 3; k++) { rr(ctx, x + k * 14 - 14, 120 - k * 20, 7, H, 3); ctx.fill(); } });
  const gems = ['#ff6b6b', '#ffd23f', '#74e08a', '#8ecbff'];
  board.targets.forEach((_, i) => { const [x, y] = px(v.targets[i] || board.targets[i]); halo(ctx, x, y, 52, gems[i], .55); ball(ctx, x, y, 26, '#fff', gems[i]); ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 26, 0, TAU); ctx.stroke(); star(ctx, x, y, 11, t / 700 + i, 'rgba(255,255,255,.55)'); pill(ctx, x, y + 46, v.labels[i], i, { t, maxW: T * 1.9, bob: false }); });
  const [x, y] = px(v.p), pulse = 1 + Math.sin(t / 160) * .08;
  ctx.save(); ctx.translate(x, y); ctx.scale(pulse, pulse); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.stroke(); ctx.strokeStyle = '#ff2d6f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-20, 0); ctx.moveTo(20, 0); ctx.lineTo(40, 0); ctx.moveTo(0, -40); ctx.lineTo(0, -20); ctx.moveTo(0, 20); ctx.lineTo(0, 40); ctx.stroke(); ctx.restore();
 },

 launch(ctx, v) {
  const { board, now: t } = v;
  sky(ctx, '#6c5ce7', '#ffb199'); halo(ctx, W * .8, H * .5, 230, '#ffe29a', .8); ball(ctx, W * .8, H * .55, 44, '#fff7cf', '#ffc93c'); cloud(ctx, 140, 70, 1, .6); cloud(ctx, 420, 40, .8, .5);
  ctx.fillStyle = '#5a4a9e'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 340); ctx.quadraticCurveTo(160, 300, 300, 380); ctx.quadraticCurveTo(500, 320, W, 390); ctx.lineTo(W, H); ctx.fill();
  ctx.fillStyle = '#3d9a5a'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 400); ctx.quadraticCurveTo(220, 370, W, 420); ctx.lineTo(W, H); ctx.fill();
  board.targets.forEach((_, i) => { const [x] = px(board.targets[i]); ctx.fillStyle = lin(ctx, x - 26, 0, x + 26, 0, [[0, '#e8d6b0'], [1, '#b5976a']]); rr(ctx, x - 26, 150, 52, 250, 6); ctx.fill(); for (let k = 0; k < 3; k++) { ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(x - 26, 190 + k * 70, 52, 4); } ctx.fillStyle = '#c8553d'; ctx.beginPath(); ctx.moveTo(x - 34, 152); ctx.lineTo(x, 118); ctx.lineTo(x + 34, 152); ctx.fill(); pill(ctx, x, 92, v.labels[i], i, { t, maxW: T * 1.9 }); });
  const sx = .5 * T, sy = 6.1 * T, tx = board.angle * T + T / 2, ty = 1.55 * T;
  ctx.fillStyle = '#7a4a22'; ctx.beginPath(); ctx.moveTo(sx - 14, sy + 34); ctx.lineTo(sx, sy - 6); ctx.lineTo(sx + 14, sy + 34); ctx.fill(); ctx.strokeStyle = '#4a2a10'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx - 18, sy - 14); ctx.lineTo(sx, sy - 2); ctx.lineTo(sx + 18, sy - 14); ctx.stroke();
  if (!board.launch) { ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 1; k < 14; k++) { const u = k / 14, x = sx + (tx - sx) * u, y = sy + (ty - sy) * u - Math.sin(u * Math.PI) * 190; ctx.beginPath(); ctx.arc(x, y, 3.4 - u, 0, TAU); ctx.fill(); } ctx.strokeStyle = OPT[board.targets.findIndex(p => p[0] === board.angle) % 4] || '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(tx, ty, 18 + Math.sin(t / 200) * 2, 0, TAU); ctx.stroke(); }
  const proj = v.projectile ? px(v.projectile) : [sx, sy - 12]; halo(ctx, proj[0], proj[1], 36, '#fff5a8', .7); star(ctx, proj[0], proj[1], 18, t / 180, '#ffd23f'); star(ctx, proj[0], proj[1], 9, -t / 180, '#fff7c2');
 },

 quest(ctx, v) {
  const { board, now: t } = v;
  sky(ctx, '#7ec8ff', '#ffe8b8'); ball(ctx, W * .82, 60, 34, '#fff7cf', '#ffd35a'); cloud(ctx, 120, 70, 1); cloud(ctx, 380, 100, .8); cloud(ctx, 560, 50, .7);
  ctx.fillStyle = '#e7b56b'; [[120, 210, 150], [300, 190, 120], [520, 220, 160]].forEach(([x, y, s]) => { ctx.beginPath(); ctx.moveTo(x - s * .7, 330); ctx.lineTo(x, y); ctx.lineTo(x + s * .7, 330); ctx.fill(); ctx.fillStyle = '#cf9a52'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * .7, 330); ctx.lineTo(x + s * .1, 330); ctx.fill(); ctx.fillStyle = '#e7b56b'; });
  ctx.fillStyle = lin(ctx, 0, 5.55 * T, 0, H, [[0, '#6fcf63'], [.18, '#8b5e34'], [1, '#5d3a1c']]); ctx.fillRect(0, 5.55 * T, W, H);
  ctx.fillStyle = '#4fb84a'; for (let x = 0; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 5.55 * T); ctx.lineTo(x + 10, 5.55 * T - 8 - (x % 3) * 2); ctx.lineTo(x + 20, 5.55 * T); ctx.fill(); }
  board.targets.forEach((_, i) => { const [x] = px(board.targets[i]); pedestal(ctx, x, 5.15 * T); halo(ctx, x, 4.7 * T, 36, '#fff1b8', .5); ball(ctx, x, 4.75 * T, 12, '#fff7d6', '#e0b24a'); pill(ctx, x, 3.55 * T, v.labels[i], i, { t, maxW: T * 1.9 }); });
  (v.hazards || board.hazards).forEach(p => { const [x, y] = px(p); ctx.save(); ctx.translate(x, y + 8); shade(ctx, 0, 20, 18, .3); ctx.fillStyle = '#5b2f9e'; ctx.beginPath(); ctx.ellipse(0, 4, 18, 12, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#5b2f9e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(14, 4); ctx.quadraticCurveTo(30, -4, 24, -22 + Math.sin(t / 150) * 3); ctx.stroke(); ctx.fillStyle = '#ff4d6d'; ctx.beginPath(); ctx.arc(24, -23 + Math.sin(t / 150) * 3, 4, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-8, 0, 3, 0, TAU); ctx.arc(2, 0, 3, 0, TAU); ctx.fill(); ctx.restore(); });
  const [x, y] = px(v.p), up = Math.max(0, 5.5 - v.p[1]) * 0; hopper(ctx, x, y + 6, t, up);
 },

 race(ctx, v) {
  const { board, now: t } = v, off = (t * .22) % 70;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#4fb36a'], [1, '#3d9a5a']]); ctx.fillRect(0, 0, W, H);
  for (const sx of [24, W - 24]) for (let k = -1; k < 6; k++) { const y = k * 90 + off * 1.3; ctx.fillStyle = '#2f7d4a'; ctx.beginPath(); ctx.arc(sx, y, 17, 0, TAU); ctx.fill(); ball(ctx, sx, y - 5, 13, '#7ddc8b', '#2f9e5b'); }
  ctx.fillStyle = '#3a3f4a'; ctx.fillRect(.7 * T, 0, W - 1.4 * T, H); for (let y = -70; y < H + 70; y += 35) { const k = Math.floor((y + off) / 35) % 2; ctx.fillStyle = k ? '#ff4f6d' : '#fff'; ctx.fillRect(.7 * T - 8, y + off % 35, 8, 35); ctx.fillRect(W - .7 * T, y + off % 35, 8, 35); }
  ctx.strokeStyle = 'rgba(255,240,200,.8)'; ctx.lineWidth = 4; ctx.setLineDash([30, 30]); ctx.lineDashOffset = -off * 2; [3.2, 5.5, 7.8].forEach(x => { ctx.beginPath(); ctx.moveTo(x * T, 0); ctx.lineTo(x * T, H); ctx.stroke(); }); ctx.setLineDash([]);
  board.targets.forEach((_, i) => { const [x, y] = px(v.targets[i] || board.targets[i]); ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#fff'; ctx.fillRect(-48, -4, 96, 8); for (let k = 0; k < 8; k++) { ctx.fillStyle = '#111'; ctx.fillRect(-48 + k * 12 + (k % 2) * 0, -4 + (k % 2) * 4, 12, 4); } ctx.fillStyle = OPT[i]; rr(ctx, -52, -34, 12, 36, 4); ctx.fill(); rr(ctx, 40, -34, 12, 36, 4); ctx.fill(); ctx.restore(); pill(ctx, x, y - 36, v.labels[i], i, { t, maxW: T * 1.9, bob: false }); });
  (v.hazards || []).forEach(p => { const [x, y] = px(p); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(x, y, 26, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#ff7a1a'; ctx.beginPath(); ctx.moveTo(x, y - 20); ctx.lineTo(x + 12, y + 10); ctx.lineTo(x - 12, y + 10); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(x - 7, y - 4, 14, 5); });
  if (v.rival) { const [x, y] = px(v.rival); carTop(ctx, x, y, '#e15244', .85); }
  const [x, y] = px(v.p); if (v.moving) { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; [-16, 16].forEach(d => { ctx.beginPath(); ctx.moveTo(x + d, y + 34); ctx.lineTo(x + d, y + 70); ctx.stroke(); }); }
  carTop(ctx, x, y, '#2f8bf0', 1, true, t);
 }
};

export function drawScene(ctx, game, view) { (SCENES[game] || SCENES.maze)(ctx, view); }
