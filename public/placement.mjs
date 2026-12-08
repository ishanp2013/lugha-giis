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
