/* "Call a friend": a live voice conversation with an animated LUGHA character.
   The student talks (browser speech recognition) or types, the AI answers in Arabic, and the character speaks it
   with their own voice while their mouth moves. Every place you can call has its own animated background. */
import { noor, layla } from './lesson-player.mjs';
import { jamal, saqr, hudhud, PERSONA } from './cast.mjs';
import { CALL_SCENES, CALL_CHARACTERS, sceneById, characterById } from './call-data.mjs';

const FACES = { noor, owl: layla, camel: jamal, falcon: saqr, hoopoe: hudhud };
const KEY = 'lugha-call-pick';

/* ---------- animated backgrounds (one per place, all pure SVG + CSS) ---------- */
const stars = (n, seed = 7) => Array.from({ length: n }, (_, i) => { const a = (i * 9301 + seed * 49297) % 233280 / 233280, b = (i * 7919 + seed * 1237) % 233280 / 233280; return `<circle class="cs-twinkle" style="animation-delay:${(a * 3).toFixed(2)}s" cx="${(a * 400).toFixed(0)}" cy="${(b * 380).toFixed(0)}" r="${(0.8 + b * 1.6).toFixed(1)}" fill="#fff"/>`; }).join('');
const cloud = (x, y, s = 1, d = 0) => `<g class="cs-cloud" style="animation-delay:-${d}s" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="14" fill="#fff" opacity=".9"/><ellipse cx="-18" cy="6" rx="22" ry="11" fill="#fff" opacity=".9"/><ellipse cx="20" cy="6" rx="24" ry="11" fill="#fff" opacity=".9"/></g>`;
const dune = (y, c, o = 1) => `<path d="M0 ${y} Q100 ${y - 40} 200 ${y - 8} T400 ${y - 22} V700 H0z" fill="${c}" opacity="${o}"/>`;
const palm = (x, y, s = 1) => `<g class="cs-sway" transform="translate(${x} ${y}) scale(${s})" style="transform-origin:${x}px ${y}px"><path d="M0 0 Q6-60 -4-120" stroke="#8a5a2b" stroke-width="9" fill="none" stroke-linecap="round"/><g transform="translate(-4 -120)"><path d="M0 0 Q-40-30-70 0 Q-40-12 0 0z" fill="#2f9e5b"/><path d="M0 0 Q40-30 70 0 Q40-12 0 0z" fill="#38b26a"/><path d="M0 0 Q-30-50-50-30 Q-20-30 0 0z" fill="#2f9e5b"/><path d="M0 0 Q30-50 50-30 Q20-30 0 0z" fill="#38b26a"/></g></g>`;

