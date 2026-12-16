// Chapter 1 — "Sunrise Bakery": a warm corner bakery on Meadow Lane at 7:05 in the morning.
// Five gentle differences to teach the eye: a missing cat, a smoke puff, a flag colour,
// a loaf on the shelf and a blossom in the window box.

import {
  rgba, fillRoundRect, strokeRoundRect, fillCircle, strokeCircle, fillEllipse, fillPoly, line,
  linearGradient, softGlow, cloud, bird, blossom, stripedAwning, leaf, saggingString, quadPoint,
} from '../art/primitives.js';

export const bakery = {
  id: 'bakery',
  chapter: 1,
  title: 'Sunrise Bakery',
  caption: 'Meadow Lane · 7:05 AM',
  difficulty: 'Gentle',
  timeLimit: 90,
  scoreMul: 1,
  accent: '#FFB45E',
  differences: [
    { id: 'smoke', x: 138, y: 34, r: 24, name: 'Chimney smoke' },
    { id: 'cat', x: 524, y: 368, r: 36, name: 'The orange cat' },
    { id: 'flag', x: 548, y: 226, r: 24, name: 'A bunting flag' },
    { id: 'loaf', x: 196, y: 320, r: 22, name: 'A loaf on the lower shelf' },
    { id: 'flower', x: 268, y: 335, r: 18, name: 'A blossom in the window box' },
  ],

  draw(ctx, changed) {
    paintSky(ctx);
    paintSun(ctx);
    paintTree(ctx);
    paintChimney(ctx, changed);
    paintBakery(ctx, changed);
    paintWindowBox(ctx, changed);
    paintDoor(ctx);
    paintLamp(ctx);
    paintBunting(ctx, changed);
    paintPavementLife(ctx, changed);
  },
};

function paintSky(ctx) {
  ctx.fillStyle = linearGradient(ctx, 0, 0, 0, 360, [
    [0, '#FFE2BA'],
    [0.55, '#FFD3AA'],
    [1, '#FFF4E4'],
  ]);
  ctx.fillRect(0, 0, 600, 450);

  // Soft far hills behind the roofline.
  ctx.fillStyle = '#F9CFA9';
  ctx.beginPath();
  ctx.moveTo(0, 268);
  ctx.quadraticCurveTo(120, 232, 250, 260);
  ctx.quadraticCurveTo(400, 226, 600, 266);
  ctx.lineTo(600, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = rgba('#FFE3C6', 0.7);
  ctx.beginPath();
  ctx.moveTo(0, 286);
  ctx.quadraticCurveTo(90, 258, 190, 282);
  ctx.quadraticCurveTo(120, 292, 0, 310);
  ctx.closePath();
  ctx.fill();

  cloud(ctx, 96, 74, 1.0, '#FFF9EF', 0.95);
  cloud(ctx, 300, 54, 0.72, '#FFF9EF', 0.86);
  cloud(ctx, 552, 132, 0.6, '#FFF9EF', 0.8);

  bird(ctx, 196, 94, 9, '#9A6644', 0.3, 0.8);
  bird(ctx, 224, 80, 7, '#9A6644', -0.1, 0.8);

  // Pavement.
  ctx.fillStyle = linearGradient(ctx, 0, 352, 0, 450, [
    [0, '#EFDCC9'],
    [1, '#E1C6AD'],
  ]);
  ctx.fillRect(0, 352, 600, 98);
  ctx.strokeStyle = rgba('#9A785F', 0.22);
  ctx.lineWidth = 1.5;
  for (const y of [388, 424]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(600, y);
    ctx.stroke();
  }
  const rows = [[352, 388, 0], [388, 424, 40], [424, 450, 0]];
  for (const [y0, y1, offset] of rows) {
    for (let x = offset; x < 600; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, y0);
      ctx.lineTo(x + 0.5, y1);
      ctx.stroke();
    }
  }
}

function paintSun(ctx) {
  softGlow(ctx, 518, 66, 108, '#FFD27A', 0.7);
  const g = ctx.createRadialGradient(508, 54, 4, 518, 66, 37);
  g.addColorStop(0, '#FFF6D4');
  g.addColorStop(0.6, '#FFD27A');
  g.addColorStop(1, '#FFAE5C');
  fillCircle(ctx, 518, 66, 37, g);
  strokeCircle(ctx, 518, 66, 37, rgba('#FFE7B0', 0.7), 2);
}

