import { MANAGER } from '../constants/action_type';

const resetAll = <T = any>(payload?: T) => ({
  type: MANAGER.RESETALL,
  payload,
});

const resetInitCommon = <T = any>(payload?: T) => ({
  type: MANAGER.RESET_INIT_COMMON,
  payload,
});

const resetInitNmr = <T = any>(payload: T) => ({
  type: MANAGER.RESET_INIT_NMR,
  payload,
});

const resetInitMs = <T = any>(payload: T) => ({
  type: MANAGER.RESET_INIT_MS,
  payload,
});

const resetInitCommonWithIntergation = <T = any>(payload: T) => ({
  type: MANAGER.RESET_INIT_COMMON_WITH_INTERGATION,
  payload,
});

const resetDetector = () => ({
  type: MANAGER.RESET_DETECTOR,
});

const resetMultiplicity = () => ({
  type: MANAGER.RESET_MULTIPLICITY,
});

export {
  resetAll,
  resetInitCommon,
  resetInitNmr,
  resetInitMs,
  resetInitCommonWithIntergation,
  resetDetector,
  resetMultiplicity,
};
