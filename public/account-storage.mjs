/* Progress kept in the browser belongs to one account. When someone else signs in on the same device,
   the previous person's entries are put away and the new person's are brought back. */
const OWNER = 'lugha-owner', STORE = 'lugha-store:';
const DEVICE = new Set([OWNER, 'lugha-practice-published', 'lugha-preview-course']); // shared by the whole device

export function useAccount(owner, storage = globalThis.localStorage) {
  try {
    const previous = storage.getItem(OWNER);
    if (previous === owner) return;
    if (previous) {
      const mine = {};
      for (const key of Array.from({ length: storage.length }, (_, i) => storage.key(i))) {
        if (key.startsWith('lugha') && !key.startsWith(STORE) && !DEVICE.has(key)) mine[key] = storage.getItem(key);
      }
      Object.keys(mine).forEach(key => storage.removeItem(key));
      try { storage.setItem(STORE + previous, JSON.stringify(mine)); } catch { /* storage full: still never hand it to the next person */ }
      const theirs = JSON.parse(storage.getItem(STORE + owner) || '{}');
      storage.removeItem(STORE + owner);
      Object.entries(theirs).forEach(([key, value]) => storage.setItem(key, value));
    }
    storage.setItem(OWNER, owner);
  } catch { /* storage is unavailable, so there is nothing to share */ }
}
