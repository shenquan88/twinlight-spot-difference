// Boot, input and the frame loop. The page holds one canvas per picture plus a DOM HUD; this
// file wires pointer and keyboard input to the game, keeps the overlay cards in sync and asks
// the renderer to paint every frame.

import { SCENES } from './scenes/index.js';
import { SCREEN, STORAGE, VIEW, SIDE } from './config.js';
import { createGame } from './game.js';
import { createRenderer } from './renderer.js';
import { overlayHtml } from './overlay.js';
import { createAudio } from './audio.js';
import { stageShot } from './screenshots.js';

const $ = (id) => document.getElementById(id);

const els = {
  app: $('app'),
  canvasLeft: $('canvasLeft'),
  canvasRight: $('canvasRight'),
  panelLeft: $('panelLeft'),
  panelRight: $('panelRight'),
  chapterChip: $('chapterChip'),
  chapterNum: $('chapterNum'),
  chapterTitle: $('chapterTitle'),
  scoreValue: $('scoreValue'),
  hintBtn: $('hintBtn'),
  hintCount: $('hintCount'),
  soundBtn: $('soundBtn'),
  pauseBtn: $('pauseBtn'),
  timerBlock: $('timerBlock'),
  timerValue: $('timerValue'),
  timerFill: $('timerFill'),
  remainBlock: $('remainBlock'),
  remainNum: $('remainNum'),
  remainWord: $('remainWord'),
  pips: $('pips'),
  chapterDots: $('chapterDots'),
  overlay: $('overlay'),
  status: $('status'),
};

const audio = createAudio();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(STORAGE.best) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(STORAGE.best, String(value));
  } catch {
    // Private windows simply keep the best score for this visit.
  }
}

function readMuted() {
  try {
    return window.localStorage.getItem(STORAGE.muted) === '1';
  } catch {
    return false;
  }
}

const now = () => performance.now();

const game = createGame(SCENES, {
  onChange: () => sync(),
  onEvent: (name, detail) => handleGameEvent(name, detail),
});
game.scenes = SCENES;
game.chapterCount = SCENES.length;
game.state.best = readBest();

const renderer = createRenderer(game, els);

let overlayKey = '';
let muted = readMuted();
audio.setMuted(muted);
updateSoundButton();

function announce(message) {
  els.status.textContent = message;
}

function handleGameEvent(name, detail) {
  if (name === 'find') {
    audio.find(game.state.streak);
    announce(`Found: ${detail.diff.name}. ${game.remaining()} left.`);
  } else if (name === 'miss') {
    audio.miss();
    shakePanel(detail.side);
    announce(`Not a difference. ${game.remaining()} left.`);
  } else if (name === 'hint') {
    audio.hint();
    announce(`Hint: look near ${detail.diff.name.toLowerCase()}.`);
  } else if (name === 'timeUp') {
    audio.timeUp();
    announce("Time's up.");
  } else if (name === 'chapterClear') {
    audio.chapterClear();
    announce(`Chapter complete with ${detail.stars} stars.`);
  } else if (name === 'finale') {
    if (game.state.score > game.state.best) {
      game.state.best = game.state.score;
      saveBest(game.state.best);
    }
    audio.finale();
    announce(`Stroll complete. Total score ${game.state.score}.`);
  } else if (name === 'intro') {
    announce(`Chapter ${game.scene().chapter}: ${game.scene().title}. ${game.scene().differences.length} differences.`);
  } else if (name === 'title') {
    overlayKey = '';
  } else if (name === 'pause' || name === 'resume') {
    audio.tap();
  }
}

function shakePanel(side) {
  const panel = side === SIDE.LEFT ? els.panelLeft : els.panelRight;
  panel.classList.remove('is-shake');
  void panel.offsetWidth;
  panel.classList.add('is-shake');
  window.setTimeout(() => panel.classList.remove('is-shake'), 460);
}

function sync() {
  const state = game.state;
  els.app.dataset.screen = state.screen;
  const showOverlay = state.screen !== SCREEN.PLAYING;
  els.overlay.hidden = !showOverlay;
  if (showOverlay) {
    const key = `${state.screen}:${state.chapterIndex}:${state.chapterResults.length}:${state.best}`;
    if (key !== overlayKey) {
      overlayKey = key;
      const view = overlayHtml(state, game, SCENES);
      els.overlay.innerHTML = view ? `<div class="overlay-backdrop"></div>${view.html}` : '';
      const primary = els.overlay.querySelector('.btn-primary');
      if (primary) primary.focus({ preventScroll: true, focusVisible: false });
    }
  } else if (overlayKey !== '') {
    overlayKey = '';
    els.overlay.innerHTML = '';
  }
  renderer.updateHud(state.now);
}

