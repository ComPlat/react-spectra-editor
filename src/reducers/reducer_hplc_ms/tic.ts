/* eslint-disable prefer-object-spread */
import { persistLcmsTicHints } from './persistence';
import type { HplcMsState } from './utils';
import type { AppAction } from '../../types/index';

export const updateTic = (state: HplcMsState, action: AppAction): HplcMsState => {
  const { polarity } = action.payload;
  persistLcmsTicHints(state.lcmsDatasetKey, { polarity });
  return {
    ...state,
    tic: {
      ...state.tic,
      polarity,
    },
  };
};

export const updateCurrentPageValue = (state: HplcMsState, action: AppAction): HplcMsState => {
  const { currentPageValue } = action.payload || {};
  persistLcmsTicHints(state.lcmsDatasetKey, { mzPage: currentPageValue });
  return {
    ...state,
    tic: {
      ...state.tic,
      currentPageValue,
    },
  };
};

export const updateThresholdValue = (state: HplcMsState, action: AppAction): HplcMsState => {
  const { payload } = action;
  if (payload) {
    const { value } = payload;
    return {
      ...state,
      threshold: {
        isEdit: true,
        value,
        originalValue: state.threshold.originalValue ?? value,
      },
    };
  }
  return state;
};

export const resetThresholdValue = (state: HplcMsState): HplcMsState => ({
  ...state,
  threshold: {
    isEdit: true,
    value: state.threshold.originalValue,
    originalValue: state.threshold.originalValue,
  },
});
