/* Grade-based difficulty for LUGHA. A student's grade (set by their school, or chosen in Settings) picks one of four tiers.
   The tier tunes lesson exercises, question sizes and the Adventure game. */
export const GRADES = ['KG', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
export const DEFAULT_GRADE = 'Grade 5';

export function gradeNumber(grade) {
 const text = String(grade ?? '').trim();
 if (!text) return 5;
 if (/^(kg|k|kindergarten|pre|nursery|fs)/i.test(text)) return 0;
 const match = text.match(/\d+/);
 return match ? Math.max(0, Math.min(12, Number(match[0]))) : 5;
}

export const TIERS = [
 {
  id: 'explorer', index: 0, name: 'Explorer', emoji: '🌱', blurb: 'Gentle and playful', max: 3, difficulty: 'Gentle',
  lesson: { matchSize: 3, bankMax: 3, practice: 1 },
  game: { tokens: 2, speed: 0.7, hazards: 0.5, chunks: -1, gapMax: 2, movers: 0.5, listen: [1], words: { maxLen: 8, maxWords: 1 } }
 },
 {
  id: 'adventurer', index: 1, name: 'Adventurer', emoji: '🧭', blurb: 'A balanced challenge', max: 6, difficulty: 'Standard',
  lesson: { matchSize: 4, bankMax: 5, practice: 1 },
  game: { tokens: 3, speed: 1, hazards: 1, chunks: 0, gapMax: 3, movers: 1, listen: [1], words: { maxLen: 16, maxWords: 2 } }
 },
 {
  id: 'champion', index: 2, name: 'Champion', emoji: '🏆', blurb: 'Faster, with more listening', max: 9, difficulty: 'Challenge',
  lesson: { matchSize: 4, bankMax: 6, practice: 2 },
  game: { tokens: 3, speed: 1.25, hazards: 1.3, chunks: 1, gapMax: 4, movers: 1.5, listen: [1, 2], words: { maxLen: 18, maxWords: 2 } }
 },
 {
  id: 'master', index: 3, name: 'Master', emoji: '🔥', blurb: 'The full challenge', max: 12, difficulty: 'Challenge',
  lesson: { matchSize: 4, bankMax: 6, practice: 2 },
  game: { tokens: 4, speed: 1.5, hazards: 1.6, chunks: 2, gapMax: 4, movers: 2, listen: [0, 1, 2], words: { maxLen: 22, maxWords: 3 } }
 }
];

/** The tier for a profile. Students using reading supports (Special/Dyslexia layouts or short steps) get one tier easier. */
export function tierFor(profile = {}) {
 const grade = GRADES.includes(profile.grade) ? profile.grade : (profile.grade ? String(profile.grade) : DEFAULT_GRADE);
 const n = gradeNumber(grade);
 let index = TIERS.findIndex(t => n <= t.max);
 if (index < 0) index = TIERS.length - 1;
 const supported = (profile.mode && profile.mode !== 'Normal') || profile.simplified === true;
 if (supported) index = Math.max(0, index - 1);
 const tier = TIERS[index];
 return { ...tier, grade, gradeNumber: n, locked: profile.gradeLocked === true, eased: Boolean(supported && index !== TIERS.findIndex(t => n <= t.max)), difficulty: supported ? 'Gentle' : tier.difficulty };
}
