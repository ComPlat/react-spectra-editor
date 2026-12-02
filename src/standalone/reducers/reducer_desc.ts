/* eslint-disable default-param-last */
import { DESC, FILE } from '../constants/action_type';
import type { AppAction } from '../../types/index';

const initialState = '';

const descReducer = (state: string = initialState, action: AppAction): string => {
  switch (action.type) {
    case DESC.UPDATE:
      return action.payload;
    case FILE.ADD_INIT:
    case FILE.ADD_FAIL:
    case FILE.ADD_DONE:
    case FILE.CONVERT_DONE:
    case FILE.CONVERT_FAIL:
      return initialState;
    default:
      return state;
  }
};

export default descReducer;
