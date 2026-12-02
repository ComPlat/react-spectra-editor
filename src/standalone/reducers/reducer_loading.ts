/* eslint-disable default-param-last */
import {
  FILE, MOL, PREDICT, FORM, JCAMP,
} from '../constants/action_type';
import type { AppAction } from '../../types/index';

const initialState = false;

const loadingReducer = (state: boolean = initialState, action: AppAction): boolean => {
  switch (action.type) {
    case FILE.ADD_INIT:
    case FILE.SAVE_INIT:
    case MOL.ADD_INIT:
    case PREDICT.PREDICT_INIT:
    case PREDICT.PREDICT_TO_WRITE_INIT:
    case FORM.SUBMIT:
    case JCAMP.ADD_OTHERS_INIT:
      return true;
    case FILE.ADD_DONE:
    case FILE.ADD_FAIL:
    case FILE.CONVERT_DONE:
    case FILE.CONVERT_FAIL:
    case FILE.SAVE_DONE:
    case FILE.SAVE_FAIL:
    case MOL.CONVERT_DONE:
    case MOL.CONVERT_FAIL:
    case MOL.ADD_FAIL:
    case PREDICT.PREDICT_DONE:
    case PREDICT.PREDICT_FAIL:
    case JCAMP.ADD_OTHERS_RDC:
      return false;
    default:
      return state;
  }
};

export default loadingReducer;
