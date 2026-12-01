import { JCAMP } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

const addOthersInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: JCAMP.ADD_OTHERS_INIT,
    payload,
  }
);

export {
  addOthersInit, // eslint-disable-line
};
