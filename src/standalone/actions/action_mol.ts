import { MOL } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

const addMolInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: MOL.ADD_INIT,
    payload,
  }
);

export {
  addMolInit, // eslint-disable-line
};
