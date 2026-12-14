// The level test screen: pick how you want to learn, take an adaptive test, see a scaled score and a plan.
import { createPlacement, savePlacement, SECTION_LABELS, SECTIONS } from './placement.mjs';
import { TRACKS, STYLES, setPrefs } from './modes.mjs';
import { track as rewardTrack } from './rewards.mjs';

const NOTES = {
 'Complete Beginner': 'You are at the very start, which is a great place to be. We begin with letters, sounds and your first words.',
 'Beginner': 'You know some Arabic already. We build on your first words and short phrases.',
 'Intermediate': 'You can read and understand a good amount. We push you with fuller sentences and conversations.',
 'Advanced': 'You read Arabic with confidence. Expect longer reading and trickier questions.'
};
const AGES = [
 { id: 'child', label: 'Under 11', blurb: 'Colourful and game-filled.' },
 { id: 'teen', label: '11 to 17', blurb: 'A balance of fun and focus.' },
 { id: 'adult', label: '18 and over', blurb: 'Clean, quick and practical.' }
];

export function mountPlacement(root, { api, speak, stopAudio, escape, getState, onState, go }) {
 const esc = escape;
 let step = 'start', track = 'school', grade = 5, age = 'teen', style = 'auto', test = null, q = null, last = null, shownAt = 0, result = null, dead = false;
 const say = text => { if (!text) return; try { stopAudio(); } catch { /* idle */ } speak(text, 'ar', true); };

 function draw() {
  if (dead) return;
  if (step === 'start') {
   root.innerHTML = `<div class="pt-wrap pt-intro"><div class="section-intro"><h1>Welcome to LUGHA</h1><p>Tell us how you want to learn, then take a short adaptive level test. It gets harder or easier as you answer, so it finds your level quickly. There is no pass or fail.</p></div>
   <h2>What Arabic do you want to learn?</h2>
   <div class="pt-choices">${Object.entries(TRACKS).map(([id, t]) => `<button type="button" class="pt-choice" data-track="${id}" aria-pressed="${track === id}"><b>${esc(t.label)}</b><small>${esc(t.blurb)}</small></button>`).join('')}</div>
   ${track === 'school' ? `<h2>Which grade are you in?</h2><div class="pt-choices" style="grid-template-columns:repeat(auto-fit,minmax(82px,1fr))">${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<button type="button" class="pt-choice" data-grade="${n}" aria-pressed="${grade === n}"><b>${n}</b></button>`).join('')}</div>`
    : `<h2>Who is learning?</h2><div class="pt-choices">${AGES.map(a => `<button type="button" class="pt-choice" data-age="${a.id}" aria-pressed="${age === a.id}"><b>${esc(a.label)}</b><small>${esc(a.blurb)}</small></button>`).join('')}</div>`}
   <h2>How should it feel?</h2>
   <div class="pt-choices"><button type="button" class="pt-choice" data-style="auto" aria-pressed="${style === 'auto'}"><b>Pick for me</b><small>Based on your age or grade.</small></button>${Object.entries(STYLES).map(([id, s]) => `<button type="button" class="pt-choice" data-style="${id}" aria-pressed="${style === id}"><b>${esc(s.label)}</b><small>${esc(s.blurb)}</small></button>`).join('')}</div>
   <div class="row"><button type="button" class="btn" data-go="begin">Start the level test</button><button type="button" class="btn subtle small" data-go="skip">Skip for now</button></div></div>`;
   return;
  }
  if (step === 'quiz') {
   const p = test.progress(), pct = Math.round(100 * p.answered / p.total);
   root.innerHTML = `<div class="pt-wrap"><div class="pt-head"><span class="pt-sec">${esc(SECTION_LABELS[q.section] || q.section)}</span><span>Question ${p.answered + 1} of ${p.total}</span></div><div class="pt-bar"><i style="width:${pct}%"></i></div>
   <div class="pt-card"><p>${esc(q.ask)}</p>
   ${q.audio ? `<div class="pt-prompt small"><button type="button" class="btn" data-say="${esc(q.prompt)}">Play the audio again</button></div>` : q.prompt ? `<div class="pt-prompt ${q.prompt.length > 12 ? 'small' : ''}" lang="ar" dir="rtl">${esc(q.prompt)}</div>${q.prompt.length < 70 ? `<div style="text-align:center"><button type="button" class="btn outline small" data-say="${esc(q.prompt)}">Listen</button></div>` : ''}` : ''}
   <div class="pt-opts">${q.options.map((o, i) => `<button type="button" class="pt-opt ${/[؀-ۿ]/.test(o) ? 'ar' : ''}" data-opt="${i}" ${/[؀-ۿ]/.test(o) ? 'lang="ar" dir="rtl"' : ''}>${esc(o)}</button>`).join('')}</div>
   <p style="margin:14px 0 0"><button type="button" class="btn subtle small" data-opt="-1">I am not sure</button></p></div></div>`;
   if (q.audio) setTimeout(() => say(q.prompt), 250);
   return;
  }
  const r = result, level = r.level;
  root.innerHTML = `<div class="pt-wrap pt-result"><div class="section-intro"><h1>Your starting level</h1><p>Here is where we think you should begin.</p></div>
   <div class="pt-score" style="--p:${Math.round((r.score - 200) / 6)}"><div><b>${r.score}</b><small>out of 800</small></div></div>
   <h2>${esc(level)}</h2><p>${esc(NOTES[level])}</p>
   <div class="pt-secs">${SECTIONS.map(s => { const x = r.sections[s]; return x ? `<div class="pt-secrow"><span>${esc(SECTION_LABELS[s])}</span><span class="b"><i style="width:${x.pct}%"></i></span><b>${x.correct}/${x.total}</b></div>` : ''; }).join('')}</div>
   ${r.weaknesses?.length ? `<p>We will give extra practice on <b>${esc(r.weaknesses.map(s => SECTION_LABELS[s]).join(', '))}</b>.</p>` : ''}
   <div class="row" style="justify-content:center"><button type="button" class="btn" data-go="finish">Start learning</button><button type="button" class="btn outline" data-go="retake">Retake the test</button></div></div>`;
 }

 function nextQ() { if (test.done) return finishTest(); q = test.next(); shownAt = Date.now(); draw(); }
 function finishTest() { result = test.result(); step = 'result'; draw(); }

 async function finish() {
  const level = result.level, saved = { level, score: result.score, sections: result.sections, track, grade: track === 'school' ? grade : 0, age, at: Date.now() };
  savePlacement(saved);
  setPrefs({ track, age, style });
  try { const next = await api('settings', { level, ...(track === 'school' ? { grade: 'Grade ' + grade } : {}) }); if (next) onState(next); } catch { /* keep going; the level is saved on this device */ }
  const st = getState(); if (st?.profile) st.profile = { ...st.profile, level, ...(track === 'school' ? { grade: 'Grade ' + grade } : {}) };
  void rewardTrack('placed');
  go('home');
 }

 const click = e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.track) { track = t.dataset.track; draw(); }
  else if (t.dataset.grade) { grade = Number(t.dataset.grade); draw(); }
  else if (t.dataset.age) { age = t.dataset.age; draw(); }
  else if (t.dataset.style) { style = t.dataset.style; draw(); }
  else if (t.dataset.say) say(t.dataset.say);
  else if (t.dataset.go === 'begin') { test = createPlacement({ length: 14 }); step = 'quiz'; nextQ(); }
  else if (t.dataset.go === 'skip') { savePlacement({ skipped: true, track, grade: track === 'school' ? grade : 0, at: Date.now() }); setPrefs({ track, age, style }); go('home'); }
  else if (t.dataset.go === 'finish') void finish();
  else if (t.dataset.go === 'retake') { step = 'start'; draw(); }
  else if (t.dataset.opt !== undefined && step === 'quiz') {
   const i = Number(t.dataset.opt), chosen = i >= 0 ? q.options[i] : null;
   root.querySelectorAll('button').forEach(b => { b.disabled = true; });
   try { test.answer(q.id, chosen); } catch { /* already answered */ }
   setTimeout(nextQ, 160);
  }
 };
 root.addEventListener('click', click);
 draw();
 return () => { dead = true; root.removeEventListener('click', click); try { stopAudio(); } catch { /* idle */ } };
}
