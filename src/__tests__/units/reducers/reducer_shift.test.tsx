import shiftReducer from '../../../reducers/reducer_shift';
import type { ShiftState } from '../../../reducers/reducer_shift';
import { LAYOUT, MANAGER, SHIFT } from '../../../constants/action_type';
import { LIST_LAYOUT } from '../../../constants/list_layout';
import { LIST_SHIFT_1H } from '../../../constants/list_shift';
import type { ShiftRef } from '../../../helpers/shift';

describe('Test redux shift reducer', () => {
  const resetShiftAction = (solventName: string) => ({
    type: MANAGER.RESETSHIFT,
    payload: {
      shift: { solventName, solventValue: 7.26 },
      layout: LIST_LAYOUT.H1,
      operation: { typ: 'NMR' },
      curvesInfo: { isMultiCurve: true, curveIdx: 1, numberOfCurve: 2 },
    },
  });

  it('Falls back to the empty reference for an unknown solvent', () => {
    const state: ShiftState = {
      selectedIdx: 0,
      shifts: [{ ref: LIST_SHIFT_1H[0], peak: false, enable: true }],
    };
    const newState = shiftReducer(state, resetShiftAction('not-a-solvent'));
    expect(newState.shifts[1].ref).toEqual(LIST_SHIFT_1H[0]);
  });

  it('Resolves a known solvent by name', () => {
    const known = LIST_SHIFT_1H[1];
    const state: ShiftState = {
      selectedIdx: 0,
      shifts: [{ ref: LIST_SHIFT_1H[0], peak: false, enable: true }],
    };
    const newState = shiftReducer(state, resetShiftAction(known.name));
    expect(newState.shifts[1].ref).toEqual(known);
  });
});

describe('Test shift reducer across nuclei', () => {
  it('Keeps a 13C solvent when resolved against the 13C layout', () => {
    const state: ShiftState = {
      selectedIdx: 0,
      shifts: [{ ref: LIST_SHIFT_1H[0], peak: false, enable: true }],
    };
    const payload = (layout: string) => ({
      shift: { solventName: 'DMSO-d6', solventValue: 39.51 },
      layout,
      operation: { typ: 'NMR', layout: LIST_LAYOUT.C13 },
      curvesInfo: { isMultiCurve: true, curveIdx: 0, numberOfCurve: 1 },
    });
    const as13C = shiftReducer(
      state,
      { type: MANAGER.RESETSHIFT, payload: payload(LIST_LAYOUT.C13) },
    );
    expect((as13C.shifts[0].ref as ShiftRef).name).toEqual('DMSO-d6');
    const as1H = shiftReducer(
      state,
      { type: MANAGER.RESETSHIFT, payload: payload(LIST_LAYOUT.H1) },
    );
    expect(as1H.shifts[0].ref).toEqual(LIST_SHIFT_1H[0]);
  });

  it('does not mutate initialState on LAYOUT.UPDATE and does not mutate previous state.shifts', () => {
    const state: ShiftState = {
      selectedIdx: 0,
      shifts: [{ ref: LIST_SHIFT_1H[1], peak: false, enable: true }],
    };
    const nextRefState = shiftReducer(state, {
      type: SHIFT.SET_REF,
      payload: { dataToSet: LIST_SHIFT_1H[2], curveIdx: 0 },
    });
    expect(nextRefState.shifts).not.toBe(state.shifts);
    expect(state.shifts[0].ref).toEqual(LIST_SHIFT_1H[1]);

    const afterPeak = shiftReducer(nextRefState, {
      type: SHIFT.SET_PEAK,
      payload: { dataToSet: { x: 0, y: 10 }, curveIdx: 0 },
    });
    expect(afterPeak.shifts).not.toBe(nextRefState.shifts);
    expect(afterPeak.shifts[0].peak).toEqual({ x: 0, y: 10 });

    const afterRmPeak = shiftReducer(afterPeak, { type: SHIFT.RM_PEAK });
    expect(afterRmPeak.shifts).not.toBe(afterPeak.shifts);
    expect(afterRmPeak.shifts[0].peak).toBe(false);

    const layoutUpdated = shiftReducer(undefined, { type: LAYOUT.UPDATE });
    expect(layoutUpdated.shifts[0].ref).toBe(false);
    // Subsequent default-state call still has the original initialState ref.
    const untouchedInitial = shiftReducer(undefined, { type: 'UNKNOWN' });
    expect(untouchedInitial.shifts[0].ref).toEqual(LIST_SHIFT_1H[0]);
  });
});
