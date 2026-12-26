// One levelling rule for the server, the preview and every screen.
export const LEVEL_TITLES = ['Seedling', 'Wanderer', 'Traveller', 'Navigator', 'Explorer', 'Scholar', 'Storyteller', 'Guide', 'Sage', 'Master'];
export const xpForLevel = n => 50 * (n - 1) * n / 2; // level 1: 0 XP, 2: 50, 3: 150, 4: 300, 5: 500 ...
export const levelNumber = total => { let n = 1; while (total >= xpForLevel(n + 1)) n++; return n; };
export const levelTitle = n => LEVEL_TITLES[Math.min(n, LEVEL_TITLES.length) - 1];
