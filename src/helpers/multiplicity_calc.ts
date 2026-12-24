/* eslint-disable prefer-object-spread, default-param-last */
import JAnalyzer from '../third_party/jAnalyzer';
import type { JAnalyzerSignal } from '../third_party/jAnalyzer';
import { getInterval } from './multiplicity';
import {
  verifyTypeT, verifyTypeQ, verifyTypeQuint, verifyTypeH,
  verifyTypeSept, verifyTypeO,
  verifyTypePeakCount,
} from './multiplicity_verify_basic';
import type { VerifyMetaState } from './multiplicity_verify_basic';

export interface MultiplicityPeak {
  x: number;
  y: number;
  [key: string]: any;
}

export interface MultiplicityMetaState extends VerifyMetaState {
  peaks: VerifyMetaState['peaks'] & {
    intervalL: Array<{ x: number; [key: string]: any }>;
    intervalR: Array<{ x: number; [key: string]: any }>;
  };
}

const centerX = (ps: MultiplicityPeak[], shift: number): number => {
  const pxs = ps.map((p) => p.x).sort((a, b) => a - b);
  const centIdx = (ps.length - 1) / 2;
  if (centIdx < 0) return 0;
  return pxs[centIdx] - shift;
};

const calcMpyCenter = (ps: MultiplicityPeak[], shift: number, typ: string): number => {
  const count = ps.length;
  const avgX = ps.reduce((sum, nxt) => sum + nxt.x, 0) / ps.length - shift;
  if (typ === 'm') return avgX;
  if (count % 2 === 0) return avgX;
  return centerX(ps, shift);
};

const calcMpyJStr = (js: number[] | unknown): string => {
  if (!Array.isArray(js) || js.length === 0) return ' - ';
  const cJ = js.map((j: number) => j.toFixed(3)).join(', ');
  return `${cJ}`;
};

const calcMpyPeakWidth = (x: number, metaSt: MultiplicityMetaState): number => {
  const { intervalL, intervalR, deltaX } = metaSt.peaks;
  let idxL: number | null = null;
  intervalL.every((l, idx) => {
    if (l.x < x) {
      idxL = idx - 1;
      return false;
    }
    return true;
  });
  let idxR: number | null = null;
  intervalR.every((l, idx) => {
    if (l.x < x) {
      idxR = idx;
      return false;
    }
    return true;
  });
  if (!idxL || !idxR) return 10 * deltaX;
  return Math.abs(intervalL[idxL].x - intervalR[idxR].x);
};

const calcMpyCoup = (
  pks: MultiplicityPeak[],
  metaSt: MultiplicityMetaState,
): { type: string; js: number[] | string } => {
  if (pks.length === 0) return { type: '', js: '' };
  const orderPks = pks.sort((a, b) => b.x - a.x);
  const { observeFrequency } = metaSt.peaks;
  const peaks = orderPks.map((p) => (
    {
      x: p.x,
      intensity: p.y,
      width: calcMpyPeakWidth(p.x, metaSt),
    }
  ));

  const signal: JAnalyzerSignal = {
    nbPeaks: peaks.length,
    observe: observeFrequency,
    nucleus: '1H',
    peaks,
  };
  JAnalyzer.compilePattern(signal);
  const type = signal.multiplicity as string;
  const js = signal.nmrJs ? signal.nmrJs.map((j) => j.coupling).sort() : [];

  const isTPCMatch = verifyTypePeakCount(type, peaks);
  if (!isTPCMatch) return { type: 'm', js: [] };

  if (['s', 'm'].indexOf(type) >= 0) return { type, js };

  const oivs = getInterval(orderPks);
  if (type === 't') return verifyTypeT(type, js, oivs, metaSt);
  if (type === 'q') return verifyTypeQ(type, js, oivs, metaSt);
  if (type === 'quint') return verifyTypeQuint(type, js, oivs, metaSt);
  if (type === 'h') return verifyTypeH(type, js, oivs, metaSt);
  if (type === 'sept') return verifyTypeSept(type, js, oivs, metaSt);
  if (type === 'o') return verifyTypeO(type, js, oivs, metaSt);
  return { type, js };
};

export {
  calcMpyCenter, calcMpyJStr, calcMpyCoup,
};
