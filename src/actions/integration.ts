import { INTEGRATION } from '../constants/action_type';

const sweepIntegration = <T = any>(payload: T) => ({
  type: INTEGRATION.SWEEP,
  payload,
});

const setIntegrationFkr = <T = any>(payload: T) => ({
  type: INTEGRATION.SET_FKR,
  payload,
});

const clearIntegrationAll = <T = any>(payload?: T) => ({
  type: INTEGRATION.CLEAR_ALL,
  payload,
});

const splitIntegration = <T = any>(payload: T) => ({
  type: INTEGRATION.SPLIT,
  payload,
});

const addVisualSplitLine = <T = any>(payload: T) => ({
  type: INTEGRATION.ADD_VISUAL_SPLIT,
  payload,
});

const removeVisualSplitLine = <T = any>(payload: T) => ({
  type: INTEGRATION.RM_VISUAL_SPLIT,
  payload,
});

export {
  addVisualSplitLine,
  sweepIntegration,
  setIntegrationFkr,
  clearIntegrationAll,
  removeVisualSplitLine,
  splitIntegration,
};
