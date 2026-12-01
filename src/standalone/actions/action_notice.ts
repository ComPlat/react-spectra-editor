import { NOTICE } from '../constants/action_type';
import type { AppAction } from '../../types/index';

const manualClear = <T = unknown>(payload?: T): AppAction<T | undefined> => (
  {
    type: NOTICE.MANUAL_CLEAR,
    payload,
  }
);

export {
  manualClear, // eslint-disable-line
};
