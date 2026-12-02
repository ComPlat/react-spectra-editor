/* eslint-disable default-param-last */
import {
  PREDICT, FORM, FILE, MOL,
} from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

export interface PredictState {
  outline: {
    code?: number;
    text?: string;
    [key: string]: any;
  };
  output: {
    result: AnyRecord[];
    [key: string]: any;
  };
  [key: string]: any;
}

const initialState: PredictState = {
  outline: {},
  output: { result: [] },
};

const updatePredict = (state: PredictState, action: AppAction): PredictState => {
  const { payload } = action;
  return {
    ...state,
    ...payload,
  };
};

const predictReducer = (state: PredictState = initialState, action: AppAction): PredictState => {
  switch (action.type) {
    case PREDICT.PREDICT_INIT:
    case PREDICT.PREDICT_TO_WRITE_INIT:
      return { ...state, ...initialState };
    case PREDICT.PREDICT_DONE:
      return { ...state, ...updatePredict(state, action) };
    case PREDICT.ADD_PRED_JSON_INIT:
      return { ...state, ...action.payload };
    case FILE.ADD_FAIL:
    case FILE.CONVERT_FAIL:
    case MOL.ADD_FAIL:
    case MOL.CONVERT_DONE:
    case MOL.CONVERT_FAIL:
    case PREDICT.PREDICT_FAIL:
    case FORM.SUBMIT:
      return { ...state, ...initialState };
    default:
      return state;
  }
};

export default predictReducer;
