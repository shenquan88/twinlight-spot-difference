// Chapter 4 — "Coral Parade": a sunlit reef full of friendly sea life. Eight differences,
// the hardest chapter: spots on a shell, a missing tentacle, a flipped seahorse and more.

import {
  rgba, fillRoundRect, fillCircle, strokeCircle, fillEllipse, fillPoly, line,
  linearGradient, softGlow, capsule, star, sparkle4,
} from '../art/primitives.js';
import { createRandom, between } from '../random.js';

export const reef = {
  id: 'reef',
  chapter: 4,
  title: 'Coral Parade',
  caption: 'Rainbow Reef · 11:15 AM',
  difficulty: 'Expert',
  timeLimit: 75,
  scoreMul: 1.6,
  accent: '#FF8FB1',
  differences: [
    { id: 'turtle', x: 498, y: 94, r: 21, name: 'A spot on the turtle shell' },
    { id: 'seahorse', x: 150, y: 300, r: 30, name: 'The seahorse' },
    { id: 'jelly', x: 104, y: 162, r: 20, name: 'A jellyfish tentacle' },
    { id: 'bluefish', x: 330, y: 150, r: 24, name: 'The little blue fish' },
    { id: 'fan', x: 548, y: 346, r: 28, name: 'The sea fan' },
    { id: 'starfish', x: 304, y: 414, r: 24, name: 'The starfish' },
    { id: 'shell', x: 212, y: 426, r: 20, name: 'The pink shell' },
    { id: 'stripes', x: 272, y: 208, r: 20, name: 'A stripe on the big fish' },
  ],

  draw(ctx, changed) {
    paintWater(ctx);
    paintLightRays(ctx);
    paintSeabed(ctx);
    paintLeftReef(ctx);
    paintRightReef(ctx, changed);
    paintJellyfish(ctx, changed);
    paintTurtle(ctx, changed);
    paintBubbles(ctx);
    paintSeahorse(ctx, changed);
    paintFishSchool(ctx, changed);
    paintPufferfish(ctx);
    paintShellAndStarfish(ctx, changed);
    paintForegroundKelp(ctx);
  },
};

function paintWater(ctx) {
  ctx.fillStyle = linearGradient(ctx, 0, 0, 0, 450, [
    [0, '#38BCCF'],
    [0.35, '#1F91B2'],
    [0.7, '#126C8E'],
    [1, '#0B4A6B'],
  ]);
  ctx.fillRect(0, 0, 600, 450);

  // Surface band with a gentle wave line.
  ctx.fillStyle = rgba('#8FE3EE', 0.5);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(600, 0);
  ctx.lineTo(600, 18);
  for (let x = 600; x >= 0; x -= 40) {
    ctx.quadraticCurveTo(x - 20, x % 80 === 0 ? 30 : 10, x - 40, 20);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = rgba('#D4F6FB', 0.5);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 22);
  for (let x = 0; x <= 600; x += 60) {
    ctx.quadraticCurveTo(x + 30, x % 120 === 0 ? 12 : 30, x + 60, 22);
  }
  ctx.stroke();
}

function paintLightRays(ctx) {
  const rays = [
    [120, 40, 46, 300],
    [286, 24, 330, 330],
    [452, 36, 520, 310],
  ];
  for (const [x0, w0, x1, y1] of rays) {
    const g = linearGradient(ctx, 0, 0, 0, y1, [
      [0, rgba('#FFFFFF', 0.2)],
      [0.6, rgba('#FFFFFF', 0.07)],
      [1, rgba('#FFFFFF', 0)],
    ]);
    fillPoly(ctx, [[x0, 0], [x0 + w0, 0], [x1 + 62, y1], [x1 - 40, y1]], g);
  }
  for (const [x, y, r] of [[190, 76, 5], [236, 116, 3.4], [356, 86, 4], [512, 60, 3.6], [70, 210, 3]]) {
    sparkle4(ctx, x, y, r, '#E8FBFF', 0.55);
  }
}

