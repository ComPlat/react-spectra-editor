import type { AnyRecord } from '../../types/index';

export type LcmsPolarity = 'positive' | 'negative' | 'neutral';
export type LcmsIntegrationsExport = 'percent' | 'area' | 'both';
export type SpectrumId = string | number;

export interface UvvisSpectrum {
  data: { x: number[]; y: number[] };
  integrations: AnyRecord[];
  peaks: AnyRecord[];
  pageValue: number;
}

export interface UvvisState {
  listWaveLength: number[] | null;
  selectedWaveLength: SpectrumId | null;
  wavelengthIdx: number;
  spectraList: UvvisSpectrum[];
  currentSpectrum: UvvisSpectrum | null | undefined;
}

export interface UvvisSnapshotSpectrum {
  peaks: AnyRecord[];
  integrations: AnyRecord[];
}

export interface UvvisEditSnapshot {
  selectedWaveLength: SpectrumId | null;
  wavelengthIdx: number;
  spectraList: UvvisSnapshotSpectrum[];
}

export interface UvvisEditHistory {
  past: UvvisEditSnapshot[];
  future: UvvisEditSnapshot[];
}

export interface MsPolarityPayload {
  peaks: Array<Array<{ x: number; y: number }>>;
  pageValues: Array<number | null>;
}

export interface TicChannelData {
  data: { x: number[]; y: number[] };
}

export interface TicState {
  currentPageValue: number | null;
  polarity: LcmsPolarity;
  available: Record<LcmsPolarity, boolean>;
  positive: TicChannelData;
  negative: TicChannelData;
  neutral: TicChannelData;
}

export interface HplcMsThresholdState {
  isEdit: boolean;
  value: number;
  originalValue: number;
}

export interface HplcMsState {
  uvvis: UvvisState;
  ms: Record<LcmsPolarity, MsPolarityPayload>;
  uvvisEditHistory: UvvisEditHistory;
  tic: TicState;
  threshold: HplcMsThresholdState;
  lcmsIntegrationsExport: LcmsIntegrationsExport;
  lcmsDatasetKey: string | number | null;
  layout: string;
}

export const normalizeSpectrumId = (value: unknown): SpectrumId | null => {
  if (value == null) return null;
  const numericValue = Number(value);
  if (Number.isFinite(numericValue)) return numericValue;
  return String(value);
};

export const readFiniteNumber = (v: unknown): number | null => {
  if (v == null || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export const normalizeHintPolarity = (v: unknown): LcmsPolarity | null => {
  if (v == null || v === '') return null;
  if (v === 0 || v === '0') return 'positive';
  if (v === 1 || v === '1') return 'negative';
  if (v === 2 || v === '2') return 'neutral';
  const s = String(v).toLowerCase();
  if (s === 'positive' || s === 'pos') return 'positive';
  if (s === 'negative' || s === 'neg') return 'negative';
  if (s === 'neutral' || s === 'neu') return 'neutral';
  return null;
};

export const pickFirstAvailablePolarity = (
  available: Record<LcmsPolarity, boolean>,
  candidates: Array<LcmsPolarity | null | undefined>,
): LcmsPolarity | null => {
  for (let i = 0; i < candidates.length; i += 1) {
    const p = candidates[i];
    if (p && available[p]) return p;
  }
  return null;
};

export const pickFirstRtOnAxis = (
  candidates: Array<number | null | undefined>,
  xs: number[],
): number | null => {
  if (!Array.isArray(xs) || xs.length === 0) return null;
  for (let i = 0; i < candidates.length; i += 1) {
    const r = candidates[i];
    if (typeof r === 'number' && Number.isFinite(r) && xs.some((x) => Math.abs(x - r) < 1e-5)) {
      return r;
    }
  }
  return null;
};

/** Align an RT (e.g. user click) onto the TIC axis after a data refresh. */
export const snapRtToAxis = (rt: number | null | undefined, xs: number[]): number | null => {
  if (typeof rt !== 'number' || !Number.isFinite(rt) || !Array.isArray(xs) || xs.length === 0) {
    return null;
  }
  const exact = xs.find((x) => Math.abs(x - rt) < 1e-5);
  if (exact !== undefined) return exact;
  let best = xs[0];
  let bestD = Math.abs(xs[0] - rt);
  for (let i = 1; i < xs.length; i += 1) {
    const d = Math.abs(xs[i] - rt);
    if (d < bestD) {
      bestD = d;
      best = xs[i];
    }
  }
  return best;
};

export const normalizeLcmsIntegrationsExport = (value: unknown): LcmsIntegrationsExport => (
  ['percent', 'area', 'both'].includes(value as string)
    ? (value as LcmsIntegrationsExport)
    : 'percent'
);
