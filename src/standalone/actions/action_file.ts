import { FILE } from '../constants/action_type';
import type { AnyRecord, AppAction } from '../../types/index';

const addFileInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: FILE.ADD_INIT,
    payload,
  }
);

const saveFileInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: FILE.SAVE_INIT,
    payload,
  }
);

const refreshFileInit = <T = AnyRecord>(payload: T): AppAction<T> => (
  {
    type: FILE.REFRESH_INIT,
    payload,
  }
);

export {
  addFileInit, saveFileInit, refreshFileInit, // eslint-disable-line
};
