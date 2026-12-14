// First-login level test: short, self-contained, works for guests and preview mode.
export const PLACEMENT_QUESTIONS = [
 { prompt: 'ب', ask: 'Which letter is this?', answer: 'Ba', options: ['Ba', 'Ta', 'Thaa', 'Noon'] },
 { prompt: 'كِتَاب', ask: 'What does this word mean?', answer: 'book', options: ['book', 'door', 'pen', 'house'] },
 { prompt: 'مَرْحَبًا', ask: 'What does this word mean?', answer: 'hello', options: ['hello', 'thank you', 'goodbye', 'please'] },
 { prompt: 'ثَلَاثَة', ask: 'Which number is this?', answer: 'three', options: ['three', 'five', 'two', 'ten'] },
 { prompt: 'أَحْمَر', ask: 'Which colour is this?', answer: 'red', options: ['red', 'blue', 'green', 'yellow'] },
 { prompt: 'أَيْنَ', ask: 'What does this word mean?', answer: 'where', options: ['where', 'who', 'when', 'why'] },
 { prompt: 'أَنَا أَذْهَبُ إِلَى الْمَدْرَسَةِ', ask: 'What does this sentence mean?', answer: 'I go to school', options: ['I go to school', 'I read a book', 'I eat at home', 'I play outside'] },
 { prompt: 'الْوَلَدُ يَقْرَأُ الْكِتَابَ', ask: 'What does this sentence mean?', answer: 'The boy reads the book', options: ['The boy reads the book', 'The girl writes a letter', 'The boy opens the door', 'The teacher reads aloud'] }
];

export const levelFor = points => points <= 1 ? 'Complete Beginner' : points <= 3 ? 'Beginner' : points <= 6 ? 'Intermediate' : 'Advanced';

export const LEVEL_NOTES = {
 'Complete Beginner': 'You are starting fresh, and that is a great place to be. We will begin with letters, sounds and simple words.',
 'Beginner': 'You know some Arabic already. We will build on your first words and short phrases.',
 'Intermediate': 'You can read and understand quite a lot. We will push you with fuller sentences.',
 'Advanced': 'You already read Arabic with confidence. Expect longer reading and trickier questions.'
};

const KEY = 'lugha-placement';
export const savedPlacement = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };
export const savePlacement = value => { try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* private mode */ } };

export const shuffled = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------------------------------------------------------------------------
// Adaptive placement test (SAT-style). Pure logic; no DOM.
// The first block above (PLACEMENT_QUESTIONS, levelFor) is LEGACY and kept for compatibility.
// ---------------------------------------------------------------------------

export const SECTIONS = ['letters', 'vocab', 'grammar', 'reading', 'listening'];
export const SECTION_LABELS = { letters: 'Letters and sounds', vocab: 'Vocabulary', grammar: 'Grammar', reading: 'Reading', listening: 'Listening' };

// Score cutoffs on the 200-800 scale (lower bound inclusive).
export const LEVEL_BANDS = [
 { level: 'Complete Beginner', min: 200, max: 339 },
 { level: 'Beginner', min: 340, max: 499 },
 { level: 'Intermediate', min: 500, max: 659 },
 { level: 'Advanced', min: 660, max: 800 }
];

// q(section, difficulty, ask, prompt, answer, distractors, audio). The correct option's slot rotates by index.
const raw = [];
const q = (section, difficulty, ask, prompt, answer, distractors, audio = false) => raw.push({ section, difficulty, ask, prompt, answer, distractors, audio });
const WHAT = 'What does this word mean?';
const SENT = 'What does this sentence mean?';
const LISTEN = 'Listen, then choose the meaning.';
const FILL = 'Choose the word that completes the sentence.';

