import { calcMpyComplat } from '../../../helpers/multiplicity_complat';

const makePeaks = (xs: number[]) => xs.map((x) => ({ x, y: 1 }));

describe('calcMpyComplat', () => {
  it('classifies 1 peak as s', () => {
    expect(calcMpyComplat(makePeaks([7.25]))).toEqual({ type: 's', js: [] });
  });

  it('classifies 2 peaks as d with coupling constant', () => {
    expect(calcMpyComplat(makePeaks([1.0, 8.0]))).toEqual({ type: 'd', js: [7] });
  });

  it('classifies 3 equally spaced peaks as t and sorts unsorted input', () => {
    expect(calcMpyComplat(makePeaks([1, 6, 11]))).toEqual({ type: 't', js: [5] });
    expect(calcMpyComplat(makePeaks([11, 1, 6]))).toEqual({ type: 't', js: [5] });
  });

  it('groups intervals within 3% relative tolerance', () => {
    // Intervals [1.0, 1.02] have 2% difference (<= 0.03), averaged to 1.01
    const result = calcMpyComplat(makePeaks([0, 1.0, 2.02]));
    expect(result.type).toBe('t');
    expect(result.js).toHaveLength(1);
    expect(result.js[0]).toBeCloseTo(1.01, 6);
  });

  it('classifies 4 peaks as q (1 interval group) or dd (2 interval groups)', () => {
    expect(calcMpyComplat(makePeaks([0, 3, 6, 9]))).toEqual({ type: 'q', js: [3] });
    expect(calcMpyComplat(makePeaks([0, 2, 5, 7]))).toEqual({ type: 'dd', js: [3, 2] });
  });

  it('classifies 5 equally spaced peaks as quint', () => {
    expect(calcMpyComplat(makePeaks([0, 2, 4, 6, 8]))).toEqual({ type: 'quint', js: [2] });
  });

  it('classifies 6 peaks as h (1 interval group) or dt (2 interval groups)', () => {
    expect(calcMpyComplat(makePeaks([0, 2, 4, 6, 8, 10]))).toEqual({ type: 'h', js: [2] });
    expect(calcMpyComplat(makePeaks([0, 2, 4, 10, 12, 14]))).toEqual({ type: 'dt', js: [6, 2] });
  });

  it('classifies 7 peaks as sept (1 interval group) or ddd (3 interval groups)', () => {
    expect(calcMpyComplat(makePeaks([0, 1.5, 3, 4.5, 6, 7.5, 9]))).toEqual({
      type: 'sept',
      js: [1.5],
    });
    expect(calcMpyComplat(makePeaks([0, 1, 3, 4, 7, 8, 10]))).toEqual({
      type: 'ddd',
      js: [3, 1, 2],
    });
  });

  it('classifies 8 peaks as o (1 group), dq (2 groups), or ddd (3 groups)', () => {
    expect(calcMpyComplat(makePeaks([0, 2, 4, 6, 8, 10, 12, 14]))).toEqual({
      type: 'o',
      js: [2],
    });
    expect(calcMpyComplat(makePeaks([0, 2, 4, 6, 11, 13, 15, 17]))).toEqual({
      type: 'dq',
      js: [5, 2],
    });
    expect(calcMpyComplat(makePeaks([0, 1, 3, 4, 10, 11, 13, 14]))).toEqual({
      type: 'ddd',
      js: [6, 2, 1],
    });
  });

  it('falls back to m for empty input, >8 peaks, or irregular spacing', () => {
    expect(calcMpyComplat(makePeaks([]))).toEqual({ type: 'm', js: [] });
    expect(calcMpyComplat(makePeaks([0, 1, 2, 3, 4, 5, 6, 7, 8]))).toEqual({
      type: 'm',
      js: [],
    });
    // 3 peaks with intervals differing by > 3% ([1.0, 1.05])
    expect(calcMpyComplat(makePeaks([0, 1.0, 2.05]))).toEqual({ type: 'm', js: [] });
    // 4 peaks with 3 distinct intervals
    expect(calcMpyComplat(makePeaks([0, 1, 3, 7]))).toEqual({ type: 'm', js: [] });
    // 5 peaks with 2 distinct intervals (no 5-peak double pattern handled)
    expect(calcMpyComplat(makePeaks([0, 1, 2, 5, 6]))).toEqual({ type: 'm', js: [] });
  });
});
