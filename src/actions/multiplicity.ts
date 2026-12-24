import { MULTIPLICITY } from '../constants/action_type';

const clickMpyOne = <T = any>(payload: T) => ({
  type: MULTIPLICITY.ONE_CLICK,
  payload,
});

const rmMpyPeakByPanel = <T = any>(payload: T) => ({
  type: MULTIPLICITY.PEAK_RM_BY_PANEL,
  payload,
});

const selectMpyType = <T = any>(payload: T) => ({
  type: MULTIPLICITY.TYPE_SELECT,
  payload,
});

const clearMpyAll = <T = any>(payload?: T) => ({
  type: MULTIPLICITY.CLEAR_ALL,
  payload,
});

const resetMpyOne = <T = any>(payload: T) => ({
  type: MULTIPLICITY.RESET_ONE,
  payload,
});

const updateMpyJ = <T = any>(payload: T) => ({
  type: MULTIPLICITY.UPDATE_J,
  payload,
});

export {
  clickMpyOne,
  rmMpyPeakByPanel,
  selectMpyType,
  clearMpyAll,
  resetMpyOne,
  updateMpyJ,
};