// letters
q('letters', 1, 'Which letter is this?', 'ب', 'Baa', ['Taa', 'Thaa', 'Noon']);
q('letters', 1, 'Which letter is this?', 'م', 'Meem', ['Noon', 'Waaw', 'Daal']);
q('letters', 2, 'Which sound does this letter make?', 'ش', 'sh', ['s', 'th', 'kh']);
q('letters', 2, 'Which of these letters is Jeem?', '', 'ج', ['ح', 'خ', 'ع']);
q('letters', 3, 'How is this letter with its short vowel pronounced?', 'كُ', 'ku', ['ki', 'ka', 'k']);
q('letters', 3, 'Which letter does NOT connect to the letter after it?', '', 'د', ['ب', 'س', 'ل']);
q('letters', 3, 'Which letter is this?', 'ع', 'Ayn', ['Ghayn', 'Haa', 'Alif']);
q('letters', 4, 'What does the sukoon (ْ) on the م tell you?', 'شَمْس', 'The letter has no vowel after it', ['The letter is doubled', 'The vowel is long', 'The letter is silent and skipped']);
q('letters', 4, 'What does the shadda (ّ) on the ر do?', 'مُدَرِّس', 'It doubles the letter', ['It makes the vowel long', 'It removes the vowel', 'It adds an n sound']);
q('letters', 5, 'Which pair are both emphatic (heavy) letters?', '', 'ص and ط', ['س and ز', 'ك and ل', 'ب and م']);
q('letters', 5, 'Which letter is a voiced sound made deep in the throat?', '', 'ع', ['غ', 'خ', 'ه']);
// vocab
q('vocab', 1, WHAT, 'مَرْحَبًا', 'hello', ['thank you', 'goodbye', 'please']);
q('vocab', 1, 'Which colour is this?', 'أَحْمَر', 'red', ['blue', 'green', 'yellow']);
q('vocab', 2, WHAT, 'كِتَاب', 'book', ['door', 'pen', 'house']);
q('vocab', 2, WHAT, 'مَاء', 'water', ['milk', 'bread', 'tea']);
q('vocab', 3, WHAT, 'مَطْبَخ', 'kitchen', ['garden', 'market', 'bedroom']);
q('vocab', 3, WHAT, 'صَدِيق', 'friend', ['teacher', 'neighbour', 'doctor']);
q('vocab', 4, WHAT, 'مَوْعِد', 'appointment', ['passport', 'invoice', 'ticket']);
q('vocab', 4, WHAT, 'نَجَاح', 'success', ['failure', 'journey', 'effort']);
q('vocab', 5, WHAT, 'الْعَدَالَة', 'justice', ['freedom', 'knowledge', 'patience']);
q('vocab', 5, WHAT, 'التَّعَايُش', 'coexistence', ['competition', 'migration', 'pollution']);
// grammar
q('grammar', 1, 'Which pronoun means "I"?', '', 'أَنَا', ['أَنْتَ', 'هُوَ', 'نَحْنُ']);
q('grammar', 1, 'What does this pronoun mean?', 'هُوَ', 'he', ['she', 'you', 'we']);
q('grammar', 2, 'Choose the feminine form of طَالِب (student).', '', 'طَالِبَة', ['طَالِبُونَ', 'طُلَّاب', 'مُطَالَب']);
q('grammar', 2, 'Which word means "the book" (with the definite article)?', '', 'الْكِتَاب', ['كِتَابٌ', 'كِتَابَيْنِ', 'كُتُب']);
q('grammar', 3, FILL, 'أَنَا ____ إِلَى الْمَدْرَسَةِ', 'أَذْهَبُ', ['تَذْهَبِينَ', 'يَذْهَبُونَ', 'نَذْهَبُ']);
q('grammar', 3, FILL + ' (yesterday)', 'أَمْسِ ____ مُحَمَّدٌ إِلَى السُّوقِ', 'ذَهَبَ', ['يَذْهَبُ', 'اذْهَبْ', 'سَيَذْهَبُ']);
q('grammar', 3, 'Choose the preposition: the pen is ON the table.', 'الْقَلَمُ ____ الطَّاوِلَةِ', 'عَلَى', ['فِي', 'مِنْ', 'إِلَى']);
q('grammar', 4, FILL, 'الطَّالِبَانِ ____ فِي الْفَصْلِ', 'جَالِسَانِ', ['جَالِسٌ', 'جَالِسُونَ', 'جَالِسَاتٌ']);
q('grammar', 4, 'Which is the (broken) plural of كِتَاب?', '', 'كُتُب', ['كِتَابَات', 'كَاتِبُونَ', 'مَكْتَبَات']);
q('grammar', 5, FILL, 'لَمْ ____ الطَّالِبُ الدَّرْسَ', 'يَفْهَمْ', ['يَفْهَمُ', 'فَهِمَ', 'سَيَفْهَمُ']);
q('grammar', 5, FILL, 'كَانَ الْجَوُّ ____', 'بَارِدًا', ['بَارِدٌ', 'بَارِدٍ', 'بَارِدَانِ']);
// reading
q('reading', 1, 'What is her name?', 'أَنَا اسْمِي سَارَة.', 'Sara', ['Salma', 'Layla', 'Mariam']);
q('reading', 1, 'What is the house like?', 'هٰذَا بَيْتٌ كَبِيرٌ.', 'big', ['small', 'new', 'old']);
q('reading', 2, 'What does the speaker have?', 'عِنْدِي قِطَّةٌ بَيْضَاءُ.', 'a white cat', ['a black dog', 'a white bird', 'a red car']);
q('reading', 2, 'What does the speaker like?', 'أُحِبُّ الشَّايَ مَعَ الْحَلِيبِ.', 'tea with milk', ['coffee with sugar', 'milk with bread', 'juice with ice']);
q('reading', 3, 'What does the speaker do right after waking up?', 'أَسْتَيْقِظُ فِي السَّاعَةِ السَّابِعَةِ، ثُمَّ أَشْرَبُ الْقَهْوَةَ وَأَذْهَبُ إِلَى الْعَمَلِ.', 'drinks coffee', ['goes to work', 'reads a newspaper', 'eats lunch']);
q('reading', 3, 'What did Layla buy?', 'ذَهَبَتْ لَيْلَى إِلَى السُّوقِ أَمْسِ وَاشْتَرَتْ تُفَّاحًا وَخُبْزًا.', 'apples and bread', ['tea and sugar', 'books and pens', 'fish and rice']);
q('reading', 4, 'Why did Ahmad stay at home?', 'كَانَ الْجَوُّ بَارِدًا جِدًّا، لِذٰلِكَ بَقِيَ أَحْمَدُ فِي الْبَيْتِ وَشَرِبَ شَايًا سَاخِنًا.', 'The weather was very cold', ['He was ill', 'He had guests', 'He was tired of work']);
q('reading', 4, 'What is the speaker\'s problem?', 'أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ لِأَنَّ جَدَّتِي تَتَكَلَّمُهَا، لٰكِنَّنِي لَا أَجِدُ وَقْتًا كَافِيًا لِلدِّرَاسَةِ.', 'not enough time to study', ['no one to teach them', 'dislikes the language', 'grandmother refuses to speak it']);
q('reading', 5, 'Why did the manager insist on continuing?', 'رَغْمَ أَنَّ الْمُشْرُوعَ كَانَ مُكَلِّفًا، فَقَدْ أَصَرَّ الْمُدِيرُ عَلَى الِاسْتِمْرَارِ فِيهِ، مُعْتَبِرًا أَنَّ الْفَائِدَةَ الْمُسْتَقْبَلِيَّةَ تَفُوقُ التَّكَالِيفَ.', 'He believed future benefits outweigh the costs', ['The project was cheap', 'Investors forced him', 'The staff voted to continue']);
q('reading', 5, 'What does the sentence say about being rich?', 'لَيْسَ الْغَنِيُّ مَنْ يَمْلِكُ الْكَثِيرَ، بَلْ مَنْ يَقْنَعُ بِمَا عِنْدَهُ.', 'True richness is being content with what you have', ['Rich people own the most', 'Richness comes from hard work', 'Contentment is impossible for the rich']);
// listening
q('listening', 1, LISTEN, 'مَرْحَبًا', 'hello', ['goodbye', 'thank you', 'please'], true);
q('listening', 1, LISTEN, 'اثْنَان', 'two', ['three', 'one', 'four'], true);
q('listening', 2, LISTEN, 'شُكْرًا', 'thank you', ['hello', 'sorry', 'welcome'], true);
q('listening', 2, LISTEN, 'قِطَّة', 'cat', ['dog', 'bird', 'fish'], true);
q('listening', 3, LISTEN, 'أَيْنَ الْمَطْعَمُ؟', 'Where is the restaurant?', ['What time is it?', 'How much is this?', 'Who is he?'], true);
q('listening', 3, LISTEN, 'أُرِيدُ كُوبَ مَاءٍ', 'I want a glass of water', ['I want a cup of tea', 'I have a bottle of water', 'Where is the water?'], true);
q('listening', 4, LISTEN, 'سَأُسَافِرُ إِلَى الْقَاهِرَةِ الْأُسْبُوعَ الْقَادِمَ', 'I will travel to Cairo next week', ['I travelled to Cairo last week', 'I live in Cairo this week', 'I am leaving Cairo next week'], true);
q('listening', 4, LISTEN, 'هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي مِنْ فَضْلِكَ؟', 'Could you help me, please?', ['Could you wait for me, please?', 'Can I help you?', 'Do you know him?'], true);
q('listening', 5, LISTEN, 'لَوْلَا الْمَطَرُ لَذَهَبْنَا إِلَى الْمُتَنَزَّهِ', 'If it were not for the rain, we would have gone to the park', ['Because of the rain, we went to the park', 'We hope the rain stops so we can go', 'The park was closed due to the rain'], true);
q('listening', 5, LISTEN, 'مَنْ جَدَّ وَجَدَ', 'Whoever strives will find success', ['Whoever searches will lose', 'Whoever waits will be rewarded', 'Whoever travels will get tired'], true);

