// Drawing the two picture panels and keeping the HUD in step with the game state.
// Scenes are painted once per chapter into off-screen layers; every frame only the markers,
// hints and little celebration effects are drawn on top.

import { MARKER, VIEW, TIMER, SCREEN, SIDE } from './config.js';

const TAU = Math.PI * 2;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = Math.min(1, Math.max(0, t));
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function createRenderer(game, els) {
  const layers = new Map();

  function layerFor(scene, side) {
    const key = `${scene.id}:${side}`;
    let layer = layers.get(key);
    if (!layer) {
      layer = document.createElement('canvas');
      layer.width = VIEW.backing;
      layer.height = VIEW.backing;
      const lctx = layer.getContext('2d');
      lctx.setTransform(2, 0, 0, 2, 0, 0);
      const changed = side === SIDE.RIGHT ? new Set(scene.differences.map((d) => d.id)) : new Set();
      scene.draw(lctx, changed);
      layers.set(key, layer);
    }
    return layer;
  }

  function drawPanel(side, now) {
    const scene = game.scene();
    const canvas = side === SIDE.LEFT ? els.canvasLeft : els.canvasRight;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(layerFor(scene, side), 0, 0);
    ctx.setTransform(2, 0, 0, 2, 0, 0);

    drawHint(ctx, side, scene, now);
    drawFoundMarkers(ctx, side, scene, now);
    drawEffects(ctx, side, now);
  }

  function drawHint(ctx, side, scene, now) {
    const hint = game.state.hint;
    if (side !== SIDE.LEFT || !hint || now > hint.until) return;
    const diff = scene.differences.find((d) => d.id === hint.diffId);
    if (!diff) return;
    const p = Math.min(1, Math.max(0, (now - hint.startedAt) / (hint.until - hint.startedAt)));
    const radius = (diff.r + 46) * (1 - easeOutCubic(p)) + (diff.r + 8) * easeOutCubic(p);
    const fade = p > 0.82 ? 1 - (p - 0.82) / 0.18 : 1;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, radius, 0, TAU);
    ctx.fillStyle = 'rgba(125, 211, 252, 0.14)';
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = 'rgba(6, 14, 26, 0.72)';
    ctx.stroke();
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = MARKER.hintColor;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -now / 28;
    ctx.stroke();
    ctx.setLineDash([]);
    // Four little corner ticks to make the ring feel like a viewfinder.
    for (let i = 0; i < 4; i += 1) {
      const a = (TAU * i) / 4 + Math.PI / 4;
      const x = diff.x + Math.cos(a) * (radius + 7);
      const y = diff.y + Math.sin(a) * (radius + 7);
      ctx.beginPath();
      ctx.arc(x, y, 2.6, 0, TAU);
      ctx.fillStyle = MARKER.hintColor;
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFoundMarkers(ctx, side, scene, now) {
    const state = game.state;
    scene.differences.forEach((diff, index) => {
      if (!state.found.has(diff.id)) return;
      const foundAt = state.foundAt.get(diff.id) ?? now - 1000;
      const age = now - foundAt;
      const pop = age < 360 ? easeOutBack(age / 360) : 1;
      const pulse = 1 + Math.sin(now / 460 + index * 1.3) * 0.028;
      const scale = Math.max(0.05, pop) * pulse;
      const r = diff.r * scale;

      ctx.save();
      ctx.translate(diff.x, diff.y);
      ctx.scale(scale, scale);

      // Soft fill + halo + bright ring.
      ctx.beginPath();
      ctx.arc(0, 0, diff.r, 0, TAU);
      ctx.fillStyle = MARKER.fillColor;
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = MARKER.ringHalo;
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.strokeStyle = MARKER.ringColor;
      ctx.stroke();

      // Check badge perched on the ring's shoulder.
      const bx = diff.r * 0.74;
      const by = -diff.r * 0.74;
      ctx.beginPath();
      ctx.arc(bx, by, 12.5, 0, TAU);
      ctx.fillStyle = MARKER.badgeColor;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#06231A';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx - 5.4, by + 0.5);
      ctx.lineTo(bx - 1.5, by + 4.3);
      ctx.lineTo(bx + 5.6, by - 3.9);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();

      // A one-off ring that flies outward the moment it is found.
      if (age >= 0 && age < 520) {
        const t = age / 520;
        const rr = diff.r + easeOutCubic(t) * 34;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.85;
        ctx.beginPath();
        ctx.arc(diff.x, diff.y, rr, 0, TAU);
        ctx.lineWidth = 4 * (1 - t) + 1;
        ctx.strokeStyle = MARKER.ringColor;
        ctx.stroke();
        ctx.restore();
      }
      void r;
    });
  }

  function drawEffects(ctx, side, now) {
    for (const fx of game.state.effects) {
      if (fx.side !== side) continue;
      const t = Math.min(1, Math.max(0, (now - fx.t0) / fx.dur));
      if (fx.kind === 'ripple') {
        const radius = 8 + easeOutCubic(t) * 40;
        ctx.save();
        ctx.globalAlpha = (1 - t) * 0.95;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, radius, 0, TAU);
        ctx.lineWidth = 4 * (1 - t) + 1.4;
        ctx.strokeStyle = MARKER.missColor;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, Math.max(2, 16 * (1 - t)), 0, TAU);
        ctx.fillStyle = 'rgba(255, 107, 107, 0.22)';
        ctx.fill();
        const s = 7 * (1 - t * 0.4);
        ctx.strokeStyle = '#FFE3E3';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fx.x - s, fx.y - s);
        ctx.lineTo(fx.x + s, fx.y + s);
        ctx.moveTo(fx.x + s, fx.y - s);
        ctx.lineTo(fx.x - s, fx.y + s);
        ctx.stroke();
        ctx.restore();
      } else if (fx.kind === 'burst') {
        const count = 12;
        ctx.save();
        for (let i = 0; i < count; i += 1) {
          const a = (TAU * i) / count + 0.35;
          const dist = fx.r * 0.5 + easeOutCubic(t) * (fx.r + 36);
          const px = fx.x + Math.cos(a) * dist;
          const py = fx.y + Math.sin(a) * dist - t * 10;
          const size = 6.5 * (1 - t) + 1;
          ctx.globalAlpha = 1 - t * t;
          drawSparkle(ctx, px, py, size, i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#FFE066' : '#7DD3FC');
        }
        ctx.restore();
      } else if (fx.kind === 'float') {
        const rise = easeOutCubic(t) * 30;
        ctx.save();
        ctx.globalAlpha = t < 0.15 ? t / 0.15 : 1 - Math.max(0, (t - 0.55) / 0.45);
        ctx.font = '800 21px "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 5;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(8, 14, 26, 0.85)';
        ctx.strokeText(fx.text, fx.x, fx.y - rise);
        ctx.fillStyle = fx.tone === 'bad' ? '#FF9B9B' : MARKER.floatColor;
        ctx.fillText(fx.text, fx.x, fx.y - rise);
        ctx.restore();
      }
    }
  }

  function drawSparkle(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const angle = (Math.PI / 4) * i - Math.PI / 2;
      const radius = i % 2 === 0 ? r : r * 0.3;
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function formatTime(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  let pipKey = '';

  function updateHud(now) {
    const state = game.state;
    const scene = game.scene();
    const limitMs = scene.timeLimit * 1000;
    const ratio = Math.max(0, Math.min(1, state.timeLeftMs / limitMs));
    const seconds = state.timeLeftMs / 1000;

    els.chapterNum.textContent = `Chapter ${scene.chapter} / ${game.chapterCount}`;
    els.chapterTitle.textContent = scene.title;
    els.chapterChip.style.setProperty('--accent', scene.accent);

    const live = state.screen === SCREEN.PLAYING || state.screen === SCREEN.PAUSED || state.screen === SCREEN.TIME_UP;
    const shownScore = live ? state.score + state.chapterScore : state.score;
    els.scoreValue.textContent = shownScore.toLocaleString('en-US');

    els.hintCount.textContent = String(state.hintsLeft);
    els.hintBtn.disabled = state.screen !== SCREEN.PLAYING || state.hintsLeft <= 0 || Boolean(state.hint);
    els.hintBtn.classList.toggle('is-active', Boolean(state.hint));

    els.timerValue.textContent = formatTime(state.timeLeftMs);
    els.timerFill.style.width = `${(ratio * 100).toFixed(2)}%`;
    els.timerBlock.classList.toggle('is-low', ratio <= TIMER.lowRatio || seconds <= TIMER.criticalSeconds);
    els.timerBlock.classList.toggle('is-critical', seconds <= TIMER.criticalSeconds && state.screen === SCREEN.PLAYING);

    const left = game.remaining();
    els.remainNum.textContent = String(left);
    els.remainWord.textContent = left === 1 ? 'LEFT' : 'LEFT';
    els.remainBlock.classList.toggle('is-clear', left === 0);
    els.remainBlock.classList.toggle('is-low', left <= 2 && left > 0);

    const key = `${scene.id}:${[...state.found].sort().join(',')}`;
    if (key !== pipKey) {
      pipKey = key;
      els.pips.innerHTML = scene.differences
        .map((d) => `<span class="pip${state.found.has(d.id) ? ' is-found' : ''}" title="${state.found.has(d.id) ? d.name : 'Not found yet'}"></span>`)
        .join('');
    }

    const dotKey = `${state.chapterIndex}:${state.chapterResults.length}`;
    if (dotKey !== els.chapterDots.dataset.key) {
      els.chapterDots.dataset.key = dotKey;
      els.chapterDots.innerHTML = Array.from({ length: game.chapterCount }, (_, i) => {
            const done = i < state.chapterResults.length;
            const current = i === state.chapterIndex;
            return `<span class="chapter-dot${done ? ' is-done' : ''}${current ? ' is-current' : ''}">${i + 1}</span>`;
          }).join('<i class="chapter-line"></i>');
    }

    void now;
  }

  return {
    drawPanel,
    updateHud,
    invalidate() {
      layers.clear();
    },
  };
}
