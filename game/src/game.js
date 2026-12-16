// The rules of Twinlight, kept free of any drawing: chapters, the countdown, click judging,
// hints, scoring, stars and the run summary. The shell feeds it time and clicks; it answers
// with state and events.

import { SCORING, HINT_PULSE_MS, SCREEN } from './config.js';

const HIT_TOLERANCE = 5;

export function createGame(scenes, hooks = {}) {
  const onChange = hooks.onChange || (() => {});
  const onEvent = hooks.onEvent || (() => {});

  const state = {
    screen: SCREEN.TITLE,
    chapterIndex: 0,
    found: new Set(),
    foundAt: new Map(),
    hint: null,
    hintsLeft: SCORING.hintsPerChapter,
    hintsUsed: 0,
    misses: 0,
    hits: 0,
    streak: 0,
    score: 0,
    chapterScore: 0,
    timeLeftMs: 0,
    chapterResults: [],
    effects: [],
    best: 0,
    lastBonus: 0,
    lastStars: 0,
    now: 0,
  };

  const scene = () => scenes[state.chapterIndex];
  const total = () => scene().differences.length;
  const remaining = () => total() - state.found.size;

  function emit() {
    onChange(state);
  }

  function fire(name, detail) {
    onEvent(name, detail);
    emit();
  }

  function resetChapter(index) {
    state.chapterIndex = index;
    state.found = new Set();
    state.foundAt = new Map();
    state.hint = null;
    state.hintsLeft = SCORING.hintsPerChapter;
    state.hintsUsed = 0;
    state.misses = 0;
    state.hits = 0;
    state.streak = 0;
    state.chapterScore = 0;
    state.timeLeftMs = scene().timeLimit * 1000;
    state.effects = [];
    state.lastBonus = 0;
    state.lastStars = 0;
  }

  function startRun() {
    state.score = 0;
    state.chapterResults = [];
    resetChapter(0);
    state.screen = SCREEN.INTRO;
    fire('intro');
  }

  function beginPlay(now) {
    state.now = now;
    state.screen = SCREEN.PLAYING;
    fire('play');
  }

  function tick(now) {
    const dt = Math.max(0, Math.min(now - state.now, 250));
    state.now = now;
    if (state.screen !== SCREEN.PLAYING) return;
    state.timeLeftMs = Math.max(0, state.timeLeftMs - dt);
    if (state.hint && now > state.hint.until) state.hint = null;
    if (state.effects.length > 0) {
      state.effects = state.effects.filter((fx) => now - fx.t0 < fx.dur);
    }
    if (state.timeLeftMs <= 0) {
      state.screen = SCREEN.TIME_UP;
      state.hint = null;
      fire('timeUp');
    }
  }

  function pushEffect(effect) {
    state.effects.push({ t0: state.now, ...effect });
  }

  function handleClick(side, x, y) {
    if (state.screen !== SCREEN.PLAYING) return;
    const target = scene().differences.find((d) => {
      if (state.found.has(d.id)) return false;
      const dx = x - d.x;
      const dy = y - d.y;
      return Math.hypot(dx, dy) <= d.r + HIT_TOLERANCE;
    });
    if (target) recordHit(target, side, x, y);
    else recordMiss(side, x, y);
  }

  function recordHit(diff, side, x, y) {
    const hinted = Boolean(state.hint && state.hint.diffId === diff.id);
    const base = Math.round(SCORING.findBase * scene().scoreMul);
    const points = hinted ? Math.round(base * SCORING.hintDiscount) : base;
    state.found.add(diff.id);
    state.foundAt.set(diff.id, state.now);
    state.hint = null;
    state.hits += 1;
    state.streak += 1;
    state.chapterScore += points;
    pushEffect({ kind: 'ring', side, x: diff.x, y: diff.y, r: diff.r, dur: 520 });
    pushEffect({ kind: 'burst', side, x: diff.x, y: diff.y, r: diff.r, dur: 700 });
    pushEffect({ kind: 'float', side, x, y: y - 8, text: `+${points}`, tone: 'good', dur: 950 });
    if (remaining() === 0) finishChapter();
    else fire('find', { diff, points, hinted });
  }

  function recordMiss(side, x, y) {
    state.misses += 1;
    state.streak = 0;
    state.chapterScore = Math.max(0, state.chapterScore - SCORING.missPenalty);
    state.timeLeftMs = Math.max(0, state.timeLeftMs - SCORING.missTimePenaltyMs);
    pushEffect({ kind: 'ripple', side, x, y, dur: 620 });
    pushEffect({
      kind: 'float',
      side,
      x,
      y: y - 10,
      text: `-${SCORING.missPenalty}  -${SCORING.missTimePenaltyMs / 1000}s`,
      tone: 'bad',
      dur: 950,
    });
    if (state.timeLeftMs <= 0) {
      state.screen = SCREEN.TIME_UP;
      state.hint = null;
      fire('timeUp');
      return;
    }
    fire('miss', { side, x, y });
  }

  function useHint(now) {
    if (state.screen !== SCREEN.PLAYING) return false;
    if (state.hintsLeft <= 0 || state.hint) return false;
    const next = scene().differences.find((d) => !state.found.has(d.id));
    if (!next) return false;
    state.now = now;
    state.hintsLeft -= 1;
    state.hintsUsed += 1;
    state.hint = { diffId: next.id, startedAt: now, until: now + HINT_PULSE_MS };
    state.timeLeftMs = Math.max(0, state.timeLeftMs - SCORING.hintTimePenaltyMs);
    if (state.timeLeftMs <= 0) {
      state.screen = SCREEN.TIME_UP;
      state.hint = null;
      fire('timeUp');
      return true;
    }
    fire('hint', { diff: next });
    return true;
  }

  function starsFor(timeLeftMs, limitMs, hintsUsed, misses) {
    const ratio = timeLeftMs / limitMs;
    if (ratio >= 0.35 && hintsUsed === 0 && misses <= 2) return 3;
    if (ratio >= 0.12) return 2;
    return 1;
  }

  function finishChapter() {
    const s = scene();
    const bonus = Math.round((state.timeLeftMs / 1000) * SCORING.timeBonusPerSecond);
    const stars = starsFor(state.timeLeftMs, s.timeLimit * 1000, state.hintsUsed, state.misses);
    state.chapterScore += bonus;
    state.score += state.chapterScore;
    state.lastBonus = bonus;
    state.lastStars = stars;
    state.hint = null;
    state.chapterResults.push({
      id: s.id,
      chapter: s.chapter,
      title: s.title,
      total: total(),
      timeLeftMs: state.timeLeftMs,
      timeLimitMs: s.timeLimit * 1000,
      misses: state.misses,
      hintsUsed: state.hintsUsed,
      bonus,
      stars,
      score: state.chapterScore,
      accent: s.accent,
    });
    state.screen = SCREEN.CHAPTER_CLEAR;
    fire('chapterClear', { stars, bonus });
  }

  function nextChapter(now) {
    if (state.chapterIndex + 1 < scenes.length) {
      resetChapter(state.chapterIndex + 1);
      state.screen = SCREEN.INTRO;
      state.now = now;
      fire('intro');
    } else {
      state.screen = SCREEN.FINALE;
      state.now = now;
      fire('finale');
    }
  }

  function retryChapter(now) {
    resetChapter(state.chapterIndex);
    state.screen = SCREEN.INTRO;
    state.now = now;
    fire('intro');
  }

  function togglePause(now) {
    if (state.screen === SCREEN.PLAYING) {
      state.screen = SCREEN.PAUSED;
      state.now = now;
      fire('pause');
    } else if (state.screen === SCREEN.PAUSED) {
      state.now = now;
      state.screen = SCREEN.PLAYING;
      fire('resume');
    }
  }

  function quitToTitle() {
    state.screen = SCREEN.TITLE;
    state.hint = null;
    fire('title');
  }

  return {
    state,
    scene,
    total,
    remaining,
    startRun,
    beginPlay,
    tick,
    handleClick,
    useHint,
    nextChapter,
    retryChapter,
    togglePause,
    quitToTitle,
    emit,
  };
}