export const PLACEMENT_BANK = raw.map((r, i) => {
 const options = [...r.distractors];
 options.splice(i % (options.length + 1), 0, r.answer); // vary the correct slot
 return { id: `${r.section}-${r.difficulty}-${i + 1}`, section: r.section, difficulty: r.difficulty, ask: r.ask, prompt: r.prompt, audio: r.audio, answer: r.answer, options };
});

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const levelForScore = score => LEVEL_BANDS.find(b => score <= b.max)?.level || 'Advanced';
const seededShuffle = (list, random) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const SUMMARIES = {
 'Complete Beginner': 'You are at the very start of your Arabic journey, so we will begin with letters, sounds and first words.',
 'Beginner': 'You recognise some letters and everyday words, so we will build up short phrases and simple sentences.',
 'Intermediate': 'You can follow simple sentences and daily-life Arabic, so we will work on fuller reading, past tense and agreement.',
 'Advanced': 'You read and understand Arabic with confidence, so expect longer passages, idioms and formal language.'
};

export function createPlacement({ length = 14, bank = PLACEMENT_BANK, random = Math.random } = {}) {
 const total = Math.min(length, bank.length);
 const sections = SECTIONS.filter(s => bank.some(b => b.section === s));
 const used = new Set();
 const log = []; // { id, section, difficulty, correct }
 let theta = 2.5;
 let pending = null;

 const pick = () => {
  const want = sections[log.length % sections.length];
  let pool = bank.filter(b => !used.has(b.id) && b.section === want);
  if (!pool.length) pool = bank.filter(b => !used.has(b.id));
  if (!pool.length) return null;
  const best = Math.min(...pool.map(b => Math.abs(b.difficulty - theta)));
  const ties = pool.filter(b => Math.abs(b.difficulty - theta) - best < 1e-9);
  return ties[Math.floor(random() * ties.length) % ties.length];
 };

 return {
  next() {
   if (log.length >= total) return null;
   if (pending) return pending.view;
   const item = pick();
   if (!item) return null;
   used.add(item.id);
   const { answer, ...rest } = item;
   pending = { item, view: { ...rest, options: seededShuffle(item.options, random) } };
   return pending.view;
  },
  answer(questionId, chosenText) {
   if (!pending || pending.item.id !== questionId) throw new Error('No matching pending question');
   const { item } = pending;
   const correct = chosenText != null && chosenText === item.answer;
   const step = Math.max(0.35, 1.0 - 0.1 * log.length);
   theta = clamp(theta + (correct ? step : -step), 1, 5);
   log.push({ id: item.id, section: item.section, difficulty: item.difficulty, correct });
   pending = null;
   return { correct, explanation: correct ? 'Correct.' : `The correct answer was: ${item.answer}` };
  },
  get done() { return log.length >= total || (!pending && used.size >= bank.length); },
  progress() { return { answered: log.length, total }; },
  result() {
   const correct = log.filter(l => l.correct).length;
   const n = log.length;
   const acc = n ? correct / n : 0;
   const thetaScore = 200 + 600 * (theta - 1) / 4;
   const accScore = 200 + 600 * acc;
   const score = clamp(Math.round(0.7 * thetaScore + 0.3 * accScore), 200, 800);
   const level = levelForScore(score);
   const secs = {};
   for (const s of SECTIONS) {
    const rows = log.filter(l => l.section === s);
    const c = rows.filter(l => l.correct).length;
    secs[s] = { correct: c, total: rows.length, pct: rows.length ? Math.round(100 * c / rows.length) : 0 };
   }
   const asked = SECTIONS.filter(s => secs[s].total > 0);
   return {
    score, level, theta: Math.round(theta * 100) / 100, correct, total: n, sections: secs,
    strengths: asked.filter(s => secs[s].pct >= 75),
    weaknesses: asked.filter(s => secs[s].pct <= 50),
    summary: SUMMARIES[level]
   };
  }
 };
}
