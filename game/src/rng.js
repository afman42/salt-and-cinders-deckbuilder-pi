// Small serializable random stream: every shuffle, route and reward shares the run seed.
export function random(s) { let t = s.rng += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
export const pick = (s, items) => items[Math.floor(random(s) * items.length)];
export function shuffle(s, items) { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random(s) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
