/* eslint-disable prefer-object-spread, default-param-last, no-mixed-operators */
import { mpyBasicPatterns, getInterval } from './multiplicity';
import type { PeakX } from './multiplicity';

export interface ManualMultiplicityItem {
  peaks: PeakX[];
  mpyType?: string;
  js?: number[];
  [key: string]: any;
}

export interface ManualMultiplicityMeta {
  peaks: {
    observeFrequency?: number;
    [key: string]: any;
  };
  [key: string]: any;
}

const isTypeM = (mpyType: string): boolean => mpyType === 'm';
const isTypeBasic = (mpyType: string): boolean => mpyBasicPatterns.slice(1).indexOf(mpyType) >= 0;

const outputTypeM = <T extends ManualMultiplicityItem>(
  k: T,
): T & { mpyType: string; js: number[] } => Object.assign({}, k, { mpyType: 'm', js: [] });

const outputTypeBasic = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  ivs: number[],
  freq: number,
): T & { mpyType: string; js: number[] } => {
  const numIvs = ivs.length || 1;
  const js = [
    freq * ivs.reduce((sum, x) => sum + x) / numIvs,
  ];
  return Object.assign({}, k, { mpyType, js });
};

const outputTypeDD = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  ivs: number[],
  freq: number,
): T & { mpyType: string; js: number[] } => {
  if (ivs.length >= 2) {
    const js = [
      freq * (ivs[0]),
      freq * (ivs[0] + ivs[1]),
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};

const outputTypeDT = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  ivs: number[],
  freq: number,
): T & { mpyType: string; js: number[] } => {
  if (ivs.length >= 4) {
    const js = [
      freq * (ivs[0]),
      freq * (ivs[1] + ivs[2] + ivs[3]),
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};

const outputTypeTD = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  ivs: number[],
  freq: number,
): T & { mpyType: string; js: number[] } => {
  if (ivs.length >= 2) {
    const js = [
      freq * (ivs[0]),
      freq * (ivs[0] + ivs[1]),
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};

const outputTypeDQ = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  ivs: number[],
  freq: number,
): T & { mpyType: string; js: number[] } => {
  if (ivs.length >= 2) {
    const js = [
      freq * (ivs[0]),
      freq * (ivs[0] + ivs[1]),
    ];
    return Object.assign({}, k, { mpyType, js });
  } // only consider J = ([1,2], [1,3]), not J = ([1,2], [1,5])
  return Object.assign({}, k, { mpyType, js: [] });
};

const outputTypeQD = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  ivs: number[],
  freq: number,
): T & { mpyType: string; js: number[] } => {
  if (ivs.length >= 2) {
    const js = [
      freq * (ivs[0]),
      freq * (ivs[0] + ivs[1]),
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};

const outputTypeDDD = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  ivs: number[],
  freq: number,
): T & { mpyType: string; js: number[] } => {
  if (ivs.length >= 3) {
    const js = [
      freq * (ivs[0]),
      freq * (ivs[0] + ivs[1]),
      freq * (ivs[0] + ivs[1] + ivs[2] + ivs[3]),
    ];
    return Object.assign({}, k, { mpyType, js });
  }
  return Object.assign({}, k, { mpyType, js: [] });
};

const calcMpyManual = <T extends ManualMultiplicityItem>(
  k: T,
  mpyType: string,
  metaSt: ManualMultiplicityMeta,
): T & { mpyType: string; js: number[] } => {
  const { observeFrequency } = metaSt.peaks;
  const freq = observeFrequency || 1.0;
  const ivs = getInterval(k.peaks);
  if (ivs.length === 0) return Object.assign({}, k, { mpyType, js: [] });
  if (isTypeM(mpyType)) return outputTypeM(k);
  if (isTypeBasic(mpyType)) return outputTypeBasic(k, mpyType, ivs, freq);
  if (mpyType === 'dd') return outputTypeDD(k, mpyType, ivs, freq);
  if (mpyType === 'dt') return outputTypeDT(k, mpyType, ivs, freq);
  if (mpyType === 'td') return outputTypeTD(k, mpyType, ivs, freq);
  if (mpyType === 'dq') return outputTypeDQ(k, mpyType, ivs, freq);
  if (mpyType === 'qd') return outputTypeQD(k, mpyType, ivs, freq);
  if (mpyType === 'ddd') return outputTypeDDD(k, mpyType, ivs, freq);
  return Object.assign({}, k, { mpyType, js: [] });
};

export {
  calcMpyManual, // eslint-disable-line
};
