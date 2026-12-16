// Chapter 3 — "Skywhistle Fair": a bright afternoon on Kite Hill with three hot-air balloons,
// a windmill, a kite and a picnic. Seven differences, some of them small.

import {
  rgba, fillRoundRect, strokeRoundRect, fillCircle, strokeCircle, fillEllipse, fillPoly, line,
  linearGradient, softGlow, cloud, bird, sparkle4, blossom, leaf, saggingString,
} from '../art/primitives.js';

export const skywhistle = {
  id: 'skywhistle',
  chapter: 3,
  title: 'Skywhistle Fair',
  caption: 'Kite Hill · 3:20 PM',
  difficulty: 'Tricky',
  timeLimit: 80,
  scoreMul: 1.4,
  accent: '#7DD3FC',
  differences: [
    { id: 'gore', x: 219, y: 128, r: 24, name: 'A stripe on the big balloon' },
    { id: 'far', x: 30, y: 52, r: 26, name: 'The faraway balloon' },
    { id: 'bow', x: 358, y: 175, r: 18, name: 'A bow on the kite tail' },
    { id: 'blade', x: 548, y: 262, r: 26, name: 'A windmill sail' },
    { id: 'apple', x: 158, y: 384, r: 17, name: 'The apple on the blanket' },
    { id: 'cloud', x: 318, y: 52, r: 30, name: 'A cloud in the sky' },
    { id: 'butterfly', x: 392, y: 332, r: 22, name: 'The butterfly' },
  ],

  draw(ctx, changed) {
    paintSky(ctx);
    paintHills(ctx);
    paintClouds(ctx, changed);
    if (!changed.has('far')) {
      drawBalloon(ctx, 30, 34, 0.28, ['#2EC4B6', '#FFF4E3', '#FFD166', '#FFF4E3', '#2EC4B6']);
    }
    drawBalloon(ctx, 452, 112, 0.62, ['#8B7CF6', '#FFF4E3', '#FFD166', '#8B7CF6', '#FFF4E3']);
    drawBalloon(ctx, 190, 56, 1.0, [
      '#2EC4B6',
      '#FFD166',
      '#FF6B6B',
      changed.has('gore') ? '#2EC4B6' : '#FFD166',
      '#2EC4B6',
    ]);
    paintWindmill(ctx, changed);
    paintKite(ctx, changed);
    paintPath(ctx);
    paintPicnic(ctx, changed);
    paintMeadow(ctx);
    paintButterfly(ctx, changed);
    paintBirds(ctx);
  },
};

function paintSky(ctx) {
  ctx.fillStyle = linearGradient(ctx, 0, 0, 0, 340, [
    [0, '#6CC2F0'],
    [0.5, '#A6DDF7'],
    [0.82, '#E3F3F2'],
    [1, '#FFE9D2'],
  ]);
  ctx.fillRect(0, 0, 600, 450);

  // Sun with short rounded rays.
  softGlow(ctx, 505, 76, 118, '#FFE9A8', 0.72);
  for (let i = 0; i < 10; i += 1) {
    const a = (Math.PI * 2 * i) / 10 + 0.2;
    line(ctx, 505 + Math.cos(a) * 44, 76 + Math.sin(a) * 44, 505 + Math.cos(a) * 54, 76 + Math.sin(a) * 54, rgba('#FFD166', 0.9), 4);
  }
  const g = ctx.createRadialGradient(497, 66, 3, 505, 76, 34);
  g.addColorStop(0, '#FFF6D4');
  g.addColorStop(0.6, '#FFE08A');
  g.addColorStop(1, '#FFC857');
  fillCircle(ctx, 505, 76, 34, g);
}