const SCENERY = {
 sunrise: s => `<defs><radialGradient id="sg1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#fff3b000"/></radialGradient></defs>
  <circle cx="300" cy="250" r="120" fill="url(#sg1)"/><circle class="cs-sun" cx="300" cy="250" r="38" fill="#ffe27a"/>${cloud(90, 150, 1.1, 4)}${cloud(280, 95, .8, 9)}
  <rect y="420" width="400" height="280" fill="#c98f5b"/><rect y="420" width="400" height="14" fill="#a8703f"/>
  <g transform="translate(30 330)"><rect width="90" height="90" rx="10" fill="#7c4a2d"/><rect x="10" y="10" width="70" height="40" rx="6" fill="#ffd9a0"/><path d="M20 70h50" stroke="#ffd9a0" stroke-width="4"/></g>
  <g transform="translate(300 365)"><path d="M0 0h46l-6 55H6z" fill="#fff"/><path d="M46 12q18 2 14 20q-4 12-18 10" fill="none" stroke="#fff" stroke-width="6"/><path class="cs-steam" d="M14 -6q-6-12 0-20M28 -6q-6-12 0-20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/></g>
  <path d="M0 80 Q50 110 100 80 T200 80 T300 80 T400 80 V0H0z" fill="#e63b8a" opacity=".85"/><path d="M0 80 Q50 110 100 80 T200 80 T300 80 T400 80" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 12"/>`,
 market: s => `<rect y="430" width="400" height="270" fill="#d9a066"/>
  ${[0, 1, 2, 3, 4].map(i => `<path d="M${i * 90 - 20} 0h90l-8 70q-37 18-74 0z" fill="${i % 2 ? '#e63b8a' : '#fdb913'}"/>`).join('')}
  ${[60, 170, 290, 350].map((x, i) => `<g class="cs-swing" style="animation-delay:-${i}s;transform-origin:${x}px 70px"><path d="M${x} 70v40" stroke="#6b4a2a" stroke-width="3"/><path d="M${x - 14} 110h28l-5 26h-18z" fill="#ffcf5c"/><circle cx="${x}" cy="146" r="6" fill="#fff3b0" opacity=".9"/></g>`).join('')}
  <g transform="translate(20 380)"><rect width="140" height="62" rx="8" fill="#8a5a2b"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${20 + i * 20}" cy="${i % 2 ? 6 : 14}" r="11" fill="${['#ff5a5a', '#ffd23f', '#ff9a3c', '#7bd36a', '#ff5a5a', '#ffd23f'][i]}"/>`).join('')}</g>
  <g transform="translate(250 392)"><rect width="130" height="52" rx="8" fill="#8a5a2b"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${20 + i * 22}" cy="${i % 2 ? 4 : 10}" rx="13" ry="9" fill="${['#ffe14d', '#ffd23f', '#ffe14d', '#ffd23f', '#ffe14d'][i]}"/>`).join('')}</g>`,
 day: s => `<circle class="cs-sun" cx="320" cy="90" r="34" fill="#ffe27a"/>${cloud(70, 90, 1, 2)}${cloud(250, 170, .9, 11)}${cloud(150, 40, .6, 6)}
  <path d="M0 470 Q120 420 240 460 T400 450 V700H0z" fill="#8bd17c"/>
  <g transform="translate(70 300)"><rect width="260" height="170" rx="8" fill="#f4a259"/><path d="M-10 0 130-50 270 0z" fill="#c8553d"/><rect x="108" y="90" width="44" height="80" rx="6" fill="#7c4a2d"/>${[24, 190].map(x => `<rect x="${x}" y="40" width="46" height="46" rx="6" fill="#bde0fe"/><path d="M${x + 23} 40v46M${x} 63h46" stroke="#fff" stroke-width="3"/>`).join('')}<path class="cs-flag" d="M130 -50V-98l34 12-34 12" fill="#e63b8a" style="transform-origin:130px -86px"/><path d="M130 -50V-98" stroke="#5b3b1d" stroke-width="3"/></g>`,
 evening: s => `<rect y="440" width="400" height="260" fill="#b77a5b"/><circle cx="330" cy="120" r="34" fill="#fff6d8"/><circle cx="342" cy="110" r="30" fill="#cdb4db"/>${stars(14, 3)}
  <g transform="translate(40 130)"><rect width="150" height="190" rx="12" fill="#3a2a5c"/><rect x="10" y="10" width="130" height="170" rx="8" fill="#2a2150"/>${stars(8, 5).replace(/cx="(\d+)"/g, (_, n) => `cx="${(n / 3 + 10) | 0}"`).replace(/cy="(\d+)"/g, (_, n) => `cy="${(n / 2.4 + 20) | 0}"`)}<path d="M75 10v170M10 95h130" stroke="#6a5a9a" stroke-width="5"/><path d="M-14 -8Q20 100-8 210h50Q22 100 40 -8z" fill="#e63b8a" opacity=".9"/><path d="M164 -8Q130 100 158 210h-50Q128 100 110 -8z" fill="#e63b8a" opacity=".9"/></g>
  <g transform="translate(290 360)"><rect x="-4" y="40" width="8" height="60" fill="#6b4a2a"/><path d="M-26 40 -16 0h32l10 40z" fill="#ffd27a"/><ellipse class="cs-glow" cx="0" cy="20" rx="60" ry="50" fill="#ffd27a" opacity=".25"/></g>
  <ellipse cx="200" cy="640" rx="190" ry="40" fill="#8f3f6f" opacity=".7"/>`,
 beach: s => `<circle class="cs-sun" cx="90" cy="120" r="40" fill="#fff0a8"/>${cloud(260, 90, 1, 3)}
  <rect y="380" width="400" height="140" fill="#2a9dd8"/><path class="cs-wave" d="M-60 395q30-18 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V440H-60z" fill="#5cc3f0"/><path class="cs-wave2" d="M-60 420q30-18 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V470H-60z" fill="#8bdcfb"/>
  <g class="cs-bob" transform="translate(250 330)"><path d="M0 40h70l-12 22H12z" fill="#e63b8a"/><path d="M34 40V0l30 36z" fill="#fff"/><path d="M30 40V6L8 36z" fill="#ffd23f"/></g>
  <path d="M0 520 Q200 470 400 520 V700H0z" fill="#f6dba0"/>${palm(335, 520, 1.1)}${palm(40, 540, .8)}`,
 garden: s => `${cloud(80, 100, 1, 5)}${cloud(300, 150, .8, 12)}<path d="M-20 470Q80 380 200 450T420 430V700H-20z" fill="#74c69d"/><path d="M0 520Q120 450 250 510T400 490V700H0z" fill="#52b788"/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 62 - 10} 540v-50M${i * 62 - 22} 505h40" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`).join('')}
  ${[['#ff6b6b', 70, 0], ['#ffd23f', 150, 2], ['#4dabf7', 300, 1], ['#b197fc', 350, 3]].map(([c, x, d]) => `<g class="cs-float" style="animation-delay:-${d}s"><ellipse cx="${x}" cy="230" rx="20" ry="26" fill="${c}"/><path d="M${x} 256q-6 40 4 80" stroke="#fff" stroke-width="2" fill="none"/></g>`).join('')}
  <g transform="translate(300 330)"><rect x="0" y="40" width="40" height="110" rx="14" fill="#f4b942"/><rect x="-4" y="0" width="38" height="56" rx="16" fill="#f4b942"/><circle cx="8" cy="-4" r="4" fill="#6b4a2a"/><circle cx="24" cy="-4" r="4" fill="#6b4a2a"/>${[16, 40, 66, 92].map(y => `<circle cx="${14 + (y % 3) * 8}" cy="${y + 40}" r="6" fill="#c98a1c"/>`).join('')}</g>`,
 night: s => `${stars(46, 11)}<circle cx="320" cy="100" r="30" fill="#fff6d8"/><circle cx="332" cy="92" r="28" fill="#2a1d5c"/>
  ${dune(470, '#4a2f86')}${dune(540, '#35216a')}
  <g transform="translate(60 400)"><path d="M0 100 50 0l50 100z" fill="#e63b8a"/><path d="M50 0 36 100h28z" fill="#a8286a"/></g>
  <g transform="translate(270 470)"><path d="M-30 50h60l-8-10h-44z" fill="#6b4a2a"/><path class="cs-flame" d="M0 36q-22-16-8-40q6 12 8 6q2 12 14-14q16 30-14 48z" fill="#ff9a3c" style="transform-origin:0 36px"/><path class="cs-flame2" d="M0 36q-10-8-4-22q4 8 4 4q4 4 8-8q8 18-8 26z" fill="#ffe27a" style="transform-origin:0 36px"/><ellipse class="cs-glow" cx="0" cy="20" rx="90" ry="70" fill="#ff9a3c" opacity=".16"/></g>`,
 space: s => `${stars(70, 5)}<g class="cs-orbit"><circle cx="90" cy="150" r="46" fill="#ff7b54"/><circle cx="76" cy="136" r="9" fill="#e5603c"/><circle cx="104" cy="164" r="6" fill="#e5603c"/></g>
  <g class="cs-orbit2"><circle cx="320" cy="260" r="30" fill="#4dabf7"/><ellipse cx="320" cy="260" rx="52" ry="11" fill="none" stroke="#ffd23f" stroke-width="5" transform="rotate(-18 320 260)"/></g>
  <circle cx="330" cy="70" r="22" fill="#e9ecef"/><circle cx="322" cy="64" r="5" fill="#ced4da"/><circle cx="338" cy="78" r="4" fill="#ced4da"/>
  <g class="cs-float" transform="translate(60 380)"><path d="M26 0q18 24 14 60H12Q8 24 26 0z" fill="#f1f3f5"/><circle cx="26" cy="30" r="8" fill="#4dabf7"/><path d="M12 60l-12 14 14-4zM40 60l12 14-14-4z" fill="#e63b8a"/><path class="cs-flame" d="M18 62q8 26 16 0z" fill="#ffd23f" style="transform-origin:26px 62px"/></g>`
};
const GROUND = { sunrise: '#c98f5b', market: '#d9a066', day: '#8bd17c', evening: '#b77a5b', beach: '#f6dba0', garden: '#52b788', night: '#35216a', space: '#1a1250' };

const sceneSvg = scene => `<svg class="call-svg" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${scene.sky[0]}"/><stop offset="1" stop-color="${scene.sky[1]}"/></linearGradient></defs><rect width="400" height="700" fill="url(#skyg)"/>${(SCENERY[scene.mood] || SCENERY.day)(scene)}</svg>`;

const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

export function mountCall(root, ctx) {
 const { api, speak, stopAudio, escape, notify = () => {}, onState = () => {} } = ctx;
 const Rec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
 let alive = true, pick = { scene: 'cafe', character: 'noor', captions: true, lang: 'ar-SA', muted: false };
 try { Object.assign(pick, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* storage is optional */ }
 if (!CALL_SCENES.some(x => x.id === pick.scene)) pick.scene = 'cafe';
 if (!CALL_CHARACTERS.some(x => x.id === pick.character)) pick.character = 'noor';
 const save = () => { try { localStorage.setItem(KEY, JSON.stringify(pick)); } catch { /* optional */ } };
 let log = [], turns = 0, tips = [], timer = null, seconds = 0, rec = null, talkTimer = null, ringTimer = null, token = 0, busy = false, lastReply = null, ended = false;

 /* ---------- setup screen ---------- */
 function setup() {
  stopAll();
  root.innerHTML = `<div class="call-setup">
   <div class="call-hero"><span class="call-pill">LIVE CALL</span><h1>Call a friend</h1><p>Talk in Arabic with a LUGHA character. They listen, answer out loud and help you when you get stuck. There are no wrong answers.</p></div>
   <h2 class="call-h">1 · Who do you want to call?</h2>
   <div class="call-cast">${CALL_CHARACTERS.map(c => `<button type="button" class="call-who" data-act="who" data-id="${c.id}" aria-pressed="${c.id === pick.character}">${FACES[c.id]('happy', 84)}<strong>${c.name}</strong><span>${escape(c.role)}</span></button>`).join('')}</div>
   <h2 class="call-h">2 · Where are you?</h2>
   <div class="call-places">${CALL_SCENES.map(sc => `<button type="button" class="call-place" data-act="place" data-id="${sc.id}" aria-pressed="${sc.id === pick.scene}" data-dark="${['night', 'space'].includes(sc.mood) ? 1 : 0}" style="--a:${sc.sky[0]};--b:${sc.sky[1]}"><i>${sc.emoji}</i><strong>${sc.title}</strong></button>`).join('')}</div>
   <div class="call-start"><button type="button" class="btn call-go" data-act="start">📞 Start call</button>${Rec ? '' : '<p class="call-note">Your browser can’t listen to your voice, so you’ll type your answers. Chrome and Edge can listen.</p>'}</div>
  </div>`;
 }

 /* ---------- the call ---------- */
 function begin() {
  stopAll(); log = []; turns = 0; tips = []; seconds = 0; ended = false; lastReply = null;
  const sc = sceneById(pick.scene), ch = characterById(pick.character);
  root.innerHTML = `<div class="call" data-scene="${sc.id}" data-phase="ring" data-dark="${['night', 'space', 'evening'].includes(sc.mood) ? 1 : 0}">
   <div class="call-bg">${sceneSvg(sc)}</div>
   <div class="call-ringing"><div class="call-rings"><i></i><i></i><i></i></div><div class="call-ring-char">${FACES[ch.id]('happy', 150)}</div><h2>Calling ${ch.name}…</h2><p>${sc.emoji} ${sc.title}</p></div>
   <header class="call-top"><div class="call-title"><b>${ch.name}</b><span><i class="call-live-dot"></i><em class="call-timer">0:00</em> · ${sc.emoji} ${sc.title}</span></div>
    <div class="call-tools"><button type="button" class="call-tool" data-act="captions" aria-label="Show or hide English" aria-pressed="${pick.captions}">Aa</button><button type="button" class="call-tool" data-act="mute" aria-label="Turn the voice on or off" aria-pressed="${pick.muted}">${pick.muted ? '🔇' : '🔊'}</button></div></header>
   <div class="call-stage"><div class="call-char" data-mood="happy">${FACES[ch.id]('happy', 230)}</div><div class="call-think" aria-hidden="true"><i></i><i></i><i></i></div></div>
   <div class="call-sheet">
    <div class="call-caption" aria-live="polite"><p class="call-hint-text">Say hello in Arabic: <b>مَرْحَبًا</b></p></div>
    <div class="call-tip" hidden></div>
    <div class="call-chips"></div>
    <div class="call-live" aria-live="polite"></div>
    <div class="call-controls">
     <button type="button" class="call-side" data-act="replay" aria-label="Hear it again">🔁<span>Again</span></button>
     <button type="button" class="call-side" data-act="slow" aria-label="Hear it slowly">🐢<span>Slow</span></button>
     ${Rec ? '<button type="button" class="call-mic" data-act="mic" aria-label="Talk"><span class="call-mic-ring"></span><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z" fill="currentColor"/></svg></button>' : ''}
     <button type="button" class="call-side" data-act="keys" aria-label="Type instead">⌨️<span>Type</span></button>
     ${Rec ? `<button type="button" class="call-side" data-act="lang" aria-label="Choose the language you speak">🌐<span class="call-lang">${pick.lang.startsWith('ar') ? 'عربي' : 'English'}</span></button>` : ''}
     <button type="button" class="call-hang" data-act="end" aria-label="End the call">✕<span>End</span></button>
    </div>
    <form class="call-type" ${Rec ? 'hidden' : ''}><input name="say" maxlength="200" autocomplete="off" placeholder="Type in Arabic or English…" aria-label="Your answer"><button class="btn" type="submit">Send</button></form>
   </div></div>`;
  const myToken = ++token;
  playRing();
  ringTimer = setTimeout(() => { if (!alive || myToken !== token) return; setPhase('idle'); timer = setInterval(tick, 1000); turn(); }, 2100);
 }
 const $ = s => root.querySelector(s);
 const setPhase = p => { const c = $('.call'); if (c) c.dataset.phase = p; };
 const tick = () => { seconds++; const t = $('.call-timer'); if (t) t.textContent = fmt(seconds); };
 function setMood(mood) { const c = $('.call-char'); if (c) { c.dataset.mood = mood; c.querySelector('.char')?.setAttribute('data-mood', mood); } }
 function playRing() {
  try {
   const A = window.AudioContext || window.webkitAudioContext; if (!A || pick.muted) return;
   const a = new A(), t0 = a.currentTime;
   [0, .35, 1.0, 1.35].forEach(o => { const osc = a.createOscillator(), g = a.createGain(); osc.frequency.value = o % 1 ? 480 : 420; g.gain.setValueAtTime(0, t0 + o); g.gain.linearRampToValueAtTime(.06, t0 + o + .04); g.gain.linearRampToValueAtTime(0, t0 + o + .28); osc.connect(g); g.connect(a.destination); osc.start(t0 + o); osc.stop(t0 + o + .3); });
   setTimeout(() => a.close().catch(() => {}), 2200);
  } catch { /* the ring is a nicety */ }
 }

 /* ---------- one turn: ask the AI, then speak ---------- */
 async function turn(said) {
  if (busy || !alive) return;
  busy = true; const myToken = token;
  setPhase('thinking'); setMood('idle'); $('.call-tip').hidden = true; $('.call-chips').innerHTML = '';
  if (said) { log.push({ role: 'user', text: said }); turns++; const cap = $('.call-caption'); cap.innerHTML = `<p class="call-you">${escape(said)}</p>`; }
  try {
   const r = await api('call', { scene: pick.scene, character: pick.character, history: log.slice(-10) });
   if (!alive || myToken !== token) return;
   log.push({ role: 'model', text: r.reply }); lastReply = r;
   show(r); speakReply(r.reply, false);
  } catch (error) {
   if (!alive || myToken !== token) return;
   setPhase('idle'); setMood('sad');
   $('.call-caption').innerHTML = `<p class="call-error">${escape(error.message || 'The call dropped.')}</p><button type="button" class="btn small" data-act="retry">Try again</button>`;
  } finally { busy = false; }
 }
 function show(r) {
  const cap = $('.call-caption');
  cap.innerHTML = `<p class="call-ar" dir="rtl" lang="ar">${escape(r.reply)}</p>${r.transliteration ? `<p class="call-tr">${escape(r.transliteration)}</p>` : ''}${r.translation ? `<p class="call-en" ${pick.captions ? '' : 'hidden'}>${escape(r.translation)}</p>` : ''}`;
  const tip = $('.call-tip');
  if (r.tip) { tips.push(r.tip); tip.hidden = false; tip.innerHTML = `<b>💡 Tip</b> ${escape(r.tip)}`; } else tip.hidden = true;
  $('.call-chips').innerHTML = (r.suggestions || []).map(x => `<button type="button" class="call-chip" data-act="chip" data-say="${escape(x.ar)}"><span dir="rtl" lang="ar">${escape(x.ar)}</span>${x.tr ? `<small>${escape(x.tr)}</small>` : ''}${x.en && pick.captions ? `<small>${escape(x.en)}</small>` : ''}</button>`).join('');
  setMood(r.mood || 'happy');
 }
 function speakReply(text, slow) {
  const ch = characterById(pick.character), persona = PERSONA[ch.id] || PERSONA.noor;
  setPhase('speaking');
  const stop = () => { clearTimeout(talkTimer); if (alive && $('.call')?.dataset.phase === 'speaking') setPhase('idle'); };
  const guard = Math.min(14000, 2500 + text.length * 170);
  clearTimeout(talkTimer); talkTimer = setTimeout(stop, guard);
  if (pick.muted) { talkTimer = setTimeout(stop, Math.min(4000, 800 + text.length * 60)); return; }
  speak(text, 'ar', true, slow, stop, persona.pitch, persona.voice);
 }

 /* ---------- listening ---------- */
 function listen() {
  if (!Rec || busy) return;
  if (rec) { rec.stop(); return; }
  stopAudio(); clearTimeout(talkTimer);
  const r = new Rec(); rec = r; r.lang = pick.lang; r.interimResults = true; r.maxAlternatives = 1; r.continuous = false;
  let finalText = '', heard = false;
  setPhase('listening'); const live = $('.call-live'); if (live) live.textContent = 'Listening…';
  r.onresult = e => { let interim = ''; for (const res of e.results) { if (res.isFinal) finalText += res[0].transcript; else interim += res[0].transcript; heard = true; } if (live) live.textContent = (finalText + ' ' + interim).trim() || 'Listening…'; };
  r.onerror = e => { rec = null; setPhase('idle'); if (live) live.textContent = ''; if (e.error === 'not-allowed' || e.error === 'service-not-allowed') notify('Allow the microphone to talk, or tap Type to write your answer.'); else if (e.error !== 'no-speech' && e.error !== 'aborted') notify('I couldn’t hear that. Try again or tap Type.'); };
  r.onend = () => { const was = rec === r; rec = null; if (!alive || !was) return; if (live) live.textContent = ''; const said = finalText.trim(); if (said) turn(said); else { setPhase('idle'); if (heard === false && $('.call-caption')) notify('I didn’t catch that. Tap the mic and try again.'); } };
  try { r.start(); } catch { rec = null; setPhase('idle'); }
 }
 function stopAll() {
  token++; clearTimeout(talkTimer); clearTimeout(ringTimer); clearInterval(timer); timer = null;
  try { rec?.abort(); } catch { /* already stopped */ } rec = null; busy = false;
  try { stopAudio(); } catch { /* nothing playing */ }
 }

 /* ---------- ending ---------- */
 async function finish() {
  if (ended) return; ended = true;
  const spoken = turns, sc = sceneById(pick.scene), ch = characterById(pick.character), secs = seconds, saved = tips.slice(-4);
  stopAll();
  root.innerHTML = `<div class="call-summary" data-scene="${sc.id}"><div class="call-bg">${sceneSvg(sc)}</div><div class="call-card"><div class="call-sum-char">${FACES[ch.id]('happy', 130)}</div><h2>${spoken >= 3 ? 'Great call!' : 'Call ended'}</h2><p>${spoken >= 3 ? `You talked with ${ch.name} for ${fmt(secs)} and said ${spoken} ${spoken === 1 ? 'thing' : 'things'} in Arabic.` : `Say at least 3 things next time to earn XP.`}</p><div class="call-reward" hidden></div>${saved.length ? `<div class="call-tips"><h3>Things to remember</h3>${saved.map(t => `<p>💡 ${escape(t)}</p>`).join('')}</div>` : ''}<div class="call-sum-actions"><button type="button" class="btn call-go" data-act="again">📞 Call again</button><button type="button" class="btn outline" data-act="setup">Change friend or place</button></div></div></div>`;
  if (spoken >= 3) {
   try { const r = await api('call/complete', { scene: pick.scene, turns: spoken }); if (!alive) return; if (r.state) onState(r.state); const box = $('.call-reward'); if (box) { box.hidden = false; box.textContent = r.earned ? '⚡ XP earned for today’s call!' : 'You already earned XP for this place today. Try a new one!'; } } catch { /* the call still counts as practice */ }
  }
 }

 /* ---------- events ---------- */
 root.addEventListener('click', event => {
  const el = event.target.closest('[data-act]'); if (!el || !root.contains(el)) return;
  const act = el.dataset.act;
  if (act === 'who') { pick.character = el.dataset.id; save(); root.querySelectorAll('.call-who').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === pick.character)); const f = el.querySelector('.char'); f?.classList.add('talking'); setTimeout(() => f?.classList.remove('talking'), 900); const persona = PERSONA[pick.character]; if (!pick.muted) speak(({ noor: 'Hi! I am Noor.', owl: 'Hello, I am Layla.', camel: 'Hey there, I am Jamal.', falcon: 'Hi, I am Saqr!', hoopoe: 'Tweet! I am Hudhud!' })[pick.character], 'en', true, false, undefined, persona.pitch, persona.voice); return; }
  if (act === 'place') { pick.scene = el.dataset.id; save(); root.querySelectorAll('.call-place').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === pick.scene)); return; }
  if (act === 'start' || act === 'again') { begin(); return; }
  if (act === 'setup') { setup(); return; }
  if (act === 'end') { finish(); return; }
  if (act === 'mic') { listen(); return; }
  if (act === 'chip') { turn(el.dataset.say); return; }
  if (act === 'retry') { turn(); return; }
  if (act === 'replay' || act === 'slow') { if (lastReply) { stopAudio(); speakReply(lastReply.reply, act === 'slow'); } return; }
  if (act === 'keys') { const f = $('.call-type'); f.hidden = !f.hidden; if (!f.hidden) f.querySelector('input').focus(); return; }
  if (act === 'lang') { pick.lang = pick.lang.startsWith('ar') ? 'en-US' : 'ar-SA'; save(); el.querySelector('.call-lang').textContent = pick.lang.startsWith('ar') ? 'عربي' : 'English'; return; }
  if (act === 'captions') { pick.captions = !pick.captions; save(); el.setAttribute('aria-pressed', pick.captions); root.querySelector('.call-en')?.toggleAttribute('hidden', !pick.captions); if (lastReply) show(lastReply); return; }
  if (act === 'mute') { pick.muted = !pick.muted; save(); el.setAttribute('aria-pressed', pick.muted); el.textContent = pick.muted ? '🔇' : '🔊'; if (pick.muted) { stopAudio(); setPhase('idle'); } return; }
 });
 root.addEventListener('submit', event => {
  if (!event.target.matches('.call-type')) return;
  event.preventDefault(); const input = event.target.elements.say, said = input.value.trim(); if (!said) return; input.value = ''; stopAudio(); turn(said);
 });
 setup();
 return () => { alive = false; stopAll(); };
}
