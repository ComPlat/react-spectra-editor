/* eslint-disable default-param-last */
import { FILE, JCAMP } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

export interface JcampState {
  others: AnyRecord[];
}

const initialState: JcampState = {
  others: [],
};

const addOthers = ({ jcamp }: { jcamp: AnyRecord }): JcampState => ({ others: [jcamp] });

const jcampReducer = (state: JcampState = initialState, action: AppAction): JcampState => {
  switch (action.type) {
    case JCAMP.ADD_OTHERS_RDC:
      return addOthers(action.payload);
    case FILE.ADD_DONE:
    case FILE.CONVERT_DONE:
    case FILE.ADD_FAIL:
    case FILE.CONVERT_FAIL:
      return initialState;
    default:
      return state;
  }
};

export default jcampReducer;
