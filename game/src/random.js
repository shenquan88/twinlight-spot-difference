// A tiny deterministic random number generator (mulberry32). Scenes use it for star fields,
// pebbles and petals so that both panels — and every reload — show exactly the same picture.

export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A number in [min, max) from a generator. */
export function between(rng, min, max) {
  return min + (max - min) * rng();
}

/** Pick one item from a list with a generator. */
export function pick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
}
