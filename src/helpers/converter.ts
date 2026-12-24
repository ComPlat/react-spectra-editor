import type { AnyRecord } from '../types/index';

export interface Point2D {
  x: number;
  y: number;
  [key: string]: any;
}

export interface EditPeakEntry {
  pos?: Point2D[] | null;
  neg?: Point2D[] | null;
  [key: string]: any;
}

export interface EditPeakState {
  selectedIdx: number;
  peaks: AnyRecord;
  [key: string]: any;
}

export interface VoltammetryPeak {
  max?: Point2D | null;
  min?: Point2D | null;
  pecker?: Point2D | null;
  [key: string]: any;
}

const ToXY = (data?: Point2D[] | null): Array<[number, number]> => {
  const length = data ? data.length : 0;
  if (length === 0) return [];
  let peaks: Array<[number, number]> = [];
  let i = 0;
  for (i = 0; i < length; i += 1) {
    const { x, y } = data![i];
    peaks = [...peaks, [x, y]];
  }
  return peaks;
};

const IsSame = (one: number, two: number): boolean => Math.abs((one - two) * 10000000) < 1.0;

const pksRmNeg = (dataPks: Point2D[], editPeakSt: EditPeakState): Point2D[] => {
  const { selectedIdx, peaks } = editPeakSt;
  const selectedEditPeaks = peaks[selectedIdx];
  if (!selectedEditPeaks) {
    return dataPks;
  }

  const { neg } = selectedEditPeaks as EditPeakEntry;
  if (!neg) {
    return dataPks;
  }

  const negXs = neg.map((n) => n.x);
  const result = dataPks.map((p) => {
    const idx = negXs.findIndex((nx) => IsSame(nx, p.x));
    return idx >= 0 ? null : p;
  }).filter((r): r is Point2D => r != null);
  return result;
};

const pksAddPos = (dataPks: Point2D[], editPeakSt: EditPeakState): Point2D[] => {
  const { selectedIdx, peaks } = editPeakSt;
  const selectedEditPeaks = peaks[selectedIdx];
  if (!selectedEditPeaks) {
    return dataPks;
  }

  const { pos } = selectedEditPeaks as EditPeakEntry;
  if (!pos) {
    return dataPks;
  }

  const posXs = pos.map((p) => p.x);
  const posPks = dataPks.map((p) => {
    const idx = posXs.findIndex((px) => px === p.x);
    return idx >= 0 ? null : p;
  }).filter((r): r is Point2D => r != null);
  const result = [...posPks, ...pos];
  return result;
};

const PksEdit = (
  dataPks: Point2D[],
  editPeakSt: EditPeakState,
  voltammetryPeak: VoltammetryPeak[] | boolean = false,
): Point2D[] => {
  if (voltammetryPeak && (voltammetryPeak as AnyRecord[]).length > 0) {
    let modDataPks: Point2D[] = [];
    (voltammetryPeak as VoltammetryPeak[]).forEach((peak) => {
      if (peak.max) {
        modDataPks = [...modDataPks, peak.max];
      }
      if (peak.min) {
        modDataPks = [...modDataPks, peak.min];
      }
    });
    modDataPks = modDataPks.sort((a, b) => a.x - b.x);
    return modDataPks;
  }
  let modDataPks = pksAddPos(dataPks, editPeakSt);
  modDataPks = pksRmNeg(modDataPks, editPeakSt);
  modDataPks = modDataPks.sort((a, b) => a.x - b.x);
  return modDataPks;
};

const PeckersEdit = (voltammetryPeak: VoltammetryPeak[]): Point2D[] => {
  let modDataPeckers: Point2D[] = [];
  voltammetryPeak.forEach((peak) => {
    if (peak.pecker) {
      modDataPeckers = [...modDataPeckers, peak.pecker];
    }
  });
  modDataPeckers = modDataPeckers.sort((a, b) => a.x - b.x);
  return modDataPeckers;
};

export {
  ToXY, PksEdit, IsSame, PeckersEdit,
};