function updateSoundButton() {
  els.soundBtn.dataset.muted = String(muted);
  els.soundBtn.setAttribute('aria-pressed', String(!muted));
  els.soundBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
  els.soundBtn.innerHTML = muted ? '&#128263;' : '&#128266;';
}

function toggleSound() {
  muted = !muted;
  audio.setMuted(muted);
  try {
    window.localStorage.setItem(STORAGE.muted, muted ? '1' : '0');
  } catch {
    // ignore storage errors
  }
  updateSoundButton();
  if (!muted) audio.tap();
}

function handleAction(action) {
  audio.unlock();
  const t = now();
  switch (action) {
    case 'start':
    case 'again':
      audio.tap();
      game.startRun();
      break;
    case 'begin':
      audio.tap();
      game.beginPlay(t);
      break;
    case 'resume':
      game.togglePause(t);
      break;
    case 'retry':
      game.retryChapter(t);
      break;
    case 'quit':
      game.quitToTitle();
      break;
    case 'next':
      audio.tap();
      game.nextChapter(t);
      break;
    default:
      break;
  }
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

function wireInput() {
  const bindCanvas = (canvas, side) => {
    canvas.addEventListener('pointerdown', (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      audio.unlock();
      const p = canvasPoint(canvas, event);
      game.handleClick(side, p.x, p.y);
    });
  };
  bindCanvas(els.canvasLeft, SIDE.LEFT);
  bindCanvas(els.canvasRight, SIDE.RIGHT);

  els.hintBtn.addEventListener('click', () => {
    audio.unlock();
    game.useHint(now());
  });
  els.soundBtn.addEventListener('click', toggleSound);
  els.pauseBtn.addEventListener('click', () => {
    audio.unlock();
    game.togglePause(now());
  });
  els.overlay.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-action]');
    if (btn) handleAction(btn.dataset.action);
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (key === 'm' || key === 'M') {
      toggleSound();
      return;
    }
    const state = game.state;
    const activate = key === 'Enter' || key === ' ';
    if (activate) {
      if (state.screen === SCREEN.TITLE || state.screen === SCREEN.FINALE) handleAction(state.screen === SCREEN.TITLE ? 'start' : 'again');
      else if (state.screen === SCREEN.INTRO) handleAction('begin');
      else if (state.screen === SCREEN.CHAPTER_CLEAR) handleAction('next');
      else if (state.screen === SCREEN.TIME_UP) handleAction('retry');
      else if (state.screen === SCREEN.PAUSED) handleAction('resume');
      else return;
      event.preventDefault();
      return;
    }
    if (key === 'h' || key === 'H') {
      audio.unlock();
      game.useHint(now());
    } else if (key === 'p' || key === 'P' || key === 'Escape') {
      if (state.screen === SCREEN.PLAYING || state.screen === SCREEN.PAUSED) {
        game.togglePause(now());
        event.preventDefault();
      }
    } else if (key === 'r' || key === 'R') {
      if (state.screen === SCREEN.PLAYING || state.screen === SCREEN.PAUSED) game.retryChapter(now());
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state.screen === SCREEN.PLAYING) game.togglePause(now());
  });
}

function renderFrame(t) {
  renderer.drawPanel(SIDE.LEFT, t);
  renderer.drawPanel(SIDE.RIGHT, t);
  renderer.updateHud(t);
}

function runGame() {
  wireInput();
  sync();
  let last = now();
  function frame(t) {
    requestAnimationFrame(frame);
    // Clamp the reported time so a stalled tab never fast-forwards the clock.
    const step = Math.max(0, Math.min(t - last, 100));
    last = t;
    const virtual = game.state.now + step;
    game.tick(virtual);
    renderFrame(virtual);
  }
  requestAnimationFrame(frame);
}

function runStagedShot(name) {
  const t = 100000;
  if (!stageShot(game, name, t)) {
    runGame();
    return;
  }
  sync();
  let painted = 0;
  function paint() {
    renderFrame(t);
    painted += 1;
    if (painted < 3) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

window.__twinlight = game;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) runStagedShot(shot);
else runGame();
