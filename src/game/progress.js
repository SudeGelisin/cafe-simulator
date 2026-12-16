import { useSyncExternalStore } from 'react';
import { GAME_CONSTANTS } from '../config/cafeConfig';

const KEY = 'bean-bloom-progress-v1';
const BASE_PREP = GAME_CONSTANTS.PREP_DURATION_SECONDS;

export const UPGRADES = [
  { id: 'speed', icon: '⚡', name: 'Turbo Machines', desc: 'Prep time 20% faster per level', max: 3, costs: [100, 200, 300] },
  { id: 'patience', icon: '🪑', name: 'Cozy Seats', desc: 'Guests wait 15% longer per level', max: 3, costs: [100, 200, 300] },
  { id: 'tips', icon: '💖', name: 'Charm School', desc: 'Tips are 50% bigger per level', max: 2, costs: [150, 300] },
];

let saved = { coins: 0, levels: { speed: 0, patience: 0, tips: 0 } };
try {
  const raw = JSON.parse(localStorage.getItem(KEY));
  if (raw && typeof raw.coins === 'number') {
    saved = { coins: raw.coins, levels: { ...saved.levels, ...(raw.levels || {}) } };
  }
} catch (e) {
  /* ignore */
}

let shift = { streak: 0, mult: 1, bestMult: 1, tips: 0, earned: 0 };
let snapshot = null;
const listeners = new Set();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch (e) {
    /* ignore */
  }
}

function emit() {
  snapshot = { coins: saved.coins, levels: { ...saved.levels }, ...shift };
  listeners.forEach((l) => l());
}
emit();

function applyConstants() {
  GAME_CONSTANTS.PREP_DURATION_SECONDS = BASE_PREP * (1 - 0.2 * saved.levels.speed);
}

export const progress = {
  startShift() {
    shift = { streak: 0, mult: 1, bestMult: 1, tips: 0, earned: 0 };
    applyConstants();
    emit();
  },
  patienceMultiplier() {
    return 1 + 0.15 * saved.levels.patience;
  },
  registerServe(patienceRatio, base) {
    shift.streak += 1;
    shift.mult = 1 + Math.min(3, Math.floor(shift.streak / 2));
    shift.bestMult = Math.max(shift.bestMult, shift.mult);
    const tip =
      patienceRatio >= 0.25
        ? Math.max(1, Math.round(5 * patienceRatio * (1 + 0.5 * saved.levels.tips)))
        : 0;
    const points = base * shift.mult + tip;
    const coins = 10 * shift.mult + tip;
    shift.tips += tip;
    shift.earned += coins;
    saved.coins += coins;
    save();
    emit();
    return { points, tip, mult: shift.mult, coins };
  },
  registerFail() {
    shift.streak = 0;
    shift.mult = 1;
    emit();
  },
  buy(id) {
    const u = UPGRADES.find((x) => x.id === id);
    if (!u) return false;
    const lvl = saved.levels[id] || 0;
    if (lvl >= u.max) return false;
    const cost = u.costs[lvl];
    if (saved.coins < cost) return false;
    saved.coins -= cost;
    saved.levels[id] = lvl + 1;
    save();
    applyConstants();
    emit();
    return true;
  },
};

function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useProgress() {
  return useSyncExternalStore(subscribe, () => snapshot);
}