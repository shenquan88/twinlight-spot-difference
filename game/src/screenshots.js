// Staged game states for the promo screenshots (?shot=cover|bakery|hard|finale). Each preset
// only fills the game state with a real mid-play position; the normal renderer draws it, so
// every screenshot is a true render of the game's own code.

import { SCREEN } from './config.js';

const RESULTS = {
  bakery: { id: 'bakery', chapter: 1, title: 'Sunrise Bakery', total: 5, timeLeftMs: 41200, timeLimitMs: 90000, misses: 1, hintsUsed: 0, bonus: 206, stars: 3, score: 720, accent: '#FFB45E' },
  harbor: { id: 'harbor', chapter: 2, title: 'Lantern Harbor', total: 6, timeLeftMs: 38400, timeLimitMs: 85000, misses: 0, hintsUsed: 0, bonus: 230, stars: 3, score: 1102, accent: '#FFC857' },
  skywhistle: { id: 'skywhistle', chapter: 3, title: 'Skywhistle Fair', total: 7, timeLeftMs: 20100, timeLimitMs: 80000, misses: 2, hintsUsed: 1, bonus: 100, stars: 2, score: 1320, accent: '#7DD3FC' },
  reef: { id: 'reef', chapter: 4, title: 'Coral Parade', total: 8, timeLeftMs: 16500, timeLimitMs: 75000, misses: 2, hintsUsed: 1, bonus: 82, stars: 2, score: 1680, accent: '#FF8FB1' },
};

export const SHOT_NAMES = ['cover', 'bakery', 'hard', 'finale'];

export function stageShot(game, name, now) {
  const state = game.state;
  const scenes = game.scenes;
  if (!scenes || !SHOT_NAMES.includes(name)) return false;

  const setup = (chapterIndex, foundIds, timeLeftMs, extra = {}) => {
    const scene = scenes[chapterIndex];
    state.chapterIndex = chapterIndex;
    state.found = new Set(foundIds);
    state.foundAt = new Map(foundIds.map((id) => [id, now - 6000]));
    state.hint = null;
    state.hintsLeft = extra.hintsLeft ?? 3;
    state.hintsUsed = extra.hintsUsed ?? 0;
    state.misses = extra.misses ?? 0;
    state.hits = foundIds.length;
    state.streak = 0;
    state.chapterScore = extra.chapterScore ?? 0;
    state.score = extra.score ?? 0;
    state.timeLeftMs = timeLeftMs;
    state.effects = [];
    state.screen = SCREEN.PLAYING;
    state.now = now;
    state.chapterResults = extra.results ?? [];
    state.lastBonus = 0;
    state.lastStars = 0;
    void scene;
  };

  if (name === 'cover') {
    setup(1, ['moon', 'band', 'flag'], 51000, {
      chapterScore: 360,
      score: 720,
      results: [RESULTS.bakery],
    });
    return true;
  }
  if (name === 'bakery') {
    setup(0, ['cat', 'flag'], 64000, {
      chapterScore: 200,
      score: 0,
      misses: 1,
      hintsUsed: 1,
      hintsLeft: 2,
    });
    state.hint = { diffId: 'flower', startedAt: now - 700, until: now + 2100 };
    return true;
  }
  if (name === 'hard') {
    setup(3, ['turtle', 'seahorse', 'jelly', 'bluefish', 'fan'], 9400, {
      chapterScore: 800,
      score: 3142,
      misses: 3,
      hintsUsed: 2,
      hintsLeft: 1,
      results: [RESULTS.bakery, RESULTS.harbor, RESULTS.skywhistle],
    });
    return true;
  }
  if (name === 'finale') {
    const results = [RESULTS.bakery, RESULTS.harbor, RESULTS.skywhistle, RESULTS.reef];
    setup(3, scenes[3].differences.map((d) => d.id), 16500, {
      chapterScore: 1680,
      score: 4822,
      misses: 2,
      hintsUsed: 1,
      hintsLeft: 2,
      results,
    });
    state.screen = SCREEN.FINALE;
    state.best = 4822;
    return true;
  }
  return false;
}
