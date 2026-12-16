// Chapter 2 — "Lantern Harbor": a twilight fishing quay with a striped lighthouse, a bobbing
// boat, paper lanterns and a crescent moon. Six differences hide in the dusk.

import {
  rgba, fillRoundRect, strokeRoundRect, fillCircle, strokeCircle, fillEllipse, fillPoly, line,
  linearGradient, softGlow, cloud, bird, sparkle4, saggingString, quadPoint,
} from '../art/primitives.js';
import { createRandom, between } from '../random.js';

const HORIZON = 252;
const MOON = { x: 268, y: 54, r: 24 };
const LIGHTHOUSE = { x: 520, baseY: 200, topY: 96 };
const LANTERNS = [
  { t: 0.18, color: '#FF7A6B' },
  { t: 0.4, color: '#FFC857' },
  { t: 0.62, color: '#FFC857' },
  { t: 0.84, color: '#4FD1C5' },
];
const STRING = { x1: 0, y1: 44, x2: 236, y2: 28, cx: 118, cy: 90 };

export const harbor = {
  id: 'harbor',
  chapter: 2,
  title: 'Lantern Harbor',
  caption: 'Quay No. 3 · 7:40 PM',
  difficulty: 'Easy',
  timeLimit: 85,
  scoreMul: 1.2,
  accent: '#FFC857',
  differences: [
    { id: 'moon', x: 268, y: 54, r: 30, name: 'The crescent moon' },
    { id: 'band', x: 520, y: 156, r: 26, name: 'A stripe on the lighthouse' },
    { id: 'flag', x: 424, y: 198, r: 30, name: 'The flag on the mast' },
    { id: 'ring', x: 344, y: 314, r: 20, name: 'The life ring on the cabin' },
    { id: 'lantern', x: 146, y: 76, r: 24, name: 'A hanging paper lantern' },
    { id: 'gull', x: 404, y: 128, r: 24, name: 'A gull in the sky' },
  ],

  draw(ctx, changed) {
    paintSky(ctx);
    paintMoon(ctx, changed);
    paintClouds(ctx);
    paintBeams(ctx);
    paintCliffAndLighthouse(ctx, changed);
    paintSea(ctx);
    paintSailboat(ctx);
    paintPier(ctx);
    paintFishingBoat(ctx, changed);
    paintLanternString(ctx, changed);
    paintGulls(ctx, changed);
    paintForeground(ctx);
  },
};

function paintSky(ctx) {
  ctx.fillStyle = linearGradient(ctx, 0, 0, 0, HORIZON, [
    [0, '#0D1B36'],
    [0.38, '#1B3659'],
    [0.68, '#3A6884'],
    [0.88, '#C98A6E'],
    [1, '#F4A95F'],
  ]);
  ctx.fillRect(0, 0, 600, HORIZON);

  // Stars: fixed seed so both panels get the same sky.
  const rng = createRandom(20261216);
  for (let i = 0; i < 78; i += 1) {
    const x = between(rng, 4, 596);
    const y = between(rng, 4, 176);
    const r = between(rng, 0.6, 1.7);
    const alpha = between(rng, 0.35, 0.95) * (1 - y / 240);
    fillCircle(ctx, x, y, r, rgba('#FFF6DC', alpha));
    if (i % 9 === 0) sparkle4(ctx, x, y, r * 3.2, '#FFF6DC', Math.min(0.9, alpha + 0.2));
  }
}

function paintMoon(ctx, changed) {
  softGlow(ctx, MOON.x, MOON.y, 78, '#FFE9A8', 0.32);
  const dir = changed.has('moon') ? -1 : 1;
  ctx.save();
  ctx.beginPath();
  ctx.arc(MOON.x, MOON.y, MOON.r, 0, Math.PI * 2);
  ctx.arc(MOON.x + dir * 11, MOON.y - 5, MOON.r * 0.9, 0, Math.PI * 2, true);
  ctx.fillStyle = '#FFF1C4';
  ctx.fill('evenodd');
  ctx.restore();
  fillCircle(ctx, MOON.x + dir * -8, MOON.y - 10, 2, rgba('#FFF9E0', 0.9));
  fillCircle(ctx, MOON.x + dir * -12, MOON.y + 4, 1.4, rgba('#FFF9E0', 0.8));
}

