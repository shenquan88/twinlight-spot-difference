// Every tuning number, colour and label the game shell uses, in one place.
// Scene art keeps its own palettes beside its drawing code; this file owns the frame around it.

export const VIEW = { width: 600, height: 450, backing: 1200 };

export const CHAPTER_COUNT = 4;

export const SCORING = {
  findBase: 100,
  hintDiscount: 0.5,
  missPenalty: 10,
  missTimePenaltyMs: 5000,
  hintTimePenaltyMs: 5000,
  timeBonusPerSecond: 5,
  hintsPerChapter: 3,
};

export const TIMER = {
  lowRatio: 0.25,
  criticalSeconds: 10,
};

export const HINT_PULSE_MS = 2800;

export const MARKER = {
  ringColor: '#FFE066',
  ringHalo: 'rgba(8, 14, 26, 0.78)',
  fillColor: 'rgba(255, 224, 102, 0.16)',
  badgeColor: '#34D399',
  badgeInk: '#06231A',
  hintColor: '#7DD3FC',
  missColor: '#FF6B6B',
  floatColor: '#FFE9A8',
};

export const STORAGE = {
  best: 'twinlight.best.v1',
  muted: 'twinlight.muted.v1',
};

export const SIDE = { LEFT: 'left', RIGHT: 'right' };

export const SCREEN = {
  TITLE: 'title',
  INTRO: 'intro',
  PLAYING: 'playing',
  PAUSED: 'paused',
  CHAPTER_CLEAR: 'chapterClear',
  TIME_UP: 'timeUp',
  FINALE: 'finale',
};
