import { describe, it, expect } from 'vitest';
import {
  cellSize,
  generateGlowLevels,
  levelFor,
  rowCount,
  seededRandom,
} from './glow-field.helper';

describe('glow-field.helper', () => {
  it('should repeat the same sequence for the same seed', () => {
    const a = seededRandom(11);
    const b = seededRandom(11);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('should return values between 0 and 1', () => {
    const random = seededRandom(5);
    for (let i = 0; i < 100; i++) {
      const v = random();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('should map values to levels at the thresholds', () => {
    expect(levelFor(0.5)).toBe(0);
    expect(levelFor(0.7)).toBe(1);
    expect(levelFor(0.8)).toBe(2);
    expect(levelFor(0.95)).toBe(3);
    expect(levelFor(0.99)).toBe(4);
  });

  it('should generate one level per cell, the same on every call', () => {
    const levels = generateGlowLevels(10, 4, 11);
    expect(levels).toHaveLength(40);
    expect(generateGlowLevels(10, 4, 11)).toEqual(levels);
    expect(levels.some((l) => l > 0)).toBe(true);
  });

  it('should fit the columns and gaps into the width', () => {
    expect(cellSize(100, { cols: 5, gap: 5 })).toBe(16);
    expect(cellSize(10, { cols: 5, gap: 5 })).toBe(0);
  });

  it('should fit as many whole rows as the height allows', () => {
    expect(rowCount(100, 16, 5)).toBe(5);
    expect(rowCount(99, 16, 5)).toBe(4);
    expect(rowCount(100, 0, 5)).toBe(0);
  });
});
