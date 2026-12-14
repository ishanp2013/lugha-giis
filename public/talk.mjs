// Conversation practice: a chat with a partner who speaks Arabic. You answer by choosing what you would say.
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = list => list.filter((x, i) => x && list.indexOf(x) === i);

/* Turn a course into a script of exchanges: { say: {ar,en}, reply: {ar,en}, options: [{ar,en}] } or a word chat. */
export function buildScript(t, random = Math.random) {
 const lines = (t.reading?.lines || []).filter(l => l.ar);
 const out = [];
 if (t.reading?.kind === 'dialogue' && lines.length >= 4) {
  const replies = lines.filter((_, i) => i % 2 === 1);
  for (let i = 0; i + 1 < lines.length; i += 2) {
   const say = lines[i], reply = lines[i + 1];
   const others = shuffle(uniq(replies.filter(r => r.ar !== reply.ar && r.ar.length < 90))).slice(0, 2);
   const pad = others.length < 2 ? shuffle(t.words.filter(w => w.ar !== reply.ar)).slice(0, 2 - others.length).map(w => ({ ar: w.ar, en: w.en })) : [];
   out.push({ type: 'reply', say, reply, options: shuffle([reply, ...others, ...pad]) });
  }
 }
 const words = shuffle(t.words || []);
 const extra = Math.max(0, 6 - out.length);
 for (let i = 0; i < Math.min(extra, words.length); i++) {
  const w = words[i], others = shuffle(t.words.filter(x => x.ar !== w.ar)).slice(0, 2);
  if (others.length < 2) break;
  out.push(i % 2 === 0
   ? { type: 'say', prompt: `How would you say “${w.en}” in Arabic?`, reply: { ar: w.ar, en: w.en }, options: shuffle([w, ...others].map(x => ({ ar: x.ar, en: x.en }))) }
   : { type: 'mean', say: { ar: w.ar, en: '' }, prompt: 'What does that mean?', reply: { ar: w.en, en: '' }, options: shuffle([w, ...others].map(x => ({ ar: x.en, en: '' }))), meaning: true });
 }
 return out.slice(0, 8);
}

export function mountTalk(host, { course, speak, stopAudio, escape, level = 'Beginner', partner = 'Salma', onDone = () => {} }) {
 const script = buildScript(course);
 const help = level === 'Complete Beginner' || level === 'Beginner';
 let at = 0, mistakes = 0, correct = 0, locked = false, dead = false;
 const timers = new Set();
 const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); if (!dead) fn(); }, ms); timers.add(id); };
 const say = text => { if (!text) return; try { stopAudio(); } catch { /* idle */ } speak(text, 'ar', true); };
 host.innerHTML = `<div class="tk"><header class="tk-head"><span class="tk-who" aria-hidden="true">${escape(partner[0])}</span><div><b>${escape(partner)}</b><small>Chat in Arabic. Pick what you would say.</small></div><span class="tk-count" aria-live="polite"></span></header><div class="tk-log" role="log" aria-live="polite"></div><div class="tk-opts"></div></div>`;
 const log = host.querySelector('.tk-log'), opts = host.querySelector('.tk-opts'), count = host.querySelector('.tk-count');
 const bubble = (who, html, extra = '') => { const d = document.createElement('div'); d.className = `tk-b ${who} ${extra}`; d.innerHTML = html; log.append(d); log.scrollTop = log.scrollHeight; requestAnimationFrame(() => d.classList.add('in')); return d; };
 const arHtml = (l, hide) => `<button type="button" class="tk-ear" data-say="${escape(l.ar)}" aria-label="Hear this"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg></button><span class="tk-ar" lang="ar" dir="rtl">${escape(l.ar)}</span>${l.en ? (hide ? `<details class="tk-en"><summary>Show English</summary>${escape(l.en)}</details>` : `<small class="tk-en">${escape(l.en)}</small>`) : ''}`;

 function turn() {
  if (at >= script.length) return finish();
  count.textContent = `${at + 1} of ${script.length}`;
  const s = script[at]; locked = true; opts.innerHTML = '';
  const typing = bubble('partner', '<i class="tk-dot"></i><i class="tk-dot"></i><i class="tk-dot"></i>', 'typing');
  later(() => {
   typing.remove();
   if (s.type === 'say') bubble('partner', escape(s.prompt));
   else { bubble('partner', arHtml(s.say, !help && s.type !== 'mean')); say(s.say.ar); if (s.prompt) bubble('partner', escape(s.prompt)); }
   opts.innerHTML = s.options.map((o, i) => `<button type="button" class="tk-opt" data-i="${i}"><span ${s.meaning ? '' : 'lang="ar" dir="rtl" class="tk-ar"'}>${escape(o.ar)}</span>${help && o.en && !s.meaning ? `<small>${escape(o.en)}</small>` : ''}</button>`).join('');
   locked = false;
  }, 750);
 }
 function pick(i, btn) {
  if (locked) return; const s = script[at], o = s.options[i];
  if (o.ar === s.reply.ar) {
   locked = true; correct++;
   btn.classList.add('right'); opts.querySelectorAll('button').forEach(b => { b.disabled = true; });
   later(() => { bubble('me', s.meaning ? escape(o.ar) : arHtml(s.reply, false)); if (!s.meaning) say(s.reply.ar); opts.innerHTML = ''; at++; later(turn, 900); }, 380);
  } else {
   mistakes++; btn.classList.add('wrong'); btn.disabled = true;
   if (!host.querySelector('.tk-hint')) { const h = document.createElement('p'); h.className = 'tk-hint'; h.textContent = 'Not quite. Listen again and try another one.'; opts.after(h); setTimeout(() => h.remove(), 2600); }
  }
 }
 function finish() {
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  count.textContent = '';
  opts.innerHTML = '';
  host.querySelector('.tk').insertAdjacentHTML('beforeend', `<div class="tk-end"><div class="tk-stars" aria-label="${stars} of 3 stars">${[1, 2, 3].map(n => `<i class="${n <= stars ? 'on' : ''}"></i>`).join('')}</div><h3>${mistakes === 0 ? 'A perfect conversation' : 'Nice talking with you'}</h3><p>${script.length} exchanges, ${mistakes} slip${mistakes === 1 ? '' : 's'}. Say it out loud once more: real speaking is what makes it stick.</p><div class="tb-actions"><button type="button" class="tk-again">Talk again</button><button type="button" class="tk-done">Done</button></div></div>`);
  onDone({ total: script.length, correct, mistakes, stars });
 }
 const click = e => {
  const ear = e.target.closest('[data-say]'); if (ear) { say(ear.dataset.say); return; }
  const o = e.target.closest('.tk-opt'); if (o) { pick(Number(o.dataset.i), o); return; }
  if (e.target.closest('.tk-again')) { host.dispatchEvent(new CustomEvent('talk-again', { bubbles: true })); return; }
 };
 host.addEventListener('click', click);
 if (!script.length) host.querySelector('.tk-log').innerHTML = '<p class="tk-empty">This course does not have enough material for a conversation yet.</p>'; else turn();
 return () => { dead = true; timers.forEach(clearTimeout); host.removeEventListener('click', click); try { stopAudio(); } catch { /* idle */ } };
}
