/* eslint-disable import/prefer-default-export */
import type { AnyRecord } from '../../../types/index';

export const parseFeaturePageValue = (feature?: AnyRecord | null): number | null => {
  const candidates = [feature?.pageValue, feature?.page, feature?.pageSymbol];
  for (let i = 0; i < candidates.length; i += 1) {
    const raw = candidates[i];
    if (raw != null) {
      if (typeof raw === 'number') {
        if (Number.isFinite(raw)) return raw;
      } else {
        const text = String(raw).split('\n')[0].trim();
        const match = text.match(/[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/);
        if (match) {
          const value = Number(match[0]);
          if (Number.isFinite(value)) return value;
        }
      }
    }
  }
  return null;
};