function paintHills(ctx) {
  // Far hills.
  ctx.fillStyle = '#A9D9A0';
  ctx.beginPath();
  ctx.moveTo(0, 336);
  ctx.quadraticCurveTo(120, 274, 246, 322);
  ctx.quadraticCurveTo(380, 266, 600, 322);
  ctx.lineTo(600, 450);
  ctx.lineTo(0, 450);
  ctx.closePath();
  ctx.fill();

  // Mid hills.
  ctx.fillStyle = '#88CE8E';
  ctx.beginPath();
  ctx.moveTo(0, 366);
  ctx.quadraticCurveTo(160, 312, 330, 360);
  ctx.quadraticCurveTo(470, 310, 600, 352);
  ctx.lineTo(600, 450);
  ctx.lineTo(0, 450);
  ctx.closePath();
  ctx.fill();

  // Near hill.
  ctx.fillStyle = linearGradient(ctx, 0, 350, 0, 450, [
    [0, '#69BC78'],
    [1, '#4FA565'],
  ]);
  ctx.beginPath();
  ctx.moveTo(0, 392);
  ctx.quadraticCurveTo(150, 352, 330, 390);
  ctx.quadraticCurveTo(470, 350, 600, 396);
  ctx.lineTo(600, 450);
  ctx.lineTo(0, 450);
  ctx.closePath();
  ctx.fill();

  // Soft highlight strokes on the grass.
  for (const [x, y, w] of [[40, 404, 50], [210, 398, 44], [370, 404, 56], [520, 414, 48]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 7, x + w, y);
    ctx.strokeStyle = rgba('#8FD89A', 0.55);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // A lone round tree on the left slope.
  fillRoundRect(ctx, 52, 340, 9, 40, 4, '#8A5A3C');
  fillCircle(ctx, 56, 328, 26, '#4E9B5B');
  fillCircle(ctx, 42, 338, 18, '#5FAE68');
  fillCircle(ctx, 70, 338, 17, '#63B36B');
  fillCircle(ctx, 52, 316, 14, '#79C784');
}

function paintClouds(ctx, changed) {
  cloud(ctx, 98, 108, 0.86, '#FFFFFF', 0.96);
  if (!changed.has('cloud')) cloud(ctx, 318, 52, 0.72, '#FFFFFF', 0.92);
  cloud(ctx, 560, 150, 0.5, '#FFFFFF', 0.85);
}

/** Draws a hot-air balloon: envelope top at (cx, topY), five vertical gores, ropes and basket. */
function drawBalloon(ctx, cx, topY, scale, colors) {
  ctx.save();
  ctx.translate(cx, topY);
  ctx.scale(scale, scale);

  // Envelope shape.
  const envelope = () => {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(39, 0, 65, 30, 65, 66);
    ctx.bezierCurveTo(65, 104, 31, 128, 17, 162);
    ctx.lineTo(-17, 162);
    ctx.bezierCurveTo(-31, 128, -65, 104, -65, 66);
    ctx.bezierCurveTo(-65, 30, -39, 0, 0, 0);
    ctx.closePath();
  };

  envelope();
  ctx.fillStyle = colors[2];
  ctx.fill();

  ctx.save();
  envelope();
  ctx.clip();
  const bands = [[-65, -39], [-39, -19], [-19, 19], [19, 39], [39, 65]];
  bands.forEach(([x0, x1], i) => {
    ctx.fillStyle = colors[i];
    ctx.fillRect(x0, -4, x1 - x0, 170);
  });
  // Volume: shade on the left, light on the right.
  ctx.fillStyle = linearGradient(ctx, -65, 0, 65, 0, [
    [0, rgba('#1B2A4A', 0.2)],
    [0.35, rgba('#1B2A4A', 0)],
    [0.72, rgba('#FFFFFF', 0)],
    [1, rgba('#FFFFFF', 0.26)],
  ]);
  ctx.fillRect(-70, -4, 140, 172);
  // Horizontal seams.
  ctx.strokeStyle = rgba('#5B3A2A', 0.2);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-64, 44);
  ctx.quadraticCurveTo(0, 60, 64, 44);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-58, 98);
  ctx.quadraticCurveTo(0, 114, 58, 98);
  ctx.stroke();
  ctx.restore();

  // Collar, ropes, burner glow and basket.
  fillRoundRect(ctx, -18, 158, 36, 9, 4, '#8A5A3C');
  line(ctx, -15, 166, -13, 192, '#8A5A3C', 2.4);
  line(ctx, 15, 166, 13, 192, '#8A5A3C', 2.4);
  softGlow(ctx, 0, 180, 16, '#FFC857', 0.7);
  fillRoundRect(ctx, -21, 190, 42, 28, 6, '#B5793F');
  fillRoundRect(ctx, -24, 187, 48, 8, 4, '#8A5A3C');
  ctx.strokeStyle = rgba('#7A4E2E', 0.55);
  ctx.lineWidth = 1.6;
  for (const y of [201, 208]) {
    ctx.beginPath();
    ctx.moveTo(-20, y);
    ctx.lineTo(20, y);
    ctx.stroke();
  }
  for (const x of [-10, 0, 10]) line(ctx, x, 195, x, 216, rgba('#7A4E2E', 0.4), 1.4);
  ctx.restore();
}

