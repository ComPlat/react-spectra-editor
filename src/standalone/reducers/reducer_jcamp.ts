/* eslint-disable default-param-last */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { JCAMP } from '../constants/action_type';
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
    default:
      return initialState;
  }
};

export default jcampReducer;