function paintSeabed(ctx) {
  // Sand dunes.
  ctx.beginPath();
  ctx.moveTo(0, 450);
  ctx.lineTo(0, 386);
  ctx.quadraticCurveTo(120, 360, 250, 384);
  ctx.quadraticCurveTo(400, 358, 600, 390);
  ctx.lineTo(600, 450);
  ctx.closePath();
  ctx.fillStyle = linearGradient(ctx, 0, 360, 0, 450, [
    [0, '#F4DDAE'],
    [1, '#D6B078'],
  ]);
  ctx.fill();
  // Soft ripple lines.
  ctx.strokeStyle = rgba('#C49A62', 0.45);
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (const [x, y, w] of [[60, 404, 46], [140, 420, 40], [250, 402, 50], [360, 424, 44], [470, 408, 40], [540, 432, 36]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y);
    ctx.stroke();
  }
  // Pebbles.
  const rng = createRandom(404);
  for (let i = 0; i < 16; i += 1) {
    const x = between(rng, 14, 586);
    const y = between(rng, 396, 444);
    const rx = between(rng, 3, 7);
    fillEllipse(ctx, x, y, rx, rx * 0.62, i % 3 === 0 ? '#B79878' : i % 3 === 1 ? '#9C8468' : '#EAD3A6');
  }
  // Rocks in the lower corners.
  fillEllipse(ctx, 28, 404, 46, 34, '#16536E');
  fillEllipse(ctx, 66, 418, 30, 24, '#1B5F7C');
  fillEllipse(ctx, 574, 408, 48, 36, '#16536E');
  fillEllipse(ctx, 540, 424, 28, 22, '#1B5F7C');
}

function paintLeftReef(ctx) {
  // Sea grass.
  for (const [x, h, color] of [[20, 150, '#2E8B57'], [32, 190, '#3FA76A'], [46, 130, '#2E8B57'], [58, 160, '#46B07A']]) {
    ctx.beginPath();
    ctx.moveTo(x, 396);
    ctx.bezierCurveTo(x - 12, 396 - h * 0.4, x + 14, 396 - h * 0.7, x + 2, 396 - h);
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Tube sponges.
  for (const [x, top, w] of [[30, 322, 15], [48, 306, 16], [66, 330, 14]]) {
    fillRoundRect(ctx, x - w / 2, top, w, 380 - top, w / 2, '#9B6BFF');
    fillEllipse(ctx, x, top + 3, w / 2 - 1, 3.4, '#6B45C9');
    fillRoundRect(ctx, x - w / 2 + 3, top + 14, 3, 30, 1.5, rgba('#C7B0FF', 0.55));
  }

  // Branching pink coral.
  const coral = '#FF7F8E';
  const tips = [];
  capsule(ctx, 96, 392, 96, 344, 15, coral);
  capsule(ctx, 96, 356, 70, 314, 11, coral);
  capsule(ctx, 96, 350, 122, 306, 11, coral);
  capsule(ctx, 84, 336, 62, 330, 9, coral);
  capsule(ctx, 110, 332, 132, 336, 9, coral);
  capsule(ctx, 96, 346, 98, 300, 9, coral);
  tips.push([70, 312], [122, 304], [62, 328], [132, 334], [98, 298]);
  for (const [x, y] of tips) fillCircle(ctx, x, y, 6, '#FFA6B0');
  fillCircle(ctx, 92, 360, 3, rgba('#FFD0D6', 0.8));
  fillCircle(ctx, 104, 376, 2.4, rgba('#FFD0D6', 0.7));

  // Brain coral.
  fillEllipse(ctx, 146, 376, 28, 21, '#F2C14E');
  fillEllipse(ctx, 140, 370, 16, 10, rgba('#FFE08A', 0.6));
  ctx.strokeStyle = '#C9942E';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(128, 372);
  ctx.quadraticCurveTo(136, 364, 146, 372);
  ctx.quadraticCurveTo(156, 380, 166, 372);
  ctx.moveTo(126, 384);
  ctx.quadraticCurveTo(138, 376, 150, 384);
  ctx.quadraticCurveTo(160, 390, 168, 382);
  ctx.stroke();

  // Anemone.
  for (let i = 0; i < 9; i += 1) {
    const a = -Math.PI / 2 + (i - 4) * 0.24;
    const bx = 182;
    const by = 396;
    const ex = bx + Math.cos(a) * 30;
    const ey = by + Math.sin(a) * 30;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + Math.cos(a) * 22 + (i - 4) * 1.5, by + Math.sin(a) * 18, ex, ey);
    ctx.strokeStyle = '#FF9EC4';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
    fillCircle(ctx, ex, ey, 3.4, '#FFD0E2');
  }
  fillEllipse(ctx, 182, 398, 16, 8, '#E8618F');
}