function paintWindmill(ctx, changed) {
  const x = 520;
  const baseY = 366;
  const topY = 292;
  // Tower.
  ctx.beginPath();
  ctx.moveTo(x - 22, baseY);
  ctx.lineTo(x - 10, topY);
  ctx.lineTo(x + 10, topY);
  ctx.lineTo(x + 22, baseY);
  ctx.closePath();
  ctx.fillStyle = '#FFF1DC';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = rgba('#E2C7A8', 0.55);
  ctx.fillRect(x + 4, topY, 20, baseY - topY);
  ctx.fillStyle = rgba('#FFD9A0', 0.4);
  ctx.fillRect(x - 22, baseY - 14, 44, 14);
  ctx.restore();
  // Door and window.
  fillRoundRect(ctx, x - 5, baseY - 20, 10, 20, 4, '#8A5A3C');
  fillCircle(ctx, x, topY + 22, 4, '#8A5A3C');
  // Cap.
  fillPoly(ctx, [[x - 13, topY + 1], [x + 13, topY + 1], [x, topY - 16]], '#D96C5A');
  fillCircle(ctx, x, topY - 17, 2.4, '#D96C5A');

  // Four sails; the up-right one is missing in the mirror picture.
  const hubX = x;
  const hubY = topY - 4;
  const angles = [-Math.PI / 4, Math.PI / 4, (Math.PI * 3) / 4, -Math.PI * 3 / 4];
  angles.forEach((angle, i) => {
    if (i === 0 && changed.has('blade')) return;
    ctx.save();
    ctx.translate(hubX, hubY);
    ctx.rotate(angle);
    line(ctx, 0, 0, 42, 0, '#8A5A3C', 3);
    fillRoundRect(ctx, 22, -8, 19, 16, 2, rgba('#FFF8EC', 0.95));
    strokeRoundRect(ctx, 22, -8, 19, 16, 2, '#8A5A3C', 1.6);
    line(ctx, 31, -8, 31, 8, rgba('#8A5A3C', 0.7), 1.2);
    line(ctx, 22, 0, 41, 0, rgba('#8A5A3C', 0.7), 1.2);
    ctx.restore();
  });
  fillCircle(ctx, hubX, hubY, 4.5, '#8A5A3C');
  fillCircle(ctx, hubX, hubY, 1.8, '#FFD166');
}

function paintKite(ctx, changed) {
  const cx = 356;
  const cy = 100;
  // String down to a stake on the hill.
  ctx.beginPath();
  ctx.moveTo(cx, cy + 26);
  ctx.quadraticCurveTo(332, 290, 300, 404);
  ctx.strokeStyle = rgba('#FFFFFF', 0.75);
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Tail with a gentle wave.
  const tail = [];
  for (let i = 0; i <= 24; i += 1) {
    const t = i / 24;
    const y = cy + 28 + t * 92;
    const x = cx + Math.sin(t * Math.PI * 3.1) * 8;
    tail.push([x, y]);
  }
  ctx.beginPath();
  tail.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.strokeStyle = '#FFF4E3';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.stroke();

  const bowAt = [0.16, 0.4, 0.64, 0.88];
  bowAt.forEach((t, i) => {
    if (i === 2 && changed.has('bow')) return;
    const idx = Math.round(t * 24);
    const [bx, by] = tail[idx];
    const color = i % 2 === 0 ? '#FF6B6B' : '#FFD166';
    fillPoly(ctx, [[bx, by], [bx - 10, by - 6], [bx - 10, by + 6]], color);
    fillPoly(ctx, [[bx, by], [bx + 10, by - 6], [bx + 10, by + 6]], color);
    fillCircle(ctx, bx, by, 2.4, '#FFF4E3');
  });

  // Diamond sail.
  const top = [cx, cy - 30];
  const right = [cx + 28, cy];
  const bottom = [cx, cy + 30];
  const left = [cx - 28, cy];
  fillPoly(ctx, [top, [cx, cy], left], '#FF6B6B');
  fillPoly(ctx, [top, right, [cx, cy]], '#FFD166');
  fillPoly(ctx, [[cx, cy], bottom, left], '#2EC4B6');
  fillPoly(ctx, [[cx, cy], right, bottom], '#8B7CF6');
  ctx.strokeStyle = rgba('#3A2A20', 0.55);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(top[0], top[1]);
  ctx.lineTo(bottom[0], bottom[1]);
  ctx.moveTo(left[0], left[1]);
  ctx.lineTo(right[0], right[1]);
  ctx.stroke();
  ctx.strokeStyle = '#FFF4E3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(top[0], top[1]);
  ctx.lineTo(right[0], right[1]);
  ctx.lineTo(bottom[0], bottom[1]);
  ctx.lineTo(left[0], left[1]);
  ctx.closePath();
  ctx.stroke();
}

function paintPath(ctx) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(322, 450);
  ctx.quadraticCurveTo(392, 412, 428, 372);
  ctx.quadraticCurveTo(438, 362, 448, 362);
  ctx.quadraticCurveTo(446, 372, 438, 382);
  ctx.quadraticCurveTo(420, 420, 380, 450);
  ctx.closePath();
  ctx.fillStyle = rgba('#F7E7C8', 0.8);
  ctx.fill();
  ctx.restore();
}

