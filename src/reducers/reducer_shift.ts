/* eslint-disable prefer-object-spread, default-param-last */
import {
  SHIFT, EDITPEAK, MANAGER, LAYOUT, CURVE,
} from '../constants/action_type';
import { getListShift, LIST_SHIFT_1H } from '../constants/list_shift';
import { CalcResidualX, RealPts, defaultEmptyShift } from '../helpers/shift';
import type { ShiftPeak, ShiftRef } from '../helpers/shift';
import type { AnyRecord, AppAction } from '../types/index';

export interface CurveShift {
  ref: ShiftRef | false;
  peak: ShiftPeak | false | null;
  enable?: boolean;
  [key: string]: any;
}

export interface ShiftState {
  selectedIdx: number;
  shifts: CurveShift[];
}

const shiftNone = LIST_SHIFT_1H[0];
const normalizeShiftName = (input: unknown): string => (
  (input || '')
    .toString()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/gi, '')
    .toLowerCase()
);

// const initialState = {
//   ref: shiftNone,
//   peak: false,
//   enable: true,
// };

const initialState: ShiftState = {
  selectedIdx: 0,
  shifts: [
    {
      ref: shiftNone,
      peak: false,
      enable: true,
    },
  ],
};

const resetRef = (payload: AnyRecord): ShiftRef => {
  const { shift, layout } = payload;
  if (!shift || !shift.solventName || !shift.solventValue) return shiftNone;

  const name = shift.solventName;
  const normalizedName = normalizeShiftName(name);
  let target: ShiftRef | false = false;
  const listShift: ShiftRef[] = getListShift(layout);
  listShift.forEach((l) => {
    if (normalizeShiftName(l.name) === normalizedName) {
      target = l;
    }
  });
  return target || shiftNone;
};

const resetEnable = (payload: AnyRecord): boolean => {
  const { typ } = payload.operation;
  switch (typ) {
    case 'NMR':
      return true;
    default:
      return false;
  }
};

const resetShift = (state: ShiftState, action: AppAction): ShiftState => {
  const { payload } = action;
  const { curvesInfo } = payload;
  const { isMultiCurve, curveIdx, numberOfCurve } = curvesInfo;

  const shifts = [...state.shifts];
  let selectedShift = shifts[curveIdx];
  if ((selectedShift as unknown) === false || selectedShift === undefined) {
    selectedShift = defaultEmptyShift;
  }

  if (isMultiCurve) {
    for (let idx = 0; idx < numberOfCurve; idx += 1) {
      const checkShift = shifts[idx];
      if (!checkShift) {
        shifts[idx] = defaultEmptyShift;
      }
    }
  }

  const newShift = Object.assign(
    {},
    defaultEmptyShift,
    {
      ref: resetRef(payload),
      enable: resetEnable(payload),
    },
  );

  shifts[curveIdx] = newShift;

  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};

const updateShift = (state: ShiftState, action: AppAction): ShiftState => {  // eslint-disable-line
  const { selectedIdx } = state;
  const shifts = [...state.shifts];
  let selectedShift = shifts[selectedIdx];
  if ((selectedShift as unknown) === false || selectedShift === undefined) {
    selectedShift = defaultEmptyShift;
  }

  const newShift = Object.assign(
    {},
    selectedShift,
    {
      ref: false,
      enable: selectedShift.enable,
    },
  );

  shifts[selectedIdx] = newShift;

  return Object.assign({}, state, { shifts, selectedIdx });
};

const setRef = (state: ShiftState, action: AppAction): ShiftState => {
  const { payload } = action;
  const { dataToSet, curveIdx } = payload;
  const shifts = [...state.shifts];
  let selectedShift = shifts[curveIdx];
  if ((selectedShift as unknown) === false || selectedShift === undefined) {
    selectedShift = defaultEmptyShift;
  }

  const newShift = Object.assign(
    {},
    selectedShift,
    {
      ref: dataToSet,
      enable: true,
    },
  );

  shifts[curveIdx] = newShift;

  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};

const setPeak = (state: ShiftState, action: AppAction): ShiftState => {
  const { payload } = action;
  const { dataToSet, curveIdx } = payload;
  const shifts = [...state.shifts];
  let selectedShift = shifts[curveIdx];
  if ((selectedShift as unknown) === false || selectedShift === undefined) {
    selectedShift = defaultEmptyShift;
  }

  const resX = CalcResidualX(
    selectedShift.ref as ShiftRef,
    selectedShift.peak,
    dataToSet,
  );
  const trueApex = RealPts([dataToSet], resX)[0];
  const isSamePt = Boolean(
    selectedShift.peak
    && typeof selectedShift.peak === 'object'
    && selectedShift.peak.x === trueApex.x,
  );
  const truePeak = trueApex && Number.isFinite(trueApex.x) && !isSamePt ? trueApex : false;

  const newShift = Object.assign(
    {},
    selectedShift,
    {
      peak: truePeak,
      enable: true,
    },
  );

  shifts[curveIdx] = newShift;

  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};

const removePeak = (state: ShiftState, action: AppAction): ShiftState => { // eslint-disable-line
  const { selectedIdx } = state;
  const shifts = [...state.shifts];
  let selectedShift = shifts[selectedIdx];
  if ((selectedShift as unknown) === false || selectedShift === undefined) {
    selectedShift = defaultEmptyShift;
  }

  const newShift = Object.assign(
    {},
    selectedShift,
    {
      peak: false,
      enable: true,
    },
  );

  shifts[selectedIdx] = newShift;

  return Object.assign({}, state, { shifts, selectedIdx });
};

const addNegative = (state: ShiftState, action: AppAction): ShiftState => {
  const { payload } = action;
  const { dataToAdd, curveIdx } = payload;
  const shifts = [...state.shifts];

  let selectedShift = shifts[curveIdx];
  if ((selectedShift as unknown) === false || selectedShift === undefined) {
    selectedShift = defaultEmptyShift;
  }

  const rmApex = Boolean(
    selectedShift.peak
    && typeof selectedShift.peak === 'object'
    && selectedShift.peak.x === dataToAdd.x,
  );

  if (!rmApex) {
    return state;
  }
  const newShift = Object.assign(
    {},
    selectedShift,
    {
      peak: false,
      enable: true,
    },
  );

  shifts[curveIdx] = newShift;

  return Object.assign({}, state, { shifts, selectedIdx: curveIdx });
};

const shiftReducer = (state: ShiftState = initialState, action: AppAction): ShiftState => {
  switch (action.type) {
    case SHIFT.SET_REF:
      return setRef(state, action);
    case SHIFT.SET_PEAK: {
      return setPeak(state, action);
    }
    case SHIFT.RM_PEAK:
      return removePeak(state, action);
    case EDITPEAK.ADD_NEGATIVE: {
      return addNegative(state, action);
    }
    case LAYOUT.UPDATE:
      return updateShift(initialState, action);
    case MANAGER.RESETSHIFT: // case MANAGER.RESETALL:
      return resetShift(state, action);
    case CURVE.SELECT_WORKING_CURVE:
      return Object.assign({}, state, { selectedIdx: action.payload });
    default:
      return state;
  }
};

export default shiftReducer;
