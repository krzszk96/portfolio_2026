export type GlowLevel = 0 | 1 | 2 | 3 | 4;

export interface GlowGrid {
  cols: number;
  gap: number;
}

// Small linear congruential generator, so every visit draws the same field.
export function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

export function levelFor(value: number): GlowLevel {
  if (value > 0.98) return 4;
  if (value > 0.9) return 3;
  if (value > 0.78) return 2;
  if (value > 0.64) return 1;
  return 0;
}

export function generateGlowLevels(cols: number, rows: number, seed: number): GlowLevel[] {
  const random = seededRandom(seed);
  const levels: GlowLevel[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wave = Math.sin(c / 4.2 + r / 6) * 0.5 + 0.5;
      levels.push(levelFor(random() * 0.75 + wave * 0.35));
    }
  }
  return levels;
}

export function cellSize(width: number, grid: GlowGrid): number {
  return Math.max(0, (width - grid.gap * (grid.cols - 1)) / grid.cols);
}

export function rowCount(height: number, size: number, gap: number): number {
  return size > 0 ? Math.max(0, Math.floor((height + gap) / (size + gap))) : 0;
}