function paintTree(ctx) {
  fillEllipse(ctx, 44, 356, 36, 7, rgba('#8A5A3C', 0.16));
  fillRoundRect(ctx, 37, 258, 13, 98, 6, '#8A5A3C');
  line(ctx, 44, 300, 62, 276, '#8A5A3C', 5);
  line(ctx, 43, 316, 26, 292, '#8A5A3C', 5);

  fillCircle(ctx, 44, 222, 46, '#5FAE68');
  fillCircle(ctx, 16, 250, 30, '#539F5C');
  fillCircle(ctx, 73, 247, 32, '#6BBE75');
  fillCircle(ctx, 36, 204, 25, '#84CE8B');
  fillCircle(ctx, 62, 226, 18, '#8ED494');
  for (const [x, y, r] of [[20, 228, 5], [58, 198, 4], [76, 236, 4], [38, 246, 4]]) {
    fillCircle(ctx, x, y, r, rgba('#C7EBC4', 0.8));
  }
  for (const [x, y] of [[14, 240], [52, 208], [72, 258], [30, 270]]) {
    blossom(ctx, x, y, 5, '#FFE0EA', '#FFD166', 5, 0.4);
  }
}

function paintChimney(ctx, changed) {
  fillRoundRect(ctx, 118, 86, 24, 50, 2, '#C77B5A');
  ctx.strokeStyle = rgba('#9E5B42', 0.55);
  ctx.lineWidth = 1;
  for (let y = 96; y < 134; y += 10) {
    ctx.beginPath();
    ctx.moveTo(119, y);
    ctx.lineTo(141, y);
    ctx.stroke();
  }
  fillRoundRect(ctx, 113, 80, 34, 10, 4, '#9E5B42');
  fillRoundRect(ctx, 113, 80, 34, 4, 2, rgba('#C98A6E', 0.8));

  const puffs = changed.has('smoke')
    ? [[131, 66, 8], [145, 50, 11]]
    : [[131, 66, 8], [145, 50, 11], [136, 32, 13]];
  for (const [x, y, r] of puffs) {
    fillCircle(ctx, x, y, r, rgba('#FFFFFF', 0.86));
  }
}

function paintBakery(ctx, changed) {
  fillEllipse(ctx, 262, 360, 204, 10, rgba('#7A4B34', 0.18));

  fillRoundRect(ctx, 88, 128, 344, 232, 10, '#FFF3E1');
  // Right-hand shade and base trim give the wall some depth.
  ctx.save();
  ctx.beginPath();
  ctx.rect(392, 128, 40, 232);
  ctx.clip();
  ctx.fillStyle = rgba('#E7C29C', 0.5);
  ctx.fillRect(392, 128, 40, 232);
  ctx.restore();
  fillRoundRect(ctx, 88, 346, 344, 14, 4, rgba('#E7C29C', 0.55));
  // Brick hints along the left edge.
  ctx.strokeStyle = rgba('#D9B28C', 0.55);
  ctx.lineWidth = 1;
  for (const [y, x0, x1] of [[210, 90, 108], [232, 90, 108], [254, 90, 112], [276, 90, 108]]) {
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
  }

  // Cornice and signboard.
  fillRoundRect(ctx, 80, 122, 360, 15, 6, '#E8A87C');
  fillRoundRect(ctx, 80, 122, 360, 6, 3, rgba('#FFD9B8', 0.55));

  fillRoundRect(ctx, 168, 148, 186, 42, 12, '#245E5C');
  strokeRoundRect(ctx, 168, 148, 186, 42, 12, '#FFD9A0', 2.5);
  fillCircle(ctx, 188, 169, 8, '#FFD166');
  for (let i = 0; i < 8; i += 1) {
    const a = (Math.PI / 4) * i;
    line(ctx, 188 + Math.cos(a) * 10, 169 + Math.sin(a) * 10, 188 + Math.cos(a) * 13, 169 + Math.sin(a) * 13, '#FFD166', 1.8);
  }
  ctx.save();
  ctx.font = 'bold 14px "Trebuchet MS", "Segoe UI", sans-serif';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '1.5px';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFF3D6';
  ctx.fillText('SUNRISE BAKERY', 274, 170);
  ctx.restore();

  // Striped awning.
  stripedAwning(ctx, 100, 420, 194, 38, 14, '#F26D5B', '#FFF1DE');
  line(ctx, 100, 195, 420, 195, rgba('#9E4636', 0.35), 2.5);
  ctx.fillStyle = linearGradient(ctx, 0, 232, 0, 250, [
    [0, rgba('#8A4A2E', 0.16)],
    [1, rgba('#8A4A2E', 0)],
  ]);
  ctx.fillRect(104, 238, 312, 12);

  paintWindow(ctx, changed);
}