function paintPicnic(ctx, changed) {
  // Gingham blanket drawn as a skewed quad with clipped stripes.
  const quad = [[58, 394], [190, 380], [216, 430], [82, 442]];
  ctx.save();
  ctx.beginPath();
  quad.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = '#FFF3E6';
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = rgba('#F26D5B', 0.55);
  for (let i = -2; i < 22; i += 1) {
    ctx.fillRect(40 + i * 22, 370, 11, 90);
    ctx.fillRect(40, 370 + i * 22, 200, 11);
  }
  ctx.restore();
  ctx.strokeStyle = rgba('#B5483A', 0.45);
  ctx.lineWidth = 2;
  ctx.beginPath();
  quad.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.stroke();

  // Basket.
  fillRoundRect(ctx, 96, 356, 48, 32, 7, '#C98F60');
  fillRoundRect(ctx, 94, 352, 52, 10, 5, '#A9764B');
  ctx.strokeStyle = '#8A5A3C';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(120, 352, 16, Math.PI, 0);
  ctx.stroke();
  for (const y of [368, 376]) {
    ctx.beginPath();
    ctx.moveTo(100, y);
    ctx.lineTo(140, y);
    ctx.strokeStyle = rgba('#8A5A3C', 0.45);
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  fillPoly(ctx, [[132, 352], [148, 352], [146, 366], [134, 366]], '#FF9EC4');

  // Plate, apple and a jar of honey.
  fillEllipse(ctx, 164, 398, 24, 9, '#FFF8EC');
  strokeCircle(ctx, 164, 398, 0, '#FFF8EC', 1);
  ctx.beginPath();
  ctx.ellipse(164, 398, 24, 9, 0, 0, Math.PI * 2);
  ctx.strokeStyle = rgba('#B5483A', 0.35);
  ctx.lineWidth = 1.6;
  ctx.stroke();
  fillCircle(ctx, 158, 392, 8, changed.has('apple') ? '#E2574C' : '#7BC950');
  fillEllipse(ctx, 155, 389, 3, 2, rgba('#FFFFFF', 0.5), -0.4);
  line(ctx, 158, 384, 160, 379, '#7A4E2E', 2);
  fillRoundRect(ctx, 176, 384, 14, 18, 4, '#FFD166');
  fillRoundRect(ctx, 175, 381, 16, 5, 2, '#FFF8EC');
  fillRoundRect(ctx, 178, 389, 10, 6, 2, rgba('#FFF8EC', 0.65));
}

function paintMeadow(ctx) {
  // Grass tufts and wildflowers across the foreground.
  const tufts = [[26, 434], [236, 428], [286, 414], [444, 424], [486, 440], [566, 426], [592, 444], [120, 444]];
  for (const [x, y] of tufts) {
    for (let i = -1; i <= 1; i += 1) {
      line(ctx, x, y, x + i * 5, y - 12, '#3E8F55', 2);
    }
  }
  const blooms = [
    [272, 418, 6, '#FF7BA9'],
    [298, 434, 7, '#FFD447'],
    [462, 432, 6, '#FFF8F0'],
    [500, 420, 6, '#FF7BA9'],
    [556, 438, 7, '#FFD447'],
    [588, 422, 6, '#FFF8F0'],
    [36, 424, 6, '#FFD447'],
  ];
  for (const [x, y, r, color] of blooms) {
    line(ctx, x, y + r, x, y + r + 10, '#3E8F55', 2);
    blossom(ctx, x, y, r, color, '#FFB02E', 5, x * 0.2);
  }
  leaf(ctx, 264, 428, 12, 4, 0.5, '#3E8F55');
  leaf(ctx, 300, 444, 12, 4, 2.6, '#3E8F55');
}

function paintButterfly(ctx, changed) {
  const x = 392;
  const y = 332;
  const dir = changed.has('butterfly') ? -1 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  // Wings.
  fillEllipse(ctx, 10, -8, 12, 9.5, '#FF8FBF', -0.45);
  fillEllipse(ctx, 8, 8, 9, 7, '#FFB0D2', 0.5);
  fillCircle(ctx, 12, -10, 3.4, '#FFF4E3');
  fillCircle(ctx, 8, 8, 2.2, '#FFF4E3');
  fillCircle(ctx, 18, -4, 2.4, '#FFD166');
  // Body and antennae.
  fillEllipse(ctx, 0, 0, 3.2, 10, '#4A2E3A', 0.1);
  ctx.strokeStyle = '#4A2E3A';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.quadraticCurveTo(5, -16, 10, -15);
  ctx.moveTo(0, -9);
  ctx.quadraticCurveTo(-4, -16, -8, -16);
  ctx.stroke();
  ctx.restore();
}

function paintBirds(ctx) {
  bird(ctx, 408, 108, 7, '#4A6E8A', 0.3, 0.7);
  bird(ctx, 428, 96, 6, '#4A6E8A', -0.1, 0.7);
}
