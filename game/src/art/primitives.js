// Small canvas drawing helpers shared by the four scenes: rounded shapes, gradients, glows,
// clouds, birds, flowers, stars and foliage. Everything is drawn from code — no image files.

export function rgba(hex, alpha) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function mix(hexA, hexB, t) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
  const g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
  const bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, fill) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, stroke, width = 1) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function fillCircle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function strokeCircle(ctx, x, y, r, stroke, width = 1) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function fillEllipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function fillPoly(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 1, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function linearGradient(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  return g;
}

export function radialGradient(ctx, x, y, r0, r1, stops) {
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  return g;
}

/** A soft circular light: bright centre fading to nothing. */
export function softGlow(ctx, x, y, r, color, alpha = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(color, alpha));
  g.addColorStop(0.45, rgba(color, alpha * 0.42));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** A fluffy cloud built from overlapping circles on a flat base. */
export function cloud(ctx, x, y, scale, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 46 * scale, 15 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 24 * scale, y - 8 * scale, 15 * scale, 0, Math.PI * 2);
  ctx.arc(x - 2 * scale, y - 18 * scale, 21 * scale, 0, Math.PI * 2);
  ctx.arc(x + 24 * scale, y - 10 * scale, 16 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** A simple gull or songbird drawn as two wing arcs. `flap` in [-1, 1] tilts the wings. */
export function bird(ctx, x, y, size, color, flap = 0.2, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.4, size * 0.22);
  ctx.lineCap = 'round';
  const lift = size * 0.55 * flap;
  ctx.beginPath();
  ctx.moveTo(x - size, y - lift);
  ctx.quadraticCurveTo(x - size * 0.45, y - size * 0.55, x, y);
  ctx.quadraticCurveTo(x + size * 0.45, y - size * 0.55, x + size, y - lift);
  ctx.stroke();
  ctx.restore();
}

/** A four-point twinkle. */
export function sparkle4(ctx, x, y, r, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.28;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** A five-point star centred at x, y. */
export function star(ctx, x, y, outer, inner, points, rotation, fill) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const angle = rotation + (Math.PI / points) * i;
    const radius = i % 2 === 0 ? outer : inner;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** A leaf pointing along `rot` from its stem at x, y. */
export function leaf(ctx, x, y, length, width, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.5, -width, length, 0);
  ctx.quadraticCurveTo(length * 0.5, width, 0, 0);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

/** A round blossom with `petals` petals and a centre dot. */
export function blossom(ctx, x, y, r, petal, center, petals = 5, rot = 0) {
  ctx.fillStyle = petal;
  for (let i = 0; i < petals; i += 1) {
    const a = rot + (Math.PI * 2 * i) / petals;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(x, y, r * 0.34, 0, Math.PI * 2);
  ctx.fillStyle = center;
  ctx.fill();
}

/** A scalloped awning strip between x0 and x1: alternating stripes with a rounded hem. */
export function stripedAwning(ctx, x0, x1, y, height, stripes, colorA, colorB) {
  const step = (x1 - x0) / stripes;
  const hem = step * 0.5;
  for (let i = 0; i < stripes; i += 1) {
    const sx = x0 + i * step;
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.beginPath();
    ctx.moveTo(sx, y);
    ctx.lineTo(sx + step, y);
    ctx.lineTo(sx + step, y + height);
    ctx.quadraticCurveTo(sx + step * 0.5, y + height + hem, sx, y + height);
    ctx.closePath();
    ctx.fill();
  }
}

/** A gingham / checker pattern clipped to a rectangle. */
export function checkerRect(ctx, x, y, w, h, size, colorA, colorB) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = colorB;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = colorA;
  const cols = Math.ceil(w / size);
  const rows = Math.ceil(h / size);
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if ((r + c) % 2 === 0) ctx.fillRect(x + c * size, y + r * size, size, size);
    }
  }
  ctx.restore();
}

/** A rounded capsule, handy for limbs, breads, rope segments and boat hulls. */
export function capsule(ctx, x1, y1, x2, y2, width, fill) {
  ctx.save();
  ctx.strokeStyle = fill;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

/** A curved rope or string through points using quadratic midpoints. */
export function saggingString(ctx, x1, y1, x2, y2, sag, color, width = 1.6) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
  return { cx: mx, cy: my };
}

/** Point on a quadratic curve at t (used to hang flags and lanterns on a sagging string). */
export function quadPoint(x1, y1, cx, cy, x2, y2, t) {
  const u = 1 - t;
  return {
    x: u * u * x1 + 2 * u * t * cx + t * t * x2,
    y: u * u * y1 + 2 * u * t * cy + t * t * y2,
  };
}