function paintWindow(ctx, changed) {
  fillRoundRect(ctx, 114, 248, 194, 104, 10, '#7C4A2D');
  fillRoundRect(ctx, 121, 255, 180, 90, 6, linearGradient(ctx, 0, 255, 0, 345, [
    [0, '#FFF0C9'],
    [1, '#FFD08A'],
  ]));
  // Glass reflections.
  ctx.save();
  ctx.beginPath();
  ctx.rect(121, 255, 180, 90);
  ctx.clip();
  ctx.fillStyle = rgba('#FFFFFF', 0.22);
  fillPoly(ctx, [[150, 255], [176, 255], [136, 345], [110, 345]], rgba('#FFFFFF', 0.22));
  fillPoly(ctx, [[190, 255], [202, 255], [162, 345], [150, 345]], rgba('#FFFFFF', 0.14));
  ctx.restore();

  // Two wooden shelves.
  line(ctx, 121, 300, 301, 300, '#B5733F', 4);
  line(ctx, 121, 334, 301, 334, '#B5733F', 4);
  line(ctx, 121, 298, 301, 298, rgba('#FFF0C9', 0.5), 1.2);

  // Top shelf: baguette, boule, croissant, cupcake.
  ctx.save();
  ctx.translate(164, 288);
  ctx.rotate(-0.12);
  fillRoundRect(ctx, -23, -6, 46, 12, 6, '#D08B4A');
  for (const sx of [-12, -2, 8]) line(ctx, sx, -3, sx + 5, 3, '#A9652F', 1.6);
  ctx.restore();

  fillEllipse(ctx, 212, 289, 17, 11, '#B96B35');
  fillEllipse(ctx, 208, 285, 9, 5, rgba('#E0A262', 0.7));
  line(ctx, 204, 286, 219, 293, '#8F4F22', 1.6);
  line(ctx, 219, 286, 205, 293, '#8F4F22', 1.6);

  ctx.save();
  ctx.strokeStyle = '#E2A24E';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(250, 286, 9, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.strokeStyle = rgba('#FFD08A', 0.6);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(250, 286, 10, Math.PI * 0.25, Math.PI * 0.75);
  ctx.stroke();
  ctx.restore();

  fillPoly(ctx, [[272, 288], [292, 288], [289, 299], [275, 299]], '#F7A8B8');
  fillCircle(ctx, 279, 284, 6, '#FFF1F4');
  fillCircle(ctx, 285, 283, 6, '#FFF1F4');
  fillCircle(ctx, 282, 278, 6, '#FFF1F4');
  fillCircle(ctx, 282, 272, 3, '#E23D4E');

  // Bottom shelf: pretzel, round loaf, cinnamon roll, jam tart.
  ctx.save();
  ctx.strokeStyle = '#B5713A';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(143, 322, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(157, 322, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(150, 311, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  if (!changed.has('loaf')) {
    fillEllipse(ctx, 196, 323, 16, 10, '#C98244');
    fillEllipse(ctx, 193, 319, 8, 4, rgba('#E7AE70', 0.75));
    line(ctx, 190, 322, 202, 322, '#9E5B2B', 1.4);
    line(ctx, 193, 318, 199, 326, '#9E5B2B', 1.2);
  }

  fillCircle(ctx, 238, 324, 10, '#D99A55');
  ctx.strokeStyle = '#A9652F';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 18; i += 1) {
    const a = i * 0.55;
    const r = 1 + i * 0.42;
    const px = 238 + Math.cos(a) * r;
    const py = 324 + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  fillEllipse(ctx, 278, 326, 14, 8, '#F2C14E');
  fillEllipse(ctx, 278, 324, 9, 5, '#E2574C');
  fillCircle(ctx, 275, 323, 1.2, '#FFE9A8');
  fillCircle(ctx, 281, 324, 1.2, '#FFE9A8');
}

function paintWindowBox(ctx, changed) {
  fillRoundRect(ctx, 108, 346, 204, 17, 6, '#9C5B33');
  fillRoundRect(ctx, 108, 346, 204, 6, 3, rgba('#C98A5C', 0.65));
  ctx.fillStyle = '#5E3A22';
  ctx.fillRect(112, 344, 196, 4);

  // Leaves along the top of the box.
  for (let x = 116; x <= 306; x += 17) {
    leaf(ctx, x, 346, 16, 6, -Math.PI / 2 - 0.5, '#4E9B5B');
    leaf(ctx, x + 7, 346, 15, 6, -Math.PI / 2 + 0.55, '#63B36B');
  }
  const blooms = [
    [128, 337, 7, '#FF7BA9'],
    [152, 333, 8, '#FFD447'],
    [176, 337, 7, '#FFF8F0'],
    [200, 332, 8, '#FF7BA9'],
    [224, 337, 7, '#FFD447'],
    [248, 332, 8, '#FFF8F0'],
    [268, 335, 8, changed.has('flower') ? '#FFD447' : '#FF7BA9'],
    [292, 336, 7, '#FF7BA9'],
  ];
  for (const [x, y, r, color] of blooms) {
    blossom(ctx, x, y, r, color, '#FFB02E', 5, x * 0.13);
  }
}

function paintDoor(ctx) {
  fillRoundRect(ctx, 314, 352, 90, 8, 3, '#E4C6A6');
  fillRoundRect(ctx, 322, 360, 74, 14, 4, '#D96C5A');
  for (let x = 328; x < 392; x += 9) {
    line(ctx, x, 363, x, 371, rgba('#F9C4B4', 0.8), 2);
  }

  fillRoundRect(ctx, 320, 248, 78, 108, 8, '#7C4A2D');
  fillRoundRect(ctx, 326, 254, 66, 102, 6, '#2A8C82');
  fillRoundRect(ctx, 326, 254, 66, 8, 4, rgba('#3FA79C', 0.8));
  strokeRoundRect(ctx, 334, 292, 50, 56, 4, rgba('#1E6E66', 0.9), 2.5);
  fillCircle(ctx, 359, 276, 15, '#FFE7B8');
  strokeCircle(ctx, 359, 276, 15, '#1E6E66', 3);
  line(ctx, 359, 261, 359, 291, '#1E6E66', 2.2);
  line(ctx, 344, 276, 374, 276, '#1E6E66', 2.2);
  fillCircle(ctx, 382, 308, 4, '#F2C14E');
  fillCircle(ctx, 381, 307, 1.4, rgba('#FFF3C4', 0.9));
}

function paintLamp(ctx) {
  softGlow(ctx, 471, 150, 46, '#FFD27A', 0.5);
  fillRoundRect(ctx, 458, 346, 27, 11, 4, '#23474A');
  fillRoundRect(ctx, 468, 162, 7, 188, 3, '#23474A');
  // Lantern: a little glass house with a warm pane.
  fillPoly(ctx, [[459, 136], [483, 136], [488, 158], [454, 158]], '#23474A');
  fillPoly(ctx, [[462, 139], [480, 139], [483.5, 155], [458.5, 155]], '#FFE2A0');
  fillCircle(ctx, 471, 148, 8, '#FFF6D4');
  fillPoly(ctx, [[456, 136], [486, 136], [471, 121]], '#23474A');
  fillCircle(ctx, 471, 119, 3.2, '#23474A');
  line(ctx, 471, 137, 471, 157, rgba('#23474A', 0.55), 1.6);
  line(ctx, 465, 137, 467, 156, rgba('#23474A', 0.45), 1.4);
  line(ctx, 477, 137, 475, 156, rgba('#23474A', 0.45), 1.4);
}

function paintBunting(ctx, changed) {
  const x1 = 471;
  const y1 = 172;
  const x2 = 600;
  const y2 = 238;
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + 16;
  saggingString(ctx, x1, y1, x2, y2, 16 * 2, rgba('#23474A', 0.8), 1.6);
  const colors = ['#F26D5B', '#2EC4B6', '#FFD166', '#F26D5B'];
  const ts = [0.2, 0.42, 0.64, 0.86];
  ts.forEach((t, i) => {
    const p = quadPoint(x1, y1, cx, cy, x2, y2, t);
    const color = i === 2 && changed.has('flag') ? '#2EC4B6' : colors[i];
    fillPoly(ctx, [[p.x - 11, p.y], [p.x + 11, p.y], [p.x, p.y + 23]], color);
    line(ctx, p.x - 11, p.y, p.x + 11, p.y, rgba('#23474A', 0.35), 1.2);
  });
}

function paintPavementLife(ctx, changed) {
  // Two sparrows pecking on the cobbles.
  for (const [x, y, dir] of [[298, 400, 1], [330, 406, -1]]) {
    fillEllipse(ctx, x, y, 10, 7, '#B5764A');
    fillCircle(ctx, x + dir * 8, y - 6, 5, '#B5764A');
    fillPoly(ctx, [[x + dir * 12, y - 7], [x + dir * 17, y - 5], [x + dir * 12, y - 4]], '#F2C14E');
    fillCircle(ctx, x + dir * 9.5, y - 7.5, 1.1, '#2B1B12');
    fillEllipse(ctx, x - dir * 4, y + 1, 6, 4, '#8F5A38');
    line(ctx, x - 2, y + 6, x - 2, y + 10, '#7A4A2E', 1.2);
    line(ctx, x + 3, y + 6, x + 3, y + 10, '#7A4A2E', 1.2);
  }
  // A few fallen petals and grass tufts soften the pavement edge.
  for (const [x, y, rot] of [[148, 384, 0.3], [162, 392, -0.4], [404, 396, 0.6]]) {
    fillEllipse(ctx, x, y, 5, 2.6, '#FFB3C7', rot);
  }
  for (const [x, y] of [[10, 436], [590, 438], [46, 442]]) {
    for (let i = -1; i <= 1; i += 1) {
      line(ctx, x, y, x + i * 4, y - 10, '#7DBB7A', 1.6);
    }
  }

  if (!changed.has('cat')) paintCat(ctx);
}

function paintCat(ctx) {
  fillEllipse(ctx, 524, 390, 26, 6, rgba('#7A4B34', 0.22));
  // Tail curling up to the right.
  ctx.save();
  ctx.strokeStyle = '#E8873A';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(542, 382);
  ctx.quadraticCurveTo(562, 378, 556, 358);
  ctx.stroke();
  ctx.strokeStyle = '#C96A22';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(553, 372);
  ctx.lineTo(558, 370);
  ctx.stroke();
  ctx.restore();

  fillEllipse(ctx, 524, 368, 21, 23, '#F2994A');
  fillEllipse(ctx, 524, 374, 11, 14, '#FFE3C2');
  // Ears.
  fillPoly(ctx, [[511, 338], [513, 322], [523, 332]], '#F2994A');
  fillPoly(ctx, [[537, 338], [535, 322], [525, 332]], '#F2994A');
  fillPoly(ctx, [[514, 334], [515, 326], [520, 332]], '#FFC2A0');
  fillPoly(ctx, [[534, 334], [533, 326], [528, 332]], '#FFC2A0');
  fillCircle(ctx, 524, 344, 15, '#F2994A');
  // Tabby stripes.
  for (const dx of [-5, 0, 5]) line(ctx, 524 + dx, 330, 524 + dx, 337, '#C96A22', 1.8);
  line(ctx, 508, 356, 516, 358, '#C96A22', 2);
  line(ctx, 540, 356, 532, 358, '#C96A22', 2);
  // Face.
  fillCircle(ctx, 518, 344, 2.4, '#2B1B12');
  fillCircle(ctx, 530, 344, 2.4, '#2B1B12');
  fillCircle(ctx, 517.2, 343.2, 0.8, '#FFFFFF');
  fillCircle(ctx, 529.2, 343.2, 0.8, '#FFFFFF');
  fillPoly(ctx, [[522, 349], [526, 349], [524, 351.5]], '#E8748A');
  line(ctx, 524, 351.5, 524, 354, '#7A4B34', 1.1);
  line(ctx, 524, 354, 520, 356, '#7A4B34', 1.1);
  line(ctx, 524, 354, 528, 356, '#7A4B34', 1.1);
  for (const dir of [-1, 1]) {
    line(ctx, 524 + dir * 9, 350, 524 + dir * 20, 348, rgba('#7A4B34', 0.75), 1.1);
    line(ctx, 524 + dir * 9, 352, 524 + dir * 20, 354, rgba('#7A4B34', 0.75), 1.1);
  }
  // Paws.
  fillEllipse(ctx, 517, 387, 6, 4, '#FFE3C2');
  fillEllipse(ctx, 531, 387, 6, 4, '#FFE3C2');
}
