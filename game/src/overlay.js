// The overlay cards: title, chapter intro, pause, chapter clear, time up and the final summary.
// Each screen returns a small HTML string plus the action its main button performs.

import { SCORING, SCREEN } from './config.js';

function fmtTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function starsHtml(count, max = 3) {
  let html = '';
  for (let i = 0; i < max; i += 1) {
    html += `<span class="star${i < count ? ' is-on' : ''}" aria-hidden="true"></span>`;
  }
  return html;
}

function rankTitle(totalStars, maxStars) {
  if (totalStars >= maxStars) return 'Master of Small Things';
  if (totalStars >= maxStars - 2) return 'Sharp-Eyed Stroller';
  if (totalStars >= maxStars - 5) return 'Keen Observer';
  return 'Curious Wanderer';
}

export function overlayHtml(state, game, scenes) {
  const scene = game.scene();
  switch (state.screen) {
    case SCREEN.TITLE: {
      const worlds = scenes
        .map(
          (s) =>
            `<div class="world" style="--dot:${s.accent}"><span class="world-no">0${s.chapter}</span><span class="world-name">${s.title}</span><span class="world-meta">${s.differences.length} finds · ${fmtTime(s.timeLimit * 1000)}</span></div>`,
        )
        .join('');
      const total = scenes.reduce((sum, s) => sum + s.differences.length, 0);
      const best = state.best > 0 ? `<div class="best-chip">Personal best <b>${state.best.toLocaleString('en-US')}</b></div>` : '';
      return {
        html: `
        <div class="card card-title">
          <div class="eyebrow">A SPOT-THE-DIFFERENCE STROLL</div>
          <h1 class="display">TWINLIGHT</h1>
          <p class="lede">Four hand-drawn worlds. Two pictures that almost match. <b>${total} tiny differences</b> hiding in plain sight.</p>
          <div class="title-worlds">${worlds}</div>
          <div class="cta-row">
            <button class="btn btn-primary btn-lg" type="button" data-action="start">Begin the stroll <kbd>Enter</kbd></button>
            ${best}
          </div>
          <p class="fineprint">Click or tap a difference in either picture · <kbd>H</kbd> hint · <kbd>P</kbd> pause · <kbd>R</kbd> retry chapter</p>
        </div>`,
      };
    }
    case SCREEN.INTRO: {
      return {
        html: `
        <div class="card card-intro" style="--accent:${scene.accent}">
          <div class="eyebrow">CHAPTER ${scene.chapter} OF ${scenes.length} · ${scene.difficulty.toUpperCase()}</div>
          <h2 class="display-sm">${scene.title}</h2>
          <p class="caption">${scene.caption}</p>
          <div class="intro-facts">
            <div class="fact"><b>${scene.differences.length}</b><span>differences</span></div>
            <div class="fact"><b>${fmtTime(scene.timeLimit * 1000)}</b><span>on the clock</span></div>
            <div class="fact"><b>${SCORING.hintsPerChapter}</b><span>hints · −${SCORING.hintTimePenaltyMs / 1000}s each</span></div>
          </div>
          <p class="tip">Spot a difference in <b>either</b> picture and click it. A wrong click costs ${SCORING.missPenalty} points and ${SCORING.missTimePenaltyMs / 1000} seconds.</p>
          <button class="btn btn-primary btn-lg" type="button" data-action="begin">Start chapter <kbd>Enter</kbd></button>
        </div>`,
      };
    }
    case SCREEN.PAUSED: {
      return {
        html: `
        <div class="card card-pause">
          <div class="eyebrow">TAKE A BREATH</div>
          <h2 class="display-sm">Paused</h2>
          <p class="lede">The clock is stopped. ${scene.title} will be right here.</p>
          <div class="cta-row">
            <button class="btn btn-primary" type="button" data-action="resume">Resume <kbd>P</kbd></button>
            <button class="btn btn-ghost" type="button" data-action="retry">Restart chapter <kbd>R</kbd></button>
            <button class="btn btn-ghost" type="button" data-action="quit">Quit to title</button>
          </div>
        </div>`,
      };
    }
    case SCREEN.CHAPTER_CLEAR: {
      const r = state.chapterResults[state.chapterResults.length - 1];
      const last = state.chapterIndex + 1 >= scenes.length;
      return {
        html: `
        <div class="card card-clear" style="--accent:${scene.accent}">
          <div class="eyebrow">CHAPTER ${r.chapter} COMPLETE</div>
          <h2 class="display-sm">${r.title}</h2>
          <div class="stars stars-lg">${starsHtml(r.stars)}</div>
          <div class="stats-grid">
            <div><span>Time left</span><b>${fmtTime(r.timeLeftMs)}</b></div>
            <div><span>Time bonus</span><b>+${r.bonus}</b></div>
            <div><span>Wrong clicks</span><b>${r.misses}</b></div>
            <div><span>Hints used</span><b>${r.hintsUsed}</b></div>
            <div class="wide"><span>Chapter score</span><b>${r.score.toLocaleString('en-US')}</b></div>
          </div>
          <button class="btn btn-primary btn-lg" type="button" data-action="next">${last ? 'See final results' : 'Next chapter'} <kbd>Enter</kbd></button>
        </div>`,
      };
    }
    case SCREEN.TIME_UP: {
      return {
        html: `
        <div class="card card-timeup" style="--accent:${scene.accent}">
          <div class="eyebrow">CHAPTER ${scene.chapter} · ${scene.title.toUpperCase()}</div>
          <h2 class="display-sm">Time's up!</h2>
          <p class="lede">You spotted <b>${state.found.size}</b> of <b>${scene.differences.length}</b> differences before the clock ran out.</p>
          <p class="tip">Nothing is lost — trying again resets the chapter's clock, score and hints.</p>
          <div class="cta-row">
            <button class="btn btn-primary btn-lg" type="button" data-action="retry">Try again <kbd>Enter</kbd></button>
            <button class="btn btn-ghost" type="button" data-action="quit">Back to title</button>
          </div>
        </div>`,
      };
    }
    case SCREEN.FINALE: {
      const results = state.chapterResults;
      const totalStars = results.reduce((sum, r) => sum + r.stars, 0);
      const maxStars = results.length * 3;
      const totalHits = results.reduce((sum, r) => sum + r.total, 0);
      const totalMisses = results.reduce((sum, r) => sum + r.misses, 0);
      const accuracy = Math.round((totalHits / Math.max(1, totalHits + totalMisses)) * 100);
      const totalTimeLeft = results.reduce((sum, r) => sum + r.timeLeftMs, 0);
      const rows = results
        .map(
          (r) => `
          <div class="result-row" style="--dot:${r.accent}">
            <span class="result-no">0${r.chapter}</span>
            <span class="result-title">${r.title}</span>
            <span class="result-stars">${starsHtml(r.stars)}</span>
            <span class="result-pts">${r.score.toLocaleString('en-US')}</span>
          </div>`,
        )
        .join('');
      return {
        html: `
        <div class="card card-finale">
          <div class="eyebrow">STROLL COMPLETE · ${results.length} OF ${scenes.length} CHAPTERS</div>
          <h2 class="display-sm">${rankTitle(totalStars, maxStars)}</h2>
          <div class="finale-score">
            <span class="finale-score-num">${state.score.toLocaleString('en-US')}</span>
            <span class="finale-score-label">TOTAL SCORE</span>
          </div>
          <div class="finale-summary">
            <span><b>${totalStars}</b> / ${maxStars} stars</span>
            <span><b>${accuracy}%</b> accuracy</span>
            <span><b>${fmtTime(totalTimeLeft)}</b> left on the clocks</span>
          </div>
          <div class="result-rows">${rows}</div>
          <div class="finale-meta">${state.score >= state.best && state.best > 0 ? 'New personal best!' : `Personal best ${state.best.toLocaleString('en-US')}`}</div>
          <div class="cta-row">
            <button class="btn btn-primary btn-lg" type="button" data-action="again">Play again <kbd>Enter</kbd></button>
            <button class="btn btn-ghost" type="button" data-action="quit">Back to title</button>
          </div>
        </div>`,
      };
    }
    default:
      return null;
  }
}
