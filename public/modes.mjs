// Learning preferences: which Arabic to learn (track) and how playful the interface is (style).
// Stored on the device today; the account proposal in docs/ACCOUNTS.md moves these into the learner profile.
const KEY = 'lugha-prefs';

export const TRACKS = {
 school: { label: 'School Arabic', blurb: 'Follows your school curriculum, grade by grade.' },
 standard: { label: 'Standard Arabic', blurb: 'Everyday Arabic for talking with people: greetings, food, travel and more.' }
};

export const STYLES = {
 explorer: { label: 'Playful', blurb: 'Bright colours, a learning path, mini-games and celebrations.' },
 focus: { label: 'Focused', blurb: 'Calm and quick, with little decoration. Best for older learners.' }
};

const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };

export const getPrefs = () => {
 const p = read();
 return { track: p.track === 'standard' ? 'standard' : 'school', style: p.style === 'focus' || p.style === 'explorer' ? p.style : 'auto', age: p.age || '' };
};

export const setPrefs = patch => {
 const next = { ...read(), ...patch };
 try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
 apply();
 window.dispatchEvent(new CustomEvent('lugha-prefs', { detail: getPrefs() }));
 return getPrefs();
};

// Younger learners get the playful style by default, older ones the focused one.
export const styleFor = ({ grade, age } = {}) => {
 const p = getPrefs();
 if (p.style !== 'auto') return p.style;
 if (p.track === 'standard' && (age || p.age)) return (age || p.age) === 'child' ? 'explorer' : 'focus';
 const g = Number(grade);
 return Number.isFinite(g) && g >= 7 ? 'focus' : 'explorer';
};

let lastGrade = 5;
export const apply = grade => {
 if (grade !== undefined) lastGrade = grade;
 const style = styleFor({ grade: lastGrade });
 document.body.dataset.style = style;
 return style;
};
