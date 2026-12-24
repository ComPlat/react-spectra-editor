import { JCAMP } from '../constants/action_type';

const addOthers = <T = any>(payload: T) => ({
  type: JCAMP.ADD_OTHERS,
  payload,
});

const rmOthersOne = <T = any>(payload: T) => ({
  type: JCAMP.RM_OTHERS_ONE,
  payload,
});

const toggleShow = <T = any>(payload: T) => ({
  type: JCAMP.TOGGLE_SHOW,
  payload,
});

const clearAll = <T = any>(payload?: T) => ({
  type: JCAMP.CLEAR_ALL,
  payload,
});

export {
  addOthers,
  rmOthersOne,
  toggleShow,
  clearAll,
};
