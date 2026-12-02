import { calcMpyCenter } from './multiplicity_calc';
import type { MultiplicityPeak } from './multiplicity_calc';

export interface CarbonFeatureStackItem {
  peaks: MultiplicityPeak[];
  mpyType: string;
  [key: string]: any;
}

export interface CarbonMultiplicityState {
  selectedIdx: number;
  multiplicities: Array<{
    stack: CarbonFeatureStackItem[];
    shift: number;
    [key: string]: any;
  }>;
  [key: string]: any;
}

export interface CarbonFeaturePoint {
  x: number;
  y: number;
  [key: string]: any;
}

const carbonFeatures = (
  peaksEdit: CarbonFeaturePoint[],
  multiplicitySt: CarbonMultiplicityState,
): CarbonFeaturePoint[] => {
  const { selectedIdx, multiplicities } = multiplicitySt;
  const selectedMultiplicity = multiplicities[selectedIdx];
  const { stack, shift } = selectedMultiplicity;
  const nmrMpyCenters = stack.map((stk) => {  // eslint-disable-line
    return {
      x: calcMpyCenter(stk.peaks, shift, stk.mpyType),
      y: 0,
    };
  });
  let targetIdxs: number[] = [];
  stack.forEach((stk) => { // find peak idxs to be removed
    stk.peaks.forEach((p) => {
      let targetIdx = -1;
      let minDiff = 999999999;
      peaksEdit.forEach((pe, idx) => {
        const xDiff = Math.abs(pe.x - p.x);
        if (xDiff < minDiff) {
          targetIdx = idx;
          minDiff = xDiff;
        }
      });
      targetIdxs = [...targetIdxs, targetIdx];
    });
  });
  let features: CarbonFeaturePoint[] = [...nmrMpyCenters];
  peaksEdit.forEach((pe, idx) => {
    if (targetIdxs.indexOf(idx) < 0) { features = [...features, pe]; }
  });
  return features;
};

export { carbonFeatures }; // eslint-disable-line
