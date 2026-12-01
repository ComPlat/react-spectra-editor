/* eslint-disable prefer-object-spread, default-param-last */
import { SCAN, MANAGER } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../types/index';

export interface ScanState {
  target: any;
  count: number;
  isAuto: boolean;
}

const initialState: ScanState = {
  target: false,
  count: 1,
  isAuto: true,
};

const setTarget = (state: ScanState, payload: any): ScanState => (
  Object.assign(
    {},
    state,
    { target: payload },
  )
);

const resetAll = (state: ScanState, payload: AnyRecord): ScanState => {
  const { scanCount, scanEditTarget } = payload;

  return Object.assign(
    {},
    state,
    {
      target: false,
      count: parseInt(scanCount, 10),
      isAuto: !scanEditTarget,
    },
  );
};

const toggleIsAuto = (state: ScanState): ScanState => (
  Object.assign(
    {},
    state,
    {
      isAuto: !state.isAuto,
      target: false,
    },
  )
);

const scanReducer = (state: ScanState = initialState, action: AppAction): ScanState => {
  switch (action.type) {
    case SCAN.SET_TARGET:
    case SCAN.RESET_TARGET:
      return setTarget(state, action.payload);
    case SCAN.TOGGLE_ISAUTO:
      return toggleIsAuto(state);
    case MANAGER.RESET_INIT_MS:
      return resetAll(state, action.payload);
    default:
      return state;
  }
};

export default scanReducer;