function paintClouds(ctx) {
  cloud(ctx, 118, 128, 0.9, '#27476B', 0.55);
  cloud(ctx, 420, 92, 0.62, '#2C4E73', 0.5);
  cloud(ctx, 196, 196, 0.7, '#3B5F80', 0.42);
  fillEllipse(ctx, 560, 160, 46, 6, rgba('#3E6488', 0.5));
  fillEllipse(ctx, 70, 176, 58, 6, rgba('#3E6488', 0.45));
}

function paintBeams(ctx) {
  const { x, topY } = LIGHTHOUSE;
  const y = topY - 18;
  const gLeft = linearGradient(ctx, x, 0, 300, 0, [
    [0, rgba('#FFE7A8', 0.3)],
    [1, rgba('#FFE7A8', 0)],
  ]);
  fillPoly(ctx, [[x, y - 5], [300, 34], [300, 112], [x, y + 6]], gLeft);
  const gRight = linearGradient(ctx, x, 0, 600, 0, [
    [0, rgba('#FFE7A8', 0.26)],
    [1, rgba('#FFE7A8', 0)],
  ]);
  fillPoly(ctx, [[x, y - 5], [600, 52], [600, 104], [x, y + 6]], gRight);
}

function towerHalf(y) {
  return 13 + ((LIGHTHOUSE.baseY - y) * 7) / (LIGHTHOUSE.baseY - LIGHTHOUSE.topY);
}

function paintCliffAndLighthouse(ctx, changed) {
  // Island silhouette that carries the lighthouse.
  ctx.beginPath();
  ctx.moveTo(372, HORIZON);
  ctx.quadraticCurveTo(404, 206, 468, 200);
  ctx.quadraticCurveTo(540, 190, 600, 210);
  ctx.lineTo(600, HORIZON);
  ctx.closePath();
  ctx.fillStyle = '#12233C';
  ctx.fill();
  // A couple of tiny warm windows on the island.
  fillCircle(ctx, 458, 220, 1.8, '#FFC857');
  fillCircle(ctx, 576, 224, 1.8, '#FFC857');

  const { x, baseY, topY } = LIGHTHOUSE;
  const bandRanges = [[178, 198], [146, 166], [114, 134]];
  const bands = changed.has('band') ? [bandRanges[0], bandRanges[2]] : bandRanges;

  // Tower body.
  ctx.beginPath();
  ctx.moveTo(x - towerHalf(baseY), baseY);
  ctx.lineTo(x - towerHalf(topY), topY);
  ctx.lineTo(x + towerHalf(topY), topY);
  ctx.lineTo(x + towerHalf(baseY), baseY);
  ctx.closePath();
  ctx.fillStyle = '#FFF1E0';
  ctx.fill();

  ctx.save();
  ctx.clip();
  for (const [y0, y1] of bands) {
    ctx.beginPath();
    ctx.moveTo(x - towerHalf(y0), y0);
    ctx.lineTo(x - towerHalf(y1), y1);
    ctx.lineTo(x + towerHalf(y1), y1);
    ctx.lineTo(x + towerHalf(y0), y0);
    ctx.closePath();
    ctx.fillStyle = '#E2574C';
    ctx.fill();
  }
  // Shade on the left side and warm kiss of light on the right.
  ctx.fillStyle = rgba('#0D1B36', 0.16);
  ctx.fillRect(x - 24, topY, 15, baseY - topY);
  ctx.fillStyle = rgba('#FFD27A', 0.16);
  ctx.fillRect(x + 8, topY, 12, baseY - topY);
  ctx.restore();

  fillRoundRect(ctx, x - 22, baseY - 4, 44, 6, 3, '#0E1C31');

  // Gallery, lantern room and cap.
  softGlow(ctx, x, topY - 16, 56, '#FFD27A', 0.6);
  fillRoundRect(ctx, x - 18, topY - 8, 36, 9, 3, '#1E3552');
  fillRoundRect(ctx, x - 12, topY - 30, 24, 24, 4, '#FFE08A');
  fillCircle(ctx, x, topY - 18, 6, '#FFF6D4');
  line(ctx, x, topY - 30, x, topY - 6, rgba('#1E3552', 0.55), 1.8);
  line(ctx, x - 6, topY - 30, x - 6, topY - 6, rgba('#1E3552', 0.4), 1.4);
  line(ctx, x + 6, topY - 30, x + 6, topY - 6, rgba('#1E3552', 0.4), 1.4);
  fillPoly(ctx, [[x - 15, topY - 30], [x + 15, topY - 30], [x, topY - 48]], '#E2574C');
  fillCircle(ctx, x, topY - 50, 3, '#E2574C');
}

