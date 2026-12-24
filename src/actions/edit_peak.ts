import { EDITPEAK } from '../constants/action_type';

const rmFromPosList = <T = any>(payload: T) => ({
  type: EDITPEAK.RM_POSITIVE,
  payload,
});

const rmFromNegList = <T = any>(payload: T) => ({
  type: EDITPEAK.RM_NEGATIVE,
  payload,
});

const clearAllPeaks = <T = any>(payload?: T) => ({
  type: EDITPEAK.CLEAR_ALL,
  payload,
});

export {
  rmFromPosList,
  rmFromNegList,
  clearAllPeaks,
};