function paintRightReef(ctx, changed) {
  // Tall kelp.
  for (const [x, top, color] of [[446, 250, '#2F8F63'], [458, 210, '#3AA672'], [470, 268, '#2F8F63']]) {
    ctx.beginPath();
    ctx.moveTo(x, 398);
    ctx.bezierCurveTo(x + 16, 398 - (398 - top) * 0.35, x - 16, 398 - (398 - top) * 0.7, x + 4, top);
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
    for (let t = 0.25; t < 0.95; t += 0.22) {
      const y = 398 - (398 - top) * t;
      fillEllipse(ctx, x + (t < 0.5 ? 8 : -6), y, 9, 4, rgba('#5BC48E', 0.85), t < 0.5 ? 0.5 : -0.5);
    }
  }

  // Sea fan: a half-disc fan on a short stem. Its colour is the difference.
  const fx = 548;
  const fy = 366;
  const fanColor = changed.has('fan') ? '#8B7CF6' : '#E85D9A';
  const fanDark = changed.has('fan') ? '#6B5AD6' : '#C23E7A';
  capsule(ctx, fx, fy + 8, fx, fy + 24, 7, fanDark);
  ctx.beginPath();
  ctx.moveTo(fx - 38, fy + 4);
  ctx.quadraticCurveTo(fx - 40, fy - 44, fx, fy - 46);
  ctx.quadraticCurveTo(fx + 40, fy - 44, fx + 38, fy + 4);
  ctx.quadraticCurveTo(fx, fy + 14, fx - 38, fy + 4);
  ctx.closePath();
  ctx.fillStyle = fanColor;
  ctx.fill();
  ctx.strokeStyle = rgba(fanDark, 0.75);
  ctx.lineWidth = 1.8;
  for (let i = -3; i <= 3; i += 1) {
    const a = -Math.PI / 2 + i * 0.34;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 6);
    ctx.lineTo(fx + Math.cos(a) * 42, fy + 6 + Math.sin(a) * 46);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(fx, fy + 6, 26, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
}

function paintJellyfish(ctx, changed) {
  const x = 96;
  const y = 116;
  softGlow(ctx, x, y, 62, '#FFB3D1', 0.28);
  // Dome.
  ctx.beginPath();
  ctx.arc(x, y, 30, Math.PI, 0);
  ctx.quadraticCurveTo(x + 28, y + 16, x + 16, y + 14);
  ctx.quadraticCurveTo(x, y + 24, x - 16, y + 14);
  ctx.quadraticCurveTo(x - 28, y + 16, x - 30, y);
  ctx.closePath();
  ctx.fillStyle = rgba('#FFB3D1', 0.9);
  ctx.fill();
  fillEllipse(ctx, x - 8, y - 12, 10, 6, rgba('#FFE3EE', 0.75), -0.4);
  fillCircle(ctx, x + 8, y - 4, 3, rgba('#FF7FA8', 0.8));
  fillCircle(ctx, x - 6, y + 2, 2.2, rgba('#FF7FA8', 0.7));
  fillCircle(ctx, x + 16, y + 4, 1.8, rgba('#FF7FA8', 0.6));

  // Tentacles: five in the original, four in the mirror.
  const xs = [74, 84, 94, 104, 114];
  xs.forEach((tx, i) => {
    if (i === 3 && changed.has('jelly')) return;
    ctx.beginPath();
    ctx.moveTo(tx, y + 14);
    ctx.quadraticCurveTo(tx + (i % 2 === 0 ? -7 : 7), y + 38, tx + (i % 2 === 0 ? 2 : -2), y + 68);
    ctx.strokeStyle = '#FFC4DC';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.stroke();
  });
  // Two shorter frilly arms.
  for (const [dx, wob] of [[-4, -4], [4, 4]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + 16);
    ctx.quadraticCurveTo(x + dx + wob, y + 30, x + dx - wob * 0.5, y + 42);
    ctx.strokeStyle = rgba('#FFE3EE', 0.9);
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function paintTurtle(ctx, changed) {
  const cx = 478;
  const cy = 100;
  softGlow(ctx, cx, cy, 64, '#7BE0C0', 0.18);
  // Flippers behind the shell.
  fillEllipse(ctx, 452, 128, 17, 7.5, '#6BBF82', 0.55);
  fillEllipse(ctx, 510, 126, 13, 6.5, '#6BBF82', -0.5);
  fillEllipse(ctx, 462, 76, 13, 6, '#6BBF82', -0.5);
  // Tail.
  fillPoly(ctx, [[520, 102], [534, 104], [522, 110]], '#6BBF82');
  // Shell: dark rim then green plate.
  fillEllipse(ctx, cx, cy, 46, 34, '#2F7D52');
  fillEllipse(ctx, cx, cy, 41, 29, '#4FA36B');
  fillEllipse(ctx, cx - 6, cy - 8, 24, 13, rgba('#6FC48A', 0.55), -0.15);
  // Spots on the shell: five in the original, four in the mirror.
  const spots = [[456, 92], [478, 84], [500, 94], [468, 110], [494, 112]];
  spots.forEach(([sx, sy], i) => {
    if (i === 2 && changed.has('turtle')) return;
    fillRoundRect(ctx, sx - 7.5, sy - 6.5, 15, 13, 5, '#2F7D52');
    fillRoundRect(ctx, sx - 5, sy - 4.5, 10, 9, 4, '#3E9363');
  });
  // Head with a friendly eye and smile.
  fillCircle(ctx, 430, 104, 14, '#6BBF82');
  fillCircle(ctx, 425, 100, 3.2, '#FFFFFF');
  fillCircle(ctx, 424.2, 100.4, 1.8, '#123326');
  ctx.beginPath();
  ctx.arc(427, 108, 5, 0.15, 1.3);
  ctx.strokeStyle = '#1F5A3C';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function paintBubbles(ctx) {
  const cols = [[118, 332, 6], [126, 310, 4], [112, 286, 3], [430, 318, 5], [438, 296, 3.4], [422, 274, 2.6], [534, 214, 4], [540, 196, 2.6]];
  for (const [x, y, r] of cols) {
    strokeCircle(ctx, x, y, r, rgba('#D4F6FB', 0.65), 1.6);
    fillCircle(ctx, x - r * 0.3, y - r * 0.3, Math.max(0.8, r * 0.24), rgba('#FFFFFF', 0.75));
  }
}

function paintSeahorse(ctx, changed) {
  const x = 150;
  const y = 300;
  const dir = changed.has('seahorse') ? -1 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  // Curled tail.
  ctx.strokeStyle = '#F78FB3';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 26);
  ctx.quadraticCurveTo(4, 44, -8, 46);
  ctx.quadraticCurveTo(-18, 46, -14, 36);
  ctx.stroke();
  // Body.
  capsule(ctx, 0, 6, -1, 30, 14, '#F78FB3');
  capsule(ctx, 1, -6, 0, 10, 12, '#F78FB3');
  fillEllipse(ctx, -3, 14, 4, 12, rgba('#FFC4D8', 0.65));
  // Belly ridges.
  ctx.strokeStyle = rgba('#D95F8C', 0.6);
  ctx.lineWidth = 1.6;
  for (const yy of [8, 15, 22, 29]) {
    ctx.beginPath();
    ctx.moveTo(-4, yy);
    ctx.lineTo(5, yy);
    ctx.stroke();
  }
  // Head, snout and crown.
  fillCircle(ctx, 3, -14, 11, '#F78FB3');
  capsule(ctx, 10, -12, 24, -10, 5.5, '#F78FB3');
  fillCircle(ctx, 25, -10, 2.8, '#F78FB3');
  fillPoly(ctx, [[-4, -23], [-2, -31], [2, -24]], '#F78FB3');
  fillPoly(ctx, [[2, -24], [6, -31], [8, -22]], '#F78FB3');
  fillCircle(ctx, 8, -16, 2.6, '#FFFFFF');
  fillCircle(ctx, 8.8, -15.6, 1.4, '#3A1B2A');
  // Dorsal fin.
  fillPoly(ctx, [[-7, -4], [-16, 2], [-7, 8]], '#FFB3CE');
  ctx.restore();
}

function drawStripedFish(ctx, cx, cy, s, stripes, colors) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  // Tail.
  fillPoly(ctx, [[-26, 0], [-44, -13], [-44, 13]], colors.tail);
  // Body.
  fillEllipse(ctx, 0, 0, 32, 19, colors.body);
  // Stripes.
  for (let i = 0; i < stripes; i += 1) {
    const sx = -14 + i * 15;
    ctx.fillStyle = colors.stripe;
    ctx.beginPath();
    ctx.ellipse(sx, 0, 4.2, 17, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Fins.
  fillPoly(ctx, [[-4, -17], [8, -27], [14, -16]], colors.tail);
  fillPoly(ctx, [[-6, 16], [4, 24], [12, 15]], colors.tail);
  // Face.
  fillCircle(ctx, 18, -5, 4.6, '#FFFFFF');
  fillCircle(ctx, 19.4, -5, 2.3, '#2B1B12');
  ctx.beginPath();
  ctx.arc(24, 4, 4, 0.1, 1.3);
  ctx.strokeStyle = '#7A3B22';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.stroke();
  fillEllipse(ctx, -6, 6, 12, 6, rgba('#FFE3B8', 0.35));
  ctx.restore();
}

function paintFishSchool(ctx, changed) {
  // Little blue fish (absent in the mirror).
  if (!changed.has('bluefish')) {
    ctx.save();
    ctx.translate(330, 150);
    fillPoly(ctx, [[18, 0], [34, -11], [34, 11]], '#2FA8E0');
    fillEllipse(ctx, 0, 0, 21, 11.5, '#4FC3F7');
    fillEllipse(ctx, -2, -4, 12, 4, rgba('#BDEBFF', 0.6));
    fillPoly(ctx, [[-2, -11], [6, -19], [10, -10]], '#2FA8E0');
    fillCircle(ctx, -10, -2, 3.4, '#FFFFFF');
    fillCircle(ctx, -11, -2, 1.8, '#14324A');
    ctx.restore();
  }

  // Orange striped fish: 2 stripes in the original, 3 in the mirror.
  const orange = { body: '#FF9F43', tail: '#E8842E', stripe: '#FFF4E3' };
  drawStripedFish(ctx, 196, 252, 0.62, 2, orange);
  drawStripedFish(ctx, 302, 262, 0.5, 2, orange);
  drawStripedFish(ctx, 252, 208, 1.0, changed.has('stripes') ? 3 : 2, orange);
}

function paintPufferfish(ctx) {
  const x = 398;
  const y = 262;
  const r = 23;
  // Spikes.
  for (let i = 0; i < 14; i += 1) {
    const a = (Math.PI * 2 * i) / 14 + 0.15;
    const bx = x + Math.cos(a) * r;
    const by = y + Math.sin(a) * r;
    fillPoly(
      ctx,
      [
        [bx + Math.cos(a - 0.22) * 3, by + Math.sin(a - 0.22) * 3],
        [x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8)],
        [bx + Math.cos(a + 0.22) * 3, by + Math.sin(a + 0.22) * 3],
      ],
      '#F2B84B',
    );
  }
  fillCircle(ctx, x, y, r, '#FFD166');
  fillEllipse(ctx, x, y + 9, 16, 10, '#FFE9B0');
  fillCircle(ctx, x - 8, y - 2, 6.2, '#FFFFFF');
  fillCircle(ctx, x + 8, y - 2, 6.2, '#FFFFFF');
  fillCircle(ctx, x - 7, y - 1.4, 3, '#2B1B12');
  fillCircle(ctx, x + 9, y - 1.4, 3, '#2B1B12');
  fillCircle(ctx, x - 8, y - 2.6, 1, '#FFFFFF');
  fillCircle(ctx, x + 8, y - 2.6, 1, '#FFFFFF');
  fillCircle(ctx, x - 15, y + 8, 3.4, rgba('#FF8FA3', 0.55));
  fillCircle(ctx, x + 15, y + 8, 3.4, rgba('#FF8FA3', 0.55));
  fillEllipse(ctx, x, y + 9, 3, 2.4, '#B5562E');
  fillEllipse(ctx, x - 20, y + 4, 6, 3.6, '#F2B84B', -0.5);
  fillEllipse(ctx, x + 20, y + 4, 6, 3.6, '#F2B84B', 0.5);
}

function paintShellAndStarfish(ctx, changed) {
  // Pink scallop shell.
  if (!changed.has('shell')) {
    const x = 212;
    const y = 428;
    fillEllipse(ctx, x, y + 5, 17, 4, rgba('#8A6A3C', 0.25));
    ctx.beginPath();
    ctx.moveTo(x, y + 2);
    ctx.arc(x, y + 2, 15, Math.PI * 1.05, Math.PI * 1.95);
    ctx.closePath();
    ctx.fillStyle = '#FFE0EC';
    ctx.fill();
    ctx.strokeStyle = '#F2A8C4';
    ctx.lineWidth = 1.6;
    for (const a of [-2.7, -2.3, -1.57, -0.85, -0.45]) {
      ctx.beginPath();
      ctx.moveTo(x, y + 2);
      ctx.lineTo(x + Math.cos(a) * 14, y + 2 + Math.sin(a) * 14);
      ctx.stroke();
    }
    fillRoundRect(ctx, x - 6, y + 2, 12, 5, 2.5, '#F2A8C4');
  }

  // Starfish: five arms in the original, four in the mirror.
  const sx = 304;
  const sy = 414;
  fillEllipse(ctx, sx, sy + 6, 20, 5, rgba('#8A6A3C', 0.25));
  if (changed.has('starfish')) {
    star(ctx, sx, sy, 21, 9, 4, -Math.PI / 2 + Math.PI / 4, '#FF8A5B');
    for (let i = 0; i < 4; i += 1) {
      const a = -Math.PI / 2 + Math.PI / 4 + (Math.PI / 2) * i;
      fillCircle(ctx, sx + Math.cos(a) * 12, sy + Math.sin(a) * 12, 1.8, '#FFD166');
    }
  } else {
    star(ctx, sx, sy, 21, 9, 5, -Math.PI / 2, '#FF8A5B');
    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / 5;
      fillCircle(ctx, sx + Math.cos(a) * 12, sy + Math.sin(a) * 12, 1.8, '#FFD166');
    }
  }
  fillCircle(ctx, sx, sy, 4.5, '#FFB08A');
}

function paintForegroundKelp(ctx) {
  for (const [x, top, color, w] of [[10, 360, '#1F7A55', 10], [600, 350, '#1F7A55', 10], [586, 386, '#2A9166', 8]]) {
    ctx.beginPath();
    ctx.moveTo(x, 452);
    ctx.quadraticCurveTo(x + (x < 300 ? 16 : -16), 410, x + (x < 300 ? 4 : -4), top);
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}
