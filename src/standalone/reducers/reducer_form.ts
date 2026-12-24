/* eslint-disable default-param-last */
// import { FILE } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

export type FormState = AnyRecord;

const initialState: FormState = {};

const formReducer = (state: FormState = initialState, action: AppAction): FormState => {
  switch (action.type) {
    // case FILE.ADD_INIT:
    // case FILE.ADD_FAIL:
    // case FILE.ADD_DONE:
    // case FILE.CONVERT_DONE:
    // case FILE.CONVERT_FAIL:
    //   return Object.assign({}, state, initialState);
    default:
      return state;
  }
};

export default formReducer;
