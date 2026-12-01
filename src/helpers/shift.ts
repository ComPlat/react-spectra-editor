/* eslint-disable prefer-object-spread, default-param-last */
import { LIST_SHIFT_1H } from '../constants/list_shift';
import type { AnyRecord } from '../types/index';

export interface ShiftRef {
  name: string;
  value: number;
  label?: string | boolean;
  nsdb?: string;
}

export interface ShiftPeak {
  x: number;
  y?: number;
  [key: string]: any;
}

export interface ShiftEntry {
  ref: ShiftRef;
  peak: ShiftPeak | false | null;
  enable?: boolean;
  [key: string]: any;
}

export interface ShiftStateLike {
  shifts?: ShiftEntry[];
  [key: string]: any;
}

const shiftNone: ShiftRef = LIST_SHIFT_1H[0];

const defaultEmptyShift: ShiftEntry = {
  ref: shiftNone,
  peak: false,
  enable: true,
};

const listEntryAtIndex = <T>(
  list: T[] | undefined | null,
  index: number,
  fallback: T,
): T => (
    Array.isArray(list) && list[index] !== undefined ? list[index] : fallback
  );

const shiftEntryAtIndex = (
  shiftSt: ShiftStateLike | undefined | null,
  atIndex = 0,
): ShiftEntry => (
  listEntryAtIndex(shiftSt?.shifts, atIndex, defaultEmptyShift)
);

const normalizeShiftForFormatting = (
  shift: AnyRecord | undefined | null,
  atIndex = 0,
): { shift: ShiftStateLike; atIndex: number } => {
  if (shift?.shifts) {
    return { shift: shift as ShiftStateLike, atIndex };
  }
  return {
    shift: { shifts: [(shift as ShiftEntry) || defaultEmptyShift] },
    atIndex: 0,
  };
};

const FromManualToOffset = (
  ref: ShiftRef | null | undefined,
  peak: ShiftPeak | boolean | null | undefined,
): number => {
  if (!peak || !ref || ref.name === shiftNone.name) return 0;
  const offset = (peak as ShiftPeak).x - ref.value;
  return offset || 0;
};

const CalcResidualX = (
  origRef: ShiftRef | string | null | undefined,
  origApex: ShiftPeak | boolean | string | null | undefined,
  nextApex: ShiftPeak | boolean | string | null | undefined,
): number => {
  if (!nextApex) return 0.0; // nextApex = false
  if (!origRef || typeof origRef === 'string' || origRef.name === shiftNone.name) return 0.0;
  const origApexX = origApex && typeof origApex === 'object' ? origApex.x : 0.0;
  const origShift = origApexX === 0.0 ? 0.0 : origRef.value; // orig shift
  const resX = origShift - origApexX;
  return resX;
};

const VirtalPts = (
  pts: Array<{ x: number; y: number }>,
  resX: number,
): Array<{ x: number; y: number }> => (
  pts.map(
    (pt) => Object.assign(
      {
        x: pt.x + resX,
        y: pt.y,
      },
    ),
  )
);

const RealPts = (
  pts: Array<{ x: number; y: number }>,
  resX: number,
): Array<{ x: number; y: number }> => (
  pts.map(
    (pt) => Object.assign(
      {
        x: pt.x - resX,
        y: pt.y,
      },
    ),
  )
);

const shiftOffsetAtIndex = (
  shiftSt: ShiftStateLike | undefined | null,
  atIndex = 0,
): number => {
  const { ref, peak } = shiftEntryAtIndex(shiftSt, atIndex);
  return FromManualToOffset(ref, peak);
};

export {
  defaultEmptyShift,
  listEntryAtIndex,
  shiftEntryAtIndex,
  normalizeShiftForFormatting,
  FromManualToOffset,
  CalcResidualX,
  VirtalPts,
  RealPts,
  shiftOffsetAtIndex,
};
