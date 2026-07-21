// Deterministic helpers so generated questions are stable across runs.

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

// Nicely format a number: integer, decimal (trimmed), or simple fraction.
export function fmt(x: number): string {
  if (!isFinite(x)) return "?";
  const r = Math.round(x * 1000) / 1000;
  if (Number.isInteger(r)) return String(r);
  for (let d = 2; d <= 16; d++) {
    const n = Math.round(r * d);
    if (Math.abs(n / d - r) < 1e-6) {
      const g = gcd(n, d);
      return `${n / g}/${d / g}`;
    }
  }
  return String(r);
}

export function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function choice<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

// Build a shuffled multiple-choice from a correct value + distractor values.
// Values are numbers; formatting via fmt. Returns strings + correct index.
export function buildOptions(
  values: number[],
  rng: () => number,
  format: (n: number) => string = fmt,
): { options: string[]; correct: number } {
  const idx = shuffle(
    values.map((_, i) => i),
    rng,
  );
  const ordered = idx.map((i) => values[i]);
  const correct = idx.indexOf(0); // position of the original first value (the correct one)
  return { options: ordered.map(format), correct };
}