function paintSea(ctx) {
  ctx.fillStyle = linearGradient(ctx, 0, HORIZON, 0, 450, [
    [0, '#1D4E6B'],
    [0.3, '#123E58'],
    [1, '#0A2537'],
  ]);
  ctx.fillRect(0, HORIZON, 600, 450 - HORIZON);

  // Warm horizon line and glow.
  const glow = ctx.createRadialGradient(452, HORIZON, 0, 452, HORIZON, 210);
  glow.addColorStop(0, rgba('#F4A95F', 0.42));
  glow.addColorStop(0.5, rgba('#F4A95F', 0.14));
  glow.addColorStop(1, rgba('#F4A95F', 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, HORIZON, 600, 120);
  fillRoundRect(ctx, 0, HORIZON - 1, 600, 3, 1.5, rgba('#FFC98A', 0.55));

  // Moon glitter path.
  const rng = createRandom(77);
  for (let i = 0; i < 9; i += 1) {
    const y = 262 + i * 9;
    const w = 34 - i * 2.6 + between(rng, -4, 4);
    fillRoundRect(ctx, MOON.x - w / 2 + between(rng, -4, 4), y, w, 3, 1.5, rgba('#FFF1C4', 0.42 - i * 0.035));
  }
  // Lighthouse glitter.
  for (let i = 0; i < 7; i += 1) {
    const y = 260 + i * 10;
    const w = 26 - i * 2 + between(rng, -3, 3);
    fillRoundRect(ctx, 520 - w / 2 + between(rng, -3, 3), y, w, 3, 1.5, rgba('#FFD27A', 0.36 - i * 0.035));
  }
  // Gentle wave strokes.
  for (let i = 0; i < 26; i += 1) {
    const x = between(rng, 10, 590);
    const y = between(rng, 268, 442);
    const w = between(rng, 10, 34);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 3, x + w, y);
    ctx.strokeStyle = rgba('#9FD6E8', 0.14);
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function paintSailboat(ctx) {
  fillPoly(ctx, [[160, 268], [196, 268], [191, 275], [164, 275]], '#0E2036');
  fillPoly(ctx, [[177, 264], [177, 240], [192, 264]], rgba('#FFE7C4', 0.75));
  fillPoly(ctx, [[174, 264], [174, 246], [163, 264]], rgba('#E8C9A0', 0.55));
}

function paintPier(ctx) {
  // Deck: top surface then front edge.
  fillPoly(ctx, [[0, 312], [306, 300], [306, 314], [0, 330]], '#7A543C');
  fillPoly(ctx, [[0, 330], [306, 314], [306, 324], [0, 342]], '#4E3424');
  for (let x = 14; x < 300; x += 26) {
    const t = x / 306;
    const yTop = 312 + (300 - 312) * t;
    const yBot = 330 + (314 - 330) * t;
    line(ctx, x, yTop, x, yBot, rgba('#3E2A1C', 0.5), 1.4);
  }
  line(ctx, 0, 314, 306, 302, rgba('#C99B6E', 0.45), 1.6);

  // Posts with soft reflections.
  for (const x of [26, 98, 172, 250, 300]) {
    const top = 316 - (x / 306) * 14;
    fillRoundRect(ctx, x - 6, top - 4, 12, 70, 4, '#3B281C');
    fillEllipse(ctx, x, top - 4, 8, 3.5, '#5B3E2C');
    fillRoundRect(ctx, x - 6, top + 62, 12, 26, 5, rgba('#081C2B', 0.35));
  }
  // Rope swags between posts.
  for (const [xa, xb] of [[26, 98], [98, 172], [172, 250], [250, 300]]) {
    const ya = 328 - (xa / 306) * 14;
    const yb = 328 - (xb / 306) * 14;
    ctx.beginPath();
    ctx.moveTo(xa, ya);
    ctx.quadraticCurveTo((xa + xb) / 2, (ya + yb) / 2 + 16, xb, yb);
    ctx.strokeStyle = rgba('#D9B98C', 0.55);
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // A crate of the morning's catch.
  fillRoundRect(ctx, 128, 286, 30, 24, 4, '#A9764B');
  fillRoundRect(ctx, 128, 286, 30, 6, 3, '#C98F60');
  line(ctx, 138, 292, 138, 310, rgba('#7A4E2E', 0.7), 1.6);
  line(ctx, 148, 292, 148, 310, rgba('#7A4E2E', 0.7), 1.6);
  fillEllipse(ctx, 137, 284, 6, 3.2, '#D9E6EE', -0.3);
  fillEllipse(ctx, 149, 283, 6, 3.2, '#BFD4E0', 0.2);

  // Two lantern posts on the pier.
  for (const [px, py] of [[64, 236], [214, 250]]) {
    fillRoundRect(ctx, px - 3, py, 6, 314 - py - 10, 3, '#2B1E16');
    line(ctx, px, py + 4, px + 20, py + 4, '#2B1E16', 4.5);
    line(ctx, px + 20, py + 4, px + 20, py + 16, '#2B1E16', 1.6);
    softGlow(ctx, px + 20, py + 26, 44, '#FFC857', 0.55);
    fillRoundRect(ctx, px + 11, py + 16, 18, 24, 5, '#FFC857');
    fillRoundRect(ctx, px + 13, py + 24, 14, 14, 3, '#FFF1C4');
    fillRoundRect(ctx, px + 10, py + 13, 20, 5, 2, '#2B1E16');
    fillRoundRect(ctx, px + 13, py + 40, 14, 4, 2, '#2B1E16');
  }
}

function paintFishingBoat(ctx, changed) {
  // Reflection under the hull.
  fillEllipse(ctx, 392, 372, 80, 13, rgba('#071A29', 0.55));
  for (const [x, w, a] of [[366, 26, 0.28], [392, 34, 0.22], [418, 22, 0.2]]) {
    fillRoundRect(ctx, x - w / 2, 372, w, 3, 1.5, rgba('#FFD98A', a));
  }

  // Hull.
  ctx.beginPath();
  ctx.moveTo(316, 330);
  ctx.quadraticCurveTo(328, 360, 384, 362);
  ctx.quadraticCurveTo(440, 360, 470, 324);
  ctx.closePath();
  ctx.fillStyle = '#C8553D';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = rgba('#7A2E22', 0.55);
  ctx.fillRect(300, 350, 190, 20);
  ctx.fillStyle = '#FFF1E0';
  ctx.fillRect(300, 331, 190, 4);
  ctx.restore();
  // Deck lip.
  line(ctx, 316, 330, 470, 324, '#E8B79E', 2.5);

  // Portholes.
  for (const x of [352, 376, 400]) {
    fillCircle(ctx, x, 343, 4.2, '#FFE08A');
    strokeCircle(ctx, x, 343, 4.2, '#7A2E22', 1.6);
  }

  // Cabin with a glowing window.
  fillRoundRect(ctx, 350, 292, 56, 36, 5, '#FFF1E0');
  fillRoundRect(ctx, 346, 285, 64, 9, 4, '#C8553D');
  softGlow(ctx, 374, 308, 26, '#FFD98A', 0.5);
  fillRoundRect(ctx, 364, 300, 22, 17, 3, '#FFD98A');
  strokeRoundRect(ctx, 364, 300, 22, 17, 3, '#7A4E36', 2);
  line(ctx, 375, 300, 375, 317, '#7A4E36', 1.6);
  fillRoundRect(ctx, 394, 302, 8, 26, 2, rgba('#E2C7A8', 0.8));

  // Life ring on the cabin's stern side.
  if (!changed.has('ring')) {
    const rx = 344;
    const ry = 314;
    ctx.save();
    ctx.strokeStyle = '#FFF1E0';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.arc(rx, ry, 9.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#E2574C';
    ctx.lineWidth = 5.5;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.arc(rx, ry, 9.5, i * (Math.PI / 2) + 0.32, i * (Math.PI / 2) + 0.95);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Mast, rigging and flag.
  fillRoundRect(ctx, 417, 196, 6, 132, 3, '#5B3A2A');
  line(ctx, 420, 198, 462, 324, rgba('#E8D9C0', 0.32), 1.2);
  line(ctx, 420, 198, 324, 328, rgba('#E8D9C0', 0.28), 1.2);
  const dir = changed.has('flag') ? -1 : 1;
  fillPoly(ctx, [[423, 190], [423 + dir * 26, 198], [423, 206]], '#F26D5B');
  fillPoly(ctx, [[423, 193], [423 + dir * 16, 198], [423, 203]], rgba('#FFB3A6', 0.5));

  // Fishing rod with a bobber in the water.
  line(ctx, 462, 324, 488, 286, '#E8D9C0', 2);
  line(ctx, 488, 286, 496, 352, rgba('#E8D9C0', 0.6), 1.2);
  fillCircle(ctx, 496, 354, 4, '#FFF1E0');
  fillCircle(ctx, 496, 354, 2.2, '#E2574C');
  ctx.strokeStyle = rgba('#9FD6E8', 0.4);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(496, 356, 10, 3, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function paintLanternString(ctx, changed) {
  const { x1, y1, x2, y2, cx, cy } = STRING;
  saggingString(ctx, x1, y1, x2, y2, (cy - (y1 + y2) / 2) * 2, rgba('#0B1626', 0.85), 1.8);
  LANTERNS.forEach((lantern, i) => {
    const p = quadPoint(x1, y1, cx, cy, x2, y2, lantern.t);
    const color = i === 2 && changed.has('lantern') ? '#A78BFA' : lantern.color;
    const lx = p.x;
    const ly = p.y + 20;
    line(ctx, p.x, p.y, lx, ly - 11, rgba('#0B1626', 0.8), 1.4);
    softGlow(ctx, lx, ly, 30, color, 0.42);
    fillRoundRect(ctx, lx - 8, ly - 11, 16, 22, 6, color);
    fillRoundRect(ctx, lx - 5, ly - 7, 5, 14, 2.5, rgba('#FFF6DC', 0.4));
    fillRoundRect(ctx, lx - 7, ly - 13, 14, 4, 2, '#1B120E');
    fillRoundRect(ctx, lx - 5, ly + 10, 10, 3, 1.5, '#1B120E');
    line(ctx, lx, ly + 13, lx, ly + 19, '#E2574C', 2);
  });
}

function paintGulls(ctx, changed) {
  bird(ctx, 372, 152, 9, '#F2E6D0', 0.35, 0.9);
  if (!changed.has('gull')) bird(ctx, 404, 128, 8, '#F2E6D0', -0.2, 0.9);
  bird(ctx, 438, 156, 7, '#F2E6D0', 0.2, 0.85);
}

function paintForeground(ctx) {
  // A red-and-cream buoy bobbing on the swell.
  fillEllipse(ctx, 540, 398, 22, 5, rgba('#071A29', 0.5));
  softGlow(ctx, 540, 376, 24, '#FF7A6B', 0.35);
  fillCircle(ctx, 540, 386, 12, '#E2574C');
  fillRoundRect(ctx, 528, 381, 24, 6, 3, '#FFF1E0');
  fillRoundRect(ctx, 537, 368, 6, 8, 2, '#3B281C');
  fillCircle(ctx, 540, 367, 3, '#FFE08A');
  ctx.strokeStyle = rgba('#9FD6E8', 0.3);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(540, 392, 22, 5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Dark foreground swell lines.
  for (const [x, y, w] of [[30, 420, 70], [140, 436, 90], [280, 428, 60], [420, 440, 80], [520, 428, 46]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 6, x + w, y);
    ctx.strokeStyle = rgba('#2F6E8C', 0.35);
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}
