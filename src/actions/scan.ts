import { SCAN } from '../constants/action_type';

const setScanTarget = <T = any>(payload: T) => ({
  type: SCAN.SET_TARGET,
  payload,
});

const resetScanTarget = () => ({
  type: SCAN.SET_TARGET,
  payload: false as const,
});

const toggleScanIsAuto = <T = any>(payload: T) => ({
  type: SCAN.TOGGLE_ISAUTO,
  payload,
});

export {
  setScanTarget, resetScanTarget, toggleScanIsAuto,
};
