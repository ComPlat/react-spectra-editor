import { SUBMIT } from '../constants/action_type';

const toggleIsAscend = () => ({
  type: SUBMIT.TOGGLE_IS_ASCEND,
  payload: false as const,
});

const toggleIsIntensity = () => ({
  type: SUBMIT.TOGGLE_IS_INTENSITY,
  payload: false as const,
});

const updateOperation = <T = any>(payload: T) => ({
  type: SUBMIT.UPDATE_OPERATION,
  payload,
});

const updateDecimal = <T = any>(payload: T) => ({
  type: SUBMIT.UPDATE_DECIMAL,
  payload,
});

export {
  toggleIsAscend, toggleIsIntensity,
  updateOperation, updateDecimal,
};
