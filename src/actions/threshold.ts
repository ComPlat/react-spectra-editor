import { THRESHOLD } from '../constants/action_type';

const updateThresholdValue = <T = any>(payload: T) => ({
  type: THRESHOLD.UPDATE_VALUE,
  payload,
});

const resetThresholdValue = <T = boolean>(payload: T | boolean = false) => ({
  type: THRESHOLD.RESET_VALUE,
  payload,
});

const toggleThresholdIsEdit = <T = any>(payload: T) => ({
  type: THRESHOLD.TOGGLE_ISEDIT,
  payload,
});

const updateUpperThresholdValue = <T = any>(payload: T) => ({
  type: THRESHOLD.UPDATE_UPPER_VALUE,
  payload,
});

const updateLowerThresholdValue = <T = any>(payload: T) => ({
  type: THRESHOLD.UPDATE_LOWER_VALUE,
  payload,
});

export {
  updateThresholdValue, resetThresholdValue, toggleThresholdIsEdit,
  updateUpperThresholdValue, updateLowerThresholdValue,
};
